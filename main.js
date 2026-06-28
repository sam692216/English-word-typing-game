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

// 音量設定
let volumeLevel = 0.7;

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
      // 可以藉由 CSS 做流汗或流淚特效，這裡藉由加類別
    }
  });
}

// ==========================================
// 13. 設定視窗與事件綁定 (Setup & Events)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. 初始化讀取存檔
  loadGameProgress();
  
  // 2. 渲染主頁地圖
  switchScreen('screen-dashboard');
  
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
});
