import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

// adapte ce selector selon ton authSlice
const selectIsAuthenticated = (state) => Boolean(state.auth?.token);

export default function RequireAuth() {
	const isAuth = useSelector(selectIsAuthenticated);
	const location = useLocation();

	if (!isAuth) {
		return <Navigate to="/login" replace state={{ from: location }} />;
	}

	return <Outlet />;
}
