import { createFileRoute } from '@tanstack/react-router';

import { LoginContainer } from '#/containers/LoginContainer/LoginContainer';

export const Route = createFileRoute('/login')({ component: LoginContainer });
