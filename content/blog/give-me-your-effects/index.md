---
title: 這些特效我全都要
date: 2026-12-17
description: "這麼多特效加滿，這在 Facebook 想都不敢想"
image: 404.png
tags: ["網站", "部落格"]
---
（to RSS 使用者：我提到的 CSS 都是全域變數，閱讀器大概載入不了。想看這些特效可以來網頁。）

被[《分隔小點點》](https://wiwi.blog/blog/dinkus)燒到，所以我又改了自己的部落格。但是只改分隔線不好玩，就改出一堆。

## Stack & 顏色
這倆其實早就有規劃了。[自製主題](/blog/give-me-a-theme/)人盡皆知的肝，所以我放棄了自製，而是投向台灣 Hugo 部落格{{< ruby text="最多人" tip="可能是" >}}使用的主題：[Stack](https://github.com/CaiJimmy/hugo-theme-stack) 的懷抱。

感謝 [Jimmy](https://cai.im/) 發布這種如神一般的主題！

但是問題是這主題很容易撞車。光是我知道的就撞了 [JN](https://blog.giveanornot.com/)、[AngeCI](https://angeci.github.io/blog/zh/)、[ttheng 侃侃而談](https://blogg.ttheng.com/)甚至是[好和弦](https://nicechord.com/)...

所以我改成藍色的，心想色系總不能撞吧？{{< spoiler "[然後就撞了](https://ericchung24.github.io/blog/)" >}}

## 遮罩
這個上面已經用過了。

又取自[小透明龍女](https://blog.nudoragon.com/)，她有一個滑鼠放上去可以顯示內容的遮罩。

（此外[萌娘百科](https://moegirl.uk/Mainpage)也有；主站太流氓了放鏡像）

所以我就以 Hugo Shortcode 的方式做進去了。如果沒設定 title（滑鼠放上去那個提示文字）預設會顯示「你知道的太多了」（這個也來自萌娘百科）。

## 分隔線
就我知道的而言還沒撞過。

被開頭那篇燒到的。先給大家看看預設的分隔線：

<div style="display: block;
  unicode-bidi: isolate;
  margin-block-start: 0.5em;
  margin-block-end: 0.5em;
  margin-inline-start: auto;
  margin-inline-end: auto;
  overflow: hidden;
  border-style: inset;
  border-width: 1px;"></div>

以及 Stack 用的分隔線：

<div style="display: block;
  height: 2px;
  width: 100px;
  margin: 40px auto;
  background-color: #999"></div>

Wiwi 示範用的是`✻ ✻ ✻`、{{< ruby text="`♠︎ ♦︎ ♣︎ ♥︎`" tip="西索專用款" >}}、`☼ ☁︎ ☂︎ ❄︎`。

而我呢？我選擇了<code style='font-family: "Noto Sans TC";'>♡ ♥ ♡ ♥ ♡</code>。

---

很可愛吧？

與 Wiwi 不同的是，我直接覆蓋了全域的 `hr`。也就是說，以前文章的分隔線也會套用這樣式。

## 下雪了
來自[穎的部落格](https://yeh0315blog.com/)，她弄了聖誕節特典主題。

![順帶一題，這裡沒有晝夜交替](image.png)

所以我也寫了一個下雪特效。如果你不喜歡，在夜晚模式上方有個「節慶特效」開關，可以關掉它。

設定是 `data-festival`，為 false 就不會顯示節慶特效，預設是 true。{{< spoiler "Dart Sass 我愛你" >}}

## 部落格超級幸福的！
上面這些全是 CSS 啊，這麼多特效加滿，這在 Facebook 想都不敢想！

我在個人部落格隨便就能做！

（你看到這裡還沒有的話，趕緊[想](https://bearblog.dev/)[辦](https://ivonblog.com/posts/build-a-website-with-hugo/)[法](https://blog.giveanornot.com/publii/)弄一個啊！）