import React, { useState } from 'react';
import {
	Box,
	Typography,
	FormControl,
	InputLabel,
	Input,
	InputAdornment,
	IconButton,
	FormHelperText,
	Button,
	LinearProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ToastContainer, toast } from 'react-toastify';
import { useApi } from '../../context/ApiContext';
import { useLanguage } from '../../context/LanguageContext';
import resetPasswordImg from '../../assets/images/reset-password.png';
import './ChangePassword.css';

const schema = z
	.object({
		old_password: z.string().min(1, 'oldPasswordRequired'),
		new_password: z
			.string()
			.min(6, 'newPasswordMinLength')
			.refine(val => /[A-Z]/.test(val), { message: 'newPasswordUppercase' })
			.refine(val => /[0-9]/.test(val), { message: 'newPasswordNumber' }),
		confirm_password: z.string().min(1, 'confirmPasswordRequired'),
	})
	.refine(data => data.new_password === data.confirm_password, {
		message: 'passwordsDontMatch',
		path: ['confirm_password'],
	});

export default function ChangePassword() {
	const { changePassword } = useApi();
	const navigate = useNavigate();
	const { t } = useLanguage();

	const [showOld, setShowOld] = useState(false);
	const [showNew, setShowNew] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);
	const [strength, setStrength] = useState(0);
	const [loading, setLoading] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(schema),
	});

	const handlePasswordStrength = value => {
		let score = 0;
		if (value.length >= 6) score++;
		if (/[A-Z]/.test(value)) score++;
		if (/[0-9]/.test(value)) score++;
		if (/[^A-Za-z0-9]/.test(value)) score++;
		setStrength(score);
	};

	const onSubmit = async data => {
		setLoading(true);
		try {
			await changePassword(data);
			toast.success(t.passwordChangedSuccess);

			setTimeout(() => {
				navigate('/home');
			}, 1500);
		} catch (error) {
			const msg = error?.response?.data?.message || t.passwordChangeError;
			toast.error(msg);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="password-container">
			<ToastContainer />
			<div className="password-card">
				<img src={resetPasswordImg} alt={t.changePassword} className="password-image" />
				<Typography variant="h5" className="title">
					{t.changePassword}
				</Typography>

				<form onSubmit={handleSubmit(onSubmit)}>
					<FormControl fullWidth margin="dense" error={!!errors.old_password}>
						<InputLabel>{t.oldPassword}</InputLabel>
						<Input
							type={showOld ? 'text' : 'password'}
							{...register('old_password')}
							endAdornment={
								<InputAdornment position="end">
									<IconButton onClick={() => setShowOld(p => !p)}>
										{showOld ? <VisibilityOff /> : <Visibility />}
									</IconButton>
								</InputAdornment>
							}
						/>
						<FormHelperText>
							{errors.old_password?.message && t[errors.old_password.message]}
						</FormHelperText>
					</FormControl>

					<FormControl fullWidth margin="dense" error={!!errors.new_password}>
						<InputLabel>{t.newPassword}</InputLabel>
						<Input
							type={showNew ? 'text' : 'password'}
							{...register('new_password')}
							onChange={e => handlePasswordStrength(e.target.value)}
							endAdornment={
								<InputAdornment position="end">
									<IconButton onClick={() => setShowNew(p => !p)}>
										{showNew ? <VisibilityOff /> : <Visibility />}
									</IconButton>
								</InputAdornment>
							}
						/>
						<FormHelperText>
							{errors.new_password?.message && t[errors.new_password.message]}
						</FormHelperText>
					</FormControl>

					<Box className="strength-bar">
						<LinearProgress
							variant="determinate"
							value={(strength / 4) * 100}
							sx={{
								height: 10,
								borderRadius: 5,
								backgroundColor: '#eee',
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
					</Box>

					<FormControl fullWidth margin="dense" error={!!errors.confirm_password}>
						<InputLabel>{t.confirmNewPassword}</InputLabel>
						<Input
							type={showConfirm ? 'text' : 'password'}
							{...register('confirm_password')}
							endAdornment={
								<InputAdornment position="end">
									<IconButton onClick={() => setShowConfirm(p => !p)}>
										{showConfirm ? <VisibilityOff /> : <Visibility />}
									</IconButton>
								</InputAdornment>
							}
						/>
						<FormHelperText>
							{errors.confirm_password?.message && t[errors.confirm_password.message]}
						</FormHelperText>
					</FormControl>

					<Button
						type="submit"
						fullWidth
						variant="contained"
						sx={{
							backgroundColor: 'var(--button-soft)',
							color: '#fff',
							textTransform: 'none',
							'&:hover': {
								filter: 'brightness(0.9)',
							},
							mt: 3,
						}}
						disabled={loading}
					>
						{loading ? t.saving : t.save}
					</Button>
				</form>
			</div>
		</div>
	);
}
