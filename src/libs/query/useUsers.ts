import { useQuery } from '@tanstack/react-query';

import { fetchUsers } from '#/apis/users';

export function useUsers() {
	return useQuery({
		queryKey: ['users'],
		queryFn: fetchUsers,
	});
}
