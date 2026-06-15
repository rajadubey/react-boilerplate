import { X } from 'lucide-react';

import { useNotificationStore } from '#/store/notification.store';

const typeClasses = {
	error: 'border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-400',
	success: 'border-green-500/40 bg-green-500/10 text-green-600 dark:text-green-400',
	info: 'border-border bg-muted text-foreground',
} as const;

// Global toast stack — renders notifications from the notification store.
export function Notifier() {
	const notifications = useNotificationStore((s) => s.notifications);
	const dismiss = useNotificationStore((s) => s.dismiss);

	if (notifications.length === 0) return null;

	return (
		<div className="fixed top-4 right-4 z-50 flex w-80 flex-col gap-2">
			{notifications.map((notification) => (
				<div
					key={notification.id}
					role="alert"
					className={`flex items-start justify-between gap-3 rounded-md border px-4 py-3 text-sm shadow-lg ${typeClasses[notification.type]}`}
				>
					<p>{notification.message}</p>
					<button
						type="button"
						aria-label="Dismiss notification"
						onClick={() => dismiss(notification.id)}
						className="shrink-0 opacity-70 transition hover:opacity-100"
					>
						<X size={14} />
					</button>
				</div>
			))}
		</div>
	);
}
