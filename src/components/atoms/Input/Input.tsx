export function Input({ className = '', ...props }: InputProps) {
	return (
		<input
			className={`w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary ${className}`}
			{...props}
		/>
	);
}
