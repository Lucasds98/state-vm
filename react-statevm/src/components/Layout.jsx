import React, { useEffect } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { useLocation, Link } from 'react-router-dom';
import Sidebar from './Sidebar/Sidebar';
import Topbar from './Topbar/Topbar';
import { SidebarProvider, useSidebar } from '../context/SidebarContext.jsx';
import { ThemeProvider } from '../context/ThemeContext';

const pathLabels = {
	'': 'Home',
	'my-account': 'Minha Conta',
	company: 'Empresa',
	environment: 'Ambiente',
};

function Breadcrumb() {
	const location = useLocation();
	const pathnames = location.pathname.split('/').filter(x => x);

	const buildLabel = segment => {
		return pathLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
	};

	return (
		<Box
			sx={{
				backgroundColor: '#f5f5f5',
				padding: '8px 24px',
				fontSize: '14px',
				color: '#555',
			}}
		>
			{pathnames.length === 0 ? (
				<span>{buildLabel('')}</span>
			) : (
				<>
					<Link to="/" style={{ color: '#555', textDecoration: 'none' }}>
						{buildLabel('')}
					</Link>
					{pathnames.map((value, index) => {
						const to = `/${pathnames.slice(0, index + 1).join('/')}`;
						const isLast = index === pathnames.length - 1;

						return (
							<span key={to}>
								{' > '}
								{isLast ? (
									<span>{buildLabel(value)}</span>
								) : (
									<Link to={to} style={{ color: '#555', textDecoration: 'none' }}>
										{buildLabel(value)}
									</Link>
								)}
							</span>
						);
					})}
				</>
			)}
		</Box>
	);
}

function LayoutContent({ children }) {
	const isSmallScreen = useMediaQuery('(max-width:991px)');
	const { collapsed, setCollapsed } = useSidebar();

	useEffect(() => {
		if (isSmallScreen) {
			setCollapsed(true);
		}
	}, [isSmallScreen, setCollapsed]);

	const sidebarWidth = collapsed ? 72 : 240;

	return (
		<Box>
			<Sidebar />
			<Box
				sx={{
					paddingLeft: `${sidebarWidth}px`,
					transition: 'padding-left 0.2s ease-in-out',
				}}
			>
				<Topbar />
				<Breadcrumb />
				<Box p={3} minHeight="calc(100vh - 138px)" bgcolor="#fff">
					{children}
				</Box>
				<Box
					component="footer"
					sx={{
						width: '100%',
						backgroundColor: '#727272',
						color: '#fff',
						textAlign: 'center',
						py: 1,
						fontSize: '14px',
						fontWeight: '700',
					}}
				>
					© 2025 - State VM
				</Box>
			</Box>
		</Box>
	);
}

export default function Layout({ children }) {
	return (
		<SidebarProvider>
			<ThemeProvider>
				<LayoutContent>{children}</LayoutContent>
			</ThemeProvider>
		</SidebarProvider>
	);
}
