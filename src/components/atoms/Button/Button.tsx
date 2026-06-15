const variantClasses: Record<ButtonVariant, string> = {
	primary: 'bg-primary text-primary-foreground hover:opacity-90',
	secondary: 'bg-secondary text-secondary-foreground hover:opacity-90',
	ghost: 'bg-transparent text-foreground hover:bg-muted',
};

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
	return (
		<button
			type="button"
			className={`inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition disabled:opacity-50 ${variantClasses[variant]} ${className}`}
			{...props}
		/>
	);
}
