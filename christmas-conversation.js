(() => {
  "use strict";

  const GROUP_STORAGE_KEY = "christmas-time-machine-group-v1";
  const ROOMS_PATH = "christmasConversationRooms";
  const questions = [
    "What is “dia de las velitas”? What do you do on that night ?",
    "What music do you listen to at Christmas ?",
    "Do you know anything about Christmas in the UK? What do you know about it ?",
    "What do you eat on Christmas Day? Or what is your favourite food eaten at Christmas time?",
    "When do people usually start decorating their houses?",
    "Do the different regions/“departamentos” of Colombia celebrate Christmas differently? Or is it the same everywhere ?",
    "how do you say “Santa Claus” in Colombia ?",
    "Can you tell us about Colombian New Years traditions? Do people do anything to be lucky in the new year ?",
    "do you celebrate Christmas on the 24th or the 25th of December ? Which day to you eat your Christmas meal and open presents ?",
    "what’s the best part about Christmas for you?"
  ];
  const config = window.CHRISTMAS_TIME_MACHINE_FIREBASE_CONFIG;
  const panel = document.querySelector("#christmas-conversation");
  const challengeContent = document.querySelector("#challenge-content");
  const state = {
    firebaseReady: false,
    auth: null,
    database: null,
    user: null,
    roomCode: null,
    userName: null,
    slot: null,
    roomData: null,
    unsubscribeRoom: null,
    renderedQuestion: null,
    renderedAnswer: null
  };
  let groupPanelOpen = false;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  panel.innerHTML = `
    <div class="group-conversation-card">
      <header class="group-conversation-heading">
        <div>
          <p class="eyebrow">GROUP CHALLENGE · UP TO 8 PARTICIPANTS</p>
          <h2 id="group-conversation-title">CHRISTMAS CONVERSATION 🎄</h2>
          <p class="group-conversation-subtitle">Let's share our Christmas traditions and memories!</p>
          <p class="group-conversation-description">Ten questions to discover how people celebrate Christmas in different places, especially in Colombia and the UK.</p>
        </div>
        <span class="group-conversation-icon" aria-hidden="true">🎄</span>
      </header>
      <button class="text-button group-back-button" type="button" data-group-action="close-panel">← BACK TO CHALLENGES</button>
      <div class="group-setup" id="group-setup">
        <label class="field-label" for="group-display-name">Your name for this room</label>
        <input id="group-display-name" type="text" maxlength="40" autocomplete="nickname" placeholder="Enter your name">
        <div class="group-room-actions">
          <button class="button button-gold" id="group-create-room" type="button" disabled>CREATE GROUP ROOM</button>
          <div class="group-join-controls">
            <label class="field-label" for="group-room-code">Room code</label>
            <input id="group-room-code" type="text" maxlength="8" autocomplete="off" placeholder="8-character code" aria-label="Room code">
            <button class="button button-outline" id="group-join-room" type="button" disabled>JOIN ROOM</button>
          </div>
        </div>
        <p class="group-host-note">The host saves the group answer and advances the shared question. Everyone in the room sees live updates. <a href="README.md#firebase-group-room-setup" target="_blank" rel="noopener">OPEN THE FIREBASE SETUP GUIDE</a></p>
        <p class="group-status" id="group-setup-status" role="status" aria-live="polite"></p>
      </div>
      <div class="group-live-room" id="group-live-room" hidden>
        <div class="group-room-bar">
          <div><span class="eyebrow">ROOM CODE</span><strong id="group-room-code-display" class="group-room-code-display"></strong></div>
          <div class="group-room-bar-actions">
            <button class="button button-outline" type="button" data-group-action="copy-code">COPY CODE</button>
            <button class="button button-quiet" type="button" data-group-action="leave-room">LEAVE ROOM</button>
          </div>
        </div>
        <div class="group-members-panel">
          <div class="group-members-heading"><strong>IN THE ROOM</strong><span id="group-member-count"></span></div>
          <ul class="group-members" id="group-members"></ul>
        </div>
        <p class="group-status" id="group-room-status" role="status" aria-live="polite"></p>
        <div id="group-question-content"></div>
      </div>
    </div>`;

  const setup = panel.querySelector("#group-setup");
  const liveRoom = panel.querySelector("#group-live-room");
  const setupStatus = panel.querySelector("#group-setup-status");
  const createButton = panel.querySelector("#group-create-room");
  const joinButton = panel.querySelector("#group-join-room");
  const roomCodeInput = panel.querySelector("#group-room-code");

  function setStatus(element, message, type) {
    element.textContent = message;
    element.dataset.type = type || "info";
  }

  function hasValidConfig() {
    const required = ["apiKey", "authDomain", "databaseURL", "projectId", "appId"];
    return Boolean(config && required.every((key) => {
      const value = config[key];
      return typeof value === "string" && value.trim() && !value.includes("YOUR_");
    }));
  }

  function updateSectionVisibility() {
    const challengeHeading = challengeContent.querySelector(".challenge-heading h2");
    const sharedSetsGrid = challengeContent.querySelector(".shared-questions .card-grid");
    const isChallengeGallery = Boolean(sharedSetsGrid)
      && Boolean(challengeHeading)
      && challengeHeading.textContent.includes("MYSTERY CHRISTMAS CARDS");
    if (!isChallengeGallery) {
      groupPanelOpen = false;
      panel.hidden = true;
      return;
    }

    if (!sharedSetsGrid.querySelector("[data-group-card]")) {
      const card = document.createElement("button");
      card.className = "memory-card extra-set-card group-conversation-launch-card";
      card.type = "button";
      card.dataset.groupCard = "true";
      card.setAttribute("aria-controls", "christmas-conversation");
      card.setAttribute("aria-expanded", String(groupPanelOpen));
      card.innerHTML = `<span class="card-art" aria-hidden="true">🎄</span>
        <strong>CHRISTMAS CONVERSATION</strong>
        <small>Let's share our Christmas traditions and memories!</small>
        <span class="reveal">GROUP GAME · UP TO 8 · OPEN →</span>`;
      sharedSetsGrid.append(card);
    }
    panel.hidden = !groupPanelOpen;
  }

  challengeContent.addEventListener("click", (event) => {
    const card = event.target.closest("[data-group-card]");
    if (!card) return;
    groupPanelOpen = !groupPanelOpen;
    panel.hidden = !groupPanelOpen;
    card.setAttribute("aria-expanded", String(groupPanelOpen));
    if (groupPanelOpen) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  async function closeGroupPanel() {
    groupPanelOpen = false;
    panel.hidden = true;
    const card = challengeContent.querySelector("[data-group-card]");
    if (card) {
      card.setAttribute("aria-expanded", "false");
      card.focus();
    }
  }

  function roomReference(code) {
    return state.firebase.database.ref(`${ROOMS_PATH}/${code}`);
  }

  function localRoomSession() {
    try {
      const saved = localStorage.getItem(GROUP_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error("Could not read the saved group-room ID:", error);
      setStatus(setupStatus, "The saved group-room ID could not be read. You can still create or join a room.", "error");
      return null;
    }
  }

  function saveLocalRoomSession(code, name) {
    try {
      localStorage.setItem(GROUP_STORAGE_KEY, JSON.stringify({
        roomId: code,
        participantName: name
      }));
      return true;
    } catch (error) {
      console.error("Could not save the group-room ID in this browser:", error);
      setStatus(setupStatus, "The room is connected, but this browser could not remember its room ID.", "error");
      return false;
    }
  }

  function clearLocalRoomSession() {
    try {
      localStorage.removeItem(GROUP_STORAGE_KEY);
    } catch (error) {
      console.error("Could not clear the saved group-room ID:", error);
      setStatus(setupStatus, "You left the room, but its saved room ID could not be cleared from this browser.", "error");
    }
  }

  function getDisplayName() {
    const name = panel.querySelector("#group-display-name").value.trim();
    if (!name) throw new Error("Enter your name before creating or joining a room.");
    if (name.length > 40) throw new Error("Names must be 40 characters or fewer.");
    return name;
  }

  function setBusy(busy) {
    createButton.disabled = busy || !state.firebaseReady;
    joinButton.disabled = busy || !state.firebaseReady;
    panel.querySelector("#group-display-name").disabled = busy;
    roomCodeInput.disabled = busy;
    panel.querySelector("#group-setup").dataset.busy = String(busy);
  }

  function generateRoomCode() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const randomBytes = new Uint8Array(8);
    crypto.getRandomValues(randomBytes);
    return Array.from(randomBytes, (byte) => alphabet[byte % alphabet.length]).join("");
  }

  async function createRoom() {
    const name = getDisplayName();
    setBusy(true);
    setStatus(setupStatus, "Creating a secure group room...", "info");
    try {
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const code = generateRoomCode();
        const roomRef = roomReference(code);
        const existing = await state.firebase.database.get(roomRef);
        if (existing.exists()) continue;
        const uid = state.user.uid;
        const now = Date.now();
        const room = {
          hostUid: uid,
          currentQuestion: 1,
          createdAt: now,
          slots: { "1": uid },
          participants: {
            [uid]: { name, joinedAt: now, slot: "1" }
          }
        };
        try {
          await state.firebase.database.set(roomRef, room);
        } catch (error) {
          const collisionCheck = await state.firebase.database.get(roomRef);
          if (collisionCheck.exists()) continue;
          throw error;
        }
        await activateRoom(code, name, "1");
        return;
      }
      throw new Error("A unique room code could not be created. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function claimParticipantSlot(code) {
    for (let slot = 1; slot <= 8; slot += 1) {
      const slotRef = state.firebase.database.ref(`${ROOMS_PATH}/${code}/slots/${slot}`);
      const result = await state.firebase.database.runTransaction(
        slotRef,
        (currentValue) => currentValue === null ? state.user.uid : undefined,
        { applyLocally: false }
      );
      if (result.committed) return String(slot);
    }
    throw new Error("This room already has 8 participants.");
  }

  async function joinRoom(code, name) {
    if (!/^[A-HJ-NP-Z2-9]{8}$/.test(code)) throw new Error("Enter a valid 8-character room code.");
    setBusy(true);
    setStatus(setupStatus, "Joining the group room...", "info");
    let claimedSlot = null;
    try {
      const roomRef = roomReference(code);
      const roomSnapshot = await state.firebase.database.get(roomRef);
      if (!roomSnapshot.exists()) throw new Error("Room not found. Check the code with the host.");
      const room = roomSnapshot.val();
      const existingMember = room.participants && room.participants[state.user.uid];
      const memberName = existingMember ? existingMember.name : name;
      claimedSlot = existingMember ? String(existingMember.slot) : await claimParticipantSlot(code);

      if (!existingMember) {
        const now = Date.now();
        const memberRef = state.firebase.database.ref(`${ROOMS_PATH}/${code}/participants/${state.user.uid}`);
        try {
          await state.firebase.database.set(memberRef, {
            name: memberName,
            joinedAt: now,
            slot: claimedSlot
          });
        } catch (error) {
          await state.firebase.database.remove(state.firebase.database.ref(`${ROOMS_PATH}/${code}/slots/${claimedSlot}`));
          claimedSlot = null;
          throw error;
        }
      }
      await activateRoom(code, memberName, claimedSlot);
    } finally {
      setBusy(false);
    }
  }

  async function registerDisconnectCleanup(code, slot) {
    const participantRef = state.firebase.database.ref(`${ROOMS_PATH}/${code}/participants/${state.user.uid}`);
    const slotRef = state.firebase.database.ref(`${ROOMS_PATH}/${code}/slots/${slot}`);
    try {
      await state.firebase.database.onDisconnect(participantRef).remove();
      await state.firebase.database.onDisconnect(slotRef).remove();
    } catch (error) {
      console.error("Could not register group-room disconnect cleanup:", error);
      setStatus(panel.querySelector("#group-room-status"), "Connected, but automatic participant cleanup is unavailable. Use LEAVE ROOM when finished.", "error");
    }
  }

  async function activateRoom(code, name, slot) {
    state.roomCode = code;
    state.userName = name;
    state.slot = String(slot);
    panel.querySelector("#group-display-name").value = name;
    saveLocalRoomSession(code, name);
    setup.hidden = true;
    liveRoom.hidden = false;
    await registerDisconnectCleanup(code, state.slot);
    if (state.unsubscribeRoom) state.unsubscribeRoom();
    const roomRef = roomReference(code);
    state.unsubscribeRoom = state.firebase.database.onValue(roomRef, (snapshot) => {
      if (!snapshot.exists()) {
        state.roomData = null;
        liveRoom.hidden = true;
        setup.hidden = false;
        setStatus(setupStatus, "This group room is no longer available. Create a new room or ask the host for another code.", "error");
        clearLocalRoomSession();
        return;
      }
      state.roomData = snapshot.val();
      renderRoom();
    }, (error) => {
      console.error("Could not receive live group-room updates:", error);
      setStatus(panel.querySelector("#group-room-status"), "Live room updates stopped. Check your connection and try rejoining.", "error");
    });
  }

  function renderRoom() {
    const room = state.roomData;
    if (!room || !state.user) return;
    const participants = Object.entries(room.participants || {});
    const isHost = room.hostUid === state.user.uid;
    const currentQuestion = Number(room.currentQuestion) || 1;
    const savedAnswer = room.answers && room.answers[String(currentQuestion)];
    const answerText = savedAnswer && typeof savedAnswer.answer === "string" ? savedAnswer.answer : "";
    const currentInput = panel.querySelector("#group-answer");
    const keepDraft = Boolean(
      currentInput
      && document.activeElement === currentInput
      && state.renderedQuestion === currentQuestion
      && state.renderedAnswer === answerText
    );
    const draft = keepDraft ? currentInput.value : answerText;

    panel.querySelector("#group-room-code-display").textContent = state.roomCode;
    panel.querySelector("#group-member-count").textContent = `${participants.length} / 8`;
    panel.querySelector("#group-members").innerHTML = participants.map(([uid, member]) => `
      <li><span>${escapeHTML(member.name || "Participant")}</span>${uid === room.hostUid ? '<b class="group-host-badge">HOST</b>' : ""}</li>`).join("");
    setStatus(panel.querySelector("#group-room-status"), `${isHost ? "You are the host." : "The host controls saving and moving to the next question."} ${participants.length} participant${participants.length === 1 ? "" : "s"} connected.`, "info");

    const questionContent = panel.querySelector("#group-question-content");
    if (currentQuestion > questions.length) {
      questionContent.innerHTML = `<section class="group-complete-panel">
        <p class="eyebrow">CONVERSATION COMPLETE</p>
        <h3>CONGRATULATIONS! 🎄</h3>
        <p>You have completed the Christmas Conversation Challenge!</p>
        <div class="group-answer-review">${questions.map((question, index) => {
          const response = room.answers && room.answers[String(index + 1)];
          return `<article class="group-answer-card">
            <p class="eyebrow">QUESTION ${index + 1}</p>
            <h4>${escapeHTML(question)}</h4>
            <p class="group-review-answer"><strong>GROUP ANSWER</strong><br>${escapeHTML(response && response.answer ? response.answer : "No group answer was saved.")}</p>
          </article>`;
        }).join("")}</div>
      </section>`;
      state.renderedQuestion = currentQuestion;
      state.renderedAnswer = "";
      return;
    }

    const questionNumber = currentQuestion;
    const question = questions[questionNumber - 1];
    const progress = Math.round((questionNumber / questions.length) * 100);
    questionContent.innerHTML = `<section class="group-question-card">
      <div class="group-question-top">
        <p class="eyebrow">QUESTION ${questionNumber} OF ${questions.length}</p>
        <strong>${questionNumber}/${questions.length}</strong>
      </div>
      <div class="question-progress-track" role="progressbar" aria-label="Christmas Conversation progress" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${questionNumber}">
        <span style="width:${progress}%"></span>
      </div>
      <h3>${escapeHTML(question)}</h3>
      <p class="group-answer-label">GROUP ANSWER · VISIBLE TO EVERYONE</p>
      ${isHost ? `<label class="field-label" for="group-answer">Write the answer agreed on by the group</label>
        <textarea id="group-answer" rows="4" maxlength="4000" placeholder="The host writes the shared answer here...">${escapeHTML(draft)}</textarea>
        <div class="group-question-actions">
          <button class="button button-quiet" type="button" data-group-action="save-answer">SAVE GROUP ANSWER</button>
          <button class="button button-gold" type="button" data-group-action="next-question"${savedAnswer && savedAnswer.completed ? "" : " disabled"}>NEXT QUESTION <span aria-hidden="true">→</span></button>
        </div>` : `<div class="group-shared-answer">${answerText ? escapeHTML(answerText) : "The group answer will appear here after the host saves it."}</div>`}
    </section>`;
    state.renderedQuestion = currentQuestion;
    state.renderedAnswer = answerText;
  }

  async function saveGroupAnswer() {
    const questionNumber = Number(state.roomData.currentQuestion);
    const question = questions[questionNumber - 1];
    const answerInput = panel.querySelector("#group-answer");
    const answer = answerInput ? answerInput.value.trim() : "";
    if (!answer) {
      setStatus(panel.querySelector("#group-room-status"), "Write the answer agreed on by the group before saving.", "error");
      if (answerInput) answerInput.focus();
      return;
    }
    const record = {
      roomId: state.roomCode,
      questionId: `christmas-conversation-${String(questionNumber).padStart(2, "0")}`,
      questionNumber,
      question,
      answer,
      completed: true,
      updatedAt: Date.now()
    };
    await state.firebase.database.set(
      state.firebase.database.ref(`${ROOMS_PATH}/${state.roomCode}/answers/${questionNumber}`),
      record
    );
    setStatus(panel.querySelector("#group-room-status"), "Group answer saved and shared with everyone in the room.", "success");
  }

  async function nextQuestion() {
    const questionNumber = Number(state.roomData.currentQuestion);
    const savedAnswer = state.roomData.answers && state.roomData.answers[String(questionNumber)];
    if (!savedAnswer || !savedAnswer.completed) {
      setStatus(panel.querySelector("#group-room-status"), "Save the group answer before moving on.", "error");
      return;
    }
    await state.firebase.database.set(
      state.firebase.database.ref(`${ROOMS_PATH}/${state.roomCode}/currentQuestion`),
      questionNumber + 1
    );
  }

  async function leaveRoom() {
    const code = state.roomCode;
    const slot = state.slot;
    if (!code || !slot || !state.user) return;
    const participantRef = state.firebase.database.ref(`${ROOMS_PATH}/${code}/participants/${state.user.uid}`);
    const slotRef = state.firebase.database.ref(`${ROOMS_PATH}/${code}/slots/${slot}`);
    try {
      await state.firebase.database.onDisconnect(participantRef).cancel();
      await state.firebase.database.onDisconnect(slotRef).cancel();
      await state.firebase.database.remove(participantRef);
      await state.firebase.database.remove(slotRef);
      if (state.unsubscribeRoom) state.unsubscribeRoom();
      state.unsubscribeRoom = null;
      state.roomCode = null;
      state.slot = null;
      state.roomData = null;
      state.renderedQuestion = null;
      state.renderedAnswer = null;
      clearLocalRoomSession();
      liveRoom.hidden = true;
      setup.hidden = false;
      setStatus(setupStatus, "You left the group room.", "success");
    } catch (error) {
      console.error("Could not leave the group room cleanly:", error);
      setStatus(panel.querySelector("#group-room-status"), `Could not leave the room: ${error.message}`, "error");
    }
  }

  async function copyRoomCode() {
    try {
      await navigator.clipboard.writeText(state.roomCode);
      setStatus(panel.querySelector("#group-room-status"), "Room code copied. Share it with the other participants.", "success");
    } catch (error) {
      console.error("Could not copy the room code:", error);
      setStatus(panel.querySelector("#group-room-status"), `Copy is unavailable. Share this room code: ${state.roomCode}`, "error");
    }
  }

  function reportActionError(error) {
    console.error("Christmas Conversation room action failed:", error);
    const roomStatus = panel.querySelector("#group-room-status");
    if (!liveRoom.hidden && roomStatus) setStatus(roomStatus, error.message || "The group-room action failed.", "error");
    else setStatus(setupStatus, error.message || "The group-room action failed.", "error");
  }

  function preparePanel() {
    if (!hasValidConfig()) {
      createButton.disabled = true;
      joinButton.disabled = true;
      setStatus(setupStatus, "Live group rooms are not enabled yet. Add your Firebase web configuration and follow the setup guide before creating a room.", "error");
      return;
    }
    setStatus(setupStatus, "Connecting to the group-room service...", "info");
  }

  async function initializeFirebase() {
    if (!hasValidConfig()) return;
    try {
      const version = "11.10.0";
      const [appSdk, authSdk, databaseSdk] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${version}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${version}/firebase-auth.js`),
        import(`https://www.gstatic.com/firebasejs/${version}/firebase-database.js`)
      ]);
      const appName = "christmas-time-machine-group";
      const existingApp = appSdk.getApps().find((app) => app.name === appName);
      const app = existingApp || appSdk.initializeApp(config, appName);
      state.firebase = {
        auth: authSdk,
        database: {
          ...databaseSdk,
          ref: (path) => databaseSdk.ref(state.database, path),
          get: (reference) => databaseSdk.get(reference),
          set: (reference, value) => databaseSdk.set(reference, value),
          remove: (reference) => databaseSdk.remove(reference),
          runTransaction: (reference, updater, options) => databaseSdk.runTransaction(reference, updater, options),
          onDisconnect: (reference) => databaseSdk.onDisconnect(reference),
          onValue: (reference, next, error) => databaseSdk.onValue(reference, next, error)
        }
      };
      state.auth = authSdk.getAuth(app);
      state.database = databaseSdk.getDatabase(app);
      await state.auth.authStateReady();
      if (!state.auth.currentUser) await authSdk.signInAnonymously(state.auth);
      state.user = state.auth.currentUser;
      if (!state.user) throw new Error("Firebase did not create an anonymous participant session.");
      state.firebaseReady = true;
      createButton.disabled = false;
      joinButton.disabled = false;
      setStatus(setupStatus, "Group-room service connected. Create a room or enter the host's code.", "success");
      const savedSession = localRoomSession();
      if (savedSession && savedSession.roomId && savedSession.participantName) {
        panel.querySelector("#group-display-name").value = savedSession.participantName;
        await joinRoom(String(savedSession.roomId).toUpperCase(), savedSession.participantName);
      }
    } catch (error) {
      console.error("Could not connect to Firebase for Christmas Conversation:", error);
      setStatus(setupStatus, `Could not connect to Firebase: ${error.message}`, "error");
    }
  }

  createButton.addEventListener("click", () => {
    createRoom().catch(reportActionError);
  });
  joinButton.addEventListener("click", () => {
    const code = roomCodeInput.value.trim().toUpperCase();
    try {
      joinRoom(code, getDisplayName()).catch(reportActionError);
    } catch (error) {
      reportActionError(error);
    }
  });
  roomCodeInput.addEventListener("input", () => {
    roomCodeInput.value = roomCodeInput.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g, "").slice(0, 8);
  });
  panel.addEventListener("click", (event) => {
    const button = event.target.closest("[data-group-action]");
    if (!button) return;
    const action = button.dataset.groupAction;
    const actions = {
      "save-answer": saveGroupAnswer,
      "next-question": nextQuestion,
      "leave-room": leaveRoom,
      "copy-code": copyRoomCode,
      "close-panel": closeGroupPanel
    };
    if (actions[action]) actions[action]().catch(reportActionError);
  });

  preparePanel();
  new MutationObserver(updateSectionVisibility).observe(challengeContent, { childList: true, subtree: true });
  updateSectionVisibility();
  initializeFirebase();
})();
