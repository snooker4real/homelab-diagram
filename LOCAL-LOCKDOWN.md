# Local-lockdown fork

Generic hardening of homelab-diagram for fully local, self-hosted use.
No personal diagram, address, name or secret belongs in this repository:
project files (`.homelab.json`) stay on the machine that hosts the editor.

## What changed vs upstream

- **No external icon downloads.** The dashboard-icons CDN (jsDelivr) and its
  raw.githubusercontent.com fallback are removed. The picker offers only the
  bundled glyphs, icons already stored in the project, and user-uploaded
  images. Opening or importing a project never downloads missing icons;
  a card whose icon is absent falls back to its initial.
- **No external links in the UI.** The preview/release links to the upstream
  GitHub Pages site are removed.
- **MCP is local-only.** In hosted (Docker) mode the MCP endpoints are not
  mapped at all and `HOMELAB_MCP_TOKEN` is ignored, so no AI assistant can
  reach a hosted editor. Local mode keeps the upstream Allow-click gate.
- **Strict same-origin headers** on every server response, mirrored as a
  meta tag for static hosting: `Content-Security-Policy: default-src 'self'`
  (with `wasm-unsafe-eval` for the Blazor runtime, `data:`/`blob:` images,
  same-origin `ws:`/`wss:`), `Referrer-Policy: no-referrer`,
  `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`,
  `Cross-Origin-Opener-Policy: same-origin`.
- **No automatic publishing.** The Pages workflow no longer runs on push.
- Schema identifiers are local URNs, never fetched.

Diagrams still live in each browser (IndexedDB autosave) and in the
`.homelab.json` files the user saves; the server stores nothing.
