import { useState } from 'react';

import { Button } from '#/components/atoms/Button/Button';
import { FormField } from '#/components/molecules/FormField/FormField';

export function ContactUsContainer() {
	const [submitted, setSubmitted] = useState(false);

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		// TODO: wire up to a contact API mutation
		setSubmitted(true);
	}

	return (
		<main className="mx-auto max-w-3xl p-8">
			<h1 className="text-3xl font-bold text-foreground">Contact Us</h1>
			<p className="mt-2 text-muted-foreground">Have a question? Send us a message and we&apos;ll get back to you.</p>

			{submitted ? (
				<p className="mt-6 rounded-md border border-border bg-muted px-4 py-3 text-foreground">Thanks for reaching out — we&apos;ll be in touch soon.</p>
			) : (
				<form onSubmit={handleSubmit} className="mt-6 flex max-w-md flex-col gap-4">
					<FormField id="contact-name" label="Name" name="name" required />
					<FormField id="contact-email" label="Email" name="email" type="email" required />
					<div className="flex flex-col gap-1.5">
						<label htmlFor="contact-message" className="text-sm font-medium text-foreground">
							Message
						</label>
						<textarea
							id="contact-message"
							name="message"
							rows={5}
							required
							className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary"
						/>
					</div>
					<Button type="submit">Send message</Button>
				</form>
			)}
		</main>
	);
}
