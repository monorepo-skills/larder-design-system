# larder-design-system

`@larder/ui`: design tokens and React components for every Larder web app.

Part of the [polyrepo-tax demo](https://github.com/monorepo-skills): a fictional grocery-delivery
platform split across five repositories. The history of this repo is synthetic and was generated to
show what a polyrepo costs.

| Consumer | Pinned to |
|---|---|
| [larder-storefront](https://github.com/monorepo-skills/larder-storefront) | `^2.1.1` |
| [larder-backoffice](https://github.com/monorepo-skills/larder-backoffice) | `^1.2.0` (two majors in production) |

```bash
pnpm install
pnpm test
pnpm build
```

Releases are published to GitHub Packages by `release.yml` when a `v*` tag is pushed.
