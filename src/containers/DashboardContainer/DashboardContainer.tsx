import { useUsers } from '#/libs/query';

const stats = [
	{ label: 'Total Users', value: '1,248' },
	{ label: 'Active Sessions', value: '87' },
	{ label: 'Revenue', value: '$12.4k' },
	{ label: 'Conversion', value: '3.2%' },
];

export function DashboardContainer() {
	const { data: users, isPending, isError } = useUsers();

	return (
		<main className="mx-auto max-w-5xl p-8">
			<h1 className="text-3xl font-bold text-foreground">Dashboard</h1>

			<section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{stats.map((stat) => (
					<div key={stat.label} className="rounded-card border border-border p-4">
						<p className="text-sm text-muted-foreground">{stat.label}</p>
						<p className="mt-1 text-2xl font-semibold text-foreground">{stat.value}</p>
					</div>
				))}
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-foreground">Recent Users</h2>
				{isPending && <p className="mt-3 text-muted-foreground">Loading users…</p>}
				{isError && <p className="mt-3 text-red-500">Failed to load users.</p>}
				{users && (
					<ul className="mt-3 divide-y divide-border rounded-card border border-border">
						{users.map((user) => (
							<li key={user.id} className="flex items-center justify-between px-4 py-3">
								<div>
									<p className="font-medium text-foreground">{user.name}</p>
									<p className="text-sm text-muted-foreground">{user.email}</p>
								</div>
							</li>
						))}
					</ul>
				)}
			</section>
		</main>
	);
}
