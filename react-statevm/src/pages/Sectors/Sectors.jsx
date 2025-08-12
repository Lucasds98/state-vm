import React, { useEffect, useState, useRef } from 'react';
import { Add, MoreVert } from '@mui/icons-material';
import { Button } from '@mui/material';
import { useLanguage } from '../../context/LanguageContext';
import { z } from 'zod';
import './Sectors.css';

// Fake Data
const fakeSectors = [
	{ id: '01', name: 'Desenvolvimento', departament: 'Tecnologia' },
	{ id: '02', name: 'Publicidade', departament: 'Marketing' },
	{ id: '03', name: 'Fiscal', departament: 'Financeiro' },
];

function Sectors() {
	const [sectors, setSectors] = useState(fakeSectors);
	const [modalOpen, setModalOpen] = useState(false);
	const dropdownRefs = useRef({});
	const [openDropdownId, setOpenDropdownId] = useState(null);
	const [form, setForm] = useState({ name: '', departament: '' });
	const [errors, setErrors] = useState({});
	const { t, language, setLanguage } = useLanguage();

	const sectorsSchema = z.object({
		name: z.string().min(1, `${t.sectorName} ${t.isRequired}`),
		departament: z.string().min(1, `${t.departamentName} ${t.isRequired}`),
	});

	const toggleDropdown = id => {
		setOpenDropdownId(prev => (prev === id ? null : id));
	};

	const handleSubmit = () => {
		const result = sectorsSchema.safeParse(form);
		if (!result.success) {
			const fieldErrors = result.error.flatten().fieldErrors;
			setErrors(fieldErrors);
			return;
		}
		setSectors([
			...sectors,
			{
				id: `${sectors.length + 1}`.padStart(2, '0'),
				name: form.name,
				departament: form.departament,
			},
		]);
		setModalOpen(false);
		setForm({ name: '', departament: '' });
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
				<h6>{t.titleSector}</h6>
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
					<Add fontSize="small" className="me-1" /> {t.createNewSector}
				</Button>
			</div>

			<div className="table-responsive">
				<table className="table table-bordered table-striped">
					<thead className="table-light">
						<tr>
							<th>{t.action}</th>
							<th>{t.code}</th>
							<th>{t.sectorName}</th>
							<th>{t.departamentName}</th>
						</tr>
					</thead>
					<tbody>
						{sectors.map(sector => (
							<tr key={sector.id}>
								<td
									style={{ position: 'relative' }}
									ref={el => (dropdownRefs.current[sector.id] = el)}
								>
									<button
										className="btn btn-light btn-sm"
										onClick={() => toggleDropdown(sector.id)}
									>
										{t.changes} <MoreVert fontSize="small" />
									</button>

									{openDropdownId === sector.id && (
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
								<td>{sector.id}</td>
								<td>{sector.name}</td>
								<td>{sector.departament}</td>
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
								{t.createNewSector}
							</h5>
						</div>
						<div className="modal-body">
							<div className="mb-3">
								<label className="form-label">{t.sectorName}</label>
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
							<div className="mb-3">
								<label className="form-label">{t.departamentName}</label>
								<input
									type="text"
									className="form-control"
									value={form.departament}
									onChange={e =>
										setForm({ ...form, departament: e.target.value })
									}
								/>
								{errors.departament && (
									<div className="text-danger small">{errors.departament[0]}</div>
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
								{t.createNewSector}
							</Button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

export default Sectors;
