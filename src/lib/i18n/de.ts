// German (Deutsch) messages for openplan3d.com. Same keys as en.ts, which is the source text.
// Until it is translated this file holds the English text: translate every value in place.
// `npm run i18n:check de` lists what is still English and verifies the rules below.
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

const de: Messages = {
	site: {
		// Search keywords (meta keywords), comma-separated. Use the terms people search for in your language.
		keywords: `Grundriss erstellen kostenlos, Grundriss zeichnen, Grundriss-Programm kostenlos, Grundriss online erstellen, Grundriss App iPhone, Raumplaner kostenlos, 3D Raumplaner, Wohnungsplaner online, Hausplaner 3D, Einrichtungsplaner, Möbel im Grundriss planen, Apple RoomPlan Import, LiDAR Raumscanner, Grundriss als DXF und SVG exportieren, Open-Source-Grundrisssoftware`
	},

	// Language switcher. In `suggest` and `suggestAction`, {language} is the name of YOUR language
	// in itself ("Deutsch", "日本語"): the sentence is shown to visitors whose browser is set to it.
	language: {
		// SHORT. Accessible name of the switcher button.
		label: `Sprache`,
		suggest: `Diese Seite gibt es auch auf {language}.`,
		// SHORT
		suggestAction: `Auf {language} lesen`,
		// SHORT. Accessible name of the close button.
		dismiss: `Schließen`
	},

	// Used on several pages. All SHORT: these are buttons and navigation items.
	common: {
		// Apple's official badge wording. Use Apple's own phrase for your language.
		appStore: `Laden im App Store`,
		openEditor: `Editor öffnen`,
		launchEditor: `Editor starten`,
		startDesigning: `Jetzt kostenlos planen`,
		tryFreeEditor: `Editor gratis testen`,
		getIphoneApp: `iPhone-App laden`,
		iphoneApp: `iPhone-App`,
		features: `Funktionen`,
		help: `Hilfe`,
		faq: `FAQ`,
		privacyPolicy: `Datenschutzerklärung`,
		// Put between the names in a list of products: "Cedreo, Coohom, HomeByMe".
		listSeparator: `, `
	},

	// Header navigation. All SHORT: the items share one row.
	nav: {
		getApp: `App laden`,
		moreApps: `Weitere Apps`,
		allApps: `Alle Apps`,
		allAppsTag: `Icons, Plattformen, Details`,
		moreOpenApps: `Weitere offene Apps`,
		toggleMenu: `Menü`
	},

	footer: {
		blurb: `Kostenloser Open-Source-Grundriss-Editor mit 2D-Zeichnung, 3D-Visualisierung und Raumscan per iPhone-LiDAR. Ohne Registrierung.`,
		// SHORT (column headings and links)
		product: `Produkt`,
		alternatives: `Alternativen`,
		openSource: `Open Source`,
		contributing: `Mitwirken`,
		license: `Lizenz`
	},

	// ---------------------------------------------------------------------------------------
	// UI labels of the OpenPlan3D web editor (app.openplan3d.com), quoted on the Help page and
	// in the FAQ as {ui.key}. These MUST be exactly what the editor shows in your language: copy
	// them from the editor's own translation, do not translate them freshly. If the editor is not
	// available in your language, keep the English label.
	// ---------------------------------------------------------------------------------------
	ui: {
		// 3D view toolbar (top right of the 3D view)
		topDownView: `Draufsicht`,
		wallsTransparent: `Wände transparent machen`,
		// 3D view, layers menu
		allFloorsStacked: `Alle Geschosse gestapelt anzeigen`,
		activeFloorOnly: `Nur aktives Geschoss`,
		otherFloors: `Andere Geschosse`,
		solid: `Deckend`,
		translucent: `Durchscheinend`,
		// Floor selector at the top of the editor
		groundFloor: `Erdgeschoss`,
		emptyFloor: `Leeres Geschoss`,
		addTopFloor: `Geschoss oben hinzufügen`,
		addFloorBelow: `Geschoss unten hinzufügen`,
		// Name of the left-hand panel, used as "the Build panel"
		build: `Bauen`,
		// Build panel and its import dialog
		importRoomPlan: `RoomPlan importieren`,
		importJson: `JSON importieren`,
		addToThisPlan: `Zu diesem Grundriss hinzufügen`,
		floor: `Geschoss`,
		import: `Importieren`,
		addStairs: `Treppe hinzufügen`,
		// Layers menu at the bottom of the 2D plan
		layers: `Ebenen`,
		floorBelow: `Geschoss darunter`,
		// Selection toolbar
		moveTo: `Verschieben nach:`,
		// Settings dialog
		settings: `Einstellungen`,
		project: `Projekt`,
		floorElevations: `Höhenlage der Geschosse`,
		// Properties panels
		stairProperties: `Treppeneigenschaften`,
		wallProperties: `Wandeigenschaften`,
		straight: `Gerade`,
		lShaped: `L-förmig`,
		uShaped: `U-förmig`,
		spiral: `Wendeltreppe`,
		risers: `Steigungen`,
		up: `Aufwärts`,
		down: `Abwärts`,
		openToFloorBelow: `Luftraum zum Geschoss darunter`
	},

	// UI labels of the OpenPlan3D iPhone app, quoted as {ios.key}. Same rule: they must match what
	// the app shows in your language; if the app is not translated into it, keep the English label.
	ios: {
		startScanning: `Scan starten`,
		finish: `Fertig`,
		sendToOpenPlan3D: `An OpenPlan3D senden`,
		export: `Exportieren`,
		exportEditablePlan: `Bearbeitbaren Grundriss exportieren (JSON)`,
		openToFloorBelow: `Luftraum zum Geschoss darunter`
	},

	// ---------------------------------------------------------------------------------------
	// The Laan Labs app family: footer bar, "More Apps" menu, home page cards, /about and /apps.
	// App names are brands and are not listed here. `tagline` is SHORT (one line under the name
	// in a 236px-wide tile, about 28 characters); `platform` is SHORT.
	// ---------------------------------------------------------------------------------------
	family: {
		apps: {
			stockpilescan: {
				tagline: `Haldenvolumen messen`,
				blurb: `Gehen Sie mit dem iPhone um Kies, Sand, Mulch oder Erde herum und erhalten Sie ein 3D-Modell, das gemessene Volumen und einen Bericht zum Teilen. Kostenlos, ohne Werbung, Abo oder Konto.`,
				platform: `iPhone`
			},
			'3dsplatapp': {
				tagline: `Gaussian Splatting am Mac`,
				blurb: `Trainieren Sie Szenen mit Gaussian Splatting lokal auf Ihrem Mac. Importieren Sie Fotos, COLMAP- oder Nerfstudio-Projekte und exportieren Sie unter anderem PLY, SPZ und SOG. Kostenlos im Mac App Store.`,
				platform: `macOS`
			},
			openplan3d: {
				tagline: `Grundrisse in 2D und 3D`,
				blurb: `Kostenloser Open-Source-Grundriss-Editor: in 2D zeichnen, in 3D begehen und Räume mit dem LiDAR-Sensor des iPhone scannen. Ohne Registrierung. Die Engine und das Dateiformat hinter den anderen offenen Planern.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			openshape3d: {
				tagline: `CAD mit Direktmodellierung`,
				blurb: `Skizzieren, extrudieren und verrunden Sie echte 3D-Volumenkörper mit der Fingerspitze – CAD mit Direktmodellierung auf Basis des OpenCASCADE-Kernels, mit STEP-Export für 3D-Druck und CNC-Fertigung.`,
				platform: `iPad, iPhone & Mac · Web`
			},
			openkitchen3d: {
				tagline: `Küchen- & Schrankplanung`,
				blurb: `Planen Sie Küchenzeilen in 2D, in der Wandansicht und in Echtzeit-3D – mit Abstandsprüfung und Stückliste. Öffnet Räume aus OpenPlan3D und exportiert Küchen wieder als OpenPlan3D-JSON.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			opencatio3d: {
				tagline: `Katzengehege planen & bauen`,
				blurb: `Entwerfen Sie in 3D ein sicheres, baubares Katzengehege an Ihrem Haus, prüfen Sie Sicherheit und Tierwohl und erhalten Sie Materialliste, Zuschnittliste und PDF. Liest die Hauswände aus OpenPlan3D.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			opensurvey3d: {
				tagline: `Vermessung mit iPhone & iPad`,
				blurb: `Erfassen Sie Gelände als LiDAR-Punktwolke oder per Photogrammetrie, verankern Sie Aufnahmen an vermessenen Koordinaten, finden Sie Objekte eines Projekts per AR und teilen Sie ein Projekt als Webkarte. Kostenlose Open-Source-Feldarbeit mit GNSS.`,
				platform: `iPhone & iPad`
			},
			openlandscape3d: {
				tagline: `Gärten, die in 3D wachsen`,
				blurb: `Planen Sie den Garten rund um Ihr Haus – mit regionalen Pflanzen, jeder Jahreszeit und zehn Jahren Wachstum in 3D. Importiert Grundrisse aus OpenPlan3D als Grundfläche des Hauses.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			openwater: {
				tagline: `GPS-Tracker für Tempo & Foil`,
				blurb: `Open-Source-Tracker für Geschwindigkeit und Technik per GPS – für Wingfoilen, Downwinden, Windsurfen, Kitesurfen und Segeln. Alle Geschwindigkeitskategorien, Zeit auf dem Foil und Session-Wiedergabe – ohne Konto, nichts verlässt Ihr Gerät.`,
				platform: `iPhone & Apple Watch`
			},
			laanlabs: {
				tagline: `Das Studio hinter den Apps`,
				blurb: `Laan Labs bringt mit Computer Vision, Spatial Computing und KI Intelligenz in die reale Welt – funktionierende Prototypen in Wochen, marktreife Produkte in Monaten. Jede App auf dieser Seite stammt aus dem Studio.`,
				platform: `Studio`
			}
		},
		// Footer bar. Headings are SHORT.
		bar: {
			labs: `Weitere Apps von Laan Labs`,
			open: `Offene Apps`,
			madeBy: `Entwickelt von`,
			here: `Sie sind hier`
		},
		// The /apps page
		page: {
			metaTitle: `Weitere Apps von Laan Labs | OpenPlan3D`,
			metaDescription: `Alle Apps von Laan Labs an einem Ort: kostenlose Open-Source-3D-Planer für Häuser, Küchen, Gärten und Katzengehege, CAD mit Direktmodellierung auf dem iPad, Landvermessung, Gaussian Splatting auf dem Mac, Haldenvermessung und ein GPS-Tracker für den Wassersport.`,
			eyebrow: `Von Laan Labs`,
			title: `Ein Studio, eine ganze App-Familie`,
			// {app} is "OpenPlan3D"
			lede: `{app} ist eine der Apps von Laan Labs. Die offenen Apps sind kostenlos und Open Source und nutzen gemeinsame Dateiformate, sodass ein Hausgrundriss, eine Küche, ein Garten oder ein Katzengehege zwischen ihnen wechseln kann. Jeder Link unten öffnet die Website der jeweiligen App in einem neuen Fenster.`,
			openTitle: `Offene Apps`,
			openSub: `Kostenlos, Open Source, ohne Konto. Gebaut auf einer gemeinsamen 3D-Engine und offenen Dateiformaten.`,
			labsTitle: `Mehr von Laan Labs`,
			labsSub: `Werkzeuge für Computer Vision und 3D-Erfassung aus demselben Studio.`,
			studioTitle: `Das Studio`,
			// {site} is a domain name such as "openkitchen3d.com"
			visit: `{site} besuchen`,
			here: `Sie sind hier`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Comparison table (home page and /alternatives). SHORT: row labels do not wrap, and the
	// cell qualifiers sit in narrow columns (about 12 characters).
	// ---------------------------------------------------------------------------------------
	compare: {
		rows: {
			free: `Kostenlos nutzbar`,
			noAccount: `Kein Konto erforderlich`,
			noWatermark: `Exporte ohne Wasserzeichen`,
			drawing2d: `2D-Grundrisse zeichnen`,
			view3d: `3D-Visualisierung`,
			lidar: `Raumscan per iPhone-LiDAR`,
			dxf: `DXF-/CAD-Export`,
			openSource: `Open Source`
		},
		cells: {
			trial: `Nur zum Test`,
			limited: `Begrenzt`,
			paid: `Gegen Gebühr`,
			webOnly: `Nur im Web`,
			proOnly: `Nur mit Pro`
		},
		// Tooltips of the ✓ and — cells
		yes: `Ja`,
		no: `Nein`
	},

	// ---------------------------------------------------------------------------------------
	// Home page  /
	// ---------------------------------------------------------------------------------------
	home: {
		meta: {
			title: `Kostenloser Grundriss-Editor in 2D & 3D | OpenPlan3D`,
			description: `Kostenloser Open-Source-Grundriss-Editor: Grundrisse in 2D zeichnen, in 3D ansehen, mit über 140 Modellen einrichten, Räume per iPhone-LiDAR scannen (Apple RoomPlan) und als PNG, SVG, DXF oder PDF exportieren. Ohne Registrierung, ohne Bezahlschranken.`,
			// Shown when the page is shared in social media and chat apps
			shareDescription: `Kostenloser Open-Source-Grundriss-Editor: in 2D zeichnen, in 3D ansehen, Räume per iPhone-LiDAR scannen und als PNG, SVG, DXF oder PDF exportieren. Ohne Registrierung, ohne Bezahlschranken.`
		},
		// Descriptions for search engines (structured data); not visible on the page.
		schema: {
			app: `Kostenloser Open-Source-Grundriss-Editor mit 2D-Zeichnung, 3D-Visualisierung, über 140 Möbelmodellen, LiDAR-Import über Apple RoomPlan und Export als PNG/SVG/DXF/PDF.`,
			appFeatures: `2D-Grundrisszeichnung, 3D-Visualisierung, über 140 Möbelmodelle, Apple-RoomPlan-Import, GLB/glTF-Import, DXF-Export, PDF-Export`,
			capture: `Räume mit iPhone-LiDAR und Apple RoomPlan scannen und daraus bearbeitbare Grundrisse erstellen. Kostenlos, ohne Konto.`,
			splat: `Fotos und Videos mit Gaussian Splatting auf dem Mac in fotorealistische 3D-Szenen verwandeln. Kein LiDAR erforderlich.`,
			survey: `Kostenlose Open-Source-App für die Landvermessung, die ein iPhone oder iPad mit dem eingebauten GPS oder einem RTK-Empfänger zum Vermessungsinstrument macht.`,
			shape: `Kostenlose Open-Source-CAD-App mit Direktmodellierung für iPad und iPhone – exakte 3D-Volumenkörper auf dem OpenCASCADE-Kernel skizzieren, extrudieren und verrunden.`,
			water: `Kostenloser Open-Source-Tracker für Geschwindigkeit und Technik per GPS für Wingfoilen, Downwinden, Windsurfen, Kitesurfen und Segeln. Ohne Konto, die Daten bleiben auf dem Gerät.`
		},
		hero: {
			pill: `100 % kostenlos & Open Source · ohne Registrierung, ohne Bezahlschranken`,
			// Main headline, very large type. <br> is the preferred line break.
			title: `Der kostenlose<br>Open-Source-Grundriss-Editor`,
			sub: `Zeichnen Sie Grundrisse in 2D, sehen Sie sie in 3D und richten Sie sie mit über 140 Modellen ein – direkt im Browser. Importieren Sie LiDAR-Scans vom iPhone aus Apple RoomPlan. Exportieren Sie als PNG, SVG, DXF oder PDF.`,
			// SHORT: three items on one row, each after a ✓
			checks: [`Läuft im Browser`, `Kein Konto erforderlich`, `Ihre Daten bleiben lokal`],
			imageAlt: `2D-Grundriss-Editor von OpenPlan3D beim Zeichnen von Wänden mit Live-Bemaßung, Türen, Fenstern und Möbeln auf einem Blaupausen-Raster`
		},
		answer: `<b>OpenPlan3D ist eine kostenlose Open-Source-Software für Grundrisse</b>, die im Browser läuft – eine Alternative zu RoomSketcher, Floorplanner und SketchUp für 2D-Grundrisse und 3D-Wohnraumplanung, ohne Abo, Wasserzeichen oder Konto.`,
		features: {
			eyebrow: `Alles, was Sie brauchen`,
			title: `In 2D zeichnen. In 3D begehen. Überallhin exportieren.`,
			drawing: {
				title: `2D-Grundrisse zeichnen`,
				body: `Wände, Räume, Türen und Fenster mit exakten Maßen, Einrasten am Raster sowie imperialen oder metrischen Einheiten.`
			},
			view3d: {
				title: `Sofort in 3D`,
				body: `Wechseln Sie jederzeit in die 3D-Ansicht und umkreisen Sie Ihren Entwurf. Richten Sie ihn mit über 140 Modellen ein oder importieren Sie eigene GLB/glTF-Modelle.`
			},
			export: {
				title: `Export für CAD & Druck`,
				body: `Exportieren Sie Grundrisse als PNG, SVG, DXF, PDF oder JSON – bereit für AutoCAD, den Druck oder zum Teilen mit Kunden.`
			}
		},
		capture: {
			eyebrow: `OpenPlan3D Capture für iPhone`,
			title: `Echten Raum scannen, bearbeitbaren Grundriss erhalten.`,
			lead: `Gehen Sie einmal durch den Raum – iPhone-LiDAR und Apple RoomPlan erkennen Wände, Türen, Fenster und Möbel automatisch. Den Feinschliff machen Sie auf dem Smartphone, dann öffnen Sie den Grundriss hier und planen weiter.`,
			checks: [
				`Vom Scan zum Grundriss in Sekunden, ganz ohne Nachmessen`,
				`Kein Konto – Scans bleiben auf Ihrem Gerät`,
				`Kostenlos, wie alles, was wir entwickeln`
			],
			explore: `Die iPhone-App entdecken`
		},
		splat: {
			imageAlt: `3D Splat App – fotorealistische Szene mit Gaussian Splatting, aufgenommen auf dem Mac`,
			// SHORT: label on the video thumbnail
			watch: `Video: 3D Splat App in Aktion`,
			iconAlt: `App-Symbol der 3D Splat App`,
			eyebrow: `Von den Machern von OpenPlan3D`,
			title: `3D Splat App – aus Fotos wird fotorealistisches 3D`,
			lead: `Verwandeln Sie Fotos und Videos mit Gaussian Splatting in lebensechte 3D-Szenen, direkt auf Ihrem Mac. Kein LiDAR nötig – ein paar Fotos oder ein kurzes Video von einer beliebigen Kamera genügen.`,
			checks: [
				`Erst den echten Raum erfassen, dann den Grundriss mit allen realen Details vor Augen planen`,
				`Kunden bei Umbau und Home Staging den fotorealistischen Vorher-Zustand zeigen`,
				`Funktioniert mit jeder Kamera – die Rekonstruktion läuft auf Ihrem Mac`
			],
			// SHORT: button
			cta: `3D Splat App für Mac laden`
		},
		moreApps: {
			eyebrow: `Von den Machern von OpenPlan3D`,
			title: `Weitere kostenlose Apps derselben Macher`,
			lead: `Dieselbe Idee wie bei OpenPlan3D – leistungsfähige Werkzeuge, kein Abo, kein Konto und Open Source, wo immer es geht.`,
			// {app} is an app name such as "OpenKitchen3D"
			visit: `{app} besuchen`
		},
		useCases: {
			eyebrow: `Für wen`,
			title: `Ein Grundriss-Werkzeug für viele Aufgaben`,
			items: {
				realEstate: {
					title: `Immobilienanzeigen`,
					body: `Erstellen Sie genaue Grundrisse für Immobilienanzeigen – mit dem iPhone scannen und in wenigen Minuten ein sauberes PNG oder PDF exportieren.`
				},
				remodels: {
					title: `Umbau & Renovierung`,
					body: `Erfassen Sie den Bestand und testen Sie dann Wandänderungen, Möblierung und Raumaufteilungen in 3D.`
				},
				interior: {
					title: `Innenarchitektur`,
					body: `Richten Sie Grundrisse mit über 140 Modellen oder eigenen GLB-Modellen ein und zeigen Sie Kunden eine begehbare 3D-Ansicht.`
				},
				moving: {
					title: `Umzug & Möbelplanung`,
					body: `Prüfen Sie vor dem Umzug, ob das Sofa passt – planen Sie die Einrichtung mit echten Maßen.`
				},
				landlords: {
					title: `Vermieter & Mietobjekte`,
					body: `Dokumentieren Sie Wohnungsgrundrisse und Wohnflächen per Scan statt mit dem Maßband.`
				},
				cad: {
					title: `CAD-Workflows`,
					body: `Exportieren Sie DXF und arbeiten Sie in AutoCAD oder anderer CAD-Software weiter – OpenPlan3D liefert den schnellen ersten Entwurf.`
				}
			}
		},
		compare: {
			eyebrow: `Im Vergleich`,
			title: `Kostenlos, wo andere Geld verlangen`,
			lead: `Bei den meisten Grundriss-Apps gibt es Exporte, Ergebnisse ohne Wasserzeichen und CAD-Formate nur im Abo. OpenPlan3D bietet Ihnen all das kostenlos – eine echte Alternative zu magicplan, RoomSketcher, Floorplanner, Planner 5D und SketchUp.`,
			link: `Vollständigen Vergleich & Alternativen ansehen`,
			// {list} is a list of product names
			more: `Außerdem eine kostenlose Alternative zu {list} und weiteren Programmen.`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `Basierend auf den öffentlich angegebenen Funktionen und Preisen der Produkte (Stand: {date}). Die Tarife der Mitbewerber ändern sich – aktuelle Informationen finden Sie auf deren Websites.`
		},
		faq: {
			title: `Häufige Fragen`,
			lead: `Kurze, direkte Antworten – auch als strukturierte FAQPage-Daten für Suchmaschinen und KI-Assistenten hinterlegt.`,
			items: {
				free: {
					q: `Ist OpenPlan3D wirklich kostenlos?`,
					a: `Ja. OpenPlan3D ist zu 100 % kostenlos und Open Source – ohne Premium-Stufe, ohne Wasserzeichen, ohne Registrierung. Der vollständige Quellcode liegt auf GitHub.`
				},
				scan: {
					q: `Kann ich einen Grundriss erstellen, indem ich einen Raum mit dem iPhone scanne?`,
					a: `Ja. Die kostenlose App OpenPlan3D Capture macht mit iPhone-LiDAR und Apple RoomPlan aus einem einminütigen Rundgang einen bearbeitbaren Grundriss.`
				},
				formats: {
					q: `In welche Formate kann ich exportieren?`,
					a: `PNG und PDF zum Teilen, SVG für Vektorgrafiken, DXF für AutoCAD und andere CAD-Software sowie JSON zum Weiterbearbeiten.`
				},
				floors: {
					q: `Kann OpenPlan3D ein Haus mit mehreren Geschossen und Treppen abbilden?`,
					// {helpUrl} is the address of the Help page in your language, e.g. "openplan3d.com/de/help"
					a: `Ja. Scannen Sie jedes Geschoss mit dem iPhone, fügen Sie die Scans im Web-Editor als Geschosse eines Grundrisses zusammen, legen Sie die Höhenlage jedes Geschosses fest (auch für Keller und Split-Level) und verbinden Sie die Geschosse mit Treppen und Treppenöffnungen. Schritt-für-Schritt-Anleitungen finden Sie auf der Hilfeseite unter {helpUrl}.`
				},
				account: {
					q: `Brauche ich ein Konto?`,
					a: `Nein. Der Editor läuft in Ihrem Browser, und Ihre Grundrisse bleiben auf Ihrem Gerät. Kein Konto, keine Anmeldung, keine Cloud nötig.`
				},
				compare: {
					q: `Wie schneidet OpenPlan3D im Vergleich zu RoomSketcher oder Floorplanner ab?`,
					a: `OpenPlan3D bietet 2D-Zeichnung, 3D-Visualisierung, Möbel und Export ohne Abo, ist vollständig Open Source und importiert Apple-RoomPlan-Scans nativ.`
				},
				alternative: {
					q: `Gibt es eine kostenlose Alternative zu magicplan, RoomSketcher oder Floorplanner?`,
					a: `Ja. OpenPlan3D ist eine kostenlose Open-Source-Alternative zu kostenpflichtigen Grundriss-Apps wie magicplan, RoomSketcher, Floorplanner, Planner 5D und SketchUp – ohne Abo, ohne Wasserzeichen und ohne Konto. 2D-Zeichnung, 3D-Visualisierung, Scannen mit iPhone-LiDAR und DXF-Export sind kostenlos enthalten.`
				},
				family: {
					q: `Funktioniert OpenPlan3D mit OpenKitchen3D, OpenLandscape3D und OpenCatio3D?`,
					// "Open in OpenPlan3D" is a button in OpenLandscape3D and OpenCatio3D: keep it in
					// English unless those apps show it in your language.
					a: `Ja. Das sind kostenlose Web-Planer derselben Macher, die das JSON-Format von OpenPlan3D teilen. Jeder von ihnen exportiert OpenPlan3D-JSON, das Sie im OpenPlan3D-Editor mit „{ui.importJson}“ öffnen, und OpenLandscape3D und OpenCatio3D können einen Entwurf außerdem mit „Open in OpenPlan3D“ direkt an den Editor senden. Umgekehrt lässt sich ein OpenPlan3D-Grundriss in jeder dieser Apps öffnen: Seine Wände werden zum Raum für eine Küche, zur Grundfläche des Hauses für einen Garten oder zu den Hauswänden für ein Katzengehege.`
				}
			}
		},
		cta: {
			title: `Bereit, Ihr Zuhause zu planen?`,
			body: `Kostenlos, Open Source, ohne Registrierung. Legen Sie jetzt direkt im Browser los.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Features page  /features
	// ---------------------------------------------------------------------------------------
	features: {
		meta: {
			title: `Funktionen | Kostenlose 2D/3D-Grundriss-Software – OpenPlan3D`,
			description: `Die Funktionen von OpenPlan3D: Wände zeichnen, Türen und Fenster setzen, Räume mit über 140 3D-Modellen einrichten, Apple-RoomPlan-Scans importieren, zwischen 2D und 3D wechseln und in viele Formate exportieren. 100 % kostenlos.`
		},
		hero: {
			pill: `100 % kostenlos – keine Premium-Stufe, keine Bezahlschranken`,
			// <hl> is shown in the accent colour
			title: `Starke Funktionen<br><hl>zum Nulltarif</hl>`,
			// <github> links to the source code
			sub: `Alles, was Sie brauchen, um professionelle Grundrisse zu entwerfen, zu visualisieren und zu teilen – direkt im Browser, völlig kostenlos und <github>Open Source</github>.`
		},
		shots: {
			floorplanAlt: `2D-Grundriss-Editor von OpenPlan3D mit einer detaillierten Raumaufteilung aus Wänden, Türen, Fenstern und Möbeln und mit Maßangaben in imperialen Einheiten`,
			floorplanCaption: `2D-Grundriss mit Möbeln und Bemaßung`,
			view3dAlt: `3D-Visualisierung in OpenPlan3D: derselbe Grundriss, gerendert mit realistischen Texturen, Möbeln und Beleuchtung`,
			view3dCaption: `Gerenderte 3D-Ansicht mit Texturen und Möbeln`
		},
		groups: {
			drawing: {
				title: `2D-Grundrisse zeichnen`,
				desc: `Zeichnen Sie exakte Grundrisse ganz intuitiv per Klicken und Ziehen. Auch komplexe Aufteilungen mit vielen Räumen entstehen in Minuten.`,
				alt: `Oberfläche zum Zeichnen von 2D-Grundrissen mit Wänden, Räumen, Türen, Fenstern und Maßangaben in imperialen Einheiten`,
				bullets: [
					`Wände per Klick setzen, Ecken rasten automatisch ein`,
					`Türen und Fenster in frei wählbaren Größen`,
					`Orthogonales und freies Zeichnen`,
					`Rückgängig/Wiederholen mit vollständigem Verlauf`,
					`Einrasten am Raster für pixelgenaue Grundrisse`
				]
			},
			view3d: {
				title: `3D-Visualisierung`,
				desc: `Erleben Sie, wie Ihr Grundriss in einer Echtzeit-3D-Ansicht lebendig wird. Mit der intuitiven Orbit-Steuerung bewegen Sie sich durch Ihren Entwurf.`,
				alt: `Gerenderte 3D-Visualisierung eines Grundrisses mit Möbeln, Texturen und realistischer Beleuchtung`,
				bullets: [
					`Sofortige Umwandlung von 2D in 3D`,
					`Kamera drehen, verschieben und zoomen`,
					`Fotorealistische Wand- und Bodentexturen`,
					`Dynamisches Licht und Schatten`,
					`Mit einem Klick zwischen 2D und 3D wechseln`
				]
			},
			furniture: {
				title: `Über 140 Möbelmodelle`,
				desc: `Richten Sie Ihre Räume mit einer wachsenden Bibliothek von 3D-Möbeln ein, sortiert nach Raumtyp.`,
				bullets: [
					`Möbel für Wohnzimmer, Schlafzimmer, Küche, Badezimmer und Arbeitszimmer`,
					`Platzieren per Drag & Drop`,
					`Frei skalieren und drehen`,
					`Maßstabsgetreue, reale Abmessungen`,
					`Modelle erscheinen in der 2D- und der 3D-Ansicht`
				]
			},
			roomplan: {
				title: `Import von Apple RoomPlan & LiDAR`,
				desc: `Scannen Sie Ihren echten Raum mit Apple RoomPlan auf dem iPhone oder iPad und importieren Sie das Ergebnis direkt in den Editor. Der LiDAR-Sensor Ihres Geräts sorgt für eine präzise Raumerfassung.`,
				bullets: [
					`RoomPlan-JSON-Dateien direkt importieren`,
					`Automatische Erkennung von Wänden, Türen und Fenstern`,
					`Gescannte Räume wie jeden anderen Grundriss bearbeiten`,
					`LiDAR-Präzision von Ihrem iPhone oder iPad`,
					`Kein manuelles Ausmessen nötig`
				]
			},
			mesh: {
				title: `Import von 3D-Modellen (GLB/glTF)`,
				desc: `Importieren Sie eigene 3D-Modelle im Format GLB oder glTF. Ergänzen Sie Ihre Grundrisse um individuelle Möbel, Bauelemente oder beliebige 3D-Objekte.`,
				bullets: [
					`Unterstützung der Standardformate GLB und glTF`,
					`Eigene Möbel und Einbauten importieren`,
					`Importierte Modelle platzieren, drehen und skalieren`,
					`Modelle erscheinen in der 2D- und der 3D-Ansicht`
				]
			},
			units: {
				title: `Imperiale & metrische Einheiten`,
				desc: `Arbeiten Sie im Maßsystem Ihrer Wahl. Beim Umschalten werden alle Maße sofort aktualisiert.`,
				bullets: [
					`Fuß/Zoll und Meter/Zentimeter`,
					`Live-Maßangaben an den Wänden`,
					`Einheiten jederzeit umschalten`,
					`Gleichbleibende Genauigkeit in allen Formaten`
				]
			},
			export: {
				title: `Export in viele Formate`,
				desc: `Exportieren Sie Ihre Grundrisse im passenden Format – zum Drucken, zum Teilen oder zum Weiterbearbeiten in CAD-Programmen.`,
				bullets: [
					`PNG – hochauflösende Rastergrafiken`,
					`SVG – skalierbare Vektorgrafiken`,
					`DXF – AutoCAD-kompatibles Format`,
					`PDF – druckfertige Dokumente`,
					`JSON – alle Grundrissdaten zur Sicherung oder Weitergabe`
				]
			},
			floors: {
				title: `Mehrere Geschosse`,
				desc: `Planen Sie mehrgeschossige Gebäude mit eigenständigen Grundrissen, die eine gemeinsame Grundfläche teilen.`,
				bullets: [`Mehrere Geschosse anlegen und verwalten`, `Grundrisse zwischen Geschossen kopieren`, `Sofort zwischen Geschossen wechseln`]
			},
			textures: {
				title: `Echte Fototexturen`,
				desc: `Versehen Sie Wände, Böden und Oberflächen mit realistischen Materialien. Wählen Sie aus Holz, Fliesen, Teppich, Beton und mehr.`,
				bullets: [`Sorgfältig ausgewählte Texturbibliothek`, `Pro Raum oder pro Fläche anwenden`, `Realistische Darstellung in der 3D-Ansicht`]
			},
			free: {
				title: `Für immer kostenlos & Open Source`,
				desc: `OpenPlan3D ist völlig kostenlos – ohne Premium-Stufe, ohne Bezahlschranken und ohne Registrierung. Der Quellcode ist offen auf GitHub einsehbar.`,
				bullets: [
					`Keine versteckten Kosten oder Premium-Funktionen`,
					`Kein Konto und keine Registrierung erforderlich`,
					`Open Source auf GitHub – einsehen und mitwirken`,
					`Von der Community vorangetrieben`
				]
			}
		},
		cta: {
			title: `Überzeugen Sie sich selbst`,
			body: `Testen Sie jede Funktion kostenlos – ohne Konto. Und alles ist Open Source.`,
			// SHORT: buttons
			editor: `Gratis-Editor öffnen`,
			source: `Quellcode auf GitHub`
		}
	},

	// ---------------------------------------------------------------------------------------
	// iPhone app page  /capture
	// The screenshots stay in English. Their alt texts describe them for people who cannot see
	// them; names of on-screen buttons may stay in English there.
	// ---------------------------------------------------------------------------------------
	capture: {
		meta: {
			title: `Kostenloser LiDAR-Grundriss-Scanner fürs iPhone | OpenPlan3D Capture`,
			description: `OpenPlan3D Capture ist eine kostenlose Open-Source-App für das iPhone, die Räume per LiDAR (Apple RoomPlan) scannt und daraus bearbeitbare Grundrisse macht. Wände anpassen, in 3D ansehen und als PNG, SVG, DXF, PDF oder USDZ exportieren – ohne Konto, Ihre Scans bleiben auf Ihrem Gerät.`,
			shareTitle: `OpenPlan3D Capture – Grundrisse mit iPhone-LiDAR scannen`,
			shareDescription: `Kostenlose Open-Source-App für das iPhone, die Räume per LiDAR scannt und daraus bearbeitbare Grundrisse macht. Ohne Konto – Ihre Scans bleiben auf Ihrem Gerät.`
		},
		hero: {
			title: `Raum scannen.<br>Fertig ist der <hl>Grundriss.</hl>`,
			sub: `Richten Sie Ihr iPhone auf einen Raum, und OpenPlan3D Capture erstellt in Sekunden einen bearbeitbaren Grundriss – Wände, Türen, Fenster und Möbel erkennt LiDAR automatisch. Kostenlos, Open Source, ohne Konto. Ihre Scans bleiben auf Ihrem Gerät.`,
			// SHORT: button
			github: `Auf GitHub ansehen`,
			requires: `Erfordert ein iPhone oder iPad Pro mit LiDAR-Sensor. Basiert auf Apple RoomPlan.`,
			imageAlt: `Startbildschirm der App OpenPlan3D Capture mit der Schaltfläche „Start Scanning“ und den letzten Raumscans als Grundriss-Vorschaubilder`
		},
		gallery: {
			title: `Vom Scan zum Grundriss mit wenigen Fingertipps`,
			lead: `Scannen, verfeinern und exportieren – alles auf dem Smartphone. Und wenn Sie mehr Platz zum Arbeiten brauchen, öffnen Sie den kompletten Grundriss in OpenPlan3D.`,
			alts: {
				welcome: `Willkommensbildschirm von OpenPlan3D Capture: kostenlos, Open Source, ohne Konto, mit der Schaltfläche „Start Scanning“`,
				home: `Startbildschirm von OpenPlan3D Capture mit den letzten Raumscans als Grundriss-Vorschaubilder`,
				editor: `Bearbeiten eines Grundrisses in OpenPlan3D Capture – ein Wandgriff wird gezogen, die Maßangabe zeigt live 2,10 m`,
				view3d: `3D-Ansicht einer gescannten Wohnung in OpenPlan3D Capture mit Räumen, Wänden und Möbeln`,
				export: `Exportbildschirm von OpenPlan3D Capture mit PNG, SVG, DXF, PDF und USDZ sowie „Open in OpenPlan3D“`
			}
		},
		groups: {
			scan: {
				title: `LiDAR-Raumerfassung mit RoomPlan`,
				desc: `Gehen Sie mit Ihrem iPhone durch den Raum, und OpenPlan3D Capture erstellt den Grundriss währenddessen. Apple RoomPlan erkennt Wände, Türen, Fenster und Möbel automatisch – ganz ohne Ausmessen.`,
				alt: `Startbildschirm von OpenPlan3D Capture mit „Start Scanning“ und den letzten Scans: Living Room, Kitchen, Office`,
				bullets: [
					`Automatische Erkennung von Wänden, Türen und Fenstern`,
					`Möbel werden erkannt und für Sie platziert`,
					`Genaue reale Maße dank LiDAR`,
					`Eine Bibliothek aller Räume, die Sie scannen`
				]
			},
			edit: {
				title: `Jede Wand im Feinschliff`,
				desc: `Ein Scan ist der Anfang, nicht das Ende. Ziehen Sie Wandgriffe mit Live-Maßen, teilen Sie Wände und setzen Sie Türen und Fenster genau dorthin, wo Sie sie haben möchten.`,
				alt: `Wandbearbeitung in OpenPlan3D Capture mit hervorgehobener Innenwand und der Maßangabe 2,10 m`,
				bullets: [
					`Griffe ziehen, Maße live auf dem Bildschirm`,
					`Wände, Türen und Fenster hinzufügen und bearbeiten`,
					`Wände mit einem Tippen teilen oder löschen`,
					`Rückgängig und Wiederholen beim Verfeinern`
				]
			},
			view3d: {
				title: `Sofort in 3D sehen`,
				desc: `Wechseln Sie vom Grundriss zu einem Echtzeit-3D-Modell des Raums. Wände, Türen, Fenster und Möbel erscheinen automatisch – drehen Sie das Modell und betrachten Sie es aus jedem Blickwinkel.`,
				alt: `3D-Ansicht einer Beispielwohnung in OpenPlan3D Capture mit beschriftetem Wohn- und Schlafbereich`,
				bullets: [
					`Mit einem Tippen zwischen 2D-Grundriss und 3D wechseln`,
					`Möbel und Einbauten in 3D`,
					`Ziehen zum Drehen und Erkunden`,
					`Fläche jedes Raums automatisch berechnet`
				]
			},
			export: {
				title: `In OpenPlan3D öffnen oder beliebig exportieren`,
				desc: `Schicken Sie Ihren Scan direkt an den Web-Editor von OpenPlan3D und planen Sie weiter, oder exportieren Sie eine Datei, die Sie überall verwenden können – ohne Konto.`,
				alt: `Exportoptionen in OpenPlan3D Capture: PNG, SVG, DXF, PDF, USDZ und „Open in OpenPlan3D“`,
				bullets: [
					`Mit einem Tippen an den Web-Editor von OpenPlan3D übergeben`,
					`Export als PNG, SVG, DXF, PDF oder USDZ`,
					`USDZ für AR und Apple Quick Look`,
					`Dateien werden direkt auf Ihrem Gerät gespeichert`
				]
			},
			privacy: {
				title: `Kostenlos, Open Source und privat`,
				desc: `Alles passiert auf Ihrem Smartphone. Sie müssen kein Konto anlegen, und nichts wird in eine Cloud hochgeladen – Ihre Scans bleiben auf Ihrem Gerät, sofern Sie sie nicht selbst exportieren oder teilen.`,
				alt: `Einführungsbildschirm von OpenPlan3D Capture, der „kostenlos, Open Source, ohne Konto“ hervorhebt`,
				bullets: [
					`Keine Registrierung, keine Bezahlschranke – völlig kostenlos`,
					`Scans bleiben standardmäßig auf Ihrem Gerät`,
					`Open Source wie der Rest von OpenPlan3D`,
					`Keine Werbung und kein Tracking Ihrer Entwürfe`
				]
			}
		},
		steps: {
			title: `Drei Schritte, kein Maßband`,
			scan: {
				title: `Scannen`,
				desc: `Gehen Sie mit Ihrem iPhone durch den Raum. LiDAR erfasst Wände, Öffnungen und Möbel automatisch.`
			},
			refine: {
				title: `Verfeinern`,
				desc: `Passen Sie Wände mit Live-Maßen an, korrigieren Sie Türen und Fenster und prüfen Sie die Aufteilung in 2D oder 3D.`
			},
			export: {
				title: `Exportieren oder öffnen`,
				desc: `Schicken Sie den Grundriss an den OpenPlan3D-Editor und planen Sie weiter, oder exportieren Sie ihn als PNG, SVG, DXF, PDF oder USDZ.`
			}
		},
		cta: {
			title: `Ihr nächster Grundriss beginnt auf dem iPhone`,
			body: `Laden Sie OpenPlan3D im App Store, um Ihre Räume zu scannen und zu verfeinern, oder legen Sie direkt im kostenlosen Web-Editor los.`,
			// SHORT: buttons
			editor: `Web-Editor öffnen`,
			github: `Auf GitHub ansehen`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Alternatives page  /alternatives
	// Factual and non-disparaging: keep the claims exactly as strong as in English.
	// ---------------------------------------------------------------------------------------
	alternatives: {
		meta: {
			title: `Kostenlose Grundriss-Software – Alternativen zu magicplan, RoomSketcher & Co. | OpenPlan3D`,
			description: `OpenPlan3D ist eine kostenlose Open-Source-Alternative zu kostenpflichtigen Grundriss-Apps wie magicplan, RoomSketcher, Floorplanner, Planner 5D und SketchUp. Vergleichen Sie Funktionen, Preise, Wasserzeichen, Scannen mit iPhone-LiDAR und DXF-Export.`,
			shareTitle: `Kostenlose Alternative zu magicplan, RoomSketcher, Floorplanner & SketchUp | OpenPlan3D`,
			shareDescription: `Ein kostenloser Open-Source-Grundriss-Editor ohne Abo, ohne Wasserzeichen und ohne Konto. Vergleichen Sie OpenPlan3D mit den bekannten kostenpflichtigen Apps.`,
			twitterTitle: `Kostenlose Alternative zu magicplan, RoomSketcher, Floorplanner & SketchUp`,
			twitterDescription: `Ein kostenloser Open-Source-Grundriss-Editor ohne Abo, ohne Wasserzeichen und ohne Konto.`
		},
		hero: {
			pill: `Kostenlos & Open Source · kein Abo, keine Wasserzeichen`,
			title: `Die kostenlose Alternative zu kostenpflichtigen Grundriss-Apps`,
			sub: `magicplan, RoomSketcher, Floorplanner, Planner 5D und SketchUp machen allesamt Exporte, das Entfernen von Wasserzeichen oder CAD-Formate von einem Abo abhängig. OpenPlan3D bietet Ihnen 2D-Zeichnung, 3D-Visualisierung, Scannen mit iPhone-LiDAR und DXF-Export – kostenlos und Open Source.`
		},
		table: {
			eyebrow: `Direkt im Vergleich`,
			title: `So schneidet OpenPlan3D ab`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `Basierend auf den öffentlich angegebenen Funktionen und Preisen der Produkte (Stand: {date}). Tarife und Funktionen der Mitbewerber ändern sich – aktuelle Details finden Sie auf deren eigenen Websites.`
		},
		more: {
			title: `Auch eine Alternative zu`,
			body: `Sie vergleichen noch? OpenPlan3D ist eine kostenlose Open-Source-Alternative, die viele auch anderen Grundriss- und Wohnraumplanern gegenüberstellen, darunter:`
		},
		vs: {
			eyebrow: `Die Alternativen im Einzelnen`,
			title: `Was Sie mit OpenPlan3D kostenlos bekommen`,
			// {name} is a competitor's product name
			heading: `OpenPlan3D vs. {name}`,
			items: {
				magicplan: {
					what: `Eine kostenpflichtige App für den Einsatz vor Ort mit Abrechnung pro Projekt, beliebt für Raumscans per LiDAR/AR auf dem iPhone.`,
					angle: `Auch OpenPlan3D Capture scannt Räume mit iPhone-LiDAR und Apple RoomPlan – kostenlos, ohne Gebühren pro Projekt und ohne Konto. Öffnen Sie den Scan im Editor und exportieren Sie DXF, PDF oder SVG ohne Kosten.`
				},
				roomsketcher: {
					what: `Ein Freemium-Tool für 2D/3D-Grundrisse, dessen kostenlose Stufe 3D-Ausgaben mit Wasserzeichen versieht und pro Grundriss-Rendering Gebühren berechnet.`,
					angle: `OpenPlan3D exportiert 2D und 3D kostenlos, ohne Wasserzeichen und ohne Gebühren pro Rendering, und der gesamte Editor ist Open Source.`
				},
				floorplanner: {
					what: `Ein Freemium-Planer, dessen kostenloser Tarif die Zahl der Projekte begrenzt und Bilder nur in niedriger Auflösung, mit Wasserzeichen und ohne DXF oder DWG exportiert.`,
					angle: `OpenPlan3D bietet Ihnen unbegrenzt viele Grundrisse, Exporte in voller Auflösung und kostenloses DXF für CAD – ohne Credits oder Abo.`
				},
				planner5d: {
					what: `Eine Freemium-App für die Wohnraumplanung, die kostenlose Renderings mit Wasserzeichen versieht und den Möbelkatalog einschränkt.`,
					angle: `OpenPlan3D hat keine Wasserzeichen, über 140 kostenlose Möbelmodelle plus GLB/glTF-Import und offenen Quellcode.`
				},
				sketchup: {
					what: `Ein universeller 3D-Modellierer; die kostenlose Webversion sperrt CAD-Import und -Export (DWG/DXF) sowie die kommerzielle Nutzung, und SketchUp Pro ist ein kostenpflichtiges Abo.`,
					angle: `OpenPlan3D ist speziell für Grundrisse gemacht, läuft kostenlos im Browser und exportiert DXF für CAD ohne Pro-Tarif.`
				}
			}
		},
		faq: {
			title: `Fragen zu kostenlosen Alternativen`,
			items: {
				magicplan: {
					q: `Was ist die beste kostenlose Alternative zu magicplan?`,
					a: `OpenPlan3D ist eine kostenlose Open-Source-Alternative zu magicplan. Die Begleit-App OpenPlan3D Capture scannt Räume – wie magicplan – mit iPhone-LiDAR und Apple RoomPlan, aber ohne Gebühren pro Projekt, ohne Abo und ohne Konto.`
				},
				watermarks: {
					q: `Gibt es ein kostenloses Grundriss-Tool ohne Wasserzeichen?`,
					a: `Ja. OpenPlan3D exportiert Grundrisse als PNG, SVG, DXF und PDF ohne Wasserzeichen und ohne kostenpflichtige Stufe – anders als die kostenlosen Tarife von RoomSketcher, Floorplanner und Planner 5D.`
				},
				dxf: {
					q: `Welche kostenlose Grundriss-Software kann DXF für AutoCAD exportieren?`,
					a: `OpenPlan3D exportiert DXF kostenlos. Die meisten Alternativen – darunter Floorplanner und SketchUp – bieten den Export als DXF oder DWG nur in einem kostenpflichtigen Tarif an.`
				}
			}
		},
		cta: {
			title: `Jetzt kostenlos umsteigen – ohne Konto`,
			body: `Öffnen Sie den Editor im Browser und legen Sie sofort los.`,
			// SHORT: button
			features: `Alle Funktionen ansehen`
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
			title: `Hilfe: Geschosse, Treppen & 3D-Ansicht | OpenPlan3D`,
			description: `So sehen Sie in OpenPlan3D in 3D in Ihre Räume hinein, scannen und kombinieren mehrere Geschosse, legen die Höhenlage für Keller und Split-Level fest und fügen Treppen, Podeste und Treppenöffnungen hinzu.`,
			shareTitle: `OpenPlan3D-Hilfe: Geschosse, Treppen & 3D-Ansicht`,
			shareDescription: `Schritt-für-Schritt-Antworten zu mehrgeschossigen Häusern, Kellern, Split-Level, Treppen und der 3D-Ansicht.`
		},
		hero: {
			pill: `Hilfe & FAQ`,
			title: `Geschosse, Treppen und die 3D-Ansicht`,
			sub: `Schritt-für-Schritt-Antworten: wie Sie in 3D in Ihre Räume hineinsehen, mehrere Geschosse in einem Grundriss anlegen und sie mit Treppen verbinden.`
		},
		// Accessible name of the table of contents
		toc: `Auf dieser Seite`,
		sections: {
			'3d-view': `In 3D in Ihre Räume hineinsehen`,
			floors: `Häuser mit mehreren Geschossen`,
			stairs: `Treppen`
		},
		answers: {
			ceiling: {
				q: `Warum verdeckt in der 3D-Ansicht eine Decke die Sicht?`,
				a: `Scans und 3D-Ansichten von OpenPlan3D haben keine Decke: Die Räume sind wie bei einem Puppenhaus nach oben offen, sodass Sie direkt von oben hineinsehen können. Verdeckt trotzdem eine Decke Ihre Räume, sehen Sie sich höchstwahrscheinlich ein 3D-Mesh aus einer anderen Scan-App an, oder über dem gewünschten Geschoss wird ein weiteres Geschoss dargestellt.`,
				body: [
					{
						p: `Scans mit der iPhone-App von OpenPlan3D erfassen Wände, Türen, Fenster und Möbel, aber nicht die Decke. Beide 3D-Ansichten zeigen Ihre Räume wie ein Puppenhaus nach oben offen:`
					},
					{
						ul: [
							`<b>Auf dem iPhone:</b> Wechseln Sie in der Prüfansicht des Scans zu 3D und ziehen Sie nach oben, um die Ansicht zu kippen und von oben in die Räume zu blicken.`,
							`<b>Im Web-Editor:</b> Klicken Sie oben auf <b>3D</b>, ziehen Sie dann, um die Ansicht zu drehen, und scrollen Sie zum Zoomen. Die Schaltfläche <b>{ui.topDownView}</b> (oben rechts in der 3D-Ansicht) zeigt alles senkrecht von oben, und mit <b>{ui.wallsTransparent}</b> sehen Sie durch die Wände hindurch.`
						]
					},
					{ p: `Wenn Ihre Räume dann immer noch verdeckt sind, liegt es meist an einem dieser Punkte:` },
					{
						ul: [
							`<b>Ein anderes Geschoss liegt darüber.</b> Ist <b>{ui.allFloorsStacked}</b> aktiviert, werden auch die Geschosse über dem bearbeiteten dargestellt, und steht <b>{ui.otherFloors}</b> auf <b>{ui.solid}</b>, verdecken sie es. Stellen Sie „{ui.otherFloors}“ auf <b>{ui.translucent}</b> um oder wechseln Sie zurück zu <b>{ui.activeFloorOnly}</b>.`,
							`<b>Es ist ein Mesh-Scan aus einer anderen App.</b> Apps, die ein texturiertes 3D-Mesh aufnehmen, erfassen alles, was die Kamera gesehen hat, auch die Decke, und OpenPlan3D kann aus einem importierten 3D-Modell keine Decke herausschneiden. Scannen Sie die Räume stattdessen in der OpenPlan3D-App mit <b>{ios.startScanning}</b>, oder entfernen Sie die Decke in der App, mit der das Mesh erstellt wurde.`,
							`<b>Die Kamera befindet sich in einem Raum.</b> Wenn Sie so weit hineinzoomen, dass die Kamera unter Deckenhöhe liegt, sehen Sie die Decke des Raums von unten. Zoomen Sie heraus oder verwenden Sie „{ui.topDownView}“.`
						]
					}
				]
			},
			'scan-floors': {
				q: `Kann ich ein Haus mit mehreren Geschossen scannen, oder brauche ich getrennte Projekte?`,
				a: `Scannen Sie jedes Geschoss auf dem iPhone als eigenen Scan. Jeder Scan ergibt für sich einen 2D-Grundriss; um das ganze Haus in 3D zu sehen, fügen Sie die Scans im Web-Editor als Geschosse eines Grundrisses zusammen.`,
				body: [
					{
						p: `Die iPhone-App scannt jeweils ein Geschoss: Gehen Sie ein Geschoss ab, tippen Sie auf „{ios.finish}“ und starten Sie dann einen neuen Scan für das nächste Geschoss. Die Treppe müssen Sie nicht scannen.`
					},
					{
						ul: [
							`<b>Einzelne Scans</b> genügen, wenn Sie für jedes Geschoss einen 2D-Grundriss brauchen.`,
							`<b>Ein Grundriss mit mehreren Geschossen</b> ergibt ein 3D-Modell des ganzen Hauses, mit jedem Geschoss auf seiner tatsächlichen Höhe und Treppen dazwischen. Sie erstellen ihn im Web-Editor, wie in der nächsten Antwort beschrieben.`
						]
					}
				]
			},
			'combine-scans': {
				q: `Wie füge ich Scans verschiedener Geschosse zu einem Grundriss zusammen?`,
				a: `Öffnen Sie den Scan eines Geschosses im Web-Editor, fügen Sie für jedes weitere Geschoss eines darüber oder darunter hinzu und importieren Sie dann jeden weiteren Scan mit „{ui.importRoomPlan}“ → „{ui.addToThisPlan}“ in sein Geschoss.`,
				body: [
					{
						ol: [
							`<b>Öffnen Sie den Scan eines Geschosses</b>, etwa der Hauptebene, mit <b>{ios.sendToOpenPlan3D}</b> auf dem iPhone im Web-Editor. Er wird zum Geschoss „{ui.groundFloor}“ des Grundrisses.`,
							`<b>Fügen Sie die anderen Geschosse hinzu.</b> Klicken Sie oben im Editor neben dem Geschossnamen auf <b>+</b>. Wählen Sie <b>{ui.emptyFloor}</b> unter <b>{ui.addTopFloor}</b> für jedes Geschoss darüber oder unter <b>{ui.addFloorBelow}</b> für jedes Geschoss darunter, etwa einen Keller. Um einem Geschoss einen eigenen Namen zu geben, klicken Sie auf den Stift neben dem Geschossnamen.`,
							`<b>Exportieren Sie die anderen Scans auf dem iPhone.</b> Tippen Sie beim Scan jedes weiteren Geschosses in der Prüfansicht auf <b>{ios.export}</b>, wählen Sie <b>{ios.exportEditablePlan}</b> und speichern Sie die Datei oder senden Sie sie per AirDrop an Ihren Computer.`,
							`<b>Importieren Sie jeden Scan in sein Geschoss.</b> Klicken Sie im Bereich „{ui.build}“ des Editors auf <b>{ui.importRoomPlan}</b> und wählen Sie die Datei aus. Wählen Sie <b>{ui.addToThisPlan}</b>, legen Sie unter <b>{ui.floor}</b> das passende Geschoss fest und klicken Sie auf <b>{ui.import}</b>.`,
							`<b>Richten Sie den Scan aus.</b> Er ist nach dem Import bereits ausgewählt; ziehen oder drehen Sie ihn also an die richtige Stelle. Um dabei das Geschoss darunter zur Orientierung zu sehen, öffnen Sie unten im 2D-Grundriss <b>{ui.layers}</b> und aktivieren Sie <b>{ui.floorBelow}</b>.`,
							`<b>Legen Sie die Höhenlage jedes Geschosses fest</b>, wie weiter unten beschrieben.`
						]
					},
					{
						p: `Landet ein Scan im falschen Geschoss, <link-move-to-floor>verschieben Sie ihn</link-move-to-floor>, statt ihn erneut zu importieren.`
					}
				]
			},
			'move-to-floor': {
				q: `Wie verschiebe ich Wände oder Möbel in ein anderes Geschoss?`,
				a: `Wählen Sie aus, was Sie verschieben möchten, klicken Sie in der Symbolleiste über der Auswahl auf die Schaltfläche mit dem Ebenen-Symbol und wählen Sie den Eintrag „{ui.moveTo} …“ für das Zielgeschoss. Alles behält seine Position, und Wände nehmen ihre Türen und Fenster mit.`,
				body: [
					{
						ol: [
							`<b>Auswählen:</b> Klicken Sie auf ein Element, ziehen Sie einen Rahmen um mehrere Elemente oder drücken Sie Ctrl+A (⌘A auf dem Mac), um alles im Geschoss auszuwählen. Ein gerade importierter Scan ist bereits ausgewählt.`,
							`<b>Verschieben:</b> Klicken Sie in der Symbolleiste über der Auswahl auf die Schaltfläche mit dem Ebenen-Symbol und wählen Sie den Eintrag <b>{ui.moveTo} …</b> für das gewünschte Geschoss. Der Editor wechselt in dieses Geschoss, und die verschobenen Elemente bleiben ausgewählt.`
						]
					},
					{
						p: `Alles behält seine genaue Position, sodass die Wände mit den Geschossen darüber und darunter in einer Flucht bleiben:`
					},
					{
						ul: [
							`<b>Wände</b> nehmen ihre Türen und Fenster mit.`,
							`<b>Ein benannter Raum</b> wird mitverschoben, wenn alle seine Wände verschoben werden.`,
							`<b>Rückgängig</b> stellt alles in einem Schritt wieder her.`
						]
					},
					{ p: `Die Schaltfläche erscheint nur, wenn der Grundriss mehr als ein Geschoss hat.` }
				]
			},
			'floor-heights': {
				q: `Wie lege ich die Höhenlage der Geschosse fest oder füge einen Keller hinzu?`,
				a: `Öffnen Sie „{ui.settings}“, dann den Tab „{ui.project}“, und geben Sie unter „{ui.floorElevations}“ die Höhenlage jedes Geschosses in Zentimetern ein. Mit negativen Werten liegt ein Geschoss unter dem Gelände.`,
				body: [
					{
						p: `Klicken Sie oben im Editor auf das Zahnradsymbol, um <b>{ui.settings}</b> zu öffnen, und dann auf den Tab <b>{ui.project}</b>. Geben Sie unter <b>{ui.floorElevations}</b> für jedes Geschoss die Höhe über dem Gelände in Zentimetern ein (1 ft ≈ 30,5 cm). Neue Geschosse liegen zunächst 300 cm auseinander.`
					},
					{
						ul: [
							`<b>Ein Keller</b>, den Sie mit <b>{ui.addFloorBelow}</b> hinzufügen, liegt zunächst 300 cm unter dem untersten Geschoss, unter einem Erdgeschoss auf 0 also bei −300. Ändern Sie den Wert auf Ihre tatsächliche Tiefe, zum Beispiel −280.`,
							`<b>Geschosse behalten ihre Reihenfolge:</b> „{ui.addFloorBelow}“ fügt ein Geschoss unter dem untersten ein, „{ui.addTopFloor}“ eines über dem obersten. Achten Sie darauf, dass jedes Geschoss höher liegt als das darunter.`,
							`<b>So messen Sie am einfachsten:</b> Zählen Sie die Stufen zwischen zwei Geschossen und multiplizieren Sie ihre Anzahl mit der Stufenhöhe. Die liegt meist bei etwa 18 cm (7 in), 15 Stufen ergeben also etwa 270 cm.`
						]
					}
				]
			},
			'split-level': {
				q: `Wie bilde ich ein Split-Level-Haus oder einen Eingang zwischen zwei Geschossen ab?`,
				a: `Legen Sie die Zwischenebene als eigenes Geschoss an, mit einer Höhenlage zwischen den Geschossen darüber und darunter, und fügen Sie dann von dort eine Treppe nach oben und eine nach unten hinzu.`,
				body: [
					{
						p: `Behandeln Sie jede Ebene, auf der man stehen kann, als eigenes Geschoss, und benennen Sie jedes über den Stift neben dem Geschossnamen. Ein Souterrain, ein Eingang auf halber Höhe und ein Wohnbereich darüber werden zum Beispiel zu drei Geschossen:`
					},
					{
						ul: [
							`<b>Souterrain:</b> auf Höhenlage 0.`,
							`<b>Eingang:</b> auf etwa 140 cm, oder dort, wo Ihre Stufen es ergeben.`,
							`<b>Obergeschoss:</b> auf etwa 280 cm.`
						]
					},
					{
						p: `Eine kleine Ebene wie ein Eingang kann nur aus ihren eigenen Wänden bestehen. Fügen Sie im Eingangsgeschoss eine Treppe mit der Richtung <b>{ui.up}</b> zum Wohnbereich und eine mit der Richtung <b>{ui.down}</b> zum Souterrain hinzu. Jede Treppe reicht automatisch bis zu dem Geschoss, zu dem sie führt (siehe nächster Abschnitt).`
					}
				]
			},
			'add-stairs': {
				q: `Wie füge ich Treppen zwischen Geschossen hinzu?`,
				a: `Wählen Sie im Bereich „{ui.build}“ die Option „{ui.addStairs}“ und klicken Sie in den Grundriss. Legen Sie unter „{ui.stairProperties}“ Form, Anzahl der Steigungen und Richtung fest. Eine Treppe mit der Richtung „{ui.up}“ führt zum Geschoss darüber, eine mit „{ui.down}“ zum Geschoss darunter – ganz gleich, auf welcher Höhe diese Geschosse liegen.`,
				body: [
					{
						ol: [
							`<b>Platzieren:</b> Wählen Sie im Bereich „{ui.build}“ die Option <b>{ui.addStairs}</b> und klicken Sie im Grundriss auf die Stelle, an der die Treppe beginnt.`,
							`<b>Einrichten:</b> Wählen Sie die Treppe aus, um <b>{ui.stairProperties}</b> zu öffnen. Wählen Sie die Form (<b>{ui.straight}</b>, <b>{ui.lShaped}</b>, <b>{ui.uShaped}</b> oder <b>{ui.spiral}</b>), legen Sie unter <b>{ui.risers}</b> die Anzahl fest, und ziehen und drehen Sie die Treppe dann an ihren Platz.`,
							`<b>Richtung wählen:</b> Eine Treppe mit der Richtung <b>{ui.up}</b> führt von ihrem Geschoss hinauf zum nächsthöheren Geschoss, eine mit <b>{ui.down}</b> von ihrem Geschoss hinab zum Geschoss darunter. Eine Höhe geben Sie nicht an: Die Treppe überbrückt den Abstand zwischen den Höhenlagen der beiden Geschosse.`
						]
					},
					{
						p: `Jeden Treppenlauf brauchen Sie nur einmal, im Geschoss an einem seiner beiden Enden. Ist er in Ihren Grundrissen in beiden Geschossen eingezeichnet („{ui.up}“ unten, „{ui.down}“ oben, an derselben Stelle), fügen sich die beiden in 3D zu einem Treppenlauf zusammen.`
					}
				]
			},
			landings: {
				q: `Können Treppen ein Podest haben?`,
				a: `L- und U-förmige Treppen haben dort, wo sie abknicken, ein Podest. Für ein Podest, von dem man weitergehen kann, etwa einen Split-Level-Eingang, legen Sie diese Ebene als eigenes Geschoss an.`,
				body: [
					{
						ul: [
							`<b>Ein Podest dort, wo die Treppe abknickt:</b> Wählen Sie unter „{ui.stairProperties}“ <b>{ui.lShaped}</b> oder <b>{ui.uShaped}</b>. Das Podest ist Teil der Treppe.`,
							`<b>Ein Podest, von dem man weitergehen kann</b>, etwa ein Eingang oder eine halbe Ebene zwischen zwei Geschossen: Legen Sie es als eigenes Geschoss mit eigener Höhenlage an. Fügen Sie dann von dort eine Treppe hinauf zum Geschoss darüber und eine hinab zum Geschoss darunter hinzu, wie bei <link-split-level>Split-Level-Häusern</link-split-level>.`
						]
					}
				]
			},
			stairwell: {
				q: `Wie erstelle ich eine Treppenöffnung und sehe die Treppe zwischen den Geschossen in 3D?`,
				a: `Umschließen Sie die Öffnung im oberen Geschoss mit Wänden, wählen Sie diesen Raum aus und aktivieren Sie „{ui.openToFloorBelow}“. In 3D zeigt „{ui.allFloorsStacked}“ die Treppe zwischen den Geschossen, und „{ui.activeFloorOnly}“ zeigt die Treppe darunter durch die Öffnung.`,
				body: [
					{
						ol: [
							`<b>Öffnung umschließen:</b> Zeichnen Sie im oberen Geschoss Wände rund um die Öffnung über der Treppe. Verringern Sie ihre Höhe unter „{ui.wallProperties}“, wenn Sie statt raumhoher Wände ein Geländer möchten.`,
							`<b>Boden entfernen:</b> Klicken Sie in diesen Bereich, um den Raum auszuwählen, und aktivieren Sie <b>{ui.openToFloorBelow}</b>. Damit entfällt dort der Boden, und die Öffnung zählt nicht zur Fläche des Geschosses.`,
							{
								text: `<b>In 3D prüfen:</b> Klicken Sie oben rechts in der 3D-Ansicht auf die Schaltfläche mit dem Ebenen-Symbol.`,
								ul: [
									`<b>{ui.allFloorsStacked}</b> zeigt jedes Geschoss auf seiner Höhe, mit den Treppen dazwischen.`,
									`<b>{ui.activeFloorOnly}</b> zeigt das Geschoss, in dem Sie sich befinden, und Sie können trotzdem durch die Öffnung auf die Treppe darunter blicken.`
								]
							}
						]
					},
					{
						p: `Auf dem iPhone finden Sie dieselbe Einstellung in den Eigenschaften des Raums: <b>{ios.openToFloorBelow}</b>.`
					}
				]
			}
		},
		// <github> links to the issue tracker, <faq> to the FAQ on the home page
		more: `Kommen Sie nicht weiter? Fragen Sie auf <github>GitHub</github> nach oder lesen Sie die <faq>allgemeinen FAQ</faq>.`,
		cta: {
			title: `Probieren Sie es im Browser aus`,
			body: `Kostenlos, Open Source, ohne Registrierung.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// About page  /about
	// ---------------------------------------------------------------------------------------
	about: {
		meta: {
			title: `Über OpenPlan3D | Kostenlose Open-Source-Wohnraumplanung`,
			description: `OpenPlan3D ist ein kostenloser Open-Source-Grundriss-Editor von Laan Labs. Planen Sie Ihr Zuhause in 2D und 3D, auch mit LiDAR-Raumscans. Ohne Konto, ohne Bezahlschranken.`
		},
		hero: {
			// <hl> is shown in the accent colour
			title: `Über <hl>OpenPlan3D</hl>`,
			sub: `Werkzeuge für Grundrisse sollten kostenlos und schnell sein und überall funktionieren.`
		},
		vision: {
			title: `Die Vision`,
			p1: `OpenPlan3D entstand aus einer einfachen Idee: Jeder sollte Zugang zu einem leistungsfähigen, leicht bedienbaren Grundriss-Editor haben – ohne für teure Software zu bezahlen oder noch ein weiteres Konto anzulegen.`,
			p2: `Ob Sie Ihr Wohnzimmer umstellen, eine Renovierung planen oder ein neues Zuhause von Grund auf entwerfen: OpenPlan3D bietet Ihnen professionelle Werkzeuge direkt im Browser. Zeichnen Sie in 2D, visualisieren Sie in 3D, richten Sie mit echten Modellen ein und exportieren Sie in jedes Format, das Sie brauchen.`
		},
		free: {
			title: `Völlig kostenlos, ohne Haken`,
			p1: `OpenPlan3D ist <b>zu 100 % kostenlos</b>. Es gibt keine Premium-Stufe, keine Bezahlschranken, keine gesperrten Funktionen und keine Registrierung. Jede Funktion steht allen zur Verfügung, und zwar dauerhaft.`,
			p2: `Wir finden, dass Planungswerkzeuge für alle zugänglich sein sollten – ob Sie als Eigentümer Ideen skizzieren, als Studentin oder Student Innenarchitektur lernen oder als Profi Präsentationen für Ihre Kunden erstellen.`
		},
		openSource: {
			title: `Open Source`,
			body: `Der Grundriss-Editor ist vollständig Open Source und auf GitHub verfügbar. Beiträge, Feedback und Funktionswünsche aus der Community sind willkommen. Sehen Sie sich den Code an, forken Sie ihn, bauen Sie darauf auf.`,
			// {repo} is the repository name "theLodgeBots/open3dFloorplan"
			link: `Auf GitHub ansehen – {repo}`
		},
		builtBy: {
			title: `Entwickelt von Laan Labs`,
			p1: `Laan Labs ist ein kleines, unabhängiges Studio, das nützliche Werkzeuge für kreative Menschen entwickelt. Wir setzen auf Open-Source-Software und darauf, leistungsfähige Werkzeuge für alle zugänglich zu machen.`,
			p2: `OpenPlan3D basiert auf modernen Webtechnologien – SvelteKit, Three.js und viel Liebe zu den Details, auf die es ankommt.`
		},
		otherApps: {
			title: `Unsere anderen Apps`,
			body: `OpenPlan3D gehört zu einer Familie kostenloser Werkzeuge, die wir nach denselben Grundsätzen entwickeln – kein Abo, kein Konto und Open Source, wo immer es geht. OpenKitchen3D, OpenLandscape3D und OpenCatio3D tauschen Grundrisse direkt mit OpenPlan3D aus.`
		},
		cta: {
			title: `Fangen Sie noch heute an`,
			body: `Kostenlos, Open Source, ohne Registrierung. Einfach öffnen und loslegen.`,
			// SHORT: button
			source: `Quellcode ansehen`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Privacy policy  /privacy
	// A legal text: translate faithfully, without adding or dropping anything.
	// ---------------------------------------------------------------------------------------
	privacy: {
		meta: {
			title: `Datenschutzerklärung | OpenPlan3D`,
			description: `Datenschutzerklärung von OpenPlan3D. Erfahren Sie, welche Daten wir erheben (fast keine), wie wir sie verwenden und welche Rechte Sie haben. Keine Konten, kein Verkauf von Daten, kein Tracking über das Web hinweg.`,
			shareDescription: `Datenschutzerklärung von OpenPlan3D. Erfahren Sie, welche Daten wir erheben (fast keine), wie wir sie verwenden und welche Rechte Sie haben.`
		},
		// Shown only on the translated versions, not in English. <english> links to the English policy.
		authoritative: `Diese Übersetzung wird zur leichteren Verständlichkeit bereitgestellt. Maßgeblich ist die <english>englische Fassung</english> dieser Datenschutzerklärung.`,
		hero: {
			// <hl> is shown in the accent colour
			title: `Datenschutz<hl>erklärung</hl>`,
			sub: `Wir erheben so wenig wie möglich, verkaufen Ihre Daten nie und verlangen kein Konto. Hier die Einzelheiten.`,
			// {date} is a full date, already in your language ("July 16, 2026")
			updated: `Zuletzt aktualisiert: {date}`
		},
		short: {
			title: `Kurzfassung`,
			items: [
				`Sie benötigen kein Konto, um OpenPlan3D zu nutzen, und wir fragen keine personenbezogenen Daten ab.`,
				`Grundrisse, die Sie im Editor erstellen, werden in Ihrem eigenen Browser gespeichert, nicht auf unseren Servern. Eine Kopie wird nur hochgeladen, wenn Sie einen Plan teilen, und nur für begrenzte Zeit aufbewahrt.`,
				`Wir verwenden datenschutzfreundliche Analysewerkzeuge, um den Datenverkehr in aggregierter Form zu verstehen – niemals, um ein Profil von Ihnen zu erstellen.`,
				`Wir verkaufen Ihre Daten niemals und geben sie nicht zu Werbezwecken weiter.`
			]
		},
		who: {
			title: `Wer wir sind`,
			// <email> is a link to the address; keep the address as it is
			body: `Diese Website (<b>openplan3d.com</b>) und der Grundriss-Editor OpenPlan3D werden von Laan Labs („wir“, „uns“ oder „unser“) betrieben. Diese Erklärung beschreibt, wie wir mit Informationen umgehen, wenn Sie diese Website besuchen und unsere Werkzeuge nutzen. Bei Fragen erreichen Sie uns unter <email>labs@laan.com</email>.`
		},
		collect: {
			title: `Welche Informationen wir erheben`,
			intro: `OpenPlan3D ist so konzipiert, dass es ohne die Erhebung personenbezogener Daten funktioniert. Im Einzelnen:`,
			providedTitle: `Informationen, die Sie bereitstellen`,
			provided: `Wir verlangen kein Konto und betreiben auf dieser Website keine Formulare zur Registrierung, Anmeldung oder Kontaktaufnahme. Wenn Sie uns direkt eine E-Mail senden, erhalten wir Ihre E-Mail-Adresse und alles, was Sie in Ihre Nachricht aufnehmen, und verwenden dies ausschließlich, um Ihnen zu antworten.`,
			usageTitle: `Nutzungs- und Gerätedaten`,
			usage: `Wenn Sie die Website besuchen, verarbeiten unser Hosting-Anbieter und unsere Analysewerkzeuge automatisch übliche technische Informationen wie Ihre IP-Adresse, den Browsertyp, den Gerätetyp, die verweisende Seite und die von Ihnen aufgerufenen Seiten. Wir verwenden diese Informationen, um die Sicherheit der Website zu gewährleisten und die Nutzung in aggregierter Form zu verstehen. Wir verwenden sie nicht, um Sie persönlich zu identifizieren.`,
			plansTitle: `Grundrissdaten`,
			plans: `Entwürfe, Räume und Möbel, die Sie im Editor erstellen, werden lokal in Ihrem Browser gespeichert (zum Beispiel im lokalen Speicher, „Local Storage“) und nicht auf unsere Server hochgeladen, es sei denn, Sie teilen sie wie unten beschrieben. Exportierte Dateien (PNG, SVG, DXF, PDF) werden in Ihrem Browser erzeugt und direkt auf Ihrem Gerät gespeichert.`,
			sharedTitle: `Pläne, die Sie teilen`,
			sharedIntro: `Zwei Funktionen laden eine Kopie eines Plans auf unsere Server hoch. Keine davon läuft, ohne dass Sie sie starten:`,
			sharedItems: [
				`<b>Ein Link aus unseren Apps.</b> Wenn Sie in einer unserer Apps einen Link oder QR-Code anfordern, der einen Plan im Web-Editor öffnet, lädt die App den Plan ohne seine Fotos hoch. Jeder, der den Link hat, kann diese Kopie öffnen. Sie wird nach etwa einem Tag gelöscht.`,
				`<b>Mit Assistenten teilen.</b> Dabei werden der Plan, seine Notizen und, sofern Sie sie nicht abwählen, seine Fotos hochgeladen. Die Kopie lässt sich nur mit dem Freigabecode und dem Geheimnis lesen, die Ihnen angezeigt werden. Sie wird nach sieben Tagen gelöscht oder sofort, wenn Sie die Freigabe entfernen.`
			],
			sharedOutro: `Wenn Sie Freigabecode und Geheimnis einem KI-Assistenten geben, erhält dessen Anbieter den Plan gemäß seinen eigenen Datenschutzbestimmungen. Nach dem Löschen kann unser Speicheranbieter eine Kopie noch bis zu sieben weitere Tage wiederherstellbar aufbewahren, bevor sie endgültig entfernt wird.`
		},
		use: {
			title: `Wie wir Informationen verwenden`,
			intro: `Wir verwenden die oben beschriebenen begrenzten Informationen, um:`,
			items: [
				`die Website zu betreiben, zu warten und abzusichern;`,
				`den Datenverkehr in aggregierter Form zu verstehen und das Produkt zu verbessern;`,
				`technische Probleme zu diagnostizieren und Missbrauch zu verhindern;`,
				`auf Nachrichten zu antworten, die Sie uns senden.`
			],
			notSold: `Wir verkaufen Ihre personenbezogenen Daten <b>nicht</b> und verwenden sie weder für Werbung Dritter noch für websiteübergreifendes Tracking.`
		},
		cookies: {
			title: `Cookies & Analyse`,
			p1: `Wir bemühen uns, Tracking auf ein Minimum zu beschränken. Der Editor kann Browserspeicher (etwa den lokalen Speicher) nutzen, um Ihre Arbeit und Ihre Einstellungen auf Ihrem eigenen Gerät zu speichern – diese Daten bleiben in Ihrem Browser.`,
			p2: `Wir verwenden möglicherweise datenschutzfreundliche Analysewerkzeuge, um aggregierten, anonymisierten Datenverkehr zu messen (zum Beispiel, wie viele Personen eine Seite besuchen). Alle von uns verwendeten Analysewerkzeuge sind so konfiguriert, dass die Erstellung eines Werbeprofils über Sie vermieden wird. In den meisten Browsern können Sie Cookies und den lokalen Speicher über die Einstellungen blockieren oder löschen; dies hindert Sie nicht daran, OpenPlan3D zu nutzen.`
		},
		thirdParty: {
			title: `Dienste Dritter`,
			intro: `Für den Betrieb von OpenPlan3D nutzen wir eine kleine Zahl vertrauenswürdiger Anbieter:`,
			items: [
				`<b>Hosting-Infrastruktur</b> (Google Firebase / Google Cloud), um diese Website bereitzustellen, die von Ihnen geteilten Pläne zu speichern und übliche Serverprotokolle zu verarbeiten.`,
				`<b>Analysewerkzeuge</b>, sofern aktiviert, um die Nutzung der Website in aggregierter Form zu messen.`
			],
			outro: `Diese Anbieter verarbeiten Daten in unserem Auftrag gemäß ihren eigenen Datenschutz- und Sicherheitsbestimmungen. Diese Website kann außerdem auf externe Websites verlinken (etwa GitHub oder 3D Splat App); für deren Datenschutzpraktiken gelten deren eigene Richtlinien.`
		},
		retention: {
			title: `Speicherdauer`,
			body: `Da Ihre Entwürfe in Ihrem eigenen Browser gespeichert sind, haben Sie die Kontrolle über sie – wenn Sie Ihre Browserdaten löschen, werden sie entfernt. Kopien, die Sie durch Teilen hochladen, werden wie unter „Pläne, die Sie teilen“ beschrieben gelöscht. Serverprotokolle und aggregierte Analysedaten werden nur so lange aufbewahrt, wie es für Sicherheits- und Betriebszwecke erforderlich ist, und danach gelöscht oder anonymisiert.`
		},
		rights: {
			title: `Ihre Rechte`,
			body: `Je nach Ihrem Wohnort, zum Beispiel nach der EU-/UK-DSGVO (GDPR) oder dem kalifornischen CCPA/CPRA, haben Sie möglicherweise das Recht auf Auskunft über die personenbezogenen Daten, die wir über Sie gespeichert haben, sowie auf deren Berichtigung, Löschung oder die Einschränkung ihrer Verarbeitung, und das Recht, bestimmten Verarbeitungen zu widersprechen. Da wir keine Konten führen und nur sehr wenige personenbezogene Daten erheben, sind Ihnen in den meisten Fällen kaum oder gar keine personenbezogenen Daten zugeordnet. Um eine Anfrage einzureichen oder eine Frage zu stellen, senden Sie uns eine E-Mail an <email>labs@laan.com</email>; wir antworten innerhalb einer angemessenen Frist.`
		},
		children: {
			title: `Datenschutz bei Kindern`,
			body: `OpenPlan3D richtet sich nicht an Kinder unter 13 Jahren, und wir erheben wissentlich keine personenbezogenen Daten von ihnen. Wenn Sie glauben, dass uns ein Kind personenbezogene Daten übermittelt hat, kontaktieren Sie uns bitte; wir werden diese Daten dann löschen.`
		},
		changes: {
			title: `Änderungen dieser Erklärung`,
			body: `Wir können diese Erklärung von Zeit zu Zeit aktualisieren. In diesem Fall passen wir das oben angegebene Datum „Zuletzt aktualisiert“ an. Wesentliche Änderungen werden auf dieser Seite wiedergegeben; wir empfehlen Ihnen daher, sie regelmäßig zu lesen.`
		},
		contact: {
			title: `Kontakt`,
			body: `Fragen zu dieser Datenschutzerklärung oder zu Ihren Daten? Sie erreichen uns unter <email>labs@laan.com</email>.`
		},
		cta: {
			title: `Fangen Sie noch heute an`,
			body: `Kostenlos, Open Source, ohne Registrierung. Ihre Entwürfe bleiben in Ihrem Browser.`
		}
	}
};

export default de;
