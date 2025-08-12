import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@mui/material';
import Cleave from 'cleave.js/react';
import { useLanguage } from '../context/LanguageContext';

function ContactModal({ open, onClose, contact, onSave }) {
	const isEdit = !!contact;

	const { t } = useLanguage();

	const cellPhoneRegex = /^\(\d{2}\)\s\d{5}-\d{4}$/;

	const contactSchema = z.object({
		name: z.string().min(1, `${t.name} ${t.isRequired}`),
		email: z.string().email(`${t.email} ${t.isRequired}`),
		telefone: z.string().optional(),
		celular: z
			.string()
			.min(1, `${t.cellphone} ${t.isRequired}`)
			.refine(val => cellPhoneRegex.test(val), {
				message: `${t.cellphone} ${t.invalidmsg} (41) 91234-5678`,
			}),
		standard: z.boolean(),
		active: z.boolean(),
		should_create_user: z.boolean(),
	});

	const initialContactForm = {
		name: '',
		email: '',
		telefone: '',
		celular: '',
		standard: false,
		active: true,
		should_create_user: false,
	};

	const {
		register,
		handleSubmit,
		control,
		formState: { errors },
		reset,
	} = useForm({
		resolver: zodResolver(contactSchema),
		defaultValues: initialContactForm,
	});

	useEffect(() => {
		if (open) {
			if (isEdit) reset(contact);
			else reset(initialContactForm);
		}
	}, [contact, isEdit, open, reset]);

	const onSubmit = data => {
		onSave(data);
		onClose();
	};

	return (
		open && (
			<div className="modal-overlay" onClick={onClose}>
				<div className="modal-content" onClick={e => e.stopPropagation()}>
					<div
						className="modal-header text-white"
						style={{ backgroundColor: 'var(--button-bg)' }}
					>
						<h5 className="modal-title">{isEdit ? t.editContact : t.createContact}</h5>
					</div>

					<form onSubmit={handleSubmit(onSubmit)}>
						<div className="modal-body">
							<div className="mb-3">
								<label className="form-label">{t.name}</label>
								<input
									type="text"
									className={`form-control ${errors.name ? 'is-invalid' : ''}`}
									{...register('name')}
								/>
								{errors.name && (
									<div className="invalid-feedback">{errors.name.message}</div>
								)}
							</div>

							<div className="mb-3">
								<label className="form-label">{t.email}</label>
								<input
									type="email"
									className={`form-control ${errors.email ? 'is-invalid' : ''}`}
									{...register('email')}
								/>
								{errors.email && (
									<div className="invalid-feedback">{errors.email.message}</div>
								)}
							</div>

							<div className="mb-3">
								<label className="form-label">{t.phone}</label>
								<Controller
									name="telefone"
									control={control}
									render={({ field }) => (
										<Cleave
											{...field}
											options={{
												delimiters: ['(', ') ', '-'],
												blocks: [0, 2, 5, 4],
												numericOnly: true,
											}}
											className="form-control"
											placeholder="(00) 00000-0000"
										/>
									)}
								/>
							</div>

							<div className="mb-3">
								<label className="form-label">{t.cellphone}</label>
								<Controller
									name="celular"
									control={control}
									render={({ field }) => (
										<Cleave
											{...field}
											options={{
												delimiters: ['(', ') ', '-'],
												blocks: [0, 2, 5, 4],
												numericOnly: true,
											}}
											className={`form-control ${errors.celular ? 'is-invalid' : ''}`}
											placeholder="(00) 00000-0000"
										/>
									)}
								/>
								{errors.celular && (
									<div className="invalid-feedback">{errors.celular.message}</div>
								)}
							</div>

							<div className="form-check mb-3">
								<input
									type="checkbox"
									className="form-check-input"
									{...register('standard')}
									id="standardCheck"
								/>
								<label className="form-check-label" htmlFor="standardCheck">
									{t.mainContact}
								</label>
							</div>

							<div className="form-check mb-3">
								<input
									type="checkbox"
									className="form-check-input"
									{...register('active')}
									id="activeCheck"
								/>
								<label className="form-check-label" htmlFor="activeCheck">
									{t.active}
								</label>
							</div>

							<div className="form-check mb-3">
								<input
									type="checkbox"
									className="form-check-input"
									{...register('should_create_user')}
									id="should_create_userCheck"
								/>
								<label
									className="form-check-label"
									htmlFor="should_create_userCheck"
								>
									{t.msgCreateAccountToUser}
								</label>
							</div>
						</div>

						<div className="modal-footer">
							<Button
								onClick={onClose}
								sx={{
									backgroundColor: 'var(--button-soft)',
									color: '#fff',
									textTransform: 'none',
									'&:hover': {
										filter: 'brightness(0.9)',
									},
								}}
							>
								{t.close}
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
								{isEdit ? t.save : t.create}
							</Button>
						</div>
					</form>
				</div>
			</div>
		)
	);
}

export default ContactModal;
