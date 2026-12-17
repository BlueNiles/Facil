# Facil

Fácil is a beginner-friendly Spanish quiz that runs entirely in the browser. It currently includes five multiple-choice grammar questions with explanations, immediate feedback, and saved progress.

## Features

- Five-question Spanish grammar quiz
- An explanation for the correct answer and for each wrong option
- Progress and per-question answers saved in `localStorage`
- Screen-reader announcements for feedback and results
- No dependencies or build step

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy

Fácil is a static site. Publish `index.html` with GitHub Pages or any static host. No server, API key, or build step is required.

## Planned

AI tutoring, vocabulary practice, mistake review, and audio are not implemented yet.
