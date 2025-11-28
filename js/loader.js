'use strict';

const selector = document.getElementById('textSelector');
const displayArea = document.getElementById('displayArea');
let correct = "";

// JSONからファイル一覧を取得してプルダウンを作成
fetch('texts/list.json')
  .then(res => res.json())
  .then(files => {
    files.forEach(file => {
      const option = document.createElement('option');
      option.value = file;
      option.textContent = file.replace('.txt', ''); // 拡張子なし表示
      selector.appendChild(option);
      const correct = file;
    });
  })
  .catch(err => {
    console.error('一覧の読み込みに失敗:', err);
  });

// ファイルを選択したときに内容を表示
selector.addEventListener('change', async () => {
  const fileName = selector.value;

  if (!fileName) {
    displayArea.textContent = 'ここに選択した文章が表示されます。';
    correct = "";
    return;
  }

  try {
    const response = await fetch(`texts/${fileName}`);
    if (!response.ok) throw new Error('読み込み失敗');
    const text = await response.text();
    displayArea.textContent = text;
    correct = text;
  } catch (error) {
    displayArea.textContent = `ファイルを読み込めませんでした (${error.message})`;
  }
});
