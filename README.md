# The Christmas Time Machine

An English-learning game about childhood Christmas memories and holiday traditions.

Challenge 1 includes four mystery cards with three unique questions each, plus separate question sets for Christmas in Colombia, Christmas in England, and the player's Christmas experience. Answers are saved per question, and the four mystery cards have individual completion states. Challenges 2–5 remain part of the game.

## Run locally

Open `index.html` in a modern browser, or run a local web server from this folder:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000`.

## Local answers storage

The game stores progress in the browser's `localStorage` under the key `christmas-time-machine-v2`. Each saved answer includes its set name, question ID and text, response, answer date, and completion state. Progress is saved automatically while typing and when the save button is used. A reset control asks for confirmation before clearing saved answers.

On first use, progress from the previous `christmas-time-machine-v1` local-storage key or the older IndexedDB database is migrated when available. Answers stay in the current browser on the current device. They are not uploaded to GitHub and are not synchronized between devices. Clearing browser data can remove them.

## Firebase group-room setup

The separate **Christmas Conversation** feature uses Firebase Realtime Database so up to eight people can join the same room and see the current question and saved group answer live. It does not replace or read the existing game-progress key. Each browser remembers only its group-room ID and display name in `christmas-time-machine-group-v1`; group answers are stored in Firebase with the room ID, question number and text, answer, and completion state.

The room buttons remain disabled until Firebase is configured:

1. Create a project at [Firebase Console](https://console.firebase.google.com/) and add a Web app.
2. Copy the Web app's `apiKey`, `authDomain`, `projectId`, `appId`, and the Realtime Database URL into `firebase-config.js`. Copy the exact database URL shown in Firebase; its domain can vary by region.
3. In **Authentication → Sign-in method**, enable **Anonymous**.
4. In **Realtime Database**, create a database. Open its **Rules** tab, replace the rules with the contents of `firebase.database.rules.json`, and publish them.
5. Commit and publish the project. Open the game, create a room, and share its eight-character code with up to seven other participants.

The Firebase Web app configuration is public client configuration, not a server credential. Never put a service-account key or private credential in this website. The database rules require anonymous authentication, limit each room to eight participant slots, and restrict answer saving and question advancement to the host. Rooms and their group answers remain in Realtime Database until deleted from the Firebase Console.

## Publish with GitHub Pages

1. Create an empty repository on GitHub.
2. Add it as the `origin` remote for this project and push the `main` branch.
3. In the repository settings, enable GitHub Pages and deploy from the `main` branch root.

GitHub Pages hosts the game files only. It does not collect or store player answers.
