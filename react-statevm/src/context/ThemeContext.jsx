import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
	const [themeColor, setThemeColor] = useState(() => {
		return localStorage.getItem('themeColor') || 'first';
	});

	useEffect(() => {
		localStorage.setItem('themeColor', themeColor);

		document.body.classList.remove(
			'theme-first',
			'theme-second',
			'theme-third',
			'theme-fourth'
		);
		document.body.classList.add(`theme-${themeColor}`);
	}, [themeColor]);

	return (
		<ThemeContext.Provider value={{ themeColor, setThemeColor }}>
			{children}
		</ThemeContext.Provider>
	);
};

export const useThemeColor = () => useContext(ThemeContext);
