// App-wide static constants. Environment-dependent values belong in config.ts.
export const GSI_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

export const GOOGLE_BUTTON_OPTIONS = {
	theme: 'outline',
	size: 'large',
	width: 320,
} as const;

export const NAV_LINKS = [
	{ label: 'Home', to: '/' },
	{ label: 'About Us', to: '/about-us' },
	{ label: 'Contact Us', to: '/contact-us' },
	{ label: 'Dashboard', to: '/dashboard' },
	{ label: 'Login', to: '/login' },
] as const;
