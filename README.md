# 图画展览会 · Pictures At An Exhibition

This repository owns the exhibition originals, generated previews and background music.
The 3D museum and website code remain in [eytlebb.github.io](https://github.com/EytleBB/eytlebb.github.io).

## 添加图片

需要 Node.js、Python 3 和 Pillow。

1. 把原图放进 `images/gallery/`。
2. 执行 `node scripts/gallery-renamer.js --once` 整理名称和索引；省略 `--once` 可监听新文件。
3. 执行 `python3 scripts/gallery-previews.py` 生成轻量 WebP 预览。
4. 执行 `node --test tests/*.test.js`，检查后提交原图、预览和两个索引。

克隆后执行 `git config core.hooksPath .githooks` 可在提交前自动整理索引、预览并验证。
不要手工修改 `index.json`。图片名保持 `0xNNNN.ext`，避免改变留言与投票所对应的作品。
JPG、JPEG、PNG、GIF、WebP 会出现在展览索引中；TIFF 等原始格式保留，但不直接展示。
删除作品时一并删除它的预览文件，再运行上述命令。

## 音乐

展馆循环背景音乐位于 `audio/museum.mp3`，播放代码仍在主站。

## 网站使用

主站的 `content-sources.json` 固定本仓库的提交版本。发布会话先发布本仓库，
再更新主站内容版本并组装网站，保留 `/images/gallery/`、`/images/gallery-preview/`
和 `/audio/museum.mp3` 这些现有路径。浏览器不需要访问 GitHub。
主站不保存这些素材的副本；旧 Git 历史未被改写。
