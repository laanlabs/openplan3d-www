// French (Français) messages for openplan3d.com. Same keys as en.ts, which is the source text.
// Until it is translated this file holds the English text: translate every value in place.
// `npm run i18n:check fr` lists what is still English and verifies the rules below.
//
//   - Translate only the text between the backticks; never the keys, never the comments' rules.
//   - {name} is a placeholder and must appear unchanged in the translation.
//     {ui.*} and {ios.*} insert a button or menu name from the `ui` / `ios` blocks below.
//   - <b>…</b> is bold, <br> a line break, any other <tag>…</tag> a link or highlight.
//     Keep every tag, move it to wherever it belongs in the translated sentence.
//   - Brand and product names, file formats and URLs stay as they are.
//   - "SHORT" marks text in a tight space (navigation, buttons, table cells, card headings).
//   - Do not use a backtick or the characters < > { } in the text itself.

import type { Messages } from './en';

const fr: Messages = {
	site: {
		// Search keywords (meta keywords), comma-separated. Use the terms people search for in your language.
		keywords: `logiciel plan maison gratuit, plan de maison 3D, faire un plan de maison en ligne, logiciel plan 2D gratuit, plan d’appartement, logiciel d’architecture gratuit, plan de maison avec meubles, aménagement intérieur 3D, scanner une pièce avec iPhone LiDAR, import Apple RoomPlan, export plan DXF SVG, logiciel plan open source`
	},

	// Language switcher. In `suggest` and `suggestAction`, {language} is the name of YOUR language
	// in itself ("Deutsch", "日本語"): the sentence is shown to visitors whose browser is set to it.
	language: {
		// SHORT. Accessible name of the switcher button.
		label: `Langue`,
		suggest: `Cette page existe aussi dans votre langue : {language}.`,
		// SHORT
		suggestAction: `Lire en {language}`,
		// SHORT. Accessible name of the close button.
		dismiss: `Fermer`
	},

	// Used on several pages. All SHORT: these are buttons and navigation items.
	common: {
		// Apple's official badge wording. Use Apple's own phrase for your language.
		appStore: `Télécharger dans l’App Store`,
		openEditor: `Ouvrir l’éditeur`,
		launchEditor: `Lancer l’éditeur`,
		startDesigning: `Créer un plan gratuitement`,
		tryFreeEditor: `Essayer l’éditeur gratuit`,
		getIphoneApp: `Obtenir l’app iPhone`,
		iphoneApp: `App iPhone`,
		features: `Fonctionnalités`,
		help: `Aide`,
		faq: `FAQ`,
		privacyPolicy: `Politique de confidentialité`,
		// Put between the names in a list of products: "Cedreo, Coohom, HomeByMe".
		listSeparator: `, `
	},

	// Header navigation. All SHORT: the items share one row.
	nav: {
		getApp: `Obtenir l’app`,
		moreApps: `Autres apps`,
		allApps: `Toutes les apps`,
		allAppsTag: `Icônes, plateformes et détails`,
		moreOpenApps: `Nos apps open source`,
		toggleMenu: `Menu de navigation`
	},

	footer: {
		blurb: `Éditeur de plans gratuit et open source : dessin 2D, visualisation 3D et scan des pièces avec le LiDAR de l’iPhone. Sans inscription.`,
		// SHORT (column headings and links)
		product: `Produit`,
		alternatives: `Alternatives`,
		openSource: `Open source`,
		contributing: `Contribuer`,
		license: `Licence`
	},

	// ---------------------------------------------------------------------------------------
	// UI labels of the OpenPlan3D web editor (app.openplan3d.com), quoted on the Help page and
	// in the FAQ as {ui.key}. These MUST be exactly what the editor shows in your language: copy
	// them from the editor's own translation, do not translate them freshly. If the editor is not
	// available in your language, keep the English label.
	// ---------------------------------------------------------------------------------------
	ui: {
		// 3D view toolbar (top right of the 3D view)
		topDownView: `Vue de dessus`,
		wallsTransparent: `Rendre les murs transparents`,
		// 3D view, layers menu
		allFloorsStacked: `Afficher tous les niveaux empilés`,
		activeFloorOnly: `Niveau actif uniquement`,
		otherFloors: `Autres niveaux`,
		solid: `Opaques`,
		translucent: `Translucides`,
		// Floor selector at the top of the editor
		groundFloor: `Rez-de-chaussée`,
		emptyFloor: `Niveau vide`,
		addTopFloor: `Ajouter un niveau au-dessus`,
		addFloorBelow: `Ajouter un niveau en dessous`,
		// Name of the left-hand panel, used as "the Build panel"
		build: `Construire`,
		// Build panel and its import dialog
		importRoomPlan: `Importer RoomPlan`,
		importJson: `Importer un JSON`,
		addToThisPlan: `Ajouter à ce plan`,
		floor: `Niveau`,
		import: `Importer`,
		addStairs: `Ajouter un escalier`,
		// Layers menu at the bottom of the 2D plan
		layers: `Calques`,
		floorBelow: `Niveau inférieur`,
		// Selection toolbar
		moveTo: `Déplacer vers`,
		// Settings dialog
		settings: `Paramètres`,
		project: `Projet`,
		floorElevations: `Altitude des niveaux`,
		// Properties panels
		stairProperties: `Propriétés de l’escalier`,
		wallProperties: `Propriétés du mur`,
		straight: `Droit`,
		lShaped: `En L`,
		uShaped: `En U`,
		spiral: `Hélicoïdal`,
		risers: `Contremarches`,
		up: `Montée`,
		down: `Descente`,
		openToFloorBelow: `Ouvert sur le niveau inférieur`
	},

	// UI labels of the OpenPlan3D iPhone app, quoted as {ios.key}. Same rule: they must match what
	// the app shows in your language; if the app is not translated into it, keep the English label.
	ios: {
		startScanning: `Lancer le scan`,
		finish: `Terminer`,
		sendToOpenPlan3D: `Envoyer vers OpenPlan3D`,
		export: `Exporter`,
		exportEditablePlan: `Exporter le plan modifiable (JSON)`,
		openToFloorBelow: `Ouvert sur le niveau inférieur`
	},

	// ---------------------------------------------------------------------------------------
	// The Laan Labs app family: footer bar, "More Apps" menu, home page cards, /about and /apps.
	// App names are brands and are not listed here. `tagline` is SHORT (one line under the name
	// in a 236px-wide tile, about 28 characters); `platform` is SHORT.
	// ---------------------------------------------------------------------------------------
	family: {
		apps: {
			stockpilescan: {
				tagline: `Mesurer le volume d’un tas`,
				blurb: `Faites le tour d’un tas de gravier, de sable, de paillis ou de terre avec votre iPhone pour obtenir un modèle 3D, son volume mesuré et un rapport à partager. Gratuit, sans publicité, sans abonnement ni compte.`,
				platform: `iPhone`
			},
			'3dsplatapp': {
				tagline: `Gaussian Splatting sur Mac`,
				blurb: `Entraînez des scènes en Gaussian Splatting en local sur votre Mac. Importez des photos ou des projets COLMAP ou Nerfstudio, et exportez en PLY, SPZ, SOG et bien d’autres formats. Gratuit sur le Mac App Store.`,
				platform: `macOS`
			},
			openplan3d: {
				tagline: `Plans de maison en 2D et 3D`,
				blurb: `Éditeur de plans gratuit et open source : dessinez en 2D, visitez en 3D et scannez vos pièces avec le LiDAR de l’iPhone. Sans inscription. Le moteur et le format de fichier sur lesquels reposent les autres outils de conception open source.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			openshape3d: {
				tagline: `CAO en modélisation directe`,
				blurb: `Esquissez, extrudez et arrondissez de vrais solides 3D du bout du doigt : une CAO en modélisation directe bâtie sur le noyau OpenCASCADE, avec export STEP pour l’impression et l’usinage.`,
				platform: `iPad, iPhone & Mac · Web`
			},
			openkitchen3d: {
				tagline: `Plans de cuisine et meubles`,
				blurb: `Concevez vos linéaires de meubles en 2D, en élévation et en 3D temps réel, avec contrôle des dégagements et nomenclature. Ouvre les pièces d’OpenPlan3D et réexporte les cuisines au format JSON d’OpenPlan3D.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			opencatio3d: {
				tagline: `Concevoir et bâtir un catio`,
				blurb: `Concevez en 3D un catio sûr et réalisable autour de votre maison, contrôlez la sécurité et le bien-être de vos chats, puis obtenez une liste de matériaux, une liste de débit et un PDF. Lit les murs des maisons OpenPlan3D.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			opensurvey3d: {
				tagline: `Relevés sur iPhone et iPad`,
				blurb: `Relevez des sites en nuages de points LiDAR ou en photogrammétrie, rattachez vos captures à des coordonnées levées, retrouvez les éléments du projet en réalité augmentée et partagez un projet sous forme de carte web. Le travail de terrain GNSS, gratuit et open source.`,
				platform: `iPhone & iPad`
			},
			openlandscape3d: {
				tagline: `Un jardin qui pousse en 3D`,
				blurb: `Aménagez le jardin autour de votre maison : plantes de votre région, chaque saison et dix ans de croissance en 3D. Importe les plans OpenPlan3D comme emprise de la maison.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			openwater: {
				tagline: `Vitesse GPS et suivi en foil`,
				blurb: `Suivi GPS open source de la vitesse et de la technique pour le wingfoil, le downwind, la planche à voile, le kitesurf et la voile. Toutes les catégories de vitesse, le temps passé sur le foil et le replay des sessions, sans compte : rien ne quitte votre appareil.`,
				platform: `iPhone & Apple Watch`
			},
			laanlabs: {
				tagline: `Le studio derrière les apps`,
				blurb: `Laan Labs met la vision par ordinateur, l’informatique spatiale et l’IA au service du monde réel : des prototypes fonctionnels en quelques semaines, une mise en production en quelques mois. Toutes les apps de cette page sont nées dans ce studio.`,
				platform: `Studio`
			}
		},
		// Footer bar. Headings are SHORT.
		bar: {
			labs: `Autres apps de Laan Labs`,
			open: `Apps open source`,
			madeBy: `Créé par`,
			here: `Vous êtes ici`
		},
		// The /apps page
		page: {
			metaTitle: `Les autres apps de Laan Labs | OpenPlan3D`,
			metaDescription: `Toutes les apps de Laan Labs réunies : outils de conception 3D gratuits et open source pour la maison, la cuisine, le jardin et les catios, CAO en modélisation directe sur iPad, topographie, Gaussian Splatting sur Mac, mesure de volumes de matériaux et suivi GPS pour les sports nautiques.`,
			eyebrow: `Par Laan Labs`,
			title: `Un studio, une famille d’apps`,
			// {app} is "OpenPlan3D"
			lede: `{app} fait partie des apps créées par Laan Labs. Les apps open source sont gratuites et partagent les mêmes formats de fichier : un plan de maison, une cuisine, un jardin ou un catio passe ainsi de l’une à l’autre. Chaque lien ci-dessous ouvre le site de l’app dans une nouvelle fenêtre.`,
			openTitle: `Apps open source`,
			openSub: `Gratuites, open source, sans compte. Bâties sur un moteur 3D commun et des formats de fichier ouverts.`,
			labsTitle: `Autres apps de Laan Labs`,
			labsSub: `Des outils de vision par ordinateur et de capture 3D, signés par le même studio.`,
			studioTitle: `Le studio`,
			// {site} is a domain name such as "openkitchen3d.com"
			visit: `Visiter {site}`,
			here: `Vous êtes ici`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Comparison table (home page and /alternatives). SHORT: row labels do not wrap, and the
	// cell qualifiers sit in narrow columns (about 12 characters).
	// ---------------------------------------------------------------------------------------
	compare: {
		rows: {
			free: `Gratuit`,
			noAccount: `Aucun compte requis`,
			noWatermark: `Exports sans filigrane`,
			drawing2d: `Dessin de plans en 2D`,
			view3d: `Visualisation 3D`,
			lidar: `Scan LiDAR sur iPhone`,
			dxf: `Export DXF / CAO`,
			openSource: `Open source`
		},
		cells: {
			trial: `Essai seul`,
			limited: `Limité`,
			paid: `Payant`,
			webOnly: `Version web`,
			proOnly: `Version Pro`
		},
		// Tooltips of the ✓ and — cells
		yes: `Oui`,
		no: `Non`
	},

	// ---------------------------------------------------------------------------------------
	// Home page  /
	// ---------------------------------------------------------------------------------------
	home: {
		meta: {
			title: `Plan de maison gratuit en 2D et 3D, open source | OpenPlan3D`,
			description: `Éditeur de plans de maison gratuit et open source : plans 2D, vue 3D, plus de 140 meubles, scan LiDAR sur iPhone (Apple RoomPlan), export PNG, SVG, DXF, PDF. Sans inscription ni option payante.`,
			// Shown when the page is shared in social media and chat apps
			shareDescription: `Éditeur de plans gratuit et open source. Dessinez en 2D, visualisez en 3D, scannez vos pièces avec le LiDAR de l’iPhone et exportez en PNG, SVG, DXF, PDF. Sans inscription ni option payante.`
		},
		// Descriptions for search engines (structured data); not visible on the page.
		schema: {
			app: `Éditeur de plans gratuit et open source : dessin 2D, visualisation 3D, plus de 140 modèles de meubles, import des scans LiDAR Apple RoomPlan et export PNG/SVG/DXF/PDF.`,
			appFeatures: `Dessin de plans 2D, visualisation 3D, plus de 140 modèles de meubles, import Apple RoomPlan, import GLB/glTF, export DXF, export PDF`,
			capture: `Scannez vos pièces avec le LiDAR de l’iPhone et Apple RoomPlan pour créer des plans modifiables. Gratuit, sans compte.`,
			splat: `Transformez photos et vidéos en scènes 3D photoréalistes grâce au Gaussian Splatting sur votre Mac. Aucun LiDAR nécessaire.`,
			survey: `App de topographie gratuite et open source qui transforme un iPhone ou un iPad en instrument de levé grâce au GPS intégré ou à un récepteur RTK.`,
			shape: `App de CAO en modélisation directe, gratuite et open source, pour iPad et iPhone : esquissez, extrudez et arrondissez des solides 3D exacts sur le noyau OpenCASCADE.`,
			water: `Suivi GPS de la vitesse et de la technique, gratuit et open source, pour le wingfoil, le downwind, la planche à voile, le kitesurf et la voile. Sans compte, les données restent sur l’appareil.`
		},
		hero: {
			pill: `100 % gratuit et open source · sans inscription ni option payante`,
			// Main headline, very large type. <br> is the preferred line break.
			title: `L’éditeur de plans de maison<br>gratuit et open source`,
			sub: `Dessinez vos plans en 2D, visualisez-les en 3D et meublez-les avec plus de 140 modèles, directement dans votre navigateur. Importez les scans LiDAR réalisés sur iPhone avec Apple RoomPlan. Exportez en PNG, SVG, DXF ou PDF.`,
			// SHORT: three items on one row, each after a ✓
			checks: [`Dans votre navigateur`, `Aucun compte requis`, `Vos données restent locales`],
			imageAlt: `Éditeur de plans 2D d’OpenPlan3D : tracé de murs avec cotes en direct, portes, fenêtres et meubles sur une grille façon plan d’architecte`
		},
		answer: `<b>OpenPlan3D est un logiciel de plan de maison gratuit et open source</b> qui fonctionne dans le navigateur : une alternative à RoomSketcher, Floorplanner et SketchUp pour les plans 2D et l’aménagement en 3D, sans abonnement, sans filigrane et sans compte.`,
		features: {
			eyebrow: `Tout ce qu’il vous faut`,
			title: `Dessinez en 2D. Visitez en 3D. Exportez partout.`,
			drawing: {
				title: `Dessin de plans en 2D`,
				body: `Murs, pièces, portes et fenêtres aux cotes précises, aimantation à la grille, unités métriques ou impériales.`
			},
			view3d: {
				title: `Vue 3D instantanée`,
				body: `Passez en 3D à tout moment et faites le tour de votre projet. Meublez avec plus de 140 modèles ou importez vos propres maillages GLB/glTF.`
			},
			export: {
				title: `Export CAO et impression`,
				body: `Exportez vos plans en PNG, SVG, DXF, PDF ou JSON : prêts pour AutoCAD, pour l’impression ou pour vos clients.`
			}
		},
		capture: {
			eyebrow: `OpenPlan3D Capture pour iPhone`,
			title: `Scannez une vraie pièce. Obtenez un plan modifiable.`,
			lead: `Parcourez la pièce une seule fois : le LiDAR de l’iPhone et Apple RoomPlan détectent automatiquement murs, portes, fenêtres et meubles. Ajustez sur votre téléphone, puis ouvrez le plan ici pour poursuivre votre projet.`,
			checks: [
				`Du scan au plan en quelques secondes, sans mètre ruban`,
				`Sans compte : les scans restent sur votre appareil`,
				`Gratuit, comme tout ce que nous faisons`
			],
			explore: `Découvrir l’app iPhone`
		},
		splat: {
			imageAlt: `3D Splat App : scène photoréaliste en Gaussian Splatting capturée sur Mac`,
			// SHORT: label on the video thumbnail
			watch: `Vidéo : 3D Splat App en action`,
			iconAlt: `Icône de 3D Splat App`,
			eyebrow: `Par les créateurs d’OpenPlan3D`,
			title: `3D Splat App : vos photos en 3D photoréaliste`,
			lead: `Transformez photos et vidéos en scènes 3D plus vraies que nature grâce au Gaussian Splatting, directement sur votre Mac. Pas besoin de LiDAR : quelques photos ou une courte vidéo, prises avec n’importe quel appareil, suffisent.`,
			checks: [
				`Capturez d’abord l’espace réel, puis dessinez son plan avec tous ses détails sous les yeux`,
				`Montrez à vos clients un « avant » photoréaliste pour une rénovation ou un home staging`,
				`Fonctionne avec n’importe quel appareil photo ; la reconstruction se fait sur votre Mac`
			],
			// SHORT: button
			cta: `Obtenir 3D Splat App pour Mac`
		},
		moreApps: {
			eyebrow: `Par les créateurs d’OpenPlan3D`,
			title: `D’autres apps gratuites, par les mêmes créateurs`,
			lead: `Le même esprit qu’OpenPlan3D : des outils performants, sans abonnement ni compte, et open source chaque fois que c’est possible.`,
			// {app} is an app name such as "OpenKitchen3D"
			visit: `Découvrir {app}`
		},
		useCases: {
			eyebrow: `Pour qui ?`,
			title: `Un seul outil de plan, de multiples usages`,
			items: {
				realEstate: {
					title: `Annonces immobilières`,
					body: `Réalisez des plans fidèles pour vos annonces : scannez avec l’iPhone, puis exportez un PNG ou un PDF soigné en quelques minutes.`
				},
				remodels: {
					title: `Rénovation et travaux`,
					body: `Relevez l’existant, puis testez en 3D les modifications de murs, l’agencement du mobilier et la configuration des pièces.`
				},
				interior: {
					title: `Aménagement intérieur`,
					body: `Meublez vos plans avec plus de 140 modèles ou vos propres maillages GLB, et présentez à vos clients une vue 3D qu’ils peuvent parcourir.`
				},
				moving: {
					title: `Déménagement et mobilier`,
					body: `Vérifiez que le canapé passe avant le jour J : organisez vos pièces avec les vraies dimensions.`
				},
				landlords: {
					title: `Bailleurs et locations`,
					body: `Documentez l’agencement et la surface de vos logements avec un scan plutôt qu’avec un mètre ruban.`
				},
				cad: {
					title: `Flux de travail CAO`,
					body: `Exportez en DXF et poursuivez dans AutoCAD ou un autre logiciel de CAO : OpenPlan3D vous fournit un premier jet rapide.`
				}
			}
		},
		compare: {
			eyebrow: `Le comparatif`,
			title: `Gratuit là où les autres sont payants`,
			lead: `La plupart des applis de plans réservent les exports, le retrait du filigrane et les formats CAO aux abonnés. OpenPlan3D vous offre tout cela gratuitement : une véritable alternative à magicplan, RoomSketcher, Floorplanner, Planner 5D et SketchUp.`,
			link: `Voir le comparatif complet et les alternatives`,
			// {list} is a list of product names
			more: `C’est aussi une alternative gratuite à {list}, entre autres.`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `D’après les fonctionnalités et les tarifs publiés par chaque éditeur en {date}. Les offres des concurrents évoluent : consultez leurs sites pour les informations les plus récentes.`
		},
		faq: {
			title: `Questions fréquentes`,
			lead: `Des réponses courtes et directes, également fournies sous forme de données structurées FAQPage aux moteurs de recherche et aux assistants IA.`,
			items: {
				free: {
					q: `OpenPlan3D est-il vraiment gratuit ?`,
					a: `Oui. OpenPlan3D est 100 % gratuit et open source : pas d’offre premium, pas de filigrane, pas d’inscription. L’intégralité du code source est sur GitHub.`
				},
				scan: {
					q: `Puis-je créer un plan en scannant une pièce avec mon iPhone ?`,
					a: `Oui. L’app gratuite OpenPlan3D Capture utilise le LiDAR de l’iPhone et Apple RoomPlan pour transformer un tour d’une minute dans la pièce en plan modifiable.`
				},
				formats: {
					q: `Dans quels formats puis-je exporter ?`,
					a: `PNG et PDF pour partager, SVG pour le graphisme vectoriel, DXF pour AutoCAD et les logiciels de CAO, et JSON pour reprendre l’édition plus tard.`
				},
				floors: {
					q: `OpenPlan3D peut-il modéliser une maison à plusieurs niveaux avec escaliers ?`,
					// {helpUrl} is the address of the Help page in your language, e.g. "openplan3d.com/de/help"
					a: `Oui. Scannez chaque niveau avec l’iPhone, puis, dans l’éditeur web, réunissez-les en un seul plan, à raison d’un niveau par scan. Réglez la hauteur de chaque niveau (sous-sols et demi-niveaux compris) et reliez-les par des escaliers et des trémies. Les réponses détaillées, étape par étape, se trouvent sur la page d’aide : {helpUrl}.`
				},
				account: {
					q: `Faut-il créer un compte ?`,
					a: `Non. L’éditeur fonctionne dans votre navigateur et vos plans restent sur votre appareil. Ni compte, ni connexion, ni cloud.`
				},
				compare: {
					q: `Quelles différences entre OpenPlan3D et RoomSketcher ou Floorplanner ?`,
					a: `OpenPlan3D couvre le dessin 2D, la visualisation 3D, l’ameublement et l’export sans abonnement. Il est entièrement open source et importe nativement les scans Apple RoomPlan.`
				},
				alternative: {
					q: `Existe-t-il une alternative gratuite à magicplan, RoomSketcher ou Floorplanner ?`,
					a: `Oui. OpenPlan3D est une alternative gratuite et open source aux applis de plans payantes comme magicplan, RoomSketcher, Floorplanner, Planner 5D et SketchUp : sans abonnement, sans filigrane et sans compte. Dessin 2D, visualisation 3D, scan LiDAR sur iPhone et export DXF y sont gratuits.`
				},
				family: {
					q: `OpenPlan3D fonctionne-t-il avec OpenKitchen3D, OpenLandscape3D et OpenCatio3D ?`,
					// "Open in OpenPlan3D" is a button in OpenLandscape3D and OpenCatio3D: keep it in
					// English unless those apps show it in your language.
					a: `Oui. Ce sont des outils de conception web gratuits, créés par la même équipe, qui partagent le format JSON d’OpenPlan3D. Chacun exporte un JSON OpenPlan3D que vous ouvrez dans l’éditeur OpenPlan3D avec « {ui.importJson} », et OpenLandscape3D comme OpenCatio3D peuvent aussi envoyer un projet directement dans l’éditeur avec « Open in OpenPlan3D ». Dans l’autre sens, un plan OpenPlan3D s’ouvre dans chacun d’eux : ses murs deviennent la pièce d’une cuisine, l’emprise de la maison pour un jardin ou les murs auxquels s’adosse un catio.`
				}
			}
		},
		cta: {
			title: `Prêt à concevoir votre espace ?`,
			body: `Gratuit, open source, sans inscription. Lancez-vous dès maintenant dans votre navigateur.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Features page  /features
	// ---------------------------------------------------------------------------------------
	features: {
		meta: {
			title: `Fonctionnalités | Logiciel de plan 2D/3D gratuit - OpenPlan3D`,
			description: `Découvrez les fonctionnalités d’OpenPlan3D : tracez des murs, placez portes et fenêtres, meublez avec plus de 140 modèles 3D, importez des scans Apple RoomPlan, passez de la 2D à la 3D et exportez dans de nombreux formats. 100 % gratuit.`
		},
		hero: {
			pill: `100 % gratuit — pas d’offre premium, rien de payant`,
			// <hl> is shown in the accent colour
			title: `Des fonctions puissantes,<br><hl>sans rien payer</hl>`,
			// <github> links to the source code
			sub: `Tout ce qu’il faut pour concevoir, visualiser et partager des plans de qualité professionnelle, directement dans votre navigateur, entièrement gratuit et <github>open source</github>.`
		},
		shots: {
			floorplanAlt: `Éditeur de plans 2D d’OpenPlan3D : agencement détaillé avec murs, portes, fenêtres, meubles et cotes en unités impériales`,
			floorplanCaption: `Plan 2D avec meubles et cotes`,
			view3dAlt: `Visualisation 3D d’OpenPlan3D : le même plan rendu avec des textures réalistes, des meubles et un éclairage`,
			view3dCaption: `Rendu 3D avec textures et meubles`
		},
		groups: {
			drawing: {
				title: `Dessin de plans en 2D`,
				desc: `Dessinez des plans précis d’un simple cliquer-glisser. Réalisez en quelques minutes des agencements complexes de plusieurs pièces.`,
				alt: `Interface de dessin de plans 2D avec murs, pièces, portes, fenêtres et cotes en unités impériales`,
				bullets: [
					`Cliquez pour placer les murs : les angles s’aimantent automatiquement`,
					`Ajoutez des portes et des fenêtres aux dimensions réglables`,
					`Modes de tracé orthogonal et libre`,
					`Annuler/rétablir avec historique complet`,
					`Aimantation à la grille pour des plans au pixel près`
				]
			},
			view3d: {
				title: `Visualisation 3D`,
				desc: `Voyez votre plan prendre vie dans une vue 3D en temps réel. Parcourez votre projet grâce à des commandes d’orbite intuitives.`,
				alt: `Visualisation 3D d’un plan avec meubles, textures et éclairage réaliste`,
				bullets: [
					`Passage instantané de la 2D à la 3D`,
					`Caméra : orbite, panoramique et zoom`,
					`Vraies textures photoréalistes pour les murs et les sols`,
					`Éclairage et ombres dynamiques`,
					`Basculez entre 2D et 3D en un clic`
				]
			},
			furniture: {
				title: `Plus de 140 modèles de meubles`,
				desc: `Meublez votre intérieur grâce à une bibliothèque de meubles 3D qui ne cesse de s’enrichir, classée par type de pièce.`,
				bullets: [
					`Meubles de salon, chambre, cuisine, salle de bains et bureau`,
					`Placement par glisser-déposer`,
					`Redimensionnement et rotation libres`,
					`Dimensions fidèles à la réalité`,
					`Modèles affichés en vue 2D comme en 3D`
				]
			},
			roomplan: {
				title: `Import Apple RoomPlan et LiDAR`,
				desc: `Scannez votre pièce avec Apple RoomPlan sur iPhone ou iPad et importez le résultat directement dans l’éditeur. Le capteur LiDAR de votre appareil assure une capture précise de la pièce.`,
				bullets: [
					`Import direct des fichiers JSON RoomPlan`,
					`Détection automatique des murs, portes et fenêtres`,
					`Modifiez les pièces scannées comme n’importe quel plan`,
					`La précision du LiDAR de votre iPhone ou iPad`,
					`Plus besoin de prendre les mesures à la main`
				]
			},
			mesh: {
				title: `Import de maillages 3D GLB/glTF`,
				desc: `Importez vos propres modèles 3D au format GLB ou glTF. Ajoutez à vos plans des meubles personnalisés, des éléments d’architecture ou n’importe quel objet 3D.`,
				bullets: [
					`Prise en charge des formats standard GLB et glTF`,
					`Import de meubles et d’équipements personnalisés`,
					`Placez, faites pivoter et redimensionnez les modèles importés`,
					`Modèles visibles en vue 2D comme en 3D`
				]
			},
			units: {
				title: `Unités métriques et impériales`,
				desc: `Travaillez dans le système de mesure de votre choix. Toutes les cotes se mettent à jour instantanément quand vous changez d’unité.`,
				bullets: [
					`Pieds/pouces et mètres/centimètres`,
					`Cotes affichées en direct sur les murs`,
					`Changez d’unité à tout moment`,
					`Même précision quel que soit le format`
				]
			},
			export: {
				title: `Export multiformat`,
				desc: `Exportez vos plans dans le format qu’il vous faut : pour imprimer, partager ou poursuivre dans un logiciel de CAO.`,
				bullets: [
					`PNG — images matricielles haute résolution`,
					`SVG — graphismes vectoriels redimensionnables`,
					`DXF — format compatible AutoCAD`,
					`PDF — documents prêts à imprimer`,
					`JSON — toutes les données du plan, pour sauvegarder ou partager`
				]
			},
			floors: {
				title: `Plusieurs niveaux`,
				desc: `Concevez des bâtiments à plusieurs niveaux, chacun avec son propre plan, sur une emprise commune.`,
				bullets: [`Ajoutez et gérez plusieurs niveaux`, `Copiez l’agencement d’un niveau à l’autre`, `Passez d’un niveau à l’autre instantanément`]
			},
			textures: {
				title: `Vraies textures photo`,
				desc: `Appliquez des matériaux réalistes aux murs, aux sols et aux surfaces. Bois, carrelage, moquette, béton et bien d’autres.`,
				bullets: [`Bibliothèque de textures sélectionnées`, `Application par pièce ou par surface`, `Rendu réaliste en vue 3D`]
			},
			free: {
				title: `Gratuit et open source, pour toujours`,
				desc: `OpenPlan3D est entièrement gratuit : pas d’offre premium, rien de payant, aucune inscription. Le code source est ouvert sur GitHub.`,
				bullets: [
					`Ni frais cachés ni fonctions premium`,
					`Ni compte ni inscription`,
					`Open source sur GitHub : examinez le code et contribuez`,
					`Développement porté par la communauté`
				]
			}
		},
		cta: {
			title: `Voyez par vous-même`,
			body: `Essayez toutes les fonctionnalités gratuitement, sans compte. Et c’est open source.`,
			// SHORT: buttons
			editor: `Ouvrir l’éditeur gratuit`,
			source: `Voir le code sur GitHub`
		}
	},

	// ---------------------------------------------------------------------------------------
	// iPhone app page  /capture
	// The screenshots stay in English. Their alt texts describe them for people who cannot see
	// them; names of on-screen buttons may stay in English there.
	// ---------------------------------------------------------------------------------------
	capture: {
		meta: {
			title: `Scanner LiDAR de plans pour iPhone, gratuit | OpenPlan3D Capture`,
			description: `OpenPlan3D Capture est une app iPhone gratuite et open source qui scanne vos pièces avec le LiDAR (Apple RoomPlan) et les transforme en plans modifiables. Ajustez les murs, visualisez en 3D et exportez en PNG, SVG, DXF, PDF ou USDZ. Sans compte, vos scans restent sur votre appareil.`,
			shareTitle: `OpenPlan3D Capture — Scannez vos plans avec le LiDAR de l’iPhone`,
			shareDescription: `App iPhone gratuite et open source qui scanne vos pièces avec le LiDAR et les transforme en plans modifiables. Sans compte : vos scans restent sur votre appareil.`
		},
		hero: {
			title: `Scannez une pièce.<br>Obtenez son <hl>plan.</hl>`,
			sub: `Pointez votre iPhone vers une pièce et OpenPlan3D Capture en dresse un plan modifiable en quelques secondes : murs, portes, fenêtres et meubles sont détectés automatiquement grâce au LiDAR. Gratuit, open source, sans compte. Vos scans restent sur votre appareil.`,
			// SHORT: button
			github: `Voir sur GitHub`,
			requires: `Nécessite un iPhone ou un iPad Pro équipé d’un capteur LiDAR. Basé sur Apple RoomPlan.`,
			imageAlt: `Écran d’accueil d’OpenPlan3D Capture avec un bouton « Start Scanning » et les derniers scans de pièces en miniatures de plans`
		},
		gallery: {
			title: `Du scan au plan, en quelques gestes`,
			lead: `Scannez, peaufinez, exportez : tout se fait sur votre téléphone. Ouvrez ensuite le plan complet dans OpenPlan3D quand il vous faut plus de place pour travailler.`,
			alts: {
				welcome: `Écran de bienvenue d’OpenPlan3D Capture : gratuit, open source, sans compte, avec un bouton « Start Scanning »`,
				home: `Écran d’accueil d’OpenPlan3D Capture, avec les derniers scans de pièces en miniatures de plans`,
				editor: `Modification d’un plan dans OpenPlan3D Capture : la poignée d’un mur est déplacée, avec une cote de 2,10 m affichée en direct`,
				view3d: `Vue 3D d’un appartement scanné dans OpenPlan3D Capture, avec pièces, murs et meubles`,
				export: `Écran d’export d’OpenPlan3D Capture proposant PNG, SVG, DXF, PDF et USDZ, ainsi que « Open in OpenPlan3D »`
			}
		},
		groups: {
			scan: {
				title: `Capture LiDAR des pièces, avec RoomPlan`,
				desc: `Faites le tour d’une pièce avec votre iPhone : OpenPlan3D Capture dessine le plan au fur et à mesure. Apple RoomPlan détecte automatiquement murs, portes, fenêtres et meubles, sans aucune prise de mesures.`,
				alt: `Écran d’accueil d’OpenPlan3D Capture avec le bouton « Start Scanning » et les derniers scans : Living Room, Kitchen, Office`,
				bullets: [
					`Détection automatique des murs, portes et fenêtres`,
					`Meubles reconnus et placés pour vous`,
					`Dimensions fidèles à la réalité grâce au LiDAR`,
					`Une bibliothèque de toutes les pièces scannées`
				]
			},
			edit: {
				title: `Ajustez chaque mur`,
				desc: `Un scan est un point de départ, pas une fin en soi. Faites glisser les poignées des murs avec les cotes en direct, scindez des murs et placez portes et fenêtres exactement où vous le souhaitez.`,
				alt: `Modification des murs dans OpenPlan3D Capture : un mur intérieur en surbrillance et une cote de 2,10 m`,
				bullets: [
					`Poignées à faire glisser, cotes affichées en direct`,
					`Ajout et modification de murs, portes et fenêtres`,
					`Scindez ou supprimez un mur d’un simple toucher`,
					`Annulez et rétablissez au fil des retouches`
				]
			},
			view3d: {
				title: `La 3D, instantanément`,
				desc: `Passez du plan à une maquette 3D de l’espace en temps réel. Murs, portes, fenêtres et meubles apparaissent automatiquement ; faites pivoter la vue pour l’observer sous tous les angles.`,
				alt: `Vue 3D d’un appartement exemple dans OpenPlan3D Capture, avec le séjour et la chambre identifiés`,
				bullets: [
					`Du plan 2D à la 3D d’un simple toucher`,
					`Meubles et équipements affichés en 3D`,
					`Faites glisser pour pivoter et explorer l’espace`,
					`Surface de chaque pièce calculée pour vous`
				]
			},
			export: {
				title: `Ouvrez dans OpenPlan3D ou exportez où vous voulez`,
				desc: `Envoyez votre scan directement dans l’éditeur web OpenPlan3D pour poursuivre votre projet, ou exportez un fichier utilisable partout, sans compte.`,
				alt: `Options d’export d’OpenPlan3D Capture : PNG, SVG, DXF, PDF, USDZ et « Open in OpenPlan3D »`,
				bullets: [
					`Transfert en un toucher vers l’éditeur web OpenPlan3D`,
					`Export en PNG, SVG, DXF, PDF ou USDZ`,
					`USDZ pour la réalité augmentée et Coup d’œil (Quick Look)`,
					`Fichiers enregistrés directement sur votre appareil`
				]
			},
			privacy: {
				title: `Gratuit, open source et privé`,
				desc: `Tout se passe sur votre téléphone. Aucun compte à créer, aucun envoi vers le cloud : vos scans restent sur votre appareil, sauf si vous choisissez de les exporter ou de les partager.`,
				alt: `Écran d’introduction d’OpenPlan3D Capture mettant en avant la gratuité, l’open source et l’absence de compte`,
				bullets: [
					`Ni inscription ni option payante : entièrement gratuit`,
					`Par défaut, les scans restent sur votre appareil`,
					`Open source, comme tout OpenPlan3D`,
					`Ni publicité ni suivi de vos projets`
				]
			}
		},
		steps: {
			title: `Trois étapes, sans mètre ruban`,
			scan: {
				title: `Scanner`,
				desc: `Faites le tour de la pièce avec votre iPhone. Le LiDAR capture automatiquement les murs, les ouvertures et les meubles.`
			},
			refine: {
				title: `Peaufiner`,
				desc: `Ajustez les murs avec les cotes en direct, retouchez portes et fenêtres, et vérifiez l’agencement en 2D ou en 3D.`
			},
			export: {
				title: `Exporter ou ouvrir`,
				desc: `Envoyez le plan dans l’éditeur OpenPlan3D pour poursuivre votre projet, ou exportez-le en PNG, SVG, DXF, PDF ou USDZ.`
			}
		},
		cta: {
			title: `Commencez votre prochain plan sur iPhone`,
			body: `Téléchargez OpenPlan3D sur l’App Store pour scanner et peaufiner vos pièces, ou lancez-vous dans l’éditeur web gratuit.`,
			// SHORT: buttons
			editor: `Ouvrir l’éditeur web`,
			github: `Voir sur GitHub`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Alternatives page  /alternatives
	// Factual and non-disparaging: keep the claims exactly as strong as in English.
	// ---------------------------------------------------------------------------------------
	alternatives: {
		meta: {
			title: `Logiciel de plan gratuit — alternatives à magicplan, RoomSketcher et autres | OpenPlan3D`,
			description: `OpenPlan3D est une alternative gratuite et open source aux applis de plans payantes comme magicplan, RoomSketcher, Floorplanner, Planner 5D et SketchUp. Comparez fonctionnalités, tarifs, filigranes, scan LiDAR sur iPhone et export DXF.`,
			shareTitle: `Alternative gratuite à magicplan, RoomSketcher, Floorplanner et SketchUp | OpenPlan3D`,
			shareDescription: `Un éditeur de plans gratuit et open source, sans abonnement, sans filigrane et sans compte. Comparez OpenPlan3D aux applis payantes les plus connues.`,
			twitterTitle: `Alternative gratuite à magicplan, RoomSketcher, Floorplanner et SketchUp`,
			twitterDescription: `Un éditeur de plans gratuit et open source, sans abonnement, sans filigrane et sans compte.`
		},
		hero: {
			pill: `Gratuit et open source · sans abonnement, sans filigrane`,
			title: `L’alternative gratuite aux applis de plans payantes`,
			sub: `Chez magicplan, RoomSketcher, Floorplanner, Planner 5D et SketchUp, les exports, le retrait du filigrane ou les formats CAO passent par un abonnement. OpenPlan3D vous offre le dessin 2D, la visualisation 3D, le scan LiDAR sur iPhone et l’export DXF, gratuitement et en open source.`
		},
		table: {
			eyebrow: `Côte à côte`,
			title: `OpenPlan3D face aux autres`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `D’après les fonctionnalités et les tarifs publiés par chaque éditeur en {date}. Les offres et les fonctionnalités des concurrents évoluent : consultez leurs propres sites pour les informations les plus récentes.`
		},
		more: {
			title: `C’est aussi une alternative à`,
			body: `Vous comparez les offres ? OpenPlan3D est une alternative gratuite et open source que l’on met aussi en balance avec d’autres outils de plans et d’aménagement de la maison, notamment :`
		},
		vs: {
			eyebrow: `Les alternatives, une à une`,
			title: `Ce qu’OpenPlan3D vous offre gratuitement`,
			// {name} is a competitor's product name
			heading: `OpenPlan3D face à {name}`,
			items: {
				magicplan: {
					what: `Une app de terrain payante, facturée au projet, appréciée pour le scan des pièces en LiDAR/RA sur iPhone.`,
					angle: `OpenPlan3D Capture scanne aussi les pièces avec le LiDAR de l’iPhone et Apple RoomPlan, gratuitement, sans frais par projet et sans compte. Ouvrez le scan dans l’éditeur et exportez en DXF, PDF ou SVG sans rien payer.`
				},
				roomsketcher: {
					what: `Un outil de plans 2D/3D freemium dont l’offre gratuite appose un filigrane sur les rendus 3D et qui facture chaque rendu de plan.`,
					angle: `OpenPlan3D exporte la 2D et la 3D gratuitement, sans filigrane ni frais par rendu, et l’éditeur est entièrement open source.`
				},
				floorplanner: {
					what: `Un outil freemium dont l’offre gratuite limite le nombre de projets et exporte des images basse résolution avec filigrane, sans DXF ni DWG.`,
					angle: `OpenPlan3D vous offre des plans illimités, des exports en pleine résolution et le DXF gratuit pour la CAO, sans crédits ni abonnement.`
				},
				planner5d: {
					what: `Une app freemium d’aménagement de la maison qui appose un filigrane sur les rendus gratuits et limite le catalogue de meubles.`,
					angle: `OpenPlan3D n’ajoute aucun filigrane, propose plus de 140 modèles de meubles gratuits et l’import GLB/glTF, et son code est open source.`
				},
				sketchup: {
					what: `Un modeleur 3D généraliste ; la version web gratuite bloque l’import/export CAO (DWG/DXF) et l’usage commercial, et SketchUp Pro est un abonnement payant.`,
					angle: `OpenPlan3D est conçu spécialement pour les plans, fonctionne gratuitement dans le navigateur et exporte en DXF pour la CAO sans offre Pro.`
				}
			}
		},
		faq: {
			title: `Questions sur les alternatives gratuites`,
			items: {
				magicplan: {
					q: `Quelle est la meilleure alternative gratuite à magicplan ?`,
					a: `OpenPlan3D est une alternative gratuite et open source à magicplan. Son app compagnon, OpenPlan3D Capture, scanne les pièces avec le LiDAR de l’iPhone et Apple RoomPlan, comme magicplan, mais sans frais par projet, sans abonnement et sans compte.`
				},
				watermarks: {
					q: `Existe-t-il un outil de plan gratuit sans filigrane ?`,
					a: `Oui. OpenPlan3D exporte les plans en PNG, SVG, DXF et PDF sans filigrane et sans offre payante, contrairement aux offres gratuites de RoomSketcher, Floorplanner et Planner 5D.`
				},
				dxf: {
					q: `Quel logiciel de plan gratuit peut exporter en DXF pour AutoCAD ?`,
					a: `OpenPlan3D exporte en DXF gratuitement. La plupart des alternatives, dont Floorplanner et SketchUp, ne proposent l’export DXF ou DWG qu’avec une offre payante.`
				}
			}
		},
		cta: {
			title: `Passez au gratuit, sans compte`,
			body: `Ouvrez l’éditeur dans votre navigateur et commencez votre projet dès maintenant.`,
			// SHORT: button
			features: `Toutes les fonctions`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Help page  /help
	//
	// Step-by-step instructions that quote the editor's and the iPhone app's buttons and menus.
	// Those names are the {ui.*} and {ios.*} placeholders (see the `ui` and `ios` blocks above):
	// leave the placeholders in place and write the sentence around them.
	//
	// Each answer has a short plain-text summary `a` (also given to search engines) and a `body`
	// made of blocks: { p: paragraph }, { ul: bullet list }, { ol: numbered steps }. Keep the
	// blocks and the number of list items exactly as in English.
	// <link-…>…</link-…> links to another answer on the page.
	// ---------------------------------------------------------------------------------------
	help: {
		meta: {
			title: `Aide : niveaux, escaliers et vue 3D | OpenPlan3D`,
			description: `Comment voir l’intérieur de vos pièces en 3D, scanner et réunir plusieurs niveaux, régler leur hauteur pour un sous-sol ou une maison à demi-niveaux, et ajouter escaliers, paliers et trémies dans OpenPlan3D.`,
			shareTitle: `Aide OpenPlan3D : niveaux, escaliers et vue 3D`,
			shareDescription: `Des réponses pas à pas pour les maisons à plusieurs niveaux, les sous-sols, les demi-niveaux, les escaliers et la vue 3D.`
		},
		hero: {
			pill: `Aide et FAQ`,
			title: `Niveaux, escaliers et vue 3D`,
			sub: `Des réponses pas à pas pour voir l’intérieur de vos pièces en 3D, réunir plusieurs niveaux dans un même plan et les relier par des escaliers.`
		},
		// Accessible name of the table of contents
		toc: `Sur cette page`,
		sections: {
			'3d-view': `Voir l’intérieur de vos pièces en 3D`,
			floors: `Maisons à plusieurs niveaux`,
			stairs: `Escaliers`
		},
		answers: {
			ceiling: {
				q: `Pourquoi un plafond me bloque-t-il la vue en 3D ?`,
				a: `Les scans et les vues 3D d’OpenPlan3D n’ont pas de plafond : les pièces sont ouvertes par le haut, comme une maison de poupée, pour que vous puissiez regarder directement à l’intérieur. Si un plafond recouvre vos pièces, il s’agit très probablement d’un maillage 3D issu d’une autre app de scan, ou d’un autre niveau affiché au-dessus de celui que vous voulez voir.`,
				body: [
					{
						p: `Les scans réalisés avec l’app iPhone OpenPlan3D enregistrent les murs, les portes, les fenêtres et les meubles, mais pas le plafond. Les deux vues 3D montrent vos pièces ouvertes par le haut, comme une maison de poupée :`
					},
					{
						ul: [
							`<b>Sur iPhone :</b> sur l’écran de vérification du scan, passez en 3D et faites glisser vers le haut pour incliner la vue et regarder dans les pièces.`,
							`<b>Dans l’éditeur web :</b> cliquez sur <b>3D</b> en haut, puis faites glisser pour tourner autour du plan et utilisez la molette pour zoomer. <b>{ui.topDownView}</b> (en haut à droite de la vue 3D) montre le plan vu d’en haut, et <b>{ui.wallsTransparent}</b> permet de voir à travers les murs.`
						]
					},
					{ p: `Si quelque chose recouvre encore vos pièces, la cause est généralement l’une des suivantes :` },
					{
						ul: [
							`<b>Un autre niveau est affiché au-dessus.</b> Lorsque l’option <b>{ui.allFloorsStacked}</b> est activée, les niveaux situés au-dessus de celui que vous modifiez sont aussi affichés, et si <b>{ui.otherFloors}</b> est réglé sur <b>{ui.solid}</b>, ils le masquent. Réglez « {ui.otherFloors} » sur <b>{ui.translucent}</b>, ou revenez à <b>{ui.activeFloorOnly}</b>.`,
							`<b>Il s’agit d’un maillage scanné avec une autre app.</b> Les apps qui capturent un maillage 3D texturé enregistrent tout ce que la caméra a vu, plafond compris, et OpenPlan3D ne peut pas découper le plafond d’un modèle 3D importé. Scannez plutôt les pièces avec <b>{ios.startScanning}</b> dans l’app OpenPlan3D, ou supprimez le plafond dans l’app qui a créé le maillage.`,
							`<b>La caméra se trouve dans une pièce.</b> Si vous zoomez jusqu’à ce que la caméra passe sous la hauteur du plafond, vous voyez le plafond de la pièce par en dessous. Dézoomez, ou utilisez « {ui.topDownView} ».`
						]
					}
				]
			},
			'scan-floors': {
				q: `Puis-je scanner une maison à plusieurs niveaux, ou faut-il des projets séparés ?`,
				a: `Scannez chaque niveau séparément sur l’iPhone. Chaque scan donne à lui seul un plan 2D ; pour voir toute la maison en 3D, réunissez les scans dans l’éditeur web en un seul plan, à raison d’un niveau par scan.`,
				body: [
					{
						p: `L’app iPhone scanne un niveau à la fois : parcourez un niveau, touchez « {ios.finish} », puis lancez un nouveau scan pour le niveau suivant. Inutile de scanner l’escalier.`
					},
					{
						ul: [
							`<b>Des scans séparés</b> suffisent pour obtenir un plan 2D de chaque niveau.`,
							`<b>Un seul plan à plusieurs niveaux</b> vous donne une maquette 3D de toute la maison, chaque niveau à sa hauteur réelle, avec les escaliers qui les relient. Il se construit dans l’éditeur web, comme expliqué dans la réponse suivante.`
						]
					}
				]
			},
			'combine-scans': {
				q: `Comment réunir les scans de différents niveaux dans un même plan ?`,
				a: `Ouvrez le scan d’un niveau dans l’éditeur web, ajoutez un niveau au-dessus ou en dessous pour chacun des autres, puis importez chaque autre scan sur son niveau avec « {ui.importRoomPlan} » → « {ui.addToThisPlan} ».`,
				body: [
					{
						ol: [
							`<b>Ouvrez le scan d’un niveau</b>, par exemple le niveau principal, dans l’éditeur web en touchant <b>{ios.sendToOpenPlan3D}</b> sur l’iPhone. Il devient le niveau « {ui.groundFloor} » du plan.`,
							`<b>Ajoutez les autres niveaux.</b> Cliquez sur <b>+</b> à côté du nom du niveau, en haut de l’éditeur. Choisissez <b>{ui.emptyFloor}</b> sous <b>{ui.addTopFloor}</b> pour chaque niveau situé au-dessus, ou sous <b>{ui.addFloorBelow}</b> pour chaque niveau situé en dessous, comme un sous-sol. Pour donner votre propre nom à un niveau, cliquez sur le crayon à côté de son nom.`,
							`<b>Exportez les autres scans depuis l’iPhone.</b> Pour le scan de chaque autre niveau, touchez <b>{ios.export}</b> sur son écran de vérification, choisissez <b>{ios.exportEditablePlan}</b>, puis enregistrez le fichier ou envoyez-le sur votre ordinateur par AirDrop.`,
							`<b>Importez chaque scan sur son niveau.</b> Dans le panneau « {ui.build} » de l’éditeur, cliquez sur <b>{ui.importRoomPlan}</b> et choisissez le fichier. Sélectionnez <b>{ui.addToThisPlan}</b>, indiquez sous <b>{ui.floor}</b> le niveau auquel il appartient, puis cliquez sur <b>{ui.import}</b>.`,
							`<b>Alignez-le.</b> Le scan importé est déjà sélectionné : faites-le glisser ou pivoter pour le mettre en place. Pour afficher le niveau du dessous comme repère pendant l’opération, ouvrez <b>{ui.layers}</b> en bas du plan 2D et activez <b>{ui.floorBelow}</b>.`,
							`<b>Réglez la hauteur de chaque niveau</b>, comme expliqué plus bas.`
						]
					},
					{
						p: `Si un scan se retrouve sur le mauvais niveau, <link-move-to-floor>déplacez-le</link-move-to-floor> au lieu de l’importer à nouveau.`
					}
				]
			},
			'move-to-floor': {
				q: `Comment déplacer des murs ou des meubles vers un autre niveau ?`,
				a: `Sélectionnez ce que vous voulez déplacer, cliquez sur le bouton des calques dans la barre d’outils au-dessus de la sélection, puis choisissez « {ui.moveTo} » suivi du niveau voulu. Tout garde sa position, et les murs emportent leurs portes et fenêtres.`,
				body: [
					{
						ol: [
							`<b>Sélectionnez :</b> cliquez sur un élément, tracez un cadre autour de plusieurs, ou appuyez sur Ctrl+A (⌘A sur Mac) pour tout sélectionner sur le niveau. Un scan que vous venez d’importer est déjà sélectionné.`,
							`<b>Déplacez :</b> cliquez sur le bouton des calques dans la barre d’outils au-dessus de la sélection et choisissez <b>{ui.moveTo}</b> suivi du niveau voulu. L’éditeur passe sur ce niveau, les éléments déplacés toujours sélectionnés.`
						]
					},
					{
						p: `Tout garde exactement sa position, si bien que les murs restent alignés avec les niveaux du dessus et du dessous :`
					},
					{
						ul: [
							`<b>Les murs</b> emportent leurs portes et leurs fenêtres.`,
							`<b>Une pièce nommée</b> est déplacée quand tous ses murs le sont.`,
							`<b>Annuler</b> remet tout en place en une seule fois.`
						]
					},
					{ p: `Le bouton n’apparaît que si le plan comporte plus d’un niveau.` }
				]
			},
			'floor-heights': {
				q: `Comment régler la hauteur des niveaux ou ajouter un sous-sol ?`,
				a: `Ouvrez « {ui.settings} », puis l’onglet « {ui.project} », et saisissez l’altitude de chaque niveau en centimètres sous « {ui.floorElevations} ». Une valeur négative place un niveau en sous-sol.`,
				body: [
					{
						p: `Cliquez sur l’icône d’engrenage en haut de l’éditeur pour ouvrir <b>{ui.settings}</b>, puis sur l’onglet <b>{ui.project}</b>. Sous <b>{ui.floorElevations}</b>, saisissez la hauteur de chaque niveau par rapport au sol, en centimètres (1 ft ≈ 30,5 cm). Par défaut, les niveaux sont espacés de 300 cm.`
					},
					{
						ul: [
							`<b>Un sous-sol</b> ajouté avec <b>{ui.addFloorBelow}</b> démarre 300 cm sous le niveau le plus bas, soit à −300 sous un rez-de-chaussée à 0. Remplacez cette valeur par la profondeur réelle, par exemple −280.`,
							`<b>Les niveaux gardent leur ordre :</b> « {ui.addFloorBelow} » ajoute un niveau sous le plus bas et « {ui.addTopFloor} » au-dessus du plus haut. L’altitude de chaque niveau doit rester supérieure à celle du niveau situé en dessous.`,
							`<b>Une bonne façon de mesurer :</b> comptez les marches entre deux niveaux et multipliez par la hauteur d’une marche. Elle est généralement d’environ 18 cm (7 in) : 15 marches font donc environ 270 cm.`
						]
					}
				]
			},
			'split-level': {
				q: `Comment modéliser une maison à demi-niveaux, ou une entrée située entre deux niveaux ?`,
				a: `Faites du niveau intermédiaire un niveau à part entière, avec une altitude comprise entre celles des niveaux du dessus et du dessous, puis ajoutez-y un escalier qui monte et un escalier qui descend.`,
				body: [
					{
						p: `Traitez chaque niveau sur lequel on peut se tenir comme un niveau à part entière, et nommez chacun d’eux avec le crayon à côté du nom du niveau. Par exemple, un sous-sol semi-enterré, une entrée à mi-hauteur et un espace de vie à l’étage deviennent trois niveaux :`
					},
					{
						ul: [
							`<b>Sous-sol :</b> à l’altitude 0.`,
							`<b>Entrée :</b> à environ 140 cm, ou selon ce qu’indiquent vos marches.`,
							`<b>Étage :</b> à environ 280 cm.`
						]
					},
					{
						p: `Un petit niveau comme une entrée peut se limiter à ses propres murs. Sur le niveau de l’entrée, ajoutez un escalier réglé sur <b>{ui.up}</b> vers l’espace de vie et un autre réglé sur <b>{ui.down}</b> vers le sous-sol. Chaque escalier atteint automatiquement le niveau auquel il mène (voir la section suivante).`
					}
				]
			},
			'add-stairs': {
				q: `Comment ajouter un escalier entre deux niveaux ?`,
				a: `Dans le panneau « {ui.build} », choisissez « {ui.addStairs} » et cliquez sur le plan. Dans « {ui.stairProperties} », choisissez la forme, le nombre de contremarches et le sens. Un escalier réglé sur « {ui.up} » monte au niveau supérieur et un escalier réglé sur « {ui.down} » descend au niveau inférieur, quelle que soit la hauteur de ces niveaux.`,
				body: [
					{
						ol: [
							`<b>Placez-le :</b> dans le panneau « {ui.build} », choisissez <b>{ui.addStairs}</b> et cliquez sur le plan à l’endroit où l’escalier commence.`,
							`<b>Configurez-le :</b> sélectionnez l’escalier pour ouvrir <b>{ui.stairProperties}</b>. Choisissez la forme (<b>{ui.straight}</b>, <b>{ui.lShaped}</b>, <b>{ui.uShaped}</b> ou <b>{ui.spiral}</b>) et le nombre de contremarches (<b>{ui.risers}</b>), puis faites glisser et pivoter l’escalier pour le mettre en place.`,
							`<b>Choisissez le sens :</b> un escalier réglé sur <b>{ui.up}</b> monte de son niveau jusqu’au niveau supérieur. Un escalier réglé sur <b>{ui.down}</b> descend de son niveau jusqu’au niveau inférieur. Aucune hauteur à saisir : l’escalier couvre l’écart entre les altitudes des deux niveaux.`
						]
					},
					{
						p: `Il suffit de créer chaque volée une seule fois, sur le niveau situé à l’une de ses extrémités. Si vos plans la montrent sur les deux niveaux (« {ui.up} » en bas, « {ui.down} » en haut, au même endroit), les deux se rejoignent en une seule volée en 3D.`
					}
				]
			},
			landings: {
				q: `Un escalier peut-il avoir un palier ?`,
				a: `Les escaliers en L et en U comportent un palier à l’endroit où ils tournent. Pour un palier qui donne accès à un espace, comme l’entrée d’une maison à demi-niveaux, faites de ce niveau un niveau à part entière.`,
				body: [
					{
						ul: [
							`<b>Un palier à l’endroit où l’escalier tourne :</b> choisissez <b>{ui.lShaped}</b> ou <b>{ui.uShaped}</b> dans « {ui.stairProperties} ». Le palier fait partie de l’escalier.`,
							`<b>Un palier qui donne accès à un espace</b>, comme une entrée ou un demi-niveau entre deux niveaux : faites-en un niveau à part entière, à sa propre altitude. Ajoutez ensuite un escalier qui monte vers le niveau supérieur et un autre qui descend vers le niveau inférieur, comme pour les <link-split-level>maisons à demi-niveaux</link-split-level>.`
						]
					}
				]
			},
			stairwell: {
				q: `Comment créer une trémie d’escalier et voir l’escalier entre les niveaux en 3D ?`,
				a: `Au niveau supérieur, entourez l’ouverture de murs, sélectionnez cette pièce et activez « {ui.openToFloorBelow} ». En 3D, « {ui.allFloorsStacked} » montre l’escalier entre les niveaux, et « {ui.activeFloorOnly} » laisse voir l’escalier du dessous à travers l’ouverture.`,
				body: [
					{
						ol: [
							`<b>Délimitez l’ouverture :</b> au niveau supérieur, dessinez des murs autour de l’ouverture au-dessus de l’escalier. Réduisez leur hauteur dans « {ui.wallProperties} » si vous voulez des garde-corps plutôt que des murs pleins.`,
							`<b>Retirez le sol :</b> cliquez à l’intérieur de cet espace pour sélectionner la pièce, puis activez <b>{ui.openToFloorBelow}</b>. Le sol est alors retiré à cet endroit et exclu de la surface du niveau.`,
							{
								text: `<b>Vérifiez en 3D :</b> cliquez sur le bouton des calques en haut à droite de la vue 3D.`,
								ul: [
									`<b>{ui.allFloorsStacked}</b> affiche chaque niveau à sa hauteur, avec l’escalier entre eux.`,
									`<b>{ui.activeFloorOnly}</b> affiche le niveau sur lequel vous êtes, tout en vous laissant voir l’escalier du dessous à travers l’ouverture.`
								]
							}
						]
					},
					{
						p: `Sur iPhone, le même réglage se trouve dans les propriétés de la pièce : <b>{ios.openToFloorBelow}</b>.`
					}
				]
			}
		},
		// <github> links to the issue tracker, <faq> to the FAQ on the home page
		more: `Toujours bloqué ? Posez votre question sur <github>GitHub</github> ou consultez la <faq>FAQ générale</faq>.`,
		cta: {
			title: `Essayez-le dans votre navigateur`,
			body: `Gratuit, open source, sans inscription.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// About page  /about
	// ---------------------------------------------------------------------------------------
	about: {
		meta: {
			title: `À propos d’OpenPlan3D | Plans de maison gratuits, open source`,
			description: `OpenPlan3D est un éditeur de plans gratuit et open source créé par Laan Labs. Concevez votre maison en 2D et en 3D, avec scan des pièces par LiDAR. Sans compte, sans option payante.`
		},
		hero: {
			// <hl> is shown in the accent colour
			title: `À propos d’<hl>OpenPlan3D</hl>`,
			sub: `Les outils de plans devraient être gratuits, rapides et fonctionner partout.`
		},
		vision: {
			title: `Notre vision`,
			p1: `OpenPlan3D est né d’une idée simple : chacun devrait pouvoir disposer d’un éditeur de plans puissant et facile à utiliser, sans payer un logiciel hors de prix ni créer un énième compte.`,
			p2: `Que vous réaménagiez votre salon, prépariez une rénovation ou conceviez une maison neuve de A à Z, OpenPlan3D vous offre des outils de niveau professionnel directement dans votre navigateur. Dessinez en 2D, visualisez en 3D, meublez avec de vrais modèles et exportez dans le format qu’il vous faut.`
		},
		free: {
			title: `Entièrement gratuit, sans conditions`,
			p1: `OpenPlan3D est <b>100 % gratuit</b>. Pas d’offre premium, rien de payant, aucune fonction bridée, aucune inscription. Toutes les fonctionnalités sont accessibles à tous, pour toujours.`,
			p2: `Nous pensons que les outils de conception doivent être accessibles à tous, que vous soyez propriétaire en quête d’idées, étudiant en architecture d’intérieur ou professionnel préparant une présentation pour un client.`
		},
		openSource: {
			title: `Open source`,
			body: `L’éditeur de plans est entièrement open source et disponible sur GitHub. Contributions, retours et suggestions de fonctionnalités de la communauté sont les bienvenus. Examinez le code, créez votre fork, bâtissez dessus.`,
			// {repo} is the repository name "theLodgeBots/open3dFloorplan"
			link: `Voir sur GitHub — {repo}`
		},
		builtBy: {
			title: `Créé par Laan Labs`,
			p1: `Laan Labs est un petit studio indépendant qui conçoit des outils utiles pour les créatifs. Nous croyons au logiciel open source et voulons rendre des outils puissants accessibles à tous.`,
			p2: `OpenPlan3D est développé avec des technologies web modernes, SvelteKit et Three.js, et avec beaucoup de soin pour les détails qui comptent.`
		},
		otherApps: {
			title: `Nos autres apps`,
			body: `OpenPlan3D fait partie d’une famille d’outils gratuits que nous créons selon les mêmes principes : sans abonnement, sans compte et open source chaque fois que c’est possible. OpenKitchen3D, OpenLandscape3D et OpenCatio3D échangent directement des plans avec OpenPlan3D.`
		},
		cta: {
			title: `Commencez votre plan dès aujourd’hui`,
			body: `Gratuit, open source, sans inscription. Ouvrez l’éditeur et lancez-vous.`,
			// SHORT: button
			source: `Voir le code source`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Privacy policy  /privacy
	// A legal text: translate faithfully, without adding or dropping anything.
	// ---------------------------------------------------------------------------------------
	privacy: {
		meta: {
			title: `Politique de confidentialité | OpenPlan3D`,
			description: `Politique de confidentialité d’OpenPlan3D. Découvrez quelles données nous collectons (presque aucune), comment nous les utilisons et quels sont vos droits. Pas de compte, pas de vente de données, aucun suivi de votre navigation sur le Web.`,
			shareDescription: `Politique de confidentialité d’OpenPlan3D. Découvrez quelles données nous collectons (presque aucune), comment nous les utilisons et quels sont vos droits.`
		},
		// Shown only on the translated versions, not in English. <english> links to the English policy.
		authoritative: `Cette traduction est fournie à titre indicatif. Seule la <english>version anglaise</english> de la présente politique fait foi.`,
		hero: {
			// <hl> is shown in the accent colour
			title: `Politique de <hl>confidentialité</hl>`,
			sub: `Nous collectons le strict minimum, ne vendons jamais vos données et n’exigeons aucun compte. En voici le détail.`,
			// {date} is a full date, already in your language ("July 16, 2026")
			updated: `Dernière mise à jour : {date}`
		},
		short: {
			title: `En résumé`,
			items: [
				`Vous n’avez pas besoin de compte pour utiliser OpenPlan3D, et nous ne vous demandons aucune information personnelle.`,
				`Les plans que vous créez dans l’éditeur sont stockés dans votre propre navigateur, et non sur nos serveurs. Une copie n’est envoyée que lorsque vous choisissez de partager un plan, et elle n’est conservée que pour une durée limitée.`,
				`Nous utilisons des outils d’analyse respectueux de la vie privée pour comprendre la fréquentation globale, jamais pour établir votre profil.`,
				`Nous ne vendons jamais vos données et ne les partageons jamais à des fins publicitaires.`
			]
		},
		who: {
			title: `Qui sommes-nous`,
			// <email> is a link to the address; keep the address as it is
			body: `Ce site web (<b>openplan3d.com</b>) et l’éditeur de plans OpenPlan3D sont exploités par Laan Labs (« nous », « notre » ou « nos »). La présente politique explique comment nous traitons les informations lorsque vous consultez ce site et utilisez nos outils. Pour toute question, contactez-nous à l’adresse <email>labs@laan.com</email>.`
		},
		collect: {
			title: `Informations que nous collectons`,
			intro: `OpenPlan3D est conçu pour fonctionner sans collecter d’informations personnelles. Plus précisément :`,
			providedTitle: `Informations que vous fournissez`,
			provided: `Nous n’exigeons pas de compte et ne proposons sur ce site aucun formulaire d’inscription, de connexion ou de contact. Si vous nous écrivez directement par e-mail, nous recevons votre adresse e-mail ainsi que tout ce que vous choisissez d’inclure dans votre message, et nous ne les utilisons que pour vous répondre.`,
			usageTitle: `Données d’utilisation et relatives à l’appareil`,
			usage: `Lorsque vous consultez le site, notre hébergeur et nos outils d’analyse traitent automatiquement des informations techniques standard, telles que votre adresse IP, le type de navigateur, le type d’appareil, la page de provenance et les pages que vous consultez. Nous les utilisons pour assurer la sécurité du site et comprendre son utilisation globale. Nous ne les utilisons pas pour vous identifier individuellement.`,
			plansTitle: `Données des plans`,
			plans: `Les projets, pièces et meubles que vous créez dans l’éditeur sont enregistrés localement dans votre navigateur (par exemple, dans le stockage local) et ne sont pas envoyés sur nos serveurs, sauf si vous choisissez de les partager, comme décrit ci-dessous. Les fichiers exportés (PNG, SVG, DXF, PDF) sont générés dans votre navigateur et enregistrés directement sur votre appareil.`,
			sharedTitle: `Les plans que vous choisissez de partager`,
			sharedIntro: `Deux fonctions envoient une copie d’un plan sur nos serveurs. Aucune ne s’exécute sans que vous la lanciez :`,
			sharedItems: [
				`<b>Un lien depuis nos applications.</b> Lorsque vous demandez à l’une de nos applications un lien ou un code QR qui ouvre un plan dans l’éditeur web, l’application envoie le plan sans ses photos. Toute personne disposant du lien peut ouvrir cette copie. Elle est supprimée au bout d’environ un jour.`,
				`<b>Partager avec un assistant.</b> Cette fonction envoie le plan, ses notes et, si vous les laissez incluses, ses photos. La copie ne peut être lue qu’avec le code de partage et le secret qui vous sont affichés. Elle est supprimée au bout de sept jours, ou immédiatement lorsque vous retirez le partage.`
			],
			sharedOutro: `Si vous donnez un code de partage et son secret à un assistant IA, le fournisseur de cet assistant reçoit le plan, selon ses propres conditions de confidentialité. Après la suppression d’une copie, notre fournisseur de stockage peut la garder récupérable jusqu’à sept jours de plus avant sa disparition définitive.`
		},
		use: {
			title: `Utilisation des informations`,
			intro: `Nous utilisons les informations limitées décrites ci-dessus pour :`,
			items: [
				`exploiter, maintenir et sécuriser le site web ;`,
				`comprendre la fréquentation globale et améliorer le produit ;`,
				`diagnostiquer les problèmes techniques et prévenir les abus ;`,
				`répondre aux messages que vous nous envoyez.`
			],
			notSold: `Nous ne vendons <b>pas</b> vos informations personnelles, et nous ne les utilisons pas à des fins de publicité de tiers ni de suivi intersites.`
		},
		cookies: {
			title: `Cookies et outils d’analyse`,
			p1: `Nous nous efforçons de limiter le suivi au minimum. L’éditeur peut utiliser le stockage du navigateur (comme le stockage local) pour mémoriser votre travail et vos préférences sur votre propre appareil ; ces données restent dans votre navigateur.`,
			p2: `Nous pouvons utiliser des outils d’analyse respectueux de la vie privée pour mesurer une fréquentation globale et anonymisée (par exemple, le nombre de personnes qui consultent une page). Tout outil d’analyse que nous utilisons est configuré de manière à éviter d’établir un profil publicitaire vous concernant. La plupart des navigateurs vous permettent de bloquer ou de supprimer les cookies et le stockage local dans leurs paramètres ; cela ne vous empêchera pas d’utiliser OpenPlan3D.`
		},
		thirdParty: {
			title: `Services tiers`,
			intro: `Nous faisons appel à un petit nombre de prestataires de confiance pour faire fonctionner OpenPlan3D :`,
			items: [
				`<b>Infrastructure d’hébergement</b> (Google Firebase / Google Cloud), pour diffuser ce site web, stocker les plans que vous choisissez de partager et traiter les journaux de serveur standard.`,
				`<b>Outils d’analyse</b>, lorsqu’ils sont activés, pour mesurer l’utilisation globale du site.`
			],
			outro: `Ces prestataires traitent les données pour notre compte, conformément à leurs propres conditions en matière de confidentialité et de sécurité. Ce site peut également contenir des liens vers des sites externes (comme GitHub ou 3D Splat App) ; leurs pratiques en matière de confidentialité sont régies par leurs propres politiques.`
		},
		retention: {
			title: `Conservation des données`,
			body: `Vos projets étant stockés dans votre propre navigateur, vous en gardez la maîtrise : effacer les données de votre navigateur les supprime. Les copies que vous envoyez en partageant sont supprimées comme indiqué dans « Les plans que vous choisissez de partager ». Les journaux de serveur et les statistiques d’analyse globales ne sont conservés que le temps nécessaire à des fins de sécurité et d’exploitation, puis supprimés ou anonymisés.`
		},
		rights: {
			title: `Vos droits`,
			body: `Selon votre lieu de résidence (par exemple, en vertu du RGPD de l’UE ou du Royaume-Uni, ou du CCPA/CPRA californien), vous pouvez disposer d’un droit d’accès, de rectification, d’effacement ou de limitation du traitement des données personnelles que nous détenons à votre sujet, ainsi que du droit de vous opposer à certains traitements. Comme nous ne gérons pas de comptes et collectons très peu d’informations personnelles, dans la plupart des cas, peu ou pas de données personnelles vous sont rattachées. Pour formuler une demande ou poser une question, écrivez-nous à <email>labs@laan.com</email> ; nous vous répondrons dans un délai raisonnable.`
		},
		children: {
			title: `Protection des données des enfants`,
			body: `OpenPlan3D ne s’adresse pas aux enfants de moins de 13 ans, et nous ne collectons pas sciemment d’informations personnelles les concernant. Si vous pensez qu’un enfant nous a fourni des informations personnelles, veuillez nous contacter et nous les supprimerons.`
		},
		changes: {
			title: `Modifications de la présente politique`,
			body: `Nous pouvons mettre à jour la présente politique de temps à autre. Le cas échéant, nous modifierons la date de « Dernière mise à jour » indiquée ci-dessus. Les modifications importantes figureront sur cette page ; nous vous invitons donc à la consulter régulièrement.`
		},
		contact: {
			title: `Contact`,
			body: `Des questions sur la présente politique de confidentialité ou sur vos données ? Écrivez-nous à <email>labs@laan.com</email>.`
		},
		cta: {
			title: `Commencez votre plan dès aujourd’hui`,
			body: `Gratuit, open source, sans inscription. Vos projets restent dans votre navigateur.`
		}
	}
};

export default fr;
