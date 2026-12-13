/* ==========================================================================
   Creative Composition 2 — Term 2 Progressive Quiz Data
   5 Escalating Stages: Exposition -> Rising Action -> Plot Twist -> Climax -> Final Boss
   ========================================================================== */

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
  "Look at you go!! So proud of you 🌈",
  "Not a single hesitation — ICONIC 👑",
  "Main character energy!! 🌟",
  "A+ student vibes right here!! 💯",
  "Sweet victory!! Keep that streak alive 🍬"
];

window.COMFORT_LINES = [
  "Aww almost! Now you'll NEVER miss this on the test 💖",
  "Tricky one! Check the quick note below — you've got the next one ✨",
  "No worries at all, babe! Every miss locks the right answer into memory 🧠",
  "Sneaky question! Good thing you saw it here first 💕",
  "Shake it off! Champions learn fastest from plot twists 🌈"
];

window.QUESTIONS = [
  /* ===================== STAGE 1: EXPOSITION (SUPER EASY) ===================== */
  {
    id: 1,
    stage: 1,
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
    sprint: false,
    type: "mcq",
    lesson: "Lesson 10 • Food Writing",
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

  /* ===================== STAGE 2: RISING ACTION (EASY-MED) ===================== */
  {
    id: 7,
    stage: 2,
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
    id: 12,
    stage: 2,
    sprint: false,
    type: "mcq",
    lesson: "Lesson 10 • Food Writing",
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

  /* ===================== STAGE 3: PLOT TWIST (MEDIUM) ===================== */
  {
    id: 13,
    stage: 3,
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
    id: 16,
    stage: 3,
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
    sprint: false,
    type: "mcq",
    lesson: "Lesson 10 • Food Writing",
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

  /* ===================== STAGE 4: CLIMAX (HARD) ===================== */
  {
    id: 19,
    stage: 4,
    sprint: true,
    type: "match",
    lesson: "Term 2 • Focus Texts & Authors",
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
    id: 23,
    stage: 4,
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

  /* ===================== STAGE 5: DENOUEMENT FINAL BOSS (EXTREME) ===================== */
  {
    id: 25,
    stage: 5,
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
    id: 30,
    stage: 5,
    sprint: false,
    type: "multi",
    lesson: "Lesson 10 • Food Writing FINAL CROWN",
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

/* Quick-Glance Cheat Sheet for the Built-In Reviewer Drawer */
window.STUDY_NOTES = [
  {
    title: "Lesson 1–2: Fiction & Elements",
    badge: "Pages 1–2",
    color: "#FF3E9D",
    bullets: [
      "<strong>Fiction:</strong> Prose narrative from writer's imagination; reshapes experiences to explore truths.",
      "<strong>Character:</strong> Protagonist (main), Antagonist (adversary), Round (rich/complex), Flat (lacks depth/static).",
      "<strong>POV:</strong> 1st Person ('I', most personal), 2nd Person (reader as hero), 3rd Limited (1 character), 3rd Omniscient (multiple minds).",
      "<strong>Setting:</strong> Time period & location; shapes plot, characters, theme.",
      "<strong>Traditional 5-Part Plot:</strong> Exposition → Rising Action → Climax → Falling Action → Denouement/Resolution.",
      "<strong>Other Plots:</strong> Hero's Journey, Episodic, Kishontenketsu (4-part: Intro, Dev, Twist, Conclusion), Flat, Hanging-End, Montage.",
      "<strong>Conflict:</strong> Person vs Nature, Person, Society, or Self (internal turmoil).",
      "<strong>Theme:</strong> Recurring main message (often implicit/hidden). Focus Texts: <em>Dead Stars</em> (Paz Marquez Benitez), <em>Araby</em> (James Joyce)."
    ]
  },
  {
    title: "Lesson 3 & 3.5: Forms & Types of Fiction",
    badge: "Pages 3–4",
    color: "#FF8A00",
    bullets: [
      "<strong>Microfiction:</strong> ≤100 words (subset of Flash Fiction).",
      "<strong>Flash Fiction:</strong> 100–1,500 words (shortest & most debated of main 4).",
      "<strong>Short Story:</strong> 1,000–10,000 words (2nd shortest of main 4).",
      "<strong>Novelette:</strong> 7,500–20,000 words (short novella).",
      "<strong>Novella:</strong> 7,000–50,000 words (2nd longest of main 4).",
      "<strong>Novel:</strong> 40,000–120,000 words (longest; genre influences length).",
      "<strong>Types:</strong> Literary (realistic, slice-of-life), Action/Adventure ('Man Lit', high-stakes, explosive climax), Speculative (not of our world), Horror (scares reader), Crime (criminal acts/investigation), Romance (desire to be loved, satisfying ending)."
    ]
  },
  {
    title: "Lesson 4–5: Flash Fiction & Irony",
    badge: "Page 5",
    color: "#A855F7",
    bullets: [
      "<strong>Aliases:</strong> Sudden fiction, short-short stories, microfiction, microstories.",
      "<strong>3 Characteristics:</strong> Brevity (6–1,000 words), Complete Plot (beg/mid/end), Surprise (twist ending).",
      "<strong>Interesting Characters:</strong> Play against stereotypes, give a secret, lower inhibitions, make proactive, choose different MC.",
      "<strong>Irony:</strong> Verbal (said vs intended), Dramatic (character believes vs others know), Situational (expected vs actual).",
      "<strong>How to Write:</strong> 'What If?' moment → vivid snapshot → condense arc → every word impacts → refine.",
      "<strong>Focus Text:</strong> <em>A Good Man is Hard to Find</em> by Flannery O'Connor."
    ]
  },
  {
    title: "Lesson 7: Biographical Narratives",
    badge: "Page 6",
    color: "#06B6D4",
    bullets: [
      "<strong>Biography:</strong> <em>Bios</em> (Life) + <em>Gràphein</em> (Writing) — whole life story written by someone else.",
      "<strong>Full-Length:</strong> Popular (controversies, to entertain) vs Historical/Literary (poetic truths).",
      "<strong>Profile:</strong> Concentrates on a single aspect of a person's life (magazines/newspapers).",
      "<strong>Types of Profiles (Banaszynski / Sabanpan-Yu, 2016):</strong> Cradle-to-Current (life up to present), Niche (≤1,000 words + background), Paragraph (1–2 brief paragraphs).",
      "<strong>Arrangements:</strong> Chronological (works well with interviews) vs Thematic (centered on a theme).",
      "<strong>Character Sketch:</strong> Dimension/singular trait. <strong>Interview Story:</strong> Article-length from 1 meeting (vivid descriptions, dialogue, telling details).",
      "<strong>Focus Text:</strong> <em>Chay Ko</em> by Michael Tan."
    ]
  },
  {
    title: "Lesson 8: Literary Reportage",
    badge: "Page 7",
    color: "#EC4899",
    bullets: [
      "<strong>Bystander Narrator:</strong> 1st-person narrator not openly involved; self-aware, conflicted with values, sees others' struggle.",
      "<strong>Setting:</strong> Mood & tone, restrictions/possibilities, evolution shows changing circumstances. Can act as the <strong>antagonist</strong> (Setting as Character)!",
      "<strong>Purposes of Time:</strong> Shapes lives/choices characters can make; determines available technology.",
      "<strong>Literary Reportage / Immersion Journalism (Tom Wolfe):</strong> More than 'news' — accurate events using fictional/poetic elements. Writers participate directly; includes <strong>scenes, POV, dialogue, and details</strong>.",
      "<strong>Focus Text:</strong> <em>A Hanging</em> by George Orwell."
    ]
  },
  {
    title: "Lesson 10–11: Food Writing",
    badge: "Page 8",
    color: "#10B981",
    bullets: [
      "<strong>5 Types:</strong> Food Journalism (trends/events/news), Food Criticism (evaluates taste/presentation/service/ambiance), Cookbooks (instructional recipes), Food Blogs (online recipes/reviews/stories), Food Travel Writing (culinary destinations/street food).",
      "<strong>4 Important Aspects:</strong> Subject Matter (history/culture/people beyond taste), Purpose, Language (appeals to senses), Audience.",
      "<strong>Techniques:</strong> Finding a Story, Establishing a Focus, Using Sensory Details (<strong>appearance, aroma, taste, texture, sound</strong>), Storytelling, Gathering Info, Considering Audience, Establishing Significance.",
      "<strong>Focus Text:</strong> <em>Chef Whites Sinarapan</em> by Assad Baunto."
    ]
  }
];
