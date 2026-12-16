# 图画展览会 · Pictures At An Exhibition

This repository stores:

1. **Museum Materials, Models & Music** (assembled into website deployments):
   - `images/museum/` — architectural surface textures (`lime`, `walnut`, `granite`, `brushed`, `pebbles`)
   - `images/textures/` — additional museum textures
   - `models/` — 3D models (`classic-knife-v6-right-hand.glb`, `rock-speaker.glb`)
   - `audio/museum.mp3` — exhibition background music
2. **One-Way Exhibition Photo Backup** (`Server → Eytle-Museum` only):
   - `images/gallery/` & `images/gallery-preview/` — synced strictly **one-way** from the live server (`/var/www/eytle.cn/`) after changes via `https://eytle.cn/admin`.
   - Website deployments (`scripts/assemble-site.py` + `scripts/production/post-receive`) only consume materials/models/music and **never** overwrite or delete photos on the server in reverse.

Website code remains in [eytlebb.github.io](https://github.com/EytleBB/eytlebb.github.io).

## 本地验证

```bash
git config core.hooksPath .githooks
node --test tests/*.test.js
```
