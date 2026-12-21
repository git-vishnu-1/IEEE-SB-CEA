# IEEE SB CEA Website

The official website for the IEEE Student Branch at the College of Engineering Adoor (IEEE SB CEA).

The site presents branch information, executive committee members, events, achievements, technical societies, and a responsive light/dark interface. It is built with plain HTML, CSS, and JavaScript, with page content loaded from JSON files.

## Features

- Responsive layout for desktop and mobile
- Light and dark themes
- Executive committee listings grouped by position and chapter
- Event filtering by term and society
- Achievement filtering by term
- Branch and chapter logo assets
- Scroll progress, reveal animations, counters, and page transitions
- JSON-based content management

## Pages

| Page                | Description                                                       |
| ------------------- | ----------------------------------------------------------------- |
| `index.html`        | Branch overview, recent events, chapters, and featured leadership |
| `execom.html`       | Executive committee members by term and group                     |
| `events.html`       | Events with term and society filters                              |
| `achievements.html` | Awards and achievements by term                                   |

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- JSON
- Google Fonts

## Project Structure

```text
.
├── index.html
├── execom.html
├── events.html
├── achievements.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── data/
│   ├── events.json
│   ├── achievements.json
│   └── execom/
│       ├── index.json
│       └── 2025-2026.json
└── assets/
    └── logos/
```

## Contributing

1. Fork the repository.
2. Create a branch for your change.
3. Update the relevant HTML, CSS, JavaScript, JSON, or assets.
4. Start a local server and verify the affected pages.
5. Open a pull request with a clear summary and screenshots when the UI changes.
