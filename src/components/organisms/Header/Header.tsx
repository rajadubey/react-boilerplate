import { Link } from '@tanstack/react-router';
import { Moon, Sun } from 'lucide-react';
import { Button } from '#/components/atoms/Button/Button';
import { useThemeStore } from '#/store';

export function Header() {
	const theme = useThemeStore((s) => s.theme);
	const toggleTheme = useThemeStore((s) => s.toggleTheme);

	return (
		<header className="flex items-center justify-between border-b border-border bg-background px-6 py-3">
			<Link to="/" className="text-lg font-semibold text-foreground">
				ReactJS Boilerplate
			</Link>
			<nav className="flex items-center gap-2">
				<Button variant="ghost" onClick={toggleTheme} aria-label="Toggle theme">
					{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
				</Button>
			</nav>
		</header>
	);
}
