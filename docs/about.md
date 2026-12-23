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

## Adding a screenshot

The page [Screenshots](screenshots/index.md) is `docs/screenshots/index.md`, and its pictures are beside it.

1. Check that the picture shows nothing private. This repository is public, and a picture stays in its history after it
   is removed.
2. Save it as WebP in `docs/screenshots/`, named by date and subject, such as `2026-12-23-chat.webp`. At 3456 pixels wide
   they are 60 to 300 kB.
3. Add a block to `docs/screenshots/index.md`, where it fits:

```markdown
<div class="screenshot" markdown>

![What the picture shows, for those who cannot see it](2026-12-23-chat.webp){ loading=lazy }

### What you can do with it

One paragraph that describes it.

</div>
```

The large view, with its arrows to the previous and the next picture, follows the page by itself. To take a new picture
of something that is already shown, replace the file and the name in the page. The chat picture is also shown in the
README of [neoneye/rainbox-code](https://github.com/neoneye/rainbox-code), by its address here.

## How it is published

GitHub gives each repository one site, and the address `/rainbox/` belongs to the repository
[neoneye/rainbox](https://github.com/neoneye/rainbox), which holds the page. So that repository's workflow
(`.github/workflows/pages.yml`) builds both: the page with Jekyll, and this documentation into the folder
`documentation`. It runs when the page changes, and once a day to pick up changes here. To publish a change here at
once, start the workflow "Pages" by hand in that repository.

A push to this repository only checks that the documentation builds (`.github/workflows/check.yml`).

## Google Analytics

The published site counts visits with Google Analytics (`G-2F6NE7JWTR`): the page loads it from a short script in the
head of its `index.html`, the documentation from `docs/javascripts/analytics.js`. Both load it only when the address is
`neoneye.github.io` and the browser is not driven by a test or a script, so it stays off with the local server, in a page
opened from disk, and in a copy published under another account. A custom domain would have to be added to both checks.
RainBox itself does not use it.
