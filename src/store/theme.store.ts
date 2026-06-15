import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme } from '#/types';

interface ThemeState {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	toggleTheme: () => void;
}

function applyTheme(theme: Theme) {
	if (typeof document !== 'undefined') {
		document.documentElement.classList.toggle('dark', theme === 'dark');
	}
}

export const useThemeStore = create<ThemeState>()(
	persist(
		(set, get) => ({
			theme: 'light',
			setTheme: (theme) => {
				applyTheme(theme);
				set({ theme });
			},
			toggleTheme: () => get().setTheme(get().theme === 'dark' ? 'light' : 'dark'),
		}),
		{
			name: 'theme',
			onRehydrateStorage: () => (state) => {
				if (state) applyTheme(state.theme);
			},
		},
	),
);
