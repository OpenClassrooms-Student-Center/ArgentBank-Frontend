import { createBrowserRouter } from "react-router-dom";
import App from "../layout/AppLayout.jsx";
import { HomePage } from "../pages/HomePage.jsx";
import { LoginPage } from "../pages/LoginPage.jsx";
import { ProfilePage } from "../pages/ProfilePage.jsx";
import RequireAuth from "./RequireAuth";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			{
				index: true,
				element: <HomePage />,
			},
			{
				path: "/sign-in",
				element: <LoginPage />,
			},
			{
				path: "/account",
				element: <ProfilePage />,
			},
			{
				element: <RequireAuth />,
				children: [{ path: "/profile", element: <ProfilePage /> }],
			},
		],
	},
]);
