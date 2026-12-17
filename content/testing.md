---
title: 測試區
date: 2026-11-12
description: 只是一個很普通的測試區
comments: false
darft: true
---
{{< spoiler "這還挺好用的" >}}


> [!NOTE]
> **補充資訊（藍色）：** 適合放背景知識、相關連結或讀者順帶了解的細節。

> [!TIP]
> **實用技巧（綠色）：** 適合放最佳實踐、效率捷徑或能讓操作更順利的建議。

> [!IMPORTANT]
> **重要提醒（紫色）：** 適合放達成目標前必須知道的關鍵資訊或前置條件。

> [!WARNING]
> **注意事項（黃／橘色）：** 適合放潛在風險、版本相容性問題或容易踩坑的地方。

> [!CAUTION]
> **危險警告（紅色）：** 適合放不可逆的操作後果（例如資料遺失、系統損毀）。

| 網站名稱 | 連結 |
| :-- | :-- |
| Niugnep 的小窩 | https://niugnep.idv.tw/ |
| 官大為的部落格 | https://wiwi.blog/ |

```mermaid
graph TD
    A[雖然但是] --> B[我其實不敢保證]
    B --> C1[我真的會用到]
    B --> C2[我一定用不到]
    C1 --> D1[但我感覺會用到]
    C2 --> D2[但這真的好好用]
    D1 --> E[那我還是做一下吧]
    D2 --> E[那我還是做一下吧]
```

```py
import bsky
import yt
import json

try:
    bsky_posts = bsky.process("https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=niugnep.idv.tw")
except Exception as e:
    print(f"An error raised while processing Bluesky posts. Ignoring. ({e})")
    bsky_posts = []


for i in bsky_posts:
    if i["type"] == 'reply':
        continue
    md = f"""---
title: \"[Bluesky] {i['text'][0:10].replace('\n', ' ')}...\"
date: {i['time']}
---
{i['text'].replace('\n', '  \n')}

"""
    for img in i["images"]:
        md += f'![{img}]({img})  \n'

    if i["quote_url"] != None:
        md += f'引用的文章：[{i["quote_url"]}]({i["quote_url"]})  \n'

    md += f'原文連結：[{i["url"]}]({i["url"]})'

    with open(f'content/bsky/{i["url"].split('/')[-1]}.md', 'w') as f:
        f.write(md)
    print(f'Generated Bluesky: {i["url"].split('/')[-1]}.')

try:
    yt_videos = yt.process_youtube_feed("https://www.youtube.com/feeds/videos.xml?channel_id=UCZwP5mh_u9pR-ae4buCHE8A")
except Exception as e:
    print(f"An error raised while processing YouTube videos. Ignoring. ({e})")
    yt_videos = []

for i in yt_videos:
    md = f"""---
title: \"[YouTube] {i['title']}\"
date: {i['updated']}
---
[{i["url"]}]({i["url"]})

![{i['thumbnail']}]({i['thumbnail']})

### 簡介
{i['description'].replace('\n', '  \n')}

"""
    with open(f'content/yt/{i["url"].split('/')[-1].split('=')[-1]}.md', 'w') as f:
        f.write(md)
    print(f'Generated YouTube: {i["url"].split('/')[-1].split('=')[-1]}.')
```

~~delete~~
**bold**
*ilatic*