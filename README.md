# 图画展览会 · Pictures At An Exhibition

This repository owns the 3D museum material textures, 3D models, and background music:

- `images/museum/` — architectural surface textures (`lime`, `walnut`, `granite`, `brushed`, `pebbles`)
- `images/textures/` — additional museum textures
- `models/` — 3D models (`classic-knife-v6-right-hand.glb`, `rock-speaker.glb`)
- `audio/museum.mp3` — exhibition background music

Exhibition photos (`images/gallery/` and `images/gallery-preview/`) are stored **only on the production server** and managed directly via `https://eytle.cn/admin`. They are never tracked in this repository or published to GitHub.

The website code and main static shell remain in [eytlebb.github.io](https://github.com/EytleBB/eytlebb.github.io).

## 本地验证

```bash
git config core.hooksPath .githooks
node --test tests/*.test.js
```

## 网站使用

主站的 `content-sources.json` 固定本仓库的提交版本。发布主站前，先更新本仓库提交并同步到服务器私有裸仓库 `/srv/eytle-site/content/Eytle-Museum.git`，再由 `scripts/assemble-site.py` 将 `/images/museum/`、`/images/textures/`、`/models/` 和 `/audio/museum.mp3` 组装到发布目录；服务器 `/var/www/eytle.cn/images/gallery/` 与 `/var/www/eytle.cn/images/gallery-preview/` 照片目录在发布时予以保留。
