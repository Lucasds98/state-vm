import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './PricingCards.css';

const plans = [
	{
		title: 'FREE',
		price: '$0',
		description: 'Perfect for passion projects & simple websites.',
		features: [
			'Unlimited API requests',
			'50,000 monthly active users',
			'500 MB database size',
			'5 GB bandwidth',
			'1 GB file storage',
			'Community support',
		],
		note: 'Free projects are paused after 1 week of inactivity. Limit of 2 active projects.',
		buttonText: 'Start for Free',
	},
	{
		title: 'PRO',
		price: '$25',
		description: 'For production applications with the power to scale.',
		features: [
			'100,000 monthly active users',
			'8 GB disk size per project',
			'250 GB bandwidth',
			'100 GB file storage',
			'Email support',
			'Daily backups stored for 7 days',
			'7-day log retention',
		],
		note: '$10 in compute credits included',
		buttonText: 'Get Started',
	},
	{
		title: 'TEAM',
		price: '$599',
		description: 'Add features such as SSO, control over backups, and industry certifications.',
		features: [
			'Everything in Pro Plan',
			'SOC2, HIPAA (add-on)',
			'Read-only access',
			'SSO for dashboard',
			'Priority support & SLAs',
			'14-day backups',
			'28-day log retention',
		],
		note: '$10 in compute credits included',
		buttonText: 'Get Started',
	},
	{
		title: 'ENTERPRISE',
		price: 'Custom',
		description: 'For large-scale applications running internet scale workloads.',
		features: [
			'Designated support manager',
			'Uptime SLAs',
			'BYO Cloud supported',
			'24×7×365 enterprise support',
			'Private Slack channel',
			'Custom security questionnaires',
		],
		note: '',
		buttonText: 'Contact Us',
	},
];

const PricingCards = () => {
	const [selectedIndex, setSelectedIndex] = useState(null);

	return (
		<div className="pricing-wrapper">
			{plans.map((plan, index) => (
				<motion.div
					key={index}
					className={`pricing-card ${selectedIndex === index ? 'selected' : ''}`}
					initial={{ opacity: 0, y: 30 }}
					animate={{
						opacity: 1,
						y: 0,
						scale: selectedIndex === index ? 1.05 : 1, // aqui está a mágica
					}}
					transition={{
						delay: index * 0.1,
						duration: 0.4,
						type: 'spring',
						stiffness: 250,
					}}
					viewport={{ once: true }}
					onClick={() => setSelectedIndex(index)}
				>
					<h3>{plan.title}</h3>
					<p className="price">
						{plan.price} <span>/ month</span>
					</p>
					<p className="description">{plan.description}</p>
					{plan.note && <p className="note">{plan.note}</p>}
					<ul>
						{plan.features.map((feature, idx) => (
							<li key={idx}>✔ {feature}</li>
						))}
					</ul>
					<button className="pricing-button">{plan.buttonText}</button>
				</motion.div>
			))}
		</div>
	);
};

export default PricingCards;
