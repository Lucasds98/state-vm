import React, { useState, useEffect } from 'react';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { LinearProgress, IconButton } from '@mui/material';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../../context/ApiContext';
import './ForcedChangePassword.css';

const schema = z
	.object({
		old_password: z.string().min(1, 'Senha atual é obrigatória.'),
		new_password: z
			.string()
			.min(8, 'Nova senha deve ter no mínimo 8 caracteres.')
			.refine(val => /[A-Z]/.test(val), {
				message: 'A senha deve conter ao menos uma letra maiúscula.',
			})
			.refine(val => /[0-9]/.test(val), {
				message: 'A senha deve conter ao menos um número.',
			})
			.refine(val => /[^A-Za-z0-9]/.test(val), {
				message: 'A senha deve conter ao menos um caractere especial.',
			}),
		confirm_password: z.string().min(1, 'Confirme a nova senha.'),
	})
	.refine(data => data.new_password === data.confirm_password, {
		message: 'As senhas não coincidem.',
		path: ['confirm_password'],
	});

export default function ForcedChangePassword() {
	const { changePasswordFirstLogin } = useApi();
	const navigate = useNavigate();

	const [showOld, setShowOld] = useState(false);
	const [showNew, setShowNew] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);
	const [strength, setStrength] = useState(0);
	const [loading, setLoading] = useState(false);
	const [email, setEmail] = useState('');

	useEffect(() => {
		const userData = JSON.parse(localStorage.getItem('user_data'));
		const email = userData?.email || '';
		if (email) {
			setEmail(email);
		} else {
			toast.error('Usuário não identificado.');
			navigate('/login');
		}
	}, [navigate]);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	const handlePasswordStrength = value => {
		let score = 0;
		if (value.length >= 8) score++;
		if (/[A-Z]/.test(value)) score++;
		if (/[0-9]/.test(value)) score++;
		if (/[^A-Za-z0-9]/.test(value)) score++;
		setStrength(score);
	};

	const onSubmit = async data => {
		setLoading(true);
		try {
			await changePasswordFirstLogin({
				email,
				old_password: data.old_password,
				new_password: data.new_password,
				confirm_password: data.confirm_password,
			});

			toast.success('Senha alterada com sucesso!');
			setTimeout(() => navigate('/login'), 1100);
		} catch (error) {
			const msg = error?.response?.data?.message || 'Erro ao alterar senha.';
			toast.error(msg);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="d-flex justify-content-center align-items-center vh-100 bg-light">
			<ToastContainer />
			<div className="card p-4 shadow" style={{ maxWidth: '400px', width: '100%' }}>
				<h5 className="mb-2">Altere sua senha</h5>
				<p className="text-muted">
					Por segurança, você deve criar uma nova senha antes de acessar o sistema.
				</p>

				<form onSubmit={handleSubmit(onSubmit)}>
					<div className="mb-3">
						<label className="form-label">Senha atual</label>
						<div className="input-group">
							<input
								type={showOld ? 'text' : 'password'}
								className={`form-control ${errors.old_password ? 'is-invalid' : ''}`}
								{...register('old_password')}
							/>
							<IconButton onClick={() => setShowOld(!showOld)}>
								{showOld ? <VisibilityOff /> : <Visibility />}
							</IconButton>
							<div className="invalid-feedback">{errors.old_password?.message}</div>
						</div>
					</div>

					<div className="mb-3">
						<label className="form-label">Nova senha</label>
						<div className="input-group">
							<input
								type={showNew ? 'text' : 'password'}
								className={`form-control ${errors.new_password ? 'is-invalid' : ''}`}
								{...register('new_password')}
								onChange={e => handlePasswordStrength(e.target.value)}
							/>
							<IconButton onClick={() => setShowNew(!showNew)}>
								{showNew ? <VisibilityOff /> : <Visibility />}
							</IconButton>
							<div className="invalid-feedback">{errors.new_password?.message}</div>
						</div>

						{/* Barra de força */}
						<LinearProgress
							variant="determinate"
							value={(strength / 4) * 100}
							sx={{
								height: 8,
								borderRadius: 4,
								marginTop: 1,
								'& .MuiLinearProgress-bar': {
									backgroundColor:
										strength <= 1
											? '#d32f2f'
											: strength === 2
												? '#f9a825'
												: strength === 3
													? '#1976d2'
													: '#2e7d32',
								},
							}}
						/>
					</div>

					<div className="mb-3">
						<label className="form-label">Confirmar nova senha</label>
						<div className="input-group">
							<input
								type={showConfirm ? 'text' : 'password'}
								className={`form-control ${errors.confirm_password ? 'is-invalid' : ''}`}
								{...register('confirm_password')}
							/>
							<IconButton onClick={() => setShowConfirm(!showConfirm)}>
								{showConfirm ? <VisibilityOff /> : <Visibility />}
							</IconButton>
							<div className="invalid-feedback">
								{errors.confirm_password?.message}
							</div>
						</div>
					</div>

					<button type="submit" className="btn btn-dark w-100" disabled={loading}>
						{loading ? 'Salvando...' : 'Salvar nova senha'}
					</button>
				</form>
			</div>
		</div>
	);
}
