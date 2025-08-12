import React from 'react';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { useLanguage } from '../../context/LanguageContext';

export default function Dashboard() {
	const { t, language, setLanguage } = useLanguage();
	const navigate = useNavigate();

	return (
		<Layout>
			<h1 className="font-weight-bold">StateVM</h1>
			<h3>{t.titleHome}</h3>
			<p className="mb-4">{t.textHome}</p>
			<div className="text-center mt-5">
				<Button
					type="submit"
					onClick={() => navigate('/my-account')}
					sx={{
						backgroundColor: 'var(--button-bg)',
						color: '#fff',
						textTransform: 'none',
						'&:hover': {
							filter: 'brightness(0.9)',
						},
					}}
				>
					{t.learnMore}
				</Button>
			</div>
		</Layout>
	);
}
