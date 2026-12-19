const it = {
	// Navbar
	nav: {
		home: "Home",
		about: "Chi Sono",
		projects: "Progetti",
		schedule: "Prenota",
		contracts: "Contratti",
		feedbacks: "Recensioni",
		contact: "Contatti",
		papers: "Articoli",
		changelog: "Changelog",
		payments: "Pagamenti",
		openMenu: "Apri menu principale",
	},

	// Home
	home: {
		greeting: "Ciao",
		badge: "Sviluppatore & Creatore",
		intro: "Ciao, sono",
		description:
			"Sono uno sviluppatore Fullstack appassionato di trasformare sfide complesse in soluzioni eleganti, scalabili e incentrate sull'esperienza utente.",
		viewWork: "Vedi il mio lavoro",
		talkToMe: "Parlami",
	},

	// About
	about: {
		title: "Chi Sono",
		description:
			"Sono uno sviluppatore full-stack con esperienza in React, Node.js e TypeScript. La mia passione è creare applicazioni web performanti e scalabili.",
		skills: "Competenze",
		languages: "Lingue",
		certificates: "Certificati",
		portuguese: "Portoghese",
		english: "Inglese",
		spanish: "Spagnolo",
		native: "Madrelingua",
		fluent: "Fluente",
		intermediate: "Intermedio",
		myJourney: "Il Mio Percorso",
		journeyDescription:
			"Scopri di più sul mio percorso professionale e accademico in dettaglio.",
		certificatesDescription:
			"Vedi corsi, formazioni e certificazioni che completano il mio percorso.",
		viewCertificates: "Vedi Certificati",
		viewTimeline: "Vedi Cronologia",
		backToAbout: "Torna a Chi Sono",
	},

	// Cover Letter
	coverLetter: {
		title: "Lettera di Presentazione",
		copyText: "Copia testo",
		copied: "Testo copiato!",
		copyError: "Errore durante la copia del testo:",
	},

	// Contact
	contact: {
		title: "Contattami",
		description:
			"Sono sempre aperto a nuove opportunità e collaborazioni. Invia una proposta direttamente o contattami tramite i social.",
		socialTitle: "Social Media",
		proposalCta: {
			title: "Invia una Proposta",
			description:
				"Hai un progetto in mente? Inviami i dettagli e ti risponderò presto.",
			back: "Torna ai Contatti",
		},
		form: {
			title: "Invia una Proposta",
			subtitle:
				"Compila il modulo qui sotto per inviarmi una proposta di progetto o un contatto diretto.",
			name: "Nome",
			namePlaceholder: "Il tuo nome completo",
			email: "Email",
			emailPlaceholder: "tuo@email.com",
			subject: "Oggetto",
			subjectPlaceholder: "Es: Proposta di progetto web",
			projectType: "Tipo di Progetto",
			selectProjectType: "Seleziona il tipo...",
			projectTypes: {
				website: "Sito Web / Landing Page",
				webapp: "Applicazione Web",
				mobile: "App Mobile",
				api: "API / Backend",
				consulting: "Consulenza",
				other: "Altro",
			},
			budget: "Budget Stimato",
			selectBudget: "Seleziona fascia...",
			budgetRanges: {
				low: "Meno di $200",
				mid: "$200 - $1.000",
				high: "$1.000 - $3.000",
				premium: "Oltre $3.000",
				tbd: "Da definire",
			},
			message: "Messaggio",
			messagePlaceholder: "Descrivi il tuo progetto, esigenze e aspettative...",
			send: "Invia Proposta",
			sending: "Invio in corso...",
			successMessage: "Proposta inviata con successo! Ti risponderò presto.",
			errorMessage: "Errore durante l'invio della proposta. Riprova più tardi.",
		},
	},

	// Projects
	projects: {
		title: "I Miei Progetti",
		description:
			"Esplora i progetti che ho sviluppato, da strumenti e librerie ad applicazioni complete.",
		searchPlaceholder: "Cerca progetti...",
		filters: "Filtri",
		sortBy: "Ordina per",
		mostStars: "Più stelle",
		nameAZ: "Nome A-Z",
		mostRecent: "Più recenti",
		language: "Linguaggio",
		allLanguages: "Tutti",
		projectsFound: "progetto(i) trovato(i)",
		for: "per",
		in: "in",
		noDescription: "Nessuna descrizione",
		viewOnGithub: "Vedi su GitHub",
		loading: "Caricamento...",
		showMore: "Mostra di più",
		loadError:
			"Impossibile caricare i progetti. Riprova più tardi.",
		totalProjects: "Progetti",
		totalStars: "Stelle",
		totalLanguages: "Linguaggi",
		clearFilters: "Cancella filtri",
		noProjectsFound: "Nessun progetto trovato con i filtri attuali.",
		tryAgain: "Riprova",
		featuredTitle: "Progetti in Evidenza",
		featuredDescription: "Una selezione curata di progetti che ho costruito.",
		featured: "In evidenza",
		viewProject: "Vedi progetto",
		previous: "Precedente",
		next: "Successivo",
	},

	// Feedbacks
	feedbacks: {
		title: "Recensioni e Valutazioni",
		description:
			"Scopri le esperienze dei clienti con cui ho lavorato. I loro feedback mi aiutano a migliorare continuamente.",
		project: "Progetto",
		avgRating: "Valutazione Media",
		totalFeedbacks: "Totale Clienti",
		fiveStars: "Cinque Stelle",
		filterByCategory: "Filtra per Categoria",
		filterByRating: "Filtra per Valutazione",
		all: "Tutti",
		noResults: "Nessuna recensione trovata con questi filtri.",
		shareFeedback: "Condividi la Tua Esperienza",
		feedbackCTA:
			"Hai lavorato con me? Lascia il tuo feedback e aiuta altri a scoprire il mio lavoro!",
		sendFeedback: "Invia Recensione",
	},

	// Products
	products: {
		title: "Prodotti",
		description: "I miei prodotti, con prezzo e dettagli.",
		empty: "Ancora nessun prodotto.",
		viewProduct: "Vedi prodotto",
		loadError: "Impossibile caricare i prodotti.",
		retry: "Riprova",
	},

	// Services
	services: {
		title: "Servizi",
		subtitle:
			"Soluzioni su misura per trasformare idee in prodotti digitali ad alto impatto. Dal concept al lancio, con focus su performance, scalabilità e risultati reali.",
		process: {
			title: "Come Lavoro",
		},
		faq: {
			title: "Domande Frequenti",
		},
		cta: {
			title: "Pronto a iniziare il tuo progetto?",
			description:
				"Parliamo della tua idea. Il primo incontro è gratuito e senza impegno.",
			button: "Prenota una Consulenza Gratuita",
		},
	},

	// Payments
	payments: {
		title: "Metodi di Pagamento",
		subtitle:
			"Accettiamo diversi metodi di pagamento per la tua comodità. Scegli quello più adatto a te.",
	},

	// Sponsors
	sponsors: {
		title: "Sponsor",
		visit: "Visita",
		discountCodes: "Codici Sconto",
		codeCopied: "Codice copiato: ",
	},

	// Newsletter
	newsletter: {
		title: "Iscriviti alla Newsletter",
		description:
			"Ricevi le migliori notizie e aggiornamenti direttamente nella tua email.",
		emailPlaceholder: "La tua email",
		subscribe: "Iscriviti",
	},

	// Blog
	blog: {
		title: "Blog",
		description:
			"Articoli dal mio TabNews - condivido conoscenze su sviluppo web e tecnologia.",
		searchPlaceholder: "Cerca articoli...",
		dates: "Date",
		last7days: "Ultimi 7 Giorni",
		last30days: "Ultimi 30 Giorni",
		thisYear: "Quest'Anno",
		loading: "Caricamento articoli...",
		error: "Errore durante il caricamento degli articoli di TabNews",
		tryAgain: "Riprova",
		noArticles: "Nessun articolo trovato.",
		previous: "Precedente",
		next: "Successivo",
		page: "Pagina",
		of: "di",
		backToBlog: "Torna al blog",
		viewOnTabNews: "Vedi su TabNews",
	},

	// Schedule
	schedule: {
		title: "Prenota un Incontro",
		selectDateTime: "Seleziona Data e Ora",
		selectDescription: "Scegli il momento migliore per il nostro incontro tramite Cal.com",
	},

	// Contracts
	contracts: {
		title: "Contratti",
		newContract: "Nuovo Contratto",
		templates: "Modelli",
		signed: "Firmati",
		contractInfo: "Informazioni sul Contratto",
		contractInfoDescription: "Compila i dettagli per generare il contratto",
		projectName: "Nome del Progetto",
		projectValue: "Valore del Progetto",
		projectDescription: "Descrizione del Progetto",
		previewAndSign: "Anteprima e Firma",
		previewDescription: "Rivedi e firma il contratto",
		serviceContract: "Contratto di Servizio",
		project: "Progetto",
		value: "Valore",
		description: "Descrizione",
		signAndFinish: "Firma e Completa",
		contractTemplates: "Modelli di Contratto",
		selectTemplate: "Seleziona un modello per iniziare",
		useTemplate: "Usa Modello",
		signedContracts: "Contratti Firmati",
		signedDescription: "Storico dei contratti completati e in corso",
		completed: "Completato",
		inProgress: "In Corso",
		contract: "Contratto",
		signedOn: "Firmato il",
		viewContract: "Vedi Contratto",
		downloadPdf: "Scarica PDF",
		noContracts: "Nessun contratto firmato trovato.",
		createFirst: 'Crea il tuo primo contratto nella scheda "Nuovo Contratto".',
		generateContract: "Genera Contratto",
		fillInfo: "Compila le informazioni per generare un nuovo contratto",
		mobileNotice:
			"Stiamo lavorando per adattare questa pagina ai dispositivi mobili. Per ora, accedi dal computer per la migliore esperienza.",
		templateNames: [
			"Sviluppo Web",
			"Consulenza",
			"Manutenzione",
			"Sviluppo Software",
			"Sviluppo Mobile",
		],
	},

	// CV
	cv: {
		title: "Curriculum Vitae",
		chooseLanguage: "Scegli la lingua • Choose the language",
		note: "Posiziona i file PDF in /public come",
	},

	// Setup
	setup: {
		title: "Il Mio Setup",
		hardware: "Hardware",
		software: "Software",
		techStack: "Stack Tecnologico",
		notes: "Note",
	},

	// Not Found
	notFound: {
		title: "404",
		subtitle: "Pagina Non Trovata",
		question: "Ti sei un po' perso?",
		devMessage:
			"Se sei uno sviluppatore o un lavoratore: i momenti di incertezza capitano. Ricalibra, impara qualcosa di nuovo oggi e continua a costruire.",
		jobMessage:
			'Per chi cerca lavoro e riceve solo "no": capisco. Ci sono stati',
		attempts: 'tentativi di candidatura e tanti "no" — eppure non ho mai mollato.',
		encouragement:
			'La perseveranza, i piccoli apprendimenti e prendersi cura della salute mentale fanno la differenza. Un "no" oggi può essere il passo verso un "sì" più grande domani.',
		backHome: "Torna alla Home",
		getInTouch: "Contattami",
	},

	errorPage: {
		title: "Qualcosa è andato storto",
		subtitle: "Si è verificato un errore imprevisto",
		description:
			"Non preoccuparti — può capitare. Puoi riprovare o tornare in un posto sicuro.",
		tryAgain: "Riprova",
		backHome: "Torna alla Home",
		contact: "Contattami",
		errorCode: "Codice errore",
		details: "Dettagli tecnici",
		persistentHint:
			"Se il problema persiste, fammelo sapere e ci darò un'occhiata.",
	},

	// Papers
	papers: {
		title: "Articoli Scientifici",
		description: "I miei articoli accademici e pubblicazioni.",
		searchPlaceholder: "Cerca articoli...",
		all: "Tutti",
		empty: "Nessun articolo pubblicato ancora.",
		noResults: "Nessun articolo trovato.",
		viewPaper: "Vedi articolo",
		of: "di",
		papersCount: "articoli",
	},

	// Command Dialog
	command: {
		searchPlaceholder: "Digita per cercare pagine...",
		noResults: "Nessun risultato trovato.",
		mainPages: "Pagine Principali",
		about: "Chi Sono",
		interaction: "Interazione",
		others: "Altri",
		theme: "Tema",
		toggleTheme: "Cambia Tema",
		home: "Home",
		blog: "Blog",
		projects: "Progetti",
		services: "Servizi",
		aboutMe: "Chi Sono",
		resume: "Curriculum",
		timeline: "Cronologia",
		coverLetter: "Lettera di Presentazione",
		contact: "Contatti",
		schedule: "Prenota",
		feedbacks: "Recensioni",
		newsletter: "Newsletter",
		contracts: "Contratti",
		supporters: "Sostenitori",
		setup: "Setup",
		papers: "Articoli Scientifici",
		payments: "Pagamenti",
		products: "Prodotti",
		events: "Eventi",
		changelog: "Changelog",
		certificates: "Certificati",
		design: "Design",
		privacy: "Privacy",
		proposal: "Invia una Proposta",
		inviteMe: "Invitami a un Evento",
	},

	// Timeline
	timeline: {
		title: "Cronologia",
		mostRecent: "Più Recenti",
		oldest: "Meno Recenti",
		all: "Tutti",
		education: "Formazione",
		work: "Lavoro",
		skillsAcquired: "Competenze Acquisite:",
		viewProject: "Vedi Progetto",
	},

	// Signature Pad
	signaturePad: {
		clear: "Cancella",
		save: "Salva Firma",
		saved: "Firma salvata:",
	},

	// Events
	events: {
		title: "Eventi",
		description: "Scopri gli eventi e i talk che sto organizzando.",
		learnMore: "Scopri di Più",
		watchLive: "Guarda Live",
		register: "Registrati",
		date: "Data",
		location: "Luogo",
		online: "Online",
		type: "Tipo",
		noUpcoming: "Nessun evento in programma al momento.",
		inviteMe: "Invitami a un Evento",
		inviteDescription:
			"Compila i dettagli del tuo evento e invitami a partecipare. Tengo talk, workshop e altre attività.",
		inviteSent: "Invito inviato con successo!",
		inviteError: "Errore durante l'invio dell'invito. Riprova.",
		pleaseSelectDate: "Seleziona una data per l'evento",
		eventDetails: "Dettagli dell'Evento",
		fillEventInfo: "Compila le informazioni del tuo evento",
		eventName: "Nome dell'Evento",
		eventType: "Tipo di Evento",
		organizer: "Organizzatore dell'Evento",
		email: "Email",
		phone: "Telefono",
		eventDate: "Data dell'Evento",
		locationForm: "Luogo",
		descriptionForm: "Descrizione e Dettagli",
		sending: "Invio in corso...",
		sendInvite: "Invia Invito",
		cancel: "Annulla",
		backToEvents: "Torna agli Eventi",
	},

	// Changelog
	changelog: {
		title: "Changelog",
		description: "Cronologia degli aggiornamenti e miglioramenti del progetto",
		loading: "Caricamento cronologia...",
		error: "Errore durante il caricamento della cronologia",
		tryAgain: "Riprova",
		noCommits: "Nessun commit trovato",
		typeFeature: "Novità",
		typeFix: "Correzione",
		typeDocs: "Documentazione",
		typeStyle: "Stile",
		typeRefactor: "Refactoring",
		typePerf: "Prestazioni",
		typeTest: "Test",
		typeChore: "Manutenzione",
		filterAll: "Tutti",
		filterByType: "Filtra per tipo",
		viewOnGithub: "Vedi su GitHub",
		commitHash: "Commit",
		author: "Autore",
		date: "Data",
	},

	// Common
	common: {
		press: "Premi",
	},
} as const;

export default it;
