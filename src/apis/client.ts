import { config } from '#/config';

export class ApiError extends Error {
	constructor(
		message: string,
		public status: number,
	) {
		super(message);
		this.name = 'ApiError';
	}
}

// Thin fetch wrapper — every API call in src/apis goes through this so errors
// are normalized to ApiError and JSON handling stays in one place.
export async function apiClient<T>(path: string, options?: RequestInit & { json?: unknown }): Promise<T> {
	const { json, ...init } = options ?? {};
	const url = path.startsWith('http') ? path : `${config.apiBaseUrl}${path}`;

	const res = await fetch(url, {
		...init,
		headers: {
			...(json !== undefined && { 'Content-Type': 'application/json' }),
			...init.headers,
		},
		...(json !== undefined && { body: JSON.stringify(json) }),
	});

	if (!res.ok) {
		throw new ApiError(`Request failed: ${init.method ?? 'GET'} ${path}`, res.status);
	}
	return res.status === 204 ? (undefined as T) : res.json();
}
