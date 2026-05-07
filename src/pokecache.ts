export interface CacheEntry<T> {
    createdAt: number;
    val: T;
}

export class Cache {
    private cache = new Map<string, CacheEntry<any>>();
    private reapIntervalId: NodeJS.Timeout | undefined = undefined;
    private interval: number;

    constructor(interval: number) {
        this.interval = interval;
        this.startReapLoop();
    }

    add<T>(key: string, value: T) {
        const entry: CacheEntry<T> = {
            createdAt: Date.now(),
            val: value,
        };
        this.cache.set(key, entry);
    }

    get<T>(key: string) {
        const entry = this.cache.get(key);
        if (entry !== undefined) {
            return entry.val as T;
        }
        return undefined;
    }

    private startReapLoop() {
        this.reapIntervalId = setInterval(() => {
            this.reap();
        }, this.interval);
    }

    private reap() {
        const now = Date.now();
        for (const [key, entry] of this.cache) {
            if (now - entry.createdAt > this.interval) {
                this.cache.delete(key);
            }
        }
    }

    stopReapLoop() {
        if (this.reapIntervalId) {
            clearInterval(this.reapIntervalId);
            this.reapIntervalId = undefined;
        }
    }
}