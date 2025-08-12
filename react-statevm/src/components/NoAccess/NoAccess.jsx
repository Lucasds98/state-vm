import React from 'react';

export default function NoAccess() {
	return (
		<div
			style={{
				minHeight: '80vh',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				alignItems: 'center',
				padding: '2rem',
				backgroundColor: '#f8d7da',
				color: '#721c24',
				fontFamily: 'Arial, sans-serif',
			}}
		>
			<h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚫 Acesso Negado</h1>
			<p style={{ fontSize: '1.5rem' }}>Você não tem permissão para acessar esta página.</p>
		</div>
	);
}
