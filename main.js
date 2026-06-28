/**
 * 歡樂英語島 - 核心遊戲引擎 JavaScript
 * 包含：語音合成、音效合成、題目引擎、狀態儲存與動畫控制
 */

// ==========================================
// 1. 關卡與教材資料庫 (Level Content Library)
// ==========================================
const levels = [
  {
    id: 1,
    title: "可愛動物",
    subtitle: "學會日常小動物的英文",
    badge: "LEVEL 1",
    icon: "🦁",
    words: [
      { word: "dog", translation: "狗", emoji: "🐶" },
      { word: "cat", translation: "貓", emoji: "🐱" },
      { word: "bird", translation: "鳥", emoji: "🐦" },
      { word: "pig", translation: "豬", emoji: "🐷" },
      { word: "rabbit", translation: "兔子", emoji: "🐰" },
      { word: "elephant", translation: "大象", emoji: "🐘" },
      { word: "monkey", translation: "猴子", emoji: "🐒" },
      { word: "lion", translation: "獅子", emoji: "🦁" }
    ]
  },
  {
    id: 2,
    title: "美味食物",
    subtitle: "認識各種水果、飲料與麵包",
    badge: "LEVEL 2",
    icon: "🍎",
    words: [
      { word: "apple", translation: "蘋果", emoji: "🍎" },
      { word: "banana", translation: "香蕉", emoji: "🍌" },
      { word: "milk", translation: "牛奶", emoji: "🥛" },
      { word: "tea", translation: "茶", emoji: "🍵" },
      { word: "coffee", translation: "咖啡", emoji: "☕" },
      { word: "bread", translation: "麵包", emoji: "🍞" },
      { word: "cake", translation: "蛋糕", emoji: "🍰" },
      { word: "egg", translation: "蛋", emoji: "🥚" }
    ]
  },
  {
    id: 3,
    title: "顏色形狀",
    subtitle: "熟記繽紛的色彩與幾何圖形",
    badge: "LEVEL 3",
    icon: "🎨",
    words: [
      { word: "red", translation: "紅色", emoji: "🔴" },
      { word: "blue", translation: "藍色", emoji: "🔵" },
      { word: "green", translation: "綠色", emoji: "🟢" },
      { word: "yellow", translation: "黃色", emoji: "🟡" },
      { word: "circle", translation: "圓形", emoji: "⭕" },
      { word: "square", translation: "正方形", emoji: "⬛" },
      { word: "triangle", translation: "三角形", emoji: "🔺" },
      { word: "star", translation: "星星", emoji: "⭐" }
    ]
  },
  {
    id: 4,
    title: "生活用品",
    subtitle: "掌握教室與日常的常用文具物件",
    badge: "LEVEL 4",
    icon: "🎒",
    words: [
      { word: "book", translation: "書本", emoji: "📖" },
      { word: "pen", translation: "筆", emoji: "✏️" },
      { word: "bag", translation: "書包", emoji: "🎒" },
      { word: "chair", translation: "椅子", emoji: "🪑" },
      { word: "cup", translation: "杯子", emoji: "🥛" },
      { word: "key", translation: "鑰匙", emoji: "🔑" },
      { word: "clock", translation: "時鐘", emoji: "⏰" },
      { word: "phone", translation: "電話", emoji: "📱" }
    ]
  },
  {
    id: 5,
    title: "天氣如何？",
    subtitle: "翰林版四上 U1：詢問與描述天氣狀態",
    badge: "LEVEL 5",
    icon: "☀️",
    words: [
      { word: "sunny", translation: "晴朗的", emoji: "☀️" },
      { word: "rainy", translation: "下雨的", emoji: "🌧️" },
      { word: "cloudy", translation: "多雲的", emoji: "☁️" },
      { word: "windy", translation: "風大的", emoji: "💨" },
      { word: "weather", translation: "天氣", emoji: "🌡️" },
      { word: "How's the weather?", translation: "天氣如何？", emoji: "🌡️", sentenceMode: true, parts: ["How's", "the", "weather", "?"] },
      { word: "It is sunny.", translation: "今天是晴天。", emoji: "☀️", sentenceMode: true, parts: ["It", "is", "sunny", "."] },
      { word: "It is rainy.", translation: "今天下雨。", emoji: "🌧️", sentenceMode: true, parts: ["It", "is", "rainy", "."] }
    ]
  },
  {
    id: 6,
    title: "你口渴嗎？",
    subtitle: "翰林版四上 U2：表達身體感覺與渴餓",
    badge: "LEVEL 6",
    icon: "🥛",
    words: [
      { word: "thirsty", translation: "口渴的", emoji: "🥤" },
      { word: "hungry", translation: "飢餓的", emoji: "🍔" },
      { word: "tired", translation: "疲倦的", emoji: "😴" },
      { word: "happy", translation: "快樂的", emoji: "😊" },
      { word: "sad", translation: "傷心的", emoji: "😢" },
      { word: "Are you thirsty?", translation: "你口渴嗎？", emoji: "🥤", sentenceMode: true, parts: ["Are", "you", "thirsty", "?"] },
      { word: "Yes, I am.", translation: "是的，我口渴。", emoji: "👍", sentenceMode: true, parts: ["Yes", ",", "I", "am", "."] },
      { word: "No, I am not.", translation: "不，我不口渴。", emoji: "👎", sentenceMode: true, parts: ["No", ",", "I", "am", "not", "."] }
    ]
  },
  {
    id: 7,
    title: "這些是什麼？",
    subtitle: "翰林版四上 U3：認識複數動物與問答",
    badge: "LEVEL 7",
    icon: "🐸",
    words: [
      { word: "turtles", translation: "烏龜們", emoji: "🐢" },
      { word: "frogs", translation: "青蛙們", emoji: "🐸" },
      { word: "spiders", translation: "蜘蛛們", emoji: "🕷️" },
      { word: "birds", translation: "鳥兒們", emoji: "🐦" },
      { word: "rabbits", translation: "兔子們", emoji: "🐰" },
      { word: "What are these?", translation: "這些是什麼？", emoji: "❓", sentenceMode: true, parts: ["What", "are", "these", "?"] },
      { word: "They are frogs.", translation: "它們是青蛙。", emoji: "🐸", sentenceMode: true, parts: ["They", "are", "frogs", "."] },
      { word: "They are turtles.", translation: "它們是烏龜。", emoji: "🐢", sentenceMode: true, parts: ["They", "are", "turtles", "."] }
    ]
  },
  {
    id: 8,
    title: "現在幾點鐘？",
    subtitle: "翰林版四下 U1：時間的英語說法與詢問",
    badge: "LEVEL 8",
    icon: "⏰",
    words: [
      { word: "time", translation: "時間", emoji: "⏰" },
      { word: "o'clock", translation: "點鐘(整)", emoji: "🕧" },
      { word: "twelve", translation: "十二", emoji: "1️⃣2️⃣" },
      { word: "thirty", translation: "三十", emoji: "3️⃣0️⃣" },
      { word: "What time is it?", translation: "現在幾點？", emoji: "⏰", sentenceMode: true, parts: ["What", "time", "is", "it", "?"] },
      { word: "It is twelve o'clock.", translation: "現在十二點整。", emoji: "🕧", sentenceMode: true, parts: ["It", "is", "twelve", "o'clock", "."] },
      { word: "It is one thirty.", translation: "現在一點三十分。", emoji: "🕜", sentenceMode: true, parts: ["It", "is", "one", "thirty", "."] }
    ]
  },
  {
    id: 9,
    title: "你在做什麼？",
    subtitle: "翰林版四下 U2：動態現在進行式對話",
    badge: "LEVEL 9",
    icon: "🏊",
    words: [
      { word: "reading", translation: "閱讀中", emoji: "📖" },
      { word: "swimming", translation: "游泳中", emoji: "🏊" },
      { word: "cooking", translation: "烹飪中", emoji: "🍳" },
      { word: "sleeping", translation: "睡覺中", emoji: "😴" },
      { word: "What are you doing?", translation: "你正在做什麼？", emoji: "❓", sentenceMode: true, parts: ["What", "are", "you", "doing", "?"] },
      { word: "I am reading.", translation: "我正在閱讀。", emoji: "📖", sentenceMode: true, parts: ["I", "am", "reading", "."] },
      { word: "She is sleeping.", translation: "她正在睡覺。", emoji: "😴", sentenceMode: true, parts: ["She", "is", "sleeping", "."] }
    ]
  },
  {
    id: 10,
    title: "你在哪裡？",
    subtitle: "翰林版四下 U3&U4：家居場所與物品位置描述",
    badge: "LEVEL 10",
    icon: "🛋️",
    words: [
      { word: "kitchen", translation: "廚房", emoji: "🍳" },
      { word: "bedroom", translation: "臥室", emoji: "🛏️" },
      { word: "living room", translation: "客廳", emoji: "🛋️" },
      { word: "park", translation: "公園", emoji: "🌳" },
      { word: "Where are you?", translation: "你在哪裡？", emoji: "❓", sentenceMode: true, parts: ["Where", "are", "you", "?"] },
      { word: "I am in the kitchen.", translation: "我在廚房。", emoji: "🍳", sentenceMode: true, parts: ["I", "am", "in", "the", "kitchen", "."] },
      { word: "Where is my hat?", translation: "我的帽子在哪裡？", emoji: "🧢", sentenceMode: true, parts: ["Where", "is", "my", "hat", "?"] },
      { word: "It is under the table.", translation: "它在桌子下面。", emoji: "🟫", sentenceMode: true, parts: ["It", "is", "under", "the", "table", "."] }
    ]
  }
];

// 吉祥物心情對話庫
const mascotQuotes = {
  homeWelcome: [
    "哈囉！我是小精靈波波，今天我們來開心地練習英文吧！",
    "點一下關卡，可以先看單字發音喔，準備好了隨時挑戰！",
    "每天練習一點點，英文就會變得超級厲害！"
  ],
  homeLocked: [
    "哎呀，這個關卡還鎖著呢！先挑戰前一關來解鎖吧！",
    "加油！只要通過前面的關卡，這裡就會開啟喔！"
  ],
  correctCheer: [
    "太讚了！你簡直是英文神童！🌟",
    "完全正確！波波為你鼓掌！👏",
    "答對了！你太優秀了！✨",
    "哇！答得真快，好棒喔！🚀"
  ],
  incorrectEncourage: [
    "差一點點就答對了，我們再接再厲！💪",
    "沒關係，失敗是成功的媽媽，多看幾次就會了！",
    "波波提醒你：正確答案是這個喔！記起來了嗎？"
  ]
};

// ==========================================
// 2. 遊戲全域狀態 (Global Game State)
// ==========================================
let gameState = {
  xp: 0,
  gems: 0,
  streak: 0,
  unlockedLevel: 1,
  lastActiveDate: null
};

// 當前測驗狀態
let activeSession = {
  levelId: null,
  mode: null,          // 'practice' 或 'challenge'
  questions: [],       // 產生的題目陣列
  currentIndex: 0,
  hearts: 3,
  selectedAnswer: null, // 多選題選中的項目
  assembledWords: [],   // 拼句題已選中放置的單字
  isAnswerChecked: false
};

// 音量與靜音設定
let volumeLevel = 0.7;
let isMuted = localStorage.getItem('happy_island_muted') === 'true';

// ==========================================
// 3. 音效合成引擎 (Web Audio Synth)
// ==========================================
let audioCtx = null;

function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

// 播放短按鈕音效 (Pop)
function playPopSound() {
  if (isMuted) return;
  try {
    initAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
    
    gain.gain.setValueAtTime(volumeLevel * 0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
    
    osc.start(now);
    osc.stop(now + 0.08);
  } catch (e) {
    console.warn("音效播放失敗", e);
  }
}

// 播放答對音效 (Chime - C5 to E5)
function playCorrectSound() {
  if (isMuted) return;
  try {
    initAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    
    const osc1 = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    osc1.type = 'triangle';
    osc1.connect(gain1);
    gain1.connect(audioCtx.destination);
    osc1.frequency.setValueAtTime(523.25, now); // C5
    gain1.gain.setValueAtTime(volumeLevel * 0.25, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
    osc1.start(now);
    osc1.stop(now + 0.12);
    
    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = 'triangle';
    osc2.connect(gain2);
    gain2.connect(audioCtx.destination);
    osc2.frequency.setValueAtTime(659.25, now + 0.08); // E5
    gain2.gain.setValueAtTime(volumeLevel * 0.25, now + 0.08);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
    osc2.start(now + 0.08);
    osc2.stop(now + 0.22);
  } catch (e) {
    console.warn(e);
  }
}

// 播放答錯音效 (Buzz)
function playIncorrectSound() {
  if (isMuted) return;
  try {
    initAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sawtooth';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(95, now + 0.3);
    
    gain.gain.setValueAtTime(volumeLevel * 0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {
    console.warn(e);
  }
}

// 播放星光升級音效 (Arpeggio)
function playVictorySound() {
  if (isMuted) return;
  try {
    initAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C大和弦琶音
    
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(volumeLevel * 0.12, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.06 + 0.18);
      
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.18);
    });
  } catch (e) {
    console.warn(e);
  }
}

// ==========================================
// 4. 語音合成引擎 (Web Speech Synthesis TTS)
// ==========================================
function speakEnglish(text) {
  if (isMuted) return;
  if (!window.speechSynthesis) {
    console.warn("此瀏覽器不支援 Speech Synthesis API");
    return;
  }
  // 停止先前的發音
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  
  // 篩選英文發音人
  const voices = window.speechSynthesis.getVoices();
  let enVoice = voices.find(v => v.lang.toLowerCase() === 'en-us') ||
               voices.find(v => v.lang.toLowerCase().startsWith('en')) ||
               voices[0];
  
  if (enVoice) {
    utterance.voice = enVoice;
  }
  
  // 讀取設定的速度
  const speedSelect = document.getElementById('setting-voice-speed');
  utterance.rate = speedSelect ? parseFloat(speedSelect.value) : 0.9;
  utterance.pitch = 1.1; // 稍微拉高，更像卡通可愛的口吻
  
  window.speechSynthesis.speak(utterance);
}

// 解決 Chrome 在載入時 getVoices() 為空的問題
if (window.speechSynthesis && window.speechSynthesis.onvoiceschanged !== undefined) {
  window.speechSynthesis.onvoiceschanged = () => {
    // 預加載發音人清單
    window.speechSynthesis.getVoices();
  };
}

// ==========================================
// 5. 數據存檔模組 (LocalStorage Module)
// ==========================================
function loadGameProgress() {
  const saved = localStorage.getItem('happy_island_progress');
  if (saved) {
    try {
      gameState = JSON.parse(saved);
      // 確保欄位完整
      if (gameState.xp === undefined) gameState.xp = 0;
      if (gameState.gems === undefined) gameState.gems = 0;
      if (gameState.streak === undefined) gameState.streak = 0;
      if (gameState.unlockedLevel === undefined) gameState.unlockedLevel = 1;
    } catch (e) {
      console.error("讀取存檔出錯，使用預設值", e);
    }
  }
  updateStatsHeader();
}

function saveGameProgress() {
  localStorage.setItem('happy_island_progress', JSON.stringify(gameState));
  updateStatsHeader();
}

function resetGameProgress() {
  gameState = {
    xp: 0,
    gems: 0,
    streak: 0,
    unlockedLevel: 1,
    lastActiveDate: null
  };
  saveGameProgress();
  renderMap();
  showMascotMessage("home", "紀錄已清除，我們從第一關重新開始吧！");
}

function updateStatsHeader() {
  document.getElementById('xp-val').innerText = gameState.xp;
  document.getElementById('gems-val').innerText = gameState.gems;
  document.getElementById('streak-val').innerText = gameState.streak;
}

// 更新連簽天數
function checkDailyStreak() {
  const todayStr = new Date().toISOString().split('T')[0];
  if (!gameState.lastActiveDate) {
    gameState.streak = 1;
  } else {
    const lastDate = new Date(gameState.lastActiveDate);
    const today = new Date(todayStr);
    const diffTime = Math.abs(today - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // 剛好隔天
      gameState.streak += 1;
    } else if (diffDays > 1) {
      // 中斷連簽，重置
      gameState.streak = 1;
    }
    // 同一天不變
  }
  gameState.lastActiveDate = todayStr;
}

// ==========================================
// 6. 地圖路徑渲染 (Map rendering)
// ==========================================
function renderMap() {
  const container = document.getElementById('map-nodes-container');
  container.innerHTML = '';
  
  levels.forEach((lvl, index) => {
    const isUnlocked = lvl.id <= gameState.unlockedLevel;
    const isCompleted = lvl.id < gameState.unlockedLevel;
    const isCurrent = lvl.id === gameState.unlockedLevel;
    
    // 蛇形排列位置判定
    let alignClass = 'center';
    if (index % 4 === 1) alignClass = 'left';
    if (index % 4 === 3) alignClass = 'right';
    
    const nodeWrapper = document.createElement('div');
    nodeWrapper.className = `map-node-wrapper ${alignClass}`;
    
    let statusClass = 'locked';
    let iconContent = '🔒';
    
    if (isUnlocked) {
      statusClass = 'unlocked';
      iconContent = lvl.icon;
    }
    if (isCompleted) {
      statusClass = 'completed';
      iconContent = '⭐'; // 已通關顯示星星
    }
    
    // 渲染圓圈
    nodeWrapper.innerHTML = `
      <div class="level-node ${statusClass}" data-level-id="${lvl.id}" id="node-level-${lvl.id}">
        ${isCurrent ? '<span class="level-crown" title="當前挑戰關卡">👑</span>' : ''}
        <span class="level-node-icon">${iconContent}</span>
      </div>
      <div class="level-node-title">${lvl.title}</div>
    `;
    
    // 點擊事件
    const nodeBtn = nodeWrapper.querySelector('.level-node');
    nodeBtn.addEventListener('click', () => {
      playPopSound();
      if (isUnlocked) {
        openLevelDetails(lvl);
      } else {
        shakeNode(lvl.id);
        const randMsg = mascotQuotes.homeLocked[Math.floor(Math.random() * mascotQuotes.homeLocked.length)];
        showMascotMessage("home", randMsg);
      }
    });
    
    container.appendChild(nodeWrapper);
  });
}

function shakeNode(id) {
  const node = document.getElementById(`node-level-${id}`);
  if (node) {
    node.classList.add('shake-element');
    setTimeout(() => {
      node.classList.remove('shake-element');
    }, 500);
  }
}

// ==========================================
// 7. 關卡細節預覽彈窗 (Level Preview Modal)
// ==========================================
function openLevelDetails(lvl) {
  const modal = document.getElementById('modal-level-details');
  document.getElementById('modal-level-badge').innerText = lvl.badge;
  document.getElementById('modal-level-title').innerText = lvl.title;
  document.getElementById('modal-level-subtitle').innerText = lvl.subtitle;
  
  // 注入單字清單
  const vocabContainer = document.getElementById('modal-vocab-list');
  vocabContainer.innerHTML = '';
  
  lvl.words.forEach(w => {
    const card = document.createElement('div');
    card.className = 'vocab-preview-card';
    card.innerHTML = `
      <span class="vocab-preview-emoji">${w.emoji}</span>
      <span class="vocab-preview-word">${w.word}</span>
      <span class="vocab-preview-translation">${w.translation}</span>
    `;
    
    // 點擊字卡會單獨發音
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      playPopSound();
      speakEnglish(w.word);
    });
    
    vocabContainer.appendChild(card);
  });
  
  // 設定按鈕綁定關卡 ID
  activeSession.levelId = lvl.id;
  
  modal.classList.add('active');
}

function closeLevelDetails() {
  document.getElementById('modal-level-details').classList.remove('active');
}

// ==========================================
// 8. 題目產生器 (Question Engine)
// ==========================================
function generateSession(levelId, mode) {
  const lvl = levels.find(l => l.id === levelId);
  const words = lvl.words;
  
  activeSession.levelId = levelId;
  activeSession.mode = mode;
  activeSession.currentIndex = 0;
  activeSession.isAnswerChecked = false;
  activeSession.selectedAnswer = null;
  activeSession.assembledWords = [];
  
  // 設定生命值：挑戰模式 3 顆心，練習模式無限/不顯示生命值
  if (mode === 'challenge') {
    activeSession.hearts = 3;
    document.getElementById('hearts-display').style.display = 'flex';
    resetHeartsUI();
  } else {
    activeSession.hearts = 999;
    document.getElementById('hearts-display').style.display = 'none';
  }
  
  const questionCount = mode === 'challenge' ? 6 : 4;
  activeSession.questions = [];
  
  // 開始動態出題
  for (let i = 0; i < questionCount; i++) {
    // 依據關卡隨機選擇出題模板
    const targetWord = words[i % words.length];
    
    // 若為句型關卡，一律使用「句子重組拼字」或「英翻中」
    if (targetWord.sentenceMode) {
      if (Math.random() > 0.5) {
        activeSession.questions.push(generateSpellingQuestion(targetWord, lvl));
      } else {
        activeSession.questions.push(generateTranslationQuestion(targetWord, lvl));
      }
    } else {
      // 否則為一般單字關卡，隨機配置：0=聽力選圖、1=看中文選英、2=看英選中文
      const randType = Math.floor(Math.random() * 3);
      if (randType === 0) {
        activeSession.questions.push(generateListeningQuestion(targetWord, lvl));
      } else if (randType === 1) {
        activeSession.questions.push(generateWordSelectionQuestion(targetWord, lvl));
      } else {
        activeSession.questions.push(generateChineseSelectionQuestion(targetWord, lvl));
      }
    }
  }
  
  // 進入作答畫面
  switchScreen('screen-lesson');
  renderCurrentQuestion();
}

// 輔助函數：取得干擾選項（隨機非正確答案的單字）
function getDistractors(correctWord, level, count = 3) {
  // 先收集同關卡的其他字
  let pool = level.words.filter(w => w.word !== correctWord.word);
  
  // 如果同關卡單字不夠，抓別關的
  if (pool.length < count) {
    levels.forEach(l => {
      if (l.id !== level.id) {
        pool = pool.concat(l.words);
      }
    });
  }
  
  // 洗牌並取出前幾個
  shuffleArray(pool);
  return pool.slice(0, count);
}

// 題目 A：聽力選擇題
function generateListeningQuestion(targetWord, level) {
  const distractors = getDistractors(targetWord, level, 3);
  const options = [targetWord, ...distractors];
  shuffleArray(options);
  
  return {
    type: 'listening',
    instruction: '聽聽看發音，哪一個是正確的單字？',
    voiceText: targetWord.word,
    correctAnswer: targetWord,
    options: options
  };
}

// 題目 B：看中選英
function generateWordSelectionQuestion(targetWord, level) {
  const distractors = getDistractors(targetWord, level, 3);
  const options = [targetWord, ...distractors];
  shuffleArray(options);
  
  return {
    type: 'word-select',
    instruction: `哪個是「${targetWord.translation}」呢？`,
    voiceText: null, // 按鈕另外點才唸
    correctAnswer: targetWord,
    options: options
  };
}

// 題目 C：看英選中
function generateChineseSelectionQuestion(targetWord, level) {
  const distractors = getDistractors(targetWord, level, 3);
  const options = [targetWord, ...distractors];
  shuffleArray(options);
  
  return {
    type: 'chinese-select',
    instruction: `「${targetWord.word}」的意思是？`,
    voiceText: targetWord.word, // 進入題目時自動念一次
    correctAnswer: targetWord,
    options: options
  };
}

// 題目 D：英翻中選擇題 (句子用)
function generateTranslationQuestion(targetWord, level) {
  const distractors = getDistractors(targetWord, level, 3);
  const options = [targetWord, ...distractors];
  shuffleArray(options);
  
  return {
    type: 'sentence-translation',
    instruction: '請選出正確的中文翻譯：',
    displayEnglish: targetWord.word,
    voiceText: targetWord.word,
    correctAnswer: targetWord,
    options: options
  };
}

// 題目 E：句子拼字重組 (Spelling Assembly)
function generateSpellingQuestion(targetWord, level) {
  const parts = [...targetWord.parts]; // 像是 ["I", "like", "bananas", "."]
  
  // 隨機從其他關卡抓 2 個干擾單字塞進單字池
  let pool = [...parts];
  const distractors = getDistractors(targetWord, level, 2);
  distractors.forEach(d => {
    // 避免干擾字已經在裡面
    if (!pool.includes(d.word)) {
      pool.push(d.word);
    }
  });
  
  shuffleArray(pool);
  
  return {
    type: 'spelling',
    instruction: `請拼出這句話：「${targetWord.translation}」`,
    voiceText: targetWord.word,
    correctAnswer: targetWord,
    wordPool: pool,
    correctParts: parts
  };
}

// 洗牌演算法
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// ==========================================
// 9. 題目渲染與交互 (Question Render & Play)
// ==========================================
function renderCurrentQuestion() {
  const q = activeSession.questions[activeSession.currentIndex];
  
  // 1. 更新進度條
  const progressPercent = (activeSession.currentIndex / activeSession.questions.length) * 100;
  document.getElementById('lesson-progress-fill').style.width = `${progressPercent}%`;
  
  // 2. 更新指示文字與吉祥物
  document.getElementById('question-instruction-text').innerText = q.instruction;
  
  // 3. 隱藏不必要的元件，重置工作區
  const audioPromptBox = document.getElementById('audio-prompt-box');
  const targetTextDisplay = document.getElementById('target-text-display');
  const targetTextContainer = document.getElementById('target-text-container');
  const mcWorkspace = document.getElementById('workspace-mc');
  const spellingWorkspace = document.getElementById('workspace-spelling');
  const checkBtn = document.getElementById('btn-action-check');
  const continueBtn = document.getElementById('btn-action-continue');
  const feedbackDrawer = document.getElementById('feedback-drawer');
  
  audioPromptBox.classList.add('hide');
  targetTextContainer.classList.add('hide');
  mcWorkspace.classList.remove('active');
  mcWorkspace.innerHTML = '';
  spellingWorkspace.classList.remove('active');
  spellingWorkspace.innerHTML = '';
  
  checkBtn.disabled = true;
  checkBtn.classList.remove('active');
  checkBtn.classList.remove('hide');
  continueBtn.classList.add('hide');
  feedbackDrawer.className = 'bottom-drawer'; // 重置抽屜背景色與顯示
  
  activeSession.selectedAnswer = null;
  activeSession.assembledWords = [];
  activeSession.isAnswerChecked = false;
  
  // 4. 重置吉祥物心情
  showMascotMessage("quiz", ""); 

  // 5. 自動播放發音（若該題型有配置 voiceText）
  if (q.voiceText) {
    setTimeout(() => speakEnglish(q.voiceText), 400);
  }
  
  // 6. 依據題型載入對應的工作區
  if (q.type === 'listening') {
    // 聽力題：顯示喇叭按鈕 + 4張圖片卡片
    audioPromptBox.classList.remove('hide');
    renderMCOptions(q.options, true);
    mcWorkspace.classList.add('active');
    
  } else if (q.type === 'word-select') {
    // 中翻英選圖：顯示 4張卡片
    renderMCOptions(q.options, true);
    mcWorkspace.classList.add('active');
    
  } else if (q.type === 'chinese-select') {
    // 英翻中單字：顯示英文字 + 4張中文選項卡
    targetTextContainer.classList.remove('hide');
    targetTextDisplay.innerText = q.correctAnswer.word;
    renderMCOptions(q.options, false);
    mcWorkspace.classList.add('active');
    
  } else if (q.type === 'sentence-translation') {
    // 英翻中句子：顯示英文長句 + 4張中文選項卡
    targetTextContainer.classList.remove('hide');
    targetTextDisplay.innerText = q.displayEnglish;
    renderMCOptions(q.options, false);
    mcWorkspace.classList.add('active');
    
  } else if (q.type === 'spelling') {
    // 句子拼音：顯示拼字槽 + 單字池
    spellingWorkspace.classList.add('active');
    renderSpellingWorkspace(q.wordPool);
  }
}

// 渲染多選題卡片
function renderMCOptions(options, showEmoji) {
  const container = document.getElementById('workspace-mc');
  container.innerHTML = '';
  
  options.forEach((opt, idx) => {
    const card = document.createElement('div');
    card.className = 'option-card';
    card.setAttribute('data-index', idx);
    
    // 是否渲染 Emoji 還是純中文
    if (showEmoji) {
      card.innerHTML = `
        <span class="option-emoji">${opt.emoji}</span>
        <span class="option-word">${opt.word}</span>
        <span class="option-key-hint">${idx + 1}</span>
      `;
    } else {
      card.innerHTML = `
        <span class="option-word" style="font-size:1.1rem; padding:10px 0;">${opt.translation}</span>
        <span class="option-key-hint">${idx + 1}</span>
      `;
    }
    
    // 卡片點擊事件
    card.addEventListener('click', () => {
      if (activeSession.isAnswerChecked) return;
      playPopSound();
      
      // 單字點擊發音
      if (opt.word && !opt.sentenceMode) {
        speakEnglish(opt.word);
      }
      
      // 取消其他選項選中
      document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      activeSession.selectedAnswer = opt;
      enableCheckButton();
    });
    
    container.appendChild(card);
  });
}

// 渲染拼字工作區
function renderSpellingWorkspace(wordPool) {
  const spellingWorkspace = document.getElementById('workspace-spelling');
  spellingWorkspace.innerHTML = `
    <div class="assembly-slots" id="spelling-slots"></div>
    <div class="word-pool" id="spelling-word-pool"></div>
  `;
  
  const slotsContainer = document.getElementById('spelling-slots');
  const poolContainer = document.getElementById('spelling-word-pool');
  
  // 初始化拼字池按鈕
  wordPool.forEach((wordText, index) => {
    const wordBtn = document.createElement('button');
    wordBtn.className = 'assembly-word-btn';
    wordBtn.innerText = wordText;
    wordBtn.setAttribute('data-pool-index', index);
    
    wordBtn.addEventListener('click', () => {
      if (activeSession.isAnswerChecked) return;
      playPopSound();
      
      // 唸一下點擊的單字 (若不是標點符號)
      if (wordText !== '.' && wordText !== '?' && wordText !== '!') {
        speakEnglish(wordText);
      }
      
      // 點擊移動到拼字槽
      wordBtn.classList.add('chosen');
      addWordToSlots(wordText, index);
    });
    
    poolContainer.appendChild(wordBtn);
  });
}

// 將字加到組裝槽中
function addWordToSlots(wordText, poolIndex) {
  const slotsContainer = document.getElementById('spelling-slots');
  
  const slotBtn = document.createElement('button');
  slotBtn.className = 'assembly-word-btn';
  slotBtn.innerText = wordText;
  slotBtn.setAttribute('data-ref-pool-index', poolIndex);
  
  slotBtn.addEventListener('click', () => {
    if (activeSession.isAnswerChecked) return;
    playPopSound();
    
    // 從槽中移除，回歸字池
    slotBtn.remove();
    const refBtn = document.querySelector(`[data-pool-index="${poolIndex}"]`);
    if (refBtn) {
      refBtn.classList.remove('chosen');
    }
    
    // 更新狀態
    const idx = activeSession.assembledWords.findIndex(item => item.poolIndex === poolIndex);
    if (idx > -1) {
      activeSession.assembledWords.splice(idx, 1);
    }
    
    checkSpellingEmpty();
  });
  
  slotsContainer.appendChild(slotBtn);
  
  activeSession.assembledWords.push({ text: wordText, poolIndex: poolIndex });
  enableCheckButton();
}

function checkSpellingEmpty() {
  const checkBtn = document.getElementById('btn-action-check');
  if (activeSession.assembledWords.length === 0) {
    checkBtn.disabled = true;
    checkBtn.classList.remove('active');
  }
}

// 啟用檢查按鈕
function enableCheckButton() {
  const checkBtn = document.getElementById('btn-action-check');
  checkBtn.disabled = false;
  checkBtn.classList.add('active');
}

// ==========================================
// 10. 答案審查機制 (Check Answer)
// ==========================================
function checkAnswer() {
  if (activeSession.isAnswerChecked) return;
  activeSession.isAnswerChecked = true;
  
  const q = activeSession.questions[activeSession.currentIndex];
  let isCorrect = false;
  let correctExplanation = '';
  
  if (q.type === 'spelling') {
    // 檢查拼字順序 (寬鬆比對：忽略大小寫、空白與標點符號，避免因標點符號或空白鍵卡關)
    const userSentence = activeSession.assembledWords.map(w => w.text).join('');
    const cleanUser = userSentence.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").replace(/\s+/g, "").trim();
    const cleanCorrect = q.correctAnswer.word.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").replace(/\s+/g, "").trim();
    
    isCorrect = (cleanUser === cleanCorrect);
    correctExplanation = q.correctAnswer.word;
  } else {
    // 多選題比對
    isCorrect = (activeSession.selectedAnswer.word === q.correctAnswer.word);
    correctExplanation = q.correctAnswer.word + " ( " + q.correctAnswer.translation + " )";
  }
  
  // 發音正確答案，加深印象！
  speakEnglish(q.correctAnswer.word);
  
  const feedbackDrawer = document.getElementById('feedback-drawer');
  const checkBtn = document.getElementById('btn-action-check');
  const continueBtn = document.getElementById('btn-action-continue');
  const emojiDisplay = document.getElementById('feedback-emoji');
  const titleDisplay = document.getElementById('feedback-title');
  const descDisplay = document.getElementById('feedback-desc');
  
  checkBtn.classList.add('hide');
  continueBtn.classList.remove('hide');
  
  if (isCorrect) {
    // 答對了！
    playCorrectSound();
    feedbackDrawer.classList.add('correct');
    
    emojiDisplay.innerText = '✅';
    titleDisplay.innerText = mascotQuotes.correctCheer[Math.floor(Math.random() * mascotQuotes.correctCheer.length)];
    descDisplay.innerText = '';
    
    // 吉祥物高興
    setMascotState("quiz", "happy");
  } else {
    // 答錯了！
    playIncorrectSound();
    feedbackDrawer.classList.add('incorrect');
    
    emojiDisplay.innerText = '❌';
    titleDisplay.innerText = '不小心答錯囉！';
    descDisplay.innerText = `正確答案是：${correctExplanation}`;
    
    // 扣心
    activeSession.hearts -= 1;
    updateHeartsUI();
    
    if (activeSession.mode === 'challenge') {
      shakeHeartsGauge();
    }
    
    // 吉祥物沮喪/流汗
    setMascotState("quiz", "sad");
  }
}

// 繼續下一題或結算
function handleContinue() {
  const qCount = activeSession.questions.length;
  
  // 檢查是否沒有生命值
  if (activeSession.hearts <= 0) {
    quitLessonAndFail();
    return;
  }
  
  activeSession.currentIndex += 1;
  
  if (activeSession.currentIndex >= qCount) {
    // 完成所有題目，結算
    finishSession();
  } else {
    // 渲染下一題
    renderCurrentQuestion();
  }
}

// 生命值 UI 渲染
function resetHeartsUI() {
  const container = document.getElementById('hearts-display');
  container.innerHTML = '<span>❤️</span><span>❤️</span><span>❤️</span>';
}

function updateHeartsUI() {
  const container = document.getElementById('hearts-display');
  const hearts = container.querySelectorAll('span');
  
  // 扣心，由右至左
  for (let i = 0; i < 3; i++) {
    if (i >= activeSession.hearts) {
      if (hearts[i] && !hearts[i].classList.contains('lost')) {
        hearts[i].className = 'heart-icon lost';
      }
    }
  }
}

function shakeHeartsGauge() {
  const container = document.getElementById('hearts-display');
  container.classList.add('heart-shake');
  setTimeout(() => {
    container.classList.remove('heart-shake');
  }, 500);
}

// ==========================================
// 11. 結算與獎勵 (Session Finish & Rewards)
// ==========================================
function finishSession() {
  // 計算連簽與儲存進度
  checkDailyStreak();
  
  let earnedXp = 0;
  let earnedGems = 0;
  let isNewUnlock = false;
  
  if (activeSession.mode === 'challenge') {
    earnedXp = 20;
    earnedGems = 5;
    
    // 挑戰成功解鎖下一關
    if (activeSession.levelId === gameState.unlockedLevel) {
      gameState.unlockedLevel = Math.min(levels.length, gameState.unlockedLevel + 1);
      isNewUnlock = true;
    }
  } else {
    // 複習/練習模式
    earnedXp = 8;
    earnedGems = 1;
  }
  
  // 更新狀態
  gameState.xp += earnedXp;
  gameState.gems += earnedGems;
  saveGameProgress();
  
  // 渲染獎勵結算頁
  document.getElementById('reward-xp-val').innerText = `+${earnedXp}`;
  document.getElementById('reward-gems-val').innerText = `+${earnedGems}`;
  
  const mainTitle = document.getElementById('rewards-main-title');
  const subTitle = document.getElementById('rewards-sub-title');
  
  if (activeSession.mode === 'challenge') {
    mainTitle.innerText = '🏆 通關挑戰成功！';
    subTitle.innerText = isNewUnlock ? '哇！你解鎖了新的關卡！太棒了！' : '複習挑戰成功，實力加倍！';
  } else {
    mainTitle.innerText = '🔁 複習練習完成！';
    subTitle.innerText = '一而再，再而三的練習，實力更堅強了！';
  }
  
  switchScreen('screen-rewards');
  playVictorySound();
  triggerConfetti();
  
  // 吉祥物歡呼
  setMascotState("rewards", "happy");
}

function quitLessonAndFail() {
  alert("💔 哎呀，愛心用光了！沒關係，多加練習後再來挑戰！");
  switchScreen('screen-dashboard');
  renderMap();
}

// 粒子彩帶噴發
function triggerConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';
  const colors = ['#58cc02', '#1cb0f6', '#ff9600', '#a55eea', '#ff4b4b', '#ffeb3b'];
  
  for (let i = 0; i < 60; i++) {
    const conf = document.createElement('div');
    conf.className = 'confetti-particle';
    conf.style.left = `${Math.random() * 100}%`;
    conf.style.top = `-${Math.random() * 20}px`;
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.transform = `rotate(${Math.random() * 360}deg)`;
    conf.style.animationDelay = `${Math.random() * 1.5}s`;
    conf.style.animationDuration = `${2 + Math.random() * 2}s`;
    
    container.appendChild(conf);
  }
}

// ==========================================
// 12. 畫面控制與吉祥物狀態變更 (View controller)
// ==========================================
function switchScreen(screenId) {
  document.querySelectorAll('.app-screen').forEach(scr => {
    scr.classList.remove('active');
  });
  
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
  }
  
  // 捲動回到最上方
  window.scrollTo(0, 0);
  
  // 主地圖畫面重新渲染更新鎖頭
  if (screenId === 'screen-dashboard') {
    renderMap();
    const welcomeQuotes = mascotQuotes.homeWelcome;
    showMascotMessage("home", welcomeQuotes[Math.floor(Math.random() * welcomeQuotes.length)]);
  }
}

function showMascotMessage(area, text) {
  const msgLabel = document.getElementById(`mascot-msg-${area}`);
  if (msgLabel) {
    msgLabel.innerText = text;
  }
}

// 吉祥物表情改變：'happy', 'sad', 'normal'
function setMascotState(area, emotion) {
  const eyes = document.querySelectorAll(`#mascot-${area} .mascot-eye`);
  eyes.forEach(eye => {
    eye.className = 'mascot-eye'; // 清除舊心情
    if (emotion === 'happy') {
      eye.classList.add('happy');
    } else if (emotion === 'sad') {
      eye.classList.add('sad');
    }
  });
}

// ==========================================
// 12.5. 英文打字射擊遊戲引擎 (Typing Shooter Engine)
// ==========================================

const typingVocabulary = {
  2: [
    { word: "in", translation: "在...裡" },
    { word: "on", translation: "在...上" },
    { word: "at", translation: "在...點" },
    { word: "to", translation: "往, 到" },
    { word: "go", translation: "去, 走" },
    { word: "he", translation: "他" },
    { word: "me", translation: "我" },
    { word: "my", translation: "我的" },
    { word: "we", translation: "我們" },
    { word: "up", translation: "向上" },
    { word: "am", translation: "是(配合I)" },
    { word: "an", translation: "一個" },
    { word: "it", translation: "它" },
    { word: "is", translation: "是" },
    { word: "no", translation: "不" },
    { word: "do", translation: "做" },
    { word: "by", translation: "藉由" }
  ],
  3: [
    { word: "dog", translation: "狗", emoji: "🐶" },
    { word: "cat", translation: "貓", emoji: "🐱" },
    { word: "pig", translation: "豬", emoji: "🐷" },
    { word: "fox", translation: "狐狸", emoji: "🦊" },
    { word: "cow", translation: "母牛", emoji: "🐮" },
    { word: "hen", translation: "母雞", emoji: "🐔" },
    { word: "owl", translation: "貓頭鷹", emoji: "🦉" },
    { word: "bat", translation: "蝙蝠", emoji: "🦇" },
    { word: "ant", translation: "螞蟻", emoji: "🐜" },
    { word: "bee", translation: "蜜蜂", emoji: "🐝" },
    { word: "sun", translation: "太陽", emoji: "☀️" },
    { word: "boy", translation: "男孩", emoji: "👦" },
    { word: "red", translation: "紅色", emoji: "🔴" },
    { word: "sad", translation: "傷心", emoji: "😢" },
    { word: "bad", translation: "壞的", emoji: "👎" },
    { word: "big", translation: "大的", emoji: "🐘" },
    { word: "bus", translation: "公車", emoji: "🚌" },
    { word: "pen", translation: "筆", emoji: "✏️" },
    { word: "cup", translation: "杯子", emoji: "🥛" },
    { word: "bag", translation: "書包", emoji: "🎒" },
    { word: "key", translation: "鑰匙", emoji: "🔑" },
    { word: "map", translation: "地圖", emoji: "🗺️" },
    { word: "car", translation: "汽車", emoji: "🚗" },
    { word: "toy", translation: "玩具", emoji: "🧸" },
    { word: "box", translation: "盒子", emoji: "📦" },
    { word: "run", translation: "跑", emoji: "🏃" },
    { word: "fly", translation: "飛", emoji: "✈️" },
    { word: "egg", translation: "蛋", emoji: "🥚" },
    { word: "tea", translation: "茶", emoji: "🍵" }
  ],
  4: [
    { word: "bird", translation: "鳥", emoji: "🐦" },
    { word: "lion", translation: "獅子", emoji: "🦁" },
    { word: "frog", translation: "青蛙", emoji: "🐸" },
    { word: "fish", translation: "魚", emoji: "🐟" },
    { word: "duck", translation: "鴨子", emoji: "🦆" },
    { word: "bear", translation: "熊", emoji: "🐻" },
    { word: "deer", translation: "鹿", emoji: "🦌" },
    { word: "goat", translation: "山羊", emoji: "🐐" },
    { word: "blue", translation: "藍色", emoji: "🔵" },
    { word: "pink", translation: "粉紅", emoji: "🌸" },
    { word: "book", translation: "書本", emoji: "📖" },
    { word: "desk", translation: "書桌", emoji: "🪑" },
    { word: "milk", translation: "牛奶", emoji: "🥛" },
    { word: "cake", translation: "蛋糕", emoji: "🍰" },
    { word: "pear", translation: "梨子", emoji: "🍐" },
    { word: "star", translation: "星星", emoji: "⭐" },
    { word: "wind", translation: "風", emoji: "💨" },
    { word: "snow", translation: "雪", emoji: "❄️" },
    { word: "cold", translation: "冷", emoji: "🥶" },
    { word: "warm", translation: "溫暖", emoji: "☀️" },
    { word: "cook", translation: "煮飯", emoji: "🍳" },
    { word: "sing", translation: "唱歌", emoji: "🎤" },
    { word: "swim", translation: "游泳", emoji: "🏊" },
    { word: "walk", translation: "走路", emoji: "🚶" },
    { word: "jump", translation: "跳", emoji: "🦘" }
  ],
  5: [
    { word: "green", translation: "綠色", emoji: "🟢" },
    { word: "black", translation: "黑色", emoji: "⬛" },
    { word: "white", translation: "白色", emoji: "⬜" },
    { word: "apple", translation: "蘋果", emoji: "🍎" },
    { word: "bread", translation: "麵包", emoji: "🍞" },
    { word: "clock", translation: "時鐘", emoji: "⏰" },
    { word: "chair", translation: "椅子", emoji: "🪑" },
    { word: "table", translation: "桌子", emoji: "🟫" },
    { word: "train", translation: "火車", emoji: "🚂" },
    { word: "plane", translation: "飛機", emoji: "✈️" },
    { word: "happy", translation: "快樂", emoji: "😊" },
    { word: "sunny", translation: "晴天", emoji: "☀️" },
    { word: "rainy", translation: "雨天", emoji: "🌧️" },
    { word: "windy", translation: "風大", emoji: "💨" },
    { word: "cloudy", translation: "多雲", emoji: "☁️" },
    { word: "water", translation: "水", emoji: "💧" },
    { word: "juice", translation: "果汁", emoji: "🍹" },
    { word: "grape", translation: "葡萄", emoji: "🍇" },
    { word: "lemon", translation: "檸檬", emoji: "🍋" }
  ],
  6: [
    { word: "banana", translation: "香蕉", emoji: "🍌" },
    { word: "orange", translation: "橘子", emoji: "🍊" },
    { word: "rabbit", translation: "兔子", emoji: "🐰" },
    { word: "monkey", translation: "猴子", emoji: "🐒" },
    { word: "turtle", translation: "烏龜", emoji: "🐢" },
    { word: "spider", translation: "蜘蛛", emoji: "🕷️" },
    { word: "school", translation: "學校", emoji: "🏫" },
    { word: "pencil", translation: "鉛筆", emoji: "✏️" },
    { word: "eraser", translation: "橡皮擦", emoji: "🧽" },
    { word: "flower", translation: "花朵", emoji: "🌸" },
    { word: "yellow", translation: "黃色", emoji: "🟡" }
  ]
};

let typingEngineState = {
  active: false,
  canvas: null,
  ctx: null,
  score: 0,
  highScore: 0,
  hearts: 10,
  difficulty: 'easy',
  level: 1,
  words: [],
  lastSpawnTime: 0,
  spawnInterval: 2800,
  typedInput: '',
  lockedWord: null,
  lasers: [],
  particles: [],
  lastFrameTime: 0,
  animationFrameId: null,
  clouds: [],
  boboRotation: 0,
  boboTargetRotation: 0
};

// 初始化雲朵
function initTypingClouds() {
  typingEngineState.clouds = [];
  for (let i = 0; i < 4; i++) {
    typingEngineState.clouds.push({
      x: Math.random() * 800,
      y: 30 + Math.random() * 100,
      speed: 0.1 + Math.random() * 0.2,
      size: 30 + Math.random() * 30
    });
  }
}

// 取得適當字數的單字
function getRandomTypingWord() {
  let pool = [];
  const score = typingEngineState.score;
  const diff = typingEngineState.difficulty;
  
  if (diff === 'easy') {
    if (score < 80) {
      pool = [...typingVocabulary[2], ...typingVocabulary[3]];
    } else if (score < 180) {
      pool = [...typingVocabulary[3], ...typingVocabulary[4]];
    } else {
      pool = [...typingVocabulary[4], ...typingVocabulary[5]];
    }
  } else if (diff === 'normal') {
    if (score < 100) {
      pool = [...typingVocabulary[3], ...typingVocabulary[4]];
    } else if (score < 250) {
      pool = [...typingVocabulary[4], ...typingVocabulary[5]];
    } else {
      pool = [...typingVocabulary[5], ...typingVocabulary[6]];
    }
  } else {
    if (score < 120) {
      pool = [...typingVocabulary[4], ...typingVocabulary[5]];
    } else {
      pool = [...typingVocabulary[5], ...typingVocabulary[6]];
    }
  }
  
  const item = pool[Math.floor(Math.random() * pool.length)];
  return { ...item, typedLength: 0 };
}

// 生成一個單字
function spawnTypingWord() {
  const wordData = getRandomTypingWord();
  const exists = typingEngineState.words.some(w => w.word === wordData.word);
  if (exists && Math.random() > 0.3) return;

  const canvasWidth = 800;
  const margin = 100;
  const x = margin + Math.random() * (canvasWidth - margin * 2);
  const y = -30;
  
  let baseSpeed = 0.5;
  if (typingEngineState.difficulty === 'normal') baseSpeed = 0.8;
  if (typingEngineState.difficulty === 'hard') baseSpeed = 1.1;
  
  const speedScale = baseSpeed + (typingEngineState.level - 1) * 0.12 + (typingEngineState.score * 0.001);
  const speed = speedScale * (0.85 + Math.random() * 0.3);
  
  typingEngineState.words.push({
    word: wordData.word,
    translation: wordData.translation,
    emoji: wordData.emoji || '',
    x: x,
    y: y,
    speed: speed,
    typedLength: 0,
    width: 140,
    height: 50
  });
  
  typingEngineState.lastSpawnTime = performance.now();
}

// 播放雷射音效
function playLaserShootSound() {
  if (isMuted) return;
  try {
    initAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sawtooth';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.frequency.setValueAtTime(1000, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.15);
    
    gain.gain.setValueAtTime(volumeLevel * 0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
    
    osc.start(now);
    osc.stop(now + 0.15);
  } catch(e) {}
}

// 播放升級音效
function playLevelUpChime() {
  if (isMuted) return;
  try {
    initAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(volumeLevel * 0.18, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.25);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.25);
    });
  } catch(e) {}
}

// 開始打字射擊遊戲
function startTypingGame(difficulty) {
  typingEngineState.active = true;
  typingEngineState.difficulty = difficulty;
  typingEngineState.score = 0;
  typingEngineState.level = 1;
  typingEngineState.hearts = 10;
  typingEngineState.words = [];
  typingEngineState.lasers = [];
  typingEngineState.particles = [];
  typingEngineState.lockedWord = null;
  typingEngineState.typedInput = '';
  typingEngineState.lastSpawnTime = performance.now();
  typingEngineState.lastFrameTime = performance.now();
  
  if (difficulty === 'easy') {
    typingEngineState.spawnInterval = 3000;
  } else if (difficulty === 'normal') {
    typingEngineState.spawnInterval = 2500;
  } else {
    typingEngineState.spawnInterval = 2000;
  }
  
  const savedHigh = localStorage.getItem(`happy_island_typing_high_${difficulty}`);
  typingEngineState.highScore = savedHigh ? parseInt(savedHigh) : 0;
  
  document.getElementById('game-lobby-view').classList.add('hide');
  document.getElementById('game-over-view').classList.add('hide');
  document.getElementById('game-play-header').classList.remove('hide');
  document.getElementById('game-canvas-container').classList.remove('hide');
  
  document.getElementById('game-score-val').innerText = typingEngineState.score;
  document.getElementById('game-difficulty-val').innerText = `Lv.${typingEngineState.level}`;
  renderGameHeartsUI();
  updateTypingProgressOverlay();
  checkMobileKeyboardVisibility();
  
  typingEngineState.canvas = document.getElementById('typing-game-canvas');
  typingEngineState.ctx = typingEngineState.canvas.getContext('2d');
  
  initTypingClouds();
  
  speakEnglish("Let's play!");
  startBGM();
  
  if (typingEngineState.animationFrameId) {
    cancelAnimationFrame(typingEngineState.animationFrameId);
  }
  typingEngineState.animationFrameId = requestAnimationFrame(gameLoopTypingShooter);
}

// 渲染愛心 HUD
function renderGameHeartsUI() {
  const container = document.getElementById('game-hearts-display');
  container.innerHTML = '';
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement('span');
    heart.style.fontSize = '1.1rem';
    heart.style.transition = 'all 0.2s';
    if (i < typingEngineState.hearts) {
      heart.innerText = '❤️';
    } else {
      heart.innerText = '🖤';
      heart.style.opacity = '0.4';
    }
    container.appendChild(heart);
  }
}

// 更新打字進度條框
function updateTypingProgressOverlay() {
  const progressBox = document.getElementById('typing-box-overlay');
  const typedEl = document.getElementById('typed-text-progress');
  const untypedEl = document.getElementById('untyped-text-progress');
  
  if (typingEngineState.lockedWord) {
    progressBox.style.borderColor = 'var(--xp-orange)';
    const text = typingEngineState.lockedWord.word;
    const typedLen = typingEngineState.lockedWord.typedLength;
    
    typedEl.innerText = text.substring(0, typedLen);
    untypedEl.innerText = text.substring(typedLen);
  } else {
    progressBox.style.borderColor = 'var(--gem-blue)';
    typedEl.innerText = '';
    untypedEl.innerText = '在鍵盤打字開始挑戰...';
  }
}

// 遊戲主循環
function gameLoopTypingShooter(timestamp) {
  if (!typingEngineState.active) return;
  
  const dt = timestamp - typingEngineState.lastFrameTime;
  typingEngineState.lastFrameTime = timestamp;
  
  updateTypingShooter(dt, timestamp);
  drawTypingShooter();
  
  typingEngineState.animationFrameId = requestAnimationFrame(gameLoopTypingShooter);
}

// 更新邏輯
function updateTypingShooter(dt, timestamp) {
  if (timestamp - typingEngineState.lastSpawnTime > typingEngineState.spawnInterval) {
    spawnTypingWord();
  }
  
  typingEngineState.clouds.forEach(cloud => {
    cloud.x += cloud.speed;
    if (cloud.x > 820) {
      cloud.x = -60;
      cloud.y = 30 + Math.random() * 100;
    }
  });
  
  for (let i = typingEngineState.lasers.length - 1; i >= 0; i--) {
    const laser = typingEngineState.lasers[i];
    laser.life -= dt;
    if (laser.life <= 0) {
      typingEngineState.lasers.splice(i, 1);
    }
  }
  
  for (let i = typingEngineState.particles.length - 1; i >= 0; i--) {
    const p = typingEngineState.particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.life -= dt;
    if (p.life <= 0) {
      typingEngineState.particles.splice(i, 1);
    }
  }
  
  const frameRateRatio = dt / 16.67;
  
  for (let i = typingEngineState.words.length - 1; i >= 0; i--) {
    const w = typingEngineState.words[i];
    w.y += w.speed * frameRateRatio;
    
    if (w.y > 440) {
      typingEngineState.hearts--;
      renderGameHeartsUI();
      playIncorrectSound();
      
      const wrapper = document.getElementById('game-canvas-container');
      wrapper.classList.remove('canvas-shake');
      void wrapper.offsetWidth;
      wrapper.classList.add('canvas-shake');
      setTimeout(() => wrapper.classList.remove('canvas-shake'), 400);
      
      if (typingEngineState.lockedWord === w) {
        typingEngineState.lockedWord = null;
        typingEngineState.typedInput = '';
        updateTypingProgressOverlay();
      }
      
      typingEngineState.words.splice(i, 1);
      
      if (typingEngineState.hearts <= 0) {
        endTypingGame();
        return;
      }
    }
  }
  
  typingEngineState.boboRotation += (typingEngineState.boboTargetRotation - typingEngineState.boboRotation) * 0.25;
}

// 繪製畫面
function drawTypingShooter() {
  const ctx = typingEngineState.ctx;
  const canvas = typingEngineState.canvas;
  if (!ctx || !canvas) return;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGrad.addColorStop(0, '#b3e5fc');
  skyGrad.addColorStop(0.7, '#e0f2f1');
  skyGrad.addColorStop(1, '#a7ffeb');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  typingEngineState.clouds.forEach(cloud => {
    ctx.beginPath();
    ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2);
    ctx.arc(cloud.x + cloud.size * 0.6, cloud.y - cloud.size * 0.2, cloud.size * 0.8, 0, Math.PI * 2);
    ctx.arc(cloud.x - cloud.size * 0.6, cloud.y - cloud.size * 0.2, cloud.size * 0.7, 0, Math.PI * 2);
    ctx.fill();
  });
  
  ctx.fillStyle = '#81c784';
  ctx.beginPath();
  ctx.ellipse(400, 520, 500, 90, 0, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = '#4caf50';
  ctx.beginPath();
  ctx.ellipse(400, 535, 450, 75, 0, 0, Math.PI * 2);
  ctx.fill();
  
  typingEngineState.lasers.forEach(laser => {
    const alpha = laser.life / laser.maxLife;
    ctx.strokeStyle = `rgba(255, 64, 129, ${alpha})`;
    ctx.lineWidth = 6 * alpha;
    ctx.shadowColor = '#ff4081';
    ctx.shadowBlur = 10;
    
    ctx.beginPath();
    ctx.moveTo(laser.x1, laser.y1);
    ctx.lineTo(laser.x2, laser.y2);
    ctx.stroke();
    
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.lineWidth = 2 * alpha;
    ctx.beginPath();
    ctx.moveTo(laser.x1, laser.y1);
    ctx.lineTo(laser.x2, laser.y2);
    ctx.stroke();
    
    ctx.shadowBlur = 0;
  });
  
  ctx.save();
  typingEngineState.particles.forEach(p => {
    const alpha = p.life / p.maxLife;
    ctx.fillStyle = p.color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    if (p.isStar) {
      drawStar(ctx, p.x, p.y, 5, p.size, p.size / 2);
    } else {
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    }
    ctx.fill();
  });
  ctx.restore();
  
  typingEngineState.words.forEach(w => {
    const isLocked = (typingEngineState.lockedWord === w);
    
    ctx.save();
    const bubbleGrad = ctx.createRadialGradient(w.x - 10, w.y - 10, 5, w.x, w.y, 50);
    bubbleGrad.addColorStop(0, '#ffffff');
    bubbleGrad.addColorStop(0.8, '#e3f2fd');
    bubbleGrad.addColorStop(1, '#bbdefb');
    ctx.fillStyle = bubbleGrad;
    
    ctx.strokeStyle = isLocked ? '#ff9800' : 'rgba(28, 176, 246, 0.8)';
    ctx.lineWidth = isLocked ? 4 : 2;
    
    if (isLocked) {
      ctx.shadowColor = '#ff9800';
      ctx.shadowBlur = 10;
    }
    
    ctx.beginPath();
    ctx.ellipse(w.x, w.y, w.width / 2, w.height / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    
    ctx.textAlign = 'center';
    const fontSize = 20;
    ctx.font = `800 ${fontSize}px Fredoka, Quicksand, sans-serif`;
    
    const text = w.word;
    const typedLen = w.typedLength;
    
    const wordWidth = ctx.measureText(text).width;
    let currentX = w.x - wordWidth / 2;
    
    if (w.emoji) {
      ctx.font = '16px Fredoka, Quicksand, sans-serif';
      ctx.fillText(w.emoji, w.x, w.y - 12);
      ctx.font = `800 ${fontSize}px Fredoka, Quicksand, sans-serif`;
    }
    
    const textYOffset = w.emoji ? 10 : 4;
    
    for (let j = 0; j < text.length; j++) {
      const char = text[j];
      const charWidth = ctx.measureText(char).width;
      
      if (j < typedLen) {
        ctx.fillStyle = '#ff9800';
      } else {
        ctx.fillStyle = '#3c3c3c';
      }
      
      ctx.fillText(char, currentX + charWidth / 2, w.y + textYOffset);
      currentX += charWidth;
    }
    
    ctx.fillStyle = '#6d4c41';
    ctx.font = '700 12px Fredoka, Quicksand, sans-serif';
    ctx.fillText(w.translation, w.x, w.y + textYOffset + 14);
  });
  
  ctx.save();
  ctx.translate(400, 470);
  ctx.rotate(typingEngineState.boboRotation);
  
  ctx.fillStyle = '#78909c';
  ctx.strokeStyle = '#37474f';
  ctx.lineWidth = 3;
  ctx.fillRect(-12, -45, 24, 25);
  ctx.strokeRect(-12, -45, 24, 25);
  
  ctx.fillStyle = '#ff4081';
  ctx.beginPath();
  ctx.arc(0, -45, 8, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = 'var(--primary-green)';
  ctx.strokeStyle = 'var(--primary-green-dark)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -10, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.arc(-8, -14, 5, 0, Math.PI * 2);
  ctx.arc(8, -14, 5, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = 'black';
  ctx.beginPath();
  ctx.arc(-8, -16, 2.5, 0, Math.PI * 2);
  ctx.arc(8, -16, 2.5, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = '#ffb74d';
  ctx.strokeStyle = '#f57c00';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.lineTo(-5, -6);
  ctx.lineTo(5, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  ctx.restore();
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
  let rot = Math.PI / 2 * 3;
  let x = cx;
  let y = cy;
  let step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
}

// 擊碎單字並發射雷射
function shootTypingWord(word) {
  const angle = Math.atan2(word.x - 400, 470 - word.y);
  typingEngineState.boboTargetRotation = angle;
  
  typingEngineState.lasers.push({
    x1: 400 + Math.sin(angle) * 35,
    y1: 470 - Math.cos(angle) * 35,
    x2: word.x,
    y2: word.y,
    life: 150,
    maxLife: 150
  });
  
  playLaserShootSound();
  
  const colors = ['#ff4081', '#00e5ff', '#ffea00', '#76ff03', '#e040fb', '#ffffff'];
  for (let i = 0; i < 18; i++) {
    const angleP = Math.random() * Math.PI * 2;
    const speedP = 2 + Math.random() * 5;
    typingEngineState.particles.push({
      x: word.x,
      y: word.y,
      vx: Math.cos(angleP) * speedP,
      vy: Math.sin(angleP) * speedP - 1.5,
      gravity: 0.1,
      size: 2 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 400 + Math.random() * 400,
      maxLife: 800,
      isStar: Math.random() > 0.4
    });
  }
  
  speakEnglish(word.word);
  
  typingEngineState.score += 10;
  document.getElementById('game-score-val').innerText = typingEngineState.score;
  
  const newLevel = Math.floor(typingEngineState.score / 100) + 1;
  if (newLevel > typingEngineState.level) {
    typingEngineState.level = newLevel;
    document.getElementById('game-difficulty-val').innerText = `Lv.${typingEngineState.level}`;
    playLevelUpChime();
    
    for (let k = 0; k < 12; k++) {
      typingEngineState.particles.push({
        x: 400 + (Math.random() - 0.5) * 200,
        y: 250 + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 2,
        vy: -1 - Math.random() * 2,
        gravity: -0.02,
        size: 4 + Math.random() * 4,
        color: '#ffeb3b',
        life: 1000 + Math.random() * 500,
        maxLife: 1500,
        isStar: true
      });
    }
  }
}

// 結束打字射擊遊戲
function endTypingGame() {
  typingEngineState.active = false;
  stopBGM();
  checkMobileKeyboardVisibility();
  if (typingEngineState.animationFrameId) {
    cancelAnimationFrame(typingEngineState.animationFrameId);
  }
  
  const finalScore = typingEngineState.score;
  let earnedXp = Math.floor(finalScore / 2);
  let earnedGems = Math.floor(finalScore / 10);
  
  earnedXp = Math.min(100, earnedXp);
  earnedGems = Math.min(20, earnedGems);
  
  const diff = typingEngineState.difficulty;
  const currentHigh = typingEngineState.highScore;
  let isNewRecord = false;
  if (finalScore > currentHigh) {
    localStorage.setItem(`happy_island_typing_high_${diff}`, finalScore);
    typingEngineState.highScore = finalScore;
    isNewRecord = true;
  }
  
  gameState.xp += earnedXp;
  gameState.gems += earnedGems;
  checkDailyStreak();
  saveGameProgress();
  
  document.getElementById('game-play-header').classList.add('hide');
  document.getElementById('game-canvas-container').classList.add('hide');
  document.getElementById('game-over-view').classList.remove('hide');
  
  document.getElementById('game-final-score').innerText = finalScore;
  document.getElementById('game-high-score').innerText = typingEngineState.highScore;
  document.getElementById('game-reward-xp').innerText = `+${earnedXp}`;
  document.getElementById('game-reward-gems').innerText = `+${earnedGems}`;
  
  const msgEl = document.getElementById('game-over-message');
  if (isNewRecord && finalScore > 0) {
    msgEl.innerHTML = '🎉 <b>太強了！創下新紀錄！</b>波波為你的打字實力感到驕傲！';
    setMascotState("game-lobby", "happy");
  } else {
    msgEl.innerText = finalScore >= 100 ? '做得好！你是一流的單字防禦戰士！' : '戰鬥結束！多練習幾次，打字速度會越來越快喔！';
    setMascotState("game-lobby", "sad");
  }
  
  playVictorySound();
}

// 離開打字遊戲回到 Dashboard
function quitTypingGameToDashboard() {
  typingEngineState.active = false;
  stopBGM();
  checkMobileKeyboardVisibility();
  if (typingEngineState.animationFrameId) {
    cancelAnimationFrame(typingEngineState.animationFrameId);
  }
  switchScreen('screen-dashboard');
}

// 鍵盤事件監聽處理 (打字射擊專用)
function handleTypingGameKeydown(e) {
  if (!typingEngineState.active) return;
  
  if (e.key.length !== 1) return;
  
  const char = e.key.toLowerCase();
  
  if (char < 'a' || char > 'z') return;
  
  if (!typingEngineState.lockedWord) {
    let match = null;
    let maxBaselineY = -999;
    
    typingEngineState.words.forEach(w => {
      if (w.word[0].toLowerCase() === char) {
        if (w.y > maxBaselineY) {
          maxBaselineY = w.y;
          match = w;
        }
      }
    });
    
    if (match) {
      typingEngineState.lockedWord = match;
      match.typedLength = 1;
      typingEngineState.typedInput = char;
      playPopSound();
      updateTypingProgressOverlay();
    } else {
      playIncorrectSound();
    }
  } 
  else {
    const word = typingEngineState.lockedWord;
    const nextCharIndex = word.typedLength;
    const expectedChar = word.word[nextCharIndex].toLowerCase();
    
    if (char === expectedChar) {
      word.typedLength++;
      typingEngineState.typedInput += char;
      playPopSound();
      
      if (word.typedLength === word.word.length) {
        shootTypingWord(word);
        
        const index = typingEngineState.words.indexOf(word);
        if (index > -1) {
          typingEngineState.words.splice(index, 1);
        }
        
        typingEngineState.lockedWord = null;
        typingEngineState.typedInput = '';
      }
      
      updateTypingProgressOverlay();
    } else {
      playIncorrectSound();
      const progressBox = document.getElementById('typing-box-overlay');
      progressBox.style.backgroundColor = 'rgba(255, 128, 128, 0.4)';
      setTimeout(() => {
        progressBox.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
      }, 150);
    }
  }
}

// ==========================================
// 12.6. 背景音樂合成器 (Synthesized BGM Engine)
// ==========================================
let bgmIntervalId = null;
let bgmSequenceStep = 0;
const bgmNotes = [
  261.63, 329.63, 392.00, 523.25, 493.88, 392.00, 440.00, 349.23, // Phrase 1
  261.63, 329.63, 392.00, 523.25, 493.88, 392.00, 440.00, 392.00, // Phrase 2
  349.23, 440.00, 523.25, 440.00, 329.63, 392.00, 493.88, 392.00, // Phrase 3
  293.66, 349.23, 392.00, 293.66, 392.00, 493.88, 587.33, 392.00  // Phrase 4
];

function startBGM() {
  if (isMuted) return;
  stopBGM();
  bgmSequenceStep = 0;
  
  bgmIntervalId = setInterval(() => {
    if (!typingEngineState.active || isMuted) {
      stopBGM();
      return;
    }
    const freq = bgmNotes[bgmSequenceStep % bgmNotes.length];
    playBgmNote(freq);
    bgmSequenceStep++;
  }, 350); // 350ms per beat
}

function stopBGM() {
  if (bgmIntervalId) {
    clearInterval(bgmIntervalId);
    bgmIntervalId = null;
  }
}

function playBgmNote(freq) {
  if (isMuted) return;
  try {
    initAudioContext();
    if (!audioCtx || audioCtx.state === 'suspended') return;
    
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volumeLevel * 0.03, now); 
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.33);
    
    osc.start(now);
    osc.stop(now + 0.33);
  } catch(e) {}
}

function updateMuteButtonUI() {
  const muteBtn = document.getElementById('sound-toggle-trigger');
  if (muteBtn) {
    muteBtn.innerText = isMuted ? '🔇' : '🔊';
  }
}

function checkMobileKeyboardVisibility() {
  const kbd = document.getElementById('game-mobile-keyboard');
  if (!kbd) return;
  
  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const isSmallScreen = window.innerWidth <= 800;
  
  if (typingEngineState.active && (isTouch || isSmallScreen)) {
    kbd.classList.remove('hide');
  } else {
    kbd.classList.add('hide');
  }
}

// ==========================================
// 13. 設定視窗與事件綁定 (Setup & Events)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. 初始化讀取存檔
  loadGameProgress();
  
  // 2. 渲染主頁地圖
  switchScreen('screen-dashboard');
  
  // 初始化靜音按鈕
  updateMuteButtonUI();
  
  // 3. 事件綁定
  // 關卡細節關閉
  document.getElementById('modal-close-btn').addEventListener('click', closeLevelDetails);
  document.getElementById('modal-level-details').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-level-details')) {
      closeLevelDetails();
    }
  });
  
  // 開始複習
  document.getElementById('btn-start-practice').addEventListener('click', () => {
    closeLevelDetails();
    generateSession(activeSession.levelId, 'practice');
  });
  
  // 開始挑戰
  document.getElementById('btn-start-challenge').addEventListener('click', () => {
    closeLevelDetails();
    generateSession(activeSession.levelId, 'challenge');
  });
  
  // 離開練習
  document.getElementById('btn-quit-lesson').addEventListener('click', () => {
    if (confirm("確定要放棄這次的挑戰練習嗎？不會獲得獎勵喔！")) {
      switchScreen('screen-dashboard');
    }
  });
  
  // 音訊點擊發音
  document.getElementById('btn-audio-prompt').addEventListener('click', () => {
    playPopSound();
    const q = activeSession.questions[activeSession.currentIndex];
    if (q && q.correctAnswer) {
      speakEnglish(q.correctAnswer.word);
    }
  });
  
  // 檢查答案按鈕
  document.getElementById('btn-action-check').addEventListener('click', checkAnswer);
  
  // 繼續按鈕
  document.getElementById('btn-action-continue').addEventListener('click', handleContinue);
  
  // 結算完成
  document.getElementById('btn-rewards-done').addEventListener('click', () => {
    switchScreen('screen-dashboard');
  });
  
  // 設定面板開關
  const settingsModal = document.getElementById('modal-settings');
  document.getElementById('settings-trigger').addEventListener('click', () => {
    playPopSound();
    settingsModal.classList.add('active');
  });
  document.getElementById('settings-close-btn').addEventListener('click', () => {
    settingsModal.classList.remove('active');
  });
  
  // 重置數據
  document.getElementById('btn-reset-data').addEventListener('click', () => {
    if (confirm("⚠️ 注意！這會將你的學習分數、解鎖進度和鑽石全部歸零，確定要重置嗎？")) {
      resetGameProgress();
      settingsModal.classList.remove('active');
    }
  });
  
  // 音量調控
  const volumeSlider = document.getElementById('setting-sound-volume');
  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      volumeLevel = parseFloat(e.target.value);
    });
  }
  
  // 鍵盤快速鍵支援
  document.addEventListener('keydown', (e) => {
    // 只有在題目畫面才生效
    const lessonScreen = document.getElementById('screen-lesson');
    if (!lessonScreen.classList.contains('active')) return;
    
    // 快速鍵 1, 2, 3, 4
    if (['1', '2', '3', '4'].includes(e.key)) {
      const idx = parseInt(e.key) - 1;
      const cards = document.querySelectorAll('.option-card');
      if (cards[idx]) {
        cards[idx].click();
      }
    }
    
    // Enter 鍵觸發檢查或繼續
    if (e.key === 'Enter') {
      const checkBtn = document.getElementById('btn-action-check');
      const continueBtn = document.getElementById('btn-action-continue');
      
      if (!continueBtn.classList.contains('hide')) {
        continueBtn.click();
      } else if (!checkBtn.disabled && !checkBtn.classList.contains('hide')) {
        checkBtn.click();
      }
    }
  });
  
  // Logo 點擊回首頁
  document.getElementById('logo-home').addEventListener('click', () => {
    switchScreen('screen-dashboard');
  });

  // === 打字射擊遊戲事件綁定 ===
  // 1. 入口 Banner
  document.getElementById('btn-launch-shooter').addEventListener('click', () => {
    playPopSound();
    switchScreen('screen-typing-game');
    document.getElementById('game-lobby-view').classList.remove('hide');
    document.getElementById('game-play-header').classList.add('hide');
    document.getElementById('game-canvas-container').classList.add('hide');
    document.getElementById('game-over-view').classList.add('hide');
    setMascotState("game-lobby", "happy");
  });
  
  // 2. 大廳返回
  document.getElementById('btn-back-to-dashboard').addEventListener('click', () => {
    playPopSound();
    switchScreen('screen-dashboard');
  });
  
  // 3. 難度切換
  const diffButtons = document.querySelectorAll('.difficulty-options .btn-diff');
  diffButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      playPopSound();
      diffButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      typingEngineState.difficulty = btn.getAttribute('data-diff');
    });
  });
  
  // 4. 開始遊戲
  document.getElementById('btn-start-typing-game').addEventListener('click', () => {
    playPopSound();
    const activeDiffBtn = document.querySelector('.difficulty-options .btn-diff.active');
    const diff = activeDiffBtn ? activeDiffBtn.getAttribute('data-diff') : 'easy';
    startTypingGame(diff);
  });
  
  // 5. 遊戲中離開
  document.getElementById('btn-quit-game').addEventListener('click', () => {
    playPopSound();
    if (confirm("確定要離開目前的射擊遊戲挑戰嗎？這樣將不會獲得獎勵喔！")) {
      typingEngineState.active = false;
      stopBGM();
      checkMobileKeyboardVisibility();
      if (typingEngineState.animationFrameId) {
        cancelAnimationFrame(typingEngineState.animationFrameId);
      }
      switchScreen('screen-dashboard');
    }
  });
  
  // 6. 再玩一次
  document.getElementById('btn-game-restart').addEventListener('click', () => {
    playPopSound();
    startTypingGame(typingEngineState.difficulty);
  });
  
  // 7. 結算返回地圖
  document.getElementById('btn-game-quit-to-map').addEventListener('click', () => {
    playPopSound();
    switchScreen('screen-dashboard');
  });
  
  // 8. 全域鍵盤事件監聽 (打字射擊)
  window.addEventListener('keydown', (e) => {
    if (typingEngineState.active) {
      handleTypingGameKeydown(e);
    }
  });
  
  // 9. 靜音按鈕點擊事件
  document.getElementById('sound-toggle-trigger').addEventListener('click', () => {
    isMuted = !isMuted;
    localStorage.setItem('happy_island_muted', isMuted);
    updateMuteButtonUI();
    
    if (isMuted) {
      stopBGM();
    } else {
      if (typingEngineState.active) {
        startBGM();
      }
      playPopSound();
    }
  });
  
  // 10. 手機虛擬鍵盤按鍵事件
  const keys = document.querySelectorAll('.kbd-key');
  keys.forEach(keyBtn => {
    const handleKeyInput = (e) => {
      e.preventDefault();
      const keyVal = keyBtn.getAttribute('data-key');
      if (typingEngineState.active) {
        handleTypingGameKeydown({ key: keyVal });
      }
    };
    keyBtn.addEventListener('click', handleKeyInput);
    keyBtn.addEventListener('touchstart', handleKeyInput);
  });
  
  // 11. 監聽視窗縮放以動態切換虛擬鍵盤
  window.addEventListener('resize', checkMobileKeyboardVisibility);
});
