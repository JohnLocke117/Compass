# Releasing Compass

The package is `@johnlocke117/compass-ui` on public npm. The root, Storybook and tokens remain private. MIT covers Compass code. The seven Latin WOFF2 assets retain their three SIL Open Font License notices under `dist/files`. Lucide is a development dependency for examples and tests. Review any additions to the inline SVGs or bundled assets for redistribution rights before release.

## First release

1. Verify the npm account with `npm whoami`, confirm control of the user or organization scope and enable maintainer 2FA. Check `npm view @johnlocke117/compass-ui` immediately before registration. A 404 alone does not establish ownership. Stop on a name conflict.
2. Review the version, lockfile, changelog, asset rights, [manual review](CHECKPOINT-D.md) and CI results. Restrict the GitHub `npm` environment to main and require reviewed merges to main.
3. If npm requires initial registration before enabling trusted publishing, use the exact tested archive from the approved release run. An authorized maintainer can bootstrap with `npm publish ./dist/johnlocke117-compass-ui-0.1.0.tgz --access public --ignore-scripts` after verifying its SHA-512 against the CI log. Complete npm authentication locally. [Staging](https://docs.npmjs.com/staged-publishing/) a new package creates a public placeholder and requires separate approval.
4. Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) for GitHub Actions, owner `JohnLocke117`, repository `Compass`, workflow `release.yml`, environment `npm`. Allow direct publication for automatic releases from main. No long-lived write token belongs in CI. After bootstrap, rerun failed jobs for the same revision. Matching registry integrity skips duplicate publication.

## Subsequent releases

1. Use a feature branch from dev. Run `npm run changeset` for consumer-facing changes. Choose patch for compatible fixes and minor for additions or breaking changes during 0.x. Document migrations. Reserve 1.0 for review after Xenon and Halo adoption.
2. Merge reviewed features to dev and check the push CI result. On a release preparation branch from dev run `npm run release:version`. Review the generated changelog, manifest and root lockfile together. Merge the version PR into dev and wait for green CI.
3. Open a dev-to-main PR. Promote one version at a time. A merge authorizes automatic publication. Main runs full CI, including Chromium, Firefox, WebKit and isolated consumers. The release workflow downloads the tested tarball without rebuilding it. Only the publish job has OIDC permission.
4. Check the published SHA-512 and clean registry install. The final job creates the version tag and GitHub release with notes and archive. Record the run URL in the PR. Version changes are already on dev. Sync any main-only changes back through a PR.

## Recovery and upgrades

If CI fails, fix the branch before promotion. If publication succeeds but verification fails, inspect npm integrity and rerun failed jobs. A mismatch requires investigation. Never overwrite an existing version or move an existing release tag. For a defective version, pin the last known good version and restore its lockfile, rerun consumer tests, then release a fix through the same workflow. For the initial release, revert adoption if no earlier version exists.

Consumers should use an exact version and review each dependency update in a separate PR. Keep Storybook local with `npm run storybook`. Build it independently with `npm run storybook:build`. Hosting at `compass.home.arpa` remains a separate deployment decision.
