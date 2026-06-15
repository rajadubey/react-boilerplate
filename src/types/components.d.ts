// Ambient prop types for shared components — keep component files logic-only.
type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type NativeButtonProps = import('react').ButtonHTMLAttributes<HTMLButtonElement>;

interface ButtonProps extends NativeButtonProps {
	variant?: ButtonVariant;
}

type InputProps = import('react').InputHTMLAttributes<HTMLInputElement>;

interface FormFieldProps extends InputProps {
	label: string;
	error?: string;
}
