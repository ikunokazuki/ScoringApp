'use strict';



    // Levenshtein距離を求めつつ「どの操作をしたか」も記録
function calcEditPath(a, b) {
  const lenA = a.length;
  const lenB = b.length;
  const dp = Array.from(Array(lenA + 1), () => Array(lenB + 1).fill(0));
  const path = Array.from(Array(lenA + 1), () => Array(lenB + 1).fill(""));

  for (let i = 0; i <= lenA; i++) dp[i][0] = i, path[i][0] = "del";
  for (let j = 0; j <= lenB; j++) dp[0][j] = j, path[0][j] = "ins";

  for (let i = 1; i <= lenA; i++) {
    for (let j = 1; j <= lenB; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
        path[i][j] = "match";
      } else {
        const del = dp[i - 1][j] + 1;
        const ins = dp[i][j - 1] + 1;
        const rep = dp[i - 1][j - 1] + 1;
        const min = Math.min(del, ins, rep);
        dp[i][j] = min;
        path[i][j] = min === rep ? "rep" : min === del ? "del" : "ins";
      }
    }
  }

  // 編集経路を逆からたどる
  let i = lenA, j = lenB;
  const steps = [];
  while (i > 0 || j > 0) {
    const op = path[i][j];
    if (op === "match" || op === "rep") {
      steps.push({ a: a[i - 1] || "", b: b[j - 1] || "", op });
      i--; j--;
    } else if (op === "del") {
      steps.push({ a: a[i - 1] || "", b: "", op });
      i--;
    } else {
      steps.push({ a: "", b: b[j - 1] || "", op });
      j--;
    }
  }
  return steps.reverse();
}

document.getElementById("checkBtn").addEventListener("click", () => {
  const input = document.getElementById("userInput").value.trim();
  const steps = calcEditPath(correct, input);

  let matchCount = 0;
  let html = "";

  for (const s of steps) {
    if (s.op === "match") {
      html += `<span class="correct">${s.b}</span>`;
      matchCount++;
    } else if (s.op === "rep") {
      html += `<span class="wrong">${s.b}</span>`;
    } else if (s.op === "ins") {
      html += `<span class="wrong">${s.b}</span>`;
    } else if (s.op === "del") {
      html += `<span class="missing">_</span>`;
    }
  }

  document.getElementById("result").innerHTML = `
    ✅ 正解文字数：${matchCount}
  `;
  document.getElementById("compare").innerHTML = html;
});