import { techDetector } from '../utils/tech-detector';

// Store tech info by Tab ID
const tabTechCache = new Map<number, { server?: string, headers?: Record<string, string> }>();

export const headerAnalyzer = {
    startListening() {
        chrome.webRequest.onHeadersReceived.addListener(
            (details) => {
                if (details.type === 'main_frame' && details.responseHeaders) {
                    const tech = techDetector.analyzeHeaders(details.responseHeaders);

                    // Store raw headers for detailed view
                    const headersMap: Record<string, string> = {};
                    details.responseHeaders.forEach(h => {
                        if (h.name && h.value) headersMap[h.name] = h.value;
                    });

                    tabTechCache.set(details.tabId, {
                        server: tech['Server'],
                        headers: headersMap
                    });
                }
            },
            { urls: ['<all_urls>'] },
            ['responseHeaders']
        );
    },

    getTechInfo(tabId: number) {
        return tabTechCache.get(tabId);
    }
};
