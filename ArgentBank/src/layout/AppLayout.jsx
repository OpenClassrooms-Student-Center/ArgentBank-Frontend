import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";
import { MainNav } from "./MainNav";

function App() {
	return (
		<>
			<MainNav />
			<Outlet />
			<Footer />
		</>
	);
}

export default App;
