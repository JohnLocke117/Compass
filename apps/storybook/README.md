# Compass Storybook

From the repository root, run `npm ci` and `npm run storybook`. Open
[the local catalogue](http://127.0.0.1:6006/). Both the server and the static build start by
building tokens and the React package. Restart after regenerating tokens or changing font assets.

- **Introduction** shows the setup and catalogue map.
- **Foundations** renders live CSS values, all 21 typography styles, dimensions and shadows.
- **Components** includes Button controls, variants, content examples and a Radix dialog trigger.
  It also demonstrates the provider, independent preferences, scoped overrides and
  provider-free rendering. The provider example saves a separate preference for each preview
  in `compass.storybook.<mode>`.
- **Patterns** shows how to wrap portal content with the originating theme. The native dialog
  is an example of composition, not a public Compass component.
- **Playground** lets you change the sample text and style in Controls.

Compare shows Light and Dark side by side, stacking on narrow screens. Select Light, Dark
or System to isolate one preview. The provider-free story always follows the operating system.
Minimal and Vermilion are the only supported theme and accent. Use the viewport menu for device
sizes and Reduced motion to suppress preview animations. System motion respects the OS setting.

## Authoring and builds

Keep catalogue pages in `src` and component stories beside their React implementation as
`Name.stories.tsx`. Import the supported API from `@johnlocke117/compass-ui`. The dev server aliases that
exact import to React source for live updates. CSS imports always resolve to the built files.
The Storybook TypeScript project checks both sets of stories. Only this project skips dependency
declaration checks because Storybook 11.1.2 declarations conflict with exact optional properties.

Run `npm run storybook:build` to produce `apps/storybook/storybook-static/` using the built
workspace entry, fonts and licence notices. CI runs the workspace build after the library
checks. Generated site files stay out of Git. Deployment is a separate decision.

## Distributing the catalogue

Run `npm run storybook:pack` from the root, then `npm run storybook:preview` and visit
[the static preview](http://127.0.0.1:6107/). The archive and checksum are in `dist/`.
A clean checkout tagged with the matching package version produces a name like
`compass-storybook-v0.1.0.tar.gz`. Previews include the commit prefix and mark local edits
with `-dirty`. Check `compass.json` inside the site for the exact source revision, version,
tag and story count. Use a tagged build when referring to a published package.

The [Storybook workflow](../../.github/workflows/storybook.yml) builds PRs and pushes to dev
and main with read-only repository access. It checks the archive, extracts it and runs the
Chromium story and accessibility suite against the extracted files. Download the
`compass-storybook` artifact within 30 days. Once the workflow is on the default branch,
use Run workflow with a release tag to rebuild historical catalogues, including v0.1.0.
It has no npm publication or deployment permissions.

After unzipping the workflow artifact, verify its checksum and extract into an empty directory.
For a tagged build on macOS, substitute the desired version in these commands.

```sh
shasum -a 256 -c compass-storybook-v0.1.0.tar.gz.sha256
mkdir catalogue-v0.1.0
tar -xzf compass-storybook-v0.1.0.tar.gz -C catalogue-v0.1.0
python3 -m http.server 6107 --bind 127.0.0.1 --directory catalogue-v0.1.0
```

For future internal hosting, serve the complete extracted directory at the site root, including
the iframe, assets and notices. Keep the previous verified directory for rollback. Check
the manager, a direct story URL, both modes and fonts before switching traffic. Internal
DNS, TLS and access controls for `compass.home.arpa` must be arranged separately.
