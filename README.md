# ✦ CV-Portfolio

A one-page CV and portfolio with a waving 3D lucky cat, built with plain HTML, CSS and JS plus Three.js (stored in `vendor/`). There's no build step.

## Run it

```bash
cd portfolio && python3 -m http.server 8000
```
Then open http://localhost:8000. You need a local server because ES modules don't load from `file://`.

## Files

| File | What it is |
|---|---|
| `data.js` | **All your content**: name, bio, skills, experience and projects. Edit this one. |
| `index.html` | Page structure (Hero, About, Work, CV, Contact) |
| `styles.css` | Palette variables at the top, then the layout |
| `main.js` | Fills the page from `data.js` |
| `cat.js` | The 3D lucky cat (Three.js, toon-shaded with outlines) |

## Palette

| Name | Hex | Used for |
|---|---|---|
| Fae Fruit | `#D97352` | accents, sparkles, contact button |
| Opal | `#6850AD` | secondary text, sparkles, shadows |
| Blood Bargain | `#6B0733` | headings, collar, primary button |
| Thorn Crown | `#2D1036` | body text, outlines |
| Café pink | `#F7BFDA` | page background |

## Adding a project

1. Put an image in `assets/`, for example `assets/illustration-8.jpg`.
2. Copy one project object in `data.js`, then fill in `title`, `year`, `tags`, `text`, `color` (`fruit`, `opal`, `blood` or `thorn`), `image` and, if you have one, `url`.

## Prompts to grow it with Claude Code

Paste any of these into Claude Code from this folder:

- *"Add a project detail page: clicking a card opens a full-screen case study with a gallery, using the same palette and rounded pill style."*
- *"Add filter chips above the Work grid that filter projects by tag."*
- *"Show each project's palette as swatch pills like my palette card (name, HEX, RGB), driven by a `palette` array in data.js."*
- *"Make the lucky cat react to scroll: it turns to look at the section you're reading and waves faster in Contact."*
- *"Add a dark 'Thorn Crown' theme toggle; the cat gets a Blood Bargain glow at night."*
- *"Add a Spanish/English language toggle, with the text in data.js."*
- *"Deploy this to GitHub Pages."*
