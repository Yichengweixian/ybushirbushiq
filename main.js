/* ================================================
   页面数据
   ================================================ */

const PAGES = {
  0: {
    bg: 'assets/images/素材/UI介绍的背景.png',
    welcome: true,
  },
  1: {
    bg: 'assets/images/素材/第二页/背景2.png',
    character: 'assets/images/素材/第一页/背景.png',
    button: 'assets/images/素材/第一页/交互按钮.png',
  },
  2: {
    bg: 'assets/images/素材/第二页/背景2.png',
    text: {
      big: '一个华中科技大学的幽灵，在东九游荡。为了对这个幽灵进行神圣的围剿，教务的一切势力都联合起来了',
      small: '我毫无防备就登上了这艘船\n头破血流也靠不到岸',
    },
  },
  3: {
    bg: 'assets/images/素材/第二页/背景2.png',
    text: {
      big: '地球上八十亿人没有一个人爱我很正常，\n但地球的陆地面积是1.49亿平方公里，却没有一块土地让我蜗居？',
      small: '在乘风破浪时大声哭大声笑\n漫天星辰都与我作伴',
    },
  },
  4: {
    bg: 'assets/images/素材/第二页/背景2.png',
    text: {
      big: '唉，什么时候可以变有钱！\n我要想飞到哪里就飞到哪里！\n不要困在这里！',
      small: '我毫无防备就登上了这艘船\n奋不顾身也靠不到岸',
    },
  },
  5: {
    bg: 'assets/images/素材/第二页/背景2.png',
    text: {
      big: '我们可以一直这样肤浅地，甚至不健康地活着。\n吗？',
      small: '在暴雨狂风后放声哭放声笑\n踏过千条水和万重山',
    },
  },
  6: {
    bg: 'assets/images/素材/第二页/背景2.png',
    text: {
      big: '献给：\n特别有食欲，特别能战斗 的\n杨茹琪',
      small: '在人间漂流\n在人间漂流',
    },
  },
};

const TOTAL_PAGES = 7;
const BGM_PATH = 'assets/audio/Chinese Football - 漂流人间.mp3';

const DIALOG_TEXT =
  '哈喽！欢迎来到我的第一个网站！这是记录我们故事的云存档、、、' +
  '之后我会将每次的出游还有日记以文档、照片、视频的形式存放在这里。' +
  '这个网站的地址不会改变，你可以随时通过钥匙扣的NFC来到这里。' +
  '我现在只能做出一个很简陋的过场动画、、、嘻嘻嘻';

/* ================================================
   DOM 引用
   ================================================ */

const container    = document.getElementById('container');
const bgLayer      = document.getElementById('bg-layer');
const welcomeGroup = document.getElementById('welcome-group');
const welcomeChar  = document.getElementById('welcome-char');
const dialogBox    = document.getElementById('dialog-box');
const dialogText   = document.getElementById('dialog-text');
const dialogCursor = document.getElementById('dialog-cursor');
const page1Group   = document.getElementById('page1-group');
const charImg      = document.getElementById('char-img');
const btnStart     = document.getElementById('btn-start');
const textBox      = document.getElementById('text-box');
const textBig      = document.getElementById('text-big');
const textSmall    = document.getElementById('text-small');
const rainLayer    = document.getElementById('rain-layer');
const splashLayer  = document.getElementById('splash-layer');
const bgm          = document.getElementById('bgm');

let currentPage = -1;
let bgmStarted = false;
let splashTimer = null;

/* ================================================
   页面切换
   ================================================ */

function goToPage(n) {
  if (n < 0 || n >= TOTAL_PAGES) return;

  const page = PAGES[n];

  container.classList.remove('visible');

  setTimeout(() => {
    bgLayer.style.backgroundImage = page.bg ? `url(${page.bg})` : '';

    // 隐藏所有页面组
    welcomeGroup.classList.remove('show');
    welcomeGroup.style.display = 'none';
    page1Group.classList.remove('show');
    page1Group.style.display = 'none';
    textBox.style.display = 'none';

    if (page.welcome) {
      // 第 0 页：展示欢迎组，触发入场动画
      welcomeGroup.style.display = 'block';
      welcomeGroup.classList.add('show');
      welcomeChar.src = 'assets/images/素材/人物.png';
      stopSplash();
    } else if (page.button) {
      // 第 1 页：按钮 + 角色图
      charImg.src = page.character || '';
      btnStart.src = page.button;
      charImg.style.animation = 'none';
      btnStart.style.animation = 'none';
      charImg.offsetHeight;
      btnStart.offsetHeight;
      charImg.style.animation = 'charIn 1s ease-out both';
      btnStart.style.animation = 'btnIn 0.8s ease-out 0.3s both, btnPulse 3s ease-in-out 1.5s infinite';
      page1Group.style.display = 'block';
      page1Group.classList.add('show');
      stopSplash();
    } else if (page.text) {
      // 第 2-6 页：文字
      textBig.textContent = page.text.big;
      textSmall.textContent = page.text.small;
      textBig.style.animation = 'none';
      textSmall.style.animation = 'none';
      textBig.offsetHeight;
      textSmall.offsetHeight;
      textBig.style.animation = 'textFadeIn 1s ease-out both';
      textSmall.style.animation = 'textFadeIn 1s ease-out 0.2s both';
      textBox.style.display = 'block';
      startSplash();
    }

    container.classList.add('visible');
    currentPage = n;
  }, 500);
}

/* ================================================
   欢迎页序列：入场 → 打字 → 等 3s → 离场 → 切页
   ================================================ */

function startWelcomeSequence() {
  // 阶段 1：人物蹦跳入场
  setTimeout(() => {
    welcomeChar.classList.add('bounce-in');

    welcomeChar.addEventListener('animationend', function onIn() {
      welcomeChar.removeEventListener('animationend', onIn);
      // 阶段 2：显示对话框 + 打字
      dialogBox.classList.add('show');
      typewriter(DIALOG_TEXT, dialogText, 80, () => {
        // 阶段 3：等待点击
        dialogCursor.style.display = 'none';
        waitClickToDismiss();
      });
    });
  }, 400);
}

/* ================================================
   打字机效果
   ================================================ */

function typewriter(text, el, speed, done) {
  let i = 0;
  el.textContent = '';
  dialogCursor.style.display = 'inline';

  function tick() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(tick, speed + Math.random() * 30);
    } else {
      if (done) done();
    }
  }
  tick();
}

/* ================================================
   BGM
   ================================================ */

function ensureBgm() {
  if (!bgmStarted) {
    bgm.src = BGM_PATH;
    bgm.volume = 0.6;
    bgm.play().then(() => { bgmStarted = true; }).catch(() => {});
  }
}

/* ================================================
   雨滴生成
   ================================================ */

const RAIN_TIERS = [
  { count: 16, cls: 'rain-faint', durMin: 2.5, durMax: 4.0, hMin: 35, hMax: 70,  mult: 1.0 },
  { count: 20, cls: 'rain-normal', durMin: 1.8, durMax: 2.8, hMin: 50, hMax: 100, mult: 1.2 },
  { count: 10, cls: 'rain-bold',  durMin: 1.2, durMax: 2.0, hMin: 65, hMax: 130, mult: 1.5 },
];

const BASE_WIND = 15;

function createRain() {
  RAIN_TIERS.forEach(tier => {
    for (let i = 0; i < tier.count; i++) {
      const drop = document.createElement('div');
      drop.className = `raindrop ${tier.cls}`;

      const h    = tier.hMin + Math.random() * (tier.hMax - tier.hMin);
      const left = Math.random() * 100;
      const dur  = tier.durMin + Math.random() * (tier.durMax - tier.durMin);
      const delay = Math.random() * 4;
      const wind  = (BASE_WIND / tier.mult) + (Math.random() - 0.5) * 8;
      const angle = 24 + Math.random() * 4;

      drop.style.height = h + 'px';
      drop.style.left = left + '%';
      drop.style.setProperty('--wx', wind + 'vw');
      drop.style.setProperty('--ra', angle + 'deg');
      drop.style.animationDuration = dur + 's';
      drop.style.animationDelay = delay + 's';
      drop.style.top = -(Math.random() * 150) + 'px';

      rainLayer.appendChild(drop);
    }
  });
}

/* ================================================
   飞溅
   ================================================ */

function createSplashDot(nearText) {
  const dot = document.createElement('div');
  dot.className = 'splash-dot';

  let bx, by;
  if (nearText) {
    bx = 15 + Math.random() * 70;
    by = 30 + Math.random() * 40;
  } else {
    bx = Math.random() * 95;
    by = 85 + Math.random() * 14;
  }

  const sx = (Math.random() - 0.5) * 14 + 'px';
  const sy = -(2 + Math.random() * 10) + 'px';

  dot.style.left = bx + '%';
  dot.style.top = by + '%';
  dot.style.setProperty('--sx', sx);
  dot.style.setProperty('--sy', sy);

  splashLayer.appendChild(dot);
  setTimeout(() => dot.remove(), 600);
}

function startSplash() {
  stopSplash();
  function tick() {
    if (currentPage >= 2 && currentPage < TOTAL_PAGES) {
      const n = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) {
        setTimeout(() => createSplashDot(false), Math.random() * 50);
      }
      if (Math.random() < 0.6) {
        setTimeout(() => createSplashDot(true), Math.random() * 80);
      }
    }
    splashTimer = setTimeout(tick, 120 + Math.random() * 300);
  }
  tick();
}

function stopSplash() {
  if (splashTimer) { clearTimeout(splashTimer); splashTimer = null; }
}

/* ================================================
   对话框：点击任意处关闭 → 人物退场 → 切页
   ================================================ */

function waitClickToDismiss() {
  function dismiss() {
    container.removeEventListener('click', dismiss);
    dialogBox.classList.remove('show');
    welcomeChar.classList.remove('bounce-in');
    welcomeChar.classList.add('bounce-out');

    welcomeChar.addEventListener('animationend', function onOut() {
      welcomeChar.removeEventListener('animationend', onOut);
      setTimeout(() => goToPage(1), 400);
    });
  }
  container.addEventListener('click', dismiss);
}

/* ================================================
   事件
   ================================================ */

btnStart.addEventListener('click', (e) => {
  e.stopPropagation();
  if (currentPage === 1) {
    ensureBgm();
    goToPage(2);
  }
});

container.addEventListener('click', () => {
  if (currentPage >= 2 && currentPage < TOTAL_PAGES - 1) {
    goToPage(currentPage + 1);
  }
});

/* ================================================
   启动
   ================================================ */

window.addEventListener('DOMContentLoaded', () => {
  createRain();
  goToPage(0);
  startWelcomeSequence();
});
