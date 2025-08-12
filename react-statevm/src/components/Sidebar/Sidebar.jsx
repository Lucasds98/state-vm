import React, { useState } from 'react';
import { Home, Business, Menu as MenuIcon } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { Folder, ExpandMore, ExpandLess, Apartment, Segment, Groups } from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';
import { useSidebar } from '../../context/SidebarContext.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import './Sidebar.css';

const drawerWidth = 240;
const collapsedWidth = 72;

export default function Sidebar() {
	const { collapsed, setCollapsed } = useSidebar();
	const { t } = useLanguage();
	const roles = useSelector(state => state.auth.roles);

	return (
		<div
			className="sidebar d-flex flex-column text-white position-fixed h-100"
			style={{ width: collapsed ? collapsedWidth : drawerWidth }}
		>
			{/* Topo */}
			<div
				className={`sidebar-header d-flex align-items-center px-3 py-2 ${
					collapsed ? 'justify-content-center' : 'justify-content-between'
				}`}
			>
				{!collapsed && <span className="fw-bold">State VM</span>}
				<button onClick={() => setCollapsed(!collapsed)} className="collapse-btn">
					<MenuIcon fontSize="small" />
				</button>
			</div>

			{/* Menu */}
			<div className="flex-grow-1">
				<SidebarItem icon={<Home />} text={t.home} collapsed={collapsed} patch={'/home'} />

				{roles?.Empresa?.view_empresa && (
					<SidebarItem
						icon={<Business />}
						text={t.company}
						collapsed={collapsed}
						patch={'/companys'}
					/>
				)}
				<SidebarItem
					icon={<Folder />}
					text={t.projects}
					collapsed={collapsed}
					patch={'/projects'}
				/>

				<SidebarItem
					icon={<Apartment />}
					text={t.departaments}
					collapsed={collapsed}
					patch={'/departaments'}
				/>

				<SidebarItem
					icon={<Segment />}
					text={t.sectors}
					collapsed={collapsed}
					patch={'/sectors'}
				/>

				<SidebarItem
					icon={<Groups />}
					text={t.employees}
					collapsed={collapsed}
					patch={'/employees'}
				/>
			</div>
		</div>
	);
}

function SidebarItem({ icon, text, collapsed, patch = false, subItems = [] }) {
	const navigate = useNavigate();
	const [isOpen, setIsOpen] = useState(false);

	const goToPath = path => {
		if (path) navigate(path);
	};

	const hasSubmenu = subItems.length > 0;

	return (
		<>
			<div
				className="sidebar-item d-flex align-items-center justify-content-between text-white"
				onClick={() => (hasSubmenu ? setIsOpen(!isOpen) : goToPath(patch))}
				style={{ cursor: 'pointer' }}
			>
				<div className="d-flex align-items-center">
					<div className="sidebar-icon">{icon}</div>
					{!collapsed && <span className="sidebar-text ms-2">{text}</span>}
				</div>
				{!collapsed && hasSubmenu && (
					<div className="me-2">
						{isOpen ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
					</div>
				)}
			</div>

			{/* Submenu */}
			{isOpen && !collapsed && hasSubmenu && (
				<div className="sidebar-submenu ps-4">
					{subItems.map((item, index) => (
						<div
							key={index}
							className="sidebar-item d-flex align-items-center text-white"
							onClick={() => goToPath(item.patch)}
							style={{ cursor: 'pointer', padding: '6px 0' }}
						>
							<div className="sidebar-icon">{item.icon}</div>
							<span className="sidebar-text ms-2">{item.text}</span>
						</div>
					))}
				</div>
			)}
		</>
	);
}
