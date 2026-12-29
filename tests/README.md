# Testing Compass

Run commands at the repository root after `npm ci`. Install the browsers for the pinned
Playwright version with `npx playwright install --no-shell chromium`. Add `--with-deps` on
Linux machines that need system libraries.

- `npm run check` includes static checks and token validation.
- `npm run test:unit` runs colocated React tests in Vitest and jsdom. Import Vitest functions
  explicitly. Prefer Testing Library role and name queries and user-event interactions.
- `npm run test:browser` rebuilds the library and static Storybook, serves the catalogue on
  127.0.0.1:6107 and runs Chromium. Keep that port free. After building, use
  `npx playwright test --project=chromium -g portal` to narrow the run.
- `npm test` runs unit and browser checks plus the server-rendered theme and hydration suite.
- Install the release engines with `npx playwright install firefox webkit`. Run
  `npm run test:release` to rebuild and run all three Playwright projects.
  CI adds Firefox and WebKit on pushes to main. On macOS the runner gives Firefox its own
  app-data directory under `.cache/compass-firefox` outside the npm install tree to avoid [profile startup failures](https://github.com/microsoft/playwright/issues/42768).

## Packed consumers

Run `npm run test:consumers` with Chromium installed and ports 6121 and 6122 free. CI
runs `node tests/consumers/check.mjs` after the library build. Both paths pack the React
workspace once, inspect the archive, and install it by absolute file path. npm prefers cached
runtime dependencies and can fetch missing transitive packages. Each host
uses a separate temporary directory outside the workspace. The fixture lockfiles pin only
host dependencies and the Tailwind compiler. Their initial `npm ci` can require network access.
Regenerate a fixture lock with `npm install --prefix tests/consumers/vite --package-lock-only`
or substitute `next` or `tailwind`. Never add a registry dependency for `@johnlocke117/compass-ui`.

The Vite app checks declarations with strict TypeScript in Bundler and NodeNext modes and prerenders its server bundle.
Next.js runs its production type check and renders the App Router page on request. Its
generated configuration skips library declaration checking. Vite can warn about ignoring
client directives when bundling. The archive check verifies the directive before bundling
and Next.js exercises the server and client boundary. The runner logs the archive integrity,
compressed sizes and modules retained by a Button-only Vite import.

Chromium checks styled HTML with JavaScript disabled, then hydration, keyboard interactions,
font loading, both modes and portal inheritance. Both apps rebuild with Tailwind Preflight
and a host padding utility compiled separately without scanning Compass. A successful run
copies the tested archive to the root `dist/` directory. Temporary installs are removed even
on failure. Use only the archive from a successful run on the intended revision.

## Accessibility and interaction

The Playwright suite discovers stories from the static index and audits the preview document
with axe-core, including both mode boundaries. The provider-free example runs with both system
preferences. Add tests for states such as open menus and dialogs that need interaction before
they can be audited. Keep visible labels and accessible names in sync. Use unique IDs for
repeated controls in side-by-side previews.

The initial portal check failed in both modes because the dialog exposed “Portal preview”
while its heading identified the mode. Each dialog now uses its own heading via
`aria-labelledby`. The regression test also checks Enter, Escape, initial focus and return focus.

The audit targets WCAG A and AA rules through 2.2. Inspect incomplete results in the
`axe-manual-review` attachments with `npx playwright show-report`. Automated checks cover
only part of accessibility. Review focus order, keyboard operation, screen reader announcements,
zoom, touch and motion preferences manually before approving a component.

## Visual review

CI uses Ubuntu 24.04, the Chromium revision locked by Playwright, 1280 × 800 CSS pixels, DPR 1,
en-US, UTC and reduced motion. The visual suite loads the bundled font files and disables
animations and carets. The initial text-free baselines capture the two Vermilion strips in
Foundations. Compare the four swatches against the reviewed Penpot snapshot in order from
surface through surface hover, solid and graphic. Verify component fidelity in both modes
before adding any component screenshots. Button uses separate Darwin and Linux baselines
because Chromium rasterizes text and corners differently on macOS and Ubuntu. Review changes
on both platforms. The Linux images from Ubuntu CI are authoritative for pull requests.

Normal runs fail on missing images or changed pixels. Inspect the expected, actual and diff
images in the HTML report or the CI failure artifact before accepting a change. Use
`npx playwright test tests/visual --project=chromium --update-snapshots=missing` for new
baselines. For an approved revision, target the individual test with `-g` and
`--update-snapshots=changed`. Review the resulting files and rerun without update flags.
CI retains reports, baselines, traces and failure images for seven days on failure.

Checkpoint D captures the open Combobox over the document editor in each mode. The browser suite also checks component and pattern previews at 320 px for page overflow, duplicate IDs, missing description, label and control references, and nested interactive descendants. Chromium exercises forced colors. The packed consumers test keyboard dismissal and pointer selection inside Dialog.
Checkpoint C captures Queue Directory and Collection Browser in both modes at 960 px. Review the selected row, sort direction, current page, route rule and tab underline.
Checkpoint B captures Export Activity and Access Settings at 960 px and the open Select inside a Dialog in each mode.
Checkpoint A captures Report Settings and Search and Filter in both modes at 960 px wide.
The visual tests retain the actual captures in the Playwright output for platform review.
Compare these with the rendered stories before approving new macOS or Linux images.
The Checkpoint D Linux captures use a 0.016 color threshold with zero mismatched pixels allowed. Repeated Ubuntu runs differed by up to four channel levels at two pixels where the clear icon strokes cross.
The remaining checkpoint captures and Linux Light IconButton comparison use a 0.01 color threshold
with zero mismatched pixels allowed. Ubuntu runners produced a two-level color variation
at a single rounded corner in the Light IconButton image. Other baselines retain the
default exact color comparison.
