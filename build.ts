#!/usr/bin/env bun
export { };


// Load environment variables
const API_BASE_URL = process.env.API_BASE_URL;

if (!API_BASE_URL) {
    console.error('Error: API_BASE_URL environment variable is not set');
    console.error('Please create a .env file with API_BASE_URL defined');
    process.exit(1);
}

// Define build configurations
const builds = [
    {
        entrypoint: './src/background/index.ts',
        outdir: './build/background',
    },
    {
        entrypoint: './src/popup/index.ts',
        outdir: './build/popup',
    },
    {
        entrypoint: './src/content/tech-scanner.ts',
        outdir: './build/content',
    },
];

// Build all entry points
for (const config of builds) {
    await Bun.build({
        entrypoints: [config.entrypoint],
        outdir: config.outdir,
        target: 'browser',
        define: {
            'process.env.API_BASE_URL': JSON.stringify(API_BASE_URL),
        },
    });
}

// Copy public files
await Bun.$`cp -r public/* build/`;
await Bun.$`cp src/popup/styles.css build/popup/`;

console.log('✓ Build completed successfully');
console.log(`  API_BASE_URL: ${API_BASE_URL}`);
