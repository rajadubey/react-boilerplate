/** biome-ignore-all lint/suspicious/noExplicitAny: migration pending, TODO */
/** biome-ignore-all lint/complexity/noStaticOnlyClass: migration pending, TODO */
import { ApiServer, buildRequestOptions, getBaseUrl, logApiError, parseRequestBody, type RequestBody, type RequestOptions, type UploadOptions } from './config';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

const DEFAULT_API_SERVER = ApiServer.SELF;

export class Api {
	// ---------- Public API ----------

	static get<T>(url: string, options?: RequestOptions, baseApi = DEFAULT_API_SERVER): Promise<T> {
		return Api.sendRequest<T>('GET', url, { options, baseApi });
	}

	static post<T>(url: string, payload?: RequestBody, options?: RequestOptions, baseApi = DEFAULT_API_SERVER): Promise<T> {
		return Api.sendRequest<T>('POST', url, { payload, options, baseApi });
	}

	static put<T>(url: string, payload?: RequestBody, options?: RequestOptions, baseApi = DEFAULT_API_SERVER): Promise<T> {
		return Api.sendRequest<T>('PUT', url, { payload, options, baseApi });
	}

	static patch<T>(url: string, payload?: RequestBody, options?: RequestOptions, baseApi = DEFAULT_API_SERVER): Promise<T> {
		return Api.sendRequest<T>('PATCH', url, { payload, options, baseApi });
	}

	static delete<T>(url: string, options?: RequestOptions, baseApi = DEFAULT_API_SERVER): Promise<T> {
		return Api.sendRequest<T>('DELETE', url, { options, baseApi });
	}

	static upload<T>(url: string, files: File[], options?: UploadOptions, baseApi = DEFAULT_API_SERVER): Promise<T> {
		return Api.sendUpload<T>(getBaseUrl(baseApi) + url, files, options);
	}

	// ---------- Core request ----------

	private static async sendRequest<T>(
		method: HttpMethod,
		url: string,
		{ payload, options, baseApi = DEFAULT_API_SERVER }: { payload?: RequestBody; options?: RequestOptions; baseApi?: ApiServer },
	): Promise<T> {
		const apiUrl = getBaseUrl(baseApi) + url;
		const requestOptions = buildRequestOptions(options);
		const startTime = performance.now();

		const response = await fetch(apiUrl, {
			...requestOptions,
			method,
			body: parseRequestBody(payload),
		});

		const data = await Api.parseResponse(method, apiUrl, response);

		if (!response.ok) {
			const duration = Math.round(performance.now() - startTime);
			console.error(`[${method} API][${response.status}]: ${apiUrl} - ${duration}ms`, data);
			logApiError(data);
			Api.handleUnauthorizedResponse(response);
		}
		return data;
	}

	private static async parseResponse(method: HttpMethod, apiUrl: string, response: Response): Promise<any> {
		if (response.status === 204) return null;

		const isJson = response.headers.get('content-type')?.includes('application/json');
		if (!isJson) return response.text();

		try {
			return await response.json();
		} catch {
			console.warn(`[${method} API]: Invalid JSON from ${apiUrl}`);
			return null;
		}
	}

	// ---------- File upload (XHR for progress support) ----------

	private static sendUpload<T>(apiUrl: string, files: File[], options?: UploadOptions): Promise<T> {
		const formData = new FormData();
		files.forEach((file) => {
			formData.append('file', file);
		});

		// Let the browser set the multipart Content-Type (with boundary) itself
		const { 'Content-Type': _omitted, ...headers } = buildRequestOptions(options).headers ?? {};

		return new Promise<T>((resolve, reject) => {
			const xhr = new XMLHttpRequest();
			xhr.open('POST', apiUrl, true);
			xhr.withCredentials = true;

			Object.entries(headers).forEach(([key, value]) => {
				if (value) xhr.setRequestHeader(key, value);
			});

			if (options?.onProgress) {
				xhr.upload.addEventListener('progress', (event) => {
					if (event.lengthComputable) {
						options.onProgress?.(Math.round((event.loaded / event.total) * 100));
					}
				});
			}

			xhr.addEventListener('load', () => {
				if (xhr.status < 200 || xhr.status >= 300) {
					reject(new Error(`HTTP error! status: ${xhr.status}:[${apiUrl}]`));
					return;
				}
				try {
					resolve(JSON.parse(xhr.responseText) as T);
				} catch {
					reject(new Error('Failed to parse response'));
				}
			});

			xhr.addEventListener('error', () => reject(new Error(Api.getUploadErrorMessage(xhr))));

			xhr.send(formData);
		});
	}

	private static getUploadErrorMessage(xhr: XMLHttpRequest): string {
		if (!navigator.onLine) {
			return 'No internet connection. Please check your network settings.';
		}
		if (xhr.status === 0) {
			return 'Connection refused or blocked. The server might be down, the URL is incorrect, or the request was blocked by CORS.';
		}
		return 'Network error occurred';
	}

	private static handleUnauthorizedResponse(response: Response) {
		try {
			if (response.status === 401) {
				window.location.href = '/login';
			} else {
				throw response;
			}
		} catch (error) {
			console.error('Error handling unauthorized response:', error);
			throw response;
		}
	}
}
