import type { SentenceDifficulty, SentenceLength, SentenceMeta, TestConfig } from "./types";

type RawSentence = {
  id: number;
  text: string;
  source: string;
};

type SelectedSentence = {
  words: string[];
  meta: SentenceMeta;
};

const sentences: RawSentence[] = [
  {
    id: 1,
    text: "Small habits build quiet momentum.",
    source: "Typefast",
  },
  {
    id: 2,
    text: "A clear mind turns practice into progress.",
    source: "Typefast",
  },
  {
    id: 3,
    text: "Speed grows when accuracy becomes familiar.",
    source: "Typefast",
  },
  {
    id: 4,
    text: "The fastest route is often the one with the fewest corrections.",
    source: "Typefast",
  },
  {
    id: 5,
    text: "Focus on the next word, then the next line, and the page will take care of itself.",
    source: "Typefast",
  },
  {
    id: 6,
    text: "Typing well is a conversation between rhythm and attention.",
    source: "Typefast",
  },
  {
    id: 7,
    text: "Measure what matters, but do not let the scoreboard interrupt the work.",
    source: "Typefast",
  },
  {
    id: 8,
    text: "Consistency is the practice of showing up with the same care on ordinary days.",
    source: "Typefast",
  },
  {
    id: 9,
    text: "Every mistake is useful when it teaches your fingers where not to rush.",
    source: "Typefast",
  },
  {
    id: 10,
    text: "Good tools stay quiet. They make the important action feel obvious, repeatable, and calm.",
    source: "Typefast",
  },
  {
    id: 11,
    text: "When you slow down enough to notice patterns, you usually find the place where speed was leaking out.",
    source: "Typefast",
  },
  {
    id: 12,
    text: "Hard mode rewards attention to every comma, capital letter, and unexpected turn in the sentence.",
    source: "Typefast",
  },
  {
    id: 13,
    text: "Practice is not a sprint toward perfection; it is a steady agreement to return, adjust, and try again.",
    source: "Typefast",
  },
  {
    id: 14,
    text: "The keyboard becomes easier to trust after enough sessions where accuracy matters more than hurry.",
    source: "Typefast",
  },
  {
    id: 15,
    text: "A clean test should make errors visible without making them louder than the next correct keystroke.",
    source: "Typefast",
  },
  {
    id: 16,
    text: "Longer passages reveal habits that short drills can hide: uneven rhythm, late corrections, and the tendency to rush familiar words.",
    source: "Typefast",
  },
  {
    id: 17,
    text: "You do not need a perfect run to learn something useful from a typing test; you need honest feedback, repeatable conditions, and a reason to come back tomorrow.",
    source: "Typefast",
  },
  {
    id: 18,
    text: "When the text gets longer, comfort matters as much as speed. Keep your hands relaxed, read ahead gently, and let accuracy create the pace.",
    source: "Typefast",
  },
  {
    id: 19,
    text: "A local typing app should respect your focus: no accounts, no feeds, no pressure, just a good sentence and a clear result when the work is done.",
    source: "Typefast",
  },
  {
    id: 20,
    text: "The best practice sessions are specific. Choose the right difficulty, stay with the passage, finish cleanly, and use the result to decide what to practice next.",
    source: "Typefast",
  },
  {
    id: 21,
    text: "Steady hands make cleaner lines.",
    source: "Typefast",
  },
  {
    id: 22,
    text: "Read first, type second.",
    source: "Typefast",
  },
  {
    id: 23,
    text: "Accuracy is speed that lasts.",
    source: "Typefast",
  },
  {
    id: 24,
    text: "Keep the rhythm simple and the errors rare.",
    source: "Typefast",
  },
  {
    id: 25,
    text: "A calm pace beats a frantic correction.",
    source: "Typefast",
  },
  {
    id: 26,
    text: "The next clean word is the whole job.",
    source: "Typefast",
  },
  {
    id: 27,
    text: "Slow practice builds fast recall.",
    source: "Typefast",
  },
  {
    id: 28,
    text: "Confidence comes from repeatable motion.",
    source: "Typefast",
  },
  {
    id: 29,
    text: "Let the sentence set the pace.",
    source: "Typefast",
  },
  {
    id: 30,
    text: "Clean input is quiet evidence of focus.",
    source: "Typefast",
  },
  {
    id: 31,
    text: "Your best typing happens when your eyes stay slightly ahead of your hands.",
    source: "Typefast",
  },
  {
    id: 32,
    text: "Small errors become useful when you notice the pattern behind them.",
    source: "Typefast",
  },
  {
    id: 33,
    text: "A good test gives you enough pressure to focus, but not enough to hurry.",
    source: "Typefast",
  },
  {
    id: 34,
    text: "The keyboard rewards patience more often than force.",
    source: "Typefast",
  },
  {
    id: 35,
    text: "A smooth line of text begins with a relaxed first key.",
    source: "Typefast",
  },
  {
    id: 36,
    text: "The result matters, but the correction you make afterward matters more.",
    source: "Typefast",
  },
  {
    id: 37,
    text: "Each restart is a chance to remove one unnecessary mistake.",
    source: "Typefast",
  },
  {
    id: 38,
    text: "The easiest way to type faster is to give yourself less to fix.",
    source: "Typefast",
  },
  {
    id: 39,
    text: "Hard mode turns punctuation into part of the rhythm.",
    source: "Typefast",
  },
  {
    id: 40,
    text: "Easy mode clears the road so you can focus on flow.",
    source: "Typefast",
  },
  {
    id: 41,
    text: "A fast typist is not rushing every key; they are wasting fewer movements between decisions.",
    source: "Typefast",
  },
  {
    id: 42,
    text: "If a phrase keeps tripping you up, repeat it slowly until it feels ordinary.",
    source: "Typefast",
  },
  {
    id: 43,
    text: "The space bar is part of the word, not a break from the work.",
    source: "Typefast",
  },
  {
    id: 44,
    text: "Good practice makes the boring parts dependable, which leaves more attention for the hard parts.",
    source: "Typefast",
  },
  {
    id: 45,
    text: "You can learn a lot from the words you miss twice.",
    source: "Typefast",
  },
  {
    id: 46,
    text: "A clean finish feels better than a reckless start.",
    source: "Typefast",
  },
  {
    id: 47,
    text: "The goal is not to fight the timer. The goal is to keep reading while your hands stay honest.",
    source: "Typefast",
  },
  {
    id: 48,
    text: "Progress often shows up as fewer pauses before it shows up as a higher number.",
    source: "Typefast",
  },
  {
    id: 49,
    text: "The best tests are short enough to repeat and long enough to reveal a habit.",
    source: "Typefast",
  },
  {
    id: 50,
    text: "Every clean sentence gives your fingers another example to remember.",
    source: "Typefast",
  },
  {
    id: 51,
    text: "Typing is easier when the interface gets out of the way and the text becomes the only thing asking for attention.",
    source: "Typefast",
  },
  {
    id: 52,
    text: "A difficult passage is useful because it exposes the hidden cost of guessing, skipping, and reaching for speed too early.",
    source: "Typefast",
  },
  {
    id: 53,
    text: "There is no need to punish a missed key. Notice it, finish the line, and let the next attempt carry better information.",
    source: "Typefast",
  },
  {
    id: 54,
    text: "When hard mode feels strict, remember that it is teaching the same skill real writing asks for: exact attention under motion.",
    source: "Typefast",
  },
  {
    id: 55,
    text: "A long sentence changes the challenge from quick reaction to sustained control, which is where many useful typing habits become visible.",
    source: "Typefast",
  },
  {
    id: 56,
    text: "The scoreboard is only a summary. The real lesson is in the moment you notice a recurring mistake and decide to type the next word differently.",
    source: "Typefast",
  },
  {
    id: 57,
    text: "If you want speed that survives pressure, practice with enough patience that your hands learn accuracy before they learn urgency.",
    source: "Typefast",
  },
  {
    id: 58,
    text: "Typing well is a small act of coordination: the eyes lead, the hands follow, the mind checks the route, and the sentence keeps moving.",
    source: "Typefast",
  },
  {
    id: 59,
    text: "A local tool can be simple and still be serious. It can keep your history, show your errors, and leave the rest of your attention alone.",
    source: "Typefast",
  },
  {
    id: 60,
    text: "The strongest sessions are rarely dramatic. They are a collection of clean starts, honest corrections, steady breathing, and one more line finished well.",
    source: "Typefast",
  },
  {
    id: 61,
    text: "Fresh focus starts with one clean key.",
    source: "Typefast",
  },
  {
    id: 62,
    text: "Trust the line, then type it.",
    source: "Typefast",
  },
  {
    id: 63,
    text: "Good rhythm leaves room for thought.",
    source: "Typefast",
  },
  {
    id: 64,
    text: "Let accuracy pull speed behind it.",
    source: "Typefast",
  },
  {
    id: 65,
    text: "One careful pass can teach more than ten rushed starts.",
    source: "Typefast",
  },
  {
    id: 66,
    text: "The cleanest run begins before the first letter.",
    source: "Typefast",
  },
  {
    id: 67,
    text: "Stay relaxed when the sentence gets busy.",
    source: "Typefast",
  },
  {
    id: 68,
    text: "Every word is easier after you actually read it.",
    source: "Typefast",
  },
  {
    id: 69,
    text: "The cursor moves best when your attention does not jump.",
    source: "Typefast",
  },
  {
    id: 70,
    text: "A quiet start makes the rest of the line simpler.",
    source: "Typefast",
  },
  {
    id: 71,
    text: "Your hands learn confidence from ordinary repetitions, not lucky bursts.",
    source: "Typefast",
  },
  {
    id: 72,
    text: "Do not chase the word you missed; finish the one in front of you.",
    source: "Typefast",
  },
  {
    id: 73,
    text: "Short tests are useful when you make each restart intentional.",
    source: "Typefast",
  },
  {
    id: 74,
    text: "A typo is information arriving slightly earlier than improvement.",
    source: "Typefast",
  },
  {
    id: 75,
    text: "The best pace is the one you can keep through the final word.",
    source: "Typefast",
  },
  {
    id: 76,
    text: "Some sentences ask for speed, but most ask for attention first.",
    source: "Typefast",
  },
  {
    id: 77,
    text: "If your shoulders tense up, your fingers usually follow.",
    source: "Typefast",
  },
  {
    id: 78,
    text: "The timer should measure your practice, not command it.",
    source: "Typefast",
  },
  {
    id: 79,
    text: "Clean spacing is part of clean typing.",
    source: "Typefast",
  },
  {
    id: 80,
    text: "The next attempt should know what the last attempt learned.",
    source: "Typefast",
  },
  {
    id: 81,
    text: "Typing faster often means removing small hesitations, not forcing every finger to move harder.",
    source: "Typefast",
  },
  {
    id: 82,
    text: "A familiar mistake is an invitation to practice one specific movement.",
    source: "Typefast",
  },
  {
    id: 83,
    text: "When the passage feels easy, use the extra attention to stay exact.",
    source: "Typefast",
  },
  {
    id: 84,
    text: "Hard mode is a reminder that symbols are part of language too.",
    source: "Typefast",
  },
  {
    id: 85,
    text: "Easy mode is useful because flow has its own kind of discipline.",
    source: "Typefast",
  },
  {
    id: 86,
    text: "A better result usually starts as a better first ten seconds.",
    source: "Typefast",
  },
  {
    id: 87,
    text: "Practice feels smaller when you give it one clear purpose.",
    source: "Typefast",
  },
  {
    id: 88,
    text: "The smoothest tests are built from many small decisions made early.",
    source: "Typefast",
  },
  {
    id: 89,
    text: "Speed without control is only a longer correction waiting to happen.",
    source: "Typefast",
  },
  {
    id: 90,
    text: "Read ahead just enough to make the next word feel expected.",
    source: "Typefast",
  },
  {
    id: 91,
    text: "A single line can show whether you are reading, reacting, or guessing.",
    source: "Typefast",
  },
  {
    id: 92,
    text: "The best correction is the one you make before the wrong key is pressed.",
    source: "Typefast",
  },
  {
    id: 93,
    text: "Your fingers do not need panic to move quickly; they need a route they recognize.",
    source: "Typefast",
  },
  {
    id: 94,
    text: "Longer sentences are useful because they ask your focus to stay awake after the first easy phrase.",
    source: "Typefast",
  },
  {
    id: 95,
    text: "A result graph is most helpful when it points you toward the moment your rhythm changed.",
    source: "Typefast",
  },
  {
    id: 96,
    text: "The simplest improvement is often to pause less between words you already know.",
    source: "Typefast",
  },
  {
    id: 97,
    text: "If the sentence has sharp turns, slow down before the turn instead of after the mistake.",
    source: "Typefast",
  },
  {
    id: 98,
    text: "A local history is useful because it lets progress stay private while still becoming visible.",
    source: "Typefast",
  },
  {
    id: 99,
    text: "Good typing has a texture: steady starts, clean spaces, fewer surprises, and a finish that does not collapse.",
    source: "Typefast",
  },
  {
    id: 100,
    text: "You are not training one finger at a time; you are training the whole habit of reading and moving together.",
    source: "Typefast",
  },
  {
    id: 101,
    text: "A hard sentence can feel unfair until it teaches you to respect the exact shape of a sentence.",
    source: "Typefast",
  },
  {
    id: 102,
    text: "The keyboard is honest about hesitation. It records every pause, every reach, and every recovery.",
    source: "Typefast",
  },
  {
    id: 103,
    text: "When practice becomes routine, the real challenge is staying attentive without making the session feel heavy.",
    source: "Typefast",
  },
  {
    id: 104,
    text: "A useful typing test should make the next practice choice obvious: more accuracy, more endurance, or more exact punctuation.",
    source: "Typefast",
  },
  {
    id: 105,
    text: "If you can finish a difficult line calmly, you are building a kind of speed that does not depend on luck.",
    source: "Typefast",
  },
  {
    id: 106,
    text: "The best way to handle a long passage is to treat it as a series of small promises: read, type, check, continue.",
    source: "Typefast",
  },
  {
    id: 107,
    text: "Mistakes near the end of a test often reveal endurance more than skill, which makes them worth noticing.",
    source: "Typefast",
  },
  {
    id: 108,
    text: "A short sentence rewards clean reaction. A medium sentence rewards rhythm. A long sentence rewards attention that does not drift.",
    source: "Typefast",
  },
  {
    id: 109,
    text: "The most useful practice is specific enough to repeat and honest enough to show when you have stopped paying attention.",
    source: "Typefast",
  },
  {
    id: 110,
    text: "Typing is a practical skill, but it still benefits from patience, quiet feedback, and a place where the next attempt is easy to start.",
    source: "Typefast",
  },
  {
    id: 111,
    text: "Some days your score will not move, but your mistakes will become clearer. That is still progress, because clearer mistakes are easier to train.",
    source: "Typefast",
  },
  {
    id: 112,
    text: "A good session does not need drama. It needs a clear passage, a fair timer, readable feedback, and enough focus to finish honestly.",
    source: "Typefast",
  },
  {
    id: 113,
    text: "When a passage includes punctuation, capitals, and uneven word lengths, it starts to feel more like real typing and less like a simple drill.",
    source: "Typefast",
  },
  {
    id: 114,
    text: "The longer you type, the more your habits become visible: where you rush, where you pause, and where your attention starts to wander.",
    source: "Typefast",
  },
  {
    id: 115,
    text: "There is value in a test that ends quickly, but endurance grows in the passages that ask you to keep reading after the easy rhythm is gone.",
    source: "Typefast",
  },
  {
    id: 116,
    text: "If the same error appears across several sessions, it is no longer random. It is a small practice target waiting to be isolated.",
    source: "Typefast",
  },
  {
    id: 117,
    text: "The best local tools respect attention by doing less: fewer distractions, fewer decisions, and a clearer path from practice to feedback.",
    source: "Typefast",
  },
  {
    id: 118,
    text: "A clean run is satisfying, but a messy run can be more useful when it shows exactly which habit needs the next five minutes.",
    source: "Typefast",
  },
  {
    id: 119,
    text: "You build speed by making accuracy ordinary. Once correct motion feels normal, the pace can rise without turning every line into a fight.",
    source: "Typefast",
  },
  {
    id: 120,
    text: "The point of practice is not to impress the app. The point is to leave each session with one clearer habit than you had when you started.",
    source: "Typefast",
  },
  {
    id: 121,
    text: "Long practice changes the shape of the challenge. The first sentence tests reaction, the middle tests rhythm, and the final sentence tests whether you can keep reading carefully after your hands already want to rush toward the result.",
    source: "Typefast",
  },
  {
    id: 122,
    text: "A longer sentence is useful because it makes small habits easier to see. You notice the words that slow you down, the punctuation that breaks your rhythm, and the moment when your attention starts drifting away from the line.",
    source: "Typefast",
  },
  {
    id: 123,
    text: "If you want better endurance, choose a passage long enough that the novelty wears off before the test ends. That quiet stretch near the end is where you learn whether your accuracy is dependable or only fresh.",
    source: "Typefast",
  },
  {
    id: 124,
    text: "The score at the end is just the summary. The useful information is scattered through the passage: a pause before a long word, a missed capital after a comma, or a correction that arrived one key too late.",
    source: "Typefast",
  },
  {
    id: 125,
    text: "Typing a long passage well requires a different kind of patience. You cannot win the whole test on the first line, but you can lose your rhythm there if you start faster than your attention can follow.",
    source: "Typefast",
  },
  {
    id: 126,
    text: "A clean long run feels steady rather than dramatic. You read a little ahead, keep your hands relaxed, accept each space as part of the sentence, and let the result come from consistency instead of force.",
    source: "Typefast",
  },
  {
    id: 127,
    text: "Hard mode becomes more honest in longer text. It asks you to respect every capital letter, comma, apostrophe, and period while still keeping enough rhythm to make the passage feel like language instead of a puzzle.",
    source: "Typefast",
  },
  {
    id: 128,
    text: "When a passage gets longer, mistakes stop feeling random. The same hesitation may appear every time a sentence changes direction, and the same typo may show up whenever your eyes fall behind your fingers.",
    source: "Typefast",
  },
  {
    id: 129,
    text: "The purpose of a longer test is not to exhaust you. It is to give your habits enough room to reveal themselves, so the next practice session can be aimed at something real instead of a vague wish to be faster.",
    source: "Typefast",
  },
  {
    id: 130,
    text: "A short test can hide a rushed start, but a long sentence usually tells the truth. If your pace is built on tension, it fades. If your pace is built on control, it settles in and becomes easier to trust.",
    source: "Typefast",
  },
  {
    id: 131,
    text: "Good endurance does not mean holding the same speed forever. It means noticing when the line changes, adjusting before errors stack up, and returning to a clean rhythm without letting one mistake define the passage.",
    source: "Typefast",
  },
  {
    id: 132,
    text: "Long sentences are a good place to practice recovery. A missed key will happen, a pause will appear, and a sentence may feel awkward, but the valuable skill is finishing the passage without turning one error into ten.",
    source: "Typefast",
  },
  {
    id: 133,
    text: "The best long sessions feel almost boring in the middle. That is not a problem. It means the test has moved past reaction and into maintenance, where accuracy depends on calm attention instead of excitement.",
    source: "Typefast",
  },
  {
    id: 134,
    text: "A longer passage gives you time to notice your posture, breathing, and reading distance from the active word. Those details sound small until they are the reason your final line is cleaner than your first.",
    source: "Typefast",
  },
  {
    id: 135,
    text: "If a long sentence feels too difficult, slow down until you can finish it cleanly. A finished passage with fewer corrections teaches more than a fast beginning that collapses before the sentence has room to develop.",
    source: "Typefast",
  },
  {
    id: 136,
    text: "The long setting should feel like a measured walk through a paragraph, not a sprint across a sentence. Keep the next word visible, the current word honest, and the previous mistake out of your way.",
    source: "Typefast",
  },
  {
    id: 137,
    text: "You can use longer sentences to train attention in a practical way. The passage keeps moving, the words keep changing, and your task is simply to remain accurate without needing the text to stay easy.",
    source: "Typefast",
  },
  {
    id: 138,
    text: "A long passage reveals the cost of every shortcut. Skipping punctuation, guessing at endings, or ignoring capitalization may feel faster for a moment, but each shortcut creates a debt the result screen eventually counts.",
    source: "Typefast",
  },
  {
    id: 139,
    text: "When your fingers know the keyboard well, the next improvement often comes from reading better. Longer text makes that obvious because the challenge becomes less about finding keys and more about staying with meaning.",
    source: "Typefast",
  },
  {
    id: 140,
    text: "A useful long sentence gives you enough time to make a mistake, recover from it, and prove that the recovery worked. That is why endurance practice can build confidence in a way short drills cannot.",
    source: "Typefast",
  },
  {
    id: 141,
    text: "Medium passages give rhythm more room to settle. They are long enough to reveal hesitation, but short enough that you can repeat them without turning practice into a chore.",
    source: "Typefast",
  },
  {
    id: 142,
    text: "A medium sentence is where flow becomes visible. You have time to recover from one mistake, regain the line, and still finish with a useful sense of control.",
    source: "Typefast",
  },
  {
    id: 143,
    text: "The middle length is useful because it asks for more than reaction. It rewards reading ahead, steady spacing, and a pace you can actually maintain without drifting.",
    source: "Typefast",
  },
  {
    id: 144,
    text: "When a sentence is not too short and not too long, every mistake has context. You can see whether it came from speed, focus, or a word you guessed too early.",
    source: "Typefast",
  },
  {
    id: 145,
    text: "Medium practice is a good place to test rhythm. The passage lasts long enough for habits to appear, but it ends before fatigue becomes the main story of the run.",
    source: "Typefast",
  },
  {
    id: 146,
    text: "A few lines of honest text can show more than a single sentence. Watch where your pace rises, where it breaks, and where your eyes stop leading the words.",
    source: "Typefast",
  },
  {
    id: 147,
    text: "The best medium sentence gives you a clean beginning, a small challenge in the middle, and enough runway at the end to prove you recovered well afterward.",
    source: "Typefast",
  },
  {
    id: 148,
    text: "This length is ideal for warming up. It lets your hands find the keyboard, your eyes find the next word, and your mind find a calmer pace before testing.",
    source: "Typefast",
  },
  {
    id: 149,
    text: "If short tests feel jumpy and long tests feel heavy, medium sentences are the useful middle ground where repetition and attention can meet without strain.",
    source: "Typefast",
  },
  {
    id: 150,
    text: "A medium passage gives your typing a shape. The start sets the tone, the middle tests control, and the final words show whether the rhythm held together.",
    source: "Typefast",
  },
  {
    id: 151,
    text: "Good practice often lives in the middle. You get enough text to expose patterns, enough focus to fix them, and enough energy to try again right away.",
    source: "Typefast",
  },
  {
    id: 152,
    text: "Medium mode is useful when you want a real sentence to type, not a tiny drill or a full endurance run. It keeps the work focused, honest, and repeatable.",
    source: "Typefast",
  },
  {
    id: 153,
    text: "The middle setting rewards a balanced approach. Read carefully, keep the spaces clean, and let the words arrive without forcing the pace too early.",
    source: "Typefast",
  },
  {
    id: 154,
    text: "A medium sentence is long enough for punctuation to matter and short enough that one mistake does not dominate the whole result or ruin the next attempt.",
    source: "Typefast",
  },
  {
    id: 155,
    text: "Use medium passages when you want a fair measure of daily typing. They are quick to restart, but they still ask for attention beyond the first line or two.",
    source: "Typefast",
  },
  {
    id: 156,
    text: "A steady medium run feels composed. You read ahead, correct less, and finish with a result that says something more useful than a lucky burst of speed.",
    source: "Typefast",
  },
  {
    id: 157,
    text: "The medium bucket should feel practical. It gives enough room for real typing behavior, without asking you to commit to a long passage every time you practice.",
    source: "Typefast",
  },
  {
    id: 158,
    text: "When you are building consistency, medium sentences are dependable. They show whether your rhythm survives a few turns in the sentence without falling apart.",
    source: "Typefast",
  },
  {
    id: 159,
    text: "This is the length where small habits become measurable. A late space, a rushed ending, or a missed capital has enough room to show up clearly in context.",
    source: "Typefast",
  },
  {
    id: 160,
    text: "Medium practice gives you a useful amount of friction. It is not just one clean phrase, but it is not long enough to make focus feel expensive or heavy.",
    source: "Typefast",
  },
];

function collapseWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function normalizeSentenceText(text: string, difficulty: SentenceDifficulty): string {
  const normalized = collapseWhitespace(text.replace(/…/g, "..."));
  if (difficulty === "hard") return normalized;
  return collapseWhitespace(normalized.toLowerCase().replace(/[^a-z0-9]+/g, " "));
}

export function splitSentenceWords(text: string, difficulty: SentenceDifficulty): string[] {
  const normalized = normalizeSentenceText(text, difficulty);
  return normalized.length === 0 ? [] : normalized.split(" ");
}

export function getSentenceLengthLabel(length: SentenceLength): string {
  return length === "all" ? "all sentences" : `${length} sentence`;
}

function getSentenceLength(sentence: RawSentence): Exclude<SentenceLength, "all"> {
  const length = sentence.text.length;
  if (length <= 150) return "short";
  if (length <= 190) return "medium";
  return "long";
}

function getPool(length: SentenceLength): RawSentence[] {
  if (length === "all") return sentences;
  return sentences.filter((sentence) => getSentenceLength(sentence) === length);
}

export function selectSentence(config: TestConfig, random = Math.random): SelectedSentence {
  const pool = getPool(config.sentenceLength);
  const fallbackPool = pool.length > 0 ? pool : sentences;
  const sentence = fallbackPool[Math.floor(random() * fallbackPool.length)];
  if (sentence === undefined) {
    return {
      words: ["sentence"],
      meta: {
        id: 0,
        source: "Fallback",
        length: "short",
        difficulty: config.sentenceDifficulty,
      },
    };
  }
  const length = getSentenceLength(sentence);

  return {
    words: splitSentenceWords(sentence.text, config.sentenceDifficulty),
    meta: {
      id: sentence.id,
      source: sentence.source,
      length,
      difficulty: config.sentenceDifficulty,
    },
  };
}
