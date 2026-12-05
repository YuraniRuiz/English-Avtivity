# The Christmas Time Machine

An English-learning game about childhood Christmas memories and holiday traditions.

Challenge 1 includes four mystery cards with three unique questions each, plus four separate question sets: Christmas in Colombia, Christmas in England, the player's Christmas experience, and ten Christmas Conversation questions. Answers are saved per question in this browser, and the four mystery cards have individual completion states. Challenges 2–5 remain part of the game.

## Run locally

Open `index.html` in a modern browser, or run a local web server from this folder:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000`.

## Local answers storage

The game stores progress in the browser's `localStorage` under the key `christmas-time-machine-v2`. Each saved answer includes its set name, question ID and text, response, answer date, and completion state. Progress is saved automatically while typing and when the save button is used. A reset control asks for confirmation before clearing saved answers.

On first use, progress from the previous `christmas-time-machine-v1` local-storage key or the older IndexedDB database is migrated when available. Answers stay in the current browser on the current device. They are not uploaded to GitHub and are not synchronized between devices. Clearing browser data can remove them.

## Publish with GitHub Pages

1. Create an empty repository on GitHub.
2. Add it as the `origin` remote for this project and push the `main` branch.
3. In the repository settings, enable GitHub Pages and deploy from the `main` branch root.

GitHub Pages hosts the game files only. It does not collect or store player answers.
