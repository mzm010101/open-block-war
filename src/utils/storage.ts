/**
 * Persistent config storage utility.
 * All game config is keyed by `${liveId}_${theme}`.
 */

const STORAGE_PREFIX = "block-war-pure-v1/";

export const storage = {
  /** Load local config for a given room+theme */
  load(liveId: number, theme: string): Record<string, unknown> {
    try {
      const raw = localStorage.getItem(`${liveId}_${theme}`);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  },

  /** Save local config for a given room+theme */
  save(liveId: number, theme: string, data: Record<string, unknown>) {
    localStorage.setItem(`${liveId}_${theme}`, JSON.stringify(data));
  },

  /** Remove config for a given room+theme */
  remove(liveId: number, theme: string) {
    localStorage.removeItem(`${liveId}_${theme}`);
  },
};
