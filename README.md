# Streaming Service Template

A template for the website of a video streaming service, made with HTML, CSS and JavaScript only.

It covers the interface. Signing in, searching, sorting, saving to a list, reviewing and commenting are left for you to connect to your own server.

## Running

There is nothing to install or build, but the pages need a local server: browsers block JavaScript modules in pages opened straight from the disk.

```bash
git clone https://github.com/felipe-coletti/streaming-service
cd streaming-service
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Making it yours

- **Content:** the works and the categories are in `src/data/works.json`. A series has `episodes`, and a film has its own `image` and `video` instead. Images and videos can be files of the project, written from its root, or full addresses. To read from a server, change `loadWorks` in `src/scripts/works.js`.
- **Colors:** they are variables at the top of `src/styles/global.css`.
- **Name:** replace `Name` in `src/components/header/app-header.js`, in `404.html` and in the titles of the pages.
- **Forms:** `src/scripts/account.js` is where the account pages would talk to your server.

## Hosting

Any static hosting works, GitHub Pages included. The pages find each other from wherever the site is, except for `404.html`: it appears at any address, so it needs to know where the site starts. Set that in its `<base>`: the name of the repository between slashes for a project on GitHub Pages, or `/` for a site at the root of its domain.

## Decisions

- **No dependencies:** a template is copied and kept for years, and whoever copies it would inherit every dependency to update. The components are Web Components, which browsers run as they are.
- **One HTML file per page:** the browser does the navigation, so there is no router, and the hosting needs no configuration. The address says what to show, as in `work.html?id=1`.
- **Nothing from other sites:** the icons and the placeholder images are in the project, so it works offline.

## License

[MIT](LICENSE). The icons are from [Phosphor](https://phosphoricons.com), also under the [MIT License](src/assets/licenses/phosphor.txt).
