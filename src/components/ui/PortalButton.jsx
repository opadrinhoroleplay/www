import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import LightButton from './LightButton';

const PortalButton = ({ className }) => {
	const handlePortalClick = e => {
		e.preventDefault();
		window.location.href = 'https://portal.opadrinhoroleplay.pt';
	};

	return (
		<LightButton
			// onClick={handlePortalClick}
			title="Utiliza o portal para gerir as tuas personagens, candidaturas, oportunidades e etc."
			leftIcon={<LayoutDashboard className="w-5 h-5 transition-transform duration-300 ease-out group-hover:scale-110" />}
			aria-label="Registar-se no portal da comunidade"
			className={className}
		>
			Entrar no Portal
		</LightButton>
	);
};

export default PortalButton; 