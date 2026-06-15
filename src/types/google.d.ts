// Ambient types for the Google Identity Services (GSI) client script.
interface GoogleCredentialResponse {
	credential: string;
}

interface GoogleIdConfiguration {
	client_id: string;
	auto_select?: boolean;
	cancel_on_tap_outside?: boolean;
	callback: (response: GoogleCredentialResponse) => void;
}

interface GoogleAccountsId {
	initialize: (config: GoogleIdConfiguration) => void;
	prompt: () => void;
	renderButton: (parent: HTMLElement, options: Record<string, unknown>) => void;
}

interface Window {
	google?: {
		accounts: {
			id: GoogleAccountsId;
		};
	};
}
