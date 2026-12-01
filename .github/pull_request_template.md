<!--
Thanks for contributing! The PR title becomes the commit message on master, and the changelog:
write it as a Conventional Commit, for users, e.g. "feat: add the bookmark icon" or "fix(icons): align the bell clapper".
Mark a breaking change with "!", as in "feat!: …".
-->

## What

<!-- What this PR adds or changes, and why. -->

Closes #<!-- the icon request or issue number, if any -->

## Preview

<!-- For icons: a screenshot of the new or changed icons next to similar existing ones, at 24px and 16px.
     `bun run site:dev` shows your working copy on the website. -->

## Checklist

<!-- Skip the icon items if the PR does not touch src/icons/. -->

- [ ] The icon follows the style guide in [CONTRIBUTING.md](https://github.com/davidabou/icons/blob/master/CONTRIBUTING.md): 24×24 canvas, paths within 5→19, `stroke="black"`, `stroke-width="2"`, round caps and joins, no fill (apart from the allowed exceptions).
- [ ] The file name is in kebab-case and says what the icon represents, and no existing icon already covers it.
- [ ] No existing icon is renamed or removed.
- [ ] `bun run build` prints `N of N icons were generated` and the regenerated files are committed (CI checks it on pull requests from forks).
- [ ] `bun run lint` passes.
