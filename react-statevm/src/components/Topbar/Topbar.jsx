import React, { useState, useRef } from 'react';
import { AppBar, Toolbar, Switch } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import userImg from '../../assets/images/user.jpg';
import { AccountCircle, Settings, BugReport, Logout } from '@mui/icons-material';
import CheckIcon from '@mui/icons-material/Check';
import { useSidebar } from '../../context/SidebarContext.jsx';
import { useThemeColor } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext.jsx';
import ErrorReportModal from '../ErrorReportModal.jsx';
import { logoutUser } from '../../utils/auth';

import './Topbar.css';

export default function Topbar() {
	const [showMenu, setShowMenu] = useState(false);
	const [showSubMenu, setShowSubMenu] = useState(false);
	const { themeColor, setThemeColor } = useThemeColor();
	const { collapsed, setCollapsed } = useSidebar();
	const { t, language, setLanguage } = useLanguage();
	const navigate = useNavigate();
	const hideTimeout = useRef(null);
	const hideSubTimeout = useRef(null);

	const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
	const [openErrorModal, setOpenErrorModal] = useState(false);
	const handleErrorSubmit = data => {
		console.log('Erro reportado:', data);
		setOpenErrorModal(false);
	};

	const handleMouseEnter = () => {
		clearTimeout(hideTimeout.current);
		setShowMenu(true);
	};

	const handleMouseLeave = () => {
		hideTimeout.current = setTimeout(() => {
			setShowMenu(false);
			setShowSubMenu(false);
		}, 200);
	};

	const handleSubMenuEnter = () => {
		clearTimeout(hideSubTimeout.current);
		setShowSubMenu(true);
	};

	const handleSubMenuLeave = () => {
		hideSubTimeout.current = setTimeout(() => {
			setShowSubMenu(false);
		}, 200);
	};

	const goToPath = path => {
		navigate(path);
		setShowMenu(false);
		setShowSubMenu(false);
	};

	return (
		<AppBar
			position="static"
			sx={{
				backgroundColor: 'var(--topbar-bg)',
				color: 'var(--text-color)',
				boxShadow: 'none',
			}}
		>
			<Toolbar sx={{ justifyContent: 'flex-end' }}>
				<div className="user-container">
					<img
						src={userImg}
						alt="Usuário"
						className="user-img"
						onMouseEnter={handleMouseEnter}
						onMouseLeave={handleMouseLeave}
					/>

					{showMenu && (
						<div
							className="menu-dropdown"
							onMouseEnter={handleMouseEnter}
							onMouseLeave={handleMouseLeave}
						>
							<div className="menu-item" onClick={() => goToPath('/my-account')}>
								<AccountCircle fontSize="small" />
								<span>{t.myAccount}</span>
							</div>

							<div
								className="menu-item has-submenu"
								onMouseEnter={handleSubMenuEnter}
								onMouseLeave={handleSubMenuLeave}
							>
								<Settings fontSize="small" />
								<span>{t.settings}</span>

								{showSubMenu && (
									<div
										className="submenu-dropdown"
										onMouseEnter={handleSubMenuEnter}
										onMouseLeave={handleSubMenuLeave}
									>
										{/* Título */}
										<div className="submenu-title">{t.systemSettings}</div>

										{/* Side Menu switch */}
										<div className="submenu-item switch-item">
											<span>{t.sideMenu}</span>
											<Switch
												checked={!collapsed}
												onChange={() => setCollapsed(!collapsed)}
												color="primary"
												size="small"
											/>
										</div>

										{/* Theme color picker */}
										<div className="submenu-item color-picker">
											<div
												className={`color-block ${themeColor === 'first' ? 'selected' : ''}`}
												style={{ backgroundColor: '#222' }}
												onClick={() => setThemeColor('first')}
											>
												{themeColor === 'first' && (
													<CheckIcon
														fontSize="small"
														className="check-icon"
													/>
												)}
											</div>
											<div
												className={`color-block ${themeColor === 'second' ? 'selected' : ''}`}
												style={{ backgroundColor: '#1e267b' }}
												onClick={() => setThemeColor('second')}
											>
												{themeColor === 'second' && (
													<CheckIcon
														fontSize="small"
														className="check-icon"
													/>
												)}
											</div>
											<div
												className={`color-block ${themeColor === 'third' ? 'selected' : ''}`}
												style={{ backgroundColor: '#1C408C' }}
												onClick={() => setThemeColor('third')}
											>
												{themeColor === 'third' && (
													<CheckIcon
														fontSize="small"
														className="check-icon"
													/>
												)}
											</div>
											<div
												className={`color-block ${themeColor === 'fourth' ? 'selected' : ''}`}
												style={{ backgroundColor: '#407220' }}
												onClick={() => setThemeColor('fourth')}
											>
												{themeColor === 'fourth' && (
													<CheckIcon
														fontSize="small"
														className="check-icon"
													/>
												)}
											</div>
										</div>

										{/* Language selector */}
										<div className="submenu-item language-picker">
											<img
												src="https://flagcdn.com/w20/gb.png"
												alt="English"
												className={`flag-icon ${language === 'en' ? 'selected' : ''}`}
												onClick={() => setLanguage('en')}
											/>
											<img
												src="https://flagcdn.com/w20/es.png"
												alt="Español"
												className={`flag-icon ${language === 'es' ? 'selected' : ''}`}
												onClick={() => setLanguage('es')}
											/>
											<img
												src="https://flagcdn.com/w20/br.png"
												alt="Português"
												className={`flag-icon ${language === 'br' ? 'selected' : ''}`}
												onClick={() => setLanguage('br')}
											/>
										</div>
									</div>
								)}
							</div>

							<div className="menu-item" onClick={() => setOpenErrorModal(true)}>
								<BugReport fontSize="small" />
								<span>{t.errorReport}</span>
							</div>

							<div className="menu-item" onClick={() => goToPath('/change-password')}>
								<Settings fontSize="small" />
								<span>{t.changePassword}</span>
							</div>

							<div className="menu-item" onClick={() => setShowLogoutConfirm(true)}>
								<Logout fontSize="small" />
								<span>{t.logout}</span>
							</div>
						</div>
					)}
				</div>
			</Toolbar>
			<ErrorReportModal
				open={openErrorModal}
				onClose={() => setOpenErrorModal(false)}
				onSubmit={handleErrorSubmit}
			/>
			{showLogoutConfirm && (
				<div className="modal-overlay" onClick={() => setShowLogoutConfirm(false)}>
					<div className="modal-confirm" onClick={e => e.stopPropagation()}>
						<div className="modal-header">
							<Logout fontSize="small" className="logout-icon" />
							<span className="modal-title">{t.logout}</span>
						</div>
						<div className="modal-message">{t.confirmLogout}</div>

						<div className="modal-divider" />

						<div className="modal-buttons">
							<button
								className="btn-cancel"
								onClick={() => setShowLogoutConfirm(false)}
							>
								{t.cancel}
							</button>
							<button
								className="btn-logout"
								onClick={() => {
									logoutUser(navigate);
								}}
							>
								{t.logout}
							</button>
						</div>
					</div>
				</div>
			)}
		</AppBar>
	);
}
