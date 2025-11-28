'use strict';

let initialTime = 600;      // 初期値（60秒 = 1分）
let remainingTime = initialTime;
let timerId = null;

const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

function updateDisplay() {
  const minutes = String(Math.floor(remainingTime / 60)).padStart(2, '0');
  const seconds = String(remainingTime % 60).padStart(2, '0');
  timerEl.textContent = `残り時間: ${minutes}:${seconds}`;
}

// スタート
startBtn.addEventListener('click', () => {
  if (timerId !== null) return; // 二重スタート防止

  timerId = setInterval(() => {
    remainingTime--;
    updateDisplay();

    if (remainingTime <= 0) {
      clearInterval(timerId);
      timerId = null;
    }
  }, 1000);
});

// ストップ（一時停止）
stopBtn.addEventListener('click', () => {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
});

// リセット
resetBtn.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
  remainingTime = initialTime;
  updateDisplay();
});

// 初期表示
updateDisplay();


// 文字数表示の更新
const lengthEl = document.getElementById('length');
const userInputEl = document.getElementById('userInput');

userInputEl.addEventListener('input', () => {
  const length = userInputEl.value.length;
  lengthEl.textContent = `文字数: ${length}文字`;
});