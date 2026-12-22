---
description: "How the RainBox documentation is built with Zensical and published below the page."
---

# This documentation

It lives in its own repository, [neoneye/rainbox-docs](https://github.com/neoneye/rainbox-docs), and is published below
the page, at <https://neoneye.github.io/rainbox/documentation/>.

## Changing it

With Python 3.11 or later:

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/zensical serve
```

Open <http://localhost:8000/rainbox/documentation/>. The pages are Markdown files under `docs/`, and the menu is the
`nav` in `mkdocs.yml`.

## How it is published

GitHub gives each repository one site, and the address `/rainbox/` belongs to the repository
[neoneye/rainbox](https://github.com/neoneye/rainbox), which holds the page. So that repository's workflow
(`.github/workflows/pages.yml`) builds both: the page with Jekyll, and this documentation into the folder
`documentation`. It runs when the page changes, and once a day to pick up changes here. To publish a change here at
once, start the workflow "Pages" by hand in that repository.

A push to this repository only checks that the documentation builds (`.github/workflows/check.yml`).
