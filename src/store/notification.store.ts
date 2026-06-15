import { create } from 'zustand';

type NotificationType = 'error' | 'success' | 'info';

interface Notification {
	id: number;
	type: NotificationType;
	message: string;
}

interface NotificationState {
	notifications: Notification[];
	notify: (type: NotificationType, message: string) => void;
	notifyError: (message: string) => void;
	notifySuccess: (message: string) => void;
	dismiss: (id: number) => void;
}

const AUTO_DISMISS_MS = 5000;
let nextId = 0;

export const useNotificationStore = create<NotificationState>()((set, get) => ({
	notifications: [],
	notify: (type, message) => {
		const id = ++nextId;
		set((state) => ({
			notifications: [...state.notifications, { id, type, message }],
		}));
		setTimeout(() => get().dismiss(id), AUTO_DISMISS_MS);
	},
	notifyError: (message) => get().notify('error', message),
	notifySuccess: (message) => get().notify('success', message),
	dismiss: (id) =>
		set((state) => ({
			notifications: state.notifications.filter((n) => n.id !== id),
		})),
}));

// Convenience for non-React code (API layer, query cache handlers).
export const notifyError = (message: string) => useNotificationStore.getState().notifyError(message);
