import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import './ContactForm.css';

const contactSchema = z.object({
	nome: z.string().min(1, 'Nome é obrigatório'),
	email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
	mensagem: z.string().min(1, 'Mensagem é obrigatória'),
});

export default function ContactForm() {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(contactSchema),
	});

	const onSubmit = data => {
		alert('Mensagem enviada com sucesso!');
		console.log('Formulário enviado:', data);
		reset();
	};

	return (
		<motion.div
			className="contact-form-container"
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8 }}
			viewport={{ once: true }}
		>
			<motion.form
				className="contact-form"
				onSubmit={handleSubmit(onSubmit)}
				initial={{ scale: 0.95, opacity: 0 }}
				whileInView={{ scale: 1, opacity: 1 }}
				transition={{ delay: 0.2, duration: 0.6 }}
			>
				<div className="form-group">
					<label htmlFor="nome">👤 Nome</label>
					<input type="text" id="nome" placeholder="Seu nome" {...register('nome')} />
					{errors.nome && <span className="error">{errors.nome.message}</span>}
				</div>

				<div className="form-group">
					<label htmlFor="email">📧 E-mail</label>
					<input
						type="email"
						id="email"
						placeholder="Seu e-mail"
						{...register('email')}
					/>
					{errors.email && <span className="error">{errors.email.message}</span>}
				</div>

				<div className="form-group">
					<label htmlFor="mensagem">💬 Mensagem</label>
					<textarea
						id="mensagem"
						rows="5"
						placeholder="Digite sua mensagem"
						{...register('mensagem')}
					/>
					{errors.mensagem && <span className="error">{errors.mensagem.message}</span>}
				</div>

				<motion.button
					type="submit"
					className="submit-button"
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
				>
					🚀 Enviar Mensagem
				</motion.button>
			</motion.form>

			{/* Mapa */}
			<motion.div
				className="map-container"
				initial={{ opacity: 0, y: 40 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.3, duration: 0.7 }}
			>
				<iframe
					title="Localização StateVM"
					src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.747646470499!2d-46.65657108446772!3d-23.578008768791295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c3270d3f1d%3A0x56e9d4d017e7b41f!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1720000000000!5m2!1spt-BR!2sbr"
					width="100%"
					height="300"
					style={{ border: 0, borderRadius: '12px', marginTop: '2rem' }}
					allowFullScreen=""
					loading="lazy"
				></iframe>
			</motion.div>
		</motion.div>
	);
}
