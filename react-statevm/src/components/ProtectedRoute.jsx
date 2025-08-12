import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute({ requiredPermission }) {
	const { token, needChangePassword, roles } = useSelector(state => state.auth);
	const location = useLocation();

	if (!token) {
		return <Navigate to="/login" replace />;
	}

	if (needChangePassword && location.pathname !== '/forced-change-password') {
		return <Navigate to="/forced-change-password" replace />;
	}

	// Se a rota exigir permissão específica, verifica se o usuário tem
	if (requiredPermission) {
		// Exemplo: "Ambientes.view_ambientes"
		const [module, action] = requiredPermission.split('.');
		if (!roles?.[module]?.[action]) {
			return <Navigate to="/no-access" replace />;
		}
	}

	return <Outlet />;
}
