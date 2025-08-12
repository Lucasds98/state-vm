import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
	plugins: [basicSsl(), react()],
	server: {
		https: true,
		port: 5173,
		host: 'localhost',
		proxy: {
			'/api': {
				target: 'https://anvdrkvqif.execute-api.us-east-2.amazonaws.com/prod',
				changeOrigin: true,
				rewrite: path => path.replace(/^\/api/, ''),
			},
		},
	},
});
