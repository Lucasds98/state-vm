import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './MyAccount.css';

export default function MyAccount() {
	const { t } = useLanguage();

	return (
		<div className="myaccount-container">
			<h2 className="myaccount-title">{t.myAccount}</h2>
			<div className="myaccount-box">
				<p>
					<strong>{t.name}:</strong> Lucas Vitaski
				</p>
				<p>
					<strong>{t.email}:</strong> lucas@example.com
				</p>
				<p>
					<strong>{t.company}:</strong> StateVM
				</p>
				<p>
					<strong>{t.position}:</strong> Tech Lead Front-End
				</p>
			</div>
		</div>
	);
}
