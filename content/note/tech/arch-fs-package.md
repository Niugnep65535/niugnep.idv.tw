---
title: Arch Linux 所有檔案系統對應套件
date: 2026-12-13
---
| 檔案系統 | 套件 | 備註 |
| :-- | :-- | :-- |
| Ext2 / Ext3 / Ext4 | `e2fsprogs` | 一般被預裝在系統中 |
| BtrFS | `btrfs-progs` |  |
| xfs | `xfsprogs` |  |
| Fat12 / Fat16 / Fat32 | `dosfstools` |  |
| exFat | `exfatprogs` |  |
| NTFS | `ntfs-3g` |  |
| F2FS | `f2fs-tools` |  |
| ZFS | `zfs-utils` | 因為授權問題，必須用 AUR 安裝 |
| BCacheFS | `bcachefs-tools` |  |
| ISO9660 | `cdrtools` |  |
| UDF | `udftools` | 通用光碟格式（**U**niversal **D**isk **F**ormat） |
| SquashFS | `squashfs-tools` | 就是 Snap 那玩意 |
| FUSE | `fuse2`、`fuse3` | 使用者空間檔案系統（**F**ilesystem in **Use**rspace） |
| SSHFS | `sshfs` | 讓你可以掛載 SSH 主機的硬碟 |
| SMB / CIFS | `cifs-utils` |  |
| NFS | `nfs-utils` | Unix 網路共享檔案系統，相當於巨硬網路芳鄰 |
| 各種雲端硬碟 | `rclone` | |

## 全部安裝
```sh
sudo pacman -S e2fsprogs btrfs-progs xfsprogs dosfstools exfatprogs \
ntfs-3g f2fs-tools bcachefs-tools cdrtools udftools squashfs-tools \
fuse2 fuse3 sshfs cifs-utils nfs-utils rclone --needed
yay -S zfs-utils --needed
```
