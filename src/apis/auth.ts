import { useMutation } from '@tanstack/react-query';

import { apiClient } from '#/apis/client';

interface EmailLoginPayload {
	email: string;
	password: string;
}

interface LoginResponse {
	token: string;
}

function loginWithEmail(payload: EmailLoginPayload): Promise<LoginResponse> {
	return apiClient<LoginResponse>('/auth/login', {
		method: 'POST',
		json: payload,
	});
}

// Exchanges the Google ID token (GSI credential JWT) for an app session.
function loginWithGoogle(credential: string): Promise<LoginResponse> {
	return apiClient<LoginResponse>('/auth/google', {
		method: 'POST',
		json: { credential },
	});
}

export function useEmailLoginMutation() {
	return useMutation({ mutationFn: loginWithEmail });
}

export function useGoogleLoginMutation() {
	return useMutation({ mutationFn: loginWithGoogle });
}
