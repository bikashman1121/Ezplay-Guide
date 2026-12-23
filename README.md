# EZPlay setup guide (guide.ezplayofficial.com)

Cloudflare Workers that serve the PlayStation setup guide.

- `guide-worker.js` - live worker `ezplay-guide-live2`. PS4 pages, thumbnails, video routes. Bindings: KV `VIDS`, service `BASE` -> proxy worker.
- `proxy-worker.js` - worker `ezplay-guide-live-v1`. Adds the PS5 guide card on top of the original PS5 pages (origin `broad-flower-a940`).

Rollback: point the custom domain back to worker `ezplay-guide-live`.
Videos and thumbnails are stored in KV (`ps4p`, `ps4s`, `t4p`, `t4s`) and are not in this repo.
