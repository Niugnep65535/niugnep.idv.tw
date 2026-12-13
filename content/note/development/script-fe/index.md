---
title: 使用 JavaScript 開發前端
date: 2026-12-13
---
開始之前可以用瀏覽器開啟後端網址，確認資料結構：

![瀏覽器返回](image.png)

完事之後用 `fetch` 執行 GET 跟 POST：

```js
const response = await fetch(`${WORKER_URL}`);  // 取得回覆
const response_json = response.json()  // 把回覆轉為 JSON
response_json.forEach((item) => { console.log(item); })
```

```js
const res = await fetch(WORKER_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
    "text": "可以直接塞 JSON 資料結構了"
  }),
});
```

最好把後端網址設為一個常數，以免以後改網址之後一個頭兩個大。

（我懶得寫 DOM 操作awa）