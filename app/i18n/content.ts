export type Locale = 'pt' | 'en' | 'es';

export const dictionaries = {
	pt: {
		seo: {
			title: 'TCarneiro — Escavações e Aluguer de Máquinas no Algarve',
			description:
				'Escavação, terraplanagem e aluguer de máquinas com operador no Algarve. Frota própria, resposta rápida, base em Lagos.',
		},
		nav: {
			services: 'Serviços',
			fleet: 'Frota',
			process: 'Como Funciona',
			coverage: 'Zona',
			contact: 'Contacto',
			cta: 'Pedir Orçamento',
		},
		hero: {
			badge: 'Disponibilidade esta semana no Algarve',
			title: 'Porque sua obra não pode parar.',
			description:
				'Escavação, movimentação de terras e aluguer de máquinas com operador, no Algarve. Frota própria, operador com 15 anos de experiência, e um telefone que atende mesmo ao sábado.',
			primary: '📞 Ligar Agora',
			secondary: 'Pedir Orçamento →',
			tag: 'Frota própria — pronta a sair',
		},
		sections: {
			eyebrowServices: 'O que fazemos',
			eyebrowFleet: 'A frota',
			eyebrowProcess: 'Como funciona',
			eyebrowWhy: 'Porquê a TCarneiro',
			eyebrowCoverage: 'Zona de cobertura',
			eyebrowTestimonials: 'Quem já trabalhou connosco',
			eyebrowForm: 'Solicite um orçamento',
			eyebrowContact: 'Contacto',
			servicesTitle: 'Uma máquina para cada fase da sua obra',
			servicesLead:
				'Do primeiro corte de terra à limpeza final do terreno. Trabalhamos com particulares, construtoras e empresas de imobiliário em todo o Algarve.',
			fleetTitle: 'Equipamento próprio. Sempre revisto, sempre pronto.',
			fleetLead:
				'Não subcontratamos a máquina que aparece na sua obra — é nossa, e é o nosso nome que está em jogo em cada trabalho.',
			processTitle: 'Do telefonema à máquina no terreno',
			whyTitle:
				'Quem trabalha no Algarve há 15 anos conhece o terreno — literalmente.',
			coverageTitle: 'Base em Lagos. Presente em todo o Barlavento.',
			coverageLead:
				'Deslocação incluída na maioria dos concelhos abaixo — pergunta-nos pelo teu.',
			testimonialsTitle: 'A reputação constrói-se obra a obra',
			contactTitle: 'A tua obra tem um prazo. Nós temos a máquina.',
			contactLead:
				'Pede o teu orçamento hoje e temos uma resposta ainda esta tarde.',
			contactPhone: '📞 +351 912 345 678',
			contactWhatsapp: 'WhatsApp Direto',
		},
		stats: [
			{ value: '15+', label: 'Anos no terreno' },
			{ value: '400+', label: 'Obras concluídas' },
			{ value: '<2h', label: 'Tempo médio de resposta' },
			{ value: '7/7', label: 'Dias por semana' },
		],
		services: [
			{
				title: 'Escavação & Terraplanagem',
				description:
					'Abertura de fundações, nivelamento de terrenos e preparação de acessos com precisão em espaços apertados.',
			},
			{
				title: 'Demolições Controladas',
				description:
					'Demolição parcial ou total de estruturas, com gestão e transporte de entulho incluídos.',
			},
			{
				title: 'Valas & Infraestruturas',
				description:
					'Abertura de valas para redes de água, saneamento e eletricidade, respeitando profundidades e normas técnicas.',
			},
			{
				title: 'Aluguer de Máquinas',
				description:
					'Aluguer com ou sem operador, por dia, semana ou obra completa, com máquinas revistas e prontas.',
			},
			{
				title: 'Transporte de Materiais',
				description:
					'Carga, descarga e transporte de terras, entulho e agregados com camião próprio à frota.',
			},
			{
				title: 'Piscinas & Jardins',
				description:
					'Escavação para piscinas, muros de suporte e modelação de terrenos para projetos de paisagismo.',
			},
		],
		fleet: [
			{
				title: 'Mini Escavadora 1.8T',
				blurb: 'Ideal para espaços reduzidos, quintais, acessos estreitos e trabalhos junto a estruturas existentes.',
				specs: ['Largura 98cm', 'Balde 30–60cm', 'Com operador'],
			},
			{
				title: 'Escavadora 8T',
				blurb: 'A referência para fundações, valas de infraestrutura e terraplanagens de média dimensão.',
				specs: [
					'Profundidade 4.2m',
					'Rasto de borracha',
					'Com operador',
				],
			},
			{
				title: 'Retroescavadora 4x4',
				blurb: 'Versatilidade total — escava, carrega e transporta no mesmo equipamento.',
				specs: ['Tração 4x4', 'Balde frontal', 'Com/sem operador'],
			},
		],
		steps: [
			{
				title: 'Contacto',
				description:
					'Liga, escreve por WhatsApp ou preenche o formulário e respondemos no próprio dia.',
			},
			{
				title: 'Avaliação',
				description:
					'Se necessário, visitamos o terreno para confirmar a máquina certa e o prazo real.',
			},
			{
				title: 'Orçamento',
				description:
					'Recebe um valor fechado por escrito, sem surpresas na fatura final.',
			},
			{
				title: 'Execução',
				description:
					'Máquina e operador no local na data combinada — a sua obra não espera.',
			},
		],
		whyItems: [
			{
				title: 'Operador, não intermediário',
				description:
					'Falas diretamente com quem vai estar dentro da máquina, sem gestores de contas pelo meio.',
			},
			{
				title: 'Seguro e licenças em dia',
				description:
					'Toda a atividade coberta por seguro de responsabilidade civil e máquinas com inspeção em dia.',
			},
			{
				title: 'Conhecimento do solo algarvio',
				description:
					'Terreno rochoso, argiloso ou arenoso — sabemos o que esperar antes de entrar.',
			},
			{
				title: 'Sem prazos “elásticos”',
				description:
					'O prazo combinado é o prazo cumprido. Se atrasar por nossa causa, avisamos com antecedência.',
			},
		],
		coverage: [
			'Lagos',
			'Portimão',
			'Lagoa',
			'Silves',
			'Aljezur',
			'Vila do Bispo',
			'Monchique',
			'Albufeira',
		],
		testimonials: [
			{
				quote: 'Precisava de uma escavadora com urgência para não atrasar o betão. Chegaram no dia seguinte, como prometido.',
				name: 'Rui Almeida',
				role: 'Construção Civil, Portimão',
			},
			{
				quote: 'Escavação para piscina num terreno em desnível, com acesso complicado. Resolveram sem danificar o muro do vizinho.',
				name: 'Helena Costa',
				role: 'Proprietária, Lagos',
			},
			{
				quote: 'Trabalhamos com a TCarneiro em vários projetos imobiliários. Frota bem cuidada e comunicação direta.',
				name: 'João Ferreira',
				role: 'Gestor de Obra, Lagoa',
			},
		],
		footer: {
			intro: 'Escavações, terraplanagem e aluguer de máquinas com operador, com base em Lagos, Algarve. Porque sua obra não pode parar.',
			contact: 'Contacto',
			navigation: 'Navegação',
			rights: '© 2026 TCarneiro — Escavações e Aluguer de Máquinas. Todos os direitos reservados.',
			vat: 'NIF 000 000 000',
			location: 'Lagos, Algarve, Portugal',
		},
		form: {
			title: 'Receba uma resposta rápida e um preço justo.',
			lead: 'Preencha o formulário e entraremos em contacto o mais rápido possível.',
			name: 'Nome',
			phone: 'Telefone',
			email: 'Email',
			service: 'Serviço',
			details: 'Descreva o trabalho',
			submit: 'Enviar Pedido',
			submitting: 'A enviar…',
			success:
				'Obrigado! O pedido foi recebido e vamos responder brevemente.',
			privacy: 'Não partilhamos os seus dados com terceiros.',
		},
	},
	en: {
		seo: {
			title: 'TCarneiro — Excavation & Machine Rental in Algarve',
			description:
				'Excavation, earthmoving and machine rental with operator across Algarve. Own fleet, fast response, based in Lagos.',
		},
		nav: {
			services: 'Services',
			fleet: 'Fleet',
			process: 'How it works',
			coverage: 'Coverage',
			contact: 'Contact',
			cta: 'Request a Quote',
		},
		hero: {
			badge: 'Availability this week across Algarve',
			title: 'Because your project cannot stop.',
			description:
				'Excavation, earthmoving and machine rental with operator across Algarve. Own fleet, operator with 15 years of experience, and a phone that answers even on Saturdays.',
			primary: '📞 Call Now',
			secondary: 'Request a Quote →',
			tag: 'Own fleet — ready to go',
		},
		sections: {
			eyebrowServices: 'What we do',
			eyebrowFleet: 'The fleet',
			eyebrowProcess: 'How it works',
			eyebrowWhy: 'Why TCarneiro',
			eyebrowCoverage: 'Coverage area',
			eyebrowTestimonials: 'Who has worked with us',
			eyebrowForm: 'Request a quote',
			eyebrowContact: 'Contact',
			servicesTitle: 'One machine for every stage of your project',
			servicesLead:
				'From the first cut of soil to the final site clean-up. We work with private clients, builders and property developers across Algarve.',
			fleetTitle: 'Equipment we own. Always maintained, always ready.',
			fleetLead:
				'We do not subcontract the machine that appears on your site — it is ours, and our name is on the line on every job.',
			processTitle: 'From the phone call to the machine on site',
			whyTitle:
				'Anyone who has been working in the Algarve for 15 years knows the terrain — literally.',
			coverageTitle: 'Based in Lagos. Present across the west Algarve.',
			coverageLead:
				'Travel is included for most areas below — ask us about yours.',
			testimonialsTitle: 'Reputation is built job by job',
			contactTitle: 'Your project has a deadline. We have the machine.',
			contactLead:
				'Request your quote today and we will reply this afternoon.',
			contactPhone: '📞 +351 912 345 678',
			contactWhatsapp: 'WhatsApp Direct',
		},
		stats: [
			{ value: '15+', label: 'Years on the ground' },
			{ value: '400+', label: 'Projects completed' },
			{ value: '<2h', label: 'Average response time' },
			{ value: '7/7', label: 'Days per week' },
		],
		services: [
			{
				title: 'Excavation & Earthmoving',
				description:
					'Foundation excavation, site leveling and access preparation with precision in tight spaces.',
			},
			{
				title: 'Controlled Demolition',
				description:
					'Partial or full demolition of structures, with debris management and hauling included.',
			},
			{
				title: 'Trenches & Utilities',
				description:
					'Opening trenches for water, sewer and electrical networks while respecting depth and technical standards.',
			},
			{
				title: 'Machine Rental',
				description:
					'Rental with or without operator, by day, week or full project, with well-maintained machines ready to work.',
			},
			{
				title: 'Material Transport',
				description:
					'Loading, unloading and transporting soil, rubble and aggregates with our own truck fleet.',
			},
			{
				title: 'Pools & Gardens',
				description:
					'Excavation for pools, retaining walls and land shaping for landscaping projects.',
			},
		],
		fleet: [
			{
				title: 'Mini Excavator 1.8T',
				blurb: 'Ideal for compact spaces, gardens, narrow access points and work next to existing structures.',
				specs: ['Width 98cm', 'Bucket 30–60cm', 'With operator'],
			},
			{
				title: 'Excavator 8T',
				blurb: 'The go-to machine for foundations, utility trenches and medium-scale earthmoving.',
				specs: ['Depth 4.2m', 'Rubber tracks', 'With operator'],
			},
			{
				title: 'Backhoe 4x4',
				blurb: 'Maximum versatility — dig, load and transport with the same equipment.',
				specs: [
					'4x4 traction',
					'Front bucket',
					'With/without operator',
				],
			},
		],
		steps: [
			{
				title: 'Contact',
				description:
					'Call, message on WhatsApp or fill out the form and we will reply the same day.',
			},
			{
				title: 'Assessment',
				description:
					'If needed, we visit the site to confirm the right machine and the realistic schedule.',
			},
			{
				title: 'Quote',
				description:
					'You receive a fixed value in writing, with no surprises on the final invoice.',
			},
			{
				title: 'Execution',
				description:
					'Machine and operator on site on the agreed date — your project cannot wait.',
			},
		],
		whyItems: [
			{
				title: 'Operator, not intermediary',
				description:
					'You speak directly with the person operating the machine, without account managers in the middle.',
			},
			{
				title: 'Insurance and licenses up to date',
				description:
					'All activities covered by public liability insurance and properly inspected machines.',
			},
			{
				title: 'Knowledge of Algarve ground',
				description:
					'Rocky, clay or sandy ground — we know what to expect before we start.',
			},
			{
				title: 'No “elastic” deadlines',
				description:
					'The agreed deadline is the deadline met. If we delay, we tell you well in advance.',
			},
		],
		coverage: [
			'Lagos',
			'Portimão',
			'Lagoa',
			'Silves',
			'Aljezur',
			'Vila do Bispo',
			'Monchique',
			'Albufeira',
		],
		testimonials: [
			{
				quote: 'I needed an excavator urgently to avoid delaying the concrete pour. They arrived the next day, as promised.',
				name: 'Rui Almeida',
				role: 'Civil Construction, Portimão',
			},
			{
				quote: 'Pool excavation on a sloped site with difficult access. They solved it without damaging the neighbour’s wall.',
				name: 'Helena Costa',
				role: 'Homeowner, Lagos',
			},
			{
				quote: 'We work with TCarneiro on several property projects. Well-maintained fleet and direct communication.',
				name: 'João Ferreira',
				role: 'Site Manager, Lagoa',
			},
		],
		footer: {
			intro: 'Excavation, earthmoving and machine rental with operator, based in Lagos, Algarve. Because your project cannot stop.',
			contact: 'Contact',
			navigation: 'Navigation',
			rights: '© 2026 TCarneiro — Excavation and Machine Rental. All rights reserved.',
			vat: 'VAT 000 000 000',
			location: 'Lagos, Algarve, Portugal',
		},
		form: {
			title: 'Get a quick reply and a fair price.',
			lead: 'Fill out the form and we will contact you as quickly as possible.',
			name: 'Name',
			phone: 'Phone',
			email: 'Email',
			service: 'Service',
			details: 'Describe the work',
			submit: 'Send Request',
			submitting: 'Sending…',
			success:
				'Thank you! Your request was received and we will reply shortly.',
			privacy: 'We do not share your data with third parties.',
		},
	},
	es: {
		seo: {
			title: 'TCarneiro — Excavación y Alquiler de Máquinas en el Algarve',
			description:
				'Excavación, movimiento de tierras y alquiler de máquinas con operador en el Algarve. Flota propia, respuesta rápida, con base en Lagos.',
		},
		nav: {
			services: 'Servicios',
			fleet: 'Flota',
			process: 'Cómo funciona',
			coverage: 'Cobertura',
			contact: 'Contacto',
			cta: 'Pedir presupuesto',
		},
		hero: {
			badge: 'Disponibilidad esta semana en Algarve',
			title: 'Porque tu obra no puede parar.',
			description:
				'Excavación, movimiento de tierras y alquiler de máquinas con operador en Algarve. Flota propia, operador con 15 años de experiencia y un teléfono que responde incluso los sábados.',
			primary: '📞 Llamar ahora',
			secondary: 'Pedir presupuesto →',
			tag: 'Flota propia — lista para salir',
		},
		sections: {
			eyebrowServices: 'Qué hacemos',
			eyebrowFleet: 'La flota',
			eyebrowProcess: 'Cómo funciona',
			eyebrowWhy: 'Por qué TCarneiro',
			eyebrowCoverage: 'Zona de cobertura',
			eyebrowTestimonials: 'Quién ya ha trabajado con nosotros',
			eyebrowForm: 'Solicita un presupuesto',
			eyebrowContact: 'Contacto',
			servicesTitle: 'Una máquina para cada fase de tu obra',
			servicesLead:
				'Desde el primer corte de tierra hasta la limpieza final del terreno. Trabajamos con particulares, constructoras y empresas inmobiliarias en todo Algarve.',
			fleetTitle: 'Equipo propio. Siempre revisado, siempre listo.',
			fleetLead:
				'No subcontratamos la máquina que aparece en tu obra — es nuestra, y nuestro nombre está en juego en cada trabajo.',
			processTitle: 'Desde la llamada a la máquina en obra',
			whyTitle:
				'Cualquiera que lleve 15 años trabajando en el Algarve conoce el terreno - literalmente.',
			coverageTitle: 'Base en Lagos. Presente en todo el Barlavento.',
			coverageLead:
				'El desplazamiento está incluido en la mayoría de los municipios de abajo — pregúntanos por el tuyo.',
			testimonialsTitle: 'La reputación se construye obra a obra',
			contactTitle:
				'Tu obra tiene un plazo. Nosotros tenemos la máquina.',
			contactLead: 'Pide tu presupuesto hoy y responderemos esta tarde.',
			contactPhone: '📞 +351 912 345 678',
			contactWhatsapp: 'WhatsApp directo',
		},
		stats: [
			{ value: '15+', label: 'Años en el terreno' },
			{ value: '400+', label: 'Obras completadas' },
			{ value: '<2h', label: 'Tiempo medio de respuesta' },
			{ value: '7/7', label: 'Días por semana' },
		],
		services: [
			{
				title: 'Excavación y movimiento de tierras',
				description:
					'Apertura de cimientos, nivelación de terrenos y preparación de accesos con precisión en espacios reducidos.',
			},
			{
				title: 'Demoliciones controladas',
				description:
					'Demolición parcial o total de estructuras, con gestión y transporte de escombros incluidos.',
			},
			{
				title: 'Zanjas e infraestructuras',
				description:
					'Apertura de zanjas para redes de agua, saneamiento y electricidad, respetando profundidades y normativas técnicas.',
			},
			{
				title: 'Alquiler de máquinas',
				description:
					'Alquiler con o sin operador, por día, semana o obra completa, con máquinas revisadas y listas.',
			},
			{
				title: 'Transporte de materiales',
				description:
					'Carga, descarga y transporte de tierras, escombros y áridos con camión propio en la flota.',
			},
			{
				title: 'Piscinas y jardines',
				description:
					'Excavación para piscinas, muros de contención y modelado de terrenos para proyectos de paisajismo.',
			},
		],
		fleet: [
			{
				title: 'Mini excavadora 1.8T',
				blurb: 'Ideal para espacios reducidos, jardines, accesos estrechos y trabajos junto a estructuras existentes.',
				specs: ['Anchura 98cm', 'Cubo 30–60cm', 'Con operador'],
			},
			{
				title: 'Excavadora 8T',
				blurb: 'La referencia para cimentaciones, zanjas de infraestructuras y movimiento de tierras de tamaño medio.',
				specs: ['Profundidad 4.2m', 'Pistas de goma', 'Con operador'],
			},
			{
				title: 'Retroexcavadora 4x4',
				blurb: 'Versatilidad total: cava, carga y transporta con el mismo equipo.',
				specs: ['Tracción 4x4', 'Cubo frontal', 'Con/sin operador'],
			},
		],
		steps: [
			{
				title: 'Contacto',
				description:
					'Llama, escribe por WhatsApp o rellena el formulario y responderemos el mismo día.',
			},
			{
				title: 'Valoración',
				description:
					'Si es necesario, visitamos el terreno para confirmar la máquina adecuada y el plazo real.',
			},
			{
				title: 'Presupuesto',
				description:
					'Recibes un valor cerrado por escrito, sin sorpresas en la factura final.',
			},
			{
				title: 'Ejecución',
				description:
					'Máquina y operador en obra en la fecha acordada — tu obra no espera.',
			},
		],
		whyItems: [
			{
				title: 'Operador, no intermediario',
				description:
					'Hablas directamente con quien va a trabajar en la máquina, sin gestores de cuentas.',
			},
			{
				title: 'Seguro y licencias al día',
				description:
					'Toda la actividad cubierta por seguro de responsabilidad civil y máquinas inspeccionadas.',
			},
			{
				title: 'Conocimiento del suelo algarvio',
				description:
					'Terreno rocoso, arcilloso o arenoso — sabemos qué esperar antes de entrar.',
			},
			{
				title: 'Sin plazos “elásticos”',
				description:
					'El plazo acordado es el plazo cumplido. Si se retrasa por nuestra causa, lo avisamos con antelación.',
			},
		],
		coverage: [
			'Lagos',
			'Portimão',
			'Lagoa',
			'Silves',
			'Aljezur',
			'Vila do Bispo',
			'Monchique',
			'Albufeira',
		],
		testimonials: [
			{
				quote: 'Necesitaba una excavadora con urgencia para no retrasar el hormigón. Llegaron al día siguiente, como prometieron.',
				name: 'Rui Almeida',
				role: 'Construcción Civil, Portimão',
			},
			{
				quote: 'Excavación para piscina en un terreno con desnivel y acceso complicado. Lo resolvieron sin dañar el muro del vecino.',
				name: 'Helena Costa',
				role: 'Propietaria, Lagos',
			},
			{
				quote: 'Trabajamos con TCarneiro en varios proyectos inmobiliarios. Flota muy bien cuidada y comunicación directa.',
				name: 'João Ferreira',
				role: 'Gestor de obra, Lagoa',
			},
		],
		footer: {
			intro: 'Excavaciones, movimiento de tierras y alquiler de máquinas con operador, con base en Lagos, Algarve. Porque tu obra no puede parar.',
			contact: 'Contacto',
			navigation: 'Navegación',
			rights: '© 2026 TCarneiro — Excavaciones y alquiler de máquinas. Todos los derechos reservados.',
			vat: 'NIF 000 000 000',
			location: 'Lagos, Algarve, Portugal',
		},
		form: {
			title: 'Recibe una respuesta rápida y un precio justo.',
			lead: 'Rellena el formulario y nos pondremos en contacto contigo lo antes posible.',
			name: 'Nombre',
			phone: 'Teléfono',
			email: 'Email',
			service: 'Servicio',
			details: 'Describe el trabajo',
			submit: 'Enviar pedido',
			submitting: 'Enviando…',
			success:
				'¡Gracias! El pedido fue recibido y responderemos en breve.',
			privacy: 'No compartimos tus datos con terceros.',
		},
	},
};

export function getDictionary(locale: Locale) {
	return dictionaries[locale];
}