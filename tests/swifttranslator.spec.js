const { test, expect } = require("@playwright/test");

const cases = [
  {
    id: "Pos_01",
    name: "Simple Present Tense",
    input: "mama bath kanavaa",
    expected: "මම බත් කනවා.",
  },
  {
    id: "Pos_02",
    name: "Simple Present Tense",
    input: "api iiye giyaa",
    expected: "අපි ඊයෙ ගියා",
  },
  {
    id: "Pos_03",
    name: "Future Tense",
    input: "eya heta eyi",
    expected: "එය හෙට එයි",
  },
  {
    id: "Pos_04",
    name: "Question (interrogative)",
    input: "oyage nama mokkadha",
    expected: "ඔයගෙ නම මොක්කද",
  },
  {
    id: "Pos_05",
    name: "Command (Imperative)",
    input: "methana idhaganna",
    expected: "මෙතන ඉදගන්න",
  },
  {
    id: "Pos_06",
    name: "Negative Sentence",
    input: "mata eka epaa",
    expected: "මට එක එපා",
  },
  {
    id: "Pos_07",
    name: "Compound Sentence",
    input: "mama gedhara yanva eth mata badagini",
    expected: "මම ගෙදර යන්ව එත් මට බඩගිනි",
  },
  {
    id: "Pos_08",
    name: "Complex Sentence",
    input: "oya enkn mama balan inavaa",
    expected: "ඔය එන්ක්න් මම බලන් ඉනවා",
  },
  {
    id: "Pos_09",
    name: "Greeting",
    input: "Suba dhavasak yaluvaa",
    expected: "සුබ දවසක් යලුවා",
  },
  {
    id: "Pos_10",
    name: "Request (polite)",
    input: "karuNaakarala mata paan ekak dhenna",
    expected: "කරුණාකරල මට පාන් එකක් දෙන්න",
  },
  {
    id: "Pos_11",
    name: "Informal Phrasing",
    input: "machan varen yanna",
    expected: "මචන් වරෙන් යන්න",
  },
  {
    id: "Pos_12",
    name: "Plural Forms",
    input: "api okkoma yaluvoo",
    expected: "අපි ඔක්කොම යලුවෝ",
  },
  {
    id: "Pos_13",
    name: "Mixed language (English)",
    input: "mama aluth laptop ekak ganna onee",
    expected: "මම අලුත් laptop එකක් ගන්න ඔනේ",
  },
  {
    id: "Pos_14",
    name: "Brand names",
    input: "mama Facebook log unaa",
    expected: "මම Facebook log උනා",
  },
  {
    id: "Pos_15",
    name: "Place Names",
    input: "Api kandy yanavaa",
    expected: "අපි kandy යනවා",
  },
  {
    id: "Pos_16",
    name: "Currency Format",
    input: "meka Rs. 1500 k wenava.",
    expected: "මේක Rs. 1500 ක් වෙනවා.",
  },
  {
    id: "Pos_17",
    name: "Time Format",
    input: "meeting eka 10.30 AM ta thiyenne.",
    expected: "meeting එක 10.30 AM ට තියෙන්නේ.",
  },
  {
    id: "Pos_18",
    name: "Date Format",
    input: "heta 2026-02-01 wenida.",
    expected: "හෙට 2026-02-01 වෙනිදා.",
  },
  {
    id: "Pos_19",
    name: "Punctuation Marks",
    input: "man gedhara yanavaa",
    expected: "ඔය එනවද නැතින්ම් මම යනව",
  },
  {
    id: "Pos_20",
    name: "Abbreviations",
    input: "Mata oya PDF eka evanna",
    expected: "මට ඔය PDF එක එවන්න",
  },
  {
    id: "Pos_21",
    name: "Repeated Words",
    input: "eya himin himin avaa",
    expected: "එය හිමින් හිමින් අවා",
  },
  {
    id: "Pos_22",
    name: "Joined Words",
    input: "mamagedharayanavaa",
    expected: "මමගෙදරයනවා",
  },
  {
    id: "Pos_23",
    name: "Medium Length Input",
    input: "mama ada ude nagitala vathura biva ita passe vaedata giyaa",
    expected: "මම අඩ උඩෙ නගිටල වතුර බිව ඉට පස්සෙ වැඩට ගියා",
  },
  {
    id: "Pos_24",
    name: "Long Paragraph",
    input: "man gedhara yanavaa",
    expected: "මන් ගෙදර යනවා",
  },
  {
    id: "Neg_Fun_01",
    name: "Trailing punctuation causes formatting",
    input: "mama gedhara yanavaa,,, oyaa enavadha???",
    expected: "මම ගෙදර යනවා, ඔයා එනවද?",
  },
  {
    id: "Neg_Fun_02",
    name: "Sentence with hyphenated words",
    input: "mama adha office-work patan gannava",
    expected: "මම අද office work පටන් ගන්නව",
  },
  {
    id: "Neg_Fun_03",
    name: "Excessive word repetition reduces readability",
    input: "hari hari hari hari hari eeka hariyata vaeda karanavaa",
    expected: "හරි  ඒක හරියට වැඩ කරනවා",
  },
  {
    id: "Neg_Fun_04",
    name: "Multiple Joined words",
    input: "hetaapiyanavaanamapiyamu",
    expected: "හෙට අපි යනවානම් අපි යමු",
  },
  {
    id: "Neg_Fun_05",
    name: "Invalid / unclear input sentence",
    input: "matapaankannaoonee",
    expected: "මට පාන් කන්න ඕනේ",
  },
  {
    id: "Neg_Fun_06",
    name: "Informal opinion question with spelling errors",
    input: "mekanam mahaa epaa wenwa nedha ?",
    expected: "මෙකනම් මහා එපා වෙනවා නේද ?",
  },
  {
    id: "Neg_Fun_07",
    name: "Wrong adverb translation",
    input: "eya hithanne kisima deyak næ",
    expected: "ඔහු/ඇය කිසිම දෙයක් හිතන්නේ නැහැ",
  },
  {
    id: "Neg_Fun_08",
    name: "Emotion antonym",
    input: "eya hari dosa behetu weyi",
    expected: "ඔහු/ඇය ඉතා දොස බෙහෙතුයි",
  },
  {
    id: "Neg_Fun_09",
    name: "Wrong translation of insult",
    input: "eya thiyenna denawa kenekuta",
    expected: "ඔහු/ඇය කෙනෙකුට හිස දෙනවා",
  },
  {
    id: "Neg_Fun_10",
    name: "Incorrect translation of lazy",
    input: "eya lazy widihata weda karanawa",
    expected: "ඔහු/ඇය කම්මැලි ලෙස වැඩ කරනවා",
  },
];

test.describe("SwiftTranslator - Functional Tests", () => {
  for (const tc of cases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/");

      const inputBox = page.getByRole("textbox", {
        name: "Input Your Singlish Text Here.",
      });

      await inputBox.fill(tc.input);

      await expect(page.getByText(tc.expected)).toBeVisible();
    });
  }
});
