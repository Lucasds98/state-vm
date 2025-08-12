export const logoutUser = navigate => {
	localStorage.removeItem('token');
	navigate('/');
};

// Formata telefone fixo: (41)3333-3333
export const formatPhone = value => {
	if (!value) return '';
	const digits = value.replace(/\D/g, '');
	return digits.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
};

// Formata celular: (41)99999-9999
export const formatMobile = value => {
	if (!value) return '';
	const digits = value.replace(/\D/g, '');
	return digits.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
};

// Formata CNPJ: 222.222.222/0001-02
export const formatCNPJ = value => {
	if (!value) return '';

	// Remove tudo que não for número
	const digits = value.toString().replace(/\D/g, '');

	// Verifica se tem 14 dígitos
	if (digits.length !== 14) return value;

	// Aplica a máscara
	return digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
};

// Formata CPF: 618.064.000-77
export const formatCPF = value => {
	if (!value) return '';
	const digits = value.replace(/\D/g, '');
	return digits.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
};

export function formatPhone1(value) {
	if (!value) return '';

	const digits = value.replace(/\D/g, '').slice(0, 10);

	if (digits.length === 0) return '';

	if (digits.length < 3) return '(' + digits;

	if (digits.length < 7) {
		return '(' + digits.slice(0, 2) + ')' + digits.slice(2);
	}

	return '(' + digits.slice(0, 2) + ')' + digits.slice(2, 6) + '-' + digits.slice(6);
}

export function formatMobile1(value) {
	if (!value) return '';

	const digits = value.replace(/\D/g, '').slice(0, 11);

	if (digits.length === 0) return '';

	if (digits.length < 3) {
		return '(' + digits;
	}

	if (digits.length < 11) {
		return '(' + digits.slice(0, 2) + ') ' + digits.slice(2);
	}

	return '(' + digits.slice(0, 2) + ') ' + digits.slice(2, 7) + '-' + digits.slice(7);
}

export function formatCNPJ1(value) {
	if (!value) return '';

	const digits = value.replace(/\D/g, '').slice(0, 14);

	let formatted = '';

	if (digits.length > 0) {
		formatted = digits.slice(0, 2);
	}
	if (digits.length >= 3) {
		formatted += '.' + digits.slice(2, 5);
	}
	if (digits.length >= 6) {
		formatted += '.' + digits.slice(5, 8);
	}
	if (digits.length >= 9) {
		formatted += '/' + digits.slice(8, 12);
	}
	if (digits.length >= 13) {
		formatted += '-' + digits.slice(12, 14);
	}

	return formatted;
}
