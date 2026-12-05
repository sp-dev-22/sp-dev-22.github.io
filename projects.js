// ============================================================
//  SP DEV 22 — Projects Data
//  नया project जोड़ना आसान है: नीचे list में एक नया block
//  copy करके नाम, details, tags, रंग और links बदल दो।
//  category के options: 'android-apps', 'android-games',
//                       'web-games', 'web-apps', 'study-notes'
//  हर card को अपना अलग रंग color / color2 से मिलता है।
// ============================================================

const PROJECTS = [
  {
    id: "sp-ai-agent",
    category: "web-apps",
    icon: "🤖",
    name: "SP Ai Agent 2.0",
    desc: "AI chat agent — Gemini API के साथ chat, पढ़ाई में मदद, reminders, time table, Code Canvas और memory। Settings में अपनी free Gemini API key डालकर चलाओ।",
    tags: ["AI", "Gemini", "Study", "Chat Agent"],
    color: "#7c3aed",
    color2: "#4f46e5",
    open: "apps/sp-ai-agent.html",
    download: "apps/sp-ai-agent.html"
  },
  {
    id: "cbt-pro",
    category: "web-apps",
    icon: "🎯",
    name: "CBT PRO — Quiz & Test",
    desc: "Exam practice का असली माहौल! Test mode: negative marking, subject sections, timer और question palette — बिल्कुल असली CBT जैसा। Quiz mode: हर सवाल पर तुरंत result + explanation, कोई negative नहीं। SSC CHSL के सभी subjects — Maths, Reasoning, English, GK (हिंदी में) + Full Mock Test (100 सवाल)।",
    tags: ["Exam", "SSC CHSL", "Mock Test", "Quiz"],
    color: "#e11d48",
    color2: "#991b1b",
    open: "apps/cbt-pro.html",
    download: "apps/cbt-pro.html"
  },
  {
    id: "computer-pathshala",
    category: "web-apps",
    icon: "💻",
    name: "कंप्यूटर पाठशाला — खेल-खेल में Computer सीखो",
    desc: "Competitive exams (SSC, Railway, CET) के लिए Hindi में interactive Computer की पढ़ाई — button दबाओ, हर नया block animation के साथ जन्म लेगा! छिपे हुए One-Liner answers, Quiz, खुद लिखकर जवाब और Match-the-pair games के साथ। Chapter 1: कंप्यूटर का परिचय live है, नये chapters जुड़ते रहेंगे। Day-Night mode और progress save के साथ।",
    tags: ["Computer", "Hindi", "Exam", "Interactive", "Game"],
    color: "#2563eb",
    color2: "#06b6d4",
    open: "apps/computer-pathshala.html",
    download: "apps/computer-pathshala.html"
  },
  {
    id: "bstc-2027-notes",
    category: "study-notes",
    icon: "📚",
    name: "राजस्थान BSTC 2027 — विस्तृत स्टडी नोट्स",
    desc: "Pre D.El.Ed 2027 की पूरी तैयारी हिंदी में — मानसिक योग्यता, राजस्थान GK, शिक्षण अभिक्षमता, English, हिंदी और संस्कृत। हल सहित उदाहरण, तथ्य-तालिकाएँ, 60 अभ्यास प्रश्न, 90-दिन की योजना और Revision checklist। 2027 की अधिसूचना अभी जारी नहीं हुई है — नोट्स आधिकारिक 2026 सिलेबस पर आधारित हैं।",
    tags: ["BSTC", "Pre D.El.Ed", "Hindi", "Study Notes", "Rajasthan"],
    color: "#4f46e5",
    color2: "#1e1b4b",
    open: "apps/bstc-2027.html",
    download: "apps/bstc-2027.html"
  },
  {
    id: "ssc-chsl-notes",
    category: "study-notes",
    icon: "📝",
    name: "SSC CHSL — Hindi Short Notes",
    desc: "SSC CHSL की पूरी तैयारी हिंदी में — Reasoning (19 topics), Maths (24 topics), English (19 sections) aur General Awareness (13 sections)। Exam-oriented short notes, ek jagah sab kuch।",
    tags: ["SSC CHSL", "Hindi", "Study Notes", "Exam"],
    color: "#059669",
    color2: "#0d9488",
    open: "ssc-chsl-notes/",
    openLabel: "Open Notes"
  },
  {
    id: "colours-crush",
    category: "web-games",
    icon: "🍬",
    name: "Colours Crush — Match 3",
    desc: "Candy Crush जैसा match-3 puzzle game — 3 या ज़्यादा same रंग मिलाओ, chain cascades पर multiplier bonus! अब Multi-Profile system के साथ: हर player का अपना score, level और best अलग। Continue Play भी है — game अपने-आप save होता है, बीच में छोड़कर बाद में ठीक वहीं से शुरू करो। Levels, Hint और sound के साथ, पूरी तरह offline।",
    tags: ["Game", "Puzzle", "Match 3", "Multi Profile"],
    color: "#9333ea",
    color2: "#ff2e63",
    open: "games/colours-crush.html",
    download: "games/colours-crush.html"
  },
  {
    id: "sp-math-master",
    category: "web-games",
    icon: "🧮",
    name: "SP Math Master",
    desc: "Maths ki speed badhao! CET / SSC style sawal — jod, ghatana, guna, bhag, HCF-LCM, profit-loss, average, algebra aur bhi bahut kuch. Timer, lives aur best score ke saath.",
    tags: ["Maths", "Exam", "Quiz", "CET / SSC"],
    color: "#0ea5e9",
    color2: "#6366f1",
    open: "games/sp-math-master.html",
    download: "games/sp-math-master.html"
  },
  {
    id: "game-2048",
    category: "web-games",
    icon: "🔢",
    name: "2048 — Number Puzzle",
    desc: "Tiles ko slide karke jodo aur 2048 banao! Keyboard ya swipe se khelo, best score save hota hai.",
    tags: ["Game", "Puzzle", "Numbers"],
    color: "#f59e0b",
    color2: "#ea580c",
    open: "games/2048.html",
    download: "games/2048.html"
  },
  {
    id: "mario-run",
    category: "web-games",
    icon: "🍄",
    name: "SP Mario Run",
    desc: "Side-scrolling platform adventure — daudo, kudo, coins collect karo aur enemies ko stomp karo! Keyboard ya touch buttons se khelo.",
    tags: ["Game", "Platform", "Adventure"],
    color: "#dc2626",
    color2: "#16a34a",
    open: "games/mario-run.html",
    download: "games/mario-run.html"
  },
  {
    id: "car-racing",
    category: "web-games",
    icon: "🏎️",
    name: "Car Racing",
    desc: "Traffic se bachkar tez daudo! Speed badhti jayegi, coins collect karo aur apna best distance banao.",
    tags: ["Game", "Racing", "Arcade"],
    color: "#0891b2",
    color2: "#1e3a8a",
    open: "games/car-racing.html",
    download: "games/car-racing.html"
  },
  {
    id: "brick-breaker-numbers",
    category: "web-games",
    icon: "🧱",
    name: "Brick Breaker — Numbers",
    desc: "Numbered bricks todo! Har brick ka number hi uske points hain — ascending order me todne par combo bonus. Paddle, ball aur levels ke saath.",
    tags: ["Game", "Arcade", "Numbers"],
    color: "#7c3aed",
    color2: "#db2777",
    open: "games/brick-breaker-numbers.html",
    download: "games/brick-breaker-numbers.html"
  },
  {
    id: "sp-launcher",
    category: "android-apps",
    icon: "🚀",
    name: "SP Launcher",
    desc: "Students के लिए free Android launcher — Study Manager, Goals, Quick Time Table, Calendar, Study Popups, Themes और Backup/Restore। हल्का और fast — कम RAM वाले phones के लिए perfect।",
    tags: ["Android", "Launcher", "Study", "Free"],
    color: "#059669",
    color2: "#0d9488",
    open: "https://github.com/sp-dev-22/sp-launcher",
    openLabel: "View on GitHub",
    download: "https://github.com/sp-dev-22/sp-launcher/releases",
    downloadLabel: "Download APK"
  },
  {
    id: "sp-player",
    category: "android-apps",
    icon: "🎵",
    name: "SP Player",
    desc: "Bilkul offline, halka audio-video player — kam RAM wale phones ke liye. No internet, no ads, no account.",
    tags: ["Android", "Music", "Video", "Offline"],
    color: "#0ea5e9",
    color2: "#0369a1",
    open: "https://github.com/sp-dev-22/sp-player",
    openLabel: "View on GitHub",
    download: "https://github.com/sp-dev-22/sp-player/releases",
    downloadLabel: "Download APK"
  },
  {
    id: "my-pet-golu",
    category: "android-apps",
    icon: "🐶",
    name: "Golu Study Buddy",
    desc: "Golu — tumhara AI study buddy! Gemini se chat, PDFs se quiz/notes, voice talk, reader aur library. Home screen par rehne wala cute companion.",
    tags: ["Android", "AI", "Study", "Gemini"],
    color: "#f59e0b",
    color2: "#ea580c",
    open: "https://github.com/sp-dev-22/my-pet-golu",
    openLabel: "View on GitHub",
    download: "https://github.com/sp-dev-22/my-pet-golu/releases",
    downloadLabel: "Download APK"
  },
  {
    id: "sp-web-os",
    category: "android-apps",
    icon: "🌐",
    name: "SP WEB OS",
    desc: "Single-file HTML se APK banao — seedha phone par, bina PC ke! WebView template + on-device signing. APK GitHub Actions se milta hai.",
    tags: ["Android", "Web App", "APK Builder"],
    color: "#059669",
    color2: "#0d9488",
    open: "https://github.com/sp-dev-22/SP-WEB-OS",
    openLabel: "View on GitHub"
  }
];
