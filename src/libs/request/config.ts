import { isString } from '#/utils/validators';

export type RequestBody = BodyInit | Record<string, unknown> | unknown[] | null | undefined;

export interface RequestOptions extends Omit<RequestInit, 'method' | 'body'> {
	headers?: Record<string, string>;
}

export interface UploadOptions extends RequestOptions {
	onProgress?: (progress: number) => void;
}

export enum ApiServer {
	SELF = 'SELF',
	CHATBOT_API = 'CHATBOT_API',
	WORDPRESS_API = 'WORDPRESS_API',
	FILE_SERVER_API = 'FILE_SERVER_API',
}

const BASE_API_URL: Record<ApiServer, string> = {
	[ApiServer.SELF]: String(process.env.NEXT_PUBLIC_HOST_URL),
	[ApiServer.CHATBOT_API]: String(process.env.NEXT_PUBLIC_BOT_SERVER_URL),
	[ApiServer.WORDPRESS_API]: String(process.env.NEXT_PUBLIC_BLOG_API_URL),
	[ApiServer.FILE_SERVER_API]: String(process.env.NEXT_PUBLIC_FS_URL),
};

export const getBaseUrl = (apiServer: ApiServer): string => BASE_API_URL[apiServer];

// ---------- Request building ----------

const DEFAULT_OPTIONS: RequestOptions = {
	// credentials: 'include',
	// next: { revalidate: 0 },
};

export function buildRequestOptions(customOptions?: RequestOptions): RequestOptions {
	return {
		...DEFAULT_OPTIONS,
		...customOptions,
		headers: {
			'Content-Type': 'application/json',
			...customOptions?.headers,
		},
	};
}

export function parseRequestBody(body: RequestBody): BodyInit | undefined {
	if (body == null) return undefined;
	if (body instanceof FormData || isString(body)) return body as BodyInit;
	return JSON.stringify(body);
}

export function logApiError(error: ApiError | unknown = {}) {
	const message =
		(error && typeof error === 'object' && 'errorMessage' in error && error.errorMessage) ||
		(error && typeof error === 'object' && 'message' in error && error.message) ||
		'An error occurred while processing your request';

	// Only show toast in browser environment
	if (typeof window !== 'undefined') {
		// toast.error(String(message));
		console.log(message);
		// throw new Error
	}
}
