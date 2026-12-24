import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  isEligibleCharacter,
  isEligibleChat,
  isValidHostId,
  pickFromPool,
  pickUniformPaginated,
  type MinimalChatRecord,
} from "./picker";

const repoRoot = join(import.meta.dir, "..");

describe("manifest and package metadata", () => {
  test("keeps package.json and spindle.json versions aligned with valid identifier", () => {
    const pkg = JSON.parse(readFileSync(join(repoRoot, "package.json"), "utf8")) as Record<string, unknown>;
    const spindle = JSON.parse(readFileSync(join(repoRoot, "spindle.json"), "utf8")) as Record<string, unknown>;

    expect(spindle.identifier).toBe("lumi_random");
    expect(String(spindle.identifier)).toMatch(/^[a-z][a-z0-9_]*$/);
    expect(spindle.version).toBe(pkg.version);
    expect(spindle.permissions).toEqual(["characters", "chats"]);
    expect(spindle.entry_backend).toBe("dist/backend.js");
    expect(spindle.entry_frontend).toBe("dist/frontend.js");
  });
});

describe("host ID and chat eligibility", () => {
  test("accepts safe Lumiverse IDs and rejects unsafe strings", () => {
    expect(isValidHostId("char_01-abc")).toBe(true);
    expect(isValidHostId("550e8400-e29b-41d4-a716-446655440000")).toBe(true);
    expect(isValidHostId("")).toBe(false);
    expect(isValidHostId("../secret")).toBe(false);
    expect(isValidHostId("bad/id")).toBe(false);
  });

  test("excludes temporary and character-less chats while allowing solo and group chats", () => {
    const soloChat: MinimalChatRecord = {
      id: "chat_1",
      character_id: "char_1",
      name: "Adventure",
      metadata: {},
    };
    const groupChat: MinimalChatRecord = {
      id: "chat_group_1",
      character_id: null,
      name: "Party Chat",
      metadata: { group: true },
    };
    const tempFlagChat: MinimalChatRecord = {
      id: "chat_temp_1",
      character_id: "char_1",
      name: "Temp",
      metadata: { temporary: true },
    };
    const orphanTempChat: MinimalChatRecord = {
      id: "chat_temp_2",
      character_id: null,
      name: "Scratchpad",
      metadata: {},
    };

    expect(isEligibleChat(soloChat)).toBe(true);
    expect(isEligibleChat(groupChat)).toBe(true);
    expect(isEligibleChat(tempFlagChat)).toBe(false);
    expect(isEligibleChat(orphanTempChat)).toBe(false);
  });
});

describe("pickFromPool and pickUniformPaginated", () => {
  test("avoids repeating excluded IDs when multiple items exist, and falls back when only one item exists", () => {
    const items = [
      { id: "c1", name: "One" },
      { id: "c2", name: "Two" },
    ];

    const picked = pickFromPool(items, (x) => x.id, new Set(["c1"]), () => 0);
    expect(picked?.id).toBe("c2");

    const single = [{ id: "only_one", name: "Only" }];
    const fallback = pickFromPool(single, (x) => x.id, new Set(["only_one"]), () => 0);
    expect(fallback?.id).toBe("only_one");
  });

  test("samples uniformly across multi-page collections beyond the first page", async () => {
    const allCharacters = Array.from({ length: 12 }, (_, index) => ({
      id: `char_${index}`,
      name: `Character ${index}`,
    }));

    const calls: Array<{ limit: number; offset: number }> = [];
    const picked = await pickUniformPaginated({
      pageSize: 5,
      fetchPage: async ({ limit, offset }) => {
        calls.push({ limit, offset });
        return {
          data: allCharacters.slice(offset, offset + limit),
          total: allCharacters.length,
        };
      },
      isEligible: isEligibleCharacter,
      getId: (c) => c.id,
      // 0.75 * 12 = offset 9 (on page 2, beyond the first 5 items)
      rng: () => 0.75,
    });

    expect(picked?.id).toBe("char_9");
    expect(calls).toEqual([
      { limit: 5, offset: 0 },
      { limit: 1, offset: 9 },
    ]);
  });
});
