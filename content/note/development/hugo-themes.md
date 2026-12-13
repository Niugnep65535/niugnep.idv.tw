---
title: Hugo 的主題開發語法
date: 2026-12-13
---
> [!CAUTION] 請保護你的肝
> 除非你跟我一樣~~想不開~~對目前所有主題都有意見，否則我***強烈不建議***大家從頭自製主題。


Hugo 預設會把檔案切成多個 partials，方便維護。partials 會被放在 `主題目錄/layouts/_partial`。

引用 partial：

```html
{{ partial "檔名.html" . }}
```
```html
<!DOCTYPE html>
<html lang="{{ site.Language.Locale }}" dir="{{ or site.Language.Direction `ltr` }}">
<head>
  {{ partial "head.html" . }}
</head>
<body>
  <header>
    {{ partial "header.html" . }}
  </header>
  <main>
    {{ block "main" . }}{{ end }}
  </main>
  <footer>
    {{ partial "footer.html" . }}
  </footer>
</body>
</html>
```

Hugo 的全域設定（`hugo.yaml`、`config.toml` 等處的設定）可以用 `site.` 開頭觸發，自訂欄位只能放在 `params` 下。比如：

```html
<h1>{{ site.Title }}</h1>
<html lang="{{ site.Language.Locale }}" dir="{{ or site.Language.Direction `ltr` }}">
<p>{{ site.Params.introdution }}</p>
```

對於多條項目，可以用 `range`。但凡有迴圈、if 區塊等等的，都得用 `{{ end }}` 關閉。

清單選取項目使用 `{{ . }}` ：
```html
{{ range site.Params.hobbies }}
    <li>{{ . }}</li>
{{ end }}
```

如果有多個 key-value，也是 `.` 開頭：
```html
{{ range site.Params.popularPosts }}
    <li><a href="{{ .url }}">{{ .name }}</a></li>
{{ end }}
```
由於 Hugo 會把 keys 轉成全小寫，哪怕配置檔案寫 `URL`，在這也得是 `{{ .url }}`。

if：
```html
{{ if .Params.featured }}
  <span class="badge">完工了</span>
{{ else if .Params.draft }}
  <span class="badge">草稿</span>
{{ else }}
  <span class="badge">不知道</span>
{{ end }}
```