import { Button } from '#/components/atoms/Button/Button';
import { useUsers } from '#/libs/query';

// Containers hold data-fetching / state logic and compose presentational components.
export function HomeContainer() {
	const { data: users, isPending, isError, refetch } = useUsers();

	return (
		<main className="mx-auto max-w-3xl p-8">
			<h1 className="text-3xl font-bold text-foreground">Welcome to TanStack Start</h1>
			<p className="mt-2 text-muted-foreground">Example container using React Query + atomic components.</p>

			<div className="mt-6">
				<Button onClick={() => refetch()}>Refetch users</Button>
			</div>

			<section className="mt-6">
				{isPending && <p className="text-muted-foreground">Loading users…</p>}
				{isError && <p className="text-red-500">Failed to load users.</p>}
				{users && (
					<ul className="divide-y divide-border rounded-card border border-border">
						{users.map((user) => (
							<li key={user.id} className="px-4 py-3">
								<p className="font-medium text-foreground">{user.name}</p>
								<p className="text-sm text-muted-foreground">{user.email}</p>
							</li>
						))}
					</ul>
				)}
			</section>
		</main>
	);
}
