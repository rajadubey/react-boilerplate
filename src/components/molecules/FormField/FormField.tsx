import { Input } from '#/components/atoms/Input/Input';

export function FormField({ label, error, id, ...inputProps }: FormFieldProps) {
	return (
		<div className="flex flex-col gap-1.5">
			<label htmlFor={id} className="text-sm font-medium text-foreground">
				{label}
			</label>
			<Input id={id} aria-invalid={!!error} {...inputProps} />
			{error && <p className="text-sm text-red-500">{error}</p>}
		</div>
	);
}
