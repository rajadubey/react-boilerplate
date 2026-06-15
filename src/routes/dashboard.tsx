import { createFileRoute } from '@tanstack/react-router';

import { DashboardContainer } from '#/containers/DashboardContainer/DashboardContainer';

export const Route = createFileRoute('/dashboard')({
	component: DashboardContainer,
});
