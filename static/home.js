const syntaxes = [
    "人生路上難免迷茫，盡力做好自己就好。",
    "只願自己一直活在虛擬世界。",
    "sudo pacman -Syu",
    "不，陸游他不是愛國詩人，是愛貓詩人。",
    "明明你可以自己寫一個啊！",
    "git pull --ff-only",
    "我跟 Linux 不出門。",
    "你們願意組一輩子的樂隊嗎？"  // 龍女、羊毛、穎、Leohearts
];
function removeOneAndPickRandom(arr, target) {
  const index = arr.indexOf(target);

  // 如果找得到目標字串，就移除該位置產生新陣列；找不到則直接複製原陣列
  const newArr = index !== -1 
    ? arr.toSpliced(index, 1) 
    : [...arr];

  // 防呆：避免新陣列是空的
  if (newArr.length === 0) return null;

  // 從新陣列隨機選一個索引
  const randomIndex = Math.floor(Math.random() * newArr.length);
  return newArr[randomIndex];
}
setInterval(() => {
    const greetingText = document.getElementById("home-greeting");
    const currentText = greetingText.textContent;
    const newText = removeOneAndPickRandom(syntaxes, currentText);
    if (newText) {
        greetingText.style.animationPlayState = "running"; // 重新啟動動畫
        setTimeout(() => { greetingText.textContent = newText; }, 500); // 動畫持續時間，根據你的 CSS 設定調整
        setTimeout(() => {
            greetingText.style.animationPlayState = "paused"; // 暫停動畫
        }, 1000); // 動畫持續時間，根據你的 CSS 設定調整
    }
}, 5000);