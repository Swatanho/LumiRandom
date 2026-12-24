import type { SpindleFrontendContext } from "lumiverse-spindle-types";
import type {
  BackendToFrontendMessage,
  FrontendToBackendMessage,
  RandomPickMode,
  RandomTarget,
} from "./types";
import { LUMI_RANDOM_STYLES } from "./ui-styles";

const DICE_ICON_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01"/><path d="M10 14h.01"/><path d="M15 6h.01"/><path d="M18 9h.01"/></svg>`;

const CHEVRON_ICON_SVG = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;

const HISTORY_CHAT_ICON_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h8"/><path d="M8 13h5"/></svg>`;

const SPARKLE_RANDOM_ICON_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg>`;

const REQUEST_TIMEOUT_MS = 15_000;

function makeRequestId(ctx: SpindleFrontendContext): string {
  if (typeof ctx.uuid?.v4 === "function") {
    return ctx.uuid.v4();
  }
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

function sendToBackend(ctx: SpindleFrontendContext, payload: FrontendToBackendMessage): void {
  ctx.sendToBackend(payload);
}

async function ensureRequiredPermissions(
  ctx: SpindleFrontendContext,
  mode: RandomPickMode,
): Promise<boolean> {
  const needed = mode === "existing_chats" ? ["chats"] : ["characters", "chats"];
  try {
    const granted = await ctx.permissions.getGranted();
    const missing = needed.filter((perm) => !granted.includes(perm));
    if (missing.length === 0) return true;

    const updated = await ctx.permissions.request(missing, {
      reason:
        "LumiRandom needs access to your characters and chats so it can pick and open one at random.",
    });
    return needed.every((perm) => updated.includes(perm));
  } catch {
    return false;
  }
}

async function openRandomTarget(
  ctx: SpindleFrontendContext,
  target: RandomTarget,
): Promise<void> {
  const surfaces = ctx.host?.surfaces;

  if (target.kind === "existing_chat") {
    if (typeof surfaces?.invoke === "function") {
      await surfaces.invoke(
        { kind: "route", id: "/chat/:chatId" },
        { chatId: target.chatId },
      );
      return;
    }
    window.history.pushState({}, "", `/chat/${encodeURIComponent(target.chatId)}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
    return;
  }

  // target.kind === "character_chat"
  if (typeof surfaces?.invoke === "function") {
    await surfaces.invoke(
      { kind: "entity_action", id: "character_chat" },
      { characterId: target.characterId, mode: target.chatMode },
    );
    return;
  }
  window.history.pushState({}, "", `/characters/${encodeURIComponent(target.characterId)}`);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function setup(ctx: SpindleFrontendContext) {
  let disposed = false;
  let menuOpen = false;
  let activeRequestId: string | null = null;
  let activeRequestMode: RandomPickMode | null = null;
  let retriedPermissionForRequestId: string | null = null;
  let requestTimeout: ReturnType<typeof setTimeout> | null = null;

  const removeStyle = ctx.dom.addStyle(LUMI_RANDOM_STYLES);
  const headerMount = ctx.ui.mount("landing_header");

  const wrap = ctx.dom.createElement("div", {
    class: "lumi-random-wrap",
  });

  const button = ctx.dom.createElement("button", {
    type: "button",
    class: "lumi-random-btn",
    "aria-haspopup": "menu",
    "aria-expanded": "false",
    title: "Jump into a random chat",
  });
  button.innerHTML = `
    <span class="lumi-random-icon">${DICE_ICON_SVG}</span>
    <span class="lumi-random-label">Random</span>
    <span class="lumi-random-chevron">${CHEVRON_ICON_SVG}</span>
  `;

  const menu = ctx.dom.createElement("div", {
    class: "lumi-random-menu",
    role: "menu",
    "aria-label": "Random chat options",
  });
  menu.hidden = true;

  const existingBtn = ctx.dom.createElement("button", {
    type: "button",
    class: "lumi-random-item",
    role: "menuitem",
    "data-random-mode": "existing_chats",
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
    "data-random-mode": "truly_random",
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

  const setMenuOpen = (nextOpen: boolean) => {
    if (disposed) return;
    menuOpen = nextOpen;
    menu.hidden = !nextOpen;
    button.setAttribute("aria-expanded", nextOpen ? "true" : "false");
  };

  const startRandomPick = async (mode: RandomPickMode) => {
    if (disposed || activeRequestId !== null) return;
    setMenuOpen(false);

    button.disabled = true;
    button.setAttribute("data-loading", "true");

    const granted = await ensureRequiredPermissions(ctx, mode);
    if (disposed) return;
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
      activeCharacterId: active.characterId,
    });
  };

  const onButtonClick = (event: MouseEvent) => {
    event.stopPropagation();
    if (activeRequestId !== null) return;
    const opening = !menuOpen;
    setMenuOpen(opening);
  };

  const onButtonKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      if (activeRequestId !== null) return;
      event.preventDefault();
      setMenuOpen(true);
      existingBtn.focus();
    } else if (event.key === "Escape" && menuOpen) {
      event.preventDefault();
      setMenuOpen(false);
    }
  };

  const onMenuKeyDown = (event: KeyboardEvent) => {
    if (!menuOpen) return;
    const currentIndex = menuItems.indexOf(document.activeElement as HTMLButtonElement);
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

  const onExistingClick = (event: MouseEvent) => {
    event.stopPropagation();
    void startRandomPick("existing_chats");
  };

  const onTrulyRandomClick = (event: MouseEvent) => {
    event.stopPropagation();
    void startRandomPick("truly_random");
  };

  const onDocumentPointerDown = (event: PointerEvent) => {
    if (!menuOpen) return;
    const target = event.target as Node | null;
    if (target && wrap.contains(target)) return;
    setMenuOpen(false);
  };

  button.addEventListener("click", onButtonClick);
  button.addEventListener("keydown", onButtonKeyDown);
  menu.addEventListener("keydown", onMenuKeyDown);
  existingBtn.addEventListener("click", onExistingClick);
  trulyRandomBtn.addEventListener("click", onTrulyRandomClick);
  document.addEventListener("pointerdown", onDocumentPointerDown, true);

  const unsubBackend = ctx.onBackendMessage(async (raw) => {
    if (disposed || !raw || typeof raw !== "object") return;
    const message = raw as Partial<BackendToFrontendMessage>;

    if (message.type === "pick_result" && message.target) {
      // Accept either our in-flight button request or a Command Palette invocation (requestId === null)
      if (message.requestId !== null && message.requestId !== activeRequestId) {
        return;
      }

      clearPendingRequest();
      setMenuOpen(false);

      try {
        await openRandomTarget(ctx, message.target);
      } catch (error: unknown) {
        console.error("[LumiRandom] Failed to navigate to random chat:", error);
      }
      return;
    }

    if (message.type === "pick_error") {
      if (message.requestId !== null && message.requestId !== activeRequestId) {
        return;
      }

      // If backend permissions were revoked at runtime, prompt once and retry cleanly
      if (
        message.code === "PERMISSION_DENIED" &&
        message.requestId !== null &&
        retriedPermissionForRequestId !== message.requestId &&
        activeRequestMode !== null
      ) {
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
            activeCharacterId: active.characterId,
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
