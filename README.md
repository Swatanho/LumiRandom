# LumiRandom

A lightweight **Lumiverse** Spindle extension that adds a **Random** button right beside the **Lumiverse** title in the top-left header of the home page.

Clicking **Random** opens a native-themed dropdown with two options:
1. **From existing chats** — Picks uniformly across all your saved chats (skipping temporary chats and avoiding immediate back-to-back repeats) and jumps straight into it.
2. **Truly random** — Picks uniformly across your entire character library and opens that character's **latest chat**, or automatically **starts a new chat** (including the greeting picker if the character has alternate greetings) when none exists yet.

Both actions are also registered in Lumiverse's Command Palette (`Ctrl+K` / `Cmd+K`) so you can jump to another random chat from anywhere in the app.

---

## Permissions
- `characters` — Read your character list to pick a random character.
- `chats` — Read your saved chat list and open/initialize character chats.

---

## Installation

### Option A — Local Import (for local testing)
1. Copy this folder (`spindle.json` and `dist/`) into your Lumiverse extensions folder:
   ```text
   <Lumiverse folder>/data/extensions/lumi_random/repo/
   ```
2. In Lumiverse, go to **Extensions → Import Local**.
3. Grant the `characters` and `chats` permissions and enable **LumiRandom**.

### Option B — Install via GitHub URL
1. Push this repository (including `dist/backend.js` and `dist/frontend.js`) to GitHub.
2. In Lumiverse, open **Extensions → Install**, paste the repository URL, and click **Install**.
3. Enable **LumiRandom** and grant its requested permissions.

---

## Development

```bash
bun install
bun run typecheck
bun test
bun run build
bun run check:dist
```
