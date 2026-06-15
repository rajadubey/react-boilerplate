import { Link } from '@tanstack/react-router';

import { NAV_LINKS } from '#/constants';

export function Footer() {
	return (
		<footer className="border-t border-border bg-background px-6 py-8">
			<div className="mx-auto flex max-w-5xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
				<p className="text-sm text-muted-foreground">© {new Date().getFullYear()} ReactJS Boilerplate. All rights reserved.</p>
				<nav className="flex flex-wrap items-center gap-x-4 gap-y-2">
					{NAV_LINKS.map((link) => (
						<Link key={link.to} to={link.to} className="text-sm text-muted-foreground transition hover:text-foreground">
							{link.label}
						</Link>
					))}
				</nav>
			</div>
		</footer>
	);
}
