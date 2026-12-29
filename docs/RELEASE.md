# Releasing Compass

The package is `@johnlocke117/compass-ui` on public npm. The root, Storybook and tokens remain private. MIT covers Compass code. The seven Latin WOFF2 assets retain their three SIL Open Font License notices under `dist/files`. Lucide is a development dependency for examples and tests. Review any additions to the inline SVGs or bundled assets for redistribution rights before release.

## First release record

[PR #23](https://github.com/JohnLocke117/Compass/pull/23) promoted the version and root lockfile to [v0.1.0](https://github.com/JohnLocke117/Compass/releases/tag/v0.1.0) at `0aad8ae94844030d3b913a33f1ae4b3951973a11`. The npm owner is `johnlocke117`. Maintainer 2FA was enabled for writes. The initial upload used local authentication and the tested main CI archive. The [release run](https://github.com/JohnLocke117/Compass/actions/runs/52562892388) verified the registry install after propagation. The GitHub asset and public npm tarball matched byte for byte. [Dev CI](https://github.com/JohnLocke117/Compass/actions/runs/52565500993) passed on the same revision.

The [trusted publisher](https://docs.npmjs.com/trusted-publishers/) is GitHub Actions, owner `JohnLocke117`, repository `Compass`, workflow `release.yml`, environment `npm`. Only main can use the environment. Check with `npm trust list @johnlocke117/compass-ui` using maintainer authentication. Confirm the first fully automated OIDC upload on the next new version. Never add a long-lived publish token to CI.

## Subsequent releases

1. Use a feature branch from dev. Run `npm run changeset` for consumer-facing changes. Choose patch for compatible fixes and minor for additions or breaking changes during 0.x. Document migrations. Reserve 1.0 for review after Xenon and Halo adoption.
2. Merge reviewed features to dev and check the push CI result. On a release preparation branch from dev run `npm run release:version`. Review the generated changelog, manifest and root lockfile together. Merge the version PR into dev and wait for green CI.
3. Open a dev-to-main PR. Promote one version at a time. A merge authorizes automatic publication. Main runs full CI, including Chromium, Firefox, WebKit and isolated consumers. The release workflow downloads the tested tarball without rebuilding it. Only the publish job has OIDC permission.
4. Check the published SHA-512 and clean registry install. The final job creates the version tag and GitHub release with notes and archive. Record the run URL in the PR. Version changes are already on dev. Sync any main-only changes back through a PR.

## Recovery and upgrades

### When npm is slow

The initial release took several minutes to become installable. After an accepted upload the verification job waits up to 60 ten-second intervals for the public index, matching integrity and `latest`. An integrity mismatch fails immediately. If the registry returns 404 or reports a staged version, check the exact version and pending stages before taking any write action.

```sh
npm view @johnlocke117/compass-ui@0.1.0 dist.integrity --prefer-online
npm view @johnlocke117/compass-ui dist-tags --prefer-online
npm stage list @johnlocke117/compass-ui
```

Substitute the intended version. Compare the SHA-512 to the CI artifact's `release.md`. When it matches, rerun failed jobs on that revision. Do not submit a second upload to resolve propagation lag. If checksums disagree, stop and investigate. Preserve the tarball, logs and release revision. Never move a published tag.

### Consumer updates and recovery

1. In an isolated consumer branch, install the exact intended version with `npm install --save-exact @johnlocke117/compass-ui@0.1.0` (substitute the new version). Review migration notes, the manifest and lockfile diff. Keep dependency updates separate from application changes.
2. Run a clean install, type checks, production builds, SSR and hydration where applicable, keyboard interaction checks and both theme modes. Record the tested versions and release link.
3. For a regression revert the dependency PR, including the lockfile, run `npm ci` and repeat those checks. Revert adoption for a first release with no predecessor. Publish a corrective version through the normal branch flow. Practice a real upgrade and rollback in each product during Phase 7.

See [Storybook distribution](../apps/storybook/README.md#distributing-the-catalogue) for the separate catalogue workflow.
