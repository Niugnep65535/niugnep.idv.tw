---
title: 手機刷入自定義 ROM
date: 2026-12-13
---
> [!CAUTION]
> 刷機是高危操作，務必備份。

## 事前準備
你需要：
* 一台電腦（建議 Windows / Linux）
* Android SDK（adb / fastboot）
  * Arch：`sudo pacman -S android-tools`
  * Debian / Ubuntu：`sudo apt install google-android-platform-tools-installer`（Debian 放在 `non-free` 倉庫裡）  
  * Fedora：`sudo dnf install android-tools`
  * Gentoo：`emerge -av dev-util/android-tools`
  * 任何 Linux：點這個下載：[官方 `platform-tools-latest-linux.zip`](https://dl.google.com/android/repository/platform-tools-latest-linux.zip?hl=zh-tw)  
    如果你不是用 GNU/Linux，可能得下載 GNU Coreutils 相容層
  * Windows / macOS：我就不給，嘻嘻
* 一台備份過的手機，這裡以 Pixel 7 Pro 舉例
* 對應手機的 ROM 與 `vendor_boot.img`（舊 Pixel 是 `boot.img`），我這裡以 LineageOS 為例

我當然知道有 APatch、KernelSU，但 Magisk 仍是我認識的辦法中最簡單的一個。

## 解鎖 Bootloader
進到設定 -> 關於 -> 點七下版本號碼並解鎖手機。

回到設定主選單 -> 系統 -> 開發者選項 -> 開啟 OEM 解鎖。

關閉手機，按住電源鍵 + 音量減少鍵。

將手機連接到電腦，輸入 `fastboot flashing unlock` 解鎖手機。

按下音量鍵選擇「Unlock the bootloader」，然後按電源鍵確認。

> [!CAUTION]
> 這一步會清空手機資料，務必備份！

## 刷入 Recovery 與系統
刷入 recovery 並重新啟動進 recovery：
```sh
fastboot flash vendor_boot vendor_boot.img
fastboot reboot recovery
```

進入 recovery，使用音量鍵跟電源鍵選取 `Apply update` -> `Apply from ADB`，並在電腦輸入：
```sh
adb sideload lineage-24.0-*.zip
```
完事之後選擇 Reboot system now，然後就可以設定手機了。
