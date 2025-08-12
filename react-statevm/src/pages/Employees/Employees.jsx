import React, { useEffect, useState, useRef } from 'react';
import { Add, MoreVert, Visibility } from '@mui/icons-material';
import { Button } from '@mui/material';
import { useLanguage } from '../../context/LanguageContext';
import { z } from 'zod';
import './Employees.css';

// Fake Data
const fakeEmployees = [
	{
		id: '01',
		name: 'Sala de Aula Teste',
		type: 'Desenvolvimento',
		sectors: ['Desenvolvimento', 'Publicidade', 'Fiscal'],
	},
	{ id: '02', name: 'Projeto Interno', type: 'Marketing', sectors: ['Desenvolvimento'] },
	{ id: '03', name: 'Iniciativa Nova', type: 'RH', sectors: ['Desenvolvimento', 'Fiscal'] },
];

const fakeSectors = ['Desenvolvimento', 'Publicidade', 'Fiscal', 'Administração'];

function Employees() {
	const [employees, setEmployees] = useState(fakeEmployees);
	const [modalOpen, setModalOpen] = useState(false);
	const [sectorModalOpen, setSectorModalOpen] = useState(false);
	const [selectedSectors, setSelectedSectors] = useState(['Desenvolvimento', 'Publicidade']);
	const dropdownRefs = useRef({});
	const [openDropdownId, setOpenDropdownId] = useState(null);
	const [form, setForm] = useState({ name: '', type: '' });
	const [errors, setErrors] = useState({});
	const { t, language, setLanguage } = useLanguage();

	const employeesSchema = z.object({
		name: z.string().min(1, `${t.employeesName} ${t.isRequired}`),
		type: z.string().min(1, `${t.employeesType} ${t.isRequired}`),
	});

	const toggleSector = name => {
		setSelectedSectors(prev =>
			prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
		);
	};

	const toggleDropdown = id => {
		setOpenDropdownId(prev => (prev === id ? null : id));
	};

	const handleSubmit = () => {
		const result = employeesSchema.safeParse(form);
		if (!result.success) {
			const fieldErrors = result.error.flatten().fieldErrors;
			setErrors(fieldErrors);
			return;
		}
		setEmployees([
			...employees,
			{
				id: `${employees.length + 1}`.padStart(2, '0'),
				name: form.name,
				type: form.type,
				sectors: selectedSectors,
			},
		]);
		setModalOpen(false);
		setForm({ name: '', type: '' });
		setSelectedSectors([]);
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
				<h6>{t.titleEmployees}</h6>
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
					<Add fontSize="small" className="me-1" /> {t.createNewEmployees}
				</Button>
			</div>

			<div className="table-responsive">
				<table className="table table-bordered table-striped">
					<thead className="table-light">
						<tr>
							<th>{t.action}</th>
							<th>{t.code}</th>
							<th>{t.employeesName}</th>
							<th>{t.employeesType}</th>
							<th>{t.sectors}</th>
						</tr>
					</thead>
					<tbody>
						{employees.map(employee => (
							<tr key={employee.id}>
								<td
									style={{ position: 'relative' }}
									ref={el => (dropdownRefs.current[employee.id] = el)}
								>
									<button
										className="btn btn-light btn-sm"
										onClick={() => toggleDropdown(employee.id)}
									>
										{t.changes} <MoreVert fontSize="small" />
									</button>

									{openDropdownId === employee.id && (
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
								<td>{employee.id}</td>
								<td>{employee.name}</td>
								<td>{employee.type}</td>
								<td>
									{employee.sectors && employee.sectors.length > 0
										? employee.sectors.join(', ')
										: '-'}
								</td>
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
								{t.createNewEmployees}
							</h5>
						</div>
						<div className="modal-body">
							<div className="mb-3">
								<label className="form-label">{t.employeesName}</label>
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
								<label className="form-label">{t.employeesType}</label>
								<input
									type="text"
									className="form-control"
									value={form.type}
									onChange={e => setForm({ ...form, type: e.target.value })}
								/>
								{errors.type && (
									<div className="text-danger small">{errors.type[0]}</div>
								)}
							</div>
							<strong>{t.sectorsParticipated}:</strong> {selectedSectors.join(', ')}
							<div className="text-center mt-3">
								<Button
									onClick={() => setSectorModalOpen(true)}
									sx={{
										backgroundColor: 'var(--button-bg)',
										color: '#fff',
										textTransform: 'none',
										'&:hover': {
											filter: 'brightness(0.9)',
										},
									}}
									startIcon={<Visibility fontSize="small" />}
								>
									{t.openTheSectors}
								</Button>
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
								{t.createNewEmployees}
							</Button>
						</div>
					</div>
				</div>
			)}

			{sectorModalOpen && (
				<div className="modal-overlay" onClick={() => setSectorModalOpen(false)}>
					<div className="modal-content small-modal" onClick={e => e.stopPropagation()}>
						<div className="modal-header text-white">
							<h5 className="modal-title">{t.titleParticipants}</h5>
						</div>
						<div className="modal-body">
							<p className="mb-2 fw-bold">{t.employees}</p>
							{fakeSectors.map(name => (
								<div key={name} className="form-check">
									<input
										className="form-check-input"
										type="checkbox"
										checked={selectedSectors.includes(name)}
										onChange={() => toggleSector(name)}
									/>
									<label className="form-check-label">{name}</label>
								</div>
							))}
						</div>
						<div className="modal-footer">
							<Button
								onClick={() => setSectorModalOpen(false)}
								sx={{
									backgroundColor: 'var(--button-soft)',
									color: '#fff',
									textTransform: 'none',
									'&:hover': { filter: 'brightness(0.9)' },
								}}
							>
								{t.close}
							</Button>
							<Button
								onClick={() => setSectorModalOpen(false)}
								sx={{
									backgroundColor: 'var(--button-bg)',
									color: '#fff',
									textTransform: 'none',
									'&:hover': { filter: 'brightness(0.9)' },
								}}
							>
								{t.saveChanges}
							</Button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

export default Employees;
