import { createContext, useContext, useState, useEffect } from 'react';

const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {
	const [collapsed, setCollapsed] = useState(() => {
		const saved = localStorage.getItem('sidebarCollapsed');
		return saved === 'true';
	});

	useEffect(() => {
		localStorage.setItem('sidebarCollapsed', collapsed);
	}, [collapsed]);

	return (
		<SidebarContext.Provider value={{ collapsed, setCollapsed }}>
			{children}
		</SidebarContext.Provider>
	);
};

export const useSidebar = () => useContext(SidebarContext);
