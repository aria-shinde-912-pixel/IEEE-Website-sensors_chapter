/**
 * usePfps — loads and caches the profile-picture bundle from /pfps.bin.
 *
 * pfps.bin is a gzip-compressed JSON file shaped as:
 *   { [photoKey: string]: { format: "webp"; data: "data:image/webp;base64,…" } }
 *
 * The hook decompresses the bundle once via DecompressionStream and stores the
 * result in a module-level cache so subsequent component mounts are synchronous.
 */

import { useState, useEffect } from 'react';

type PfpEntry = { format: string; data: string };
export type PfpsMap = Record<string, PfpEntry>;

// Module-level singletons so the file is only fetched / decompressed once.
let _cache: PfpsMap | null = null;
let _promise: Promise<PfpsMap> | null = null;

async function loadPfps(): Promise<PfpsMap> {
  if (_cache) return _cache;
  if (_promise) return _promise;

  _promise = (async () => {
    const res = await fetch('/pfps.bin');
    if (!res.ok) throw new Error(`Failed to fetch pfps.bin: ${res.status}`);
    const body = res.body;
    if (!body) throw new Error('pfps.bin response has no body');

    // Decompress the gzip stream in the browser.
    const ds = new DecompressionStream('gzip');
    const text = await new Response(body.pipeThrough(ds)).text();
    _cache = JSON.parse(text) as PfpsMap;
    return _cache;
  })();

  return _promise;
}

/**
 * Returns the full pfps map (photoKey → { format, data }).
 * Returns `null` while loading, and does NOT throw on error — callers should
 * fall back to initials/placeholder when a photoKey is missing.
 */
export function usePfps(): PfpsMap | null {
  const [pfps, setPfps] = useState<PfpsMap | null>(_cache);

  useEffect(() => {
    if (_cache) return; // already loaded synchronously
    loadPfps()
      .then(setPfps)
      .catch((err: unknown) => {
        console.warn('[usePfps] Could not load pfps.bin:', err);
      });
  }, []);

  return pfps;
}

/**
 * Convenience: returns just the data-URL for a single photoKey, or null.
 */
export function usePfpUrl(photoKey: string | undefined): string | null {
  const pfps = usePfps();
  if (!pfps || !photoKey) return null;
  return pfps[photoKey]?.data ?? null;
}
