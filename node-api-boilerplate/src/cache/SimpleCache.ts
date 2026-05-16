class SimpleCache {
  private store: Map<string, { data: unknown; expiresAt: number }> = new Map();

  get(key: string): unknown | null {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return entry.data;
  }

  set(key: string, data: unknown, ttlMs: number): void {
    this.store.set(key, { data, expiresAt: Date.now() + ttlMs });
  }

  invalidateAll(): void {
    this.store.clear();
  }
}

export const pokemonCache = new SimpleCache();
