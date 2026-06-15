export function AboutUsContainer() {
	return (
		<main className="mx-auto max-w-3xl p-8">
			<h1 className="text-3xl font-bold text-foreground">About Us</h1>
			<p className="mt-2 text-muted-foreground">We build modern web applications with a focus on performance and developer experience.</p>

			<section className="mt-8 grid gap-4 sm:grid-cols-3">
				{[
					{ title: 'Our Mission', body: 'Ship great software, fast.' },
					{
						title: 'Our Team',
						body: 'A small group of engineers and designers.',
					},
					{
						title: 'Our Stack',
						body: 'React, TanStack, Tailwind and friends.',
					},
				].map((item) => (
					<div key={item.title} className="rounded-card border border-border p-4">
						<h2 className="font-semibold text-foreground">{item.title}</h2>
						<p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
					</div>
				))}
			</section>
		</main>
	);
}
