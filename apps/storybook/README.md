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
