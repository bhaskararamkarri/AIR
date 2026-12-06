export interface SlideProgressRecord {
  page: number;
  path?: string;
  updatedAt: number;
}

const STORAGE_PREFIX = 'slide-progress:v1';

function buildSlideProgressKey(chapterId: string, userId?: string): string {
  const userSegment = userId ? encodeURIComponent(userId) : 'anon';
  const chapterSegment = encodeURIComponent(chapterId);
  return `${STORAGE_PREFIX}:${userSegment}:${chapterSegment}`;
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * Clamps a 1-based slide page number to [1, pageCount] when pageCount is known.
 */
export function clampSlidePage(page: number, pageCount?: number | null): number {
  if (typeof page !== 'number' || !Number.isFinite(page)) {
    return 1;
  }
  const normalized = Math.floor(page);
  if (normalized < 1) {
    return 1;
  }
  if (typeof pageCount === 'number' && Number.isFinite(pageCount) && pageCount >= 1) {
    return Math.min(normalized, Math.floor(pageCount));
  }
  return normalized;
}

function readStoredRecord(key: string): SlideProgressRecord | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'number') {
      return { page: parsed, updatedAt: 0 };
    }
    if (parsed && typeof parsed === 'object' && 'page' in parsed) {
      const candidate = parsed as Partial<SlideProgressRecord>;
      if (typeof candidate.page === 'number') {
        return {
          page: candidate.page,
          path: typeof candidate.path === 'string' ? candidate.path : undefined,
          updatedAt: typeof candidate.updatedAt === 'number' ? candidate.updatedAt : 0,
        };
      }
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredRecord(key: string, record: SlideProgressRecord): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(record));
  } catch {
    // Ignore storage quota or private browsing errors.
  }
}

/**
 * Reads the stored slide page for a user and chapter, resetting to page 1 when
 * the backing file path changes and clamping to valid page bounds.
 */
export function getStoredSlidePage(
  chapterId: string,
  userId?: string,
  filePath?: string,
  pageCount?: number | null
): number {
  const key = buildSlideProgressKey(chapterId, userId);
  const record = readStoredRecord(key);
  if (!record) {
    return 1;
  }

  if (filePath && record.path && record.path !== filePath) {
    writeStoredRecord(key, {
      page: 1,
      path: filePath,
      updatedAt: Date.now(),
    });
    return 1;
  }

  const clamped = clampSlidePage(record.page, pageCount);
  if ((filePath && !record.path) || clamped !== record.page) {
    writeStoredRecord(key, {
      page: clamped,
      path: filePath ?? record.path,
      updatedAt: Date.now(),
    });
  }
  return clamped;
}

/**
 * Persists a clamped 1-based slide page for a user, chapter, and file path.
 */
export function saveSlidePage(
  chapterId: string,
  page: number,
  userId?: string,
  filePath?: string,
  pageCount?: number | null
): number {
  const clamped = clampSlidePage(page, pageCount);
  const key = buildSlideProgressKey(chapterId, userId);
  writeStoredRecord(key, {
    page: clamped,
    path: filePath,
    updatedAt: Date.now(),
  });
  return clamped;
}

/**
 * Clears stored slide progress for a specific user and chapter.
 */
export function clearSlidePage(chapterId: string, userId?: string): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(buildSlideProgressKey(chapterId, userId));
  } catch {
    // Ignore storage errors.
  }
}
