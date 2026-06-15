// Centralized runtime configuration. All environment access lives here so the
// rest of the codebase never touches import.meta.env directly.
export const config = {
	appName: 'ReactJS Boilerplate',
	googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined,
	apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '',
	isDev: import.meta.env.DEV,
	isProd: import.meta.env.PROD,
} as const;
