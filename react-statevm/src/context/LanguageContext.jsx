import { createContext, useContext, useEffect, useState } from 'react';
import en from '../locales/en.json';
import br from '../locales/br.json';
import es from '../locales/es.json';

const languages = {
	en,
	br,
	es,
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
	const [language, setLanguage] = useState(() => {
		return localStorage.getItem('language') || 'en';
	});

	useEffect(() => {
		localStorage.setItem('language', language);
	}, [language]);

	const t = languages[language] || languages.en;

	return (
		<LanguageContext.Provider value={{ language, setLanguage, t }}>
			{children}
		</LanguageContext.Provider>
	);
};

export const useLanguage = () => useContext(LanguageContext);
