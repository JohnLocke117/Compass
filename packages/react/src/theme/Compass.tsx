"use client"

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"

export type CompassMode = "light" | "dark" | "system"
export type ResolvedMode = Exclude<CompassMode, "system">

interface BoundaryProps {
  children?: ReactNode
  theme?: "minimal"
  accent?: "vermilion"
  className?: string
}

export type CompassProviderProps = BoundaryProps & {
  onModeChange?: (mode: CompassMode) => void
} & (
    | { mode: CompassMode; defaultMode?: never; storageKey?: never; nonce?: never }
    | { mode?: never; defaultMode?: CompassMode; storageKey?: string; nonce?: string }
  )

export interface CompassScopeProps extends BoundaryProps {
  mode?: CompassMode
}

export interface CompassState {
  mode: CompassMode
  resolvedMode: ResolvedMode
  setMode: (mode: CompassMode) => void
}

const Context = createContext<CompassState | null>(null)
const query = "(prefers-color-scheme: dark)"
const light = () => false
const noop = () => {}
const idle = () => noop
const prefersDark = () => window.matchMedia?.(query).matches ?? false

function subscribe(notify: () => void) {
  const media = window.matchMedia?.(query)
  media?.addEventListener("change", notify)
  return () => media?.removeEventListener("change", notify)
}

function useResolvedMode(mode: CompassMode): ResolvedMode {
  const system = mode === "system"
  const dark = useSyncExternalStore(system ? subscribe : idle, system ? prefersDark : light, light)
  return system ? (dark ? "dark" : "light") : mode
}

export function useCompass(): CompassState {
  const parent = useContext(Context)
  const resolvedMode = useResolvedMode(parent?.resolvedMode ?? "system")
  return parent ?? { mode: "system", resolvedMode, setMode: noop }
}

// Runs during HTML parsing before children paint. Never interpolate consumer input into script text.
const initialize = `(function(){
  var el=document.currentScript.parentElement;
  try {
    var mode=localStorage.getItem(el.dataset.compassStorage);
    if(mode==="light"||mode==="dark"||mode==="system") {
      el.dataset.compassPreference=mode;
      el.dataset.compassMode=mode==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):mode;
    }
  } catch {}
})()`

// React only executes the inline initializer when parsing server HTML.
// Keep it for the matching hydration render and omit it on client-only mounts.
const serverSnapshot = () => true
const clientSnapshot = () => false

function PreferenceScript({ nonce }: { nonce: string | undefined }) {
  const hydrating = useSyncExternalStore(idle, clientSnapshot, serverSnapshot)
  return hydrating ? (
    <script nonce={nonce} dangerouslySetInnerHTML={{ __html: initialize }} />
  ) : null
}

function Boundary({
  theme = "minimal",
  accent = "vermilion",
  className,
  children,
  state,
  storageKey,
  nonce,
}: BoundaryProps & {
  state: CompassState
  storageKey?: string | undefined
  nonce?: string | undefined
}) {
  return (
    <Context.Provider value={state}>
      <div
        className={className}
        data-compass-theme={theme}
        data-compass-accent={accent}
        data-compass-mode={state.resolvedMode}
        data-compass-preference={state.mode}
        data-compass-storage={storageKey}
        suppressHydrationWarning={Boolean(storageKey)}
      >
        {storageKey && <PreferenceScript nonce={nonce} />}
        {children}
      </div>
    </Context.Provider>
  )
}

export function CompassProvider({
  mode: controlled,
  defaultMode = "system",
  storageKey,
  onModeChange,
  nonce,
  ...props
}: CompassProviderProps) {
  const [local, setLocal] = useState(defaultMode)
  const key = controlled === undefined ? storageKey : undefined
  useLayoutEffect(() => {
    if (!key) return
    try {
      const stored = localStorage.getItem(key)
      if (stored === "light" || stored === "dark" || stored === "system") setLocal(stored)
    } catch {
      // Storage can be unavailable in sandboxed frames or private browsing.
    }
  }, [key])
  const mode = controlled ?? local
  const resolvedMode = useResolvedMode(mode)
  const setMode = useCallback(
    (next: CompassMode) => {
      if (next === mode) return
      if (controlled === undefined) {
        setLocal(next)
        if (key) {
          try {
            localStorage.setItem(key, next)
          } catch {
            /* Keep the in-memory preference. */
          }
        }
      }
      onModeChange?.(next)
    },
    [controlled, key, mode, onModeChange],
  )
  return (
    <Boundary {...props} storageKey={key} nonce={nonce} state={{ mode, resolvedMode, setMode }} />
  )
}

export function CompassScope({ mode, ...props }: CompassScopeProps) {
  const parent = useContext(Context)
  const preference = mode ?? parent?.mode ?? "system"
  const resolvedMode = useResolvedMode(mode ?? parent?.resolvedMode ?? "system")
  const state =
    mode === undefined && parent ? parent : { mode: preference, resolvedMode, setMode: noop }
  return <Boundary {...props} state={state} />
}
