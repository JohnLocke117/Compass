# Feedback and Status

See [Phase 7.2](PHASE-7-B.md) for EmptyState.

Use visible, meaningful text for each state. A Status pill labels a record. InlineMessage adds context and Alert keeps recovery in place. These are quiet by default. Set role="status" for polite updates or role="alert" for urgent interruptions. Use FieldMessage for input associations.

```tsx
<Status tone="success" size="sm">Ready</Status>
<InlineMessage tone="info">Saved locally</InlineMessage>
<Alert tone="warning" heading="Offline" action={{ label: "Retry", onClick: retry }}>
  Changes will sync when you reconnect.
</Alert>
<ProgressBar aria-label="Upload" shape="low-wave" value={60} />
```

Neutral, info, success, warning and error map to the Feedback tokens. Use a named Spinner for stand-alone waiting, or leave it decorative beside equivalent text. The inverse surface expects an inverse background. Button retains its own smaller 14px indicator. Skeleton placeholders are static and hidden from assistive technology. Mark the loading region busy and supply separate loading text.

ProgressBar clamps percentages to 0–100. Paused and error require a value and accompanying text explaining the state. Complete supplies 100 and indeterminate omits the current value. Both the 800ms spinner and 1.6s indeterminate sweep stop under reduced motion. Timing is an implementation choice.

## Temporary notifications

Mount one ToastProvider per app with the desired theme. Include Dialog and Drawer roots inside the provider. Up to three visible notifications stack at the bottom end of the viewport. Others wait in arrival order. Opening a modal queues all notices until it closes, then starts their display timers again. Render a Toast per notification and remove it after dismissal. F8 focuses the viewport. Radix handles pause on hover or focus and Escape. The default is five seconds and polite background priority. Keep equivalent recovery available elsewhere and describe it in altText.

```tsx
<ToastProvider>
  <Toast open={archived} onOpenChange={setArchived} heading="Archived"
    action={{ label: "Undo", altText: "Restore from Archive", onClick: restore }}>
    The report is available in Archive.
  </Toast>
</ToastProvider>
```

The Penpot study uses a 360px notification, a 36px wave period and 180×12, 240×72 and 36×36 placeholder examples. Override placeholder dimensions with style where needed. Glyphs use local SVG geometry. Review both modes in Storybook under Components → Feedback.
