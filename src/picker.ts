const SAFE_HOST_ID = /^[A-Za-z0-9_-]{1,64}$/;

export interface MinimalChatRecord {
  id: string;
  character_id: string | null | undefined;
  name: string;
  metadata?: Record<string, unknown> | null;
}

export interface MinimalCharacterRecord {
  id: string;
  name: string;
}

export interface PaginatedSlice<T> {
  data: T[];
  total: number;
}

export function isValidHostId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    SAFE_HOST_ID.test(value) &&
    !value.includes("..") &&
    !value.toLowerCase().includes("%2e")
  );
}

export function isTemporaryChatRecord(chat: MinimalChatRecord): boolean {
  const meta = chat.metadata;
  if (meta && (meta.temporary === true || meta.is_temporary === true)) {
    return true;
  }
  const hasCharacter = typeof chat.character_id === "string" && chat.character_id.trim().length > 0;
  const isGroup = Boolean(meta && meta.group);
  return !hasCharacter && !isGroup;
}

export function isEligibleChat(chat: MinimalChatRecord): boolean {
  return isValidHostId(chat.id) && !isTemporaryChatRecord(chat);
}

export function isEligibleCharacter(character: MinimalCharacterRecord): boolean {
  return isValidHostId(character.id);
}

export function cryptoRandomUnit(): number {
  if (typeof globalThis.crypto?.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buf);
    return buf[0]! / 0x1_0000_0000;
  }
  return Math.random();
}

function randomIndex(length: number, rng: () => number): number {
  if (length <= 1) return 0;
  const raw = Math.floor(rng() * length);
  return Math.max(0, Math.min(length - 1, raw));
}

export function pickFromPool<T>(
  items: readonly T[],
  getId: (item: T) => string,
  excludeIds: ReadonlySet<string>,
  rng: () => number = cryptoRandomUnit,
): T | null {
  if (items.length === 0) return null;
  if (excludeIds.size > 0 && items.length > 1) {
    const filtered = items.filter((item) => !excludeIds.has(getId(item)));
    if (filtered.length > 0) {
      return filtered[randomIndex(filtered.length, rng)] ?? null;
    }
  }
  return items[randomIndex(items.length, rng)] ?? null;
}

export interface UniformPaginatedPickOptions<T> {
  fetchPage: (pagination: { limit: number; offset: number }) => Promise<PaginatedSlice<T>>;
  isEligible: (item: T) => boolean;
  getId: (item: T) => string;
  excludeIds?: Iterable<string | null | undefined>;
  pageSize?: number;
  maxProbes?: number;
  rng?: () => number;
}

/**
 * Picks uniformly at random across a paginated Spindle collection (`chats` or `characters`).
 * - For libraries up to `pageSize` (default 200), selects in a single fetch.
 * - For larger libraries, probes random offsets across `[0, total)` so older items
 *   beyond the first page have an equal chance of being chosen.
 */
export async function pickUniformPaginated<T>(
  options: UniformPaginatedPickOptions<T>,
): Promise<T | null> {
  const pageSize = Math.max(1, Math.min(200, Math.trunc(options.pageSize ?? 200)));
  const maxProbes = Math.max(1, Math.trunc(options.maxProbes ?? 4));
  const rng = options.rng ?? cryptoRandomUnit;

  const excludeSet = new Set<string>();
  if (options.excludeIds) {
    for (const id of options.excludeIds) {
      if (typeof id === "string" && id.length > 0) excludeSet.add(id);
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

  // Library spans multiple pages: sample uniformly across `[0, total)`
  let fallbackCandidate: T | null = null;
  const triedOffsets = new Set<number>();

  for (let attempt = 0; attempt < maxProbes; attempt += 1) {
    const targetOffset = randomIndex(total, rng);
    if (triedOffsets.has(targetOffset)) continue;
    triedOffsets.add(targetOffset);

    let candidate: T | undefined;
    if (targetOffset < firstPage.data.length) {
      candidate = firstPage.data[targetOffset];
    } else {
      const probePage = await options.fetchPage({ limit: 1, offset: targetOffset });
      candidate = probePage.data[0];
    }

    if (!candidate || !options.isEligible(candidate)) continue;

    if (!excludeSet.has(options.getId(candidate))) {
      return candidate;
    }
    fallbackCandidate ??= candidate;
  }

  return (
    pickFromPool(eligibleFirstPage, options.getId, excludeSet, rng) ??
    fallbackCandidate
  );
}
