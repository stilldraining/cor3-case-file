# COR3 // Case File

A fan-made companion wiki for [cor3.gg](https://cor3.gg), the browser ARG. It collects the people, places, organisations, documents and open questions from the story into one searchable case file, chapter by chapter.

This is an unofficial fan project. It is not affiliated with or endorsed by the makers of cor3.gg.

## What's in this repo

- `content/`: the case file itself, written as YAML (people, places, documents, story, open questions).
- `src/`: the build script, the page's code and styles, and a small local preview server.
- `web/`: an experimental React version of the page.

## What's not included

The game's own material stays out of this repo: downloaded images, video and audio (`assets/`), word-for-word transcripts of in-game documents (`text/`) and the download list (`manifest.json`). Those belong to the game's creators.

Because of that, the build can't be run from this repo alone. `src/build.mjs` reads the transcripts from `text/` and the page expects images in `assets/`.

## Building (with the game files present)

```sh
npm install
node src/build.mjs     # writes index.html and app/
node src/serve.mjs     # preview at http://localhost:4173
```

## Licence

The original writing and code in this repo are licensed under [CC BY-NC 4.0](LICENSE). Game names, story, characters and quoted text belong to their respective owners.
