export const techDetector = {
    analyzeHeaders(headers: chrome.webRequest.HttpHeader[]): Record<string, string> {
        const tech: Record<string, string> = {};

        headers.forEach(header => {
            const name = header.name.toLowerCase();
            const value = header.value || '';

            if (name === 'server') {
                tech['Server'] = value;
            } else if (name === 'x-powered-by') {
                tech['Powered By'] = value;
            } else if (name === 'via') {
                tech['Via'] = value;
            } else if (name === 'cf-cache-status') {
                tech['CDN'] = 'Cloudflare';
            } else if (name === 'x-amz-cf-id') {
                tech['CDN'] = 'Amazon CloudFront';
            } else if (name === 'x-fastly-request-id') {
                tech['CDN'] = 'Fastly';
            }
        });

        return tech;
    }
};
