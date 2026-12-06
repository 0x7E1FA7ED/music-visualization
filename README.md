# Music Visualization

A field of 0s and 1s moves with a built-in demo or a local MP3. This browser project revisits a 2015 Processing sketch.

[Live demo](https://www.legoliu.me/music-player/)

![Music Visualization preview](./music-visualization.webp)

## Run locally

In the repository root, start a static server:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://localhost:8000](http://localhost:8000).

## How it works

A Web Audio analyser uses FFT to measure frequency bands. The sketch uses these signals to drive changes in digit size, movement, and formation.
