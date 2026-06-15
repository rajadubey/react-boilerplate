export const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean';

export const isString = (value: unknown): value is string => typeof value === 'string';

export const isNumber = (value: unknown): value is number => typeof value === 'number';

export const isFunction = (value: unknown) => typeof value === 'function';

export const isNil = (value: unknown): value is null | undefined => value === null || value === undefined;

export const isDigitsOnly = (value: string) => /^[0-9]*$/.test(value);

export const isInteger = (value: string | number) => Number.isInteger(typeof value === 'string' ? Number(value) : value);

export const isNonEmptyString = (value: unknown): value is string => typeof value === 'string' && value !== '';

// null/undefined, '' (or whitespace-only), [], {} — all count as empty
export const isEmpty = (value: unknown): boolean => {
	if (isNil(value)) return true;
	if (isString(value)) return value.trim() === '';
	if (Array.isArray(value)) return value.length === 0;
	if (value instanceof Set || value instanceof Map) return value.size === 0;
	if (typeof value === 'object') return Object.keys(value).length === 0;
	return false; // numbers, booleans, functions are never "empty"
};

export const isObject = (value: unknown): value is object => typeof value === 'object' && value !== null && !Array.isArray(value);

export const isValidDate = (d: unknown): d is Date => d instanceof Date && !Number.isNaN(d.getTime());

export const getValIfString = (val: unknown) => (isString(val) ? val : null);

export const isEqual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
