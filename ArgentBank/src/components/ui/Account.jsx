import { Button } from "./Button";
export const Account = ({ title, amount, description, cta }) => {
	return (
		<section className="account">
		<div className="account-content-wrapper">
			<h3 className="account-title">{title}</h3>
			<p className="account-amount">{amount}</p>
			<p className="account-amount-description">{description}</p>
		</div>
		<div className="account-content-wrapper cta">
				<Button variant="transaction">{cta}</Button>
			</div>
		</section>
	);
}
