import { createFileRoute } from '@tanstack/react-router';
import { HomeContainer } from '#/containers/HomeContainer/HomeContainer';

// Routes stay thin — they only map a URL to a container.
export const Route = createFileRoute('/')({ component: HomeContainer });
