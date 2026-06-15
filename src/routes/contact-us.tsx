import { createFileRoute } from '@tanstack/react-router';

import { ContactUsContainer } from '#/containers/ContactUsContainer/ContactUsContainer';

export const Route = createFileRoute('/contact-us')({
	component: ContactUsContainer,
});
