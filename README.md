# zapbox.space

Source code of the website [zapbox.space](https://zapbox.space).

The [ZapBox](https://github.com/AxelHamburch/ZapBox) is an open-source device that switches
things on when a Bitcoin Lightning payment arrives. This repository contains only the
website. Firmware, schematics and 3D print files live in the ZapBox repository.

## What's on the site

- **Info**: what the ZapBox is and which families of devices exist
- **Portfolio**: the individual models with their features and pictures
- **Applications**: examples of where a ZapBox can be used
- **Galleries**: photo galleries
- **Contact, imprint and privacy policy**

Everything is available in English (`/`) and German (`/de/`).

## How it works

The site is built with [React](https://react.dev), [React Router](https://reactrouter.com),
[Vite](https://vite.dev) and [Tailwind CSS](https://tailwindcss.com).

All pages are rendered to plain HTML files at build time. The web server only has to deliver
files: no database and no Node.js on the server.

| Folder / file       | Content                                              |
| ------------------- | ---------------------------------------------------- |
| `src/routes/`       | one file per page                                    |
| `src/components/`   | building blocks of the pages, including their texts  |
| `public/`           | images, favicon and server settings (`.htaccess`)    |
| `galleries/`        | one folder with photos per gallery                   |
| `scripts/`          | helpers that prepare the galleries and the `dist/` folder |

## Running it locally

You need [Node.js](https://nodejs.org) 22.22 or newer.

```bash
npm install
npm run dev       # development server with live reload
npm run build     # builds the finished website into dist/
npm run preview   # shows the built website locally
```

## Adding a gallery

Create a folder in `galleries/`, put the photos into it and run `npm run build`.
Each folder becomes its own page; the images are resized automatically.
Details (in German) are in [galleries/README.md](galleries/README.md).

## Publishing

Upload the content of `dist/` to any web server for static files. For uploading from
VS Code via SFTP there is a template in `.vscode/sftp.example.json`. Copy it to
`.vscode/sftp.json` and fill in your own server data. That file is ignored by Git.

## License

The source code is released under the [MIT License](LICENSE).

The license does not cover the photos and graphics (`public/images/`, `public/favicon.png`,
the photos in `galleries/`), the ZapBox name and logo, or the imprint and privacy policy
texts. Please replace them with your own if you reuse the code.
