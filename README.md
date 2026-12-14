# Hamdouch: Personal Portfolio

A personal website presenting my front-end services, projects, CV .
Built with plain HTML5, CSS3 and JavaScript, with no frameworks or build step.

## Features

- **Three languages:** Arabic, French and English. The site opens in the first language supported by the visitor's browser. Arabic switches the layout to right-to-left (RTL).
- **Light and dark themes:** Blue and white for light mode, black and green for dark mode. The theme follows the system setting by default and can be toggled.
- **Responsive design:** Works from small phones to large desktops. All sizes use `rem`, so text and spacing respect the visitor's browser font settings.
- **Accessibility (WCAG 2.1 AA target):** Semantic landmarks, skip link, visible keyboard focus, labelled controls, sufficient colour contrast, and support for `prefers-reduced-motion`.
- **Clean structure:** Markup, styles, scripts and translations live in separate files.

## Screenshots

### Desktop
  **Light mode**
- ![ Light mode ](docs/screenshots/Desktop-Light-mode.jpg)
  **Dark mode**
- ![ Dark mode ](docs/screenshots/Desktop-Dark-mode.jpg)
  **Arabic layou**
- ![ Arabic layout ](docs/screenshots/Arabic%20layout.jpg)

### Mobile

- ![Mobile](docs/screenshots/Mobile.jpg)

  ## Live Site
[ Personal Portfolio Live ](https://hamdouch-09.github.io/Personal-Portfolio/)

## Project structure

```
Personal_Portfolio/
├── index.html                 # Page markup and section structure
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css         # Design tokens, layout, themes, responsive rules
│   ├── js/
│   │   ├── main.js            # Language detection, RTL switching, theme toggle
│   │   └── locales/
│   │       ├── ar.js          # Arabic translations
│   │       ├── fr.js          # French translations
│   │       └── en.js          # English translations
│   ├── img/
│   │   └── avatar.svg         # Placeholder avatar (also used as favicon)
│   └── cv/
│       └── cv.pdf             #  CV
└── docs/
    └── screenshots/           # Screenshots for this README
```

## Customization

**Text and translations.** All visible text lives in `assets/js/locales/`. Each file has the same keys, so when you change one language, update the others too.

**Projects.** Project cards are in the Projects section of `index.html`. Copy an existing `<li>` block to add a new project.

**Colors.** Edit the `[data-theme="light"]` and `[data-theme="dark"]` blocks at the top of `assets/css/styles.css`.

## Accessibility notes

- Every interactive element is reachable with the keyboard and shows a visible focus ring.
- A "Skip to content" link appears on first focus.
- External links open in a new tab, and the screen reader announces this.
- Animations are minimal and turned off when the visitor requests reduced motion.
- The decorative code block is hidden from assistive technology because it repeats information already present on the page.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The layout uses CSS Grid, Flexbox, `clamp()` and `color-mix()`. Older browsers receive a readable fallback layout.

## License

All rights reserved © Hamdouch. Feel free to use this project as a reference for learning.
