# Project Context: IP Insight Extension

## Overview
**IP Insight** is a Chrome Extension (Manifest V3) designed to analyze the infrastructure and technology stack of the website currently being visited. It provides real-time details about the server's IP, geolocation, ISP/ASN, and detects the underlying technologies (web servers, CDNs, frontend frameworks).

## Tech Stack
*   **Build System**: [Bun](https://bun.sh/) (Used for bundling TypeScript and managing dependencies).
*   **Language**: TypeScript (Strict mode enabled).
*   **Extension Standard**: Chrome Manifest V3.
*   **UI**: Vanilla HTML/CSS/TypeScript (No heavy frameworks like React/Vue to keep the extension lightweight).
*   **External API**: External IP geolocation API for IP and ASN data (configured via environment variable).

## Architecture

### 1. Directory Structure
*   `src/background/`: **Service Worker**.
    *   Handles `chrome.webRequest` to capture response headers (`Server`, `Via`, `X-Powered-By`).
    *   Manages data caching and coordination between components.
*   `src/content/`: **Content Scripts**.
    *   `tech-scanner.ts`: Injected into the page to detect frontend frameworks (React, Vue, Angular, etc.) by inspecting `window` objects and DOM attributes.
*   `src/popup/`: **User Interface**.
    *   Displays the gathered data.
    *   Communicates with the background script via `chrome.runtime.sendMessage`.
*   `src/utils/`: **Shared Logic**.
    *   `api-client.ts`: Handles HTTP requests to Hosthub.
    *   `storage.ts`: Wrapper around `chrome.storage.local` with TTL support.
    *   `tech-detector.ts`: Logic to parse headers.

### 2. Data Flow
1.  **User navigates to a URL**.
2.  **Background Script**:
    *   Intercepts headers via `onHeadersReceived`.
    *   Extracts server/CDN info.
    *   Captures the IP address of the main frame.
3.  **Content Script**:
    *   Runs on the page (idle time).
    *   Detects frontend frameworks.
    *   Sends `FRAMEWORK_DETECTED` message to Background.
4.  **User opens Popup**:
    *   Popup requests data (`GET_TAB_DATA`) from Background.
    *   Background checks cache for IP details.
    *   If not cached, Background calls Hosthub API.
    *   Background returns aggregated data (IP details + Tech info) to Popup.

### 3. Key Features & Constraints
*   **Manifest V3**: Uses a Service Worker, so no persistent background pages. State is managed in memory (maps) or `chrome.storage`.
*   **Caching**: API responses are cached in `chrome.storage.local` for 24 hours to avoid hitting API rate limits.
*   **Rate Limiting**: The app handles HTTP 429 errors gracefully.
*   **Cross-Browser**: Currently built for Chrome, but designed with Firefox compatibility in mind (using standard APIs where possible).

## Development
*   **Environment Variables**: Create a `.env` file with `API_BASE_URL` set to your API endpoint.
*   **Build Command**: `bun run build` (Bundles files to `build/`).
*   **Watch Command**: `bun run watch`.
*   **Linting/Formatting**: Standard TypeScript configuration.
