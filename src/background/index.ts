import { headerAnalyzer } from './header-analyzer';
import { ipResolver } from './ip-resolver';
import { storage } from '../utils/storage';
import type { TabData, TechInfo } from '../types';

// Store IP by Tab ID
const tabIpCache = new Map<number, string>();
// Store Frameworks by Tab ID
const tabFrameworksCache = new Map<number, string[]>();

// Initialize Header Analysis
headerAnalyzer.startListening();

// Listen for IP address
chrome.webRequest.onResponseStarted.addListener(
    (details) => {
        if (details.type === 'main_frame' && details.ip) {
            tabIpCache.set(details.tabId, details.ip);
        }
    },
    { urls: ['<all_urls>'] }
);

// Listen for messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'FRAMEWORK_DETECTED' && sender.tab?.id) {
        const frameworks = message.payload as string[];
        // Merge with existing or set new
        const existing = tabFrameworksCache.get(sender.tab.id) || [];
        const combined = Array.from(new Set([...existing, ...frameworks]));
        tabFrameworksCache.set(sender.tab.id, combined);
        return;
    }

    if (message.type === 'GET_TAB_DATA') {
        handleGetTabData(message.tabId).then(sendResponse);
        return true; // Keep channel open for async response
    }

    if (message.type === 'CLEAR_CACHE') {
        handleClearCache(message.url).then(sendResponse);
        return true;
    }
});

async function handleClearCache(url?: string) {
    console.log('handleClearCache called with URL:', url);

    // 1. Clear Extension's Internal Cache
    await storage.clear();
    tabIpCache.clear();
    tabFrameworksCache.clear();
    console.log('Internal cache cleared');

    // 2. Clear Site Data (Cookies, Storage, etc.) if URL provided
    if (url) {
        try {
            const origin = new URL(url).origin;
            console.log('Clearing browsing data for origin:', origin);

            await chrome.browsingData.remove(
                {
                    origins: [origin]
                },
                {
                    cache: true,
                    cookies: true,
                    fileSystems: true,
                    indexedDB: true,
                    localStorage: true,
                    serviceWorkers: true,
                    cacheStorage: true
                }
            );
            console.log('Browsing data cleared successfully');
        } catch (e) {
            console.error('Failed to clear browsing data:', e);
        }
    }

    return { success: true };
}

async function handleGetTabData(tabId: number): Promise<TabData> {
    try {
        const ip = tabIpCache.get(tabId);
        const techFromHeaders = headerAnalyzer.getTechInfo(tabId);
        const frameworks = tabFrameworksCache.get(tabId) || [];

        let ipDetails = undefined;
        if (ip) {
            ipDetails = await ipResolver.getDetailsForIp(ip);
        }

        const techInfo: TechInfo = {
            frameworks,
            server: techFromHeaders?.server,
            headers: techFromHeaders?.headers
        };

        return {
            ipDetails,
            techInfo,
            isLoading: false
        };
    } catch (error: any) {
        return {
            isLoading: false,
            error: error.message || 'Unknown error'
        };
    }
}
