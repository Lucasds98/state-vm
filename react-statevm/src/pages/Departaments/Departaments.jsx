import React, { useEffect, useState, useRef } from 'react';
import { Add, MoreVert } from '@mui/icons-material';
import { Button } from '@mui/material';
import { useLanguage } from '../../context/LanguageContext';
import { z } from 'zod';
import './Departaments.css';

const fakeDepartaments = [
	{ id: '01', name: 'Company 01' },
	{ id: '02', name: 'Company 02' },
	{ id: '03', name: 'Company 03' },
];

function Departaments() {
	const [departaments, setDepartaments] = useState(fakeDepartaments);
	const [modalOpen, setModalOpen] = useState(false);
	const dropdownRefs = useRef({});
	const [openDropdownId, setOpenDropdownId] = useState(null);

	const [form, setForm] = useState({ name: '' });
	const [errors, setErrors] = useState({});
	const { t } = useLanguage();

	const departamentsSchema = z.object({
		name: z.string().min(1, `${t.departamentName} ${t.isRequired}`),
	});

	const toggleDropdown = id => {
		setOpenDropdownId(prev => (prev === id ? null : id));
	};

	const handleSubmit = () => {
		const result = departamentsSchema.safeParse(form);
		if (!result.success) {
			const fieldErrors = result.error.flatten().fieldErrors;
			setErrors(fieldErrors);
			return;
		}
		setDepartaments([
			...departaments,
			{ id: `${departaments.length + 1}`.padStart(2, '0'), name: form.name },
		]);
		setModalOpen(false);
		setForm({ name: '' });
		setErrors({});
	};

	useEffect(() => {
		const handleClickOutside = event => {
			const currentRef = dropdownRefs.current[openDropdownId];
			if (currentRef && !currentRef.contains(event.target)) {
				setOpenDropdownId(null);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [openDropdownId]);

	return (
		<div className="container p-3">
			<div className="d-flex justify-content-between align-items-center mb-3">
				<h6>{t.titleDepartaments}</h6>
				<Button
					className="d-flex align-items-center"
					onClick={() => setModalOpen(true)}
					sx={{
						backgroundColor: 'var(--button-bg)',
						color: '#fff',
						textTransform: 'none',
						'&:hover': {
							filter: 'brightness(0.9)',
						},
					}}
				>
					<Add fontSize="small" className="me-1" /> {t.createNewDepartament}
				</Button>
			</div>

			<div className="table-responsive">
				<table className="table table-bordered table-striped">
					<thead className="table-light">
						<tr>
							<th>{t.action}</th>
							<th>{t.code}</th>
							<th>{t.departamentName}</th>
						</tr>
					</thead>
					<tbody>
						{departaments.map(departaments => (
							<tr key={departaments.id}>
								<td
									style={{ position: 'relative' }}
									ref={el => (dropdownRefs.current[departaments.id] = el)}
								>
									<button
										className="btn btn-light btn-sm"
										onClick={() => toggleDropdown(departaments.id)}
									>
										{t.changes} <MoreVert fontSize="small" />
									</button>

									{openDropdownId === departaments.id && (
										<ul
											className="dropdown-menu show"
											style={{ position: 'absolute', zIndex: 10 }}
										>
											<li>
												<button className="dropdown-item">Option 1</button>
											</li>
											<li>
												<button className="dropdown-item">Option 2</button>
											</li>
											<li>
												<button className="dropdown-item">Option 3</button>
											</li>
										</ul>
									)}
								</td>
								<td>{departaments.id}</td>
								<td>{departaments.name}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{modalOpen && (
				<div className="modal-overlay" onClick={() => setModalOpen(false)}>
					<div className="modal-content" onClick={e => e.stopPropagation()}>
						<div
							className="modal-header text-white"
							style={{ backgroundColor: 'var(--button-bg)' }}
						>
							<h5 className="modal-title">
								<Add fontSize="small" className="me-1" />
								{t.createNewDepartament}
							</h5>
						</div>
						<div className="modal-body">
							<div className="mb-3">
								<label className="form-label">{t.departamentName}</label>
								<input
									type="text"
									className="form-control"
									value={form.name}
									onChange={e => setForm({ ...form, name: e.target.value })}
								/>
								{errors.name && (
									<div className="text-danger small">{errors.name[0]}</div>
								)}
							</div>
						</div>
						<div className="modal-footer">
							<Button
								onClick={() => setModalOpen(false)}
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
								onClick={handleSubmit}
								sx={{
									backgroundColor: 'var(--button-bg)',
									color: '#fff',
									textTransform: 'none',
									'&:hover': {
										filter: 'brightness(0.9)',
									},
								}}
							>
								{t.createNewDepartament}
							</Button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

export default Departaments;
