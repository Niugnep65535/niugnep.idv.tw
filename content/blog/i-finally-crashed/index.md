---
title: 我終於滾掛了
image: Screenshot_20261207_213251.png
description: 這話聽起來像是精神狀態不正常的人說的，但我是真的第一次把核心滾炸了。
date: 2026-12-07
tags: ["Linux"]
---
這話聽起來像是精神狀態不正常的人說的，但我是真的第一次把核心滾炸了。[^1]

最搞笑的是，我居然沒有 Live CD 可以救場！？

> [!NOTE] 什麼是 Live CD？
> Live CD 是一種放在記憶體的環境，一般用於安裝系統或修復系統。

於是我們就得到了這個：

![](Screenshot_20261207_213251.png)

難怪[心是靈都用 Debian](https://blog.xinsl.xin/posts/i-use-debian-btw/)，看以後要不要跳吧。

放心，這次我絕對[記得](https://niugnep.idv.tw/blog/back-to-arch-but-i-am-not-happy/)備份 GPG。

## 給想看的人
我的 `/boot/vmlinuz*` 在更新後原地失蹤，GRUB 無法啟動核心。

具體解決辦法：
1. 透過 Live CD 掛載並 `chroot` 進入原系統環境。
2. 透過 `pacman` 手動重新安裝 `linux` 核心與 `linux-headers`。
3. 手動更新 GRUB 設定檔。

```sh
# 具體掛載情況依你自己而定，我為了方便寫這樣
mount /dev/nvme0n1p2 /mnt
mount /dev/nvme0n1p1 /mnt/boot/efi
arch-chroot /mnt
pacman -S linux linux-headers
grub-mkconfig -o /boot/grub/grub.cfg
exit
reboot
```

[^1]: 我使用的 Arch Linux 是「滾動發行版」，沒有固定大版本，新功能上來就推，但也因此不穩定。
