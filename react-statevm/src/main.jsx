import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { HashRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import ChangePassword from './pages/ChangePassword/ChangePassword';
import ForcedChangePassword from './pages/ForcedChangePassword/ForcedChangePassword';
import Projects from './pages/Projects/Projects';
import Companys from './pages/Companys/Companys';
import Sectors from './pages/Sectors/Sectors';
import Employees from './pages/Employees/Employees';
import Departaments from './pages/Departaments/Departaments';
import MyAccount from './pages/MyAccount/MyAccount';
import LandingPage from './pages/LandingPage/LandingPage';
import Layout from './components/Layout';
import NoAccess from './components/NoAccess/NoAccess';
import { LanguageProvider } from './context/LanguageContext';
import { ApiProvider } from './context/ApiContext';

import './styles/variables.css';
import 'bootstrap/dist/css/bootstrap.min.css';

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<Provider store={store}>
			<LanguageProvider>
				<ApiProvider>
					<HashRouter>
						<Routes>
							<Route path="/no-access" element={<NoAccess />} />
							<Route path="/" element={<LandingPage />} />
							<Route path="/login" element={<Login />} />
							<Route
								path="/forced-change-password"
								element={<ForcedChangePassword />}
							/>

							{/* Rotas que só precisam de autenticação */}
							<Route element={<ProtectedRoute />}>
								<Route path="/home" element={<Dashboard />} />
								<Route
									path="/change-password"
									element={
										<Layout>
											<ChangePassword />
										</Layout>
									}
								/>
								<Route
									path="/my-account"
									element={
										<Layout>
											<MyAccount />
										</Layout>
									}
								/>
							</Route>

							{/* Rotas que precisam de permissão específica */}
							<Route
								element={
									<ProtectedRoute requiredPermission="Projetos.view_projetos" />
								}
							>
								<Route
									path="/projects"
									element={
										<Layout>
											<Projects />
										</Layout>
									}
								/>
							</Route>

							<Route
								element={
									<ProtectedRoute requiredPermission="Empresa.view_empresa" />
								}
							>
								<Route
									path="/companys"
									element={
										<Layout>
											<Companys />
										</Layout>
									}
								/>
							</Route>

							<Route
								element={
									<ProtectedRoute requiredPermission="Departamentos.view_departamentos" />
								}
							>
								<Route
									path="/departaments"
									element={
										<Layout>
											<Departaments />
										</Layout>
									}
								/>
							</Route>

							<Route
								element={
									<ProtectedRoute requiredPermission="Setores.view_setores" />
								}
							>
								<Route
									path="/sectors"
									element={
										<Layout>
											<Sectors />
										</Layout>
									}
								/>
							</Route>

							<Route
								element={
									<ProtectedRoute requiredPermission="Usuários.view_usuarios" />
								}
							>
								<Route
									path="/employees"
									element={
										<Layout>
											<Employees />
										</Layout>
									}
								/>
							</Route>
						</Routes>
					</HashRouter>
				</ApiProvider>
			</LanguageProvider>
		</Provider>
	</React.StrictMode>
);
