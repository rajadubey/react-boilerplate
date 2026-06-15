import { useState } from 'react';

import { useEmailLoginMutation, useGoogleLoginMutation } from '#/apis/auth';
import { Button } from '#/components/atoms/Button/Button';
import { FormField } from '#/components/molecules/FormField/FormField';
import { config } from '#/config';
import { useGoogleLogin } from '#/utils/googleAuth';

export function LoginContainer() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState<string>();

	const emailLogin = useEmailLoginMutation();
	const googleLogin = useGoogleLoginMutation();

	const googleButtonRef = useGoogleLogin((credential) => {
		googleLogin.mutate(credential);
	});

	function handleEmailLogin(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError(undefined);
		if (!email || !password) {
			setError('Email and password are required.');
			return;
		}
		emailLogin.mutate({ email, password });
	}

	return (
		<main className="mx-auto flex max-w-md flex-col p-8">
			<h1 className="text-3xl font-bold text-foreground">Sign in</h1>
			<p className="mt-2 text-muted-foreground">Welcome back. Please enter your details.</p>

			<form onSubmit={handleEmailLogin} className="mt-6 flex flex-col gap-4">
				<FormField
					id="login-email"
					label="Email"
					name="email"
					type="email"
					autoComplete="email"
					required
					value={email}
					onChange={(e) => setEmail(e.target.value)}
				/>
				<FormField
					id="login-password"
					label="Password"
					name="password"
					type="password"
					autoComplete="current-password"
					required
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					error={error}
				/>
				<Button type="submit">Sign in</Button>
			</form>

			<div className="my-6 flex items-center gap-3">
				<span className="h-px flex-1 bg-border" />
				<span className="text-sm text-muted-foreground">or</span>
				<span className="h-px flex-1 bg-border" />
			</div>

			<div className="flex items-center justify-center gap-3">
				<div ref={googleButtonRef} />
				{googleLogin.isPending && <p className="text-sm text-muted-foreground">Signing in…</p>}
			</div>
			{!config.googleClientId && <p className="mt-2 text-center text-sm text-muted-foreground">Set VITE_GOOGLE_CLIENT_ID to enable Google sign-in.</p>}
		</main>
	);
}
