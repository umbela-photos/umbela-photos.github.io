<div align="center">

<img src="public/umbela.png" alt="Umbela logo" width="160" />

# Umbela Page

The website of [Umbela](https://github.com/umbela-photos), a self-hosted, end-to-end encrypted alternative to Google Photos.

[Server](https://github.com/umbela-photos/umbela-server) · [App](https://github.com/umbela-photos/umbela-app)

</div>

## Development

You need [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev        # local server with hot reload
pnpm lint
pnpm build      # type checks and builds into dist/
pnpm preview    # serves the build
```

Built with React, TypeScript, Vite and Tailwind CSS.

## Where things are

| Path | What's there |
|---|---|
| `src/pages/` | One file per page: home, get started, Google Takeout, app, server, AI, security, FAQ... |
| `src/App.tsx` | The routes |
| `src/components/site-chrome.tsx` | Header, footer, navigation and the shared pieces of the pages |
| `src/styles.css` | Colors and global styles |
| `public/` | Logos and screenshots |

To add a page, create it in `src/pages/`, add its route in `src/App.tsx` and, if it goes in the menu, its link in `site-chrome.tsx`.

## Deploying

`pnpm build` and serve `dist/` as static files. It uses hash routes (`/#/security`) and relative paths, so it works on GitHub Pages, in a subpath or on your own domain with no extra configuration.

Images from `public/` are referenced without a leading slash (`screenshots/models.jpg`), or they break in a subpath.
