// Lyan's love letters for Kayth's Purrfect Place.
// When Lyan visits, he hands Kayth a letter and one of these pops up at random
// (no repeats until every note has been shown).
//
// Fields:
//   text   - the message, exactly as Lyan wrote it
//   gift   - optional food item that comes with the note (see FOOD below)
//   rare   - true = special note that only shows up once in a while
//
// To add more notes, copy a line and change the text.

const LOVE_NOTES = [
  { text: "i have jollibee for you, eatwell baby!!", gift: "jolly-chicken" },
  { text: "coco and many pearls for my pretty girl!", gift: "koko-milktea" },
  { text: "happy shopping!!" },
  { text: "you look pretty, always" },
  { text: "I love you, kayth!" },
  { text: "be my girlfriend forever please??" },
  { text: "I miss you!!" },
  { text: "virtual hugs pretty girl" },
  { text: "I wabb you po" },
  { text: "UwU" },
  { text: "ikodane bakaaa" },
  { text: "say hi to Nyla bukeke for me" },
  { text: "are you winning?" },
  { text: "calm down, woman" },
  { text: "am I handsome, as always?" },
  { text: "have fun!!" },
  { text: "ito na po langgonisa nyo ma'am", gift: "longganisa" },
  { text: "here is your trafo pasta", gift: "trafo-pasta" },
  { text: "if you see this specific message gusto ko chat ka sakin ng hellowowowow", rare: true },
];

// Food Lyan can bring. Brand names are renamed in the game's art and menus.
const FOOD = {
  "jolly-chicken": { name: "Crispy Joy Chicken", shop: "Jollypaws", emoji: "🍗" },
  "jolly-spaghetti": { name: "Sweet Spaghetti", shop: "Jollypaws", emoji: "🍝" },
  "koko-milktea": { name: "Pearl Milk Tea (extra pearls)", shop: "KoKo", emoji: "🧋" },
  "meow-fries": { name: "Large Fries", shop: "Meowdonald's", emoji: "🍟" },
  "longganisa": { name: "Longganisa Breakfast", shop: "Lyan's Kitchen", emoji: "🍳" },
  "trafo-pasta": { name: "Trafo Pasta (truffle pasta, her fave!)", shop: "Lyan's Kitchen", emoji: "🍝", favorite: true },
};
