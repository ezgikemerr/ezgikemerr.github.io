# Ezgi Kemer Alp · My Data Portfolio

An interactive 3D portfolio showcasing 14 projects in data science, machine learning, multi-agent AI, and big data engineering.

**Live portfolio:** [ezgikemerr.github.io](https://ezgikemerr.github.io/)

Scroll through the garden and select a flower to open a project card. The site opens in English for first-time visitors and remembers their language and motion preferences. Use the **TR** button to switch to Turkish.

## Run locally

Extract the ZIP and open the folder containing `index.html`. On Windows, open a terminal in that folder and run:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/) in your browser. Press Ctrl+C to stop the server. Serving the files over HTTP allows the browser to load the 3D flower models.

## Publish with GitHub Pages

Place the site files at the repository root, including `index.html`, `.nojekyll`, and the `assets/` folder. In **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/ (root)**. GitHub Pages publishes updates when you commit changes to the publishing branch.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and metadata |
| `garden.js` | Project content, headings, links, and language preferences |
| `journey.js` | Scroll-driven scenes and falling flowers |
| `models.js` | WebGL flower rendering |
| `style.css`, `journey.css` | Layout, typography, and responsive styles |
| `assets/` | 3D models, flower images, and fonts |

The site runs entirely in the browser using HTML, CSS, JavaScript, Canvas, and WebGL. It requires no build step or API key.
