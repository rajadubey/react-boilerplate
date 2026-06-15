import { createFileRoute } from '@tanstack/react-router';

import { AboutUsContainer } from '#/containers/AboutUsContainer/AboutUsContainer';

export const Route = createFileRoute('/about-us')({
	component: AboutUsContainer,
});
