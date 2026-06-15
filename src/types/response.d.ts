interface ApiError {
	errorMessage?: string;
	message?: string;
	[key: string]: unknown;
}

interface ApiResponse<T> {
	success: boolean;
	errorMessage: string | null;
	errorCode: string | null;
	meta: unknown | null;
	data: T;
	status: number;
}

type StringMap = Record<string, string>;

interface Query {
	pageNumber?: number;
	pageSize?: number;
	sort?: string;
	filter?: Record<string, (string | number)[]>;
	[key: string]: string | number | (string | number)[] | Record<string, string[]> | undefined;
}

interface Pageable<T> {
	content?: T[];
	number: number;
	size: number;
	totalPages: number;
	numberOfElements: number;
	totalElements: number;
	previousPage: boolean;
	sort: string;
}

interface PageInfo {
	protocol: string;
	host: string;
	domain: string;
	path: string;
	fullUrl: string;
	query: Query;
	isApp: boolean;
	isMSite: boolean;
	referer: string;
	userAgent: string;
	pageName: string;
	prevPageName: string;
}
