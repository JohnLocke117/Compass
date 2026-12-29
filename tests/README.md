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
  app-data directory under `node_modules/.cache` to avoid [profile startup failures](https://github.com/microsoft/playwright/issues/42768).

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
