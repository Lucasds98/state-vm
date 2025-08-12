import React, { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@mui/material';
import { useLanguage } from '../context/LanguageContext';
import { useApi } from '../context/ApiContext';
import './Modal.css';

function AddressModal({ open, onClose, address, onSave }) {
	const isEdit = !!address;

	const { t } = useLanguage();
	const { searchCep } = useApi();

	const [autoFilled, setAutoFilled] = useState(false);

	const addressSchema = z.object({
		address_standard: z.boolean().optional(),
		address_active: z.boolean().optional(),
		cep: z.string().min(8, `${t.zipCode} ${t.isRequired}`),
		address: z.string().min(1, `${t.address} ${t.isRequired}`),
		number: z.string().min(1, `${t.number} ${t.isRequired}`),
		complement: z.string().optional(),
		neighborhood: z.string().min(1, `${t.neighborhood} ${t.isRequired}`),
		city: z.string().min(1, `${t.city} ${t.isRequired}`),
		uf: z.string().length(2, `${t.stateMustHaveTwo}`),
		reference: z.string().optional(),
	});

	const initialAddressForm = {
		address_id: '',
		address_standard: false,
		address_active: true,
		cep: '',
		address: '',
		number: '',
		complement: '',
		neighborhood: '',
		city: '',
		uf: '',
		reference: '',
		type_address: [],
	};

	const {
		register,
		handleSubmit,
		control,
		formState: { errors },
		reset,
	} = useForm({
		resolver: zodResolver(addressSchema),
		defaultValues: initialAddressForm,
	});

	const watchedCep = useWatch({
		name: 'cep',
		control,
	});

	useEffect(() => {
		const fetchAddressByCep = async () => {
			const cleanCep = watchedCep?.replace(/\D/g, '');

			if (cleanCep?.length === 8) {
				try {
					const data = await searchCep(cleanCep);

					if (data) {
						reset(prev => ({
							...prev,
							address: data.address || '',
							neighborhood: data.district || '',
							city: data.city || '',
							uf: data.state || '',
						}));
						setAutoFilled(true);
					}
				} catch (err) {
					console.error('Erro ao buscar CEP:', err);
				}
			} else {
				setAutoFilled(false);
			}
		};

		fetchAddressByCep();
	}, [watchedCep, reset, searchCep]);

	useEffect(() => {
		if (open) {
			if (isEdit) reset(address);
			else reset(initialAddressForm);
			setAutoFilled(false);
		}
	}, [address, isEdit, open, reset]);

	const onSubmit = data => {
		onSave(data);
		onClose();
	};

	if (!open) return null;

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal-content" onClick={e => e.stopPropagation()}>
				<div
					className="modal-header text-white"
					style={{ backgroundColor: 'var(--button-bg)' }}
				>
					<h5 className="modal-title">
						{isEdit ? `${t.edit} ${t.address}` : `${t.create} ${t.address}`}
					</h5>
				</div>

				<form onSubmit={handleSubmit(onSubmit)}>
					<div className="modal-body">
						<div className="row">
							<div className="col-md-6 mb-3">
								<label className="form-label">{t.address}</label>
								<input
									type="text"
									className={`form-control ${errors.address ? 'is-invalid' : ''} ${autoFilled ? 'form-control-readonly' : ''}`}
									{...register('address')}
									readOnly={autoFilled}
								/>
								{errors.address && (
									<div className="invalid-feedback">{errors.address.message}</div>
								)}
							</div>

							<div className="col-md-6 mb-3">
								<label className="form-label">{t.number}</label>
								<input
									type="text"
									className={`form-control ${errors.number ? 'is-invalid' : ''}`}
									{...register('number')}
								/>
								{errors.number && (
									<div className="invalid-feedback">{errors.number.message}</div>
								)}
							</div>
						</div>

						<div className="row">
							<div className="col-md-6 mb-3">
								<label className="form-label">{t.neighborhood}</label>
								<input
									type="text"
									className={`form-control ${errors.neighborhood ? 'is-invalid' : ''} ${autoFilled ? 'form-control-readonly' : ''}`}
									{...register('neighborhood')}
									readOnly={autoFilled}
								/>
								{errors.neighborhood && (
									<div className="invalid-feedback">
										{errors.neighborhood.message}
									</div>
								)}
							</div>

							<div className="col-md-6 mb-3">
								<label className="form-label">{t.city}</label>
								<input
									type="text"
									className={`form-control ${errors.city ? 'is-invalid' : ''} ${autoFilled ? 'form-control-readonly' : ''}`}
									{...register('city')}
									readOnly={autoFilled}
								/>
								{errors.city && (
									<div className="invalid-feedback">{errors.city.message}</div>
								)}
							</div>
						</div>

						<div className="row">
							<div className="col-md-4 mb-3">
								<label className="form-label">UF</label>
								<input
									type="text"
									maxLength={2}
									className={`form-control ${errors.uf ? 'is-invalid' : ''} ${autoFilled ? 'form-control-readonly' : ''}`}
									{...register('uf')}
									readOnly={autoFilled}
								/>
								{errors.uf && (
									<div className="invalid-feedback">{errors.uf.message}</div>
								)}
							</div>

							<div className="col-md-8 mb-3">
								<label className="form-label">{t.zipCode}</label>
								<input
									type="text"
									className={`form-control ${errors.cep ? 'is-invalid' : ''}`}
									{...register('cep')}
								/>
								{errors.cep && (
									<div className="invalid-feedback">{errors.cep.message}</div>
								)}
							</div>
						</div>

						<div className="row">
							<div className="col-md-6 mb-3">
								<label className="form-label">{t.complement}</label>
								<input
									type="text"
									className="form-control"
									{...register('complement')}
								/>
							</div>

							<div className="col-md-6 mb-3">
								<label className="form-label">{t.reference}</label>
								<input
									type="text"
									className="form-control"
									{...register('reference')}
								/>
							</div>
						</div>

						<div className="col-md-6 form-check mb-3">
							<input
								type="checkbox"
								className="form-check-input"
								{...register('address_standard')}
								id="standardAddress"
							/>
							<label className="form-check-label" htmlFor="standardAddress">
								{t.mainAddress}
							</label>
						</div>
						<div className="col-md-4 form-check mb-3">
							<input
								type="checkbox"
								className="form-check-input"
								{...register('address_active')}
								id="activeAddress"
							/>
							<label className="form-check-label" htmlFor="activeAddress">
								{t.active}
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
	);
}

export default AddressModal;
