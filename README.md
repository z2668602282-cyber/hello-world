# 《第三席》手机插件

东京均衡特区授日世界观 SillyTavern 角色卡的手机插件：悬浮手机面板 + 私信生成器。

## 目录

- `dist/sd/phone_panel.js` — 悬浮手机面板（UI / 副 API / 日历 / 遥控玩具 / 语音通话 / 三人群聊）
- `dist/sd/dm_generator.js` — 私信生成器（副 API / 私信生成 / 日期推进 / 周六授日逻辑）

## 版权

改造自《Sugar Daddy Simulator：一掷千金》手机插件（© 2026 fannnnnnn，含 UWU 老师、好大鱼老师授权贡献）。

公开发布时请遵守原作者复用条款：
1. 署名 `fannnnnnn`（用到 UWU 老师部分同署 `UWU`）；
2. 附原帖地址：https://discord.com/channels/1380075940285124724/1533079819942891530

## 加载方式

jsDelivr CDN（三域备胎）：

```
https://cdn.jsdelivr.net/gh/z2668602282-cyber/hello-world@main/dist/sd/phone_panel.js
https://cdn.jsdelivr.net/gh/z2668602282-cyber/hello-world@main/dist/sd/dm_generator.js
```

卡内放加载器（`loaders/` 目录），运行时从 jsDelivr 拉取脚本本体，实现远程加载 + 热更新。
