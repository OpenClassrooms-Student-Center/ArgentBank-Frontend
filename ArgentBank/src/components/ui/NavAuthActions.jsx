import { NavLink } from "react-router-dom";

export function NavAuthActions({ variant = "SignIn", userName, to = "/" }) {
	return (
		<NavLink className="main-nav-item" to={to}>
			{variant === "SignIn" || variant === "User" ? (
				<i className="fa fa-user-circle"></i>
			) : variant === "SignOut" ? (
				<i className="fa fa-sign-out"></i>
			) : null}
            {" "}
			{variant === "SignIn"
				? "Sign In"
				: variant === "User"
					? userName
					: variant === "SignOut"
						? "Sign Out"
						: null}
		</NavLink>
	);
}
