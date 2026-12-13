/* ==========================================================================
   Creative Composition 2 — Term 2 Progressive Quiz Data
   All 8 PDF Pages Covered • 7 Lessons • 5 Escalating Stages • 35 Questions
   ========================================================================== */

window.LESSONS = [
  {
    key: "l12",
    code: "Lesson 1–2",
    title: "Fiction: Definition & Elements",
    pages: "Pages 1–2",
    emoji: "📖",
    color: "#ff2e93"
  },
  {
    key: "l3",
    code: "Lesson 3",
    title: "Forms of Fiction (Story Lengths)",
    pages: "Page 3",
    emoji: "📏",
    color: "#ff7b00"
  },
  {
    key: "l35",
    code: "Lesson 3.5",
    title: "Types of Fiction",
    pages: "Page 4",
    emoji: "🎭",
    color: "#eab308"
  },
  {
    key: "l45",
    code: "Lesson 4–5",
    title: "Flash Fiction & Irony",
    pages: "Page 5",
    emoji: "⚡",
    color: "#9333ea"
  },
  {
    key: "l7",
    code: "Lesson 7",
    title: "Biographical Narratives",
    pages: "Page 6",
    emoji: "✍️",
    color: "#06b6d4"
  },
  {
    key: "l8",
    code: "Lesson 8",
    title: "Literary Reportage",
    pages: "Page 7",
    emoji: "🗞️",
    color: "#ec4899"
  },
  {
    key: "l10",
    code: "Lesson 10–11",
    title: "Food Writing",
    pages: "Page 8",
    emoji: "🍜",
    color: "#10b981"
  }
];

window.STAGES = [
  {
    id: 1,
    code: "STAGE 1",
    name: "Exposition",
    subtitle: "Cotton Candy Warm-Up",
    difficulty: "EASY",
    emoji: "🍬",
    theme: "stage-1",
    cheer: "Easy peasy warm-up, love! Let's get those brain sparkles warmed up 💖",
    clearTitle: "Exposition Cleared! 🎀",
    clearMsg: "That was effortless!! Ready to turn up the heat and enter Rising Action? 🔥"
  },
  {
    id: 2,
    code: "STAGE 2",
    name: "Rising Action",
    subtitle: "Tropical Sunset Groove",
    difficulty: "EASY–MED",
    emoji: "🌅",
    theme: "stage-2",
    cheer: "Ooh, the conflict is building! You're cruising through this like a pro ✨",
    clearTitle: "Rising Action Crushed! 🌴",
    clearMsg: "You're literally glowing right now! Brace yourself — Plot Twist mode incoming! ⚡"
  },
  {
    id: 3,
    code: "STAGE 3",
    name: "Plot Twist",
    subtitle: "Cyber Berry Hyperdrive",
    difficulty: "MEDIUM",
    emoji: "⚡",
    theme: "stage-3",
    cheer: "Plot twist!! Real scenarios, tricky distinctions, and matching combos!",
    clearTitle: "Plot Twist Mastered! 💜",
    clearMsg: "Nothing can fool you! Next stop: CLIMAX — hard mode, max neon energy! 🚀"
  },
  {
    id: 4,
    code: "STAGE 4",
    name: "Climax",
    subtitle: "Volcanic Neon Overdrive",
    difficulty: "HARD",
    emoji: "🔥",
    theme: "stage-4",
    cheer: "The turning point! Authors, etymology, deep definitions — show 'em who's boss!",
    clearTitle: "Climax Conquered! 💥",
    clearMsg: "LEGENDARY!! Only ONE stage left: the Prismatic Rainbow Final Boss! 👑🌈"
  },
  {
    id: 5,
    code: "STAGE 5",
    name: "Denouement Boss",
    subtitle: "PRISMATIC RAINBOW FINAL BOSS",
    difficulty: "EXTREME",
    emoji: "👑",
    theme: "stage-5",
    cheer: "FINAL BOSS ARENA! Multi-select combos, rare plot structures & ultimate mastery!",
    clearTitle: "YOU BEAT THE FINAL BOSS!! 🏆🌈",
    clearMsg: "100% certified Creative Composition Queen! So proud of you!! 💖✨"
  }
];

window.PRAISE_LINES = [
  "Slay!! Too smart for this quiz 💖",
  "BOOM! Genius behavior right there ✨",
  "You're literally unstoppable, love! 🔥",
  "Big brain energy unlocked!! 🧠⚡",
  "Chef's kiss!! Perfect answer 💋✨",
  "Look at you go!! Reynard is so proud of you 🌈",
  "Not a single hesitation — ICONIC 👑",
  "Main character energy!! 🌟",
  "A+ student vibes right here!! 💯",
  "Sweet victory!! Keep that streak alive 🍬"
];

window.COMFORT_LINES = [
  "Aww almost! Now you'll NEVER miss this on the test 💖",
  "Tricky one! Check the quick note below — you've got the next one ✨",
  "No worries at all, love! Every miss locks the right answer into memory 🧠",
  "Sneaky question! Good thing you saw it here first 💕",
  "Shake it off! Champions learn fastest from plot twists 🌈"
];

window.QUESTIONS = [
  /* ===================== STAGE 1: EXPOSITION (SUPER EASY • 7 Qs) ===================== */
  {
    id: 1,
    stage: 1,
    lessonKey: "l12",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 1–2 • Elements of Fiction",
    prompt: "Who is the <em>main character</em> whose motivations and decisions drive the story?",
    options: [
      "Protagonist",
      "Antagonist",
      "Flat Character",
      "Bystander"
    ],
    answer: 0,
    hint: "Think 'Pro-' = the hero / lead character you're rooting for!",
    explanation: "The <strong>Protagonist</strong> is the main character, while the <strong>Antagonist</strong> is the protagonist's adversary."
  },
  {
    id: 2,
    stage: 1,
    lessonKey: "l12",
    sprint: true,
    type: "tf",
    lesson: "Lesson 1–2 • Point of View",
    prompt: "<strong>First Person</strong> point of view is the most personal POV and uses the pronoun <strong>\"I\"</strong> so readers step into the protagonist's mind.",
    answer: true,
    hint: "When YOU tell your own story, what pronoun do you use?",
    explanation: "<strong>True!</strong> First Person uses \"I\" and is the most personal POV, letting readers step directly into the protagonist's mind."
  },
  {
    id: 3,
    stage: 1,
    lessonKey: "l35",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 3.5 • Types of Fiction",
    prompt: "Which type of fiction has the main objective to <strong>scare the reader</strong> through unsettling elements?",
    options: [
      "Romance",
      "Horror",
      "Literary Fiction",
      "Crime Fiction"
    ],
    answer: 1,
    hint: "Boo!! Ghosts, jump scares, eerie chills...",
    explanation: "<strong>Horror</strong> aims primarily to scare the reader through unsettling elements."
  },
  {
    id: 4,
    stage: 1,
    lessonKey: "l3",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 3 • Forms of Fiction",
    prompt: "<strong>Microfiction</strong> is a tiny subset of Flash Fiction written in how many words?",
    options: [
      "100 words or less",
      "1,000 – 10,000 words",
      "7,000 – 50,000 words",
      "40,000 – 120,000 words"
    ],
    answer: 0,
    hint: "'Micro' means super tiny — the smallest count here!",
    explanation: "<strong>Microfiction</strong> is a subset of Flash Fiction written in <strong>100 words or less</strong>."
  },
  {
    id: 5,
    stage: 1,
    lessonKey: "l35",
    sprint: false,
    type: "tf",
    lesson: "Lesson 3.5 • Types of Fiction",
    prompt: "<strong>Romance</strong> fiction taps into the most basic human desire — <em>to be loved</em> — and is characterized by an emotionally satisfying ending.",
    answer: true,
    hint: "Think about us!! Happy, warm, emotionally satisfying ending 💖",
    explanation: "<strong>True!</strong> Romance taps into the desire to be loved and is characterized by its emotionally satisfying ending."
  },
  {
    id: 6,
    stage: 1,
    lessonKey: "l10",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 10–11 • Food Writing",
    prompt: "Which type of food writing is an <strong>instructional guide</strong> with recipes, ingredient lists, cooking techniques, and step-by-step instructions?",
    options: [
      "Food Criticism",
      "Food Travel Writing",
      "Cookbooks",
      "Food Journalism"
    ],
    answer: 2,
    hint: "You literally open this in the kitchen to follow a recipe!",
    explanation: "<strong>Cookbooks</strong> are instructional guides featuring recipes, cooking techniques, ingredient lists, and step-by-step preparation steps."
  },
  {
    id: 31,
    stage: 1,
    lessonKey: "l3",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 3 • Forms of Fiction",
    prompt: "Which form of fiction is the <strong>longest of the four main terms</strong> (typically 40,000 – 120,000 words), where genre can influence word count?",
    options: [
      "Flash Fiction",
      "Short Story",
      "Novella",
      "Novel"
    ],
    answer: 3,
    hint: "The big full-length book you see on bookstore shelves!",
    explanation: "A <strong>Novel</strong> is the longest of the four main terms (<strong>40,000 – 120,000 words</strong>), and its length depends on how long the story needs to be."
  },

  /* ===================== STAGE 2: RISING ACTION (EASY-MED • 7 Qs) ===================== */
  {
    id: 7,
    stage: 2,
    lessonKey: "l12",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 1–2 • Conflict",
    prompt: "A character battles intense guilt, self-doubt, and <strong>internal turmoil</strong> inside their own mind. What type of conflict is this?",
    options: [
      "Person vs Nature",
      "Person vs Self",
      "Person vs Society",
      "Person vs Person"
    ],
    answer: 1,
    hint: "It's an INTERNAL battle — nobody else is fighting them!",
    explanation: "<strong>Person vs Self</strong> is internal turmoil that the character needs to resolve within themselves."
  },
  {
    id: 8,
    stage: 2,
    lessonKey: "l12",
    sprint: true,
    type: "order",
    lesson: "Lesson 1–2 • Traditional Plot Structure",
    prompt: "Tap the <strong>5-Part Traditional Plot Structure</strong> in the exact order from start to finish!",
    items: [
      "Exposition",
      "Rising Action",
      "Climax",
      "Falling Action",
      "Denouement / Resolution"
    ],
    hint: "Start with Introduction (Exposition) -> build tension -> Peak (Climax) -> wind down -> Ending!",
    explanation: "The Traditional 5-Part Plot Structure flows: <strong>Exposition → Rising Action → Climax → Falling Action → Denouement/Resolution</strong>."
  },
  {
    id: 9,
    stage: 2,
    lessonKey: "l12",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 1–2 • Character",
    prompt: "Unlike static characters who lack depth, which characters are described as <strong>rich, complex, and interesting</strong>?",
    options: [
      "Flat Characters",
      "Round Characters",
      "Bystander Characters",
      "Secondary Characters"
    ],
    answer: 1,
    hint: "Think 3D & full of dimension — the opposite of 'Flat'!",
    explanation: "<strong>Round Characters</strong> are rich, complex, and interesting, whereas <strong>Flat Characters</strong> lack depth and dimension (static)."
  },
  {
    id: 10,
    stage: 2,
    lessonKey: "l35",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 3.5 • Types of Fiction",
    prompt: "Novels taking place in the world we know—mostly modern day with <strong>\"slice-of-life\"</strong> storytelling and realistic, relatable characters—are called:",
    options: [
      "Speculative Fiction",
      "Literary Fiction",
      "Action/Adventure Fiction",
      "Crime Fiction"
    ],
    answer: 1,
    hint: "Not fantasy/sci-fi (Speculative) — grounded, realistic, down-to-earth everyday life!",
    explanation: "<strong>Literary Fiction</strong> takes place in the world we know with realistic, down-to-earth, slice-of-life storytelling. (Speculative Fiction includes elements NOT of the world we know.)"
  },
  {
    id: 11,
    stage: 2,
    lessonKey: "l45",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 4–5 • Flash Fiction",
    prompt: "Which of the following is <strong>NOT</strong> one of the three core Characteristics of Flash Fiction in your notes?",
    options: [
      "Brevity (compressed, ~6 to 1,000 words)",
      "Complete Plot (beginning, middle, and end)",
      "Surprise (twist ending or unexpected last line)",
      "Complex Multi-Generational World-Building"
    ],
    answer: 3,
    hint: "Flash Fiction is super short and punchy — which one sounds way too huge?",
    explanation: "The 3 characteristics of Flash Fiction are <strong>Brevity</strong>, <strong>Complete Plot</strong>, and <strong>Surprise</strong>!"
  },
  {
    id: 32,
    stage: 2,
    lessonKey: "l45",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 4–5 • Irony",
    prompt: "Someone steps out into a freezing thunderstorm and says, <em>\"What a lovely sunny day!\"</em> — a gap between <strong>what is said and what is intended</strong>. What irony is this?",
    options: [
      "Verbal Irony",
      "Dramatic Irony",
      "Situational Irony",
      "Plot Irony"
    ],
    answer: 0,
    hint: "'Verbal' = spoken words! Saying one thing while meaning the opposite.",
    explanation: "<strong>Verbal Irony</strong> is the gap between what is said and what is intended."
  },
  {
    id: 12,
    stage: 2,
    lessonKey: "l10",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 10–11 • Food Writing",
    prompt: "A writer visits bustling street-food markets abroad to explore culinary destinations, local cuisines, and dining experiences. Which type of food writing is this?",
    options: [
      "Food Travel Writing",
      "Food Criticism",
      "Cookbooks",
      "Food Blogs"
    ],
    answer: 0,
    hint: "It literally combines exploring destinations + food!",
    explanation: "<strong>Food Travel Writing</strong> combines travel writing and food writing to explore culinary destinations, local cuisines, food markets, and street food."
  },

  /* ===================== STAGE 3: PLOT TWIST (MEDIUM • 7 Qs) ===================== */
  {
    id: 13,
    stage: 3,
    lessonKey: "l45",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 4–5 • Irony",
    prompt: "In a thriller, <strong>readers already know</strong> the butler poisoned the tea, while the unsuspecting guest happily raises the cup to drink. Which type of irony is this?",
    options: [
      "Verbal Irony",
      "Dramatic Irony",
      "Situational Irony",
      "Cosmic Irony"
    ],
    answer: 1,
    hint: "Gap between what CHARACTERS believe is true vs what OTHERS (the audience) know is true!",
    explanation: "<strong>Dramatic Irony</strong> is the gap between what characters believe is true and what others know to be true. (Verbal = said vs intended; Situational = expected vs what actually happens.)"
  },
  {
    id: 14,
    stage: 3,
    lessonKey: "l12",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 1–2 • Point of View",
    prompt: "What accurately distinguishes <strong>Third Person Limited</strong> from <strong>Third Person Omniscient</strong>?",
    options: [
      "Limited uses 'you' as the hero, while Omniscient uses 'I'.",
      "Limited shows only one character's perspective, while Omniscient shows thoughts and perspectives of multiple characters at the same time.",
      "Limited has no plot conflict, while Omniscient has a twist ending.",
      "Limited only tells biographies, while Omniscient only tells novels."
    ],
    answer: 1,
    hint: "'Omni-' means ALL-knowing — peeking inside multiple characters' minds at once!",
    explanation: "<strong>Third Person Limited</strong> sticks to one character's perspective; <strong>Third Person Omniscient</strong> accesses the thoughts and perspectives of multiple characters simultaneously."
  },
  {
    id: 15,
    stage: 3,
    lessonKey: "l3",
    sprint: true,
    type: "match",
    lesson: "Lesson 3 • Story Lengths Summary",
    prompt: "Tap to match each <strong>Form of Fiction</strong> with its exact summary word count from your notes!",
    pairs: [
      { left: "Microfiction", right: "100 words or less" },
      { left: "Flash Fiction", right: "100 – 1,500 words" },
      { left: "Short Story", right: "1,000 – 10,000 words" },
      { left: "Novel", right: "40,000 – 120,000 words" }
    ],
    hint: "Order them mentally from tiniest (≤100) to massive (40k–120k)!",
    explanation: "Summary lengths: <strong>Microfiction (≤100)</strong>, <strong>Flash Fiction (100–1,500)</strong>, <strong>Short Story (1,000–10,000)</strong>, <strong>Novelette (7,500–20,000)</strong>, <strong>Novella (7,000–50,000)</strong>, <strong>Novel (40,000–120,000)</strong>."
  },
  {
    id: 33,
    stage: 3,
    lessonKey: "l3",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 3 • Forms of Fiction",
    prompt: "Which form is the <strong>second longest</strong> of the main four terms (7,000 – 50,000 words) and is considered a <em>shorter novel</em>?",
    options: [
      "Novella",
      "Short Story",
      "Microfiction",
      "Flash Fiction"
    ],
    answer: 0,
    hint: "Right below Novel — and a 'Novelette' is even described as a short version of this!",
    explanation: "A <strong>Novella</strong> is the second longest of the four main terms (<strong>7,000 – 50,000 words</strong>), considered a shorter novel. (A <strong>Novelette</strong> is a short novella at 7,500 – 20,000 words.)"
  },
  {
    id: 16,
    stage: 3,
    lessonKey: "l7",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 7 • Types of Biographies",
    prompt: "Which subtype of Full-Length Biography focuses on the <strong>controversies</strong> surrounding a person with the main purpose of <strong>entertaining</strong>?",
    options: [
      "Historical / Literary Biography",
      "Popular Biographies",
      "Character Sketch",
      "Paragraph Profile"
    ],
    answer: 1,
    hint: "Think juicy celebrity drama meant to entertain the crowd!",
    explanation: "<strong>Popular Biographies</strong> focus on controversies surrounding a person to entertain, whereas <strong>Historical/Literary Biographies</strong> focus on the person and involve poetic truths."
  },
  {
    id: 17,
    stage: 3,
    lessonKey: "l12",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 1–2 • Plot Structures",
    prompt: "Which <strong>4-part plot structure</strong> (Intro, Development, Twist, and Conclusion) has parts that may feel like separate stories?",
    options: [
      "Hero's Journey",
      "Kishontenketsu",
      "Episodic Plot",
      "Hanging-End"
    ],
    answer: 1,
    hint: "Starts with K — a classic 4-part East Asian storytelling structure!",
    explanation: "<strong>Kishontenketsu</strong> is a 4-part plot structure (Intro, Development, Twist, and Conclusion) whose parts may feel like separate stories."
  },
  {
    id: 18,
    stage: 3,
    lessonKey: "l10",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 10–11 • Food Writing",
    prompt: "How does <strong>Food Criticism</strong> specifically differ from <strong>Food Journalism</strong> in your notes?",
    options: [
      "Food Criticism shares personal recipes online; Food Journalism writes cookbooks.",
      "Food Criticism evaluates and critiques dishes & restaurants on taste, presentation, service, and ambiance; Food Journalism reports on food trends, culinary events, and industry news.",
      "Food Criticism only covers street food abroad; Food Journalism covers fine dining.",
      "There is no difference; they are synonyms."
    ],
    answer: 1,
    hint: "A 'critic' EVALUATES taste, presentation, service, and ambiance!",
    explanation: "<strong>Food Criticism</strong> evaluates and critiques restaurants, dishes, taste, presentation, service, and ambiance. <strong>Food Journalism</strong> reports on food-related topics like reviews, trends, culinary events, and industry news."
  },

  /* ===================== STAGE 4: CLIMAX (HARD • 7 Qs) ===================== */
  {
    id: 19,
    stage: 4,
    lessonKey: "l12",
    sprint: true,
    type: "match",
    lesson: "Lesson 2, 5, 8 • Focus Texts & Authors",
    prompt: "<strong>Author Showdown!</strong> Match each Term 2 Focus Text to its exact author!",
    pairs: [
      { left: "Dead Stars", right: "Paz Marquez Benitez" },
      { left: "Araby", right: "James Joyce" },
      { left: "A Good Man is Hard to Find", right: "Flannery O'Connor" },
      { left: "A Hanging", right: "George Orwell" }
    ],
    hint: "Dead Stars = Filipino classic (Benitez); A Hanging = George Orwell; Araby = James Joyce!",
    explanation: "Focus texts: <strong>Dead Stars</strong> (Paz Marquez Benitez), <strong>Araby</strong> (James Joyce), <strong>A Good Man is Hard to Find</strong> (Flannery O'Connor), and <strong>A Hanging</strong> (George Orwell)."
  },
  {
    id: 20,
    stage: 4,
    lessonKey: "l8",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 8 • Literary Reportage",
    prompt: "Which statement best defines a <strong>Bystander Narrator</strong>?",
    options: [
      "An all-knowing third-person narrator who judges every character from above.",
      "A first-person narrator not openly involved in the storyline who is self-aware, in conflict with their values, and sees the struggle in others' situations.",
      "The antagonist of a story who secretly narrates the ending.",
      "A second-person narrator who forces the reader to make choices."
    ],
    answer: 1,
    hint: "A 'bystander' watches from the side (1st person, not openly involved) yet feels internal conflict over what they witness.",
    explanation: "A <strong>Bystander Narrator</strong> is a first-person narrator not openly involved in the storyline—self-aware, conflicted with their own values, and witnessing the struggle in others' situations (like in Orwell's <em>A Hanging</em>)."
  },
  {
    id: 21,
    stage: 4,
    lessonKey: "l7",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 7 • Biography Etymology",
    prompt: "The word <strong>Biography</strong> comes from the Greek roots <em>Bios</em> + <em>Gràphein</em>. What do they mean?",
    options: [
      "Truth + Story",
      "Life + Writing",
      "Person + Memory",
      "History + Sketch"
    ],
    answer: 1,
    hint: "Think 'Biology' (study of ___) + 'Graphic / Autograph' (___)!",
    explanation: "<strong>Bios (Life) + Gràphein (Writing)</strong> — an accurate presentation of someone's whole life story written by someone else."
  },
  {
    id: 22,
    stage: 4,
    lessonKey: "l7",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 7 • Types of Profiles",
    prompt: "Under Jacqi Banaszynski's Types of Profiles (Sabanpan-Yu, 2016), which profile is <strong>1,000 words or less</strong> and includes important background information?",
    options: [
      "Cradle-to-Current",
      "Niche Profile",
      "Paragraph Profile",
      "Thematic Profile"
    ],
    answer: 1,
    hint: "Not full life (Cradle-to-Current) and not just 1–2 paragraphs (Paragraph Profile) — the focused middle one!",
    explanation: "A <strong>Niche Profile</strong> is 1,000 words or less with important background info. (<strong>Cradle-to-Current</strong> = life up to present; <strong>Paragraph Profile</strong> = 1–2 brief paragraphs.)"
  },
  {
    id: 34,
    stage: 4,
    lessonKey: "l7",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 7 • Profile Arrangement",
    prompt: "Which <strong>Profile Arrangement</strong> works especially well with an <em>interview format</em>—starting from childhood and moving through various sections of the person's life?",
    options: [
      "Chronological",
      "Thematic",
      "Episodic",
      "Montage"
    ],
    answer: 0,
    hint: "'Chrono' means time order — childhood to later life sections!",
    explanation: "<strong>Chronological</strong> arrangement works well with the interview format (childhood then various sections of life), while <strong>Thematic</strong> revolves around a single theme culled from life details."
  },
  {
    id: 23,
    stage: 4,
    lessonKey: "l8",
    sprint: false,
    type: "multi",
    lesson: "Lesson 8 • Immersion Journalism",
    prompt: "<strong>Pick ALL 4!</strong> Immersion Journalism (associated with Tom Wolfe's literary reportage) should include which 4 essential elements?",
    options: [
      "Scenes",
      "POV",
      "Dialogue",
      "Details",
      "Family Tree",
      "Step-by-Step Recipes"
    ],
    answers: [0, 1, 2, 3],
    hint: "Skip the genealogy & cookbook stuff — pick the 4 storytelling craft elements!",
    explanation: "Immersion Journalism immerses writers in people's lives and must include <strong>scenes, POV, dialogue, and details</strong> to create rare intimacy while narrating events accurately."
  },
  {
    id: 24,
    stage: 4,
    lessonKey: "l35",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 3.5 • Types of Fiction",
    prompt: "Which type of fiction is nicknamed <strong>\"Man Lit\"</strong> in your notes—featuring tough-as-nails heroes, high-stakes conflicts, exotic locales, and an explosive climax?",
    options: [
      "Crime Fiction",
      "Action/Adventure Fiction",
      "Speculative Fiction",
      "Horror"
    ],
    answer: 1,
    hint: "High-stakes conflicts + exotic locales + explosive climax = pure blockbuster adrenaline!",
    explanation: "<strong>Action/Adventure Fiction (Man Lit)</strong> includes tough-as-nails heroes, high-stakes conflicts, exotic locales, and an explosive climax."
  },

  /* ===================== STAGE 5: DENOUEMENT FINAL BOSS (EXTREME • 7 Qs) ===================== */
  {
    id: 25,
    stage: 5,
    lessonKey: "l12",
    sprint: true,
    type: "match",
    lesson: "Lesson 1–2 • Advanced Plot Structures",
    prompt: "<strong>BOSS MATCH!</strong> Pair all 4 specialized plot structures with their exact definitions!",
    pairs: [
      { left: "Hanging-End", right: "Abruptly concludes at or just after the climax" },
      { left: "Montage", right: "Separate \"clips\" contribute to a single plot" },
      { left: "Episodic Plot", right: "Succession of rising and falling actions in longer stories" },
      { left: "Flat Plot", right: "Point A to Point B without much tension or conflict" }
    ],
    hint: "Montage = clips! Hanging-End = stops right at climax! Flat = low tension A to B!",
    explanation: "Mastered all four! <strong>Hanging-End</strong> cuts at/after climax, <strong>Montage</strong> combines clips, <strong>Episodic</strong> repeats rising/falling arcs, and <strong>Flat</strong> moves A→B with minimal tension."
  },
  {
    id: 26,
    stage: 5,
    lessonKey: "l7",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 7 & 11 • Focus Texts Boss Check",
    prompt: "<strong>Double Author Sniper!</strong> Who wrote <em>Chay Ko</em> (Lesson 7) and <em>Chef Whites Sinarapan</em> (Lesson 11) respectively?",
    options: [
      "George Orwell & Tom Wolfe",
      "Michael Tan & Assad Baunto",
      "Paz Marquez Benitez & Assad Baunto",
      "Michael Tan & Flannery O'Connor"
    ],
    answer: 1,
    hint: "Lesson 7 Bio = Michael ___; Lesson 11 Food Writing = Assad ___!",
    explanation: "<strong>Chay Ko</strong> is by <strong>Michael Tan</strong> (Lesson 7: Biographical Narratives), and <strong>Chef Whites Sinarapan</strong> is by <strong>Assad Baunto</strong> (Lesson 11: Food Writing)!"
  },
  {
    id: 27,
    stage: 5,
    lessonKey: "l45",
    sprint: false,
    type: "multi",
    lesson: "Lesson 4–5 • Flash Fiction Aliases",
    prompt: "<strong>Pick ALL 4!</strong> In Lesson 4–5, Flash Fiction is also known by which four alternate names?",
    options: [
      "Sudden fiction",
      "Short-short stories",
      "Microfiction",
      "Microstories",
      "Novelettes",
      "Character sketches"
    ],
    answers: [0, 1, 2, 3],
    hint: "All four names scream 'fast, tiny, short-short'!",
    explanation: "Flash Fiction is also known as <strong>sudden fiction, short-short stories, microfiction, or microstories</strong>."
  },
  {
    id: 28,
    stage: 5,
    lessonKey: "l7",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 7 • Biographical Narratives",
    prompt: "After just <strong>one meeting</strong> with a famous artisan, a writer crafts a magazine-length piece packed with vivid descriptions, engaging narration, interesting dialogue, and telling details. Which form is this?",
    options: [
      "Interview Story",
      "Character Sketch",
      "Full-Length Biography",
      "Cradle-to-Current Profile"
    ],
    answer: 0,
    hint: "Product of ONE meeting with an interviewee + newspaper/magazine article length!",
    explanation: "An <strong>Interview Story</strong> has the length of a typical newspaper/magazine article, can result from one meeting with the interviewee, and uses vivid descriptions, engaging narration, dialogue, and telling details."
  },
  {
    id: 29,
    stage: 5,
    lessonKey: "l8",
    sprint: true,
    type: "mcq",
    lesson: "Lesson 8 • Setting & Purposes of Time",
    prompt: "In Literary Reportage, a memorable place can serve as the <strong>antagonist</strong>. Meanwhile, what are the <strong>two Purposes of Time</strong> explicitly listed in your notes?",
    options: [
      "Creates dramatic irony and establishes a surprise twist ending.",
      "Shapes the types of lives/choices characters can lead, and determines what kind of technology is available.",
      "Controls word count limits and sets the author's chronological bibliography.",
      "Builds sensory aromas and explains unfamiliar culinary terms."
    ],
    answer: 1,
    hint: "Think about living in 1820 vs 2026: what lives/choices can you make, and what gadgets exist?",
    explanation: "Purposes of Time: (1) <strong>Time shapes the types of lives characters can lead and what choices they can make</strong>, and (2) <strong>Determines what kind of technology is available</strong>."
  },
  {
    id: 35,
    stage: 5,
    lessonKey: "l10",
    sprint: false,
    type: "mcq",
    lesson: "Lesson 10–11 • Important Aspects of Food Writing",
    prompt: "Under Important Aspects of Food Writing, which aspect asks <em>\"What stories can we tell about food aside from how it tastes\"</em> (history, cultural significance, people who prepare it)?",
    options: [
      "Subject Matter",
      "Purpose",
      "Language",
      "Audience"
    ],
    answer: 0,
    hint: "Not 'who reads it' (Audience) or 'sensory words' (Language) — it's WHAT the food story is actually about!",
    explanation: "<strong>Subject Matter</strong> goes beyond recipes to explore the history of a dish, its cultural significance, the people who prepare it, and experiences associated with it."
  },
  {
    id: 30,
    stage: 5,
    lessonKey: "l10",
    sprint: false,
    type: "multi",
    lesson: "Lesson 10–11 • Food Writing FINAL CROWN",
    prompt: "<strong>FINAL BOSS QUESTION!! 👑</strong> Pick ALL <strong>5 sensory details</strong> explicitly listed under <em>Using Sensory Details</em> in Food Writing Techniques!",
    options: [
      "Appearance",
      "Aroma",
      "Taste",
      "Texture",
      "Sound",
      "Restaurant Pricing"
    ],
    answers: [0, 1, 2, 3, 4],
    hint: "Yes — even the sizzle and crunch counts!! Pick all 5 physical senses!",
    explanation: "Under Writing Considerations & Techniques, <strong>Using Sensory Details</strong> describes food through <strong>appearance, aroma, taste, texture, and sound</strong>! (And under Language: appearance, aromas, textures, and taste.)"
  }
];

/* Quick-Glance Cheat Sheet — All 7 Lessons from Pages 1–8 */
window.STUDY_NOTES = [
  {
    key: "l12",
    title: "Lesson 1–2: Fiction: Definition & Elements",
    badge: "Pages 1–2",
    color: "#ff2e93",
    bullets: [
      "<strong>Fiction:</strong> Prose narrative from writer's imagination; reshapes experiences to explore truths about people and the world.",
      "<strong>Character:</strong> Protagonist (main), Antagonist (adversary), Round (rich/complex/interesting), Flat (lacks depth/static).",
      "<strong>POV:</strong> 1st Person ('I', most personal), 2nd Person (reader as main character), 3rd Limited (1 character's perspective), 3rd Omniscient (thoughts of multiple characters at once).",
      "<strong>Setting:</strong> Time period and location; influences plot, characters, and theme.",
      "<strong>Traditional 5-Part Plot:</strong> Exposition → Rising Action → Climax → Falling Action → Denouement/Resolution.",
      "<strong>Other Plots:</strong> Hero's Journey, Episodic Plot, Kishontenketsu (4-part: Intro, Development, Twist, Conclusion), Flat, Hanging-End, Montage.",
      "<strong>Conflict:</strong> Person vs Nature, Person vs Person, Person vs Society, Person vs Self (internal turmoil).",
      "<strong>Theme:</strong> Recurring idea/main message (implicit/hidden). Examples: Power of Nature, Traumatic Effects of War, Man's Inner Struggle, Serving Justice, Survival of the Fittest.",
      "<strong>Focus Texts (Lesson 2):</strong> <em>Dead Stars</em> by Paz Marquez Benitez &amp; <em>Araby</em> by James Joyce."
    ]
  },
  {
    key: "l3",
    title: "Lesson 3: Forms of Fiction (Story Lengths)",
    badge: "Page 3",
    color: "#ff7b00",
    bullets: [
      "<strong>Microfiction:</strong> 100 words or less (subset of Flash Fiction).",
      "<strong>Flash Fiction:</strong> 100 – 1,500 words (shortest &amp; most debated of the main four terms; ranges 100–500 / 750 / 1,000 / 1,500).",
      "<strong>Short Story:</strong> 1,000 – 10,000 words (second shortest of the main four terms).",
      "<strong>Novelette:</strong> 7,500 – 20,000 words (short novella).",
      "<strong>Novella:</strong> 7,000 – 50,000 words (second longest of the main four terms; shorter novel).",
      "<strong>Novel:</strong> 40,000 – 120,000 words (longest of the four main terms; genre influences word count)."
    ]
  },
  {
    key: "l35",
    title: "Lesson 3.5: Types of Fiction",
    badge: "Page 4",
    color: "#eab308",
    bullets: [
      "<strong>Literary Fiction:</strong> World we know; mostly modern day with 'slice-of-life' storytelling; realistic, down-to-earth, relatable characters.",
      "<strong>Action/Adventure Fiction (Man Lit):</strong> Tough-as-nails heroes, high-stakes conflicts, exotic locales, explosive climax.",
      "<strong>Speculative Fiction:</strong> Includes elements which are not of the world we know.",
      "<strong>Horror:</strong> Main objective is to scare the reader through unsettling elements.",
      "<strong>Crime Fiction:</strong> Centres on criminal acts and especially on the investigation.",
      "<strong>Romance:</strong> Taps into the basic human desire to be loved; characterized by an emotionally satisfying ending."
    ]
  },
  {
    key: "l45",
    title: "Lesson 4–5: Flash Fiction & Irony",
    badge: "Page 5",
    color: "#9333ea",
    bullets: [
      "<strong>Flash Fiction Aliases:</strong> Sudden fiction, short-short stories, microfiction, or microstories.",
      "<strong>3 Characteristics:</strong> Brevity (6 to ~1,000 words), Complete Plot (beginning, middle, end), Surprise (twist ending or unexpected last line).",
      "<strong>How to Write Flash Fiction:</strong> Strong imagery, stick to one moment, 1–2 characters, 1st-person POV, surprise reader, good use of title.",
      "<strong>Interesting Characters:</strong> Play against stereotypes, give a secret, lower inhibitions, make proactive, choose a different main character.",
      "<strong>Irony:</strong> Verbal (said vs intended), Dramatic (character believes vs others know), Situational (expected vs actual).",
      "<strong>How to Write Fiction (5 Steps):</strong> 'What If?' moment → brief vivid snapshot → condense full arc → every word has impact → refine.",
      "<strong>Focus Text (Lesson 5):</strong> <em>A Good Man is Hard to Find</em> by Flannery O'Connor."
    ]
  },
  {
    key: "l7",
    title: "Lesson 7: Types of Biographical Narratives",
    badge: "Page 6",
    color: "#06b6d4",
    bullets: [
      "<strong>Biography Etymology:</strong> <em>Bios</em> (Life) + <em>Gràphein</em> (Writing) — accurate whole life story written by someone else.",
      "<strong>Full-Length Biography:</strong> Entirety of existence (family tree &amp; milestones). Subtypes: <strong>Popular Biographies</strong> (controversies, to entertain) vs <strong>Historical/Literary</strong> (poetic truths).",
      "<strong>Profile:</strong> Concentrates on a single aspect of a person's life (few pages, magazines/newspapers).",
      "<strong>Types of Profiles (Jacqi Banaszynski / Sabanpan-Yu, 2016):</strong> <strong>Cradle-to-Current</strong> (up to present), <strong>Niche Profile</strong> (≤1,000 words + background), <strong>Paragraph Profile</strong> (1–2 paragraphs, essential details).",
      "<strong>Profile Arrangement:</strong> <strong>Chronological</strong> (interview format, childhood onward) vs <strong>Thematic</strong> (revolves around a theme).",
      "<strong>Character Sketch:</strong> Dimension to character, afar or singular trait. <strong>Interview Story:</strong> Article-length from 1 meeting (vivid descriptions, dialogue, telling details).",
      "<strong>Focus Text:</strong> <em>Chay Ko</em> by Michael Tan."
    ]
  },
  {
    key: "l8",
    title: "Lesson 8: Literary Reportage",
    badge: "Page 7",
    color: "#ec4899",
    bullets: [
      "<strong>Bystander Narrator:</strong> 1st-person narrator not openly involved; self-aware, conflicted with values, sees struggle in others' situations.",
      "<strong>Setting Importance:</strong> Mood &amp; tone, places restrictions/possibilities, evolution shows changing circumstances. Can act as the <strong>antagonist</strong> (Setting as a Character)!",
      "<strong>Purposes of Time:</strong> Shapes types of lives/choices characters can lead; determines what kind of technology is available.",
      "<strong>Literary Reportage / Immersion Journalism (Tom Wolfe):</strong> More than 'news' — accurate events using fictional/poetic elements. Writers participate directly; includes <strong>scenes, POV, dialogue, and details</strong>.",
      "<strong>Focus Text:</strong> <em>A Hanging</em> by George Orwell."
    ]
  },
  {
    key: "l10",
    title: "Lesson 10–11: Food Writing",
    badge: "Page 8",
    color: "#10b981",
    bullets: [
      "<strong>5 Types:</strong> <strong>Food Journalism</strong> (trends/events/industry news), <strong>Food Criticism</strong> (evaluates taste/presentation/service/ambiance), <strong>Cookbooks</strong> (instructional recipes), <strong>Food Blogs</strong> (online recipes/reviews/stories), <strong>Food Travel Writing</strong> (culinary destinations/street food).",
      "<strong>4 Important Aspects:</strong> <strong>Subject Matter</strong> (history/culture/people beyond taste), <strong>Purpose</strong>, <strong>Language</strong> (appeals to senses), <strong>Audience</strong>.",
      "<strong>Writing Techniques:</strong> Finding a Story, Establishing a Focus, Using Sensory Details (<strong>appearance, aroma, taste, texture, and sound</strong>), Incorporating Storytelling, Gathering Info, Considering Audience, Establishing Significance.",
      "<strong>Focus Text (Lesson 11):</strong> <em>Chef Whites Sinarapan</em> by Assad Baunto."
    ]
  }
];

/* ==========================================================================
   😈 NIGHTMARE GENIUS MODE — "SO YOU THINK IT'S TOO EASY?!" (15 BRUTAL Qs)
   100% strictly from the 8-page PDF fine print • Timer + Type-It + Evil Traps
   ========================================================================== */
window.NIGHTMARE_QUESTIONS = [
  {
    id: 101,
    stage: 5,
    lessonKey: "l12",
    type: "mcq",
    timeLimit: 20,
    lesson: "💀 Nightmare • Page 2 Theme Fine Print",
    prompt: "<strong>EVIL TRAP!</strong> Five specific theme examples are printed under <em>Theme</em> on Page 2. Which one is <strong>NOT</strong> listed in your PDF?",
    options: [
      "Power of Nature",
      "Traumatic Effects of War",
      "Triumph of True Love",
      "Survival of the Fittest"
    ],
    answer: 2,
    hint: "The 5 real examples are darker/heavier: Nature, War, Inner Struggle, Justice, Survival...",
    explanation: "Page 2 lists exactly 5 examples: <strong>Power of Nature, Traumatic Effects of War, Man's Inner Struggle, Serving Justice, and Survival of the Fittest</strong>. <em>Triumph of True Love</em> is NOT listed!"
  },
  {
    id: 102,
    stage: 5,
    lessonKey: "l3",
    type: "mcq",
    timeLimit: 18,
    lesson: "💀 Nightmare • Page 3 Fine Print",
    prompt: "Which of the four main forms of fiction is explicitly labeled in your notes as the <strong>\"Most debated of the terms\"</strong>?",
    options: [
      "Flash Fiction",
      "Short Story",
      "Novella",
      "Novelette"
    ],
    answer: 0,
    hint: "It's the shortest of the main four terms and has 4 different word-count cutoffs (500 / 750 / 1,000 / 1,500)!",
    explanation: "Under 2.0 on Page 3: <strong>Flash Fiction</strong> — <em>\"Shortest of the main four terms. Most debated of the terms.\"</em>"
  },
  {
    id: 103,
    stage: 5,
    lessonKey: "l8",
    type: "input",
    timeLimit: 22,
    lesson: "💀 Nightmare • Page 7 Exact Citation Recall",
    prompt: "<strong>NO CHOICES! ✍️</strong> Type the name cited in parentheses <code>(______)</code> next to Literary Reportage's definition: <em>\"Allows narrating the events accurately while using fictional/poetic elements to sustain reader's interest.\"</em>",
    placeholder: "Type author name...",
    acceptedAnswers: ["tom wolfe", "wolfe"],
    displayAnswer: "Tom Wolfe",
    hint: "First name Tom, last name rhymes with an animal that howls at the moon 🐺!",
    explanation: "<strong>Tom Wolfe</strong> is cited in parentheses right beside the Literary Reportage definition on Page 7!"
  },
  {
    id: 104,
    stage: 5,
    lessonKey: "l45",
    type: "multi",
    timeLimit: 32,
    lesson: "💀 Nightmare • Page 5 Character Mastery",
    prompt: "<strong>PICK ALL 5!</strong> Which five exact tips are listed under <em>How to Make Characters Interesting</em> on Page 5?",
    options: [
      "Play against stereotypes",
      "Give your character a secret",
      "Lower their inhibitions",
      "Make them proactive",
      "Choose a different main character",
      "Include a family tree",
      "Use Third Person Omniscient"
    ],
    answers: [0, 1, 2, 3, 4],
    hint: "Skip the genealogy & POV distractors — all 5 are punchy character-personality moves!",
    explanation: "All 5 tips from Page 5: <strong>Play against stereotypes, Give your character a secret, Lower their inhibitions, Make them proactive, and Choose a different main character</strong>!"
  },
  {
    id: 105,
    stage: 5,
    lessonKey: "l10",
    type: "mcq",
    timeLimit: 20,
    lesson: "💀 Nightmare • Page 8 Microscope Trap",
    prompt: "<strong>MICROSCOPIC DETAIL!</strong> Under Food Writing's <em>2.0 Language</em>, 4 sensory traits are listed (appearances, aromas, textures, taste). Under <em>3.0 Using Sensory Details</em>, <strong>which 5th sense</strong> gets added?",
    options: [
      "Temperature",
      "Sound",
      "Spice Level",
      "Plating Symmetry"
    ],
    answer: 1,
    hint: "Think crunch, sizzle, pop, crackle!! 👂",
    explanation: "Section 2.0 (Language) lists 4 traits, while Section 3.0 (Using Sensory Details) adds the 5th sense: <strong>Sound</strong> (appearance, aroma, taste, texture, and sound)!"
  },
  {
    id: 106,
    stage: 5,
    lessonKey: "l45",
    type: "order",
    timeLimit: 36,
    lesson: "💀 Nightmare • Page 5 Exact 5-Step Sequence",
    prompt: "<strong>EXACT ORDER!</strong> Tap all 5 steps of <em>\"4.0 How to Write Fiction\"</em> (Page 5) in exact sequence from Step 1 to Step 5!",
    items: [
      "Choose a \"What If?\" moment",
      "Create a vivid, yet brief, snapshot",
      "Condense a full story arc into a few impactful sentences",
      "Make every single word have an impact",
      "Refine the story to have lasting impact"
    ],
    hint: "Start with 'What If?' → snapshot of setting/characters → condense arc → every word impacts → final refine!",
    explanation: "Page 5 exact order: <strong>1. Choose a 'What If?' moment → 2. Create a vivid, yet brief, snapshot → 3. Condense a full story arc → 4. Make every single word have an impact → 5. Refine the story to have lasting impact.</strong>"
  },
  {
    id: 107,
    stage: 5,
    lessonKey: "l7",
    type: "mcq",
    timeLimit: 20,
    lesson: "💀 Nightmare • Page 6 Biography Fine Print",
    prompt: "According to Page 6, a <strong>Full-Length Biography</strong> covers the entirety of a person's existence and <em>\"usually includes\"</em> which exact pair of elements?",
    options: [
      "Vivid dialogue and a surprise twist ending",
      "A family tree and chronology of milestones",
      "Food descriptions and travel maps",
      "A bystander narrator and sensory sound details"
    ],
    answer: 1,
    hint: "Think ancestry diagram + timeline of major life events!",
    explanation: "Page 6: <em>\"Entirety of the person's existence, it usually includes a <strong>family tree and chronology of milestones</strong>.\"</em>"
  },
  {
    id: 108,
    stage: 5,
    lessonKey: "l12",
    type: "input",
    timeLimit: 24,
    lesson: "💀 Nightmare • Page 1 Spelling & Recall",
    prompt: "<strong>NO CHOICES! ✍️</strong> Type the name of the <strong>4-Part plot structure</strong> (Intro, Development, Twist, Conclusion) whose parts may feel like separate stories!",
    placeholder: "Type plot structure name...",
    acceptedAnswers: ["kishontenketsu", "kishotenketsu"],
    displayAnswer: "Kishontenketsu",
    hint: "Starts with 'Kisho...' and ends with '...ketsu'!",
    explanation: "<strong>Kishontenketsu</strong> (4-Part: Intro, Development, Twist, and Conclusion) — parts may feel like separate stories!"
  },
  {
    id: 109,
    stage: 5,
    lessonKey: "l8",
    type: "multi",
    timeLimit: 32,
    lesson: "💀 Nightmare • Page 7 Setting vs Time TRAP!",
    prompt: "<strong>DON'T FALL FOR THE TIME TRAP!</strong> Pick ONLY the <strong>3 exact bullets</strong> listed under <em>2.0 Importance of Setting</em> (NOT Purposes of Time!):",
    options: [
      "Contributes to mood and tone",
      "Places restrictions or open possibilities",
      "Use the setting's evolution to show how changing circumstances affect characters",
      "Determines what kind of technology is available",
      "Shapes the types of lives characters can lead"
    ],
    answers: [0, 1, 2],
    hint: "Technology & types of lives belong to 'Purposes of Time' — skip those two traps!",
    explanation: "Nasty trap survived! The 3 bullets under <strong>Importance of Setting</strong> are mood/tone, restrictions/possibilities, and setting's evolution. The other two are under <strong>Purposes of Time</strong>!"
  },
  {
    id: 110,
    stage: 5,
    lessonKey: "l7",
    type: "match",
    timeLimit: 36,
    lesson: "💀 Nightmare • Page 6 Bio 4-Way Showdown",
    prompt: "<strong>SPEED MATCH!</strong> Pair all 4 biographical forms from Page 6 with their exact wording!",
    pairs: [
      { left: "Historical/Literary Bio", right: "Focuses on the person and involves poetic truths" },
      { left: "Paragraph Profile", right: "Brief (1–2 paragraphs), essential details & significance" },
      { left: "Character Sketch", right: "Look at subject from afar or highlight a singular trait" },
      { left: "Cradle-to-Current", right: "Person's life, up to the present" }
    ],
    hint: "Poetic truths = Historical/Literary; Singular trait = Character Sketch; Up to present = Cradle-to-Current!",
    explanation: "Every single Page 6 nuance locked in: <strong>Historical/Literary (poetic truths)</strong>, <strong>Paragraph Profile (1–2 paragraphs)</strong>, <strong>Character Sketch (afar / singular trait)</strong>, and <strong>Cradle-to-Current (up to present)</strong>!"
  },
  {
    id: 111,
    stage: 5,
    lessonKey: "l45",
    type: "mcq",
    timeLimit: 20,
    lesson: "💀 Nightmare • Page 5 Checklist Sniper",
    prompt: "Under Flash Fiction's 6-item <strong>\"How to Write\"</strong> list on Page 5, which specific <strong>Point of View</strong> is explicitly recommended as item #4?",
    options: [
      "First-person POV",
      "Second-person POV",
      "Third Person Limited",
      "Third Person Omniscient"
    ],
    answer: 0,
    hint: "The most personal POV ('I') helps compress emotion fast in a super-short story!",
    explanation: "Page 5 Flash Fiction 'How to Write': 1. Strong Imagery, 2. Stick to one moment, 3. One or Two Characters, 4. <strong>First-person POV</strong>, 5. Surprise Reader, 6. Make Good Use of Your Title."
  },
  {
    id: 112,
    stage: 5,
    lessonKey: "l8",
    type: "mcq",
    timeLimit: 20,
    lesson: "💀 Nightmare • Page 7 Exact Contestation",
    prompt: "According to Page 7, why is <strong>Literary Reportage</strong> <em>\"often contested in the journalistic community\"</em>?",
    options: [
      "Because it refuses to include dialogue or real interviews",
      "Because it posits that it becomes more than \"news,\" but \"stories\"",
      "Because it must always be written in 100 words or less",
      "Because it forbids writers from participating in the event"
    ],
    answer: 1,
    hint: "Two exact words in quotation marks on Page 7: more than ____, but ____!",
    explanation: "Page 7: <em>\"Often contested in the journalistic community because it posits that it becomes <strong>more than 'news,' but 'stories.'</strong>\"</em>"
  },
  {
    id: 113,
    stage: 5,
    lessonKey: "l10",
    type: "match",
    timeLimit: 36,
    lesson: "💀 Nightmare • Page 8 Food Techniques Match",
    prompt: "<strong>SPEED MATCH!</strong> Match these 4 Food Writing Techniques (Page 8) to their exact descriptions!",
    pairs: [
      { left: "Finding a Story", right: "Look beyond the food; identify its history and issues" },
      { left: "Establishing a Focus", right: "Determine what readers should learn, discover, or appreciate" },
      { left: "Gathering Information", right: "Use observations, interviews, and credible references" },
      { left: "Considering Audience", right: "Explain unfamiliar terms, provide background, clear language" }
    ],
    hint: "Observations/interviews = Gathering Info; Explain unfamiliar terms = Considering Audience!",
    explanation: "You just nailed all 4 Page 8 Food Writing Considerations & Techniques word-for-word!"
  },
  {
    id: 114,
    stage: 5,
    lessonKey: "l12",
    type: "mcq",
    timeLimit: 18,
    lesson: "💀 Nightmare • Page 1 Exact Wording",
    prompt: "Which plot type is defined word-for-word on Page 1 as: <em>\"The hero's initial state of equilibrium and the adventures that take him there and back\"</em>?",
    options: [
      "Traditional Plot Structure",
      "Hero's Journey",
      "Episodic Plot",
      "Montage"
    ],
    answer: 1,
    hint: "Equilibrium → adventures → there and back = classic mythic quest!",
    explanation: "<strong>Hero's Journey</strong> — <em>\"The hero's initial state of equilibrium and the adventures that take him there and back.\"</em>"
  },
  {
    id: 115,
    stage: 5,
    lessonKey: "l10",
    type: "input",
    timeLimit: 22,
    lesson: "💀 FINAL NIGHTMARE BOSS • Page 8 Author Recall",
    prompt: "<strong>FINAL BOSS RECALL!! 👑💀</strong> Without looking at choices, type the author of the Lesson 11 Focus Text <em>\"Chef Whites Sinarapan\"</em>!",
    placeholder: "Type full name or last name...",
    acceptedAnswers: ["assad baunto", "baunto"],
    displayAnswer: "Assad Baunto",
    hint: "First name starts with A, last name starts with B (A____ B_____)!",
    explanation: "<strong>Assad Baunto</strong> wrote <em>Chef Whites Sinarapan</em> (Page 8, Lesson 11 Focus Text)! BOW DOWN TO THE GENIUS!! 👑💎"
  }
];
