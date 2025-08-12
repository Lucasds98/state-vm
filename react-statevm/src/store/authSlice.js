import { createSlice } from '@reduxjs/toolkit';

const tokenFromStorage = localStorage.getItem('token');
const needChangePasswordFromStorage = localStorage.getItem('need_change_password') === 'true';
const rolesFromStorage = JSON.parse(localStorage.getItem('roles') || '{}');

const initialState = {
	token: tokenFromStorage || null,
	need_change_password: needChangePasswordFromStorage || false,
	roles: rolesFromStorage || {},
};

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		setAuthData(state, action) {
			const { token, need_change_password, roles, ...rest } = action.payload;
			state.token = token;
			state.need_change_password = need_change_password;
			state.roles = roles || {};

			// Atualizar localStorage também
			localStorage.setItem('token', token);
			localStorage.setItem('need_change_password', need_change_password);
			localStorage.setItem('roles', JSON.stringify(roles || {}));
		},
		clearAuthData(state) {
			state.token = null;
			state.need_change_password = false;
			state.roles = {};

			localStorage.removeItem('token');
			localStorage.removeItem('need_change_password');
			localStorage.removeItem('roles');
		},
	},
});

export const { setAuthData, clearAuthData } = authSlice.actions;

export default authSlice.reducer;
