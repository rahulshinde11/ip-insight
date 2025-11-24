import { apiClient } from '../utils/api-client';
import { storage } from '../utils/storage';
import type { IpDetails } from '../types';

export const ipResolver = {
    async resolve(hostname: string): Promise<IpDetails | null> {
        // 1. DNS Resolve to get IP
        // Note: chrome.dns.resolve is not always available or stable in all contexts.
        // We might need to rely on a third-party DNS over HTTPS if chrome.dns fails, 
        // but for now let's try to use the Hosthub API which takes an IP.
        // Wait, Hosthub API takes an IP. We need the IP of the hostname.
        // Chrome extension API doesn't give direct access to the resolved IP of the main frame easily
        // unless we use webRequest.onResponseStarted and check `ip` property (if available in V3).
        // In V3, `onResponseStarted` details object has `ip` property.
        return null; // Placeholder, logic will be in main background index
    },

    async getDetailsForIp(ip: string): Promise<IpDetails> {
        // Check cache
        const cached = await storage.getIpDetails(ip);
        if (cached) return cached;

        // Fetch API
        const details = await apiClient.getIpDetails(ip);

        // Cache result
        await storage.setIpDetails(ip, details);

        return details;
    }
};
