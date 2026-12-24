// src/ui-styles.ts
var LUMI_RANDOM_STYLES = `
/* Position the landing_header Spindle mount directly beside the top-left "Lumiverse" brand block
   while keeping Lumiverse's right-hand header actions pinned to the far right. */
header[data-component="LandingPageHeader"]:has(> [data-spindle-mount-point="landing_header"] > .lumi-random-wrap) {
  justify-content: flex-start;
}

header[data-component="LandingPageHeader"] > [data-spindle-mount-point="landing_header"]:has(> .lumi-random-wrap) {
  order: 1;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

header[data-component="LandingPageHeader"]:has(> [data-spindle-mount-point="landing_header"] > .lumi-random-wrap) > :nth-child(2) {
  order: 2;
  margin-left: auto;
}

header[data-component="LandingPageHeader"]:has(> [data-spindle-mount-point="landing_header"] > .lumi-random-wrap)
  > [data-spindle-mount-point="landing_header"]:not(:has(> .lumi-random-wrap)) {
  order: 3;
}

.lumi-random-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.lumi-random-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  border-radius: 999px;
  background: var(--lumiverse-primary-010, rgba(139, 95, 199, 0.12));
  border: 1px solid var(--lumiverse-border, rgba(255, 255, 255, 0.12));
  color: var(--lumiverse-text-muted, rgba(255, 255, 255, 0.76));
  font-family: inherit;
  font-size: calc(12px * var(--lumiverse-font-scale, 1));
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.01em;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition:
    color var(--lumiverse-transition-fast, 140ms ease),
    border-color var(--lumiverse-transition-fast, 140ms ease),
    background var(--lumiverse-transition-fast, 140ms ease),
    transform 120ms ease;
}

.lumi-random-btn:hover,
.lumi-random-btn:focus-visible,
.lumi-random-btn[aria-expanded="true"] {
  color: var(--lumiverse-text, #ffffff);
  border-color: var(--lumiverse-primary-050, rgba(139, 95, 199, 0.5));
  background: var(--lumiverse-primary-015, rgba(139, 95, 199, 0.18));
  outline: none;
}

.lumi-random-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.lumi-random-btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

.lumi-random-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  opacity: 0.78;
  transition:
    opacity var(--lumiverse-transition-fast, 140ms ease),
    color var(--lumiverse-transition-fast, 140ms ease),
    transform 240ms ease;
}

.lumi-random-btn:hover .lumi-random-icon,
.lumi-random-btn:focus-visible .lumi-random-icon,
.lumi-random-btn[aria-expanded="true"] .lumi-random-icon {
  opacity: 1;
  color: var(--lumiverse-primary, #8b5fc7);
}

.lumi-random-btn[data-loading="true"] .lumi-random-icon {
  opacity: 1;
  color: var(--lumiverse-primary, #8b5fc7);
  animation: lumi-random-spin 0.75s linear infinite;
}

.lumi-random-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  opacity: 0.65;
  transition: transform 160ms ease, opacity 140ms ease;
}

.lumi-random-btn[aria-expanded="true"] .lumi-random-chevron {
  transform: rotate(180deg);
  opacity: 0.95;
}

.lumi-random-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 40;
  min-width: 260px;
  max-width: min(320px, calc(100vw - 24px));
  padding: 4px;
  border-radius: 12px;
  background: var(--lumiverse-bg-elevated, var(--lumiverse-bg, #181824));
  border: 1px solid var(--lumiverse-border, rgba(255, 255, 255, 0.14));
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.36);
  display: flex;
  flex-direction: column;
  gap: 2px;
  animation: lumi-random-menu-in 120ms cubic-bezier(0.16, 1, 0.3, 1);
}

.lumi-random-menu[hidden] {
  display: none !important;
}

.lumi-random-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--lumiverse-text, #ffffff);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: background var(--lumiverse-transition-fast, 140ms ease);
}

.lumi-random-item:hover,
.lumi-random-item:focus-visible {
  background: var(--lumiverse-primary-015, rgba(139, 95, 199, 0.18));
  outline: none;
}

.lumi-random-item-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  margin-top: 1px;
  flex-shrink: 0;
  color: var(--lumiverse-primary, #8b5fc7);
  opacity: 0.9;
}

.lumi-random-item-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.lumi-random-item-title {
  font-size: calc(12px * var(--lumiverse-font-scale, 1));
  font-weight: 600;
  line-height: 1.25;
  color: var(--lumiverse-text, #ffffff);
}

.lumi-random-item-hint {
  font-size: calc(11px * var(--lumiverse-font-scale, 1));
  line-height: 1.35;
  color: var(--lumiverse-text-muted, rgba(255, 255, 255, 0.65));
}

@media (max-width: 540px) {
  .lumi-random-btn {
    padding: 6px 10px;
    gap: 5px;
  }
}

@keyframes lumi-random-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes lumi-random-menu-in {
  from {
    opacity: 0;
    transform: translateY(-4px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
`;

// src/frontend.ts
var DICE_ICON_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01"/><path d="M10 14h.01"/><path d="M15 6h.01"/><path d="M18 9h.01"/></svg>`;
var CHEVRON_ICON_SVG = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
var HISTORY_CHAT_ICON_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h8"/><path d="M8 13h5"/></svg>`;
var SPARKLE_RANDOM_ICON_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg>`;
var REQUEST_TIMEOUT_MS = 15000;
function makeRequestId(ctx) {
  if (typeof ctx.uuid?.v4 === "function") {
    return ctx.uuid.v4();
  }
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}
function sendToBackend(ctx, payload) {
  ctx.sendToBackend(payload);
}
async function ensureRequiredPermissions(ctx, mode) {
  const needed = mode === "existing_chats" ? ["chats"] : ["characters", "chats"];
  try {
    const granted = await ctx.permissions.getGranted();
    const missing = needed.filter((perm) => !granted.includes(perm));
    if (missing.length === 0)
      return true;
    const updated = await ctx.permissions.request(missing, {
      reason: "LumiRandom needs access to your characters and chats so it can pick and open one at random."
    });
    return needed.every((perm) => updated.includes(perm));
  } catch {
    return false;
  }
}
async function openRandomTarget(ctx, target) {
  const surfaces = ctx.host?.surfaces;
  if (target.kind === "existing_chat") {
    if (typeof surfaces?.invoke === "function") {
      await surfaces.invoke({ kind: "route", id: "/chat/:chatId" }, { chatId: target.chatId });
      return;
    }
    window.history.pushState({}, "", `/chat/${encodeURIComponent(target.chatId)}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
    return;
  }
  if (typeof surfaces?.invoke === "function") {
    await surfaces.invoke({ kind: "entity_action", id: "character_chat" }, { characterId: target.characterId, mode: target.chatMode });
    return;
  }
  window.history.pushState({}, "", `/characters/${encodeURIComponent(target.characterId)}`);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
function setup(ctx) {
  let disposed = false;
  let menuOpen = false;
  let activeRequestId = null;
  let activeRequestMode = null;
  let retriedPermissionForRequestId = null;
  let requestTimeout = null;
  const removeStyle = ctx.dom.addStyle(LUMI_RANDOM_STYLES);
  const headerMount = ctx.ui.mount("landing_header");
  const wrap = ctx.dom.createElement("div", {
    class: "lumi-random-wrap"
  });
  const button = ctx.dom.createElement("button", {
    type: "button",
    class: "lumi-random-btn",
    "aria-haspopup": "menu",
    "aria-expanded": "false",
    title: "Jump into a random chat"
  });
  button.innerHTML = `
    <span class="lumi-random-icon">${DICE_ICON_SVG}</span>
    <span class="lumi-random-label">Random</span>
    <span class="lumi-random-chevron">${CHEVRON_ICON_SVG}</span>
  `;
  const menu = ctx.dom.createElement("div", {
    class: "lumi-random-menu",
    role: "menu",
    "aria-label": "Random chat options"
  });
  menu.hidden = true;
  const existingBtn = ctx.dom.createElement("button", {
    type: "button",
    class: "lumi-random-item",
    role: "menuitem",
    "data-random-mode": "existing_chats"
  });
  existingBtn.innerHTML = `
    <span class="lumi-random-item-icon">${HISTORY_CHAT_ICON_SVG}</span>
    <span class="lumi-random-item-body">
      <span class="lumi-random-item-title">From existing chats</span>
      <span class="lumi-random-item-hint">Pick a random saved conversation</span>
    </span>
  `;
  const trulyRandomBtn = ctx.dom.createElement("button", {
    type: "button",
    class: "lumi-random-item",
    role: "menuitem",
    "data-random-mode": "truly_random"
  });
  trulyRandomBtn.innerHTML = `
    <span class="lumi-random-item-icon">${SPARKLE_RANDOM_ICON_SVG}</span>
    <span class="lumi-random-item-body">
      <span class="lumi-random-item-title">Truly random</span>
      <span class="lumi-random-item-hint">Any character (opens latest chat or starts new)</span>
    </span>
  `;
  menu.append(existingBtn, trulyRandomBtn);
  wrap.append(button, menu);
  headerMount.replaceChildren(wrap);
  const menuItems = [existingBtn, trulyRandomBtn];
  const clearPendingRequest = () => {
    if (requestTimeout !== null) {
      clearTimeout(requestTimeout);
      requestTimeout = null;
    }
    activeRequestId = null;
    activeRequestMode = null;
    retriedPermissionForRequestId = null;
    button.disabled = false;
    button.removeAttribute("data-loading");
  };
  const setMenuOpen = (nextOpen) => {
    if (disposed)
      return;
    menuOpen = nextOpen;
    menu.hidden = !nextOpen;
    button.setAttribute("aria-expanded", nextOpen ? "true" : "false");
  };
  const startRandomPick = async (mode) => {
    if (disposed || activeRequestId !== null)
      return;
    setMenuOpen(false);
    button.disabled = true;
    button.setAttribute("data-loading", "true");
    const granted = await ensureRequiredPermissions(ctx, mode);
    if (disposed)
      return;
    if (!granted) {
      clearPendingRequest();
      return;
    }
    const requestId = makeRequestId(ctx);
    activeRequestId = requestId;
    activeRequestMode = mode;
    requestTimeout = setTimeout(() => {
      if (activeRequestId === requestId) {
        clearPendingRequest();
      }
    }, REQUEST_TIMEOUT_MS);
    const active = ctx.getActiveChat();
    sendToBackend(ctx, {
      type: "pick_random",
      requestId,
      mode,
      activeChatId: active.chatId,
      activeCharacterId: active.characterId
    });
  };
  const onButtonClick = (event) => {
    event.stopPropagation();
    if (activeRequestId !== null)
      return;
    const opening = !menuOpen;
    setMenuOpen(opening);
  };
  const onButtonKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      if (activeRequestId !== null)
        return;
      event.preventDefault();
      setMenuOpen(true);
      existingBtn.focus();
    } else if (event.key === "Escape" && menuOpen) {
      event.preventDefault();
      setMenuOpen(false);
    }
  };
  const onMenuKeyDown = (event) => {
    if (!menuOpen)
      return;
    const currentIndex = menuItems.indexOf(document.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      setMenuOpen(false);
      button.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = menuItems[(currentIndex + 1 + menuItems.length) % menuItems.length];
      next?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev = menuItems[(currentIndex - 1 + menuItems.length) % menuItems.length];
      prev?.focus();
    }
  };
  const onExistingClick = (event) => {
    event.stopPropagation();
    startRandomPick("existing_chats");
  };
  const onTrulyRandomClick = (event) => {
    event.stopPropagation();
    startRandomPick("truly_random");
  };
  const onDocumentPointerDown = (event) => {
    if (!menuOpen)
      return;
    const target = event.target;
    if (target && wrap.contains(target))
      return;
    setMenuOpen(false);
  };
  button.addEventListener("click", onButtonClick);
  button.addEventListener("keydown", onButtonKeyDown);
  menu.addEventListener("keydown", onMenuKeyDown);
  existingBtn.addEventListener("click", onExistingClick);
  trulyRandomBtn.addEventListener("click", onTrulyRandomClick);
  document.addEventListener("pointerdown", onDocumentPointerDown, true);
  const unsubBackend = ctx.onBackendMessage(async (raw) => {
    if (disposed || !raw || typeof raw !== "object")
      return;
    const message = raw;
    if (message.type === "pick_result" && message.target) {
      if (message.requestId !== null && message.requestId !== activeRequestId) {
        return;
      }
      clearPendingRequest();
      setMenuOpen(false);
      try {
        await openRandomTarget(ctx, message.target);
      } catch (error) {
        console.error("[LumiRandom] Failed to navigate to random chat:", error);
      }
      return;
    }
    if (message.type === "pick_error") {
      if (message.requestId !== null && message.requestId !== activeRequestId) {
        return;
      }
      if (message.code === "PERMISSION_DENIED" && message.requestId !== null && retriedPermissionForRequestId !== message.requestId && activeRequestMode !== null) {
        const retryMode = activeRequestMode;
        retriedPermissionForRequestId = message.requestId;
        const granted = await ensureRequiredPermissions(ctx, retryMode);
        if (!disposed && granted && activeRequestId === message.requestId) {
          const active = ctx.getActiveChat();
          sendToBackend(ctx, {
            type: "pick_random",
            requestId: message.requestId,
            mode: retryMode,
            activeChatId: active.chatId,
            activeCharacterId: active.characterId
          });
          return;
        }
      }
      clearPendingRequest();
    }
  });
  const unsubChatSwitched = ctx.events.on("CHAT_SWITCHED", () => {
    setMenuOpen(false);
    clearPendingRequest();
  });
  const unsubLoggedOut = ctx.events.on("USER_LOGGED_OUT", () => {
    setMenuOpen(false);
    clearPendingRequest();
  });
  ctx.ready();
  return () => {
    disposed = true;
    clearPendingRequest();
    unsubLoggedOut();
    unsubChatSwitched();
    unsubBackend();
    button.removeEventListener("click", onButtonClick);
    button.removeEventListener("keydown", onButtonKeyDown);
    menu.removeEventListener("keydown", onMenuKeyDown);
    existingBtn.removeEventListener("click", onExistingClick);
    trulyRandomBtn.removeEventListener("click", onTrulyRandomClick);
    document.removeEventListener("pointerdown", onDocumentPointerDown, true);
    headerMount.replaceChildren();
    removeStyle();
  };
}
export {
  setup
};
