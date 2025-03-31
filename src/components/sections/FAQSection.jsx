import React from 'react';
import FAQItem from '../FAQItem';
import ScrollReveal from '../ScrollReveal';
import SectionHeading from '../ui/SectionHeading';

const FAQSection = () => {
	const faqs = [
		{
			question: "Como posso começar a jogar convosco?",
			answer: "É simples! Para jogar, precisas de cumprir alguns requisitos básicos: ter mais de 18 anos, um bom microfone para comunicação clara, e uma conexão estável com ping abaixo de 150ms (o servidor é hospedado em Portugal). Ao entrares no servidor pela primeira vez, terás obrigatoriamente de completar dois quizzes: um sobre as nossas diretrizes e outro sobre as regras. Estes quizzes fazem parte do processo de registo inicial e são essenciais para começares a jogar. Podes também praticar estes quizzes aqui no website antes de entrares no servidor."
		},
		{
			question: "Que tipo de personagem posso criar?",
			answer: "No servidor VRP, terás a oportunidade de criar a tua personagem diretamente no jogo. Podes escolher entre várias opções de aparência e depois desenvolver a tua história através do roleplay. Lembra-te que o mais importante é criar uma personagem com profundidade e que se encaixe no ambiente do servidor."
		},
		{
			question: "Preciso passar por algum processo de aprovação?",
			answer: "Sim! Quando entrares no servidor pela primeira vez, terás de completar obrigatoriamente dois quizzes como parte do registo inicial: um sobre as nossas diretrizes e outro sobre as regras. Estes quizzes são feitos diretamente no servidor durante o teu primeiro acesso. Para te preparares, podes praticar estes mesmos quizzes aqui no website antes de tentares entrar no servidor. Este processo garante que todos os jogadores compreendem as nossas normas antes de começarem a sua experiência de roleplay."
		},
		{
			question: "Posso ter mais do que uma personagem?",
			answer: "Sim, o sistema VRP permite ter mais do que uma personagem. No entanto, existirão regras específicas sobre como estas personagens podem interagir entre si e quando podes alternar entre elas. Estas regras estão detalhadas no website e no jogo para garantir um ambiente de roleplay justo e imersivo."
		},
		{
			question: "Há requisitos mínimos de atividade?",
			answer: "Valorizamos jogadores ativos que contribuem para a comunidade e o ambiente de roleplay. Embora não existam requisitos rígidos de atividade, personagens inativas por longos períodos podem ser afetadas de várias formas, incluindo a perda de propriedades ou posições em organizações para manter o realismo do mundo."
		},
		{
			question: "O servidor é pago?",
			answer: "Não, a entrada no servidor é totalmente gratuita! Manteremos uma loja opcional onde poderás adquirir alguns itens cosméticos ou apoiar o desenvolvimento do servidor, mas isso nunca afetará o equilíbrio do jogo ou criará vantagens injustas."
		},
		{
			question: "De que PC preciso para jogar?",
			answer: "Para teres a melhor experiência, recomendamos um PC com pelo menos 8GB de RAM, processador i5 ou equivalente, e uma placa gráfica dedicada como uma NVIDIA GTX 1030. O FiveM com VRP não é extremamente exigente, mas um PC razoável garantirá uma experiência mais fluida."
		},
		{
			question: "Posso fazer streams do servidor?",
			answer: "Claro que podes! Até incentivamos que o faças. Pedimos apenas que sigas as nossas diretrizes de roleplay durante as transmissões e que respeites a experiência dos outros jogadores."
		},
		{
			question: "Como funciona o sistema VRP?",
			answer: "O VRP (vRP Framework) é um sistema popular para servidores de roleplay no FiveM. Ele fornece uma base sólida para funções como inventário, empregos, dinheiro, propriedades e mais. A nossa versão do VRP inclui adaptações personalizadas para melhorar a experiência e torná-la mais alinhada com a visão d'O Padrinho Roleplay, enquanto trabalhamos na nossa versão totalmente personalizada."
		},
		{
			question: "O que diferencia este servidor de outros servidores VRP?",
			answer: "Embora estejamos a usar o VRP como base inicial, implementámos várias modificações exclusivas e estamos a criar um ambiente de roleplay de qualidade com foco na imersão e interações significativas. Além disso, esta versão VRP é apenas o primeiro passo - estamos a desenvolver em paralelo a nossa versão totalmente personalizada que trará uma experiência de roleplay única."
		},
		{
			question: "Quando estará disponível a versão totalmente personalizada do servidor?",
			answer: "A versão totalmente personalizada do servidor está a ser desenvolvida em paralelo com a operação da versão VRP. Não temos uma data específica, mas partilharemos atualizações regulares sobre o progresso no nosso Discord. A versão VRP permitirá construir a comunidade enquanto aperfeiçoamos a experiência única que queremos oferecer."
		}
	];

	return (
		<div className="relative py-12 md:py-32">
			<div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/10 to-transparent"></div>
			<div className="max-w-7xl mx-auto px-4 md:px-6 relative">
				<div className="flex flex-col items-center mb-12 md:mb-20">
					<ScrollReveal>
						<SectionHeading title="Perguntas Frequentes" id="faq" />
					</ScrollReveal>
				</div>
				<div className="max-w-3xl mx-auto">
					{faqs.map((faq, index) => (
						<ScrollReveal key={index} delay={index * 0.1} direction={index % 2 === 0 ? 'left' : 'right'}>
							<FAQItem {...faq} />
						</ScrollReveal>
					))}
				</div>
			</div>
		</div>
	);
};

export default FAQSection;