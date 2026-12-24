---
title: 兩個 YouTube 腳本
date: 2026-12-24
description: 我只是懶得放 GreasyFork
tags: []  # 誰說一定要放標籤
---
因為我很不喜歡首頁送上的史，而且很反感 `si`，所以整出了這倆。

## 跳轉到訂閱內容
邏輯算簡單：只要到 `youtube.com` 的首頁，就跳到訂閱頁面。

![awa](/webp/yt.webp)

因為我不喜歡演算法嘛，又想讓首頁別那麼空，就弄了這個。

腳本如下：
```js
// ==UserScript==
// @name         YouTube 首頁導向訂閱內容
// @match        https://www.youtube.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    const TARGET_PATH = '/feed/subscriptions';

    function checkAndRedirect() {
        if (window.location.pathname === '/') {
            window.location.replace(TARGET_PATH);
        }
    }

    // 1. 網頁剛載入時檢查
    checkAndRedirect();

    // 2. 直接攔截左上角 YouTube Logo 的點擊事件
    document.addEventListener('click', function(e) {
        const logo = e.target.closest('a#logo');
        if (logo) {
            e.preventDefault();
            e.stopPropagation();
            if (window.location.pathname !== TARGET_PATH) {
                window.location.assign(TARGET_PATH);
            }
        }
    }, true);

    // 3. 監聽 YouTube 內部的路由切換事件（處理上一頁或側邊欄首頁按鈕）
    window.addEventListener('yt-navigate-start', function(e) {
        const targetUrl = e.detail && e.detail.url;
        if (targetUrl === '/' || targetUrl === 'https://www.youtube.com/') {
            window.location.replace(TARGET_PATH);
        }
    }, true);
})();
```

## 不要追蹤我
> 下次如果你要分享 YouTube 影片，或是收到別人分享的連結，記得把後面那串 `?si=xxxxxxxx` 拿掉吧！或者，你也可以考慮把 `?si=` 後的跟蹤碼改成 `?si=fxxk_google_dont_track_me🤪`，大聲告訴 Google 你不想要被追蹤。
>
> -- Wiwi.Blog[《si》](https://wiwi.blog/blog/youtube-si/)

這還不簡單，寫個腳本把分享連結後面整串 `si` 刪掉唄。

![](Screenshot_20261224_215420.png)

腳本如下：
```js
// ==UserScript==
// @name         YouTube 分享連結淨化器
// @namespace    https://niugnep.idv.tw/
// @version      1.0
// @description  自動移除 YouTube 分享連結中的 si 追蹤參數，並確保複製到剪貼簿的網址也是乾淨的
// @match        *://*.youtube.com/*
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  // 清除網址中的 si 參數，保留 t=秒數 等其他參數
  function stripSiParam(rawUrl) {
    if (!rawUrl || !rawUrl.includes("si=")) return rawUrl;
    try {
      const url = new URL(rawUrl);
      url.searchParams.delete("si");
      return url.toString();
    } catch {
      return rawUrl;
    }
  }

  // 更新分享框顯示的文字
  function cleanShareInput() {
    const shareInput = document.querySelector("yt-copy-link-renderer input#share-url");
    if (shareInput && shareInput.value.includes("si=")) {
      shareInput.value = stripSiParam(shareInput.value);
    }
  }

  // 1. 監聽網頁動態變化，分享視窗跳出或勾選時間軸時即時淨化顯示文字
  const observer = new MutationObserver(() => {
    cleanShareInput();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["value"]
  });

  // 2. 確保按下「複製」按鈕時，寫入剪貼簿的也是乾淨網址
  document.addEventListener("click", (event) => {
    const copyBtn = event.target.closest("yt-copy-link-renderer #copy-button button");
    if (!copyBtn) return;

    const shareInput = document.querySelector("yt-copy-link-renderer input#share-url");
    if (!shareInput) return;

    const cleanUrl = stripSiParam(shareInput.value);
    shareInput.value = cleanUrl;

    // 延遲 0ms 覆蓋掉 YouTube 元件原本寫入剪貼簿的含追蹤碼網址
    setTimeout(() => {
      navigator.clipboard?.writeText(cleanUrl).catch(() => {});
    }, 0);
  }, true);
})();
```

## 沒有就自己造
現在的 AI 超方便的，我弄這倆腳本的時候也還不會這麼多東西，沒想到幾分鐘就弄好了，耶！

順帶一題，Tampermonkey 會有置入性廣告強迫你捐錢，所以我都用 ViolentMonkey。
