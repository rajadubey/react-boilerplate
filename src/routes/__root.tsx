import { TanStackDevtools } from '@tanstack/react-devtools';
import type { QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';

import { Footer } from '#/components/organisms/Footer/Footer';
import { Header } from '#/components/organisms/Header/Header';
import { Notifier } from '#/components/organisms/Notifier/Notifier';
import mainScss from '../styles/main.scss?url';
import tailwindCss from '../styles/tailwind.css?url';

interface RouterContext {
	queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
	head: () => ({
		meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }, { title: 'ReactJS Boilerplate' }],
		links: [
			{ rel: 'stylesheet', href: tailwindCss },
			{ rel: 'stylesheet', href: mainScss },
		],
	}),
	shellComponent: RootDocument,
	component: RootLayout,
});

function RootLayout() {
	return (
		<div className="flex min-h-screen flex-col bg-background text-foreground">
			<Header />
			<div className="flex-1">
				<Outlet />
			</div>
			<Footer />
			<Notifier />
		</div>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* Apply persisted theme before first paint to avoid a light-mode flash */}
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: static theme bootstrap script
					dangerouslySetInnerHTML={{
						__html: `try{var t=JSON.parse(localStorage.getItem('theme'));if(t&&t.state&&t.state.theme==='dark')document.documentElement.classList.add('dark')}catch(e){}`,
					}}
				/>
				<HeadContent />
			</head>
			<body>
				{children}
				<TanStackDevtools
					config={{ position: 'bottom-right' }}
					plugins={[
						{
							name: 'TanStack Router',
							render: <TanStackRouterDevtoolsPanel />,
						},
						{ name: 'TanStack Query', render: <ReactQueryDevtoolsPanel /> },
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
