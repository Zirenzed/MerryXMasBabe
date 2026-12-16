// ─────────────────────────────────────────────────────────────
//  ✎ EDIT ME — every word in the story lives in this one file.
//  Change the text, keep the structure. Nothing here is saved
//  or sent anywhere; it all stays in the browser.
// ─────────────────────────────────────────────────────────────

export const site = {
  brand: "OUR LITTLE CHRISTMAS",
  footer: "MADE WITH LOVE · FOR MY BABE",
  loading: "กำลังเปิดหนังสือนิทาน…",
  loadingSub: "opening your story"
};

export const chapters = [
  {
    kicker: "A Little Christmas Story",
    title: "Our Little Christmas",
    subtitle: "A little Christmas story, made just for you.",
    button: "Open My Christmas Story",
    puppy: "สวัสดีเบ๊บ! ฉันจะพาไปเดินดูเรื่องราวคืนนี้นะ 🐾"
  },
  {
    kicker: "A Little Walk in Winter",
    title: "A Little Walk in Winter",
    subtitle: "คืนนี้หิมะตกเบา ๆ ไปเดินเล่นกันนะ — แตะดวงดาวที่ส่องแสงดูสิ",
    button: "Walk On",
    puppy: "ดาวดวงนั้นกำลังกระพริบเรียกอยู่นะ ✨"
  },
  {
    kicker: "A Letter for You",
    title: "A Letter for You",
    subtitle: "มีบางอย่างที่อยากเขียนถึงเบ๊บ...",
    button: "Next Chapter",
    puppy: "จดหมายนี้เขียนด้วยใจเลยนะ 💌"
  },
  {
    kicker: "Little Things I Love",
    title: "Little Things I Love",
    subtitle: "เรื่องเล็ก ๆ ของเบ๊บที่ผมชอบ — แตะลูกบอลบนต้นไม้ดูนะ",
    button: "Next Chapter",
    puppy: "ลูกบอลนี้มีของข้างในด้วยล่ะ 🎄"
  },
  {
    kicker: "A Promise Under the Lights",
    title: "A Promise Under the Lights",
    subtitle: "คำสัญญาเล็ก ๆ ที่ผมตั้งใจทำได้จริง",
    button: "Next Chapter",
    puppy: "แตะดวงไฟทีละดวงเลย ✦"
  },
  {
    kicker: "A Gift for You",
    title: "A Gift for You",
    subtitle: "Three little presents are waiting under the tree.",
    button: "Open All Three to Continue",
    buttonReady: "One Last Surprise",
    puppy: "เปิดครบทั้งสามกล่อง แล้วมีเซอร์ไพรส์นะ 🎁"
  },
  {
    kicker: "One Last Surprise",
    title: "You're My Favorite Part of Christmas.",
    subtitle: "",
    button: "Read Our Story Again",
    puppy: "ฉันกับเพื่อนนั่งรอเบ๊บอยู่ตรงนี้ 🐶🐶"
  }
];

// Chapter 2 — glowing stars scattered over the winter village
export const stars = [
  { x: 18, y: 18, title: "Tonight", text: "Merry Christmas, เบ๊บ — ขอบคุณที่เปิดมาอ่านนะ" },
  { x: 52, y: 10, title: "ดาวดวงเล็ก", text: "ผมดีใจที่มีเบ๊บอยู่ในเรื่องราวปีนี้" },
  { x: 80, y: 24, title: "A quiet wish", text: "Hope your Christmas feels slow, soft and warm." },
  { x: 34, y: 34, title: "ระหว่างทาง", text: "ถ้าเดินด้วยกัน อากาศหนาวแค่ไหนก็ไม่เป็นไร" }
];

// Chapter 3 — the letter
export const letter = {
  sealLabel: "Break the wax seal to open the letter",
  closedHint: "แตะเพื่อเปิดจดหมาย",
  greeting: "To my Babe,",
  paragraphs: [
    "Merry Christmas, เบ๊บ ❤️",
    "ปีนี้ผมอยากทำอะไรเล็ก ๆ ให้เบ๊บสักอย่าง เป็นมุมเล็ก ๆ ที่เปิดกลับมาอ่านได้ whenever you need a little warmth.",
    "ขอบคุณที่อยู่ตรงนี้ ทั้งวันธรรมดา วันที่ยิ้มได้ และวันที่อะไร ๆ ไม่เป็นไปอย่างใจ ผมอยากให้เบ๊บรู้ว่าผมเห็นและชื่นชมเสมอ",
    "I can't promise that everything will be easy. But I can promise to keep showing up, and to be on your side.",
    "ขอให้คริสต์มาสนี้ใจดีกับเบ๊บมาก ๆ นะ ขอให้มีรอยยิ้ม มีเวลาพัก และมีแต่เรื่องดี ๆ เข้ามา",
    "With all my warmth,\nYour person"
  ],
  closeLabel: "Fold the letter",
  reopenLabel: "Open the letter again"
};

// Chapter 4 — ornaments on the tree (at least four)
export const ornaments = [
  { icon: "star", color: "#C6A15B", title: "Your laugh", text: "เสียงหัวเราะของเบ๊บทำให้วันแย่ ๆ เบาลงได้จริง ๆ" },
  { icon: "heart", color: "#8F3038", title: "How you care", text: "You notice the small things — and I notice that you do." },
  { icon: "bell", color: "#E0C17E", title: "Late-night talks", text: "บทสนทนาดึก ๆ ที่เริ่มเรื่องเล็ก ๆ แล้วลากยาวไปเรื่อย" },
  { icon: "snow", color: "#F5EBD8", title: "Your calm", text: "Somehow you make busy days feel a little quieter." },
  { icon: "gift", color: "#8F3038", title: "Being myself", text: "อยู่กับเบ๊บแล้วผมไม่ต้องเป็นใครเลย ก็ยังสบายใจ" }
];

// Chapter 5 — realistic promises, one per light
export const promises = [
  "ผมจะตั้งใจฟังเบ๊บ แม้ในวันที่คำพูดมันหาไม่เจอ",
  "I'll celebrate your wins with you — the big ones and the tiny ones.",
  "ผมจะพยายามเข้าใจก่อนจะตัดสิน และถามเมื่อไม่แน่ใจ",
  "I'll say sorry when I get it wrong, and try to do better.",
  "ผมจะเก็บเวลาไว้ให้เราสองคน แม้ในวันที่ยุ่งมาก ๆ"
];

// Chapter 6 — exactly three gifts
export const gifts = [
  {
    kind: "A sweet message",
    title: "A Little Note",
    text: "You make ordinary days feel a little more like Christmas."
  },
  {
    kind: "A memory",
    title: "Our Memory",
    // ✎ Replace this with a real memory of yours together
    text: "[ ใส่ความทรงจำของเราตรงนี้ — e.g. the first time we … ]"
  },
  {
    kind: "A hidden message",
    title: "The Secret One",
    text: "ของขวัญที่ผมชอบที่สุดของปีนี้ คือการได้มีเบ๊บอยู่ในเรื่องราวของผม"
  }
];

// Chapter 7 — the finale, revealed line by line
export const finale = {
  lines: [
    "ไม่ว่าคริสต์มาสปีนี้หรือปีไหน ๆ",
    "ผมหวังให้เบ๊บมีความสุข ได้พัก และได้รับความรักดี ๆ เสมอ",
    "Thank you for being my warm little corner of the world.",
    "Merry Christmas, Babe. ❤️"
  ],
  replay: "Read Our Story Again"
};

// Little reactions from the puppy when something is opened
export const puppyCheers = [
  "ว้าว! 🐾",
  "น่ารักจังเลย ✨",
  "Woof woof! 💛",
  "เย้! เจอแล้ว",
  "ชอบอันนี้จัง 🎄"
];
export const puppyAllGifts = "ครบแล้ว! ไปดูเซอร์ไพรส์สุดท้ายกัน 🎄";

// Accessible labels for the music control
export const music = {
  on: "Mute the music",
  off: "Play soft Christmas music"
};
