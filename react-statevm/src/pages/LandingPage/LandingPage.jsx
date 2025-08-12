import React, { useEffect } from 'react';
import Lottie from 'lottie-react';
import AOS from 'aos';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import vmAnimation from '../../assets/lottie/vm.json';
import ContactForm from '../../components/ContactForm/ContactForm';
('../../components/ContactForm/ContactForm');
import PricingCards from '../../components/PricingCards/PricingCards';
import './LandingPage.css';
import 'aos/dist/aos.css';

const LandingPage = () => {
	const navigate = useNavigate();
	useEffect(() => {
		AOS.init({
			duration: 800,
			once: true,
			easing: 'ease-in-out',
		});

		window.addEventListener('load', AOS.refresh);
		return () => window.removeEventListener('load', AOS.refresh);
	}, []);

	useEffect(() => {
		document.body.classList.add('landing-page');

		return () => {
			document.body.classList.remove('landing-page');
		};
	}, []);

	return (
		<>
			<Lottie
				animationData={vmAnimation}
				loop
				autoplay
				style={{
					position: 'fixed',
					top: '50%',
					left: '0%',
					transform: 'translateY(-50%)',
					width: 'auto',
					maxWidth: '300px',
					height: '100vh',
					maxHeight: '500px',
					opacity: 0.25,
					zIndex: -10,
					pointerEvents: 'none',
				}}
			/>

			<Lottie
				animationData={vmAnimation}
				loop
				autoplay
				style={{
					position: 'fixed',
					top: '50%',
					right: '0%',
					transform: 'translateY(-50%)',
					width: 'auto',
					maxWidth: '300px',
					height: '100vh',
					maxHeight: '500px',
					opacity: 0.25,
					zIndex: -10,
					pointerEvents: 'none',
				}}
			/>
			<div className="landing-container">
				<div className="landing-overlay">
					{/* Header animado */}
					<motion.header
						className="landing-header"
						initial={{ y: -80, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						transition={{ duration: 0.8 }}
					>
						<div className="nav-left">
							<a
								href="#about"
								onClick={e => {
									e.preventDefault();
									const section = document.querySelector(
										e.target.getAttribute('href')
									);
									if (section) {
										section.scrollIntoView({
											behavior: 'smooth',
											block: 'start',
										});
									}
								}}
							>
								About
							</a>
							<a
								href="#contact"
								onClick={e => {
									e.preventDefault();
									const section = document.querySelector(
										e.target.getAttribute('href')
									);
									if (section) {
										section.scrollIntoView({
											behavior: 'smooth',
											block: 'start',
										});
									}
								}}
							>
								Contact
							</a>
							<a
								href="#pricing"
								onClick={e => {
									e.preventDefault();
									const section = document.querySelector(
										e.target.getAttribute('href')
									);
									if (section) {
										section.scrollIntoView({
											behavior: 'smooth',
											block: 'start',
										});
									}
								}}
							>
								Pricing
							</a>
						</div>
						<div className="nav-right">
							<motion.button
								className="login-button"
								whileHover={{ scale: 1.08 }}
								whileTap={{ scale: 0.95 }}
								transition={{ type: 'spring', stiffness: 300 }}
								onClick={() => navigate('/login')}
							>
								Login
							</motion.button>
						</div>
					</motion.header>

					{/* Parte 2, 3 virão aqui */}
					<motion.main
						className="landing-main"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.5, duration: 1 }}
					>
						<motion.h1
							initial={{ scale: 0.8, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							transition={{ delay: 0.7, duration: 0.8 }}
						>
							Welcome to <span>StateVM</span>
						</motion.h1>

						<motion.p
							initial={{ y: 30, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ delay: 1.1, duration: 0.8 }}
						>
							Virtual power. Real savings.
						</motion.p>
					</motion.main>
				</div>
				<section id="about" data-aos="fade-up" className="about-section">
					<h2>About StateVM</h2>
					<p>
						A StateVM é uma plataforma de virtualização energética que transforma a
						forma como empresas e residências consomem e otimizam energia digitalmente.
						Unindo tecnologia de ponta com automação inteligente, oferecemos soluções
						escaláveis que reduzem custos, aumentam a eficiência e promovem
						sustentabilidade.
						<br />
						<br />
						Nossa missão é simplificar a gestão de recursos energéticos por meio de
						interfaces intuitivas, dados em tempo real e uma arquitetura baseada em
						nuvem. Com foco em inovação contínua, criamos um ecossistema onde cada watt
						virtualizado representa um passo rumo a um futuro mais inteligente e
						econômico.
					</p>
				</section>
				<section id="contact" data-aos="fade-up" className="contact-section">
					<h2>Contact StateVM</h2>
					<ContactForm />
				</section>
				<section id="pricing" data-aos="fade-up" className="pricing-section">
					<h2>Pricing StateVM</h2>
					<PricingCards />
				</section>
			</div>
		</>
	);
};

export default LandingPage;
