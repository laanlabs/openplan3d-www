// Spanish (Español) messages for openplan3d.com. Same keys as en.ts, which is the source text.
// Until it is translated this file holds the English text: translate every value in place.
// `npm run i18n:check es` lists what is still English and verifies the rules below.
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

const es: Messages = {
	site: {
		// Search keywords (meta keywords), comma-separated. Use the terms people search for in your language.
		keywords: `editor de planos gratis, programa para hacer planos de casas, plano de planta online, hacer planos gratis, diseño de casas en 3D, programa de planos de código abierto, planificador de habitaciones, diseño de interiores online, distribuir muebles en un plano, escanear habitaciones con LiDAR, importar Apple RoomPlan, exportar plano a DXF y SVG`
	},

	// Language switcher. In `suggest` and `suggestAction`, {language} is the name of YOUR language
	// in itself ("Deutsch", "日本語"): the sentence is shown to visitors whose browser is set to it.
	language: {
		// SHORT. Accessible name of the switcher button.
		label: `Idioma`,
		suggest: `Esta página también está disponible en {language}.`,
		// SHORT
		suggestAction: `Ver en {language}`,
		// SHORT. Accessible name of the close button.
		dismiss: `Cerrar`
	},

	// Used on several pages. All SHORT: these are buttons and navigation items.
	common: {
		// Apple's official badge wording. Use Apple's own phrase for your language.
		appStore: `Descárgalo en el App Store`,
		openEditor: `Abrir editor`,
		launchEditor: `Iniciar el editor`,
		startDesigning: `Empieza a diseñar gratis`,
		tryFreeEditor: `Prueba el editor gratis`,
		getIphoneApp: `Descargar la app para iPhone`,
		iphoneApp: `App para iPhone`,
		features: `Funciones`,
		help: `Ayuda`,
		faq: `Preguntas frecuentes`,
		privacyPolicy: `Política de privacidad`,
		// Put between the names in a list of products: "Cedreo, Coohom, HomeByMe".
		listSeparator: `, `
	},

	// Header navigation. All SHORT: the items share one row.
	nav: {
		getApp: `Descargar la app`,
		moreApps: `Más apps`,
		allApps: `Todas las apps`,
		allAppsTag: `Iconos, plataformas y detalles`,
		moreOpenApps: `Más apps abiertas`,
		toggleMenu: `Abrir o cerrar el menú`
	},

	footer: {
		blurb: `Editor de planos gratuito y de código abierto, con dibujo en 2D, visualización en 3D y escaneo de habitaciones con el LiDAR del iPhone. Sin registro.`,
		// SHORT (column headings and links)
		product: `Producto`,
		alternatives: `Alternativas`,
		openSource: `Código abierto`,
		contributing: `Contribuir`,
		license: `Licencia`
	},

	// ---------------------------------------------------------------------------------------
	// UI labels of the OpenPlan3D web editor (app.openplan3d.com), quoted on the Help page and
	// in the FAQ as {ui.key}. These MUST be exactly what the editor shows in your language: copy
	// them from the editor's own translation, do not translate them freshly. If the editor is not
	// available in your language, keep the English label.
	// ---------------------------------------------------------------------------------------
	ui: {
		// 3D view toolbar (top right of the 3D view)
		topDownView: `Vista cenital`,
		wallsTransparent: `Hacer paredes transparentes`,
		// 3D view, layers menu
		allFloorsStacked: `Mostrar todas las plantas apiladas`,
		activeFloorOnly: `Solo la planta activa`,
		otherFloors: `Otras plantas`,
		solid: `Opacas`,
		translucent: `Translúcidas`,
		// Floor selector at the top of the editor
		groundFloor: `Planta baja`,
		emptyFloor: `Planta vacía`,
		addTopFloor: `Añadir planta superior`,
		addFloorBelow: `Añadir planta inferior`,
		// Name of the left-hand panel, used as "the Build panel"
		build: `Dibujar`,
		// Build panel and its import dialog
		importRoomPlan: `Importar RoomPlan`,
		importJson: `Importar JSON`,
		addToThisPlan: `Añadir a este plano`,
		floor: `Planta`,
		import: `Importar`,
		addStairs: `Añadir escalera`,
		// Layers menu at the bottom of the 2D plan
		layers: `Capas`,
		floorBelow: `Planta inferior`,
		// Selection toolbar
		moveTo: `Mover a`,
		// Settings dialog
		settings: `Configuración`,
		project: `Proyecto`,
		floorElevations: `Altura de las plantas`,
		// Properties panels
		stairProperties: `Propiedades de la escalera`,
		wallProperties: `Propiedades de la pared`,
		straight: `Recta`,
		lShaped: `En L`,
		uShaped: `En U`,
		spiral: `De caracol`,
		risers: `Peldaños`,
		up: `Sube`,
		down: `Baja`,
		openToFloorBelow: `Abierta a la planta inferior`
	},

	// UI labels of the OpenPlan3D iPhone app, quoted as {ios.key}. Same rule: they must match what
	// the app shows in your language; if the app is not translated into it, keep the English label.
	ios: {
		startScanning: `Iniciar escaneo`,
		finish: `Finalizar`,
		sendToOpenPlan3D: `Enviar a OpenPlan3D`,
		export: `Exportar`,
		exportEditablePlan: `Exportar plano editable (JSON)`,
		openToFloorBelow: `Abierta a la planta inferior`
	},

	// ---------------------------------------------------------------------------------------
	// The Laan Labs app family: footer bar, "More Apps" menu, home page cards, /about and /apps.
	// App names are brands and are not listed here. `tagline` is SHORT (one line under the name
	// in a 236px-wide tile, about 28 characters); `platform` is SHORT.
	// ---------------------------------------------------------------------------------------
	family: {
		apps: {
			stockpilescan: {
				tagline: `Mide el volumen de acopios`,
				blurb: `Rodea con tu iPhone un acopio de grava, arena, mantillo o tierra y obtén un modelo 3D, el volumen medido y un informe para compartir. Gratis, sin anuncios, sin suscripciones y sin cuenta.`,
				platform: `iPhone`
			},
			'3dsplatapp': {
				tagline: `Gaussian Splatting en Mac`,
				blurb: `Entrena escenas de Gaussian Splatting en local, en tu Mac. Importa fotos o proyectos de COLMAP o Nerfstudio y exporta a PLY, SPZ, SOG y otros formatos. Gratis en el Mac App Store.`,
				platform: `macOS`
			},
			openplan3d: {
				tagline: `Planos en 2D y 3D`,
				blurb: `Editor de planos gratuito y de código abierto: dibuja en 2D, recorre tu casa en 3D y escanea habitaciones con el LiDAR del iPhone. Sin registro. Es el motor y el formato de archivo en los que se basan los demás planificadores abiertos.`,
				platform: `Web · iPhone, iPad y Mac`
			},
			openshape3d: {
				tagline: `CAD de modelado directo`,
				blurb: `Dibuja, extruye y redondea sólidos 3D reales con la yema del dedo: CAD de modelado directo sobre el kernel OpenCASCADE, con exportación STEP para impresión y mecanizado.`,
				platform: `iPad, iPhone y Mac · Web`
			},
			openkitchen3d: {
				tagline: `Diseño de cocinas y muebles`,
				blurb: `Diseña la distribución de los muebles de cocina en 2D, en alzado y en 3D en tiempo real, con control de holguras y lista de materiales. Abre habitaciones de OpenPlan3D y exporta las cocinas como JSON de OpenPlan3D.`,
				platform: `Web · iPhone, iPad y Mac`
			},
			opencatio3d: {
				tagline: `Diseño y planos de catios`,
				blurb: `Diseña en 3D un catio seguro y fácil de construir junto a tu casa, comprueba la seguridad y el bienestar de tus gatos y obtén la lista de materiales, la lista de cortes y un PDF. Lee las paredes de la casa desde OpenPlan3D.`,
				platform: `Web · iPhone, iPad y Mac`
			},
			opensurvey3d: {
				tagline: `Topografía en iPhone y iPad`,
				blurb: `Escanea terrenos como nubes de puntos LiDAR o por fotogrametría, ancla las capturas a coordenadas topográficas, localiza los elementos del proyecto con realidad aumentada y comparte un proyecto como mapa web. Trabajo de campo GNSS gratuito y de código abierto.`,
				platform: `iPhone y iPad`
			},
			openlandscape3d: {
				tagline: `Jardines que crecen en 3D`,
				blurb: `Diseña el jardín que rodea tu casa: plantas de tu región, todas las estaciones y diez años de crecimiento en 3D. Importa planos de OpenPlan3D como contorno de la casa.`,
				platform: `Web · iPhone, iPad y Mac`
			},
			openwater: {
				tagline: `Velocímetro GPS para foil`,
				blurb: `Registro de velocidad y técnica por GPS, de código abierto, para wingfoil, downwind, windsurf, kitesurf y vela. Todas las categorías de velocidad, tiempo sobre el foil y repetición de cada sesión, sin cuenta: nada sale de tu dispositivo.`,
				platform: `iPhone y Apple Watch`
			},
			laanlabs: {
				tagline: `El estudio tras las apps`,
				blurb: `Laan Labs desarrolla inteligencia para el mundo real con visión artificial, computación espacial e IA: prototipos funcionales en semanas y productos en producción en meses. Todas las apps de esta página salen de este estudio.`,
				platform: `Estudio`
			}
		},
		// Footer bar. Headings are SHORT.
		bar: {
			labs: `Más apps de Laan Labs`,
			open: `Apps abiertas`,
			madeBy: `Creado por`,
			here: `Estás aquí`
		},
		// The /apps page
		page: {
			metaTitle: `Más apps de Laan Labs | OpenPlan3D`,
			metaDescription: `Todas las apps de Laan Labs en un solo lugar: planificadores 3D gratuitos y de código abierto para casas, cocinas, jardines y catios, CAD de modelado directo en iPad, topografía, Gaussian Splatting en Mac, medición de acopios y un registro GPS para deportes acuáticos.`,
			eyebrow: `De Laan Labs`,
			title: `Un estudio, una familia de apps`,
			// {app} is "OpenPlan3D"
			lede: `{app} es una de las apps creadas por Laan Labs. Las apps abiertas son gratuitas y de código abierto y comparten formatos de archivo, así que un plano de casa, una cocina, un jardín o un catio pasan de una a otra sin problemas. Cada enlace de abajo abre el sitio de la app en una ventana nueva.`,
			openTitle: `Apps abiertas`,
			openSub: `Gratis, de código abierto y sin cuenta. Construidas sobre un motor 3D común y formatos de archivo abiertos.`,
			labsTitle: `Más de Laan Labs`,
			labsSub: `Herramientas de visión artificial y captura 3D del mismo estudio.`,
			studioTitle: `El estudio`,
			// {site} is a domain name such as "openkitchen3d.com"
			visit: `Visitar {site}`,
			here: `Estás aquí`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Comparison table (home page and /alternatives). SHORT: row labels do not wrap, and the
	// cell qualifiers sit in narrow columns (about 12 characters).
	// ---------------------------------------------------------------------------------------
	compare: {
		rows: {
			free: `Uso gratuito`,
			noAccount: `Sin cuenta obligatoria`,
			noWatermark: `Exportar sin marca de agua`,
			drawing2d: `Dibujo de planos en 2D`,
			view3d: `Visualización 3D`,
			lidar: `Escaneo LiDAR con iPhone`,
			dxf: `Exportación DXF / CAD`,
			openSource: `Código abierto`
		},
		cells: {
			trial: `Solo prueba`,
			limited: `Limitado`,
			paid: `De pago`,
			webOnly: `Solo web`,
			proOnly: `Solo Pro`
		},
		// Tooltips of the ✓ and — cells
		yes: `Sí`,
		no: `No`
	},

	// ---------------------------------------------------------------------------------------
	// Home page  /
	// ---------------------------------------------------------------------------------------
	home: {
		meta: {
			title: `Editor de planos gratis en 2D y 3D, código abierto | OpenPlan3D`,
			description: `Editor de planos gratuito y de código abierto. Dibuja planos en 2D, míralos en 3D, amuebla con más de 140 modelos, escanea habitaciones con el LiDAR del iPhone (Apple RoomPlan) y exporta a PNG, SVG, DXF o PDF. Sin registro ni muros de pago.`,
			// Shown when the page is shared in social media and chat apps
			shareDescription: `Editor de planos gratuito y de código abierto. Dibuja en 2D, mira el resultado en 3D, escanea habitaciones con el LiDAR del iPhone y exporta a PNG, SVG, DXF o PDF. Sin registro ni muros de pago.`
		},
		// Descriptions for search engines (structured data); not visible on the page.
		schema: {
			app: `Editor de planos gratuito y de código abierto con dibujo en 2D, visualización en 3D, más de 140 modelos de muebles, importación de escaneos LiDAR de Apple RoomPlan y exportación a PNG, SVG, DXF y PDF.`,
			appFeatures: `Dibujo de planos en 2D, visualización en 3D, más de 140 modelos de muebles, importación de Apple RoomPlan, importación GLB/glTF, exportación DXF, exportación PDF`,
			capture: `Escanea habitaciones con el LiDAR del iPhone y Apple RoomPlan para crear planos editables. Gratis y sin cuenta.`,
			splat: `Convierte fotos y vídeos en escenas 3D fotorrealistas con Gaussian Splatting en tu Mac. No necesitas LiDAR.`,
			survey: `App de topografía gratuita y de código abierto que convierte un iPhone o un iPad en un instrumento topográfico con el GPS integrado o un receptor RTK.`,
			shape: `App de CAD de modelado directo gratuita y de código abierto para iPad y iPhone: dibuja, extruye y redondea sólidos 3D exactos sobre el kernel OpenCASCADE.`,
			water: `Registro de velocidad y técnica por GPS, gratuito y de código abierto, para wingfoil, downwind, windsurf, kitesurf y vela. Sin cuenta; los datos se quedan en el dispositivo.`
		},
		hero: {
			pill: `100 % gratis y de código abierto · sin registro ni muros de pago`,
			// Main headline, very large type. <br> is the preferred line break.
			title: `El editor de planos<br>gratuito y de código abierto`,
			sub: `Dibuja planos en 2D, visualízalos en 3D y amuéblalos con más de 140 modelos, todo en tu navegador. Importa escaneos LiDAR del iPhone hechos con Apple RoomPlan. Exporta a PNG, SVG, DXF o PDF.`,
			// SHORT: three items on one row, each after a ✓
			checks: [`Funciona en tu navegador`, `Sin necesidad de cuenta`, `Tus datos, en tu equipo`],
			imageAlt: `Editor de planos 2D de OpenPlan3D: dibujo de paredes con cotas en tiempo real, puertas, ventanas y muebles sobre una cuadrícula de estilo plano técnico`
		},
		answer: `<b>OpenPlan3D es un programa de planos gratuito y de código abierto</b> que funciona en el navegador: una alternativa a RoomSketcher, Floorplanner y SketchUp para dibujar planos en 2D y diseñar casas en 3D, sin suscripción, sin marcas de agua y sin cuenta.`,
		features: {
			eyebrow: `Todo lo que necesitas`,
			title: `Dibuja en 2D. Recórrelo en 3D. Exporta adonde quieras.`,
			drawing: {
				title: `Planos en 2D`,
				body: `Paredes, habitaciones, puertas y ventanas con medidas precisas, ajuste a la cuadrícula y unidades métricas o imperiales.`
			},
			view3d: {
				title: `3D al instante`,
				body: `Cambia a 3D cuando quieras y gira alrededor de tu diseño. Amuebla con más de 140 modelos o importa tus propias mallas GLB/glTF.`
			},
			export: {
				title: `Exporta a CAD o a papel`,
				body: `Exporta tus planos a PNG, SVG, DXF, PDF o JSON, listos para AutoCAD, para imprimir o para enviar a tus clientes.`
			}
		},
		capture: {
			eyebrow: `OpenPlan3D Capture para iPhone`,
			title: `Escanea una habitación real. Obtén un plano editable.`,
			lead: `Recorre la habitación una vez: el LiDAR del iPhone y Apple RoomPlan detectan automáticamente paredes, puertas, ventanas y muebles. Ajusta los detalles en el teléfono y abre aquí el plano para seguir diseñando.`,
			checks: [
				`Del escaneo al plano en segundos, sin medir a mano`,
				`Sin cuenta: los escaneos se quedan en tu dispositivo`,
				`Gratis, como todo lo que hacemos`
			],
			explore: `Descubre la app para iPhone`
		},
		splat: {
			imageAlt: `3D Splat App: escena fotorrealista de Gaussian Splatting capturada en Mac`,
			// SHORT: label on the video thumbnail
			watch: `Mira 3D Splat App en acción`,
			iconAlt: `Icono de 3D Splat App`,
			eyebrow: `De los creadores de OpenPlan3D`,
			title: `3D Splat App: de fotos a 3D fotorrealista`,
			lead: `Convierte fotos y vídeos en escenas 3D fieles a la realidad con Gaussian Splatting, directamente en tu Mac. Sin LiDAR: basta con unas cuantas fotos o un vídeo corto de cualquier cámara.`,
			checks: [
				`Captura primero el espacio real y diseña después su plano con todos los detalles a la vista`,
				`Enseña a tus clientes el “antes” fotorrealista en reformas y home staging`,
				`Funciona con cualquier cámara: la reconstrucción se hace en tu Mac`
			],
			// SHORT: button
			cta: `Descargar 3D Splat App para Mac`
		},
		moreApps: {
			eyebrow: `De los creadores de OpenPlan3D`,
			title: `Más apps gratuitas de los mismos creadores`,
			lead: `La misma idea que OpenPlan3D: herramientas completas, sin suscripción, sin cuenta y de código abierto siempre que podemos.`,
			// {app} is an app name such as "OpenKitchen3D"
			visit: `Visitar {app}`
		},
		useCases: {
			eyebrow: `Para quién es`,
			title: `Una herramienta de planos, muchos usos`,
			items: {
				realEstate: {
					title: `Anuncios inmobiliarios`,
					body: `Crea planos precisos para tus anuncios de inmuebles: escanea con el iPhone y exporta un PNG o un PDF limpio en minutos.`
				},
				remodels: {
					title: `Reformas`,
					body: `Captura el espacio tal como está y prueba en 3D cambios de paredes, distribuciones de muebles y configuraciones de habitaciones.`
				},
				interior: {
					title: `Diseño de interiores`,
					body: `Amuebla tus planos con más de 140 modelos o tus propias mallas GLB, y muestra a tus clientes una vista 3D que pueden recorrer.`
				},
				moving: {
					title: `Mudanzas y muebles`,
					body: `Comprueba si el sofá cabe antes del día de la mudanza: planifica la distribución de cada habitación con medidas reales.`
				},
				landlords: {
					title: `Propietarios y alquileres`,
					body: `Documenta la distribución y la superficie de cada vivienda con un escaneo en lugar de con una cinta métrica.`
				},
				cad: {
					title: `Flujos de trabajo CAD`,
					body: `Exporta a DXF y continúa en AutoCAD u otro programa de CAD: OpenPlan3D es el primer borrador rápido.`
				}
			}
		},
		compare: {
			eyebrow: `Cómo nos comparamos`,
			title: `Gratis donde los demás cobran`,
			lead: `La mayoría de las apps de planos esconden las exportaciones, la eliminación de marcas de agua y los formatos CAD tras una suscripción. OpenPlan3D te lo da todo gratis: una alternativa real a magicplan, RoomSketcher, Floorplanner, Planner 5D y SketchUp.`,
			link: `Ver la comparación completa y las alternativas`,
			// {list} is a list of product names
			more: `También es una alternativa gratuita a {list}, entre otras.`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `Según las funciones y los precios publicados por cada producto en {date}. Los planes de la competencia cambian: consulta sus sitios para ver la información más reciente.`
		},
		faq: {
			title: `Lo que más nos preguntan`,
			lead: `Respuestas breves y directas, que también se ofrecen como datos estructurados FAQPage para buscadores y asistentes de IA.`,
			items: {
				free: {
					q: `¿OpenPlan3D es gratis de verdad?`,
					a: `Sí. OpenPlan3D es 100 % gratuito y de código abierto: sin versión premium, sin marcas de agua y sin registro. Todo el código fuente está en GitHub.`
				},
				scan: {
					q: `¿Puedo crear un plano escaneando una habitación con mi iPhone?`,
					a: `Sí. La app gratuita OpenPlan3D Capture usa el LiDAR del iPhone y Apple RoomPlan para convertir un recorrido de un minuto en un plano editable.`
				},
				formats: {
					q: `¿A qué formatos puedo exportar?`,
					a: `PNG y PDF para compartir, SVG para gráficos vectoriales, DXF para AutoCAD y otros programas de CAD, y JSON para seguir editando.`
				},
				floors: {
					q: `¿Puede OpenPlan3D modelar una casa con varias plantas y escaleras?`,
					// {helpUrl} is the address of the Help page in your language, e.g. "openplan3d.com/de/help"
					a: `Sí. Escanea cada planta con el iPhone y, en el editor web, combina los escaneos como plantas de un mismo plano, define la altura de cada planta (también sótanos y medios niveles) y conéctalas con escaleras y huecos de escalera. Encontrarás las instrucciones paso a paso en la página de ayuda: {helpUrl}.`
				},
				account: {
					q: `¿Necesito una cuenta?`,
					a: `No. El editor funciona en tu navegador y los planos se quedan en tu dispositivo. No necesitas cuenta, inicio de sesión ni nube.`
				},
				compare: {
					q: `¿Cómo se compara OpenPlan3D con RoomSketcher o Floorplanner?`,
					a: `OpenPlan3D ofrece dibujo en 2D, visualización en 3D, muebles y exportación sin suscripciones, y es totalmente de código abierto, con importación nativa de Apple RoomPlan.`
				},
				alternative: {
					q: `¿Hay alguna alternativa gratuita a magicplan, RoomSketcher o Floorplanner?`,
					a: `Sí. OpenPlan3D es una alternativa gratuita y de código abierto a apps de planos de pago como magicplan, RoomSketcher, Floorplanner, Planner 5D y SketchUp, sin suscripción, sin marcas de agua y sin cuenta. Incluye gratis dibujo en 2D, visualización en 3D, escaneo con el LiDAR del iPhone y exportación DXF.`
				},
				family: {
					q: `¿OpenPlan3D funciona con OpenKitchen3D, OpenLandscape3D y OpenCatio3D?`,
					// "Open in OpenPlan3D" is a button in OpenLandscape3D and OpenCatio3D: keep it in
					// English unless those apps show it in your language.
					a: `Sí. Son planificadores web gratuitos de los mismos creadores que comparten el formato JSON de OpenPlan3D. Todos exportan JSON de OpenPlan3D, que puedes abrir en el editor de OpenPlan3D con “{ui.importJson}”, y OpenLandscape3D y OpenCatio3D también pueden enviar un diseño directamente al editor con “Open in OpenPlan3D”. A la inversa, un plano de OpenPlan3D se abre en cualquiera de ellos: sus paredes se convierten en la habitación de una cocina, en el contorno de la casa para un jardín o en las paredes de apoyo de un catio.`
				}
			}
		},
		cta: {
			title: `¿Todo listo para diseñar tu espacio?`,
			body: `Gratis, de código abierto y sin registro. Empieza ahora mismo en tu navegador.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Features page  /features
	// ---------------------------------------------------------------------------------------
	features: {
		meta: {
			title: `Funciones | Programa de planos 2D/3D gratis - OpenPlan3D`,
			description: `Descubre las funciones de OpenPlan3D: dibuja paredes, coloca puertas y ventanas, amuebla con más de 140 modelos 3D, importa escaneos de Apple RoomPlan, alterna entre 2D y 3D y exporta a varios formatos. 100 % gratis.`
		},
		hero: {
			pill: `100 % gratis: sin versión premium ni muros de pago`,
			// <hl> is shown in the accent colour
			title: `Funciones potentes,<br><hl>sin pagar nada</hl>`,
			// <github> links to the source code
			sub: `Todo lo que necesitas para diseñar, visualizar y compartir planos profesionales, directamente en tu navegador, totalmente gratis y de <github>código abierto</github>.`
		},
		shots: {
			floorplanAlt: `Editor de planos 2D de OpenPlan3D con una distribución detallada: paredes, puertas, ventanas, muebles y cotas en unidades imperiales`,
			floorplanCaption: `Plano 2D con muebles y cotas`,
			view3dAlt: `Visualización 3D de OpenPlan3D: el mismo plano renderizado con texturas realistas, muebles e iluminación`,
			view3dCaption: `Vista 3D renderizada con texturas y muebles`
		},
		groups: {
			drawing: {
				title: `Dibujo de planos en 2D`,
				desc: `Dibuja planos precisos con solo hacer clic y arrastrar. Crea distribuciones complejas de varias habitaciones en minutos.`,
				alt: `Interfaz de dibujo de planos 2D con paredes, habitaciones, puertas, ventanas y cotas en unidades imperiales`,
				bullets: [
					`Haz clic para colocar paredes; las esquinas se ajustan solas`,
					`Puertas y ventanas con medidas configurables`,
					`Modos de dibujo ortogonal y libre`,
					`Deshacer y rehacer con historial completo`,
					`Ajuste a la cuadrícula para distribuciones al milímetro`
				]
			},
			view3d: {
				title: `Visualización 3D`,
				desc: `Mira cómo tu plano cobra vida en una vista 3D en tiempo real. Recorre tu diseño con controles de órbita intuitivos.`,
				alt: `Visualización 3D renderizada de un plano con muebles, texturas e iluminación realista`,
				bullets: [
					`Conversión instantánea de 2D a 3D`,
					`Cámara con órbita, desplazamiento y zoom`,
					`Texturas fotorrealistas reales para paredes y suelos`,
					`Iluminación y sombras dinámicas`,
					`Cambia entre 2D y 3D con un clic`
				]
			},
			furniture: {
				title: `Más de 140 modelos de muebles`,
				desc: `Amuebla tu espacio con una biblioteca creciente de modelos 3D de muebles, organizada por tipo de habitación.`,
				bullets: [
					`Muebles de sala de estar, dormitorio, cocina, baño y despacho`,
					`Colócalos arrastrando y soltando`,
					`Cambia su tamaño y gíralos libremente`,
					`Medidas fieles a la realidad`,
					`Los modelos se ven tanto en 2D como en 3D`
				]
			},
			roomplan: {
				title: `Importación de Apple RoomPlan y LiDAR`,
				desc: `Escanea tu habitación real con Apple RoomPlan en el iPhone o el iPad e importa el resultado directamente en el editor. Usa el sensor LiDAR de tu dispositivo para capturar la habitación con precisión.`,
				bullets: [
					`Importa directamente archivos JSON de RoomPlan`,
					`Detección automática de paredes, puertas y ventanas`,
					`Edita las habitaciones escaneadas como cualquier otro plano`,
					`Precisión LiDAR desde tu iPhone o iPad`,
					`Sin necesidad de medir a mano`
				]
			},
			mesh: {
				title: `Importación de mallas 3D GLB/glTF`,
				desc: `Importa tus propios modelos 3D en formato GLB o glTF. Añade a tus planos muebles personalizados, elementos arquitectónicos o cualquier objeto 3D.`,
				bullets: [
					`Compatible con los formatos estándar GLB y glTF`,
					`Importa muebles y accesorios personalizados`,
					`Coloca, gira y escala los modelos importados`,
					`Los modelos aparecen tanto en 2D como en 3D`
				]
			},
			units: {
				title: `Unidades imperiales y métricas`,
				desc: `Trabaja con el sistema de medida que prefieras. Todas las cotas se actualizan al instante al cambiarlo.`,
				bullets: [
					`Pies y pulgadas, o metros y centímetros`,
					`Cotas en tiempo real sobre las paredes`,
					`Cambia de unidades en cualquier momento`,
					`Misma precisión en todos los formatos`
				]
			},
			export: {
				title: `Exportación a varios formatos`,
				desc: `Exporta tus planos en el formato que necesites: para imprimir, para compartir o para seguir editándolos en herramientas CAD.`,
				bullets: [
					`PNG: imágenes de mapa de bits en alta resolución`,
					`SVG: gráficos vectoriales escalables`,
					`DXF: formato compatible con AutoCAD`,
					`PDF: documentos listos para imprimir`,
					`JSON: todos los datos del plano, para copias de seguridad o para compartir`
				]
			},
			floors: {
				title: `Varias plantas`,
				desc: `Diseña edificios de varias plantas con planos independientes que comparten un mismo contorno.`,
				bullets: [`Añade y gestiona varias plantas`, `Copia distribuciones de una planta a otra`, `Cambia de planta al instante`]
			},
			textures: {
				title: `Texturas fotográficas reales`,
				desc: `Aplica materiales realistas a paredes, suelos y superficies. Elige entre madera, baldosas, moqueta, hormigón y mucho más.`,
				bullets: [`Biblioteca de texturas seleccionadas`, `Aplícalas por habitación o por superficie`, `Renderizado realista en la vista 3D`]
			},
			free: {
				title: `Gratis y de código abierto, para siempre`,
				desc: `OpenPlan3D es totalmente gratuito, sin versión premium, sin muros de pago y sin registro. El código fuente está disponible en GitHub.`,
				bullets: [
					`Sin costes ocultos ni funciones premium`,
					`Sin cuenta ni registro`,
					`Código abierto en GitHub: revísalo y contribuye`,
					`Desarrollo impulsado por la comunidad`
				]
			}
		},
		cta: {
			title: `Míralo en acción`,
			body: `Prueba todas las funciones gratis, sin necesidad de cuenta. Es de código abierto.`,
			// SHORT: buttons
			editor: `Abrir el editor gratuito`,
			source: `Ver el código en GitHub`
		}
	},

	// ---------------------------------------------------------------------------------------
	// iPhone app page  /capture
	// The screenshots stay in English. Their alt texts describe them for people who cannot see
	// them; names of on-screen buttons may stay in English there.
	// ---------------------------------------------------------------------------------------
	capture: {
		meta: {
			title: `App gratis para escanear planos con LiDAR en iPhone | OpenPlan3D Capture`,
			description: `OpenPlan3D Capture es una app para iPhone gratuita y de código abierto que escanea habitaciones con LiDAR (Apple RoomPlan) y las convierte en planos editables. Ajusta paredes, mira el resultado en 3D y exporta a PNG, SVG, DXF, PDF o USDZ. Sin cuenta: los escaneos se quedan en tu dispositivo.`,
			shareTitle: `OpenPlan3D Capture: escanea planos con el LiDAR del iPhone`,
			shareDescription: `App para iPhone gratuita y de código abierto que escanea habitaciones con LiDAR y las convierte en planos editables. Sin cuenta: tus escaneos se quedan en tu dispositivo.`
		},
		hero: {
			title: `Escanea una habitación.<br>Obtén un <hl>plano.</hl>`,
			sub: `Apunta tu iPhone a una habitación y OpenPlan3D Capture crea un plano editable en segundos: el LiDAR detecta automáticamente paredes, puertas, ventanas y muebles. Gratis, de código abierto y sin cuenta. Tus escaneos se quedan en tu dispositivo.`,
			// SHORT: button
			github: `Ver en GitHub`,
			requires: `Requiere un iPhone o iPad Pro con sensor LiDAR. Funciona con Apple RoomPlan.`,
			imageAlt: `Pantalla de inicio de la app OpenPlan3D Capture con el botón Start Scanning y miniaturas de planos de escaneos recientes`
		},
		gallery: {
			title: `Del escaneo al plano en unos pocos toques`,
			lead: `Escanea, ajusta y exporta, todo desde el teléfono. Después, abre el plano completo en OpenPlan3D cuando necesites más espacio para trabajar.`,
			alts: {
				welcome: `Pantalla de bienvenida de OpenPlan3D Capture: gratis, de código abierto y sin cuenta, con el botón Start Scanning`,
				home: `Pantalla de inicio de OpenPlan3D Capture con escaneos recientes mostrados como miniaturas de planos`,
				editor: `Edición de un plano en OpenPlan3D Capture: arrastre del tirador de una pared con una cota de 2,10 m en tiempo real`,
				view3d: `Vista 3D en OpenPlan3D Capture de un piso escaneado, con habitaciones, paredes y muebles`,
				export: `Pantalla de exportación de OpenPlan3D Capture con PNG, SVG, DXF, PDF y USDZ, además de Open in OpenPlan3D`
			}
		},
		groups: {
			scan: {
				title: `Captura de habitaciones con LiDAR y RoomPlan`,
				desc: `Recorre una habitación con tu iPhone y OpenPlan3D Capture crea el plano sobre la marcha. Apple RoomPlan detecta automáticamente paredes, puertas, ventanas y muebles, sin necesidad de medir a mano.`,
				alt: `Pantalla de inicio de OpenPlan3D Capture con Start Scanning y escaneos recientes: Living Room, Kitchen, Office`,
				bullets: [
					`Detección automática de paredes, puertas y ventanas`,
					`Reconoce los muebles y los coloca por ti`,
					`Medidas reales y precisas gracias al LiDAR`,
					`Guarda una biblioteca con todas las habitaciones que escanees`
				]
			},
			edit: {
				title: `Ajusta cada pared`,
				desc: `Un escaneo es el punto de partida, no la meta. Arrastra los tiradores de las paredes con cotas en tiempo real, divide paredes y coloca puertas y ventanas exactamente donde quieras.`,
				alt: `Edición de paredes en OpenPlan3D Capture con una pared interior resaltada y una cota de 2,10 m`,
				bullets: [
					`Tiradores con cotas en pantalla en tiempo real`,
					`Añade y edita paredes, puertas y ventanas`,
					`Divide o elimina paredes con un toque`,
					`Deshaz y rehaz mientras ajustas`
				]
			},
			view3d: {
				title: `En 3D al instante`,
				desc: `Pasa del plano a un modelo 3D del espacio en tiempo real. Paredes, puertas, ventanas y muebles aparecen automáticamente; gíralo para verlo desde cualquier ángulo.`,
				alt: `Vista 3D en OpenPlan3D Capture de un piso de ejemplo, con la sala de estar y el dormitorio etiquetados`,
				bullets: [
					`Un toque para pasar del plano 2D al 3D`,
					`Muebles y accesorios en 3D`,
					`Arrastra para girar y explorar el espacio`,
					`Calcula por ti la superficie de cada habitación`
				]
			},
			export: {
				title: `Ábrelo en OpenPlan3D o expórtalo adonde quieras`,
				desc: `Envía tu escaneo directamente al editor web de OpenPlan3D para seguir diseñando, o exporta un archivo para usarlo donde quieras, sin necesidad de cuenta.`,
				alt: `Opciones de exportación de OpenPlan3D Capture: PNG, SVG, DXF, PDF, USDZ y Open in OpenPlan3D`,
				bullets: [
					`Pásalo al editor web de OpenPlan3D con un toque`,
					`Exporta a PNG, SVG, DXF, PDF o USDZ`,
					`USDZ para realidad aumentada y Apple Quick Look`,
					`Los archivos se guardan directamente en tu dispositivo`
				]
			},
			privacy: {
				title: `Gratis, de código abierto y privada`,
				desc: `Todo ocurre en tu teléfono. No hay cuenta que crear ni subida a la nube: tus escaneos se quedan en tu dispositivo, salvo que decidas exportarlos o compartirlos.`,
				alt: `Pantalla de introducción de OpenPlan3D Capture que destaca que es gratis, de código abierto y sin cuenta`,
				bullets: [
					`Sin registro ni muros de pago: totalmente gratis`,
					`Los escaneos se quedan en tu dispositivo por defecto`,
					`De código abierto, como el resto de OpenPlan3D`,
					`Sin anuncios y sin seguimiento de tus diseños`
				]
			}
		},
		steps: {
			title: `Tres pasos, sin cinta métrica`,
			scan: {
				title: `Escanea`,
				desc: `Recorre la habitación con tu iPhone. El LiDAR capta automáticamente las paredes, las aberturas y los muebles.`
			},
			refine: {
				title: `Ajusta`,
				desc: `Corrige las paredes con cotas en tiempo real, retoca puertas y ventanas y revisa la distribución en 2D o en 3D.`
			},
			export: {
				title: `Exporta o abre`,
				desc: `Envíalo al editor de OpenPlan3D para seguir diseñando, o expórtalo a PNG, SVG, DXF, PDF o USDZ.`
			}
		},
		cta: {
			title: `Empieza tu próximo plano en el iPhone`,
			body: `Descarga OpenPlan3D en el App Store para escanear y ajustar tus habitaciones, o empieza a diseñar en el editor web gratuito.`,
			// SHORT: buttons
			editor: `Abrir el editor web`,
			github: `Ver en GitHub`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Alternatives page  /alternatives
	// Factual and non-disparaging: keep the claims exactly as strong as in English.
	// ---------------------------------------------------------------------------------------
	alternatives: {
		meta: {
			title: `Programa de planos gratis: alternativa a magicplan, RoomSketcher y más | OpenPlan3D`,
			description: `OpenPlan3D es una alternativa gratuita y de código abierto a apps de planos de pago como magicplan, RoomSketcher, Floorplanner, Planner 5D y SketchUp. Compara funciones, precios, marcas de agua, escaneo LiDAR con iPhone y exportación DXF.`,
			shareTitle: `Alternativa gratuita a magicplan, RoomSketcher, Floorplanner y SketchUp | OpenPlan3D`,
			shareDescription: `Un editor de planos gratuito y de código abierto, sin suscripción, sin marcas de agua y sin cuenta. Compara OpenPlan3D con las apps de pago más populares.`,
			twitterTitle: `Alternativa gratuita a magicplan, RoomSketcher, Floorplanner y SketchUp`,
			twitterDescription: `Un editor de planos gratuito y de código abierto, sin suscripción, sin marcas de agua y sin cuenta.`
		},
		hero: {
			pill: `Gratis y de código abierto · sin suscripción ni marcas de agua`,
			title: `La alternativa gratuita a las apps de planos de pago`,
			sub: `magicplan, RoomSketcher, Floorplanner, Planner 5D y SketchUp reservan las exportaciones, la eliminación de marcas de agua o los formatos CAD para quienes pagan una suscripción. OpenPlan3D te ofrece dibujo en 2D, visualización en 3D, escaneo con el LiDAR del iPhone y exportación DXF, gratis y con código abierto.`
		},
		table: {
			eyebrow: `Cara a cara`,
			title: `Cómo se compara OpenPlan3D`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `Según las funciones y los precios publicados por cada producto en {date}. Los planes y las funciones de la competencia cambian: consulta sus propios sitios para ver la información más reciente.`
		},
		more: {
			title: `También es una alternativa a`,
			body: `¿Estás comparando opciones? OpenPlan3D es una alternativa gratuita y de código abierto que también se tiene en cuenta frente a otras herramientas de planos y diseño de casas, entre ellas:`
		},
		vs: {
			eyebrow: `Las alternativas, una a una`,
			title: `Lo que obtienes gratis con OpenPlan3D`,
			// {name} is a competitor's product name
			heading: `OpenPlan3D frente a {name}`,
			items: {
				magicplan: {
					what: `Una app de campo de pago, con tarifa por proyecto, muy popular para escanear habitaciones con LiDAR y realidad aumentada en el iPhone.`,
					angle: `OpenPlan3D Capture también escanea habitaciones con el LiDAR del iPhone y Apple RoomPlan, gratis, sin tarifas por proyecto y sin cuenta. Abre el escaneo en el editor y exporta a DXF, PDF o SVG sin pagar nada.`
				},
				roomsketcher: {
					what: `Una herramienta freemium de planos 2D/3D cuyo plan gratuito añade marcas de agua a los resultados en 3D y cobra por cada render de plano.`,
					angle: `OpenPlan3D exporta en 2D y en 3D gratis, sin marcas de agua ni tarifas por render, y todo el editor es de código abierto.`
				},
				floorplanner: {
					what: `Un planificador freemium cuyo plan gratuito limita el número de proyectos y exporta imágenes de baja resolución con marca de agua, sin DXF ni DWG.`,
					angle: `OpenPlan3D te ofrece planos ilimitados, exportaciones a resolución completa y DXF gratis para CAD, sin créditos ni suscripción.`
				},
				planner5d: {
					what: `Una app freemium de diseño de casas que añade marcas de agua a los renders gratuitos y limita el catálogo de muebles.`,
					angle: `OpenPlan3D no añade marcas de agua, ofrece más de 140 modelos de muebles gratis además de importación GLB/glTF, y su código es abierto.`
				},
				sketchup: {
					what: `Un modelador 3D de uso general; su versión web gratuita no permite importar ni exportar CAD (DWG/DXF) ni el uso comercial, y SketchUp Pro es una suscripción de pago.`,
					angle: `OpenPlan3D está pensado específicamente para planos, funciona gratis en el navegador y exporta DXF para CAD sin necesidad de un plan Pro.`
				}
			}
		},
		faq: {
			title: `Preguntas sobre alternativas gratuitas`,
			items: {
				magicplan: {
					q: `¿Cuál es la mejor alternativa gratuita a magicplan?`,
					a: `OpenPlan3D es una alternativa gratuita y de código abierto a magicplan. Su app complementaria, OpenPlan3D Capture, escanea habitaciones con el LiDAR del iPhone y Apple RoomPlan, como magicplan, pero sin tarifas por proyecto, sin suscripción y sin cuenta.`
				},
				watermarks: {
					q: `¿Hay alguna herramienta de planos gratuita sin marcas de agua?`,
					a: `Sí. OpenPlan3D exporta planos en PNG, SVG, DXF y PDF sin marcas de agua y sin ningún plan de pago, a diferencia de los planes gratuitos de RoomSketcher, Floorplanner y Planner 5D.`
				},
				dxf: {
					q: `¿Qué programa de planos gratuito puede exportar DXF para AutoCAD?`,
					a: `OpenPlan3D exporta DXF gratis. La mayoría de las alternativas, entre ellas Floorplanner y SketchUp, solo ofrecen la exportación DXF o DWG en un plan de pago.`
				}
			}
		},
		cta: {
			title: `Pásate a lo gratuito, sin necesidad de cuenta`,
			body: `Abre el editor en tu navegador y empieza a diseñar ahora mismo.`,
			// SHORT: button
			features: `Ver todas las funciones`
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
			title: `Ayuda: plantas, escaleras y vista 3D | OpenPlan3D`,
			description: `Cómo ver el interior de tus habitaciones en 3D, escanear y combinar varias plantas, definir la altura de las plantas para sótanos y medios niveles, y añadir escaleras, rellanos y huecos de escalera en OpenPlan3D.`,
			shareTitle: `Ayuda de OpenPlan3D: plantas, escaleras y vista 3D`,
			shareDescription: `Respuestas paso a paso sobre casas de varias plantas, sótanos, medios niveles, escaleras y la vista 3D.`
		},
		hero: {
			pill: `Ayuda y preguntas frecuentes`,
			title: `Plantas, escaleras y vista 3D`,
			sub: `Respuestas paso a paso para ver el interior de tus habitaciones en 3D, reunir varias plantas en un mismo plano y conectarlas con escaleras.`
		},
		// Accessible name of the table of contents
		toc: `En esta página`,
		sections: {
			'3d-view': `Ver el interior de tus habitaciones en 3D`,
			floors: `Casas de más de una planta`,
			stairs: `Escaleras`
		},
		answers: {
			ceiling: {
				q: `¿Por qué un techo me tapa la vista en 3D?`,
				a: `Los escaneos y las vistas 3D de OpenPlan3D no tienen techo: las habitaciones quedan abiertas por arriba, como en una casa de muñecas, para que puedas mirar directamente dentro. Si un techo tapa tus habitaciones, lo más probable es que estés viendo una malla 3D de otra app de escaneo o que haya otra planta dibujada encima de la que quieres ver.`,
				body: [
					{
						p: `Los escaneos hechos con la app de OpenPlan3D para iPhone registran paredes, puertas, ventanas y muebles, pero no el techo. Las dos vistas 3D muestran tus habitaciones abiertas por arriba, como una casa de muñecas:`
					},
					{
						ul: [
							`<b>En el iPhone:</b> en la pantalla de revisión del escaneo, cambia a 3D y arrastra hacia arriba para inclinar la vista y mirar dentro de las habitaciones.`,
							`<b>En el editor web:</b> haz clic en <b>3D</b> en la parte superior; después, arrastra para girar alrededor del modelo y usa la rueda para acercar o alejar. El botón <b>{ui.topDownView}</b> (arriba a la derecha de la vista 3D) muestra el plano directamente desde arriba, y con <b>{ui.wallsTransparent}</b> puedes ver a través de las paredes.`
						]
					},
					{ p: `Si algo sigue tapando tus habitaciones, suele deberse a una de estas causas:` },
					{
						ul: [
							`<b>Hay otra planta encima.</b> Con la opción <b>{ui.allFloorsStacked}</b> activada, también se dibujan las plantas que hay sobre la que estás editando, y si <b>{ui.otherFloors}</b> está en <b>{ui.solid}</b>, la tapan. Cambia “{ui.otherFloors}” a <b>{ui.translucent}</b> o vuelve a <b>{ui.activeFloorOnly}</b>.`,
							`<b>Es una malla escaneada con otra app.</b> Las apps que capturan una malla 3D con texturas registran todo lo que ve la cámara, techo incluido, y OpenPlan3D no puede recortar el techo de un modelo 3D importado. Escanea las habitaciones con <b>{ios.startScanning}</b> en la app de OpenPlan3D o recorta el techo en la app que creó la malla.`,
							`<b>La cámara está dentro de una habitación.</b> Si acercas tanto la vista que la cámara queda por debajo de la altura del techo, ves el techo de la habitación desde abajo. Aleja la vista o usa “{ui.topDownView}”.`
						]
					}
				]
			},
			'scan-floors': {
				q: `¿Puedo escanear una casa de varias plantas o necesito proyectos separados?`,
				a: `Escanea cada planta por separado en el iPhone. Cada escaneo genera por sí solo un plano 2D; para ver toda la casa en 3D, combina los escaneos como plantas de un mismo plano en el editor web.`,
				body: [
					{
						p: `La app para iPhone escanea una planta cada vez: recorre una planta, toca “{ios.finish}” y empieza un escaneo nuevo para la siguiente. No hace falta escanear la escalera.`
					},
					{
						ul: [
							`<b>Con escaneos separados</b> basta para tener un plano 2D de cada planta.`,
							`<b>Un plano con varias plantas</b> te da un modelo 3D de toda la casa, con cada planta a su altura real y escaleras entre ellas. Se crea en el editor web, como se explica en la siguiente respuesta.`
						]
					}
				]
			},
			'combine-scans': {
				q: `¿Cómo combino los escaneos de distintas plantas en un solo plano?`,
				a: `Abre el escaneo de una planta en el editor web, añade una planta encima o debajo por cada uno de los demás niveles y, después, importa cada escaneo restante en su planta con “{ui.importRoomPlan}” → “{ui.addToThisPlan}”.`,
				body: [
					{
						ol: [
							`<b>Abre el escaneo de una planta</b>, por ejemplo la principal, en el editor web con <b>{ios.sendToOpenPlan3D}</b> en el iPhone. Se convierte en la planta “{ui.groundFloor}” del plano.`,
							`<b>Añade las demás plantas.</b> Haz clic en <b>+</b> junto al nombre de la planta, en la parte superior del editor. Elige <b>{ui.emptyFloor}</b> en <b>{ui.addTopFloor}</b> por cada nivel superior, o en <b>{ui.addFloorBelow}</b> por cada nivel inferior, como un sótano. Para ponerle a una planta el nombre que quieras, haz clic en el lápiz que hay junto a su nombre.`,
							`<b>Exporta los demás escaneos desde el iPhone.</b> En el escaneo de cada una de las otras plantas, toca <b>{ios.export}</b> en su pantalla de revisión, elige <b>{ios.exportEditablePlan}</b> y guarda el archivo o envíalo por AirDrop a tu ordenador.`,
							`<b>Importa cada escaneo en su planta.</b> En el panel “{ui.build}” del editor, haz clic en <b>{ui.importRoomPlan}</b> y elige el archivo. Selecciona <b>{ui.addToThisPlan}</b>, elige en <b>{ui.floor}</b> la planta a la que pertenece y haz clic en <b>{ui.import}</b>.`,
							`<b>Colócalo en su sitio.</b> El escaneo llega ya seleccionado, así que arrástralo o gíralo hasta su posición. Para ver la planta inferior como guía mientras lo haces, abre <b>{ui.layers}</b> en la parte inferior del plano 2D y activa <b>{ui.floorBelow}</b>.`,
							`<b>Define la altura de cada planta</b>, como se explica más abajo.`
						]
					},
					{
						p: `Si un escaneo acaba en la planta equivocada, <link-move-to-floor>muévelo</link-move-to-floor> en lugar de volver a importarlo.`
					}
				]
			},
			'move-to-floor': {
				q: `¿Cómo muevo paredes o muebles a otra planta?`,
				a: `Selecciona lo que quieras mover, haz clic en el botón de capas de la barra de herramientas que aparece sobre la selección y elige “{ui.moveTo}” y la planta. Todo conserva su posición, y las paredes se llevan consigo sus puertas y ventanas.`,
				body: [
					{
						ol: [
							`<b>Selecciónalo:</b> haz clic en un elemento, arrastra un recuadro alrededor de varios o pulsa Ctrl+A (⌘A en un Mac) para seleccionar todo lo que hay en la planta. Un escaneo recién importado ya está seleccionado.`,
							`<b>Muévelo:</b> haz clic en el botón de capas de la barra de herramientas que aparece sobre la selección y elige <b>{ui.moveTo}</b> y la planta que quieras. El editor cambia a esa planta con los elementos movidos todavía seleccionados.`
						]
					},
					{
						p: `Todo conserva su posición exacta, así que las paredes siguen alineadas con las plantas de arriba y de abajo:`
					},
					{
						ul: [
							`<b>Las paredes</b> se llevan consigo sus puertas y ventanas.`,
							`<b>Una habitación con nombre</b> se mueve cuando se mueven todas sus paredes.`,
							`<b>Deshacer</b> lo devuelve todo a su sitio en un solo paso.`
						]
					},
					{ p: `El botón solo aparece cuando el plano tiene más de una planta.` }
				]
			},
			'floor-heights': {
				q: `¿Cómo defino la altura de las plantas o añado un sótano?`,
				a: `Abre “{ui.settings}”, luego la pestaña “{ui.project}”, e introduce en “{ui.floorElevations}” la altura de cada planta en centímetros. Con valores negativos, la planta queda bajo tierra.`,
				body: [
					{
						p: `Haz clic en el icono del engranaje, en la parte superior del editor, para abrir <b>{ui.settings}</b> y, después, en la pestaña <b>{ui.project}</b>. En <b>{ui.floorElevations}</b>, introduce la altura de cada planta sobre el terreno en centímetros (1 ft ≈ 30,5 cm). Al principio, las plantas están separadas 300 cm.`
					},
					{
						ul: [
							`<b>Un sótano</b> añadido con <b>{ui.addFloorBelow}</b> empieza 300 cm por debajo de la planta más baja; es decir, a −300 si la planta baja está a 0. Cámbialo por su profundidad real, por ejemplo −280.`,
							`<b>Las plantas mantienen su orden:</b> “{ui.addFloorBelow}” añade la planta debajo de la más baja y “{ui.addTopFloor}”, encima de la más alta. La altura de cada planta debe ser siempre mayor que la de la planta inferior.`,
							`<b>Una forma sencilla de medir:</b> cuenta los peldaños entre dos plantas y multiplícalos por la altura de cada peldaño. Suele rondar los 18 cm (7 in), así que 15 peldaños equivalen a unos 270 cm.`
						]
					}
				]
			},
			'split-level': {
				q: `¿Cómo modelo una casa con medios niveles o una entrada entre dos plantas?`,
				a: `Convierte el nivel intermedio en una planta propia, con una altura situada entre la de la planta superior y la de la inferior, y añade desde ella una escalera que sube y otra que baja.`,
				body: [
					{
						p: `Trata cada nivel en el que puedas estar de pie como una planta propia, y ponle nombre con el lápiz que hay junto al nombre de la planta. Por ejemplo, un sótano con luz natural, una entrada a media altura y una zona de estar en la parte superior se convierten en tres plantas:`
					},
					{
						ul: [
							`<b>Sótano:</b> a una altura de 0.`,
							`<b>Entrada:</b> a unos 140 cm, o a la altura que indiquen tus escalones.`,
							`<b>Planta superior:</b> a unos 280 cm.`
						]
					},
					{
						p: `Un nivel pequeño, como una entrada, puede consistir solo en sus propias paredes. En la planta de la entrada, añade una escalera con la dirección <b>{ui.up}</b> hacia la zona de estar y otra con <b>{ui.down}</b> hacia el sótano. Cada escalera llega automáticamente a la planta a la que conduce (consulta la siguiente sección).`
					}
				]
			},
			'add-stairs': {
				q: `¿Cómo añado una escalera entre plantas?`,
				a: `En el panel “{ui.build}”, elige “{ui.addStairs}” y haz clic en el plano. En “{ui.stairProperties}”, elige la forma, el número de peldaños y la dirección. Con “{ui.up}”, la escalera asciende hasta la planta superior y, con “{ui.down}”, desciende hasta la inferior, estén a la altura que estén esas plantas.`,
				body: [
					{
						ol: [
							`<b>Colócala:</b> en el panel “{ui.build}”, elige <b>{ui.addStairs}</b> y haz clic en el punto del plano donde empieza la escalera.`,
							`<b>Configúrala:</b> selecciona la escalera para abrir <b>{ui.stairProperties}</b>. Elige la forma (<b>{ui.straight}</b>, <b>{ui.lShaped}</b>, <b>{ui.uShaped}</b> o <b>{ui.spiral}</b>) y el número de escalones en <b>{ui.risers}</b>; después, arrastra y gira la escalera hasta su sitio.`,
							`<b>Elige la dirección:</b> con <b>{ui.up}</b>, la escalera asciende desde su planta hasta la siguiente planta superior. Con <b>{ui.down}</b>, desciende desde su planta hasta la inferior. No tienes que indicar ninguna altura: la escalera salva la distancia entre las alturas de las dos plantas.`
						]
					},
					{
						p: `Cada tramo solo hace falta una vez, en la planta de cualquiera de sus dos extremos. Si tus planos lo muestran en las dos plantas (“{ui.up}” en la de abajo y “{ui.down}” en la de arriba, en el mismo lugar), en 3D ambos se alinean como un solo tramo.`
					}
				]
			},
			landings: {
				q: `¿Puede una escalera tener rellano?`,
				a: `Las escaleras en L y en U incluyen un rellano donde giran. Si el rellano es un espacio en sí mismo, como la entrada de una casa con medios niveles, convierte ese nivel en una planta propia.`,
				body: [
					{
						ul: [
							`<b>Un rellano donde gira la escalera:</b> elige <b>{ui.lShaped}</b> o <b>{ui.uShaped}</b> en “{ui.stairProperties}”. El rellano forma parte de la escalera.`,
							`<b>Un rellano que es un espacio en sí mismo</b>, como una entrada o un medio nivel entre dos plantas: conviértelo en una planta con su propia altura. Después, añade desde él una escalera que suba a la planta superior y otra que baje a la inferior, como en las <link-split-level>casas con medios niveles</link-split-level>.`
						]
					}
				]
			},
			stairwell: {
				q: `¿Cómo creo el hueco de la escalera y veo la escalera entre plantas en 3D?`,
				a: `En la planta superior, rodea el hueco con paredes, selecciona esa habitación y activa “{ui.openToFloorBelow}”. En 3D, “{ui.allFloorsStacked}” muestra la escalera entre las plantas, y “{ui.activeFloorOnly}” deja ver la escalera de abajo a través del hueco.`,
				body: [
					{
						ol: [
							`<b>Delimita el hueco:</b> en la planta superior, dibuja paredes alrededor del hueco que queda sobre la escalera. Si prefieres barandillas en lugar de paredes completas, reduce su altura en “{ui.wallProperties}”.`,
							`<b>Quita el suelo:</b> haz clic dentro de ese espacio para seleccionar la habitación y activa <b>{ui.openToFloorBelow}</b>. Así se elimina el suelo en ese punto y queda excluido de la superficie de la planta.`,
							{
								text: `<b>Compruébalo en 3D:</b> haz clic en el botón de capas, arriba a la derecha de la vista 3D.`,
								ul: [
									`<b>{ui.allFloorsStacked}</b> dibuja cada planta a su altura, con la escalera entre ellas.`,
									`<b>{ui.activeFloorOnly}</b> muestra la planta en la que estás, y aun así puedes ver la escalera de abajo a través del hueco.`
								]
							}
						]
					},
					{
						p: `En el iPhone, la misma opción está en las propiedades de la habitación: <b>{ios.openToFloorBelow}</b>.`
					}
				]
			}
		},
		// <github> links to the issue tracker, <faq> to the FAQ on the home page
		more: `¿Sigues con dudas? Pregunta en <github>GitHub</github> o consulta las <faq>preguntas frecuentes generales</faq>.`,
		cta: {
			title: `Pruébalo en tu navegador`,
			body: `Gratis, de código abierto y sin registro.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// About page  /about
	// ---------------------------------------------------------------------------------------
	about: {
		meta: {
			title: `Acerca de OpenPlan3D | Diseño de casas gratis y de código abierto`,
			description: `OpenPlan3D es un editor de planos gratuito y de código abierto creado por Laan Labs. Diseña casas en 2D y 3D y escanea habitaciones con LiDAR. Sin cuenta y sin muros de pago.`
		},
		hero: {
			// <hl> is shown in the accent colour
			title: `Acerca de <hl>OpenPlan3D</hl>`,
			sub: `Las herramientas para hacer planos deberían ser gratuitas, rápidas y funcionar en cualquier parte.`
		},
		vision: {
			title: `Nuestra visión`,
			p1: `OpenPlan3D nació de una idea sencilla: todo el mundo debería poder usar un editor de planos potente y fácil de manejar, sin pagar por programas caros ni crear otra cuenta más.`,
			p2: `Tanto si vas a reorganizar la sala de estar como si planificas una reforma o diseñas una casa nueva desde cero, OpenPlan3D te ofrece herramientas de nivel profesional directamente en tu navegador. Dibuja en 2D, visualiza en 3D, amuebla con modelos reales y exporta en el formato que necesites.`
		},
		free: {
			title: `Totalmente gratis, sin trampa`,
			p1: `OpenPlan3D es <b>100 % gratuito</b>. No hay versión premium, ni muros de pago, ni funciones bloqueadas, ni registro. Todas las funciones están disponibles para todo el mundo, siempre.`,
			p2: `Creemos que las herramientas de diseño deben estar al alcance de todos: de quien esboza ideas para su casa, del estudiante que aprende diseño de interiores o del profesional que prepara presentaciones para sus clientes.`
		},
		openSource: {
			title: `Código abierto`,
			body: `El editor de planos es totalmente de código abierto y está disponible en GitHub. Las contribuciones, los comentarios y las sugerencias de la comunidad son bienvenidos. Revisa el código, haz un fork y construye sobre él.`,
			// {repo} is the repository name "theLodgeBots/open3dFloorplan"
			link: `Ver en GitHub: {repo}`
		},
		builtBy: {
			title: `Creado por Laan Labs`,
			p1: `Laan Labs es un pequeño estudio independiente dedicado a crear herramientas útiles para personas creativas. Creemos en el software de código abierto y en poner herramientas potentes al alcance de todos.`,
			p2: `OpenPlan3D está hecho con tecnologías web modernas (SvelteKit y Three.js) y con mucho cuidado por los detalles que importan.`
		},
		otherApps: {
			title: `Nuestras otras apps`,
			body: `OpenPlan3D forma parte de una familia de herramientas gratuitas que creamos con los mismos principios: sin suscripción, sin cuenta y de código abierto siempre que podemos. OpenKitchen3D, OpenLandscape3D y OpenCatio3D intercambian planos directamente con OpenPlan3D.`
		},
		cta: {
			title: `Empieza a planificar hoy`,
			body: `Gratis, de código abierto y sin registro. Ábrelo y empieza a diseñar.`,
			// SHORT: button
			source: `Ver el código fuente`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Privacy policy  /privacy
	// A legal text: translate faithfully, without adding or dropping anything.
	// ---------------------------------------------------------------------------------------
	privacy: {
		meta: {
			title: `Política de privacidad | OpenPlan3D`,
			description: `Política de privacidad de OpenPlan3D. Descubre qué datos recopilamos (casi ninguno), cómo los usamos y cuáles son tus derechos. Sin cuentas, sin venta de datos y sin rastrearte por la web.`,
			shareDescription: `Política de privacidad de OpenPlan3D. Descubre qué datos recopilamos (casi ninguno), cómo los usamos y cuáles son tus derechos.`
		},
		// Shown only on the translated versions, not in English. <english> links to the English policy.
		authoritative: `Esta traducción se ofrece para tu comodidad. La <english>versión en inglés</english> de esta política es la que prevalece.`,
		hero: {
			// <hl> is shown in the accent colour
			title: `Política de <hl>privacidad</hl>`,
			sub: `Recopilamos lo mínimo posible, nunca vendemos tus datos y no exigimos una cuenta. Estos son los detalles.`,
			// {date} is a full date, already in your language ("July 16, 2026")
			updated: `Última actualización: {date}`
		},
		short: {
			title: `En resumen`,
			items: [
				`No necesitas una cuenta para usar OpenPlan3D y no te pedimos información personal.`,
				`Los planos que creas en el editor se almacenan en tu propio navegador, no en nuestros servidores. Solo se sube una copia cuando decides compartir un plano, y se conserva durante un tiempo limitado.`,
				`Usamos herramientas de analítica respetuosas con la privacidad para conocer el tráfico agregado, nunca para crear un perfil sobre ti.`,
				`Nunca vendemos tus datos ni los compartimos con fines publicitarios.`
			]
		},
		who: {
			title: `Quiénes somos`,
			// <email> is a link to the address; keep the address as it is
			body: `Este sitio web (<b>openplan3d.com</b>) y el editor de planos OpenPlan3D están gestionados por Laan Labs (“nosotros”, “nos” o “nuestro”). Esta política explica cómo tratamos la información cuando visitas este sitio y usas nuestras herramientas. Si tienes preguntas, ponte en contacto con nosotros en <email>labs@laan.com</email>.`
		},
		collect: {
			title: `Información que recopilamos`,
			intro: `OpenPlan3D está diseñado para funcionar sin recopilar información personal. En concreto:`,
			providedTitle: `Información que nos proporcionas`,
			provided: `No exigimos una cuenta y no ofrecemos formularios de registro, de inicio de sesión ni de contacto en este sitio. Si nos escribes directamente por correo electrónico, recibimos tu dirección de correo electrónico y lo que decidas incluir en tu mensaje, y solo lo usamos para responderte.`,
			usageTitle: `Datos de uso y del dispositivo`,
			usage: `Cuando visitas el sitio, nuestro proveedor de alojamiento y nuestras herramientas de analítica procesan automáticamente información técnica estándar, como tu dirección IP, el tipo de navegador, el tipo de dispositivo, la página de referencia y las páginas que visitas. Usamos esta información para mantener la seguridad del sitio y conocer su uso agregado. No la usamos para identificarte individualmente.`,
			plansTitle: `Datos de los planos`,
			plans: `Los diseños, las habitaciones y los muebles que creas en el editor se guardan localmente en tu navegador (por ejemplo, en el almacenamiento local) y no se suben a nuestros servidores salvo que decidas compartirlos, como se describe más abajo. Los archivos exportados (PNG, SVG, DXF, PDF) se generan en tu navegador y se guardan directamente en tu dispositivo.`,
			sharedTitle: `Planos que decides compartir`,
			sharedIntro: `Dos funciones suben una copia de un plano a nuestros servidores. Ninguna se ejecuta si no la inicias tú:`,
			sharedItems: [
				`<b>Un enlace desde nuestras apps.</b> Cuando pides a una de nuestras apps un enlace o un código QR que abre un plano en el editor web, la app sube el plano sin sus fotos. Cualquier persona que tenga el enlace puede abrir esa copia. Se elimina al cabo de aproximadamente un día.`,
				`<b>Compartir con un asistente.</b> Sube el plano, sus notas y, si las dejas incluidas, sus fotos. La copia solo puede leerse con el código y el secreto que se te muestran. Se elimina a los siete días, o de inmediato cuando quitas el recurso compartido.`
			],
			sharedOutro: `Si das el código y el secreto a un asistente de IA, el proveedor de ese asistente recibe el plano conforme a sus propias condiciones de privacidad. Después de eliminar una copia, nuestro proveedor de almacenamiento puede mantenerla recuperable hasta siete días más antes de que desaparezca definitivamente.`
		},
		use: {
			title: `Cómo usamos la información`,
			intro: `Usamos la información limitada descrita anteriormente para:`,
			items: [
				`Operar, mantener y proteger el sitio web;`,
				`Conocer el tráfico agregado y mejorar el producto;`,
				`Diagnosticar problemas técnicos y prevenir abusos;`,
				`Responder a los mensajes que nos envíes.`
			],
			notSold: `<b>No</b> vendemos tu información personal ni la usamos para publicidad de terceros ni para el seguimiento entre sitios.`
		},
		cookies: {
			title: `Cookies y analítica`,
			p1: `Procuramos que el seguimiento sea mínimo. El editor puede usar el almacenamiento del navegador (como el almacenamiento local) para recordar tu trabajo y tus preferencias en tu propio dispositivo; esta información permanece en tu navegador.`,
			p2: `Podemos usar herramientas de analítica respetuosas con la privacidad para medir el tráfico agregado y anonimizado (por ejemplo, cuántas personas visitan una página). Cualquier herramienta de analítica que usemos está configurada para evitar la creación de un perfil publicitario sobre ti. La mayoría de los navegadores permiten bloquear o eliminar las cookies y el almacenamiento local desde su configuración; hacerlo no te impedirá usar OpenPlan3D.`
		},
		thirdParty: {
			title: `Servicios de terceros`,
			intro: `Recurrimos a un pequeño número de proveedores de confianza para el funcionamiento de OpenPlan3D:`,
			items: [
				`<b>Infraestructura de alojamiento</b> (Google Firebase / Google Cloud), para servir este sitio web, almacenar los planos que decides compartir y procesar los registros estándar del servidor.`,
				`<b>Analítica</b>, cuando está activada, para medir el uso agregado del sitio.`
			],
			outro: `Estos proveedores tratan los datos en nuestro nombre conforme a sus propias condiciones de privacidad y seguridad. Este sitio también puede contener enlaces a sitios externos (como GitHub o 3D Splat App), cuyas prácticas de privacidad se rigen por sus propias políticas.`
		},
		retention: {
			title: `Conservación de los datos`,
			body: `Como tus diseños se guardan en tu propio navegador, tú tienes el control sobre ellos: al borrar los datos del navegador, se eliminan. Las copias que subes al compartir se eliminan como se indica en «Planos que decides compartir». Los registros del servidor y los datos agregados de analítica se conservan solo durante el tiempo necesario por motivos de seguridad y operativos, y después se descartan o se anonimizan.`
		},
		rights: {
			title: `Tus derechos`,
			body: `Según dónde residas (por ejemplo, en virtud del RGPD (GDPR) de la UE o del Reino Unido, o de la CCPA/CPRA de California), es posible que tengas derecho a acceder a los datos personales que conservamos sobre ti, a rectificarlos, a suprimirlos o a limitar su tratamiento, así como a oponerte a determinados tratamientos. Como no gestionamos cuentas y recopilamos muy poca información personal, en la mayoría de los casos hay pocos datos personales vinculados a ti, o ninguno. Para presentar una solicitud o hacer una pregunta, escríbenos a <email>labs@laan.com</email> y te responderemos en un plazo razonable.`
		},
		children: {
			title: `Privacidad de los menores`,
			body: `OpenPlan3D no está dirigido a menores de 13 años y no recopilamos a sabiendas información personal de ellos. Si crees que un menor nos ha proporcionado información personal, ponte en contacto con nosotros y la eliminaremos.`
		},
		changes: {
			title: `Cambios en esta política`,
			body: `Podemos actualizar esta política ocasionalmente. Cuando lo hagamos, modificaremos la fecha de “Última actualización” que figura arriba. Los cambios importantes se reflejarán en esta página, por lo que te recomendamos que la revises periódicamente.`
		},
		contact: {
			title: `Contacto`,
			body: `¿Tienes preguntas sobre esta política de privacidad o sobre tus datos? Escríbenos a <email>labs@laan.com</email>.`
		},
		cta: {
			title: `Empieza a planificar hoy`,
			body: `Gratis, de código abierto y sin registro. Tus diseños se quedan en tu navegador.`
		}
	}
};

export default es;
