export function Button({ variant = "primary", className = "", type = "button", children }) {
	const variantClass =
		variant === "signIn"
			? "sign-in-button"
			: variant === "edit"
				? "edit-button"
				: variant === "transaction"
					? "transaction-button"
					: "";

	return <button className={`${variantClass} ${className}`.trim()} type={type}>{children}</button>;
}
