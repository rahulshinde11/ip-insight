import type { TabData } from '../types';

// UI Elements
const els = {
    hostname: document.getElementById('hostname')!,
    ip: document.getElementById('ip-address')!,
    location: document.getElementById('location')!,
    asn: document.getElementById('asn')!,
    techTags: document.getElementById('tech-tags')!,
    mainContent: document.getElementById('main-content')!,
    loadingView: document.getElementById('loading-view')!,
    errorView: document.getElementById('error-view')!,
    toggleDetailsBtn: document.getElementById('toggle-details')!,
    detailsView: document.getElementById('details-view')!,
    headersContent: document.getElementById('headers-content')!,
    rawJson: document.getElementById('raw-json')!,
    clearCacheBtn: document.getElementById('clear-cache')!
};

async function init() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

        if (!tab?.id || !tab.url) {
            showError('No active tab found.');
            return;
        }

        const url = new URL(tab.url);
        els.hostname.textContent = url.hostname;

        // Request data from background
        const response = await chrome.runtime.sendMessage({ type: 'GET_TAB_DATA', tabId: tab.id }) as TabData;

        if (response.error) {
            showError(response.error);
            return;
        }

        if (response.isLoading) {
            // Should not happen with current sync/await logic but handle anyway
            return;
        }

        render(response);

    } catch (err: any) {
        showError(err.message || 'Failed to load data');
    }
}

function render(data: TabData) {
    els.loadingView.classList.add('hidden');
    els.mainContent.classList.remove('hidden');

    if (data.ipDetails) {
        els.ip.textContent = data.ipDetails.ip;
        els.location.textContent = `${data.ipDetails.city_name}, ${data.ipDetails.country_name}`;
        els.asn.textContent = `${data.ipDetails.asn_name} (AS${data.ipDetails.asn})`;

        els.rawJson.textContent = JSON.stringify(data.ipDetails, null, 2);
    } else {
        els.ip.textContent = 'Not Found';
        els.location.textContent = '-';
        els.asn.textContent = '-';
    }

    // Render Tech Tags
    els.techTags.innerHTML = '';
    const techs = new Set<string>();

    if (data.techInfo?.server) techs.add(data.techInfo.server);
    data.techInfo?.frameworks.forEach(f => techs.add(f));

    techs.forEach(tech => {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = tech;
        els.techTags.appendChild(tag);
    });

    if (techs.size === 0) {
        els.techTags.textContent = 'None detected';
        els.techTags.style.fontSize = '12px';
        els.techTags.style.color = 'var(--text-secondary)';
    }

    // Render Headers
    if (data.techInfo?.headers) {
        els.headersContent.textContent = JSON.stringify(data.techInfo.headers, null, 2);
    }
}

function showError(msg: string) {
    els.loadingView.classList.add('hidden');
    els.errorView.textContent = msg;
    els.errorView.classList.remove('hidden');
}

// Event Listeners
els.toggleDetailsBtn.addEventListener('click', () => {
    els.detailsView.classList.toggle('hidden');
    const isHidden = els.detailsView.classList.contains('hidden');
    els.toggleDetailsBtn.textContent = isHidden ? 'Show Detailed Info' : 'Hide Detailed Info';
});

els.clearCacheBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url) return;

    if (confirm(`Are you sure you want to clear ALL data (Cookies, Storage, Cache) for ${new URL(tab.url).hostname}?`)) {
        await chrome.runtime.sendMessage({ type: 'CLEAR_CACHE', url: tab.url });
        window.location.reload();
        chrome.tabs.reload(tab.id!);
    }
});

// Start
init();
