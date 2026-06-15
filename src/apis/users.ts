import { apiClient } from '#/apis/client';
import type { User } from '#/types';

export function fetchUsers(): Promise<User[]> {
	return apiClient<User[]>('https://jsonplaceholder.typicode.com/users');
}
