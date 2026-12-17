---
title: "Node.js 基礎語法"
date: 2026-12-17
---
## 模組
安裝模組：
```sh
npm install something
```
### require
使用模組：
```js
const something = require('something');
```
製作模組時需要加上代表這個模組叫什麼：
```js
module.exports = { something };
```
### import
如果要用 `import`，要在 `package.json` 加入 `"type": "module"`，並把 `.js` 改成 `.mjs`。

然後就可以用 import 匯入模組了。
```js
import { readFile } from 'node:fs/promises';
import { readFile, writeFile, appendFile } from 'node:fs/promises';
```
改成 `module` 之後必須把 require 都換成 import。

記得不要裝太多套件，也記得查清楚依賴樹，以免遭逢不幸：

![來源：r/ProgrammerHumor](thor.png)

## readline
readline 得透過 `const readline = require('node:readline');` 加入。
```js
// 要先設定這個
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("What's your name? ", (name) => {
  console.log(`Hello, ${name}!`);
  rl.close();
});
```
如果需要設為變數，需要用到 `readline/promises`，一樣用 import：
```js
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const name = await rl.question("What's your name? ");
console.log(`Hello, ${name}!`);
rl.close();
```
必須寫在 `async` 裡面

## promises
```js
import { readFile, writeFile, appendFile } from 'node:fs/promises';
readFile(path, options)
writeFile(file, data, options)
appendFile(path, data, options)
```
