/* ================================================
   页面数据
   ================================================ */

const PAGES = {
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

const TOTAL_PAGES = 6;
const BGM_PATH = 'assets/audio/Chinese Football - 漂流人间.mp3';

/* ================================================
   DOM 引用
   ================================================ */

const container   = document.getElementById('container');
const bgLayer     = document.getElementById('bg-layer');
const page1Group  = document.getElementById('page1-group');
const charImg     = document.getElementById('char-img');
const btnStart    = document.getElementById('btn-start');
const textBox     = document.getElementById('text-box');
const textBig     = document.getElementById('text-big');
const textSmall   = document.getElementById('text-small');
const bgm         = document.getElementById('bgm');

let currentPage = 0;
let bgmStarted = false;

/* ================================================
   页面切换
   ================================================ */

function goToPage(n) {
  if (n < 1 || n > TOTAL_PAGES) return;

  const page = PAGES[n];

  // 渐暗
  container.classList.remove('visible');

  setTimeout(() => {
    // 背景
    bgLayer.style.backgroundImage = page.bg ? `url(${page.bg})` : '';

    // 第 1 层内容
    if (page.button) {
      // 第 1 页：人物 + 按钮
      charImg.src = page.character || '';
      btnStart.src = page.button;
      page1Group.style.display = 'block';
      textBox.style.display = 'none';
    } else if (page.text) {
      // 第 2-6 页：文字
      page1Group.style.display = 'none';
      textBig.textContent = page.text.big;
      textSmall.textContent = page.text.small;
      textBox.style.display = 'block';
    }

    // 渐亮
    container.classList.add('visible');
    currentPage = n;
  }, 500);
}

/* ================================================
   BGM
   ================================================ */

function startBgm() {
  if (bgmStarted) return;
  bgm.src = BGM_PATH;
  bgm.volume = 0.6;
  bgm.play().then(() => {
    bgmStarted = true;
  }).catch(() => {
    // 浏览器拦截自动播放，下次用户交互时重试
  });
}

function ensureBgm() {
  if (!bgmStarted) {
    bgm.src = BGM_PATH;
    bgm.volume = 0.6;
    bgm.play().then(() => { bgmStarted = true; }).catch(() => {});
  }
}

/* ================================================
   事件
   ================================================ */

// 第 1 页：点击按钮 → 第 2 页
btnStart.addEventListener('click', (e) => {
  e.stopPropagation();
  if (currentPage === 1) {
    ensureBgm();
    goToPage(2);
  }
});

// 第 2-5 页：点击任意处 → 下一页
container.addEventListener('click', () => {
  if (currentPage >= 2 && currentPage < TOTAL_PAGES) {
    goToPage(currentPage + 1);
  }
});

/* ================================================
   启动
   ================================================ */

/* ================================================
   雨丝动画
   ================================================ */

const RAIN_COUNT = 24;
const rainLayer = document.getElementById('rain-layer');

function createRain() {
  for (let i = 0; i < RAIN_COUNT; i++) {
    const line = document.createElement('div');
    line.className = 'rain-line';

    const h = 40 + Math.random() * 60;               // 40-100px
    const left = Math.random() * 100;                 // 0-100%
    const duration = 1.2 + Math.random() * 1.6;       // 1.2-2.8s
    const delay = Math.random() * 3;                  // 0-3s stagger

    line.style.height = h + 'px';
    line.style.left = left + '%';
    line.style.top = -(Math.random() * 100) + '%';   // start scattered above
    line.style.animation = `rainFall ${duration}s ${delay}s linear infinite`;

    rainLayer.appendChild(line);
  }
}

// 页面加载后渐亮显示第 1 页，尝试播放 BGM
window.addEventListener('DOMContentLoaded', () => {
  createRain();
  goToPage(1);
  startBgm();
});
