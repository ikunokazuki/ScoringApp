'use strict';

const layoutEl = document.querySelector('.layout');
const layoutChangeEl = document.querySelector('.layoutChange');
const containerEl = document.querySelector('.container');

// レイアウト切り替えボタンの作成
layoutEl.addEventListener('click', () => {
  layoutChangeEl.classList.toggle('active');
  containerEl.classList.toggle('expand');
});