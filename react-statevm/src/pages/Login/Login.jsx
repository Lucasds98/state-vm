import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import {
	FormControl,
	Input,
	InputLabel,
	FormHelperText,
	Button,
	IconButton,
	InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import api from '../../services/api';
import ReCAPTCHA from 'react-google-recaptcha';
import './Login.css';

// importa action do Redux
import { setAuthData } from '../../store/authSlice';

const schema = z.object({
	email: z.string().email('E-mail inválido'),
	password: z.string().min(1, 'Senha é obrigatória'),
});

export default function Login() {
	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [captchaToken, setCaptchaToken] = useState(null);

	const navigate = useNavigate();
	const dispatch = useDispatch();

	const togglePasswordVisibility = () => {
		setShowPassword(prev => !prev);
	};

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	const onSubmit = async data => {
		if (!captchaToken) {
			toast.error('Por favor, confirme o CAPTCHA antes de continuar.', {
				position: 'top-right',
			});
			return;
		}

		setLoading(true);
		try {
			const response = await api.post('/auth/login', {
				email: data.email,
				password: data.password,
			});

			const { token, need_change_password, ...rest } = response.data;

			if (token) {
				dispatch(setAuthData({ token, need_change_password, ...rest }));

				localStorage.setItem('token', token);
				localStorage.setItem('need_change_password', need_change_password);

				toast.success('Login bem-sucedido!', { position: 'top-right' });

				if (need_change_password) {
					localStorage.setItem('user_data', JSON.stringify({ email: data.email }));
					setTimeout(() => {
						navigate('/forced-change-password');
					}, 1100);
				} else {
					setTimeout(() => {
						navigate('/home');
					}, 1100);
				}
			}
		} catch (error) {
			const { need_change_password, message } = error?.response?.data || {};

			if (need_change_password) {
				localStorage.setItem('user_data', JSON.stringify({ email: data.email }));

				toast.info(
					message || 'Você precisa alterar sua senha antes de acessar o sistema.',
					{ position: 'top-right' }
				);

				setTimeout(() => {
					navigate('/forced-change-password');
				}, 1100);
				return;
			}

			toast.error(message || 'Erro inesperado ao fazer login.', {
				position: 'top-right',
			});
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="login-background">
			<ToastContainer />
			<div className="login-container">
				<form className="login-box" onSubmit={handleSubmit(onSubmit)}>
					<div className="login-header">
						<h2>Login</h2>
						<h2>StateVM</h2>
					</div>

					<FormControl fullWidth variant="standard" margin="dense" error={!!errors.email}>
						<InputLabel htmlFor="email">E-mail</InputLabel>
						<Input
							id="email"
							type="email"
							placeholder="Digite o e-mail"
							{...register('email')}
						/>
						<FormHelperText>{errors.email?.message}</FormHelperText>
					</FormControl>

					<FormControl
						fullWidth
						variant="standard"
						margin="dense"
						error={!!errors.password}
					>
						<InputLabel htmlFor="password">Senha</InputLabel>
						<Input
							id="password"
							type={showPassword ? 'text' : 'password'}
							placeholder="Digite a senha"
							{...register('password')}
							endAdornment={
								<InputAdornment position="end">
									<IconButton onClick={togglePasswordVisibility} edge="end">
										{showPassword ? <Visibility /> : <VisibilityOff />}
									</IconButton>
								</InputAdornment>
							}
						/>
						<FormHelperText>{errors.password?.message}</FormHelperText>
					</FormControl>

					<ReCAPTCHA
						sitekey="6LebzJIrAAAAAADEAyM1G0RD3SRswq3fsL40ztrm"
						onChange={token => setCaptchaToken(token)}
					/>

					<Button
						type="submit"
						variant="contained"
						fullWidth
						sx={{ mt: 3, mb: 1, backgroundColor: '#333' }}
						disabled={loading}
					>
						{loading ? 'CARREGANDO...' : 'ACESSAR'}
					</Button>
				</form>
			</div>

			<div className="info-box">
				<p>
					Potencialize sua infraestrutura com servidores virtuais seguros, escaláveis e de
					alto desempenho.
				</p>
				<p>Ajuste recursos conforme a demanda e gerencie tudo em um único painel.</p>
				<p>A solução ideal para empresas que buscam agilidade, controle e inovação.</p>
				<h1 className="brand-name">STATE VM</h1>
			</div>
		</div>
	);
}
