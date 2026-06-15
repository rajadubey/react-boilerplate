import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

import { notifyError } from '#/store/notification.store';

export function createQueryClient() {
	return new QueryClient({
		// Every failed query or mutation surfaces in the global notifier.
		queryCache: new QueryCache({
			onError: (error) => notifyError(error.message),
		}),
		mutationCache: new MutationCache({
			onError: (error) => notifyError(error.message),
		}),
		defaultOptions: {
			queries: {
				staleTime: 60 * 1000,
				retry: 1,
				refetchOnWindowFocus: false,
			},
		},
	});
}
