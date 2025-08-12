import React, { useEffect, useState, useRef } from 'react';
import { Add, MoreVert, Visibility } from '@mui/icons-material';
import { Button } from '@mui/material';
import { useLanguage } from '../../context/LanguageContext';
import { z } from 'zod';
import './Projects.css';

// Fake Data
const fakeProjects = [
	{
		id: '01',
		name: 'Sala de Aula Teste',
		sector: 'Desenvolvimento',
		staffs: ['Lucas Santos', 'Braian Lima'],
	},
	{ id: '02', name: 'Projeto Interno', sector: 'Marketing', staffs: ['Lucas Santos'] },
	{ id: '03', name: 'Iniciativa Nova', sector: 'RH', staffs: ['Braian Lima'] },
];

const fakeStaffs = ['Lucas Santos', 'Braian Lima', 'Lucas Giehl', 'Vitor Roque'];

function Projects() {
	const [projects, setProjects] = useState(fakeProjects);
	const [modalOpen, setModalOpen] = useState(false);
	const [staffModalOpen, setStaffModalOpen] = useState(false);
	const [selectedStaffs, setSelectedStaffs] = useState(['Lucas Santos', 'Braian Lima']);
	const dropdownRefs = useRef({});
	const [openDropdownId, setOpenDropdownId] = useState(null);
	const [form, setForm] = useState({ name: '', sector: '' });
	const [errors, setErrors] = useState({});
	const { t, language, setLanguage } = useLanguage();

	const projectSchema = z.object({
		name: z.string().min(1, `${t.projectName} ${t.isRequired}`),
		sector: z.string().min(1, `${t.sectorName} ${t.isRequired}`),
	});

	const toggleStaff = name => {
		setSelectedStaffs(prev =>
			prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
		);
	};

	const toggleDropdown = id => {
		setOpenDropdownId(prev => (prev === id ? null : id));
	};

	const handleSubmit = () => {
		const result = projectSchema.safeParse(form);
		if (!result.success) {
			const fieldErrors = result.error.flatten().fieldErrors;
			setErrors(fieldErrors);
			return;
		}
		setProjects([
			...projects,
			{
				id: `${projects.length + 1}`.padStart(2, '0'),
				name: form.name,
				sector: form.sector,
				staffs: selectedStaffs,
			},
		]);
		setModalOpen(false);
		setForm({ name: '', sector: '' });
		setSelectedStaffs([]);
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
				<h6>{t.titleProject}</h6>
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
					<Add fontSize="small" className="me-1" /> {t.createNewProject}
				</Button>
			</div>

			<div className="table-responsive">
				<table className="table table-bordered table-striped">
					<thead className="table-light">
						<tr>
							<th>{t.action}</th>
							<th>{t.code}</th>
							<th>{t.projectName}</th>
							<th>{t.sectorName}</th>
						</tr>
					</thead>
					<tbody>
						{projects.map(project => (
							<tr key={project.id}>
								<td
									style={{ position: 'relative' }}
									ref={el => (dropdownRefs.current[project.id] = el)}
								>
									<button
										className="btn btn-light btn-sm"
										onClick={() => toggleDropdown(project.id)}
									>
										{t.changes} <MoreVert fontSize="small" />
									</button>

									{openDropdownId === project.id && (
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
								<td>{project.id}</td>
								<td>{project.name}</td>
								<td>{project.sector}</td>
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
								{t.createNewProject}
							</h5>
						</div>
						<div className="modal-body">
							<div className="mb-3">
								<label className="form-label">{t.projectName}</label>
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
								<label className="form-label">{t.sectorName}</label>
								<input
									type="text"
									className="form-control"
									value={form.sector}
									onChange={e => setForm({ ...form, sector: e.target.value })}
								/>
								{errors.sector && (
									<div className="text-danger small">{errors.sector[0]}</div>
								)}
							</div>
							<strong>{t.staffsParticipated}:</strong> {selectedStaffs.join(', ')}
							<div className="text-center mt-3">
								<Button
									onClick={() => setStaffModalOpen(true)}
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
									{t.openTheEmployees}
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
								{t.createNewProject}
							</Button>
						</div>
					</div>
				</div>
			)}

			{staffModalOpen && (
				<div className="modal-overlay" onClick={() => setStaffModalOpen(false)}>
					<div className="modal-content small-modal" onClick={e => e.stopPropagation()}>
						<div className="modal-header text-white">
							<h5 className="modal-title">{t.titleParticipants}</h5>
						</div>
						<div className="modal-body">
							<p className="mb-2 fw-bold">{t.employees}</p>
							{fakeStaffs.map(name => (
								<div key={name} className="form-check">
									<input
										className="form-check-input"
										type="checkbox"
										checked={selectedStaffs.includes(name)}
										onChange={() => toggleStaff(name)}
									/>
									<label className="form-check-label">{name}</label>
								</div>
							))}
						</div>
						<div className="modal-footer">
							<Button
								onClick={() => setStaffModalOpen(false)}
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
								onClick={() => setStaffModalOpen(false)}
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

export default Projects;
