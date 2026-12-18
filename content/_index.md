# Niugnep 的小窩
*「人生路上難免迷茫，盡力做好自己就好。」*

---

> [!CAUTION] 快點去唸書！
> 距離 116 會考還有 <span id="fucking-cap-countdown"></span>。<br>
> （116 年 5 月 15 日 ~ 16 日）

<!--
> [!TIP] 我貌似不用考會考？
> 基北區技優甄審將在 116 年 5 月 [placeholder] 日開放報名。<br>
> （距離 116 會考還有 <span id="fucking-cap-countdown"></span>。）
-->

<script>
  const targetTime = new Date('2027-05-15T00:00:00+08:00').getTime();
  const el = document.querySelector('#fucking-cap-countdown');
  const pad = (n) => String(n).padStart(2, '0');

  function updateCountdown() {
    const diff = targetTime - Date.now();

    if (diff <= 0) {
      el.textContent = '0天 00:00:00';
      clearInterval(timer);
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    el.textContent = `${days} 天 ${pad(hours)} 時 ${pad(minutes)} 分 ${pad(seconds)} 秒`;
  }

  updateCountdown(); // 頁面載入先執行一次，避免前 1 秒空白
  const timer = setInterval(updateCountdown, 1000);
</script>

這是我小窩的第 10 個版本。如果你不知道看啥，可以看看這些地方：  
[關於](/about) / [部落捲](/blogroll) / [現狀](/now)

也歡迎訂閱我的 RSS（[所有內容](/index.xml) / [僅部落格文章](/blog/index.xml) / [僅存檔點](/checkpoint/index.xml)），或是寄一封 [Email](mailto:penguin@niugnep.idv.tw)給我。（`penguin@niugnep.idv.tw`）

> [!TIP] 私心推薦（自願型廣告）
> 如果你想開始寫部落格，而且沒有圖片需求，我推薦從 [BearBlog](https://bearblog.dev/) 開始；  
> 如果你希望有很多自定義的功能，或者你不害怕終端機，可以試試 [Hugo](https://gohugo.io)，並且在[這裡](https://themes.gohugo.io/)挑主題
