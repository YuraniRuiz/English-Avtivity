# The Christmas Time Machine

An English-learning game about childhood Christmas memories and holiday traditions.

Challenge 1 includes four mystery cards with three unique questions each, plus separate shared question sets for Christmas in Colombia, Christmas in England, and the player's Christmas experience. The shared sets appear once and are not repeated inside each mystery card.

## Run locally

Open `index.html` in a modern browser. For the most reliable IndexedDB support, run a local web server from this folder:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000`.

## Local answers database

The game stores its progress in the browser's IndexedDB database named `christmas-time-machine`, in the `game-progress` object store. Existing progress from the previous local-storage version is migrated automatically when the game first opens.

Answers stay in the current browser on the current device. They are not uploaded to GitHub and are not synchronized between devices. Clearing browser data can remove them.

## Publish with GitHub Pages

1. Create an empty repository on GitHub.
2. Add it as the `origin` remote for this project and push the `main` branch.
3. In the repository settings, enable GitHub Pages and deploy from the `main` branch root.

GitHub Pages hosts the game files only. It does not collect or store player answers.
