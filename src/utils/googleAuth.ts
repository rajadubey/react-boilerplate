import { useEffect, useRef } from 'react';

import { config } from '#/config';
import { GOOGLE_BUTTON_OPTIONS, GSI_SCRIPT_SRC } from '#/constants';
import { loadScript } from '#/utils/loadScript';

// GSI must only be initialized once per page load — repeated initialize() calls
// trigger GSI_LOGGER warnings and only the last instance wins. The active
// credential callback lives here so re-mounts just swap the handler.
let gsiInitialized = false;
let activeCredentialCallback: (credential: string) => void = () => {};

// Renders the official Google sign-in button into the returned ref's element
// and invokes onCredential with the ID token (JWT) after a successful login.
export function useGoogleLogin(onCredential: (credential: string) => void) {
	const buttonRef = useRef<HTMLDivElement>(null);
	const callbackRef = useRef(onCredential);
	callbackRef.current = onCredential;

	useEffect(() => {
		if (!config.googleClientId) return;

		activeCredentialCallback = (credential) => callbackRef.current(credential);

		let cancelled = false;
		loadScript(GSI_SCRIPT_SRC).then(() => {
			if (cancelled || !window.google || !buttonRef.current) return;
			if (!gsiInitialized) {
				gsiInitialized = true;
				window.google.accounts.id.initialize({
					client_id: config.googleClientId as string,
					auto_select: true,
					cancel_on_tap_outside: false,
					callback: (response) => activeCredentialCallback(response.credential),
				});
			}
			window.google.accounts.id.renderButton(buttonRef.current, {
				...GOOGLE_BUTTON_OPTIONS,
			});
			window.google.accounts.id.prompt();
		});
		return () => {
			cancelled = true;
		};
	}, []);

	return buttonRef;
}
