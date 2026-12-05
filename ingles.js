(() => {
  "use strict";

  const LEGACY_STORAGE_KEY = "christmas-time-machine-v1";
  const DATABASE_NAME = "christmas-time-machine";
  const DATABASE_VERSION = 1;
  const STORE_NAME = "game-progress";
  const RECORD_ID = "current";
  const cards = [
    {
      title: "THE BEST CHRISTMAS GIFT",
      icon: "🎁",
      description: "A surprise you still remember.",
      questions: [
        { question: "What was the best Christmas gift you received when you were a child?", support: "Think of a gift you received during your childhood." },
        { question: "Who gave you this gift?", support: "Name the person who gave it to you." },
        { question: "How did you feel when you opened it?", support: "Describe your feelings at that moment." }
      ],
      vocabulary: ["a gift = something you give or receive", "I received = I got", "when I was a child = during my childhood"]
    },
    {
      title: "FAMILY TRADITIONS",
      icon: "🕯️",
      description: "A special thing your family did.",
      questions: [
        { question: "What did your family usually do at Christmas?", support: "Describe something your family often did at Christmas." },
        { question: "Which family tradition did you enjoy the most?", support: "Choose the tradition you liked best." },
        { question: "What did your family do together before Christmas dinner?", support: "Think of an activity you shared before the meal." }
      ],
      vocabulary: ["usually = often or normally", "we visited = we went to see someone", "we celebrated = we had a special event"]
    },
    {
      title: "CHRISTMAS FOOD",
      icon: "🍪",
      description: "A delicious holiday favorite.",
      questions: [
        { question: "What food did you eat at Christmas when you were a child?", support: "Name a food you ate at Christmas as a child." },
        { question: "Who prepared the Christmas food in your family?", support: "Name the person who made the meal." },
        { question: "What did you like most about that food?", support: "Describe what made the food special for you." }
      ],
      vocabulary: ["food = something people eat", "we ate = we had as food", "my favorite = the one I liked best"]
    },
    {
      title: "A SPECIAL MEMORY",
      icon: "⭐",
      description: "A moment that made you smile.",
      questions: [
        { question: "What was your most unforgettable Christmas memory?", support: "Tell about a Christmas memory you will always remember." },
        { question: "Where were you during this special Christmas?", support: "Name the place where this memory happened." },
        { question: "What made this Christmas unforgettable?", support: "Describe what made this memory stand out." }
      ],
      vocabulary: ["I remember = I can think of it again", "unforgettable = impossible to forget", "I felt = I experienced an emotion"]
    }
  ];

  const colombiaQuestions = [
    { question: "When does Christmas start in your country?", support: "Think about the date or event that marks the beginning of Christmas." },
    { question: "What is the typical food at Christmas?", support: "Name a food that is often eaten at Christmas in your country." },
    { question: "Where do you celebrate Christmas?", support: "Describe the place where you celebrate." },
    { question: "What happens after the Christmas celebration?", support: "Describe what your family does after the celebration." },
    { question: "Who do you celebrate Christmas with?", support: "Name the people you celebrate with." }
  ];

  const englandQuestions = [
    { question: "What do people pull at Christmas dinner to find a paper crown and a joke?", support: "This festive item can contain a paper crown and a joke." },
    { question: "What do many families watch at a theatre during the Christmas season, with songs, comedy, and audience participation?", support: "Think of a lively festive theatre show for families." },
    { question: "Which plant is traditionally hung in a doorway and associated with a Christmas kiss?", support: "This is a plant linked to a Christmas kissing tradition." },
    { question: "What kind of song do people sing about Christmas traditions or stories?", support: "These festive songs are often sung by groups at Christmas." },
    { question: "What do people send to friends and relatives with a Christmas greeting?", support: "This is a written holiday greeting that can be sent by post." }
  ];

  const deinerQuestions = [
    { question: "What is Christmas like in your city?", support: "Describe the sights, sounds, and atmosphere in your city." },
    { question: "What do you do with your family at Christmas?", support: "Tell about activities you share with your family." },
    { question: "How do you prepare Christmas dinner?", support: "Describe how you plan or make the Christmas meal." },
    { question: "Where do you spend Christmas?", support: "Name the place where you spend Christmas." },
    { question: "What is the food most commonly consumed at Christmas in your city?", support: "Name a popular Christmas food in your city." }
  ];

  const storyPrompts = [
    { start: "When I was a child, I used to", example: "When I was a child, I used to play with my cousins." },
    { start: "Every Christmas, my family", example: "Every Christmas, my family visited my grandparents." },
    { start: "My favorite Christmas food was", example: "My favorite Christmas food was gingerbread." },
    { start: "I remember that one year", example: "I remember that one year we saw snow." },
    { start: "I always felt happy because", example: "I always felt happy because my family was together." }
  ];

  const riddles = [
    { clue: "I am something children wait for on Christmas morning. I am usually wrapped in colorful paper. What am I?", options: ["A present", "A snowflake", "A candle", "A stocking"], answer: "A present", hint: "You can open it. It is a gift." },
    { clue: "I am green, I have lights and decorations, and families put me in their homes. What am I?", options: ["A Christmas tree", "A reindeer", "A bell", "A mitten"], answer: "A Christmas tree", hint: "Families decorate me with ornaments." },
    { clue: "I am a sweet person made of cookie. Children sometimes decorate me with icing. What am I?", options: ["A snowman", "A gingerbread man", "A present", "A star"], answer: "A gingerbread man", hint: "I am made from a Christmas cookie." }
  ];

  const detective = {
    story: "When Mia was eight, her family visited Grandma on Christmas Eve. They made gingerbread cookies together and sang a song by the tree. Mia felt excited because her cousins were there, too.",
    questions: [
      { prompt: "What did Mia's family make?", options: ["A big cake", "Gingerbread cookies", "A Christmas tree"], answer: "Gingerbread cookies" },
      { prompt: "Who was with Mia at Grandma's house?", options: ["Her teacher", "Her neighbors", "Her cousins"], answer: "Her cousins" },
      { prompt: "What did the family do by the tree?", options: ["They sang a song", "They ate dinner", "They opened a window"], answer: "They sang a song" },
      { prompt: "How did Mia feel?", options: ["Tired", "Excited", "Sad"], answer: "Excited" }
    ]
  };

  const help = [
    { task: "Answer the unique questions on your selected card, then complete each separate Christmas question set once.", words: "gift = something you give or receive · family = the people close to you · celebrate = mark a special event · Christmas cracker = a festive paper tube with a small surprise · paper crown = a folded paper hat · pantomime = a lively family theatre show · mistletoe = a plant linked to a kissing tradition · carol = a traditional festive song · Christmas card = a greeting card sent at Christmas", grammar: "Use the simple past for finished memories: received, visited, ate, felt. Use the simple present for traditions: In England, people pull... Some families watch... Traditions can vary between families.", example: "Some families in England pull Christmas crackers at dinner. People may sing Christmas carols.", frame: "In England, some people ______ at Christmas. They may also ______." },
    { task: "Complete the five sentence beginnings with your own ideas. Your sentences can be short.", words: "used to = did something regularly in the past · usually = often · favorite = the one you like best · one year = in a particular year · because = gives a reason", grammar: "After “When I was a child,” use “used to + base verb” for a past habit. Use the simple past for finished actions: visited, ate, played.", example: "When I was a child, I used to visit my aunt.", frame: "When I was a child, I used to ______ with ______." },
    { task: "Read each clue and choose the Christmas word it describes.", words: "wrapped = covered in paper · colorful = having many colors · decorated = made more attractive · sweet = sugary", grammar: "The clues use the simple present to describe things: “I am…”, “I have…”, “I live…”. Look for the key details in each clue.", example: "It is wrapped in paper. You open it. It is a present.", frame: "I think it is ______ because the clue says ______." },
    { task: "Read the story and look for the answer in the text. You do not need to understand every word.", words: "visited = went to see someone · together = with one another · felt = experienced an emotion · excited = very happy and interested", grammar: "Stories often use the simple past. Look for verbs such as visited, made, sang, and felt; the answers are in the story.", example: "Question: What did they make? Answer: They made gingerbread cookies.", frame: "The story says they ______. So, the answer is ______." },
    { task: "Write five sentences about your childhood Christmas memories, with one idea in each sentence.", words: "I remember = I can think of it again · my family = the people in my family · I felt = I experienced an emotion · together = with one another", grammar: "Start with “When I was a child”. Remember to say “a child”, and use the simple past for finished actions: played, ate, visited.", example: "When I was a child, I played with my cousins. My family visited Grandma.", frame: "When I was a child, I ______. My family usually ______. I remember ______." }
  ];

  const state = {
    started: false,
    stage: 0,
    selectedCard: null,
    answers: {},
    riddleAnswers: {},
    detectiveAnswers: {},
    completed: []
  };

  const $ = (selector) => document.querySelector(selector);
  const startScreen = $("#start-screen");
  const gameScreen = $("#game-screen");
  const content = $("#challenge-content");
  const toast = $("#toast");
  let toastTimer;
  let gameDatabase = null;
  let localStorageFallback = false;
  let saveQueue = Promise.resolve();
  let saveErrorReported = false;

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function announce(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3000);
  }

  function saveState() {
    const snapshot = JSON.parse(JSON.stringify(state));
    if (gameDatabase) {
      $("#save-note").textContent = "Saving your answers to this browser...";
      saveQueue = saveQueue.then(() => writeDatabaseRecord(gameDatabase, snapshot)).then(() => {
        saveErrorReported = false;
        $("#save-note").textContent = "Your answers are saved in this browser's local database.";
      }).catch((error) => {
        $("#save-note").textContent = "Could not save to the local database. Keep this browser open and try again.";
        if (!saveErrorReported) {
          announce("Your answers could not be saved to the local database.");
          console.error("Could not save game progress to IndexedDB:", error);
          saveErrorReported = true;
        }
      });
      return;
    }

    if (localStorageFallback) {
      try {
        localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(snapshot));
        $("#save-note").textContent = "Saved in browser fallback storage. IndexedDB is unavailable.";
      } catch (error) {
        $("#save-note").textContent = "Your browser could not save this adventure. Keep this tab open to continue.";
        announce("Progress could not be saved in this browser.");
        console.error("Could not save game progress to local storage:", error);
      }
      return;
    }

    $("#save-note").textContent = "The local database is not ready. Your latest changes may not be saved.";
    announce("The local database is not ready. Please wait a moment and try again.");
  }

  function openGameDatabase() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB is not available in this browser context."));
        return;
      }
      const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(STORE_NAME)) {
          database.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Could not open the local database."));
      request.onblocked = () => reject(new Error("The local database upgrade is blocked by another open tab."));
    });
  }

  function readDatabaseRecord(database) {
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readonly");
      const request = transaction.objectStore(STORE_NAME).get(RECORD_ID);
      request.onsuccess = () => resolve(request.result ? request.result.state : null);
      request.onerror = () => reject(request.error || new Error("Could not read saved progress."));
      transaction.onabort = () => reject(transaction.error || new Error("Reading saved progress was aborted."));
    });
  }

  function writeDatabaseRecord(database, snapshot) {
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readwrite");
      transaction.objectStore(STORE_NAME).put({
        id: RECORD_ID,
        state: snapshot,
        updatedAt: new Date().toISOString()
      });
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error || new Error("Could not write saved progress."));
      transaction.onabort = () => reject(transaction.error || new Error("Saving progress was aborted."));
    });
  }

  function restoreState(parsed) {
    if (!parsed || typeof parsed !== "object") throw new Error("Saved game data is not an object.");
    state.started = Boolean(parsed.started);
    state.stage = Number.isInteger(parsed.stage) ? Math.min(5, Math.max(0, parsed.stage)) : 0;
    state.selectedCard = Number.isInteger(parsed.selectedCard) && parsed.selectedCard >= 0 && parsed.selectedCard < cards.length ? parsed.selectedCard : null;
    state.answers = parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {};
    state.riddleAnswers = parsed.riddleAnswers && typeof parsed.riddleAnswers === "object" ? parsed.riddleAnswers : {};
    state.detectiveAnswers = parsed.detectiveAnswers && typeof parsed.detectiveAnswers === "object" ? parsed.detectiveAnswers : {};
    state.completed = Array.isArray(parsed.completed) ? [...new Set(parsed.completed.filter((item) => Number.isInteger(item) && item >= 0 && item < 5))] : [];
  }

  function readLegacyState() {
    try {
      const saved = localStorage.getItem(LEGACY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error("Could not read previous saved progress:", error);
      announce("Previous saved progress could not be read.");
      return null;
    }
  }

  async function initializeStorage() {
    try {
      gameDatabase = await openGameDatabase();
      const saved = await readDatabaseRecord(gameDatabase);
      if (saved) {
        restoreState(saved);
      } else {
        const legacy = readLegacyState();
        if (legacy) {
          restoreState(legacy);
          await writeDatabaseRecord(gameDatabase, JSON.parse(JSON.stringify(state)));
          localStorage.removeItem(LEGACY_STORAGE_KEY);
        }
      }
      $("#save-note").textContent = "Your answers are saved in this browser's local database.";
      showStart();
    } catch (error) {
      gameDatabase = null;
      localStorageFallback = true;
      const legacy = readLegacyState();
      if (legacy) {
        try {
          restoreState(legacy);
        } catch (restoreError) {
          console.error("Could not restore previous saved progress:", restoreError);
        }
      }
      $("#save-note").textContent = "IndexedDB is unavailable. Progress will use browser fallback storage instead.";
      announce("The local database is unavailable here. Using browser fallback storage.");
      console.error("Could not initialize IndexedDB:", error);
      showStart();
    }
  }

  function stars() {
    return state.completed.length;
  }

  function updateProgress() {
    const finished = state.completed.length;
    $("#star-count").textContent = String(finished);
    $("#progress-count").textContent = `${finished} / 5`;
    $("#progress-fill").style.width = `${finished * 20}%`;
    $("#progress-bar").setAttribute("aria-valuenow", String(finished));
    $("#progress-label").textContent = state.stage === 5 ? "JOURNEY COMPLETE" : "YOUR JOURNEY";
  }

  function showStart() {
    startScreen.hidden = false;
    gameScreen.hidden = true;
    $("#start-button").disabled = false;
    $("#resume-button").disabled = false;
    $("#resume-button").hidden = !state.started;
    $("#start-button").textContent = state.started ? "START A NEW JOURNEY" : "START THE GAME";
  }

  function showGame() {
    startScreen.hidden = true;
    gameScreen.hidden = false;
    updateProgress();
    renderStage();
  }

  function beginJourney(resume) {
    if (!resume) {
      state.started = true;
      state.stage = 0;
      state.selectedCard = null;
      state.answers = {};
      state.riddleAnswers = {};
      state.detectiveAnswers = {};
      state.completed = [];
      saveState();
    } else {
      state.started = true;
      saveState();
    }
    showGame();
  }

  function header(index, title, intro) {
    return `<div class="challenge-heading">
      <span class="challenge-number">${String(index + 1).padStart(2, "0")}</span>
      <div><p class="eyebrow">CHALLENGE ${index + 1} OF 5</p><h2>${title}</h2></div>
    </div>
    <p class="challenge-intro">${intro}</p>`;
  }

  function helpButton() {
    return '<button class="help-link" type="button" data-action="help"><span aria-hidden="true">✦</span> HELP ME</button>';
  }

  function renderCards() {
    const chosen = state.selectedCard === null ? null : cards[state.selectedCard];
    const cardMarkup = cards.map((card, index) => `
      <button class="memory-card${state.selectedCard === index ? " selected" : ""}" type="button" data-card="${index}" aria-pressed="${state.selectedCard === index}">
        <span class="card-art" aria-hidden="true">${card.icon}</span>
        <strong>${card.title}</strong>
        <small>${card.description}</small>
        <span class="reveal">${state.selectedCard === index ? "CHALLENGE REVEALED ✓" : "CHOOSE THIS CARD →"}</span>
      </button>`).join("");
    const colombiaActivity = `
      <section class="colombia-panel" aria-labelledby="colombia-title">
        <div class="colombia-heading">
          <div><p class="eyebrow">EXTRA CONVERSATION PRACTICE</p><h3 id="colombia-title">CHRISTMAS IN COLOMBIA <span>— YEISON</span></h3></div>
          <span class="colombia-flag" aria-label="Colombia">🇨🇴</span>
        </div>
        <p class="colombia-intro">Answer all five questions in English. You can write one short sentence for each.</p>
        <ol class="colombia-questions">${colombiaQuestions.map((item, index) => `
          <li>
            <label class="field-label" for="colombia-answer-${index}">${index + 1}. ${escapeHTML(item.question)}</label>
            <p class="translation"><strong>In other words:</strong> ${escapeHTML(item.support)}</p>
            <input id="colombia-answer-${index}" type="text" data-colombia-answer="${index}" placeholder="Write your answer in English..." value="${escapeHTML(state.answers[`colombia-${index}`] || "")}">
          </li>`).join("")}</ol>
        <p class="example-note">Helpful words: <strong>December 7th · Colombian custard · cheese fritters · my family · we visit · we celebrate</strong>. Every family has its own traditions.</p>
      </section>`;
    const englandActivity = `
      <section class="colombia-panel england-panel" aria-labelledby="england-title">
        <div class="colombia-heading">
          <div><p class="eyebrow">DISCOVER ANOTHER TRADITION</p><h3 id="england-title">CHRISTMAS IN ENGLAND</h3></div>
          <span class="colombia-flag" aria-label="England">🏴</span>
        </div>
        <p class="colombia-intro">These are different questions about customs often seen in England. Traditions can vary between families.</p>
        <ol class="colombia-questions">${englandQuestions.map((item, index) => `
          <li>
            <label class="field-label" for="england-answer-${index}">${index + 1}. ${escapeHTML(item.question)}</label>
            <p class="translation"><strong>In other words:</strong> ${escapeHTML(item.support)}</p>
            <input id="england-answer-${index}" type="text" data-england-answer="${index}" placeholder="Write your answer in English..." value="${escapeHTML(state.answers[`england-${index}`] || "")}">
          </li>`).join("")}</ol>
        <p class="example-note">Helpful words: <strong>cracker · paper crown · joke · pantomime · mistletoe · carol · Christmas card</strong></p>
      </section>`;
    const deinerActivity = `
      <section class="colombia-panel deiner-panel" aria-labelledby="deiner-title">
        <div class="colombia-heading">
          <div><p class="eyebrow">YOUR CHRISTMAS EXPERIENCE</p><h3 id="deiner-title">QUESTIONS (DEINER)</h3></div>
          <span class="colombia-flag" aria-hidden="true">✦</span>
        </div>
        <p class="colombia-intro">Answer each question in English. You can write one short sentence for each.</p>
        <ol class="colombia-questions">${deinerQuestions.map((item, index) => `
          <li>
            <label class="field-label" for="deiner-answer-${index}">${index + 1}. ${escapeHTML(item.question)}</label>
            <p class="translation"><strong>In other words:</strong> ${escapeHTML(item.support)}</p>
            <input id="deiner-answer-${index}" type="text" data-deiner-answer="${index}" placeholder="Write your answer in English..." value="${escapeHTML(state.answers[`deiner-${index}`] || "")}">
          </li>`).join("")}</ol>
        <p class="example-note">Helpful words: <strong>in my city · with my family · we prepare · we spend · popular food</strong></p>
      </section>`;
    const prompt = chosen ? `
      <div class="prompt-panel">
        <p class="eyebrow">${escapeHTML(chosen.title)} · YOUR QUESTIONS</p>
        <ol class="card-question-list">${chosen.questions.map((item, index) => `
          <li>
            <label class="field-label" for="card-answer-${index}">${index + 1}. ${escapeHTML(item.question)}</label>
            <p class="translation"><strong>In other words:</strong> ${escapeHTML(item.support)}</p>
            <input id="card-answer-${index}" type="text" data-card-answer="${index}" placeholder="Write your answer in English..." value="${escapeHTML(state.answers[`card-${state.selectedCard}-${index}`] || (index === 0 ? state.answers.memory || "" : ""))}">
          </li>`).join("")}</ol>
        <div class="vocab-list">${chosen.vocabulary.map((word) => `<span class="vocab-chip">${escapeHTML(word)}</span>`).join("")}</div>
      </div>` : "";

    content.innerHTML = `${header(0, "MYSTERY CHRISTMAS CARDS", "Choose one card. Each card has its own three-question set. The extra Christmas question sets below are shared and appear only once.") }
      <div class="section-heading"><p>Which Christmas memory will you unlock?</p>${helpButton()}</div>
      <div class="card-grid">${cardMarkup}</div>${prompt}
      <section class="shared-questions" aria-labelledby="shared-questions-title">
        <div class="shared-questions-heading">
          <div><p class="eyebrow">EXTRA QUESTION SETS — SHARED ONCE</p><h3 id="shared-questions-title">MORE CHRISTMAS QUESTIONS</h3></div>
        </div>
        ${colombiaActivity}${englandActivity}${deinerActivity}
        ${chosen ? `<button class="button button-gold" type="button" data-action="submit-memory">SAVE MY ANSWERS</button>
        <div id="memory-feedback">${state.answers.memorySubmitted ? '<div class="feedback-panel success-panel"><strong>Beautiful memory!</strong> You shared your story and earned a star.</div>' : ""}</div>` : '<p class="example-note">Choose a mystery card above to unlock its unique memory question and save your answers.</p>'}
      </section>`;
    content.querySelectorAll("[data-card]").forEach((button) => {
      button.addEventListener("click", () => {
        if (state.selectedCard !== null && state.answers.memory) {
          state.answers[`card-${state.selectedCard}-0`] = state.answers.memory;
        }
        state.selectedCard = Number(button.dataset.card);
        state.answers.memory = state.answers[`card-${state.selectedCard}-0`] || "";
        saveState();
        renderStage();
      });
    });
    content.querySelectorAll("[data-card-answer]").forEach((input) => input.addEventListener("input", () => {
      const questionIndex = Number(input.dataset.cardAnswer);
      state.answers[`card-${state.selectedCard}-${questionIndex}`] = input.value;
      if (questionIndex === 0) state.answers.memory = input.value;
      saveState();
    }));
    content.querySelectorAll("[data-colombia-answer]").forEach((input) => input.addEventListener("input", () => {
      state.answers[`colombia-${input.dataset.colombiaAnswer}`] = input.value;
      saveState();
    }));
    content.querySelectorAll("[data-england-answer]").forEach((input) => input.addEventListener("input", () => {
      state.answers[`england-${input.dataset.englandAnswer}`] = input.value;
      saveState();
    }));
    content.querySelectorAll("[data-deiner-answer]").forEach((input) => input.addEventListener("input", () => {
      state.answers[`deiner-${input.dataset.deinerAnswer}`] = input.value;
      saveState();
    }));
    const submit = content.querySelector('[data-action="submit-memory"]');
    if (submit) submit.addEventListener("click", submitMemory);
  }

  function submitMemory() {
    if (state.selectedCard === null) {
      announce("Choose one mystery card before saving your answers.");
      return;
    }
    const cardAnswers = cards[state.selectedCard].questions.map((_, index) => ($("#card-answer-" + index).value || "").trim());
    const missingCardAnswer = cardAnswers.findIndex((value) => !value);
    if (missingCardAnswer !== -1) {
      announce(`Answer question ${missingCardAnswer + 1} on “${cards[state.selectedCard].title}” to complete this challenge.`);
      $("#card-answer-" + missingCardAnswer).focus();
      return;
    }
    const countryAnswers = colombiaQuestions.map((_, index) => ($("#colombia-answer-" + index).value || "").trim());
    const missingAnswer = countryAnswers.findIndex((value) => !value);
    if (missingAnswer !== -1) {
      announce(`Answer question ${missingAnswer + 1} in “Christmas in Colombia” to complete this challenge.`);
      $("#colombia-answer-" + missingAnswer).focus();
      return;
    }
    const englandAnswers = englandQuestions.map((_, index) => ($("#england-answer-" + index).value || "").trim());
    const missingEnglandAnswer = englandAnswers.findIndex((value) => !value);
    if (missingEnglandAnswer !== -1) {
      announce(`Answer question ${missingEnglandAnswer + 1} in “Christmas in England” to complete this challenge.`);
      $("#england-answer-" + missingEnglandAnswer).focus();
      return;
    }
    const deinerAnswers = deinerQuestions.map((_, index) => ($("#deiner-answer-" + index).value || "").trim());
    const missingDeinerAnswer = deinerAnswers.findIndex((value) => !value);
    if (missingDeinerAnswer !== -1) {
      announce(`Answer question ${missingDeinerAnswer + 1} in “Questions (Deiner)” to complete this challenge.`);
      $("#deiner-answer-" + missingDeinerAnswer).focus();
      return;
    }
    cardAnswers.forEach((value, index) => { state.answers[`card-${state.selectedCard}-${index}`] = value; });
    state.answers.memory = cardAnswers[0];
    countryAnswers.forEach((value, index) => { state.answers[`colombia-${index}`] = value; });
    englandAnswers.forEach((value, index) => { state.answers[`england-${index}`] = value; });
    deinerAnswers.forEach((value, index) => { state.answers[`deiner-${index}`] = value; });
    state.answers.memorySubmitted = true;
    completeChallenge(0, "Your memory and Christmas stories are part of the adventure!");
    renderStage();
  }

  function renderStory() {
    content.innerHTML = `${header(1, "COMPLETE THE CHRISTMAS STORY", "Finish each sentence with your own idea. Short answers are perfect.") }
      <div class="section-heading"><p>Five little beginnings, five memories.</p>${helpButton()}</div>
      <div class="story-panel">
        <ol class="sentence-list">${storyPrompts.map((prompt, index) => `
          <li class="sentence-item"><span>${index + 1}.</span><div>
            <label class="field-label" for="story-answer-${index}">${escapeHTML(prompt.start)}...</label>
            <input id="story-answer-${index}" type="text" data-story-answer="${index}" placeholder="Add your words..." value="${escapeHTML(state.answers[`story-${index}`] || "")}">
          </div></li>`).join("")}</ol>
        <p class="example-note"><strong>Example:</strong> “${escapeHTML(storyPrompts[0].example)}” — Your story can be different!</p>
        <div class="writing-actions"><button class="button button-gold" type="button" data-action="submit-story">CHECK MY STORY</button><span class="disclaimer">Your own memories matter more than perfect grammar.</span></div>
        <div id="story-feedback">${state.answers.storySubmitted ? '<div class="feedback-panel success-panel"><strong>Lovely storytelling!</strong> You completed all five sentence beginnings.</div>' : ""}</div>
      </div>`;
    content.querySelectorAll("[data-story-answer]").forEach((input) => input.addEventListener("input", () => {
      state.answers[`story-${input.dataset.storyAnswer}`] = input.value;
      saveState();
    }));
    content.querySelector('[data-action="submit-story"]').addEventListener("click", submitStory);
  }

  function submitStory() {
    const values = storyPrompts.map((_, index) => ($("#story-answer-" + index).value || "").trim());
    const missing = values.findIndex((value) => !value);
    if (missing !== -1) {
      announce(`Add a few words to sentence ${missing + 1}, then try again.`);
      $("#story-answer-" + missing).focus();
      return;
    }
    state.answers.storySubmitted = true;
    completeChallenge(1, "You built a Christmas story, one sentence at a time!");
    renderStage();
  }

  function renderRiddles() {
    const currentAnswers = riddles.map((_, index) => state.riddleAnswers[index]);
    const solved = currentAnswers.filter((answer, index) => answer === riddles[index].answer).length;
    const cardsMarkup = riddles.map((riddle, index) => {
      const selected = state.riddleAnswers[index];
      const isCorrect = selected === riddle.answer;
      const feedback = selected ? `<div class="feedback-panel ${isCorrect ? "success-panel" : ""}"><strong>${isCorrect ? "That's right!" : "Not quite—try once more."}</strong> ${isCorrect ? " " + escapeHTML(riddle.hint) : "Read the clue again and choose another answer."}</div>` : "";
      return `<article class="riddle-card">
        <div class="riddle-topline">RIDDLE ${index + 1} · ${index + 1} OF ${riddles.length}</div>
        <blockquote>“${escapeHTML(riddle.clue)}”</blockquote>
        <div class="option-list">${riddle.options.map((option) => {
          const chosen = selected === option;
          const disabled = isCorrect ? " disabled" : "";
          const stateClass = chosen ? (isCorrect ? " correct" : " incorrect") : "";
          return `<button type="button" class="option-button${stateClass}" data-riddle="${index}" data-option="${escapeHTML(option)}"${disabled}>${escapeHTML(option)}</button>`;
        }).join("")}</div>
        ${feedback}
      </article>`;
    }).join("");
    content.innerHTML = `${header(2, "GUESS WHAT?", "Read the clues and choose the Christmas word. You can try again if your first guess is not quite right.") }
      <div class="section-heading"><p>Can you solve all three?</p>${helpButton()}</div>
      <div class="riddle-layout"><div class="riddle-list">${cardsMarkup}</div>
        <aside class="riddle-score"><span>RIDDLES SOLVED</span><strong>${solved} / ${riddles.length}</strong><span>${solved === riddles.length ? "You are a Christmas detective!" : "Keep looking for clues."}</span></aside>
      </div>`;
    content.querySelectorAll("[data-riddle]").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.riddle);
      const choice = button.dataset.option;
      state.riddleAnswers[index] = choice;
      if (choice === riddles[index].answer && riddles.every((riddle, riddleIndex) => (riddleIndex === index ? choice : state.riddleAnswers[riddleIndex]) === riddle.answer)) {
        completeChallenge(2, "You solved every Christmas riddle!");
      } else {
        saveState();
      }
      renderStage();
    }));
  }

  function renderDetective() {
    const complete = detective.questions.every((question, index) => state.detectiveAnswers[index] === question.answer);
    const questions = detective.questions.map((question, index) => {
      const selected = state.detectiveAnswers[index];
      const correct = selected === question.answer;
      return `<article class="question-card">
        <h3>${index + 1}. ${escapeHTML(question.prompt)}</h3>
        <div class="option-list">${question.options.map((option) => {
          const chosen = selected === option;
          return `<button type="button" class="option-button${chosen ? (correct ? " correct" : " incorrect") : ""}" data-detective="${index}" data-option="${escapeHTML(option)}"${correct ? " disabled" : ""}>${escapeHTML(option)}</button>`;
        }).join("")}</div>
        ${selected ? `<p class="example-note"><strong>${correct ? "Correct!" : "Try again."}</strong> ${correct ? "You found the answer in the story." : "Look for the clue in the story above."}</p>` : ""}
      </article>`;
    }).join("");
    content.innerHTML = `${header(3, "CHRISTMAS MEMORY DETECTIVE", "Read Mia's memory, then answer four questions. Look for clues in the story.") }
      <div class="section-heading"><p>Every detail is a clue.</p>${helpButton()}</div>
      <blockquote class="detective-story">“${escapeHTML(detective.story)}”</blockquote>
      <div class="question-grid">${questions}</div>
      ${complete ? '<div class="feedback-panel success-panel"><strong>Case solved!</strong> You found every detail in Mia’s Christmas memory.</div>' : ""}`;
    content.querySelectorAll("[data-detective]").forEach((button) => button.addEventListener("click", () => {
      const index = Number(button.dataset.detective);
      state.detectiveAnswers[index] = button.dataset.option;
      const allCorrect = detective.questions.every((question, questionIndex) => (questionIndex === index ? button.dataset.option : state.detectiveAnswers[questionIndex]) === question.answer);
      if (allCorrect) completeChallenge(3, "You solved the Christmas memory mystery!");
      else saveState();
      renderStage();
    }));
  }

  function basicSuggestions(text) {
    let corrected = text;
    const explanations = [];
    const rules = [
      { regex: /\bwas\s+child\b/gi, replacement: "was a child", explanation: 'Use “a child” with the article “a”.' },
      { regex: /\bI\s+play(ed)?\b/gi, replacement: "I played", explanation: 'Use “played” for this action in the past.' },
      { regex: /\bI\s+eat(ed)?\b/gi, replacement: "I ate", explanation: '“Eat” is irregular in the past: “ate”.' },
      { regex: /\bI\s+go(ed)?\b/gi, replacement: "I went", explanation: '“Go” is irregular in the past: “went”.' },
      { regex: /\bI\s+have\b/gi, replacement: "I had", explanation: 'Use “had” as the past form of “have”.' }
    ];
    rules.forEach((rule) => {
      if (rule.regex.test(corrected)) {
        corrected = corrected.replace(rule.regex, rule.replacement);
        explanations.push(rule.explanation);
      }
      rule.regex.lastIndex = 0;
    });
    return { corrected, explanations };
  }

  function renderFinal() {
    const starDisplay = "★".repeat(stars()) + "☆".repeat(5 - stars());
    content.innerHTML = `<section class="final-screen">
      <div class="final-crown" aria-hidden="true">✧</div>
      <p class="eyebrow">A JOURNEY TO REMEMBER</p>
      <h2>You completed<br>the Christmas Time Machine!</h2>
      <p>${stars() === 5 ? "Your Christmas memories are beautiful! You practiced English, shared your stories, and made it all the way through." : "Great job! You showed up, practiced English, and made this adventure your own."}</p>
      <div class="final-stars" aria-label="${stars()} out of 5 stars">${starDisplay}</div>
      <ul class="achievement-list">
        <li>✦ ${stars()} challenges completed</li>
        <li>✦ Childhood memories shared</li>
        <li>✦ English adventurer</li>
      </ul>
      <button class="button button-gold button-large" type="button" data-action="play-again">PLAY AGAIN <span aria-hidden="true">↻</span></button>
    </section>`;
    content.querySelector('[data-action="play-again"]').addEventListener("click", () => beginJourney(false));
    $("#continue-button").disabled = true;
    $("#continue-button").textContent = "JOURNEY COMPLETE";
    $("#back-button").disabled = false;
    $("#footer-hint").textContent = "Your memories are the real holiday magic.";
  }

  function renderStage() {
    if (state.stage >= 5) {
      renderFinal();
      updateProgress();
      return;
    }
    $("#continue-button").innerHTML = state.stage === 4 ? 'FINISH <span aria-hidden="true">✦</span>' : 'CONTINUE <span aria-hidden="true">→</span>';
    $("#continue-button").disabled = !state.completed.includes(state.stage);
    $("#back-button").disabled = state.stage === 0;
    $("#footer-hint").textContent = state.completed.includes(state.stage) ? "Lovely work! Continue when you are ready." : "Take your time. Every memory matters.";
    if (state.stage === 0) renderCards();
    else if (state.stage === 1) renderStory();
    else if (state.stage === 2) renderRiddles();
    else if (state.stage === 3) renderDetective();
    else renderWriting();
    updateProgress();
  }

  function renderWriting() {
    const original = state.answers.finalStory || "";
    const report = state.answers.correction || null;
    const sentenceStarters = [
      "When I was a child...",
      "My family usually...",
      "My favorite Christmas food was...",
      "I remember one Christmas when...",
      "My favorite memory was..."
    ];
    content.innerHTML = `${header(4, "MY CHRISTMAS STORY", "This is your final challenge. Write about the Christmas memories that are special to you.") }
      <div class="section-heading"><p>Write five sentences about your childhood Christmas memories.</p>${helpButton()}</div>
      <div class="writing-panel">
        <ol class="writing-support">${sentenceStarters.map((sentence, index) => `<li><b>${index + 1}.</b>${sentence}</li>`).join("")}</ol>
        <label class="field-label" for="final-story">Your five-sentence story (one sentence per line works well)</label>
        <textarea id="final-story" placeholder="When I was a child...&#10;My family usually...">${escapeHTML(original)}</textarea>
        <div class="writing-actions">
          <button class="button button-outline" type="button" data-action="check-writing">SHOW ME WRITING TIPS</button>
          <button class="button button-gold" type="button" data-action="submit-final">FINISH MY STORY</button>
        </div>
        <p class="disclaimer" style="margin-top:10px">Writing tips check a few common patterns only. No external service or AI correction is connected.</p>
        <div id="writing-feedback">${report ? correctionMarkup(report) : ""}${state.answers.finalSubmitted ? '<div class="feedback-panel success-panel"><strong>Your story is saved. Great job!</strong> You completed the final challenge.</div>' : ""}</div>
      </div>`;
    $("#final-story").addEventListener("input", (event) => {
      state.answers.finalStory = event.target.value;
      saveState();
    });
    content.querySelector('[data-action="check-writing"]').addEventListener("click", checkWriting);
    content.querySelector('[data-action="submit-final"]').addEventListener("click", submitFinal);
  }

  function correctionMarkup(report) {
    return `<div class="feedback-panel correction-box">
      <p><strong>Your original:</strong></p><p class="original">${escapeHTML(report.original)}</p>
      <p><strong>${report.explanations.length ? "Suggested version:" : "Writing check:"}</strong></p>
      <p>${escapeHTML(report.corrected)}</p>
      <p>${report.explanations.length ? escapeHTML(report.explanations.join(" ")) : "No patterns from this small check were found. That does not mean every word or grammar point is perfect—keep practicing!"}</p>
      <p class="disclaimer">This is a basic local check, not a complete grammar correction.</p>
    </div>`;
  }

  function checkWriting() {
    const original = ($("#final-story").value || "").trim();
    if (!original) {
      announce("Write a little of your story first. The writing tips can then look for a few patterns.");
      $("#final-story").focus();
      return;
    }
    const result = basicSuggestions(original);
    const report = { original, corrected: result.corrected, explanations: result.explanations };
    state.answers.correction = report;
    saveState();
    $("#writing-feedback").innerHTML = correctionMarkup(report);
  }

  function submitFinal() {
    const story = ($("#final-story").value || "").trim();
    const sentenceCount = story.split(/[.!?]+/).filter((sentence) => sentence.trim().length > 0).length;
    if (sentenceCount < 5) {
      announce(`Your story has ${sentenceCount} sentence${sentenceCount === 1 ? "" : "s"}. Add ${5 - sentenceCount} more to finish the five-sentence challenge.`);
      $("#final-story").focus();
      return;
    }
    state.answers.finalStory = story;
    state.answers.finalSubmitted = true;
    completeChallenge(4, "What a wonderful Christmas story!");
    state.stage = 5;
    saveState();
    renderStage();
  }

  function completeChallenge(index, message) {
    const wasCompleted = state.completed.includes(index);
    if (!wasCompleted) {
      state.completed.push(index);
      state.completed.sort((a, b) => a - b);
      announce(`★ Star earned! ${message}`);
    } else {
      announce(message);
    }
    saveState();
    updateProgress();
  }

  function showHelp() {
    const material = help[state.stage];
    $("#help-content").innerHTML = `
      <section class="help-section"><h3>YOUR TASK</h3><p>${escapeHTML(material.task)}</p></section>
      <section class="help-section"><h3>USEFUL WORDS</h3><p>${escapeHTML(material.words)}</p></section>
      <section class="help-section"><h3>GRAMMAR TIP</h3><p>${escapeHTML(material.grammar)}</p></section>
      <section class="help-section"><h3>AN EXAMPLE</h3><p>${escapeHTML(material.example)}</p></section>
      <section class="help-section"><h3>YOUR TURN</h3><p>${escapeHTML(material.frame)}</p></section>`;
    $("#help-dialog").showModal();
  }

  content.addEventListener("click", (event) => {
    if (event.target.closest('[data-action="help"]')) showHelp();
  });
  $("#close-help").addEventListener("click", () => $("#help-dialog").close());
  $("#help-done").addEventListener("click", () => $("#help-dialog").close());
  $("#help-dialog").addEventListener("click", (event) => {
    if (event.target === $("#help-dialog")) $("#help-dialog").close();
  });
  $("#start-button").addEventListener("click", () => beginJourney(false));
  $("#resume-button").addEventListener("click", () => beginJourney(true));
  $("#menu-button").addEventListener("click", () => {
    saveState();
    showStart();
  });
  $("#continue-button").addEventListener("click", () => {
    if (!state.completed.includes(state.stage)) return;
    state.stage += 1;
    saveState();
    renderStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("#back-button").addEventListener("click", () => {
    if (state.stage > 0) {
      state.stage -= 1;
      saveState();
      renderStage();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  initializeStorage();
})();
