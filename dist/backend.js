// @bun
// node_modules/lumiverse-spindle-types/dist/uuid.js
var SPINDLE_FRONTEND_UUID_HOST_CAPABILITIES = Object.freeze({
  "frontend-uuid-v1": 1
});
// node_modules/lumiverse-spindle-types/dist/frontend-assets.js
var SPINDLE_FRONTEND_ASSETS_HOST_CAPABILITIES = Object.freeze({
  "frontend-assets-v1": 1
});
// node_modules/lumiverse-spindle-types/dist/client.js
var SPINDLE_CLIENT_HOST_CAPABILITIES = Object.freeze({
  "client-info-v1": 1
});
// node_modules/lumiverse-spindle-types/dist/composer.js
var SPINDLE_COMPOSER_HOST_CAPABILITIES = Object.freeze({
  "composer-v1": 1
});
// node_modules/lumiverse-spindle-types/dist/file-transfers.js
var SPINDLE_FILE_CHUNK_BYTES = 1024 * 1024;
var SPINDLE_FILE_MAX_BYTES = 100 * 1024 ** 3;
var SPINDLE_FILE_DEFAULT_MAX_BYTES = 5 * 1024 ** 3;
var SPINDLE_FILE_TTL_MS = 30 * 60 * 1000;
// node_modules/lumiverse-spindle-types/dist/host.js
var SPINDLE_HOST_CAPABILITIES = Object.freeze({
  "uuid-v1": 1,
  "character-gallery-write-v1": 1,
  "image-gen-stream-trace-v1": 1,
  "message-preset-context-v1": 1,
  "chat-swipe-variables-v1": 1,
  "generation-message-sessions-v1": 1,
  "chat-conditional-metadata-v1": 1,
  "generation-request-messages-v1": 1,
  "chat-metadata-patch-v1": 1,
  "chat-append-identity-v1": 1,
  "runtime-message-mutations-v1": 1,
  "world-info-additional-entries-v1": 1,
  "world-info-resolve-for-chat-v1": 1,
  "chat-lean-messages-v1": 1,
  "chat-swipe-reasoning-v1": 1,
  "preset-extension-data-v1": 1,
  "preset-editor-v1": 1,
  "loom-block-editor-v1": 1,
  "loom-block-management-v1": 1,
  "generation-assembly-v1": 1,
  "interceptor-context-v1": 1,
  "interceptor-final-response-v1": 1,
  "connection-dispatch-resolution-v1": 1,
  "text-editor-close-v1": 1,
  "frontend-extensibility-v2": 1,
  "frontend-runtime-capabilities-v1": 1,
  "command-session-routing-v1": 1,
  "mcp-servers-v1": 1,
  "decisions-v1": 1,
  "decision-images-v1": 1,
  "embeddings-v1": 1,
  "file-transfers-v1": 1
});
// node_modules/lumiverse-spindle-types/dist/theme.js
var SPINDLE_THEME_AUTHORING_HOST_CAPABILITIES = Object.freeze({
  "theme-assets-v1": 1,
  "theme-inspection-v1": 1,
  "theme-packs-v1": 1,
  "theme-catalog-v1": 1,
  "theme-editor-navigation-v1": 1
});
// node_modules/lumiverse-spindle-types/dist/events.js
var SpindleEvent;
(function(SpindleEvent) {
  SpindleEvent["EXTENSION_LOADED"] = "EXTENSION_LOADED";
  SpindleEvent["EXTENSION_UNLOADED"] = "EXTENSION_UNLOADED";
  SpindleEvent["EXTENSION_ERROR"] = "EXTENSION_ERROR";
  SpindleEvent["PERMISSION_CHANGED"] = "PERMISSION_CHANGED";
})(SpindleEvent || (SpindleEvent = {}));
var CoreEventType;
(function(CoreEventType) {
  CoreEventType["CONNECTED"] = "CONNECTED";
  CoreEventType["FRONTEND_SESSION_CLOSED"] = "FRONTEND_SESSION_CLOSED";
  CoreEventType["USER_LOGGED_OUT"] = "USER_LOGGED_OUT";
  CoreEventType["CHAT_CHANGED"] = "CHAT_CHANGED";
  CoreEventType["CHAT_SWITCHED"] = "CHAT_SWITCHED";
  CoreEventType["CHAT_FORKED"] = "CHAT_FORKED";
  CoreEventType["MESSAGE_SENT"] = "MESSAGE_SENT";
  CoreEventType["MESSAGE_EDITED"] = "MESSAGE_EDITED";
  CoreEventType["MESSAGE_DELETED"] = "MESSAGE_DELETED";
  CoreEventType["MESSAGE_SWIPED"] = "MESSAGE_SWIPED";
  CoreEventType["SWIPE_EDITED"] = "SWIPE_EDITED";
  CoreEventType["CHARACTER_MESSAGE_RENDERED"] = "CHARACTER_MESSAGE_RENDERED";
  CoreEventType["USER_MESSAGE_RENDERED"] = "USER_MESSAGE_RENDERED";
  CoreEventType["GENERATION_STARTED"] = "GENERATION_STARTED";
  CoreEventType["GENERATION_ENDED"] = "GENERATION_ENDED";
  CoreEventType["GENERATION_STOPPED"] = "GENERATION_STOPPED";
  CoreEventType["STREAM_TOKEN_RECEIVED"] = "STREAM_TOKEN_RECEIVED";
  CoreEventType["CHARACTER_EDITED"] = "CHARACTER_EDITED";
  CoreEventType["CHARACTER_DELETED"] = "CHARACTER_DELETED";
  CoreEventType["CHARACTER_DUPLICATED"] = "CHARACTER_DUPLICATED";
  CoreEventType["PERSONA_CHANGED"] = "PERSONA_CHANGED";
  CoreEventType["IMAGE_UPLOADED"] = "IMAGE_UPLOADED";
  CoreEventType["IMAGE_DELETED"] = "IMAGE_DELETED";
  CoreEventType["SETTINGS_UPDATED"] = "SETTINGS_UPDATED";
  CoreEventType["PRESET_CHANGED"] = "PRESET_CHANGED";
  CoreEventType["CONNECTION_PROFILE_LOADED"] = "CONNECTION_PROFILE_LOADED";
  CoreEventType["MAIN_API_CHANGED"] = "MAIN_API_CHANGED";
  CoreEventType["WORLD_INFO_ACTIVATED"] = "WORLD_INFO_ACTIVATED";
  CoreEventType["REGEX_SCRIPT_CHANGED"] = "REGEX_SCRIPT_CHANGED";
  CoreEventType["REGEX_SCRIPT_DELETED"] = "REGEX_SCRIPT_DELETED";
  CoreEventType["WORLD_BOOK_CHANGED"] = "WORLD_BOOK_CHANGED";
  CoreEventType["WORLD_BOOK_DELETED"] = "WORLD_BOOK_DELETED";
  CoreEventType["WORLD_BOOK_ENTRY_CHANGED"] = "WORLD_BOOK_ENTRY_CHANGED";
  CoreEventType["WORLD_BOOK_ENTRY_DELETED"] = "WORLD_BOOK_ENTRY_DELETED";
  CoreEventType["MESSAGE_TAG_INTERCEPTED"] = "MESSAGE_TAG_INTERCEPTED";
  CoreEventType["TOOL_INVOCATION"] = "TOOL_INVOCATION";
  CoreEventType["PROVIDER_CHANGED"] = "PROVIDER_CHANGED";
})(CoreEventType || (CoreEventType = {}));
// node_modules/lumiverse-spindle-types/dist/api.js
var PERMISSION_DENIED_PREFIX = "PERMISSION_DENIED:";
// node_modules/lumiverse-spindle-types/dist/dom.js
var SPINDLE_CONNECTION_KINDS_HOST_CAPABILITIES = Object.freeze({ "connection-kinds-v1": 1 });
// node_modules/lumiverse-spindle-types/dist/council.js
var SIDECAR_DEFAULTS = {
  connectionProfileId: "",
  model: "",
  temperature: 0.7,
  topP: 0.9,
  maxTokens: 1024
};
var COUNCIL_SIDECAR_DEFAULTS = { ...SIDECAR_DEFAULTS };
var COUNCIL_TOOLS_DEFAULTS = {
  mode: "sidecar",
  timeoutMs: 30000,
  sidecarContextWindow: 25,
  excludeLatestUserMessage: false,
  includeUserPersona: true,
  includeCharacterInfo: true,
  includeWorldInfo: true,
  allowUserControl: false,
  maxWordsPerTool: 250,
  retainResultsForRegens: false
};
var COUNCIL_SETTINGS_DEFAULTS = {
  councilMode: false,
  members: [],
  toolsSettings: { ...COUNCIL_TOOLS_DEFAULTS }
};
// node_modules/lumiverse-spindle-types/dist/speech-to-text.js
var SPINDLE_STT_HOST_CAPABILITIES = Object.freeze({ "speech-to-text-v1": 1, "speech-to-text-options-v1": 1 });
// node_modules/lumiverse-spindle-types/dist/text-to-speech.js
var SPINDLE_TTS_HOST_CAPABILITIES = Object.freeze({ "text-to-speech-v1": 1 });
// node_modules/lumiverse-spindle-types/dist/system-audio.js
var SPINDLE_SYSTEM_AUDIO_HOST_CAPABILITIES = Object.freeze({ "system-audio-v1": 1, "system-audio-stereo-v1": 1 });
// node_modules/lumiverse-spindle-types/dist/connection-organization.js
var SPINDLE_CONNECTION_ORGANIZATION_HOST_CAPABILITIES = Object.freeze({ "connection-organization-v1": 1 });
// src/picker.ts
var SAFE_HOST_ID = /^[A-Za-z0-9_-]{1,64}$/;
function isValidHostId(value) {
  return typeof value === "string" && SAFE_HOST_ID.test(value) && !value.includes("..") && !value.toLowerCase().includes("%2e");
}
function isTemporaryChatRecord(chat) {
  const meta = chat.metadata;
  if (meta && (meta.temporary === true || meta.is_temporary === true)) {
    return true;
  }
  const hasCharacter = typeof chat.character_id === "string" && chat.character_id.trim().length > 0;
  const isGroup = Boolean(meta && meta.group);
  return !hasCharacter && !isGroup;
}
function isEligibleChat(chat) {
  return isValidHostId(chat.id) && !isTemporaryChatRecord(chat);
}
function isEligibleCharacter(character) {
  return isValidHostId(character.id);
}
function cryptoRandomUnit() {
  if (typeof globalThis.crypto?.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  }
  return Math.random();
}
function randomIndex(length, rng) {
  if (length <= 1)
    return 0;
  const raw = Math.floor(rng() * length);
  return Math.max(0, Math.min(length - 1, raw));
}
function pickFromPool(items, getId, excludeIds, rng = cryptoRandomUnit) {
  if (items.length === 0)
    return null;
  if (excludeIds.size > 0 && items.length > 1) {
    const filtered = items.filter((item) => !excludeIds.has(getId(item)));
    if (filtered.length > 0) {
      return filtered[randomIndex(filtered.length, rng)] ?? null;
    }
  }
  return items[randomIndex(items.length, rng)] ?? null;
}
async function pickUniformPaginated(options) {
  const pageSize = Math.max(1, Math.min(200, Math.trunc(options.pageSize ?? 200)));
  const maxProbes = Math.max(1, Math.trunc(options.maxProbes ?? 4));
  const rng = options.rng ?? cryptoRandomUnit;
  const excludeSet = new Set;
  if (options.excludeIds) {
    for (const id of options.excludeIds) {
      if (typeof id === "string" && id.length > 0)
        excludeSet.add(id);
    }
  }
  const firstPage = await options.fetchPage({ limit: pageSize, offset: 0 });
  const total = Math.max(firstPage.total ?? 0, firstPage.data.length);
  if (total === 0 || firstPage.data.length === 0) {
    return null;
  }
  const eligibleFirstPage = firstPage.data.filter(options.isEligible);
  if (total <= firstPage.data.length) {
    return pickFromPool(eligibleFirstPage, options.getId, excludeSet, rng);
  }
  let fallbackCandidate = null;
  const triedOffsets = new Set;
  for (let attempt = 0;attempt < maxProbes; attempt += 1) {
    const targetOffset = randomIndex(total, rng);
    if (triedOffsets.has(targetOffset))
      continue;
    triedOffsets.add(targetOffset);
    let candidate;
    if (targetOffset < firstPage.data.length) {
      candidate = firstPage.data[targetOffset];
    } else {
      const probePage = await options.fetchPage({ limit: 1, offset: targetOffset });
      candidate = probePage.data[0];
    }
    if (!candidate || !options.isEligible(candidate))
      continue;
    if (!excludeSet.has(options.getId(candidate))) {
      return candidate;
    }
    fallbackCandidate ??= candidate;
  }
  return pickFromPool(eligibleFirstPage, options.getId, excludeSet, rng) ?? fallbackCandidate;
}

// src/backend.ts
var historyByUser = new Map;
function getUserHistory(userId) {
  const key = userId || "__default__";
  let entry = historyByUser.get(key);
  if (!entry) {
    entry = { lastChatId: null, lastCharacterId: null };
    historyByUser.set(key, entry);
  }
  return entry;
}
function send(userId, message, frontendSessionId) {
  const options = frontendSessionId ? { frontendSessionId } : undefined;
  if (userId) {
    spindle.sendToFrontend(message, userId, options);
  } else {
    spindle.sendToFrontend(message, undefined, options);
  }
}
function isPermissionDeniedError(error) {
  const text = error instanceof Error ? error.message : String(error);
  return text.includes(PERMISSION_DENIED_PREFIX) || text.includes("PERMISSION_DENIED");
}
async function handleRandomPick(mode, options) {
  const {
    userId,
    frontendSessionId,
    requestId,
    activeChatId,
    activeCharacterId,
    notifyOnEmpty = true
  } = options;
  const history = getUserHistory(userId ?? "");
  try {
    if (mode === "existing_chats") {
      const pickedChat = await pickUniformPaginated({
        fetchPage: ({ limit, offset }) => spindle.chats.list({
          limit,
          offset,
          ...userId ? { userId } : {}
        }),
        isEligible: isEligibleChat,
        getId: (chat) => chat.id,
        excludeIds: [activeChatId, history.lastChatId]
      });
      if (!pickedChat) {
        if (notifyOnEmpty) {
          spindle.toast?.warning?.("No saved chats found yet. Start a chat first or use Truly Random!", {
            title: "LumiRandom",
            ...userId ? { userId } : {}
          });
        }
        send(userId, {
          type: "pick_error",
          requestId,
          mode,
          code: "EMPTY_CHATS",
          message: "No saved chats found yet."
        }, frontendSessionId);
        return;
      }
      history.lastChatId = pickedChat.id;
      if (pickedChat.character_id) {
        history.lastCharacterId = pickedChat.character_id;
      }
      send(userId, {
        type: "pick_result",
        requestId,
        mode,
        target: {
          kind: "existing_chat",
          chatId: pickedChat.id,
          chatName: pickedChat.name || "Chat",
          characterId: pickedChat.character_id || null
        }
      }, frontendSessionId);
      return;
    }
    const pickedCharacter = await pickUniformPaginated({
      fetchPage: ({ limit, offset }) => spindle.characters.list({
        limit,
        offset,
        ...userId ? { userId } : {}
      }),
      isEligible: isEligibleCharacter,
      getId: (character) => character.id,
      excludeIds: [activeCharacterId, history.lastCharacterId]
    });
    if (!pickedCharacter) {
      if (notifyOnEmpty) {
        spindle.toast?.warning?.("No characters found in your library yet.", {
          title: "LumiRandom",
          ...userId ? { userId } : {}
        });
      }
      send(userId, {
        type: "pick_error",
        requestId,
        mode,
        code: "EMPTY_CHARACTERS",
        message: "No characters found in your library yet."
      }, frontendSessionId);
      return;
    }
    history.lastCharacterId = pickedCharacter.id;
    send(userId, {
      type: "pick_result",
      requestId,
      mode,
      target: {
        kind: "character_chat",
        characterId: pickedCharacter.id,
        characterName: pickedCharacter.name || "Character",
        chatMode: "latest"
      }
    }, frontendSessionId);
  } catch (error) {
    const messageText = error instanceof Error ? error.message : String(error);
    if (isPermissionDeniedError(error)) {
      send(userId, {
        type: "pick_error",
        requestId,
        mode,
        code: "PERMISSION_DENIED",
        message: messageText
      }, frontendSessionId);
      return;
    }
    spindle.log?.error?.(`[LumiRandom] Failed to pick random target (${mode}): ${messageText}`);
    spindle.toast?.error?.("Could not pick a random chat right now.", {
      title: "LumiRandom",
      ...userId ? { userId } : {}
    });
    send(userId, {
      type: "pick_error",
      requestId,
      mode,
      code: "ERROR",
      message: messageText || "Unknown error while picking random chat."
    }, frontendSessionId);
  }
}
function registerCommandPaletteActions() {
  if (!spindle.commands?.register || !spindle.commands?.onInvoked)
    return;
  try {
    spindle.commands.register([
      {
        id: "lumi_random.existing_chat",
        label: "Random: Jump to Existing Chat",
        description: "Open a random saved conversation from your chat history",
        keywords: ["random", "existing", "chat", "history", "shuffle", "dice"],
        scope: "global"
      },
      {
        id: "lumi_random.truly_random",
        label: "Random: Truly Random Character",
        description: "Pick any character at random (opens latest chat or starts a new one)",
        keywords: ["random", "character", "new", "latest", "shuffle", "dice"],
        scope: "global"
      }
    ]);
    spindle.commands.onInvoked(async (commandId, context, origin) => {
      const userId = origin?.userId;
      const frontendSessionId = origin?.frontendSessionId;
      if (commandId === "lumi_random.existing_chat") {
        await handleRandomPick("existing_chats", {
          userId,
          frontendSessionId,
          requestId: null,
          activeChatId: context?.chatId ?? null,
          activeCharacterId: context?.characterId ?? null
        });
      } else if (commandId === "lumi_random.truly_random") {
        await handleRandomPick("truly_random", {
          userId,
          frontendSessionId,
          requestId: null,
          activeChatId: context?.chatId ?? null,
          activeCharacterId: context?.characterId ?? null
        });
      }
    });
  } catch (error) {
    spindle.log?.warn?.(`[LumiRandom] Could not register Command Palette actions: ${error instanceof Error ? error.message : String(error)}`);
  }
}
spindle.on("USER_LOGGED_OUT", (payload, userId) => {
  const key = userId || payload?.userId;
  if (key) {
    historyByUser.delete(key);
  } else {
    historyByUser.clear();
  }
});
registerCommandPaletteActions();
spindle.onFrontendMessage(async (raw, userId, frontendSessionId) => {
  if (!raw || typeof raw !== "object")
    return;
  const message = raw;
  if (message.type === "pick_random") {
    const mode = message.mode === "existing_chats" ? "existing_chats" : "truly_random";
    const requestId = typeof message.requestId === "string" ? message.requestId : null;
    await handleRandomPick(mode, {
      userId,
      frontendSessionId,
      requestId,
      activeChatId: message.activeChatId ?? null,
      activeCharacterId: message.activeCharacterId ?? null
    });
  }
});
