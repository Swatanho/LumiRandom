export type RandomPickMode = "existing_chats" | "truly_random";

export type RandomTarget =
  | {
      kind: "existing_chat";
      chatId: string;
      chatName: string;
      characterId: string | null;
    }
  | {
      kind: "character_chat";
      characterId: string;
      characterName: string;
      chatMode: "latest";
    };

export type FrontendToBackendMessage = {
  type: "pick_random";
  requestId: string;
  mode: RandomPickMode;
  activeChatId?: string | null;
  activeCharacterId?: string | null;
};

export type BackendToFrontendMessage =
  | {
      type: "pick_result";
      requestId: string | null;
      mode: RandomPickMode;
      target: RandomTarget;
    }
  | {
      type: "pick_error";
      requestId: string | null;
      mode: RandomPickMode;
      code: "EMPTY_CHATS" | "EMPTY_CHARACTERS" | "PERMISSION_DENIED" | "ERROR";
      message: string;
    };
