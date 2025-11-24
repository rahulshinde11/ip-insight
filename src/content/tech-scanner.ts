// Content script to detect frontend frameworks
// This runs in the context of the page

function detectFrameworks() {
    const frameworks: string[] = [];

    // Check for global variables
    if ((window as any).React || document.querySelector('[data-reactroot], [data-reactid]')) {
        frameworks.push('React');
    }
    if ((window as any).Vue || document.querySelector('[data-v-app]')) {
        frameworks.push('Vue.js');
    }
    if ((window as any).angular || document.querySelector('.ng-scope, [ng-version]')) {
        frameworks.push('Angular');
    }
    if ((window as any).Svelte || document.querySelector('.svelte-')) {
        frameworks.push('Svelte');
    }
    if ((window as any).Backbone) {
        frameworks.push('Backbone.js');
    }
    if ((window as any).jQuery) {
        frameworks.push('jQuery');
    }

    // Send results to background
    if (frameworks.length > 0) {
        chrome.runtime.sendMessage({
            type: 'FRAMEWORK_DETECTED',
            payload: frameworks
        });
    }
}

// Run detection when idle
requestIdleCallback(detectFrameworks);
