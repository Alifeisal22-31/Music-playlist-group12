# Group 12 - Music Playlist 

A simple music playlist web  built with HTML, CSS and JavaScript.
It shows Kenyan songs, their duration, allows liking songs and reordering the playlist.

## Features

1.  **Duration & Total Length**
    - Each song duration is stored in seconds (`durationSec`) and displayed as `m:ss` e.g. `245` -> `4:05`.
    - Total playlist length is shown at the top: `Total playlist duration: 22:05`.
    - It is calculated by adding all `durationSec` values with `reduce()` and then formatting the sum.

2.  **Liked / Liked Only Filter**
    - Each song has a **Liked checkbox** in the Liked column.
    - Checking / unchecking it toggles `liked` true/false for that song.
    - The count `Liked songs: 3` updates automatically.
    - The "Liked only" checkbox filters the list to show only liked songs.

3.  **Move Songs Up / Down**
    - Each song has **Up** and **Down** buttons.
    - Clicking them swaps the song with the one above/below it in the `songs` array, then re-renders the list.

## How to Run

1. Open the folder in VS Code.
2. Open `index.html` with Live Server (port 5502).
3. No installation needed.

## Files

- `index.html` - Structure (table, total duration, liked-only checkbox)
- `script.js` - Logic (data array, `formatTime`, `render()`, like toggle, filter, reorder)

## How It Works

- `songs` is an array of objects: `{ id, title, artist, durationSec, genre, liked }`
- `formatTime(seconds)` uses `Math.floor(seconds / 60)` for minutes and `seconds % 60` for seconds, and adds a leading `0` if seconds < 10.
- `render()` uses `forEach` loop to create a row for each song.
- `updateTotal()` uses `reduce()` to sum all durations.

## Group 12 Members
- Feisal Ali
- Paul Irungu
- Lorena Terah
- Malvin Muthoni
- Hassan Mohamed
