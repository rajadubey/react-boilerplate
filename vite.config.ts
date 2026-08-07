import tailwindcss from '@tailwindcss/vite';
import { devtools } from '@tanstack/devtools-vite';

import { tanstackStart } from '@tanstack/react-start/plugin/vite';

import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const config = defineConfig({
	// Set by the sandbox bootstrap to the proxy path this preview is mounted under (e.g.
	// "/preview/42/"), so Vite emits asset/module URLs that stay under the proxy instead of
	// resolving to the host root.
	base: process.env.VITE_BASE || '/',
	resolve: { tsconfigPaths: true },
	plugins: [devtools(), tailwindcss(), tanstackStart({ spa: { enabled: true } }), viteReact()],
});

export default config;
