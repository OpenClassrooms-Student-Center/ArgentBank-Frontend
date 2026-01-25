import { Logo } from "../components/ui/Logo";
import { NavAuthActions } from "../components/ui/NavAuthActions";

export function MainNav() {
	return (
		<nav className="main-nav">
			<Logo />
            <div>
				<NavAuthActions variant="SignIn" to="/sign-in" />
            </div>
		</nav>
	);
};