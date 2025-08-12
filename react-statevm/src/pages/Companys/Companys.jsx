import React, { useEffect, useState, useRef } from 'react';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cleave from 'cleave.js/react';

import { Button, CircularProgress } from '@mui/material';
import { Add, Edit as EditIcon } from '@mui/icons-material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

import { useLanguage } from '../../context/LanguageContext';
import { useApi } from '../../context/ApiContext';

import api from '../../services/api';
import { formatPhone, formatMobile, formatCNPJ } from '../../utils/auth';
import { useSelector } from 'react-redux';
import ContactModal from '../../modal/ContactModal';
import AddressModal from '../../modal/AddressModal';

import './Companys.css';

import { z } from 'zod';

function FormField({ label, value, setValue, useCleave = false, cleaveOptions = {}, maxLength }) {
	const handleChange = e => {
		setValue(e.target.value);
	};

	return (
		<div className="mb-3">
			<label className="form-label">{label}</label>
			{useCleave ? (
				<Cleave
					value={value || ''}
					onChange={handleChange}
					options={cleaveOptions}
					className="form-control"
					maxLength={maxLength}
				/>
			) : (
				<input
					type="text"
					className="form-control"
					value={value || ''}
					onChange={handleChange}
					maxLength={maxLength}
				/>
			)}
		</div>
	);
}

function Companys() {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [editModalOpen, setEditModalOpen] = useState(false);
	const [editingCompany, setEditingCompany] = useState(null);
	const [editingContact, setEditingContact] = useState(null);
	const [contactEditModalOpen, setContactEditModalOpen] = useState(false);
	const [editingAddress, setEditingAddress] = useState(null);
	const [isAddressModalOpen, setAddressModalOpen] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const roles = useSelector(state => state.auth.roles);
	const [errors, setErrors] = useState({});
	const fetchedRef = useRef(false);
	const { saveCompany, saveCompanyContacts, saveCompanyAddress } = useApi();
	const { t } = useLanguage();

	const initialFormState = {
		company_uid: '',
		name: '',
		type_company_uid: '',
		cnpj: '',
		telefone: '',
		celular: '',
		email: '',
		is_active: true,
	};

	const [form, setForm] = useState(initialFormState);

	const companySchema = z.object({
		name: z.string().min(1, `${t.name} ${t.isRequired}`),
		cnpj: z.string().min(14, `${t.cnpj} ${t.isRequired}`),
		telefone: z.string().optional(),
		celular: z.string().optional(),
		email: z.string().email(`${t.email} ${t.isRequired}`),
		is_active: z.boolean(),
	});

	const renderStatusIcon = isActive => {
		const style = {
			fontSize: '1.3rem',
			verticalAlign: 'middle',
			color: isActive ? '#28a745' : '#dc3545',
		};

		return isActive ? (
			<CheckCircleIcon style={style} titleAccess={`${t.active}`} />
		) : (
			<CancelIcon style={style} titleAccess={`${t.inative}`} />
		);
	};

	const handleUpdate = async () => {
		try {
			const payload = {
				...form,
				cnpj: form.cnpj,
				telefone: form.telefone,
				celular: form.celular,
			};

			const result = companySchema.safeParse(payload);
			if (!result.success) {
				setErrors(result.error.flatten().fieldErrors);
				toast.error(`${t.fieldsCorrectly}`);
				return;
			}

			await saveCompany({ company_uid: editingCompany.company_uid, ...payload });

			toast.success(`${t.company} ${t.updatedWithSuccess}`);
			setForm(initialFormState);
			setEditingCompany(null);
			setErrors({});
			setEditModalOpen(false);

			await fetchCompany();
		} catch (error) {
			console.error('Erro ao atualizar empresa', error);

			let errorMessage = t.errorUpdatingCompany;

			if (error?.response?.data?.message) {
				errorMessage = error.response.data.message;
			} else if (error?.message) {
				errorMessage = error.message;
			}

			toast.error(errorMessage);
		}
	};

	const handleSaveContact = async contactData => {
		try {
			const payload = [
				{
					company_uid: company?.company_uid,
					contact_uid: editingContact?.uid || null,
					name: contactData.name,
					email: contactData.email,
					telefone: contactData.telefone || contactData.celular,
					celular: contactData.celular,
					standard: contactData.standard,
					is_active: contactData.active,
					is_deleted: false,
					should_create_user: contactData.should_create_user,
				},
			];

			await saveCompanyContacts(payload);

			toast.success(
				editingContact
					? `${t.contact} ${t.updatedWithSuccess}`
					: `${t.contact} ${t.createdSuccessfully}`,
				{ autoClose: 1500 }
			);

			setContactEditModalOpen(false);
			await fetchCompany();
		} catch (error) {
			console.error('Erro ao salvar contato:', error);

			let errorMessage = t.errorSavingContact;
			if (error?.response?.data?.message) {
				errorMessage = error.response.data.message;
			} else if (error?.message) {
				errorMessage = error.message;
			}

			toast.error(errorMessage);
			await fetchCompany();
		}
	};

	const handleSaveAddress = async data => {
		try {
			const base = editingAddress ? { ...editingAddress, ...data } : data;

			const payload = {
				company_uid: company.company_uid,
				address_id: base.address_id || 0,
				address_standard: base.standard || false,
				address_active: base.active || false,
				cep: base.cep,
				address: base.address,
				number: base.number,
				complement: base.complement || '',
				neighborhood: base.neighborhood,
				city: base.city,
				uf: base.uf,
				reference: base.reference || '',
				type_address: base.type_address || [0],
			};

			await saveCompanyAddress([payload]);

			toast.success(
				editingAddress
					? `${t.address} ${t.updatedWithSuccess}`
					: `${t.address} ${t.createdSuccessfully}`,
				{ autoClose: 1500 }
			);
			await fetchCompany();
			setAddressModalOpen(false);
		} catch (error) {
			console.error(error);
			toast.error(t.errorUpdatingAddress);
		}
	};

	const fetchCompany = async () => {
		try {
			const response = await api.get('/company/get-company');
			setData(response.data);
		} catch (error) {
			console.error('Erro ao buscar empresa:', error);
			toast.error(`${t.errorSearchingCompany}`);
			setData(null);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (fetchedRef.current) return;
		fetchedRef.current = true;
		fetchCompany();
	}, []);

	if (loading) {
		return (
			<div className="text-center mt-5">
				<CircularProgress />
				<p>
					{t.loading} {t.company}...
				</p>
			</div>
		);
	}

	if (!data) {
		return <p className="text-danger">{t.noRecords}</p>;
	}

	const { company, contacts, address } = data;

	const sortedContacts = contacts
		.filter(contact => contact.active === true)
		.sort((a, b) => (b.standard === true ? 1 : 0) - (a.standard === true ? 1 : 0));

	const itemsPerPage = 5;

	const totalPages = Math.ceil(sortedContacts.length / itemsPerPage);

	const paginatedContacts = sortedContacts.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage
	);

	console.log('roles', roles);
	return (
		<div className="container p-3">
			<div className="table-responsive">
				<table className="table table-bordered table-striped">
					<thead className="table-light">
						<tr>
							<th>{t.companyName}</th>
							<th>{t.email}</th>
							<th>{t.cnpj}</th>
							<th>{t.phone}</th>
							<th>{t.cellphone}</th>
							<th>{t.active}</th>
							<th>{t.action}</th>
						</tr>
					</thead>
					<tbody>
						<tr key={company?.company_uid || 'default'}>
							<td>{company?.name || t.noRecords}</td>
							<td>{company?.email || t.noRecords}</td>
							<td>{formatCNPJ(company?.cnpj) || t.noRecords}</td>
							<td>{formatPhone(company?.telefone) || t.noRecords}</td>
							<td>{formatMobile(company?.celular) || t.noRecords}</td>
							<td>{renderStatusIcon(company?.company_active)}</td>
							<td style={{ position: 'relative' }}>
								{roles?.Empresa?.edit_empresa && (
									<button
										className="btn btn-light btn-sm"
										onClick={() => {
											setForm({
												name: company.name || '',
												cnpj: company.cnpj || '',
												telefone: company.telefone || '',
												type_company_uid: company.type_company_uid || '',
												celular: company.celular || '',
												email: company.email || '',
												is_active: company.company_active ?? true,
												company_uid: company.company_uid || '',
											});
											setEditingCompany(company);
											setEditModalOpen(true);
										}}
										style={{
											padding: '4px',
											minWidth: 'auto',
											borderRadius: '50%',
										}}
										title={t.edit}
									>
										<EditIcon fontSize="small" />
									</button>
								)}
							</td>
						</tr>
					</tbody>
				</table>
			</div>

			<div className="mt-3 d-flex justify-content-between align-items-center mb-3">
				<h5 className="mt-4">{t.contacts}</h5>
				<Button
					className="d-flex align-items-center"
					onClick={() => {
						setEditingContact(null);
						setContactEditModalOpen(true);
					}}
					sx={{
						backgroundColor: 'var(--button-bg)',
						color: '#fff',
						textTransform: 'none',
						'&:hover': {
							filter: 'brightness(0.9)',
						},
					}}
				>
					<Add fontSize="small" className="me-1" /> {t.createNewContact}
				</Button>
			</div>
			{paginatedContacts && paginatedContacts.length > 0 ? (
				<>
					<table className="table table-bordered table-striped">
						<thead className="table-light">
							<tr>
								<th>{t.name}</th>
								<th>{t.email}</th>
								<th>{t.phone}</th>
								<th>{t.cellphone}</th>
								<th>{t.action}</th>
							</tr>
						</thead>
						<tbody>
							{paginatedContacts.map((contact, index) => (
								<tr key={contact.uuid || index}>
									<td>{contact.name}</td>
									<td>{contact.email}</td>
									<td>{contact.telefone}</td>
									<td>{contact.celular}</td>
									<td style={{ position: 'relative' }}>
										{roles?.Empresa?.edit_empresa && (
											<button
												className="btn btn-light btn-sm"
												onClick={() => {
													setEditingContact(contact);
													setContactEditModalOpen(true);
												}}
												style={{
													padding: '4px',
													minWidth: 'auto',
													borderRadius: '50%',
												}}
												title={`${t.edit} ${t.contact}`}
											>
												<EditIcon fontSize="small" />
											</button>
										)}
									</td>
								</tr>
							))}
						</tbody>
					</table>

					{sortedContacts.length > itemsPerPage && (
						<div className="d-flex justify-content-center mt-4">
							<nav aria-label="Paginação de contatos">
								<ul className="pagination gap-2">
									{/* Botão anterior */}
									<li
										className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}
									>
										<button
											className="page-link p-0 d-flex align-items-center justify-content-center"
											style={{
												width: '30px',
												height: '30px',
												borderRadius: '50%',
												fontWeight: 'bold',
												backgroundColor:
													currentPage === 1
														? 'var(--button-soft)'
														: 'transparent',
												color: currentPage === 1 ? '#999' : 'inherit',
												border: '1px solid var(--button-soft)',
												cursor:
													currentPage === 1 ? 'not-allowed' : 'pointer',
												transition: 'all 0.2s',
											}}
											onClick={() => setCurrentPage(currentPage - 1)}
											disabled={currentPage === 1}
											title={t.previousPage}
										>
											&lt;
										</button>
									</li>

									{Array.from({ length: totalPages }, (_, i) => i + 1).map(
										page => (
											<li key={page} className="page-item">
												<button
													className="page-link p-0 d-flex align-items-center justify-content-center"
													style={{
														width: '30px',
														height: '30px',
														borderRadius: '50%',
														fontWeight: '500',
														backgroundColor:
															currentPage === page
																? 'var(--button-bg)'
																: 'transparent',
														color:
															currentPage === page
																? '#fff'
																: 'inherit',
														border: '1px solid var(--button-soft)',
														transition: 'all 0.2s',
													}}
													onClick={() => setCurrentPage(page)}
												>
													{page}
												</button>
											</li>
										)
									)}

									<li
										className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}
									>
										<button
											className="page-link p-0 d-flex align-items-center justify-content-center"
											style={{
												width: '30px',
												height: '30px',
												borderRadius: '50%',
												fontWeight: 'bold',
												backgroundColor:
													currentPage === totalPages
														? 'var(--button-soft)'
														: 'transparent',
												color:
													currentPage === totalPages ? '#999' : 'inherit',
												border: '1px solid var(--button-soft)',
												cursor:
													currentPage === totalPages
														? 'not-allowed'
														: 'pointer',
												transition: 'all 0.2s',
											}}
											onClick={() => setCurrentPage(currentPage + 1)}
											disabled={currentPage === totalPages}
											title={t.nextPage}
										>
											&gt;
										</button>
									</li>
								</ul>
							</nav>
						</div>
					)}
				</>
			) : (
				<p>{t.noRecords}</p>
			)}
			<div className="mt-3 d-flex justify-content-between align-items-center mb-3">
				<h5 className="mt-4">{t.address}</h5>
				<Button
					className="d-flex align-items-center"
					onClick={() => {
						setEditingAddress(null);
						setAddressModalOpen(true);
					}}
					sx={{
						backgroundColor: 'var(--button-bg)',
						color: '#fff',
						textTransform: 'none',
						'&:hover': {
							filter: 'brightness(0.9)',
						},
					}}
				>
					<Add fontSize="small" className="me-1" /> {t.createNewAdrres}
				</Button>
			</div>
			{address && address.length > 0 ? (
				<table className="table table-bordered table-striped">
					<thead className="table-light">
						<tr>
							<th>{t.street}</th>
							<th>{t.number}</th>
							<th>{t.neighborhood}</th>
							<th>
								{t.city} - {t.state}
							</th>
							<th>{t.zipCode}</th>
							<th>{t.action}</th>
						</tr>
					</thead>
					<tbody>
						{address.map(addr => (
							<tr key={addr.address_id}>
								<td>{addr.address}</td>
								<td>{addr.number}</td>
								<td>{addr.neighborhood}</td>
								<td>{`${addr.city} - ${addr.uf}`}</td>
								<td>{addr.cep}</td>
								<td style={{ position: 'relative' }}>
									{roles?.Empresa?.edit_empresa && (
										<button
											className="btn btn-light btn-sm"
											onClick={() => {
												setEditingAddress(addr);
												setAddressModalOpen(true);
											}}
											title={`${t.edit} ${t.address}`}
										>
											<EditIcon fontSize="small" />
										</button>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			) : (
				<p>{t.noRecords}</p>
			)}
			{/* MODAL */}
			{editModalOpen && (
				<div className="modal-overlay" onClick={() => setEditModalOpen(false)}>
					<div className="modal-content" onClick={e => e.stopPropagation()}>
						<div
							className="modal-header text-white"
							style={{ backgroundColor: 'var(--button-bg)' }}
						>
							<h5 className="modal-title">
								{t.edit} {t.company}
							</h5>
						</div>

						<div className="modal-body">
							<div className="row">
								<div className="col-md-8">
									<FormField
										label={t.name}
										value={form.name}
										setValue={val => setForm({ ...form, name: val })}
									/>
								</div>

								<div className="col-md-4">
									<FormField
										label={t.cnpj}
										value={form.cnpj}
										setValue={val => setForm({ ...form, cnpj: val })}
										useCleave
										cleaveOptions={{
											delimiters: ['.', '.', '/', '-'],
											blocks: [2, 3, 3, 4, 2],
											numericOnly: true,
										}}
									/>
								</div>

								<div className="col-md-6">
									<FormField
										label={t.phone}
										value={form.telefone}
										setValue={val => setForm({ ...form, telefone: val })}
										useCleave
										cleaveOptions={{
											delimiters: ['(', ') ', '-'],
											blocks: [0, 2, 4, 4],
											numericOnly: true,
										}}
									/>
								</div>

								<div className="col-md-6">
									<FormField
										label={t.cellphone}
										value={form.celular}
										setValue={val => setForm({ ...form, celular: val })}
										useCleave
										cleaveOptions={{
											delimiters: ['(', ') ', '-'],
											blocks: [0, 2, 5, 4],
											numericOnly: true,
										}}
									/>
								</div>

								<div className="col-md-8">
									<FormField
										label={t.email}
										value={form.email}
										setValue={val => setForm({ ...form, email: val })}
									/>
								</div>
							</div>
						</div>

						<div className="modal-footer">
							<Button
								onClick={() => {
									setEditModalOpen(false);
									setEditingCompany(null);
									setErrors({});
								}}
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
								onClick={handleUpdate}
								sx={{
									backgroundColor: 'var(--button-bg)',
									color: '#fff',
									textTransform: 'none',
									'&:hover': {
										filter: 'brightness(0.9)',
									},
								}}
							>
								{t.save}
							</Button>
						</div>
					</div>
				</div>
			)}
			<AddressModal
				open={isAddressModalOpen}
				onClose={() => setAddressModalOpen(false)}
				address={editingAddress}
				onSave={handleSaveAddress}
			/>
			<ContactModal
				open={contactEditModalOpen}
				onClose={() => setContactEditModalOpen(false)}
				contact={editingContact}
				onSave={handleSaveContact}
			/>
			<ToastContainer position="top-right" autoClose={3000} />
		</div>
	);
}

export default Companys;
