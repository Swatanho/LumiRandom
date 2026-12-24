declare const spindle: import("lumiverse-spindle-types").SpindleAPI;

import { PERMISSION_DENIED_PREFIX } from "lumiverse-spindle-types";
import {
  isEligibleCharacter,
  isEligibleChat,
  pickUniformPaginated,
} from "./picker";
import type {
  BackendToFrontendMessage,
  FrontendToBackendMessage,
  RandomPickMode,
} from "./types";

interface UserPickHistory {
  lastChatId: string | null;
  lastCharacterId: string | null;
}

const historyByUser = new Map<string, UserPickHistory>();

function getUserHistory(userId: string): UserPickHistory {
  const key = userId || "__default__";
  let entry = historyByUser.get(key);
  if (!entry) {
    entry = { lastChatId: null, lastCharacterId: null };
    historyByUser.set(key, entry);
  }
  return entry;
}

function send(
  userId: string | undefined,
  message: BackendToFrontendMessage,
  frontendSessionId?: string,
): void {
  const options = frontendSessionId ? { frontendSessionId } : undefined;
  if (userId) {
    spindle.sendToFrontend(message, userId, options);
  } else {
    spindle.sendToFrontend(message, undefined, options);
  }
}

function isPermissionDeniedError(error: unknown): boolean {
  const text = error instanceof Error ? error.message : String(error);
  return text.includes(PERMISSION_DENIED_PREFIX) || text.includes("PERMISSION_DENIED");
}

async function handleRandomPick(
  mode: RandomPickMode,
  options: {
    userId?: string;
    frontendSessionId?: string;
    requestId: string | null;
    activeChatId?: string | null;
    activeCharacterId?: string | null;
    notifyOnEmpty?: boolean;
  },
): Promise<void> {
  const {
    userId,
    frontendSessionId,
    requestId,
    activeChatId,
    activeCharacterId,
    notifyOnEmpty = true,
  } = options;
  const history = getUserHistory(userId ?? "");

  try {
    if (mode === "existing_chats") {
      const pickedChat = await pickUniformPaginated({
        fetchPage: ({ limit, offset }) =>
          spindle.chats.list({
            limit,
            offset,
            ...(userId ? { userId } : {}),
          }),
        isEligible: isEligibleChat,
        getId: (chat) => chat.id,
        excludeIds: [activeChatId, history.lastChatId],
      });

      if (!pickedChat) {
        if (notifyOnEmpty) {
          spindle.toast?.warning?.("No saved chats found yet. Start a chat first or use Truly Random!", {
            title: "LumiRandom",
            ...(userId ? { userId } : {}),
          });
        }
        send(
          userId,
          {
            type: "pick_error",
            requestId,
            mode,
            code: "EMPTY_CHATS",
            message: "No saved chats found yet.",
          },
          frontendSessionId,
        );
        return;
      }

      history.lastChatId = pickedChat.id;
      if (pickedChat.character_id) {
        history.lastCharacterId = pickedChat.character_id;
      }

      send(
        userId,
        {
          type: "pick_result",
          requestId,
          mode,
          target: {
            kind: "existing_chat",
            chatId: pickedChat.id,
            chatName: pickedChat.name || "Chat",
            characterId: pickedChat.character_id || null,
          },
        },
        frontendSessionId,
      );
      return;
    }

    // mode === "truly_random"
    const pickedCharacter = await pickUniformPaginated({
      fetchPage: ({ limit, offset }) =>
        spindle.characters.list({
          limit,
          offset,
          ...(userId ? { userId } : {}),
        }),
      isEligible: isEligibleCharacter,
      getId: (character) => character.id,
      excludeIds: [activeCharacterId, history.lastCharacterId],
    });

    if (!pickedCharacter) {
      if (notifyOnEmpty) {
        spindle.toast?.warning?.("No characters found in your library yet.", {
          title: "LumiRandom",
          ...(userId ? { userId } : {}),
        });
      }
      send(
        userId,
        {
          type: "pick_error",
          requestId,
          mode,
          code: "EMPTY_CHARACTERS",
          message: "No characters found in your library yet.",
        },
        frontendSessionId,
      );
      return;
    }

    history.lastCharacterId = pickedCharacter.id;

    send(
      userId,
      {
        type: "pick_result",
        requestId,
        mode,
        target: {
          kind: "character_chat",
          characterId: pickedCharacter.id,
          characterName: pickedCharacter.name || "Character",
          chatMode: "latest",
        },
      },
      frontendSessionId,
    );
  } catch (error: unknown) {
    const messageText = error instanceof Error ? error.message : String(error);
    if (isPermissionDeniedError(error)) {
      send(
        userId,
        {
          type: "pick_error",
          requestId,
          mode,
          code: "PERMISSION_DENIED",
          message: messageText,
        },
        frontendSessionId,
      );
      return;
    }

    spindle.log?.error?.(`[LumiRandom] Failed to pick random target (${mode}): ${messageText}`);
    spindle.toast?.error?.("Could not pick a random chat right now.", {
      title: "LumiRandom",
      ...(userId ? { userId } : {}),
    });
    send(
      userId,
      {
        type: "pick_error",
        requestId,
        mode,
        code: "ERROR",
        message: messageText || "Unknown error while picking random chat.",
      },
      frontendSessionId,
    );
  }
}

function registerCommandPaletteActions(): void {
  if (!spindle.commands?.register || !spindle.commands?.onInvoked) return;

  try {
    spindle.commands.register([
      {
        id: "lumi_random.existing_chat",
        label: "Random: Jump to Existing Chat",
        description: "Open a random saved conversation from your chat history",
        keywords: ["random", "existing", "chat", "history", "shuffle", "dice"],
        scope: "global",
      },
      {
        id: "lumi_random.truly_random",
        label: "Random: Truly Random Character",
        description: "Pick any character at random (opens latest chat or starts a new one)",
        keywords: ["random", "character", "new", "latest", "shuffle", "dice"],
        scope: "global",
      },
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
          activeCharacterId: context?.characterId ?? null,
        });
      } else if (commandId === "lumi_random.truly_random") {
        await handleRandomPick("truly_random", {
          userId,
          frontendSessionId,
          requestId: null,
          activeChatId: context?.chatId ?? null,
          activeCharacterId: context?.characterId ?? null,
        });
      }
    });
  } catch (error: unknown) {
    spindle.log?.warn?.(
      `[LumiRandom] Could not register Command Palette actions: ${error instanceof Error ? error.message : String(error)}`,
    );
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
  if (!raw || typeof raw !== "object") return;
  const message = raw as Partial<FrontendToBackendMessage>;

  if (message.type === "pick_random") {
    const mode: RandomPickMode =
      message.mode === "existing_chats" ? "existing_chats" : "truly_random";
    const requestId = typeof message.requestId === "string" ? message.requestId : null;

    await handleRandomPick(mode, {
      userId,
      frontendSessionId,
      requestId,
      activeChatId: message.activeChatId ?? null,
      activeCharacterId: message.activeCharacterId ?? null,
    });
  }
});
