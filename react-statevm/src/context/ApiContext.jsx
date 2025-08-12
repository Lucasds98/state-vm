import React, { createContext, useContext } from 'react';
import api from '../services/api';

const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
	// 1. Buscar empresa por ID
	const getCompanyById = async companyId => {
		const response = await api.get('/Company/get-company', {
			params: { company_id: companyId },
		});
		return response.data;
	};

	// 2. Listar tipos de empresas
	const getTypeCompanies = async () => {
		const response = await api.get('/Company/type-companies');
		return response.data;
	};

	// 3. Listar empresas paginadas com busca
	const listCompanies = async (page = 1, search = '') => {
		const response = await api.get('/Company/list-companies', {
			params: { page, search },
		});
		return response.data;
	};

	// 4. Salvar empresa
	const saveCompany = async companyData => {
		const token = localStorage.getItem('token');
		const response = await api.post('/company/save-company', companyData, {
			headers: {
				Authorization: `Bearer ${token}`,
				'Content-Type': 'application/json',
				code_language: 'en-US',
			},
		});
		return response.data;
	};

	const changePassword = async ({ old_password, new_password, confirm_password }) => {
		const token = localStorage.getItem('token');
		const response = await api.post(
			'/user/change-password',
			{
				old_password,
				new_password,
				confirm_password,
			},
			{
				headers: {
					Authorization: `Bearer ${token}`,
					code_language: 'en-US',
				},
			}
		);
		return response.data;
	};

	const login = async ({ email, password }) => {
		const response = await api.post(
			'/auth/login',
			{ email, password },
			{
				headers: {
					code_language: 'en-US',
				},
			}
		);

		const token = response.data.token;
		localStorage.setItem('token', token);
		return token;
	};

	const saveCompanyAddress = async addressData => {
		const token = localStorage.getItem('token');
		const response = await api.post('/company/save-address', addressData, {
			headers: {
				Authorization: `Bearer ${token}`,
				'Content-Type': 'application/json',
				code_language: 'en-US',
			},
		});
		return response.data;
	};

	const saveCompanyContacts = async contacts => {
		const token = localStorage.getItem('token');
		const response = await api.post('/company/save-contacts', contacts, {
			headers: {
				Authorization: `Bearer ${token}`,
				'Content-Type': 'application/json',
				code_language: 'en-US',
			},
		});
		return response.data;
	};

	const searchCep = async cep => {
		const token = localStorage.getItem('token');
		const response = await api.get('/company/search-cep', {
			params: { cep },
			headers: {
				Authorization: `Bearer ${token}`,
				'Content-Type': 'application/json',
				code_language: 'en-US',
			},
		});
		return response.data;
	};

	const changePasswordFirstLogin = async data => {
		return await api.post('/user/change-password-first-login', data);
	};

	return (
		<ApiContext.Provider
			value={{
				getCompanyById,
				getTypeCompanies,
				listCompanies,
				saveCompany,
				login,
				changePassword,
				saveCompanyAddress,
				saveCompanyContacts,
				searchCep,
				changePasswordFirstLogin,
			}}
		>
			{children}
		</ApiContext.Provider>
	);
};

export const useApi = () => useContext(ApiContext);
