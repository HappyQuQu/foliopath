# Changelog

## [1.11.2](https://github.com/HappyQuQu/foliopath/compare/v1.11.1...v1.11.2) (2026-12-23)


### 🐛 修复

* 删除任务提交成功后自动关闭确认框 ([25d70f7](https://github.com/HappyQuQu/foliopath/commit/25d70f78b17486178422983a7b9cea860c4c652d))

## [1.11.1](https://github.com/HappyQuQu/foliopath/compare/v1.11.0...v1.11.1) (2026-12-22)


### 🐛 修复

* 加速扫描收尾并保持浏览列表滚动位置 ([0cc24d1](https://github.com/HappyQuQu/foliopath/commit/0cc24d1e633d49635408c3b9f0eca59064890f31))

## [1.11.0](https://github.com/HappyQuQu/foliopath/compare/v1.10.1...v1.11.0) (2026-12-22)


### ✨ 新功能

* 重设目录侧栏，支持名称和修改时间排序及可选层级线 ([584eee0](https://github.com/HappyQuQu/foliopath/commit/584eee0dc852a6e91781b426e58a6aa162be41f1))

## [1.10.1](https://github.com/HappyQuQu/foliopath/compare/v1.10.0...v1.10.1) (2026-11-11)


### 🐛 修复

* 侧栏预览时继续自动加载媒体 ([#78](https://github.com/HappyQuQu/foliopath/issues/78)) ([e60a4e9](https://github.com/HappyQuQu/foliopath/commit/e60a4e9b68642bdb0bf54e88365d5118ff4ce128))

## [1.10.0](https://github.com/HappyQuQu/foliopath/compare/v1.9.1...v1.10.0) (2026-10-30)


### ✨ 新功能

* 支持原文件永久删除与文件管理 ([c644871](https://github.com/HappyQuQu/foliopath/commit/c6448713e8a8aa238bfbb66b9e089192c9daf051))


### ⚠️ 注意事项

* 永久删除无法恢复，目录包含隐藏和非媒体文件；升级前完整备份应用数据，回退旧版须恢复配对备份。自动发现反复完整扫描的已知问题仍未修复。 ([c644871](https://github.com/HappyQuQu/foliopath/commit/c6448713e8a8aa238bfbb66b9e089192c9daf051))

## [1.9.1](https://github.com/HappyQuQu/foliopath/compare/v1.9.0...v1.9.1) (2026-10-29)


### 🐛 修复

* 优化无缝沉浸浏览并完善关于页 ([#74](https://github.com/HappyQuQu/foliopath/issues/74)) ([44d3334](https://github.com/HappyQuQu/foliopath/commit/44d33342be0e422b0483c00c2c0cb0d2a56cd591))


### ⚠️ 注意事项

* 自动发现增量失败后的重复完整扫描循环仍未修复；出现时可暂时关闭自动发现，改用手动或定时完整扫描。 ([44d3334](https://github.com/HappyQuQu/foliopath/commit/44d33342be0e422b0483c00c2c0cb0d2a56cd591))

## [1.9.0](https://github.com/HappyQuQu/foliopath/compare/v1.8.0...v1.9.0) (2026-10-29)


### ✨ 新功能

* 支持7z图集、文件夹封面和滚动加载 ([#72](https://github.com/HappyQuQu/foliopath/issues/72)) ([d3025ac](https://github.com/HappyQuQu/foliopath/commit/d3025ac1efbe1d29b7fb856d81846a7af3b1b04e))


### ⚠️ 注意事项

* 自动发现增量失败后的重复全扫循环仍未修复，README与发行记录说明临时关闭自动发现、使用手动或定时扫描。 ([d3025ac](https://github.com/HappyQuQu/foliopath/commit/d3025ac1efbe1d29b7fb856d81846a7af3b1b04e))

## [1.8.0](https://github.com/HappyQuQu/foliopath/compare/v1.7.0...v1.8.0) (2026-10-29)


### ✨ 新功能

* 支持只读 ZIP 图片图集浏览 ([#70](https://github.com/HappyQuQu/foliopath/issues/70)) ([06cc1ff](https://github.com/HappyQuQu/foliopath/commit/06cc1ff5a54626a1451d23d81ae2cdc47641c0e8))

## [1.7.0](https://github.com/HappyQuQu/foliopath/compare/v1.6.4...v1.7.0) (2026-10-28)


### ✨ 新功能

* 优化媒体预览布局并显示拍摄信息 ([#68](https://github.com/HappyQuQu/foliopath/issues/68)) ([e359df8](https://github.com/HappyQuQu/foliopath/commit/e359df81ca07abbee5934cdd6d83877a9fb9d500))

## [1.6.4](https://github.com/HappyQuQu/foliopath/compare/v1.6.3...v1.6.4) (2026-10-28)


### 🐛 修复

* 支持折叠快速访问并保留滚动时的浏览操作 ([01ca9e7](https://github.com/HappyQuQu/foliopath/commit/01ca9e71b21f6962caf4ee9a1739f9656c039dc9))

## [1.6.3](https://github.com/HappyQuQu/foliopath/compare/v1.6.2...v1.6.3) (2026-10-27)


### 🐛 修复

* 优化子目录排布并保留首屏媒体空间 ([317315d](https://github.com/HappyQuQu/foliopath/commit/317315d1d6a85978b8f496886f0069868b1d324f))

## [1.6.2](https://github.com/HappyQuQu/foliopath/compare/v1.6.1...v1.6.2) (2026-10-27)


### 🐛 修复

* **ai:** expose model preparation progress and failure reasons ([0ca2cdd](https://github.com/HappyQuQu/foliopath/commit/0ca2cdd0ef46ca8001739a651ac2eb3e0254f892))

## [1.6.1](https://github.com/HappyQuQu/foliopath/compare/v1.6.0...v1.6.1) (2026-10-27)


### 🐛 修复

* clean native AI verification caches through Docker ([bd4ace6](https://github.com/HappyQuQu/foliopath/commit/bd4ace688908a354955e97f41ed092ba59096870))

## [1.6.0](https://github.com/HappyQuQu/foliopath/compare/v1.5.0...v1.6.0) (2026-10-27)


### ✨ 新功能

* simplify AI deployment with managed model preparation ([0690b55](https://github.com/HappyQuQu/foliopath/commit/0690b55c89e0f44abbe4982ccc6f14beb01c4803))

## [1.5.0](https://github.com/HappyQuQu/foliopath/compare/v1.4.1...v1.5.0) (2026-10-26)


### ✨ 新功能

* complete automatic tagging and bounded AI job recovery ([2d4b437](https://github.com/HappyQuQu/foliopath/commit/2d4b437cff7074be3828691e8a60c0a6a6a086fd))
* 发布智能搜索、图片标签和文字识别 ([5490155](https://github.com/HappyQuQu/foliopath/commit/549015523cff71a182af37732d157ff3179ed0f1))
* 发布智能搜索、图片标签和文字识别 ([5490155](https://github.com/HappyQuQu/foliopath/commit/549015523cff71a182af37732d157ff3179ed0f1))

## [1.4.1](https://github.com/HappyQuQu/foliopath/compare/v1.4.0...v1.4.1) (2026-10-23)


### 🐛 修复

* hide source text and add remembered gallery size slider ([dfb18ed](https://github.com/HappyQuQu/foliopath/commit/dfb18edfe4eb923a6ef71cc6be6021ba06a28a31))

## [1.4.0](https://github.com/HappyQuQu/foliopath/compare/v1.3.1...v1.4.0) (2026-10-23)


### ✨ 新功能

* 新增无缝瀑布流，隐藏文件名并消除图片间距 ([343b823](https://github.com/HappyQuQu/foliopath/commit/343b823b485c8ff31085b49d0aaf1fe3d101c43e))


### 🐛 修复

* 更新前端依赖并恢复容器烟测构建 ([412f934](https://github.com/HappyQuQu/foliopath/commit/412f9347872e3a5a2bc9eace0e8d397df815a16b))

## [1.3.1](https://github.com/HappyQuQu/foliopath/compare/v1.3.0...v1.3.1) (2026-08-18)


### 🐛 修复

* version derived media cache URLs ([bfded12](https://github.com/HappyQuQu/foliopath/commit/bfded12b30d47f55c4a0694cf108fb8026fac24d))

## [1.3.0](https://github.com/HappyQuQu/foliopath/compare/v1.2.1...v1.3.0) (2026-08-13)


### ✨ 新功能

* add curation and resilient media processing ([f520c37](https://github.com/HappyQuQu/foliopath/commit/f520c37ba1c38d9044df1d1e0e2c0b56bcfc237a))

## [1.2.1](https://github.com/HappyQuQu/foliopath/compare/v1.2.0...v1.2.1) (2026-08-06)


### 🐛 修复

* improve large video processing reliability ([8a23d3d](https://github.com/HappyQuQu/foliopath/commit/8a23d3d7d0875e6fda9bfdf3615c4702e04682e6))

## [1.2.0](https://github.com/HappyQuQu/foliopath/compare/v1.1.1...v1.2.0) (2026-08-04)


### ✨ 新功能

* 完善媒体预览与资源配置 ([263dfc9](https://github.com/HappyQuQu/foliopath/commit/263dfc9d25866045242a9a2225339e1a38135f26))

## [1.1.1](https://github.com/HappyQuQu/foliopath/compare/v1.1.0...v1.1.1) (2026-08-04)


### 🐛 修复

* 修正更新记录内容布局 ([718e4b4](https://github.com/HappyQuQu/foliopath/commit/718e4b4acfe179d1fd8a88d8e4559401918a094e))

## [1.1.0](https://github.com/HappyQuQu/foliopath/compare/v1.0.1...v1.1.0) (2026-08-04)


### ✨ 新功能

* 更新记录直接展示实际内容 ([d41ac45](https://github.com/HappyQuQu/foliopath/commit/d41ac45792612279380603d26404d07f02cfc984))

## [1.0.1](https://github.com/HappyQuQu/foliopath/compare/v1.0.0...v1.0.1) (2026-08-03)


### 🐛 修复

* Docker 镜像标签与应用版本保持一致 ([46ce9b6](https://github.com/HappyQuQu/foliopath/commit/46ce9b61fed2ec8dab9b45c98428acbd71ad5c42))

## 1.0.0 (2026-08-03)


### ✨ 新功能

* 媒体库内容变化后自动刷新 ([6b29e3b](https://github.com/HappyQuQu/foliopath/commit/6b29e3b0365acf1de740e8dd98b1b261787ad46b))


### 🚀 改进

* 将设置入口更名为管理中心 ([6b29e3b](https://github.com/HappyQuQu/foliopath/commit/6b29e3b0365acf1de740e8dd98b1b261787ad46b))
* 文件夹优先显示并按名称自然排序 ([6b29e3b](https://github.com/HappyQuQu/foliopath/commit/6b29e3b0365acf1de740e8dd98b1b261787ad46b))


### 🐛 修复

* 删除媒体后及时清理失效缩略图缓存 ([6b29e3b](https://github.com/HappyQuQu/foliopath/commit/6b29e3b0365acf1de740e8dd98b1b261787ad46b))

## 更新日志

FolioPath 的用户可见变化记录在这里。该文件由 Release Please 根据合入 `main` 的规范提交
自动维护；技术性构建、测试和文档提交不会出现在面向用户的更新日志中。
