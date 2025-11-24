import type { IpDetails } from '../types';

const CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

interface CacheEntry {
    data: IpDetails;
    timestamp: number;
}

export const storage = {
    async getIpDetails(ip: string): Promise<IpDetails | null> {
        try {
            const result = await chrome.storage.local.get(ip);
            const entry = result[ip] as CacheEntry | undefined;

            if (entry && Date.now() - entry.timestamp < CACHE_DURATION_MS) {
                return entry.data;
            }
            return null;
        } catch (error) {
            console.error('Storage get error:', error);
            return null;
        }
    },

    async setIpDetails(ip: string, data: IpDetails): Promise<void> {
        try {
            const entry: CacheEntry = {
                data,
                timestamp: Date.now(),
            };
            await chrome.storage.local.set({ [ip]: entry });
        } catch (error) {
            console.error('Storage set error:', error);
        }
    },

    async clear(): Promise<void> {
        await chrome.storage.local.clear();
    }
};
