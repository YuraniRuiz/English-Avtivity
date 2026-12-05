(() => {
  "use strict";

  const STORAGE_KEY = "christmas-time-machine-v2";
  const LEGACY_STORAGE_KEY = "christmas-time-machine-v1";
  const DATABASE_NAME = "christmas-time-machine";
  const DATABASE_VERSION = 1;
  const STORE_NAME = "game-progress";
  const RECORD_ID = "current";
  const cards = [
    {
      id: "best-christmas-gift",
      title: "THE BEST CHRISTMAS GIFT",
      icon: "🎁",
      description: "A surprise you still remember.",
      questions: [
        { id: "gift-present", question: "What was the best Christmas present you received as a child?", support: "Piensa en el mejor regalo que recibiste durante tu infancia.", vocabulary: ["present = regalo", "received = recibí"], structure: "The best present I received was ______." },
        { id: "gift-giver", question: "Who gave you that special present?", support: "Nombra a la persona que te dio ese regalo especial.", vocabulary: ["gave = dio", "special = especial"], structure: "My ______ gave it to me." },
        { id: "gift-feeling", question: "How did you feel when you opened it?", support: "Describe cómo te sentiste al abrirlo.", vocabulary: ["opened = abrí", "excited = emocionado/a"], structure: "I felt ______ when I opened it." }
      ],
    },
    {
      id: "family-traditions",
      title: "FAMILY TRADITIONS",
      icon: "🕯️",
      description: "A special thing your family did.",
      questions: [
        { id: "tradition-family", question: "What Christmas tradition did your family have when you were younger?", support: "Describe una tradición navideña que tenía tu familia cuando eras más joven.", vocabulary: ["tradition = tradición", "when you were younger = cuando eras más joven"], structure: "My family used to ______ at Christmas." },
        { id: "tradition-organizer", question: "Who usually organized the Christmas celebration?", support: "Nombra a la persona que normalmente organizaba la celebración.", vocabulary: ["usually = normalmente", "organized = organizó"], structure: "______ usually organized the celebration." },
        { id: "tradition-forever", question: "Is there a family tradition you would like to keep forever?", support: "Piensa en una tradición familiar que quieras conservar para siempre.", vocabulary: ["would like to = quisiera", "keep = conservar", "forever = para siempre"], structure: "I would like to keep ______ because ______." }
      ],
    },
    {
      id: "christmas-food",
      title: "CHRISTMAS FOOD",
      icon: "🍪",
      description: "A delicious holiday favorite.",
      questions: [
        { id: "food-childhood", question: "What food did you eat at Christmas when you were a child?", support: "Nombra una comida que comieras en Navidad cuando eras niño/a.", vocabulary: ["food = comida", "we ate = comimos"], structure: "When I was a child, we ate ______." },
        { id: "food-prepared", question: "Who prepared the Christmas food in your family?", support: "Nombra a la persona que preparó la comida.", vocabulary: ["prepared = preparó", "in my family = en mi familia"], structure: "______ prepared the Christmas food." },
        { id: "food-favorite", question: "What did you like most about that food?", support: "Describe qué hizo especial esa comida para ti.", vocabulary: ["liked most = más me gustó", "favorite = favorito/a"], structure: "I liked ______ most because ______." }
      ],
    },
    {
      id: "special-memory",
      title: "A SPECIAL MEMORY",
      icon: "⭐",
      description: "A moment that made you smile.",
      questions: [
        { id: "memory-happiest", question: "What is your happiest Christmas memory?", support: "Cuenta cuál es tu recuerdo navideño más feliz.", vocabulary: ["happiest = más feliz", "memory = recuerdo"], structure: "My happiest Christmas memory is when ______." },
        { id: "memory-special", question: "What made that Christmas so special?", support: "Describe qué hizo tan especial esa Navidad.", vocabulary: ["made = hizo", "special = especial"], structure: "It was special because ______." },
        { id: "memory-relive", question: "If you could relive one Christmas moment, what would it be?", support: "Imagina que pudieras volver a vivir un momento navideño. ¿Cuál sería?", vocabulary: ["relive = volver a vivir", "moment = momento"], structure: "I would relive the moment when ______." }
      ],
    }
  ];

  const extraQuestionSets = [
    {
      id: "christmas-in-colombia",
      title: "CHRISTMAS IN COLOMBIA",
      name: "YEISON",
      icon: "🇨🇴",
      description: "Share the traditions people celebrate in Colombia.",
      instruction: "Answer the five questions in English. You can write a short sentence for each one.",
      usefulWords: ["December 7th", "Colombian natilla", "Buñuelos", "My family", "We visit", "We celebrate"],
      nextLabel: "DISCOVER ANOTHER TRADITION",
      questions: [
        { id: "colombia-start", question: "When does Christmas begin in your country?", support: "Piensa en la fecha o el evento que marca el comienzo de la Navidad.", vocabulary: ["begin = empezar", "December 7th"], structure: "Christmas begins on ______." },
        { id: "colombia-food", question: "What is the traditional Christmas food?", support: "Nombra un alimento que suele comerse en Navidad en tu país.", vocabulary: ["traditional = tradicional", "natilla = a Colombian Christmas custard"], structure: "A traditional Christmas food is ______." },
        { id: "colombia-place", question: "Where do you celebrate Christmas?", support: "Describe el lugar donde celebras.", vocabulary: ["at home = en casa", "with relatives = con familiares"], structure: "I celebrate Christmas ______." },
        { id: "colombia-after", question: "What happens after the Christmas celebration?", support: "Describe lo que hace tu familia después de la celebración.", vocabulary: ["after = después", "celebration = celebración"], structure: "After the celebration, my family ______." },
        { id: "colombia-with", question: "Who do you celebrate Christmas with?", support: "Nombra a las personas con las que celebras.", vocabulary: ["with = con", "relatives = familiares"], structure: "I celebrate Christmas with ______." }
      ]
    },
    {
      id: "christmas-in-england",
      title: "CHRISTMAS IN ENGLAND",
      name: "",
      icon: "🏴",
      description: "Learn about some Christmas customs in England.",
      instruction: "Answer the questions in English.",
      usefulWords: ["Christmas cracker", "Paper crown", "Joke", "Pantomime", "Mistletoe", "Christmas carol", "Christmas card"],
      nextLabel: "CONTINUE TO THE NEXT SET",
      questions: [
        { id: "england-cracker", question: "What do people pull at Christmas dinner to find a paper crown and a joke?", support: "Este objeto festivo puede contener una corona de papel y un chiste.", vocabulary: ["pull = tirar de", "paper crown = corona de papel", "joke = chiste"], structure: "People pull a ______." },
        { id: "england-pantomime", question: "What do many families watch in a theatre during the Christmas season, with songs, comedy and audience participation?", support: "Piensa en un espectáculo teatral festivo para familias.", vocabulary: ["theatre = teatro", "audience = público", "pantomime = pantomima"], structure: "Many families watch a ______." },
        { id: "england-mistletoe", question: "What plant is traditionally hung in a doorway and associated with a Christmas kiss?", support: "Es una planta vinculada a una tradición de besos navideños.", vocabulary: ["plant = planta", "doorway = entrada", "mistletoe = muérdago"], structure: "People hang ______ in a doorway." },
        { id: "england-songs", question: "What type of songs do people sing about Christmas traditions or stories?", support: "Son canciones festivas que suelen cantarse en Navidad.", vocabulary: ["type = tipo", "songs = canciones", "carols = villancicos"], structure: "People sing Christmas ______." },
        { id: "england-greetings", question: "What do people send to friends and family with Christmas greetings?", support: "Es un saludo navideño escrito que se puede enviar por correo.", vocabulary: ["send = enviar", "greeting = saludo", "Christmas card = tarjeta navideña"], structure: "People send a ______." }
      ]
    },
    {
      id: "your-christmas-experience",
      title: "YOUR CHRISTMAS EXPERIENCE",
      name: "",
      icon: "⭐",
      description: "Tell us what Christmas is like for you.",
      instruction: "Answer each question in English. You can write a short sentence for each one.",
      usefulWords: ["In my city", "With my family", "We prepare", "We spend", "Popular food"],
      nextLabel: "CONTINUE TO CHRISTMAS CONVERSATION",
      questions: [
        { id: "experience-city", question: "What is Christmas like in your city?", support: "Describe las vistas, los sonidos y el ambiente de tu ciudad.", vocabulary: ["city = ciudad", "lights = luces", "atmosphere = ambiente"], structure: "Christmas in my city is ______." },
        { id: "experience-family", question: "What do you do with your family at Christmas?", support: "Cuenta las actividades que compartes con tu familia.", vocabulary: ["together = juntos", "we visit = visitamos"], structure: "At Christmas, my family and I ______." },
        { id: "experience-dinner", question: "How do you prepare Christmas dinner?", support: "Describe cómo planificas o preparas la cena navideña.", vocabulary: ["prepare = preparar", "dinner = cena"], structure: "We prepare dinner by ______." },
        { id: "experience-place", question: "Where do you spend Christmas?", support: "Nombra el lugar donde pasas Navidad.", vocabulary: ["spend = pasar", "at home = en casa"], structure: "I spend Christmas ______." },
        { id: "experience-food", question: "What is the most popular Christmas food in your city?", support: "Nombra una comida navideña popular en tu ciudad.", vocabulary: ["popular = popular", "food = comida"], structure: "The most popular Christmas food is ______." }
      ]
    },
    {
      id: "christmas-conversation",
      title: "CHRISTMAS CONVERSATION",
      name: "",
      icon: "🎄",
      description: "Let's share our Christmas traditions and memories!",
      instruction: "Answer the ten questions in English. You can write a short sentence for each one.",
      usefulWords: ["Día de las Velitas", "Christmas music", "Christmas Day", "decorations", "Colombian traditions", "New Year", "Santa Claus"],
      nextLabel: "BACK TO EXTRA QUESTION SETS",
      questions: [
        { id: "conversation-velitas", question: "What is “dia de las velitas”? What do you do on that night ?", support: "Explica qué es el Día de las Velitas y qué haces esa noche.", vocabulary: ["candles = velitas", "that night = esa noche", "celebrate = celebrar"], structure: "On Día de las Velitas, my family and I ______." },
        { id: "conversation-music", question: "What music do you listen to at Christmas ?", support: "Nombra la música que escuchas durante la Navidad.", vocabulary: ["music = música", "listen to = escuchar", "Christmas songs = canciones navideñas"], structure: "At Christmas, I listen to ______." },
        { id: "conversation-uk", question: "Do you know anything about Christmas in the UK? What do you know about it ?", support: "Comparte algo que sepas sobre la Navidad en el Reino Unido.", vocabulary: ["the UK = el Reino Unido", "tradition = tradición", "I know = sé"], structure: "I know that people in the UK ______." },
        { id: "conversation-food", question: "What do you eat on Christmas Day? Or what is your favourite food eaten at Christmas time?", support: "Nombra lo que comes el día de Navidad o tu comida navideña favorita.", vocabulary: ["Christmas Day = día de Navidad", "favourite food = comida favorita", "we eat = comemos"], structure: "On Christmas Day, I eat ______. My favourite food is ______." },
        { id: "conversation-decorations", question: "When do people usually start decorating their houses?", support: "Di cuándo suelen empezar las personas a decorar sus casas.", vocabulary: ["usually = normalmente", "start = empezar", "decorate = decorar"], structure: "People usually start decorating their houses in ______." },
        { id: "conversation-regions", question: "Do the different regions/“departamentos” of Colombia celebrate Christmas differently? Or is it the same everywhere ?", support: "Compara las celebraciones navideñas entre regiones de Colombia.", vocabulary: ["regions = regiones", "differently = de manera diferente", "everywhere = en todas partes"], structure: "In different regions, people ______. It is / isn't the same everywhere." },
        { id: "conversation-santa", question: "how do you say “Santa Claus” in Colombia ?", support: "Di cómo se llama Santa Claus en Colombia.", vocabulary: ["Santa Claus = Papá Noel", "we say = decimos", "in Colombia = en Colombia"], structure: "In Colombia, we say ______." },
        { id: "conversation-new-year", question: "Can you tell us about Colombian New Years traditions? Do people do anything to be lucky in the new year ?", support: "Describe una tradición colombiana de Año Nuevo y algo que se haga para tener buena suerte.", vocabulary: ["New Year = Año Nuevo", "traditions = tradiciones", "good luck = buena suerte"], structure: "In Colombia, people ______ for good luck in the new year." },
        { id: "conversation-date", question: "do you celebrate Christmas on the 24th or the 25th of December ? Which day to you eat your Christmas meal and open presents ?", support: "Explica qué día celebras y cuándo comen la cena navideña y abren los regalos.", vocabulary: ["the 24th = el 24", "the 25th = el 25", "open presents = abrir regalos"], structure: "We celebrate on ______. We eat and open presents on ______." },
        { id: "conversation-best-part", question: "what’s the best part about Christmas for you?", support: "Cuenta qué es lo que más te gusta de la Navidad.", vocabulary: ["the best part = la mejor parte", "for me = para mí", "spend time = pasar tiempo"], structure: "The best part about Christmas for me is ______." }
      ]
    }
  ];

  function validateQuestionCatalog() {
    const ids = new Set();
    const questions = new Set();
    allQuestionSets().forEach((set) => {
      set.questions.forEach((question) => {
        const normalizedQuestion = question.question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
        if (ids.has(question.id)) throw new Error(`Duplicate question ID: ${question.id}`);
        if (questions.has(normalizedQuestion)) throw new Error(`Duplicate question: ${question.question}`);
        ids.add(question.id);
        questions.add(normalizedQuestion);
      });
    });
  }

  const storyPrompts = [
    { id: "story-childhood-habit", question: "When I was a child, I used to ______.", start: "When I was a child, I used to", example: "When I was a child, I used to play with my cousins." },
    { id: "story-family-tradition", question: "Every Christmas, my family ______.", start: "Every Christmas, my family", example: "Every Christmas, my family visited my grandparents." },
    { id: "story-favorite-food", question: "My favorite Christmas food was ______.", start: "My favorite Christmas food was", example: "My favorite Christmas food was gingerbread." },
    { id: "story-special-year", question: "I remember that one year ______.", start: "I remember that one year", example: "I remember that one year we saw snow." },
    { id: "story-happy-feeling", question: "I always felt happy because ______.", start: "I always felt happy because", example: "I always felt happy because my family was together." }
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
    challengeOneView: "cards",
    selectedSetId: null,
    questionIndex: 0,
    reviewingSet: false,
    answers: {},
    questionAnswers: {},
    completedSets: [],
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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      $("#save-note").textContent = "Your progress is saved in this browser.";
      saveErrorReported = false;
    } catch (error) {
      $("#save-note").textContent = "Your browser could not save this progress.";
      if (!saveErrorReported) {
        announce("Progress could not be saved in this browser.");
        console.error("Could not save game progress to local storage:", error);
        saveErrorReported = true;
      }
    }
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

  function restoreState(parsed) {
    if (!parsed || typeof parsed !== "object") throw new Error("Saved game data is not an object.");
    state.started = Boolean(parsed.started);
    state.stage = Number.isInteger(parsed.stage) ? Math.min(5, Math.max(0, parsed.stage)) : 0;
    state.selectedCard = cards.some((card) => card.id === parsed.selectedCard)
      ? parsed.selectedCard
      : Number.isInteger(parsed.selectedCard) && cards[parsed.selectedCard] ? cards[parsed.selectedCard].id : null;
    state.challengeOneView = ["cards", "card-questions", "extra-sets", "extra-questions"].includes(parsed.challengeOneView) ? parsed.challengeOneView : "cards";
    state.selectedSetId = typeof parsed.selectedSetId === "string" ? parsed.selectedSetId : null;
    state.questionIndex = Number.isInteger(parsed.questionIndex) && parsed.questionIndex >= 0 ? parsed.questionIndex : 0;
    state.reviewingSet = Boolean(parsed.reviewingSet);
    state.answers = parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {};
    state.questionAnswers = parsed.questionAnswers && typeof parsed.questionAnswers === "object" ? parsed.questionAnswers : {};
    state.riddleAnswers = parsed.riddleAnswers && typeof parsed.riddleAnswers === "object" ? parsed.riddleAnswers : {};
    state.detectiveAnswers = parsed.detectiveAnswers && typeof parsed.detectiveAnswers === "object" ? parsed.detectiveAnswers : {};
    state.completed = Array.isArray(parsed.completed) ? [...new Set(parsed.completed.filter((item) => Number.isInteger(item) && item >= 0 && item < 5))] : [];
    migrateLegacyAnswers(parsed);
    refreshQuestionSetProgress(false);
  }

  function allQuestionSets() {
    return cards.concat(extraQuestionSets);
  }

  function isQuestionSetComplete(set) {
    return set.questions.every((question) => {
      const record = state.questionAnswers[question.id];
      return Boolean(record && record.completed);
    });
  }

  function refreshQuestionSetProgress(announceCompletion) {
    const sets = allQuestionSets();
    state.completedSets = sets.filter(isQuestionSetComplete).map((set) => set.id);
    const allCardsComplete = cards.every(isQuestionSetComplete);
    const wasComplete = state.completed.includes(0);
    if (allCardsComplete && !wasComplete) {
      state.completed.push(0);
      state.completed.sort((a, b) => a - b);
      if (announceCompletion) {
        announce("Great job! You completed all four mystery cards and earned a star. / ¡Muy bien! Completaste las cuatro tarjetas misteriosas y ganaste una estrella.");
      }
    } else if (!allCardsComplete && wasComplete) {
      state.completed = state.completed.filter((challenge) => challenge !== 0);
    }
  }

  function migrateLegacyAnswers(parsed) {
    const oldAnswers = parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {};

    function migrate(set, question, answer, completed) {
      if (state.questionAnswers[question.id] || typeof answer !== "string" || !answer.trim()) return;
      state.questionAnswers[question.id] = {
        setId: set.id,
        setName: getSetName(set),
        questionId: question.id,
        question: question.question,
        answer,
        answeredAt: new Date().toISOString(),
        completed: completed === undefined ? true : Boolean(completed)
      };
    }

    cards.forEach((card, cardIndex) => {
      card.questions.forEach((question, questionIndex) => {
        const indexedAnswer = oldAnswers[`card-${cardIndex}-${questionIndex}`];
        const selectedCard = typeof parsed.selectedCard === "number" ? parsed.selectedCard : cards.findIndex((item) => item.id === parsed.selectedCard);
        const oldMemoryAnswer = questionIndex === 0 && selectedCard === cardIndex ? oldAnswers.memory : "";
        migrate(card, question, indexedAnswer || oldMemoryAnswer);
      });
    });

    const oldPrefixes = ["colombia", "england", "deiner"];
    extraQuestionSets.slice(0, oldPrefixes.length).forEach((set, setIndex) => {
      const prefix = oldPrefixes[setIndex];
      set.questions.forEach((question, questionIndex) => {
        migrate(set, question, oldAnswers[`${prefix}-${questionIndex}`]);
      });
    });

    const storySet = { id: "complete-christmas-story", title: "COMPLETE THE CHRISTMAS STORY" };
    storyPrompts.forEach((prompt, index) => migrate(storySet, prompt, oldAnswers[`story-${index}`]));
    if (typeof oldAnswers.finalStory === "string" && oldAnswers.finalStory.trim()) {
      migrate({ id: "my-christmas-story", title: "MY CHRISTMAS STORY" }, {
        id: "final-story",
        question: "Write five sentences about your childhood Christmas memories."
      }, oldAnswers.finalStory, oldAnswers.finalSubmitted);
    }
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
      validateQuestionCatalog();
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        restoreState(JSON.parse(saved));
      } else {
        let legacy = readLegacyState();
        if (!legacy && window.indexedDB) {
          try {
            gameDatabase = await openGameDatabase();
            legacy = await readDatabaseRecord(gameDatabase);
          } catch (error) {
            announce("Could not import answers from the older browser database. New progress will still be saved here.");
            console.error("Could not migrate progress from the previous local database:", error);
          } finally {
            if (gameDatabase) gameDatabase.close();
            gameDatabase = null;
          }
        }
        if (legacy) restoreState(legacy);
      }
      saveState();
      showStart();
    } catch (error) {
      $("#save-note").textContent = "Could not read saved progress. Your existing answers were not changed.";
      announce("Could not read saved progress. Your existing answers were not changed.");
      console.error("Could not initialize local storage:", error);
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
    if (state.stage < 5) $("#continue-button").disabled = !state.completed.includes(state.stage);
    updateQuestionProgressUI();
  }

  function showStart() {
    startScreen.hidden = false;
    gameScreen.hidden = true;
    $("#start-button").disabled = false;
    $("#resume-button").disabled = false;
    $("#resume-button").hidden = !state.started;
    $("#reset-button").hidden = !hasSavedProgress();
    $("#start-button").textContent = state.started ? "START A NEW JOURNEY" : "START THE GAME";
  }

  function hasSavedProgress() {
    return state.started || state.completed.length > 0
      || Object.keys(state.questionAnswers).length > 0
      || Object.keys(state.answers).length > 0;
  }

  function showGame() {
    startScreen.hidden = true;
    gameScreen.hidden = false;
    updateProgress();
    renderStage();
  }

  function beginJourney(resume) {
    if (!resume) {
      if (hasSavedProgress() && !window.confirm("Start a new journey and clear all saved answers? This cannot be undone. / ¿Empezar un nuevo viaje y borrar las respuestas guardadas? Esta acción no se puede deshacer.")) return;
      clearJourneyState();
      state.started = true;
    } else {
      state.started = true;
    }
    saveState();
    showGame();
  }

  function clearJourneyState() {
    state.started = false;
    state.stage = 0;
    state.selectedCard = null;
    state.challengeOneView = "cards";
    state.selectedSetId = null;
    state.questionIndex = 0;
    state.reviewingSet = false;
    state.answers = {};
    state.questionAnswers = {};
    state.completedSets = [];
    state.riddleAnswers = {};
    state.detectiveAnswers = {};
    state.completed = [];
  }

  function resetJourney() {
    if (!window.confirm("Reset all saved answers and progress? This cannot be undone. / ¿Borrar todas las respuestas y el progreso guardados? Esta acción no se puede deshacer.")) return;
    clearJourneyState();
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch (error) {
      console.error("Could not remove legacy saved progress:", error);
    }
    saveState();
    showStart();
    updateProgress();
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

  function getQuestionStats() {
    const questions = allQuestionSets().flatMap((set) => set.questions);
    const answered = questions.filter((question) => {
      const record = state.questionAnswers[question.id];
      return Boolean(record && record.completed);
    }).length;
    return { answered, total: questions.length, pending: questions.length - answered };
  }

  function progressPanel() {
    const stats = getQuestionStats();
    const percent = stats.total ? Math.round((stats.answered / stats.total) * 100) : 0;
    const completedCards = cards.filter(isQuestionSetComplete).length;
    return `<section class="challenge-question-progress" aria-label="Question progress">
      <div class="challenge-question-progress-copy">
        <strong id="card-progress-count">CARDS COMPLETED: ${completedCards} / ${cards.length}</strong>
        <span id="question-progress-count">QUESTIONS ANSWERED: ${stats.answered} / ${stats.total} · PENDING: ${stats.pending}</span>
        <b id="question-progress-percent">${percent}%</b>
      </div>
      <div class="question-progress-track" role="progressbar" aria-label="Overall question progress" aria-valuemin="0" aria-valuemax="${stats.total}" aria-valuenow="${stats.answered}" id="question-progress-bar"><span style="width:${percent}%"></span></div>
    </section>`;
  }

  function updateQuestionProgressUI() {
    const stats = getQuestionStats();
    const percent = stats.total ? Math.round((stats.answered / stats.total) * 100) : 0;
    const answeredElement = $("#question-progress-count");
    const percentElement = $("#question-progress-percent");
    const cardElement = $("#card-progress-count");
    const progressBar = $("#question-progress-bar");
    if (answeredElement) answeredElement.textContent = `QUESTIONS ANSWERED: ${stats.answered} / ${stats.total} · PENDING: ${stats.pending}`;
    if (percentElement) percentElement.textContent = `${percent}%`;
    if (cardElement) cardElement.textContent = `CARDS COMPLETED: ${cards.filter(isQuestionSetComplete).length} / ${cards.length}`;
    if (progressBar) {
      progressBar.setAttribute("aria-valuenow", String(stats.answered));
      progressBar.querySelector("span").style.width = `${percent}%`;
    }
  }

  function recordResponse(setId, setName, questionId, question, answer, completed) {
    const response = String(answer || "");
    state.questionAnswers[questionId] = {
      setId,
      setName,
      questionId,
      question,
      answer: response,
      answeredAt: response.trim() ? new Date().toISOString() : null,
      completed: completed === undefined ? Boolean(response.trim()) : Boolean(completed)
    };
  }

  function answerQuestion(set, question, value) {
    recordResponse(set.id, getSetName(set), question.id, question.question, value);
    refreshQuestionSetProgress(true);
    saveState();
    updateProgress();
  }

  function getSetName(set) {
    return set.name ? `${set.title} — ${set.name}` : set.title;
  }

  function openQuestionSet(set, view) {
    state.challengeOneView = view;
    state.selectedCard = view === "card-questions" ? set.id : null;
    state.selectedSetId = view === "extra-questions" ? set.id : null;
    state.questionIndex = set.questions.findIndex((question) => {
      const record = state.questionAnswers[question.id];
      return !record || !record.completed;
    });
    if (state.questionIndex < 0) state.questionIndex = 0;
    state.reviewingSet = false;
    saveState();
    renderStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCards() {
    const cardMarkup = cards.map((card, index) => `
      <button class="memory-card${isQuestionSetComplete(card) ? " completed" : ""}${state.selectedCard === card.id ? " selected" : ""}" type="button" data-card="${escapeHTML(card.id)}" aria-pressed="${state.selectedCard === card.id}">
        <span class="card-art" aria-hidden="true">${card.icon}</span>
        <strong>${card.title}</strong>
        <small>${card.description}</small>
        <span class="reveal">${isQuestionSetComplete(card) ? "COMPLETED ✓" : `${card.questions.filter((question) => state.questionAnswers[question.id] && state.questionAnswers[question.id].completed).length} / ${card.questions.length} QUESTIONS · CHOOSE →`}</span>
      </button>`).join("");
    const extraSetsMarkup = extraQuestionSets.map((set) => {
      const complete = isQuestionSetComplete(set);
      const answered = set.questions.filter((question) => state.questionAnswers[question.id] && state.questionAnswers[question.id].completed).length;
      return `<button class="memory-card extra-set-card${complete ? " completed" : ""}" type="button" data-extra-set="${escapeHTML(set.id)}">
        <span class="card-art" aria-hidden="true">${set.icon}</span><strong>${escapeHTML(set.title)}${set.name ? ` · ${escapeHTML(set.name)}` : ""}</strong>
        <small>${escapeHTML(set.description)}</small><span class="reveal">${complete ? "COMPLETED ✓" : `${answered} / ${set.questions.length} QUESTIONS · OPEN SET →`}</span>
      </button>`;
    }).join("");

    content.innerHTML = `${header(0, "MYSTERY CHRISTMAS CARDS", "Choose a card to reveal its own three questions. Complete all four cards, then explore the four extra question sets.") }
      ${progressPanel()}
      <div class="section-heading"><p>Which Christmas memory will you unlock?</p>${helpButton()}</div>
      <div class="card-grid">${cardMarkup}</div>
      <section class="shared-questions" aria-labelledby="shared-questions-title">
        <div class="shared-questions-heading">
          <div><p class="eyebrow">PRÁCTICA EXTRA DE CONVERSACIÓN</p><h3 id="shared-questions-title">MÁS PREGUNTAS NAVIDEÑAS</h3></div>
        </div>
        <div class="card-grid">${extraSetsMarkup}</div>
      </section>`;
    content.querySelectorAll("[data-card]").forEach((button) => button.addEventListener("click", () => {
      const card = cards.find((item) => item.id === button.dataset.card);
      if (card) openQuestionSet(card, "card-questions");
    }));
    content.querySelectorAll("[data-extra-set]").forEach((button) => button.addEventListener("click", () => {
      const set = extraQuestionSets.find((item) => item.id === button.dataset.extraSet);
      if (set) openQuestionSet(set, "extra-questions");
    }));
  }

  function renderExtraSets() {
    state.challengeOneView = "cards";
    renderCards();
  }

  function renderSetCompletion(set, view) {
    const setIndex = extraQuestionSets.findIndex((item) => item.id === set.id);
    const isExtraSet = view === "extra-questions";
    const nextSet = isExtraSet && setIndex >= 0 ? extraQuestionSets[setIndex + 1] : null;
    content.innerHTML = `${header(0, `${set.icon} ${escapeHTML(set.title)}`, "Your answers are saved. You can review them or continue your Christmas journey.") }
      <section class="set-complete-panel">
        <div class="final-crown" aria-hidden="true">✧</div>
        <p class="eyebrow">SET COMPLETE · ${set.questions.length} / ${set.questions.length} QUESTIONS</p>
        <h3>Great job! You completed this question set.</h3>
        <p class="completion-spanish">¡Muy bien! Completaste este conjunto de preguntas.</p>
        <div class="writing-actions">
          <button class="button button-outline" type="button" data-action="review-set">REVIEW MY ANSWERS</button>
          ${nextSet ? `<button class="button button-gold" type="button" data-action="next-set">${escapeHTML(set.nextLabel)} <span aria-hidden="true">→</span></button>` : ""}
          <button class="button button-outline" type="button" data-action="back-challenges">${isExtraSet && !nextSet ? escapeHTML(set.nextLabel) : "BACK TO CHALLENGES"}</button>
        </div>
      </section>${progressPanel()}`;
    content.querySelector('[data-action="review-set"]').addEventListener("click", () => {
      state.reviewingSet = true;
      state.questionIndex = 0;
      saveState();
      renderStage();
    });
    const nextButton = content.querySelector('[data-action="next-set"]');
    if (nextButton) nextButton.addEventListener("click", () => openQuestionSet(nextSet, "extra-questions"));
    content.querySelector('[data-action="back-challenges"]').addEventListener("click", returnToChallenges);
  }

  function renderQuestionSet(set, view) {
    if (isQuestionSetComplete(set) && !state.reviewingSet) {
      renderSetCompletion(set, view);
      return;
    }
    const questionIndex = Math.min(state.questionIndex, set.questions.length - 1);
    const question = set.questions[questionIndex];
    const record = state.questionAnswers[question.id];
    const currentAnswer = record ? record.answer : "";
    const setType = view === "card-questions" ? "MYSTERY CARD" : "EXTRA QUESTION SET";
    const extraSupport = view === "extra-questions" ? `<section class="extra-set-support">
      <p><strong>INSTRUCTIONS</strong> ${escapeHTML(set.instruction)}</p>
      <div><strong>USEFUL WORDS</strong><div class="vocab-list">${set.usefulWords.map((word) => `<span class="vocab-chip">${escapeHTML(word)}</span>`).join("")}</div></div>
    </section>` : "";
    content.innerHTML = `${header(0, `${set.icon} ${escapeHTML(set.title)}`, set.description) }
      ${extraSupport}
      <div class="question-set-top">
        <p class="eyebrow">${setType} · QUESTION ${questionIndex + 1} OF ${set.questions.length}</p>
        <span>${set.questions.filter((item) => state.questionAnswers[item.id] && state.questionAnswers[item.id].completed).length} / ${set.questions.length} ANSWERED</span>
        ${helpButton()}
      </div>
      <article class="question-screen">
        <h3>${escapeHTML(question.question)}</h3>
        <p class="translation"><strong>En otras palabras:</strong> ${escapeHTML(question.support)}</p>
        <label class="field-label" for="active-question-answer">Your answer in English</label>
        <textarea id="active-question-answer" rows="4" placeholder="Write your answer here...">${escapeHTML(currentAnswer)}</textarea>
        <div class="question-help-grid">
          <div><span class="field-label">Helpful vocabulary</span><div class="vocab-list">${question.vocabulary.map((word) => `<span class="vocab-chip">${escapeHTML(word)}</span>`).join("")}</div></div>
          <p class="example-note"><strong>Try this structure:</strong><br>${escapeHTML(question.structure)}</p>
        </div>
        <div class="question-feedback" id="question-feedback" aria-live="polite"></div>
      </article>
      <div class="question-navigation">
        <button class="button button-outline" type="button" data-action="previous-question"${questionIndex === 0 ? " disabled" : ""}>PREVIOUS QUESTION</button>
        <button class="button button-quiet" type="button" data-action="save-answer">SAVE ANSWER</button>
        <button class="button button-gold" type="button" data-action="next-question">NEXT QUESTION <span aria-hidden="true">→</span></button>
      </div>
      <button class="text-button back-challenges" type="button" data-action="back-challenges">← BACK TO CHALLENGES</button>
      ${progressPanel()}`;

    const answerInput = $("#active-question-answer");
    answerInput.addEventListener("input", () => answerQuestion(set, question, answerInput.value));
    content.querySelector('[data-action="save-answer"]').addEventListener("click", () => {
      if (!answerInput.value.trim()) {
        announce("Write an answer before saving. / Escribe una respuesta antes de guardar.");
        answerInput.focus();
        return;
      }
      answerQuestion(set, question, answerInput.value);
      if (isQuestionSetComplete(set)) {
        state.reviewingSet = false;
        renderStage();
      } else {
        $("#question-feedback").innerHTML = '<div class="feedback-panel success-panel"><strong>Answer saved.</strong> Respuesta guardada.</div>';
      }
    });
    content.querySelector('[data-action="previous-question"]').addEventListener("click", () => {
      answerQuestion(set, question, answerInput.value);
      state.questionIndex = Math.max(0, questionIndex - 1);
      state.reviewingSet = true;
      saveState();
      renderStage();
    });
    content.querySelector('[data-action="next-question"]').addEventListener("click", () => {
      answerQuestion(set, question, answerInput.value);
      if (!answerInput.value.trim()) {
        announce("Write an answer before moving on. / Escribe una respuesta antes de continuar.");
        answerInput.focus();
        return;
      }
      if (questionIndex < set.questions.length - 1) {
        state.questionIndex = questionIndex + 1;
        state.reviewingSet = true;
        saveState();
        renderStage();
      } else if (isQuestionSetComplete(set)) {
        state.reviewingSet = false;
        renderStage();
      } else {
        const nextMissing = set.questions.findIndex((item) => {
          const itemRecord = state.questionAnswers[item.id];
          return !itemRecord || !itemRecord.completed;
        });
        announce("Answer every question in this set before finishing. / Responde todas las preguntas antes de terminar.");
        state.questionIndex = Math.max(0, nextMissing);
        saveState();
        renderStage();
      }
    });
    content.querySelector('[data-action="back-challenges"]').addEventListener("click", returnToChallenges);
    updateQuestionProgressUI();
  }

  function returnToChallenges() {
    state.challengeOneView = "cards";
    state.selectedSetId = null;
    state.reviewingSet = false;
    state.questionIndex = 0;
    saveState();
    renderStage();
  }

  function renderChallengeOne() {
    if (state.challengeOneView === "card-questions") {
      const card = cards.find((item) => item.id === state.selectedCard);
      if (card) return renderQuestionSet(card, "card-questions");
      state.challengeOneView = "cards";
    }
    if (state.challengeOneView === "extra-questions") {
      const set = extraQuestionSets.find((item) => item.id === state.selectedSetId);
      if (set) return renderQuestionSet(set, "extra-questions");
      state.challengeOneView = "cards";
    }
    if (state.challengeOneView === "extra-sets") return renderExtraSets();
    renderCards();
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
      const index = Number(input.dataset.storyAnswer);
      state.answers[`story-${index}`] = input.value;
      recordResponse("complete-christmas-story", "COMPLETE THE CHRISTMAS STORY", storyPrompts[index].id, storyPrompts[index].question, input.value);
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
      recordResponse("guess-what", "GUESS WHAT?", `riddle-${index + 1}`, riddles[index].clue, choice, choice === riddles[index].answer);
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
      recordResponse("christmas-memory-detective", "CHRISTMAS MEMORY DETECTIVE", `detective-${index + 1}`, detective.questions[index].prompt, button.dataset.option, button.dataset.option === detective.questions[index].answer);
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
    if (state.stage === 0) renderChallengeOne();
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
      recordResponse("my-christmas-story", "MY CHRISTMAS STORY", "final-story", "Write five sentences about your childhood Christmas memories.", event.target.value, Boolean(state.answers.finalSubmitted));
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
    recordResponse("my-christmas-story", "MY CHRISTMAS STORY", "final-story", "Write five sentences about your childhood Christmas memories.", story, true);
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
  $("#reset-button").addEventListener("click", resetJourney);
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
