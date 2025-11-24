# IP Insight Extension

**IP Insight** is a browser extension that analyzes the remote IP, headers, and technology stack of the current website you are visiting. It provides instant insights into the hosting infrastructure and frontend technologies used by any site.

## Features

*   **IP & Geolocation**: Displays the resolved IP address, country, region, and city.
*   **ISP & ASN**: Identifies the Internet Service Provider and Autonomous System Number.
*   **Tech Stack Detection**:
    *   **Server**: Detects web servers (e.g., Nginx, Apache) and CDNs (e.g., Cloudflare, Fastly) from response headers.
    *   **Frontend**: Detects frontend frameworks (e.g., React, Vue, Angular, Svelte) by analyzing the page content.
*   **Detailed View**: Inspect raw JSON data and response headers.
*   **Privacy Focused**: Runs locally in your browser. IP details are fetched via an external IP geolocation API.

## Installation

### Prerequisites

*   [Bun](https://bun.sh/) (v1.0 or later)

### Build Instructions

1.  **Clone the repository** (if you haven't already).
2.  **Install dependencies**:
    ```bash
    bun install
    ```
3.  **Configure environment variables**:
    Create a `.env` file in the project root:
    ```bash
    API_BASE_URL=https://your-api-domain.com
    ```
4.  **Build the extension**:
    ```bash
    bun run build
    ```
    This will create a `build/` directory containing the compiled extension.

### Loading in Chrome

1.  Open Chrome and navigate to `chrome://extensions`.
2.  Enable **Developer mode** (toggle in the top right corner).
3.  Click **Load unpacked**.
4.  Select the `build` directory from this project.
5.  The **IP Insight** icon should appear in your toolbar.

## Development

*   **Watch Mode**: Run `bun run watch` to automatically rebuild when source files change.
*   **Folder Structure**:
    *   `src/background`: Service worker for IP resolution and header analysis.
    *   `src/content`: Content scripts for DOM-based tech detection.
    *   `src/popup`: UI logic and styles.
    *   `src/utils`: Shared utilities (API client, storage, etc.).

## License

MIT
