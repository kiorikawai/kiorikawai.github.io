# Kiori Kawai: home page capture

Captured from https://www.kiorikawai.com/home on 2026-11-30. This is a standalone working folder, not the site's home route.

- `index.html`: preview with local asset links. Links to other pages still point to their live destinations.
- `source.html`: the unmodified HTML response, retained for comparison. Opening this version can contact the live site.
- `assets/`: images in their served formats, responsive variants, fonts, the SVG icon sheet, CSS, and JavaScript. Search for `IMG_8395-original.jpeg` and `IMG_8392+2-original.jpeg` for the two source photographs.
- `typekit.css`: the font declarations captured from the live browser, linked to the downloaded font files for local review. Check font licensing before publishing a self-hosted version.
- `assets.json`: maps the original resource URLs to local filenames and records download exceptions.

Desktop (1280px) and mobile (390px) previews were tested over local HTTP with external network requests blocked. Both displayed the biography, logo, and photos and loaded the fonts without JavaScript errors. The local preview redirects two script loaders to the downloaded chunks; their unmodified vendor bundles are also present.

Squarespace backend services are not part of a static capture. Its analytics endpoint is absent. One optional dialog icon (`icon-plus-16-dark.png`) redirected to a host with an invalid TLS certificate and was not downloaded. Neither preview requested it.
