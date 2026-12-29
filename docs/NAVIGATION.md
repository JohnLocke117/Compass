# Navigation

Use native destinations inside a named navigation landmark. Applications supply URLs, preserve query and scroll state and focus the destination heading after client navigation.

```tsx
<nav aria-label="Library">
  <NavigationGroup label="Documents" defaultOpen>
    <NavigationItem layout="count" label="Files" icon={<Folder />} count={8} href="/files" current />
  </NavigationGroup>
</nav>
<Tabs label="Files" items={[
  { value: "all", label: "All", panel: <AllFiles /> },
  { value: "saved", label: "Saved", panel: <Saved /> },
]} />
```

- Standard items accept sm, md and lg. Count and rail use md. History uses sm without an icon. Rail and clipped history labels have tooltips. Disabled links omit href. Only current links receive aria-current, Vermilion fill and a 2 px leading rule.
- A group button controls visibility independently of the route. Use open and onOpenChange for controlled disclosure. Keep history in expanded layouts. Use the existing left Drawer on narrow screens, with Drawer.Close around destinations and Escape to dismiss.
- Tabs use Radix with horizontal roving focus. Give each item a unique nonempty value. Arrows, Home and End move focus. Enter or Space activates. Set activationMode="automatic" for instant panels. Use value and onValueChange for controlled selection. The monochrome underline follows selection. A scrollable strip keeps the same tabs on desktop and touch. Desktop overflow adds a More popover for direct access to all panels. Set overflowLabel for localization. Touch uses the scrollable strip alone.
- Breadcrumbs takes ancestors in root-first order and current text. Set collapse to put all but the immediate parent in a labelled Popover. Full names wrap. Use unique ancestor URLs.
- Pagination takes previous and next URLs. Omit an unavailable direction. Supply pages with null gaps, current and hrefForPage for known totals. Use position for a compact summary or omit it for cursors. Preserve sorting and filters in every URL and announce new ranges in the host.

The 03.6 live examples and both playground modes define the states. Widths depend on available space. Supply decorative artwork in the icon slot. Glyph studies are references for sizing and direction.
