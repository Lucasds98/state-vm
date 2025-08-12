import React, { useState } from 'react';
import {
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Button,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { BugReport } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLanguage } from '../context/LanguageContext.jsx';
const schema = z.object({
	title: z.string().min(3, 'Título é obrigatório'),
	description: z.string().min(5, 'Descrição é obrigatória'),
	file: z.any().optional(),
});

export default function ErrorReportModal({ open, onClose, onSubmit }) {
	const [fileName, setFileName] = useState(null);
	const { t, language, setLanguage } = useLanguage();

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
		setValue,
	} = useForm({
		resolver: zodResolver(schema),
	});

	const handleClose = () => {
		reset();
		setFileName(null);
		onClose();
	};

	const submit = data => {
		console.log(' Dados formatados para envio:');
		console.log({
			titulo: data.title,
			descricao: data.description,
			arquivo: data.file ? data.file.name : 'Nenhum',
		});

		onSubmit(data);
		handleClose();
	};

	const handleFileChange = e => {
		const file = e.target.files[0];
		setValue('file', file);
		setFileName(file ? file.name : null);
	};

	return (
		<Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
			{/* Header customizado */}
			<div
				style={{
					backgroundColor: 'var(--topbar-bg)',
					color: '#fff',
					display: 'flex',
					alignItems: 'center',
					padding: '10px 16px',
				}}
			>
				<BugReport style={{ marginRight: 8 }} />
				<DialogTitle sx={{ flexGrow: 1, padding: 0, color: 'inherit' }}>
					{t.errorReport}
				</DialogTitle>
				<IconButton onClick={handleClose} sx={{ color: '#fff' }}>
					<CloseIcon />
				</IconButton>
			</div>

			{/* Formulário */}
			<form onSubmit={handleSubmit(submit)}>
				<DialogContent dividers>
					<div className="mb-3">
						<label className="form-label">{t.errorTitle}</label>
						<input
							type="text"
							className={`form-control ${errors.title ? 'is-invalid' : ''}`}
							{...register('title')}
						/>
						{errors.title && (
							<div className="invalid-feedback">{errors.title.message}</div>
						)}
					</div>

					<div className="mb-3">
						<label className="form-label">{t.detailedDescription}</label>
						<textarea
							className={`form-control ${errors.description ? 'is-invalid' : ''}`}
							rows="4"
							{...register('description')}
						/>
						{errors.description && (
							<div className="invalid-feedback">{errors.description.message}</div>
						)}
					</div>

					<div className="mb-3">
						<label className="form-label">{t.attachment}</label>
						<input type="file" className="form-control" onChange={handleFileChange} />
						{fileName && (
							<small className="text-muted">
								{t.selectedFile}: {fileName}
							</small>
						)}
					</div>
				</DialogContent>

				<DialogActions>
					<Button
						onClick={handleClose}
						sx={{
							backgroundColor: 'var(--button-soft)',
							color: '#fff',
							textTransform: 'none',
							'&:hover': {
								filter: 'brightness(0.9)',
							},
						}}
					>
						{t.cancel}
					</Button>
					<Button
						type="submit"
						sx={{
							backgroundColor: 'var(--button-bg)',
							color: '#fff',
							textTransform: 'none',
							'&:hover': {
								filter: 'brightness(0.9)',
							},
						}}
					>
						{t.send}
					</Button>
				</DialogActions>
			</form>
		</Dialog>
	);
}
