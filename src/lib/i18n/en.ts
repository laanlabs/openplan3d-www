// English messages: the source text of openplan3d.com. The other language files in this folder
// (de.ts, es.ts, fr.ts, ja.ts, ko.ts, zh.ts) have exactly the same keys; a missing or extra key
// is a compile error (`npm run check`), and `npm run i18n:check <code>` verifies a translation.
//
// Format, in short:
//   - Every value is a whole sentence or paragraph in backticks. Translate the text; never the keys.
//   - {name} is a placeholder and must appear unchanged in the translation.
//     {ui.*} and {ios.*} insert a button or menu name from the `ui` / `ios` blocks below.
//   - <b>…</b> is bold, <br> a line break, any other <tag>…</tag> a link or highlight.
//     Keep every tag, move it to wherever it belongs in the translated sentence.
//   - Brand and product names, file formats and URLs stay as they are.
//   - "SHORT" marks text in a tight space (navigation, buttons, table cells, card headings).
//   - Do not use a backtick or the characters < > { } in the text itself.

const en = {
	site: {
		// Search keywords (meta keywords), comma-separated. Use the terms people search for in your language.
		keywords: `free floor plan editor, open source floor plan software, 3D home design tool, 2D floor plan maker, Apple RoomPlan import, LiDAR room scanner, furniture floor plan, export floor plan DXF SVG, online home designer, free house design software, room planner, interior design tool`
	},

	// Language switcher. In `suggest` and `suggestAction`, {language} is the name of YOUR language
	// in itself ("Deutsch", "日本語"): the sentence is shown to visitors whose browser is set to it.
	language: {
		// SHORT. Accessible name of the switcher button.
		label: `Language`,
		suggest: `This page is also available in {language}.`,
		// SHORT
		suggestAction: `View in {language}`,
		// SHORT. Accessible name of the close button.
		dismiss: `Dismiss`
	},

	// Used on several pages. All SHORT: these are buttons and navigation items.
	common: {
		// Apple's official badge wording. Use Apple's own phrase for your language.
		appStore: `Download on the App Store`,
		openEditor: `Open Editor`,
		launchEditor: `Launch Editor`,
		startDesigning: `Start Designing — Free`,
		tryFreeEditor: `Try Free Editor`,
		getIphoneApp: `Get the iPhone App`,
		iphoneApp: `iPhone App`,
		features: `Features`,
		help: `Help`,
		faq: `FAQ`,
		privacyPolicy: `Privacy Policy`,
		// Put between the names in a list of products: "Cedreo, Coohom, HomeByMe".
		listSeparator: `, `
	},

	// Header navigation. All SHORT: the items share one row.
	nav: {
		getApp: `Get the App`,
		moreApps: `More Apps`,
		allApps: `All apps`,
		allAppsTag: `Icons, platforms and details`,
		moreOpenApps: `More Open Apps`,
		toggleMenu: `Toggle menu`
	},

	footer: {
		blurb: `Free open-source floor plan editor with 2D drawing, 3D visualization, and iPhone LiDAR room scanning. No signup required.`,
		// SHORT (column headings and links)
		product: `Product`,
		alternatives: `Alternatives`,
		openSource: `Open Source`,
		contributing: `Contributing`,
		license: `License`
	},

	// ---------------------------------------------------------------------------------------
	// UI labels of the OpenPlan3D web editor (app.openplan3d.com), quoted on the Help page and
	// in the FAQ as {ui.key}. These MUST be exactly what the editor shows in your language: copy
	// them from the editor's own translation, do not translate them freshly. If the editor is not
	// available in your language, keep the English label.
	// ---------------------------------------------------------------------------------------
	ui: {
		// 3D view toolbar (top right of the 3D view)
		topDownView: `Top-Down View`,
		wallsTransparent: `Make Walls Transparent`,
		// 3D view, layers menu
		allFloorsStacked: `Show All Floors Stacked`,
		activeFloorOnly: `Active Floor Only`,
		otherFloors: `Other floors`,
		solid: `Solid`,
		translucent: `Translucent`,
		// Floor selector at the top of the editor
		groundFloor: `Ground Floor`,
		emptyFloor: `Empty floor`,
		addTopFloor: `Add Top Floor`,
		addFloorBelow: `Add Floor Below`,
		// Name of the left-hand panel, used as "the Build panel"
		build: `Build`,
		// Build panel and its import dialog
		importRoomPlan: `Import RoomPlan`,
		importJson: `Import JSON`,
		addToThisPlan: `Add to this plan`,
		floor: `Floor`,
		import: `Import`,
		addStairs: `Add Stairs`,
		// Layers menu at the bottom of the 2D plan
		layers: `Layers`,
		floorBelow: `Floor Below`,
		// Selection toolbar
		moveTo: `Move to`,
		// Settings dialog
		settings: `Settings`,
		project: `Project`,
		floorElevations: `Floor elevations`,
		// Properties panels
		stairProperties: `Stair Properties`,
		wallProperties: `Wall Properties`,
		straight: `Straight`,
		lShaped: `L-Shaped`,
		uShaped: `U-Shaped`,
		spiral: `Spiral`,
		risers: `Risers`,
		up: `Up`,
		down: `Down`,
		openToFloorBelow: `Open to floor below`
	},

	// UI labels of the OpenPlan3D iPhone app, quoted as {ios.key}. Same rule: they must match what
	// the app shows in your language; if the app is not translated into it, keep the English label.
	ios: {
		startScanning: `Start Scanning`,
		finish: `Finish`,
		sendToOpenPlan3D: `Send to OpenPlan3D`,
		export: `Export`,
		exportEditablePlan: `Export Editable Plan (JSON)`,
		openToFloorBelow: `Open to floor below`
	},

	// ---------------------------------------------------------------------------------------
	// The Laan Labs app family: footer bar, "More Apps" menu, home page cards, /about and /apps.
	// App names are brands and are not listed here. `tagline` is SHORT (one line under the name
	// in a 236px-wide tile, about 28 characters); `platform` is SHORT.
	// ---------------------------------------------------------------------------------------
	family: {
		apps: {
			stockpilescan: {
				tagline: `Measure stockpile volumes`,
				blurb: `Walk around gravel, sand, mulch or soil with your iPhone and get a 3D model, a measured volume and a shareable report. Free, with no ads, subscriptions or account.`,
				platform: `iPhone`
			},
			'3dsplatapp': {
				tagline: `Gaussian Splatting on Mac`,
				blurb: `Train Gaussian Splatting scenes locally on your Mac. Import photos, COLMAP or Nerfstudio projects and export PLY, SPZ, SOG and more. Free on the Mac App Store.`,
				platform: `macOS`
			},
			openplan3d: {
				tagline: `Floor plans in 2D & 3D`,
				blurb: `Free, open-source floor plan editor: draw in 2D, walk through in 3D and scan rooms with iPhone LiDAR. No signup required. The engine and file format behind the other open planners.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			openshape3d: {
				tagline: `Direct-modeling CAD`,
				blurb: `Sketch, extrude and fillet real 3D solids with your fingertip — direct-modeling CAD built on the OpenCASCADE kernel, with STEP export for printing and machining.`,
				platform: `iPad, iPhone & Mac · Web`
			},
			openkitchen3d: {
				tagline: `Kitchen & cabinet planning`,
				blurb: `Plan cabinet runs in 2D, elevation and real-time 3D with clearance checks and a bill of materials. Opens OpenPlan3D rooms and exports kitchens back as OpenPlan3D JSON.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			opencatio3d: {
				tagline: `Catio design & build plans`,
				blurb: `Design a safe, buildable catio around your home in 3D, run safety and welfare checks, and get a materials list, cut list and PDF. Reads OpenPlan3D house walls.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			opensurvey3d: {
				tagline: `Surveying on iPhone & iPad`,
				blurb: `Scan sites as LiDAR point clouds or photogrammetry, anchor captures to surveyed coordinates, find project assets through AR and share a project as a web map. Free, open-source GNSS fieldwork.`,
				platform: `iPhone & iPad`
			},
			openlandscape3d: {
				tagline: `Gardens that grow in 3D`,
				blurb: `Plan the yard around your house — regional plants, every season and ten years of growth in 3D. Imports OpenPlan3D plans as the house footprint.`,
				platform: `Web · iPhone, iPad & Mac`
			},
			openwater: {
				tagline: `GPS speed & foil tracker`,
				blurb: `Open-source GPS speed and technique tracker for wingfoiling, downwinding, windsurfing, kitesurfing and sailing. Every speed category, time on foil and session replay — no account, nothing leaves your device.`,
				platform: `iPhone & Apple Watch`
			},
			laanlabs: {
				tagline: `The studio behind the apps`,
				blurb: `Laan Labs builds real-world intelligence through computer vision, spatial computing and AI — working prototypes in weeks, production in months. Every app on this page comes from the studio.`,
				platform: `Studio`
			}
		},
		// Footer bar. Headings are SHORT.
		bar: {
			labs: `More apps from Laan Labs`,
			open: `Open apps`,
			madeBy: `Made by`,
			here: `You're here`
		},
		// The /apps page
		page: {
			metaTitle: `More apps from Laan Labs | OpenPlan3D`,
			metaDescription: `Every app from Laan Labs in one place: free, open-source 3D planners for homes, kitchens, gardens and catios, direct-modeling CAD on iPad, land surveying, Gaussian Splatting on Mac, stockpile measurement and a GPS tracker for watersports.`,
			eyebrow: `From Laan Labs`,
			title: `One studio, a family of apps`,
			// {app} is "OpenPlan3D"
			lede: `{app} is one of the apps built by Laan Labs. The open apps are free and open source and share file formats, so a house plan, a kitchen, a garden or a catio moves between them. Every link below opens the app's own site in a new window.`,
			openTitle: `Open apps`,
			openSub: `Free, open source, no account. Built on a shared 3D engine and open file formats.`,
			labsTitle: `More from Laan Labs`,
			labsSub: `Computer vision and 3D capture tools from the same studio.`,
			studioTitle: `The studio`,
			// {site} is a domain name such as "openkitchen3d.com"
			visit: `Visit {site}`,
			here: `You're here`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Comparison table (home page and /alternatives). SHORT: row labels do not wrap, and the
	// cell qualifiers sit in narrow columns (about 12 characters).
	// ---------------------------------------------------------------------------------------
	compare: {
		rows: {
			free: `Free to use`,
			noAccount: `No account required`,
			noWatermark: `Watermark-free exports`,
			drawing2d: `2D floor plan drawing`,
			view3d: `3D visualization`,
			lidar: `iPhone LiDAR room scan`,
			dxf: `DXF / CAD export`,
			openSource: `Open source`
		},
		cells: {
			trial: `Trial only`,
			limited: `Limited`,
			paid: `Paid`,
			webOnly: `Web only`,
			proOnly: `Pro only`
		},
		// Tooltips of the ✓ and — cells
		yes: `Yes`,
		no: `No`
	},

	// ---------------------------------------------------------------------------------------
	// Home page  /
	// ---------------------------------------------------------------------------------------
	home: {
		meta: {
			title: `Free Floor Plan Editor — 2D & 3D, Open Source | OpenPlan3D`,
			description: `Free open-source floor plan editor. Draw 2D floor plans, view in 3D, furnish with 140+ models, scan rooms with iPhone LiDAR (Apple RoomPlan), and export PNG, SVG, DXF, PDF. No signup, no paywalls.`,
			// Shown when the page is shared in social media and chat apps
			shareDescription: `Free open-source floor plan editor. Draw in 2D, view in 3D, scan rooms with iPhone LiDAR, and export PNG, SVG, DXF, PDF. No signup, no paywalls.`
		},
		// Descriptions for search engines (structured data); not visible on the page.
		schema: {
			app: `Free open-source floor plan editor with 2D drawing, 3D visualization, 140+ furniture models, Apple RoomPlan LiDAR import, and PNG/SVG/DXF/PDF export.`,
			appFeatures: `2D floor plan drawing, 3D visualization, 140+ furniture models, Apple RoomPlan import, GLB/glTF import, DXF export, PDF export`,
			capture: `Scan rooms with iPhone LiDAR and Apple RoomPlan to create editable floor plans. Free, no account.`,
			splat: `Turn photos and videos into photorealistic 3D scenes with Gaussian Splatting on your Mac. No LiDAR required.`,
			survey: `Free, open-source land surveying app that turns an iPhone or iPad into a survey instrument using built-in GPS or an RTK receiver.`,
			shape: `Free, open-source direct-modeling CAD app for iPad and iPhone — sketch, extrude, and fillet exact 3D solids on the OpenCASCADE kernel.`,
			water: `Free, open-source GPS speed and technique tracker for wingfoiling, downwinding, windsurfing, kitesurfing, and sailing. No account, data stays on device.`
		},
		hero: {
			pill: `100% free & open source · no signup, no paywalls`,
			// Main headline, very large type. <br> is the preferred line break.
			title: `The free, open-source<br>floor plan editor`,
			sub: `Draw 2D floor plans, visualize them in 3D, and furnish with 140+ models — in your browser. Import iPhone LiDAR scans from Apple RoomPlan. Export to PNG, SVG, DXF, or PDF.`,
			// SHORT: three items on one row, each after a ✓
			checks: [`Runs in your browser`, `No account required`, `Your data stays local`],
			imageAlt: `OpenPlan3D 2D floor plan editor showing wall drawing with live dimensions, doors, windows, and furniture on a blueprint grid`
		},
		answer: `<b>OpenPlan3D is a free, open-source floor plan software</b> that runs in the browser — an alternative to RoomSketcher, Floorplanner, and SketchUp for 2D floor plans and 3D home design, with no subscription, watermarks, or account.`,
		features: {
			eyebrow: `Everything you need`,
			title: `Draw in 2D. Walk through in 3D. Export anywhere.`,
			drawing: {
				title: `2D floor plan drawing`,
				body: `Walls, rooms, doors, and windows with precise measurements, snap-to-grid, and imperial or metric units.`
			},
			view3d: {
				title: `Instant 3D visualization`,
				body: `Switch to 3D anytime and orbit through your design. Furnish with 140+ models or import your own GLB/glTF meshes.`
			},
			export: {
				title: `Export to CAD & print`,
				body: `Export floor plans to PNG, SVG, DXF, PDF, or JSON — ready for AutoCAD, print, or sharing with clients.`
			}
		},
		capture: {
			eyebrow: `OpenPlan3D Capture for iPhone`,
			title: `Scan a real room. Get an editable floor plan.`,
			lead: `Walk the room once — iPhone LiDAR and Apple RoomPlan detect walls, doors, windows, and furniture automatically. Fine-tune on your phone, then open the plan here to keep designing.`,
			checks: [
				`Scan-to-floor-plan in seconds, no manual measuring`,
				`No account — scans stay on your device`,
				`Free, like everything else we make`
			],
			explore: `Explore the iPhone app`
		},
		splat: {
			imageAlt: `3D Splat App — photorealistic Gaussian Splatting scene captured on Mac`,
			// SHORT: label on the video thumbnail
			watch: `Watch: 3D Splat App in action`,
			iconAlt: `3D Splat App icon`,
			eyebrow: `From the makers of OpenPlan3D`,
			title: `3D Splat App — photos into photorealistic 3D`,
			lead: `Turn photos and videos into true-to-life 3D scenes with Gaussian Splatting, right on your Mac. No LiDAR needed — just a few photos or a short video from any camera.`,
			checks: [
				`Capture the real space first, then design its floor plan with real details in view`,
				`Show clients the photorealistic "before" for remodels and staging`,
				`Works with any camera — reconstruction runs on your Mac`
			],
			// SHORT: button
			cta: `Get 3D Splat App for Mac`
		},
		moreApps: {
			eyebrow: `From the makers of OpenPlan3D`,
			title: `More free apps from the same makers`,
			lead: `Same idea as OpenPlan3D — capable tools, no subscription, no account, and open source wherever we can.`,
			// {app} is an app name such as "OpenKitchen3D"
			visit: `Visit {app}`
		},
		useCases: {
			eyebrow: `Who it's for`,
			title: `One floor plan tool, many jobs`,
			items: {
				realEstate: {
					title: `Real estate listings`,
					body: `Create accurate floor plans for property listings — scan with iPhone, export a clean PNG or PDF in minutes.`
				},
				remodels: {
					title: `Remodels & renovations`,
					body: `Capture the existing space, then test wall changes, furniture layouts, and room configurations in 3D.`
				},
				interior: {
					title: `Interior design`,
					body: `Furnish plans with 140+ models or your own GLB meshes, and present clients a walkable 3D view.`
				},
				moving: {
					title: `Moving & furniture planning`,
					body: `Check whether the sofa fits before moving day — plan room layouts with real measurements.`
				},
				landlords: {
					title: `Landlords & rentals`,
					body: `Document unit layouts and square footage with a scan instead of a tape measure.`
				},
				cad: {
					title: `CAD workflows`,
					body: `Export DXF and continue in AutoCAD or other CAD software — OpenPlan3D is the fast first draft.`
				}
			}
		},
		compare: {
			eyebrow: `How we compare`,
			title: `Free where the others charge`,
			lead: `Most floor plan apps lock exports, watermarks, and CAD formats behind a subscription. OpenPlan3D gives you all of it for free — a genuine alternative to magicplan, RoomSketcher, Floorplanner, Planner 5D, and SketchUp.`,
			link: `See the full comparison & alternatives`,
			// {list} is a list of product names
			more: `Also a free alternative to {list}, and more.`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `Based on each product's publicly listed features and pricing as of {date}. Competitors' plans change — check their sites for the latest.`
		},
		faq: {
			title: `Common questions`,
			lead: `Short, direct answers — also served as FAQPage structured data for search engines and AI assistants.`,
			items: {
				free: {
					q: `Is OpenPlan3D really free?`,
					a: `Yes. OpenPlan3D is 100% free and open source — no premium tier, no watermarks, no signup. The full source code is on GitHub.`
				},
				scan: {
					q: `Can I create a floor plan by scanning a room with my iPhone?`,
					a: `Yes. The free OpenPlan3D Capture app uses iPhone LiDAR and Apple RoomPlan to turn a one-minute walkthrough into an editable floor plan.`
				},
				formats: {
					q: `What formats can I export?`,
					a: `PNG and PDF for sharing, SVG for vector graphics, DXF for AutoCAD and CAD software, and JSON for re-editing.`
				},
				floors: {
					q: `Can OpenPlan3D model a house with several floors and stairs?`,
					// {helpUrl} is the address of the Help page in your language, e.g. "openplan3d.com/de/help"
					a: `Yes. Scan each floor on the iPhone, then combine the scans as floors of one plan in the web editor, set each floor's height (basements and split-levels included), and connect them with stairs and stairwell openings. Step-by-step answers are on the Help page at {helpUrl}.`
				},
				account: {
					q: `Do I need an account?`,
					a: `No. The editor runs in your browser and plans stay on your device. No account, login, or cloud required.`
				},
				compare: {
					q: `How does OpenPlan3D compare to RoomSketcher or Floorplanner?`,
					a: `OpenPlan3D covers 2D drawing, 3D visualization, furniture, and export without subscriptions, and is fully open source with native Apple RoomPlan import.`
				},
				alternative: {
					q: `Is there a free alternative to magicplan, RoomSketcher, or Floorplanner?`,
					a: `Yes. OpenPlan3D is a free, open-source alternative to paid floor plan apps like magicplan, RoomSketcher, Floorplanner, Planner 5D, and SketchUp — with no subscription, no watermarks, and no account. It covers 2D drawing, 3D visualization, iPhone LiDAR scanning, and DXF export for free.`
				},
				family: {
					q: `Does OpenPlan3D work with OpenKitchen3D, OpenLandscape3D, and OpenCatio3D?`,
					// "Open in OpenPlan3D" is a button in OpenLandscape3D and OpenCatio3D: keep it in
					// English unless those apps show it in your language.
					a: `Yes. They are free web planners from the same makers that share the OpenPlan3D JSON format. Each exports OpenPlan3D JSON that you open in the OpenPlan3D editor with {ui.importJson}, and OpenLandscape3D and OpenCatio3D can also send a design straight to the editor with "Open in OpenPlan3D". The other way round, an OpenPlan3D plan opens in each of them: its walls become the room for a kitchen, the house footprint for a garden, or the host walls for a catio.`
				}
			}
		},
		cta: {
			title: `Ready to design your space?`,
			body: `Free, open source, no signup. Start in your browser right now.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Features page  /features
	// ---------------------------------------------------------------------------------------
	features: {
		meta: {
			title: `Features | Free 2D/3D Floor Plan Software - OpenPlan3D`,
			description: `Explore OpenPlan3D features: draw walls, place doors & windows, furnish rooms with 140+ 3D models, import Apple RoomPlan scans, switch between 2D & 3D views, export to multiple formats. 100% free.`
		},
		hero: {
			pill: `100% Free — No Premium Tier, No Paywalls`,
			// <hl> is shown in the accent colour
			title: `Powerful features,<br><hl>zero cost</hl>`,
			// <github> links to the source code
			sub: `Everything you need to design, visualize, and share professional floor plans — all in your browser, completely free and <github>open source</github>.`
		},
		shots: {
			floorplanAlt: `OpenPlan3D 2D floor plan editor showing a detailed room layout with walls, doors, windows, furniture, and imperial dimension labels`,
			floorplanCaption: `2D floor plan with furniture and dimensions`,
			view3dAlt: `OpenPlan3D 3D visualization showing the same floor plan rendered with realistic textures, furniture, and lighting`,
			view3dCaption: `3D rendered view with textures and furniture`
		},
		groups: {
			drawing: {
				title: `2D Floor Plan Drawing`,
				desc: `Draw precise floor plans with an intuitive click-and-drag interface. Create complex multi-room layouts in minutes.`,
				alt: `2D floor plan drawing interface with walls, rooms, doors, windows, and dimension labels in imperial units`,
				bullets: [
					`Click to place walls with automatic corner snapping`,
					`Add doors and windows with configurable sizes`,
					`Orthogonal and freeform drawing modes`,
					`Undo/redo with full history`,
					`Snap-to-grid for pixel-perfect layouts`
				]
			},
			view3d: {
				title: `3D Visualization`,
				desc: `See your floor plan come to life in a real-time 3D view. Navigate your design with intuitive orbit controls.`,
				alt: `3D rendered visualization of a floor plan with furniture, textures, and realistic lighting`,
				bullets: [
					`Instant 2D to 3D conversion`,
					`Orbit, pan, and zoom camera controls`,
					`Real photo-realistic wall and floor textures`,
					`Dynamic lighting and shadows`,
					`Toggle between 2D and 3D with one click`
				]
			},
			furniture: {
				title: `140+ Furniture Models`,
				desc: `Furnish your space with a growing library of 3D furniture models organized by room type.`,
				bullets: [
					`Living room, bedroom, kitchen, bathroom, office furniture`,
					`Drag and drop placement`,
					`Resize and rotate freely`,
					`Accurate real-world dimensions`,
					`Models render in both 2D and 3D views`
				]
			},
			roomplan: {
				title: `Apple RoomPlan & LiDAR Import`,
				desc: `Scan your real room with Apple RoomPlan on iPhone or iPad and import the result directly into the editor. Use your device's LiDAR sensor for precise room capture.`,
				bullets: [
					`Import RoomPlan JSON files directly`,
					`Automatic wall, door, and window detection`,
					`Edit scanned rooms like any other plan`,
					`LiDAR-powered precision from your iPhone or iPad`,
					`No manual measuring needed`
				]
			},
			mesh: {
				title: `GLB/glTF 3D Mesh Import`,
				desc: `Import your own 3D models in GLB or glTF format. Add custom furniture, architectural elements, or any 3D object to your plans.`,
				bullets: [
					`Standard GLB and glTF format support`,
					`Import custom furniture and fixtures`,
					`Place, rotate, and scale imported models`,
					`Models appear in both 2D and 3D views`
				]
			},
			units: {
				title: `Imperial & Metric Units`,
				desc: `Work in the measurement system you prefer. All dimensions update in real-time when switching.`,
				bullets: [
					`Feet/inches and meters/centimeters`,
					`Live dimension labels on walls`,
					`Switch units at any time`,
					`Consistent precision across formats`
				]
			},
			export: {
				title: `Multi-Format Export`,
				desc: `Export your plans in the format you need — for printing, sharing, or further editing in CAD tools.`,
				bullets: [
					`PNG — high-resolution raster images`,
					`SVG — scalable vector graphics`,
					`DXF — AutoCAD-compatible format`,
					`PDF — print-ready documents`,
					`JSON — full plan data for backup or sharing`
				]
			},
			floors: {
				title: `Multi-Floor Support`,
				desc: `Design multi-story buildings with independent floor plans that share a common footprint.`,
				bullets: [`Add and manage multiple floors`, `Copy floor layouts between levels`, `Switch floors instantly`]
			},
			textures: {
				title: `Real Photo Textures`,
				desc: `Apply realistic materials to walls, floors, and surfaces. Choose from wood, tile, carpet, concrete, and more.`,
				bullets: [`Curated texture library`, `Apply per-room or per-surface`, `Realistic rendering in 3D view`]
			},
			free: {
				title: `Free & Open Source Forever`,
				desc: `OpenPlan3D is completely free with no premium tier, no paywalls, and no signup required. The source code is open on GitHub.`,
				bullets: [
					`No hidden costs or premium features`,
					`No account or signup required`,
					`Open source on GitHub — inspect and contribute`,
					`Community-driven development`
				]
			}
		},
		cta: {
			title: `See it in action`,
			body: `Try every feature for free — no account required. It's open source.`,
			// SHORT: buttons
			editor: `Open Free Editor`,
			source: `View Source on GitHub`
		}
	},

	// ---------------------------------------------------------------------------------------
	// iPhone app page  /capture
	// The screenshots stay in English. Their alt texts describe them for people who cannot see
	// them; names of on-screen buttons may stay in English there.
	// ---------------------------------------------------------------------------------------
	capture: {
		meta: {
			title: `iPhone LiDAR Floor Plan Scanner App — Free | OpenPlan3D Capture`,
			description: `OpenPlan3D Capture is a free, open-source iPhone app that scans rooms with LiDAR (Apple RoomPlan) and turns them into editable floor plans. Fine-tune walls, view in 3D, and export to PNG, SVG, DXF, PDF, or USDZ — no account, scans stay on your device.`,
			shareTitle: `OpenPlan3D Capture — Scan Floor Plans with iPhone LiDAR`,
			shareDescription: `Free, open-source iPhone app that scans rooms with LiDAR and turns them into editable floor plans. No account — your scans stay on your device.`
		},
		hero: {
			title: `Scan a room.<br>Get a <hl>floor plan.</hl>`,
			sub: `Point your iPhone at a room and OpenPlan3D Capture builds an editable floor plan in seconds — walls, doors, windows, and furniture detected automatically with LiDAR. Free, open source, no account. Your scans stay on your device.`,
			// SHORT: button
			github: `View on GitHub`,
			requires: `Requires an iPhone or iPad Pro with a LiDAR sensor. Powered by Apple RoomPlan.`,
			imageAlt: `OpenPlan3D Capture app home screen showing a Start Scanning button and recent room scans as floor plan thumbnails`
		},
		gallery: {
			title: `Capture to floor plan, in a few taps`,
			lead: `Scan, refine, and export — all on your phone. Then open the full plan in OpenPlan3D when you want more room to work.`,
			alts: {
				welcome: `OpenPlan3D Capture welcome screen: Free, open source, no account, with a Start Scanning button`,
				home: `OpenPlan3D Capture home screen with recent room scans shown as floor plan thumbnails`,
				editor: `Editing a floor plan in OpenPlan3D Capture — dragging a wall handle with a live 2.10 m dimension label`,
				view3d: `OpenPlan3D Capture 3D view of a scanned apartment with rooms, walls, and furniture`,
				export: `OpenPlan3D Capture export screen offering PNG, SVG, DXF, PDF, and USDZ, plus Open in OpenPlan3D`
			}
		},
		groups: {
			scan: {
				title: `LiDAR room capture, powered by RoomPlan`,
				desc: `Walk around a room with your iPhone and OpenPlan3D Capture builds the plan as you go. Apple RoomPlan detects walls, doors, windows, and furniture automatically — no manual measuring.`,
				alt: `OpenPlan3D Capture home screen showing Start Scanning and recent scans: Living Room, Kitchen, Office`,
				bullets: [
					`Automatic wall, door, and window detection`,
					`Furniture recognized and placed for you`,
					`Accurate real-world dimensions from LiDAR`,
					`Keep a library of every room you scan`
				]
			},
			edit: {
				title: `Fine-tune every wall`,
				desc: `Scans are a starting point, not the finish line. Drag wall handles with live dimensions, split walls, and place doors and windows exactly where you want them.`,
				alt: `Wall editing in OpenPlan3D Capture with a highlighted interior wall and a 2.10 m dimension label`,
				bullets: [
					`Drag handles with live, on-screen dimensions`,
					`Add and edit walls, doors, and windows`,
					`Split or delete walls with a tap`,
					`Undo and redo as you refine`
				]
			},
			view3d: {
				title: `See it in 3D, instantly`,
				desc: `Flip from floor plan to a real-time 3D model of the space. Walls, doors, windows, and furniture appear automatically — rotate to view it from any angle.`,
				alt: `OpenPlan3D Capture 3D view of a sample apartment with labeled living room and bedroom areas`,
				bullets: [
					`One tap between 2D floor plan and 3D`,
					`Furniture and fixtures shown in 3D`,
					`Drag to rotate and explore the space`,
					`Per-room areas calculated for you`
				]
			},
			export: {
				title: `Open in OpenPlan3D, or export anywhere`,
				desc: `Send your scan straight to the OpenPlan3D web editor to keep designing, or export a file to use anywhere — no account needed.`,
				alt: `Export options in OpenPlan3D Capture: PNG, SVG, DXF, PDF, USDZ, and Open in OpenPlan3D`,
				bullets: [
					`One-tap handoff to the OpenPlan3D web editor`,
					`Export to PNG, SVG, DXF, PDF, or USDZ`,
					`USDZ for AR and Apple Quick Look`,
					`Files save directly to your device`
				]
			},
			privacy: {
				title: `Free, open source, and private`,
				desc: `Everything happens on your phone. There is no account to create and no cloud upload — your scans stay on your device unless you choose to export or share them.`,
				alt: `OpenPlan3D Capture intro screen emphasizing free, open source, and no account`,
				bullets: [
					`No signup and no paywall — completely free`,
					`Scans stay on your device by default`,
					`Open source, like the rest of OpenPlan3D`,
					`No ads and no tracking of your designs`
				]
			}
		},
		steps: {
			title: `Three steps, no measuring tape`,
			scan: {
				title: `Scan`,
				desc: `Walk around the room with your iPhone. LiDAR captures the walls, openings, and furniture automatically.`
			},
			refine: {
				title: `Refine`,
				desc: `Adjust walls with live dimensions, tweak doors and windows, and check the layout in 2D or 3D.`
			},
			export: {
				title: `Export or open`,
				desc: `Send it to the OpenPlan3D editor to keep designing, or export to PNG, SVG, DXF, PDF, or USDZ.`
			}
		},
		cta: {
			title: `Start your next floor plan on iPhone`,
			body: `Get OpenPlan3D on the App Store to scan and refine your rooms, or start designing in the free web editor.`,
			// SHORT: buttons
			editor: `Open the Web Editor`,
			github: `View on GitHub`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Alternatives page  /alternatives
	// Factual and non-disparaging: keep the claims exactly as strong as in English.
	// ---------------------------------------------------------------------------------------
	alternatives: {
		meta: {
			title: `Free Floor Plan Software — Alternatives to magicplan, RoomSketcher & More | OpenPlan3D`,
			description: `OpenPlan3D is a free, open-source alternative to paid floor plan apps like magicplan, RoomSketcher, Floorplanner, Planner 5D, and SketchUp. Compare features, pricing, watermarks, iPhone LiDAR scanning, and DXF export.`,
			shareTitle: `Free Alternative to magicplan, RoomSketcher, Floorplanner & SketchUp | OpenPlan3D`,
			shareDescription: `A free, open-source floor plan editor with no subscription, no watermarks, and no account. Compare OpenPlan3D to the popular paid apps.`,
			twitterTitle: `Free Alternative to magicplan, RoomSketcher, Floorplanner & SketchUp`,
			twitterDescription: `A free, open-source floor plan editor with no subscription, no watermarks, and no account.`
		},
		hero: {
			pill: `Free & open source · no subscription, no watermarks`,
			title: `The free alternative to paid floor plan apps`,
			sub: `magicplan, RoomSketcher, Floorplanner, Planner 5D, and SketchUp all put exports, watermark removal, or CAD formats behind a subscription. OpenPlan3D gives you 2D drawing, 3D visualization, iPhone LiDAR scanning, and DXF export — free and open source.`
		},
		table: {
			eyebrow: `Side by side`,
			title: `How OpenPlan3D compares`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `Based on each product's publicly listed features and pricing as of {date}. Competitors' plans and features change — check their own sites for the latest details.`
		},
		more: {
			title: `Also an alternative to`,
			body: `Shopping around? OpenPlan3D is a free, open-source alternative people also weigh against other floor plan and home design tools, including:`
		},
		vs: {
			eyebrow: `Alternatives, one by one`,
			title: `What you get free with OpenPlan3D`,
			// {name} is a competitor's product name
			heading: `OpenPlan3D vs {name}`,
			items: {
				magicplan: {
					what: `A paid, per-project field app popular for LiDAR/AR room scanning on iPhone.`,
					angle: `OpenPlan3D Capture also scans rooms with iPhone LiDAR and Apple RoomPlan — free, with no per-project fees and no account. Open the scan in the editor and export DXF, PDF, or SVG at no cost.`
				},
				roomsketcher: {
					what: `A freemium 2D/3D floor plan tool where the free tier watermarks 3D output and charges per floor-plan render.`,
					angle: `OpenPlan3D exports 2D and 3D for free with no watermarks and no per-render fees, and the whole editor is open source.`
				},
				floorplanner: {
					what: `A freemium planner whose free plan caps projects and exports low-resolution, watermarked images with no DXF or DWG.`,
					angle: `OpenPlan3D gives you unlimited plans, full-resolution exports, and free DXF for CAD — no credits or subscription.`
				},
				planner5d: {
					what: `A freemium home-design app that watermarks free renders and limits the furniture catalog.`,
					angle: `OpenPlan3D has no watermarks, 140+ free furniture models plus GLB/glTF import, and open-source code.`
				},
				sketchup: {
					what: `A general-purpose 3D modeler; the free web version blocks CAD (DWG/DXF) import/export and commercial use, and SketchUp Pro is a paid subscription.`,
					angle: `OpenPlan3D is purpose-built for floor plans, runs free in the browser, and exports DXF for CAD without a Pro plan.`
				}
			}
		},
		faq: {
			title: `Free alternative questions`,
			items: {
				magicplan: {
					q: `What is the best free alternative to magicplan?`,
					a: `OpenPlan3D is a free, open-source alternative to magicplan. Its companion app, OpenPlan3D Capture, scans rooms with iPhone LiDAR and Apple RoomPlan — like magicplan — but with no per-project fees, no subscription, and no account.`
				},
				watermarks: {
					q: `Is there a free floor plan tool without watermarks?`,
					a: `Yes. OpenPlan3D exports floor plans as PNG, SVG, DXF, and PDF with no watermarks and no paid tier, unlike the free plans of RoomSketcher, Floorplanner, and Planner 5D.`
				},
				dxf: {
					q: `Which free floor plan software can export DXF for AutoCAD?`,
					a: `OpenPlan3D exports DXF for free. Most alternatives — including Floorplanner and SketchUp — only offer DXF or DWG export on a paid plan.`
				}
			}
		},
		cta: {
			title: `Switch to free — no account needed`,
			body: `Open the editor in your browser and start designing right now.`,
			// SHORT: button
			features: `See all features`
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
			title: `Help: Floors, Stairs & 3D View | OpenPlan3D`,
			description: `How to see inside your rooms in 3D, scan and combine several floors, set floor heights for basements and split-levels, and add stairs, landings and stairwell openings in OpenPlan3D.`,
			shareTitle: `OpenPlan3D Help: Floors, Stairs & 3D View`,
			shareDescription: `Step-by-step answers for multi-floor houses, basements, split-levels, stairs and the 3D view.`
		},
		hero: {
			pill: `Help & FAQ`,
			title: `Floors, stairs and the 3D view`,
			sub: `Step-by-step answers for seeing inside your rooms in 3D, putting several floors in one plan, and connecting them with stairs.`
		},
		// Accessible name of the table of contents
		toc: `On this page`,
		sections: {
			'3d-view': `Seeing inside your rooms in 3D`,
			floors: `Houses with more than one floor`,
			stairs: `Stairs`
		},
		answers: {
			ceiling: {
				q: `Why is a ceiling blocking my view in 3D?`,
				a: `OpenPlan3D scans and 3D views have no ceiling: rooms are open at the top like a dollhouse, so you can look straight down into them. If a ceiling covers your rooms, you are most likely looking at a 3D mesh from another scanning app, or another floor is drawn on top of the one you want.`,
				body: [
					{
						p: `Scans made with the OpenPlan3D iPhone app record walls, doors, windows and furniture, not the ceiling. Both 3D views show your rooms open at the top like a dollhouse:`
					},
					{
						ul: [
							`<b>On iPhone:</b> on the scan's review screen, switch to 3D and drag upward to tilt the view and look down into the rooms.`,
							`<b>In the web editor:</b> click <b>3D</b> at the top, then drag to orbit and scroll to zoom. <b>{ui.topDownView}</b> (top right of the 3D view) looks straight down, and <b>{ui.wallsTransparent}</b> lets you see through the walls.`
						]
					},
					{ p: `If something still covers your rooms, it's usually one of these:` },
					{
						ul: [
							`<b>Another floor is on top.</b> With <b>{ui.allFloorsStacked}</b> on, the floors above the one you're editing are drawn too, and with <b>{ui.otherFloors}</b> set to <b>{ui.solid}</b> they hide it. Set {ui.otherFloors} to <b>{ui.translucent}</b>, or switch back to <b>{ui.activeFloorOnly}</b>.`,
							`<b>It's a mesh scan from another app.</b> Apps that capture a textured 3D mesh record everything the camera saw, including the ceiling, and OpenPlan3D can't cut a ceiling out of an imported 3D model. Scan the rooms with the OpenPlan3D app's <b>{ios.startScanning}</b> instead, or trim the ceiling off in the app that made the mesh.`,
							`<b>The camera is inside a room.</b> If you zoom in until the camera is below ceiling height, you see the room's ceiling from underneath. Zoom out, or use {ui.topDownView}.`
						]
					}
				]
			},
			'scan-floors': {
				q: `Can I scan a house with several floors, or do I need separate projects?`,
				a: `Scan each floor as its own scan on the iPhone. Each scan makes a 2D floor plan by itself; to see the whole house in 3D, combine the scans as floors of one plan in the web editor.`,
				body: [
					{
						p: `The iPhone app scans one floor at a time: walk one floor, tap {ios.finish}, then start a new scan for the next floor. You don't need to scan the stairs.`
					},
					{
						ul: [
							`<b>Separate scans</b> are all you need for a 2D floor plan of each level.`,
							`<b>One plan with several floors</b> gives you a 3D model of the whole house, with each floor at its real height and stairs between them. Build it in the web editor, as described in the next answer.`
						]
					}
				]
			},
			'combine-scans': {
				q: `How do I combine scans of different floors into one plan?`,
				a: `Open one floor’s scan in the web editor, add a floor above or below it for each other level, then import each other scan onto its floor with {ui.importRoomPlan} → {ui.addToThisPlan}.`,
				body: [
					{
						ol: [
							`<b>Open one floor's scan</b>, such as the main level, in the web editor with <b>{ios.sendToOpenPlan3D}</b> on the iPhone. It becomes the plan's {ui.groundFloor}.`,
							`<b>Add the other floors.</b> Click <b>+</b> next to the floor name at the top of the editor. Choose <b>{ui.emptyFloor}</b> under <b>{ui.addTopFloor}</b> for each level above, or under <b>{ui.addFloorBelow}</b> for each level underneath, such as a basement. To give a floor your own name, click the pencil next to the floor name.`,
							`<b>Export the other scans from the iPhone.</b> For each other floor's scan, tap <b>{ios.export}</b> on its review screen, choose <b>{ios.exportEditablePlan}</b>, and save or AirDrop the file to your computer.`,
							`<b>Import each scan onto its floor.</b> In the editor's {ui.build} panel, click <b>{ui.importRoomPlan}</b> and choose the file. Select <b>{ui.addToThisPlan}</b>, pick the floor it belongs on under <b>{ui.floor}</b>, and click <b>{ui.import}</b>.`,
							`<b>Line it up.</b> The scan arrives selected, so drag or rotate it into place. To see the floor below as a guide while you do, open <b>{ui.layers}</b> at the bottom of the 2D plan and turn on <b>{ui.floorBelow}</b>.`,
							`<b>Set each floor's height</b>, as described below.`
						]
					},
					{
						p: `If a scan ends up on the wrong floor, <link-move-to-floor>move it</link-move-to-floor> instead of importing it again.`
					}
				]
			},
			'move-to-floor': {
				q: `How do I move walls or furniture to another floor?`,
				a: `Select what you want to move, click the layers button in the toolbar above the selection, and choose {ui.moveTo} and the floor. Everything keeps its position, and walls take their doors and windows with them.`,
				body: [
					{
						ol: [
							`<b>Select it:</b> click an item, drag a box around several, or press Ctrl+A (⌘A on a Mac) to select everything on the floor. A scan you just imported is already selected.`,
							`<b>Move it:</b> click the layers button in the toolbar above the selection and choose <b>{ui.moveTo}</b> the floor you want. The editor switches to that floor with the moved items still selected.`
						]
					},
					{
						p: `Everything keeps its exact position, so walls stay lined up with the floors above and below:`
					},
					{
						ul: [
							`<b>Walls</b> take their doors and windows with them.`,
							`<b>A named room</b> moves when all of its walls do.`,
							`<b>Undo</b> puts everything back in one step.`
						]
					},
					{ p: `The button only appears when the plan has more than one floor.` }
				]
			},
			'floor-heights': {
				q: `How do I set floor heights, or add a basement?`,
				a: `Open {ui.settings}, then the {ui.project} tab, and enter each floor’s elevation in centimetres under {ui.floorElevations}. Negative values place a floor below ground.`,
				body: [
					{
						p: `Click the gear icon at the top of the editor to open <b>{ui.settings}</b>, then the <b>{ui.project}</b> tab. Under <b>{ui.floorElevations}</b>, enter each floor's height above ground in centimetres (1 ft ≈ 30.5 cm). Floors start 300 cm apart.`
					},
					{
						ul: [
							`<b>A basement</b> added with <b>{ui.addFloorBelow}</b> starts 300 cm under the lowest floor, so at −300 under a ground floor at 0. Change it to your real depth, for example −280.`,
							`<b>Floors keep their order:</b> {ui.addFloorBelow} goes under the lowest floor and {ui.addTopFloor} goes above the highest. Keep each floor's elevation higher than the one below it.`,
							`<b>A good way to measure:</b> count the steps between two floors and multiply by the step height. That's usually about 18 cm (7 in), so 15 steps is about 270 cm.`
						]
					}
				]
			},
			'split-level': {
				q: `How do I model a split-level house, or an entry between two floors?`,
				a: `Make the in-between level its own floor, with an elevation between the floors above and below it, then add a stair up and a stair down from it.`,
				body: [
					{
						p: `Treat each level you can stand on as its own floor, and name each one with the pencil next to the floor name. For example, a daylight basement, a front entry halfway up, and an upstairs living area become three floors:`
					},
					{
						ul: [
							`<b>Basement:</b> at elevation 0.`,
							`<b>Entry:</b> at about 140 cm, or wherever your steps say.`,
							`<b>Upstairs:</b> at about 280 cm.`
						]
					},
					{
						p: `A small level like an entry can be just its own walls. On the entry floor, add one stair going <b>{ui.up}</b> to the living area and one going <b>{ui.down}</b> to the basement. Each stair automatically reaches the floor it leads to (see the next section).`
					}
				]
			},
			'add-stairs': {
				q: `How do I add stairs between floors?`,
				a: `In the {ui.build} panel choose {ui.addStairs} and click the plan. In {ui.stairProperties}, pick the shape, number of risers and direction. An {ui.up} stair climbs to the floor above and a {ui.down} stair descends to the floor below, at whatever height those floors are.`,
				body: [
					{
						ol: [
							`<b>Place it:</b> in the {ui.build} panel, choose <b>{ui.addStairs}</b> and click the plan where the stairs start.`,
							`<b>Set it up:</b> select the stairs to open <b>{ui.stairProperties}</b>. Choose the shape (<b>{ui.straight}</b>, <b>{ui.lShaped}</b>, <b>{ui.uShaped}</b> or <b>{ui.spiral}</b>) and the number of <b>{ui.risers}</b>, then drag and rotate the stairs into place.`,
							`<b>Pick a direction:</b> an <b>{ui.up}</b> stair climbs from its floor to the next floor above. A <b>{ui.down}</b> stair descends from its floor to the floor below. You don't set a height: the stairs span the gap between the two floors' elevations.`
						]
					},
					{
						p: `You only need each flight once, on the floor at either end. If your plans show it on both floors ({ui.up} below, {ui.down} above, in the same spot), the two line up as one flight in 3D.`
					}
				]
			},
			landings: {
				q: `Can stairs have a landing?`,
				a: `L-shaped and U-shaped stairs include a landing where they turn. For a landing you can walk off, like a split-level entry, make that level its own floor.`,
				body: [
					{
						ul: [
							`<b>A landing where the stairs turn:</b> choose <b>{ui.lShaped}</b> or <b>{ui.uShaped}</b> in {ui.stairProperties}. The landing is part of the stair.`,
							`<b>A landing you can walk off</b>, such as an entry or a half-level between two floors: make it its own floor at its own elevation. Then add a stair from it up to the floor above and one down to the floor below, as in <link-split-level>split-level houses</link-split-level>.`
						]
					}
				]
			},
			stairwell: {
				q: `How do I make a stairwell opening and see the stairs between floors in 3D?`,
				a: `On the upper floor, enclose the opening with walls, select that room and turn on {ui.openToFloorBelow}. In 3D, {ui.allFloorsStacked} shows the stairs running between floors, and {ui.activeFloorOnly} shows the stair below through the opening.`,
				body: [
					{
						ol: [
							`<b>Enclose the opening:</b> on the upper floor, draw walls around the opening over the stairs. Lower their height in {ui.wallProperties} if you want railings instead of full walls.`,
							`<b>Remove the floor:</b> click inside that space to select the room, then turn on <b>{ui.openToFloorBelow}</b>. This removes the floor there and leaves it out of the floor area.`,
							{
								text: `<b>Check it in 3D:</b> click the layers button at the top right of the 3D view.`,
								ul: [
									`<b>{ui.allFloorsStacked}</b> draws every floor at its height, with the stairs between them.`,
									`<b>{ui.activeFloorOnly}</b> shows the floor you're on, and you can still look down through the opening at the stairs below.`
								]
							}
						]
					},
					{
						p: `On iPhone, the same setting is in the room's properties: <b>{ios.openToFloorBelow}</b>.`
					}
				]
			}
		},
		// <github> links to the issue tracker, <faq> to the FAQ on the home page
		more: `Still stuck? Ask on <github>GitHub</github>, or see the <faq>general FAQ</faq>.`,
		cta: {
			title: `Try it in your browser`,
			body: `Free, open source, no signup.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// About page  /about
	// ---------------------------------------------------------------------------------------
	about: {
		meta: {
			title: `About OpenPlan3D | Free Open Source Home Design Tool`,
			description: `OpenPlan3D is a free, open source floor plan editor built by Laan Labs. Design homes in 2D and 3D with LiDAR room scanning support. No account required, no paywalls.`
		},
		hero: {
			// <hl> is shown in the accent colour
			title: `About <hl>OpenPlan3D</hl>`,
			sub: `Floor planning tools should be free, fast, and work everywhere.`
		},
		vision: {
			title: `The Vision`,
			p1: `OpenPlan3D started from a simple idea: everyone should have access to a powerful, easy-to-use floor plan editor — without paying for expensive software or creating yet another account.`,
			p2: `Whether you're rearranging your living room, planning a renovation, or designing a new home from scratch, OpenPlan3D gives you professional-grade tools right in your browser. Draw in 2D, visualize in 3D, furnish with real models, and export in any format you need.`
		},
		free: {
			title: `Completely Free, No Catches`,
			p1: `OpenPlan3D is <b>100% free</b>. There's no premium tier, no paywalls, no feature gating, and no signup required. Every feature is available to everyone, always.`,
			p2: `We believe design tools should be accessible to everyone — whether you're a homeowner sketching ideas, a student learning interior design, or a professional creating client presentations.`
		},
		openSource: {
			title: `Open Source`,
			body: `The floor plan editor is fully open source and available on GitHub. We welcome contributions, feedback, and feature requests from the community. Inspect the code, fork it, build on it.`,
			// {repo} is the repository name "theLodgeBots/open3dFloorplan"
			link: `View on GitHub — {repo}`
		},
		builtBy: {
			title: `Built by Laan Labs`,
			p1: `Laan Labs is a small, independent studio focused on building useful tools for creative people. We believe in open-source software and making powerful tools accessible to everyone.`,
			p2: `OpenPlan3D is built with modern web technologies — SvelteKit, Three.js, and a lot of care for the details that matter.`
		},
		otherApps: {
			title: `Our Other Apps`,
			body: `OpenPlan3D is part of a family of free tools we build on the same principles — no subscription, no account, and open source wherever we can. OpenKitchen3D, OpenLandscape3D and OpenCatio3D exchange plans with OpenPlan3D directly.`
		},
		cta: {
			title: `Start planning today`,
			body: `Free, open source, no signup. Just open and start designing.`,
			// SHORT: button
			source: `View Source Code`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Privacy policy  /privacy
	// A legal text: translate faithfully, without adding or dropping anything.
	// ---------------------------------------------------------------------------------------
	privacy: {
		meta: {
			title: `Privacy Policy | OpenPlan3D`,
			description: `OpenPlan3D privacy policy. Learn what data we collect (almost none), how we use it, and your rights. No accounts, no selling data, no tracking you across the web.`,
			shareDescription: `OpenPlan3D privacy policy. Learn what data we collect (almost none), how we use it, and your rights.`
		},
		// Shown only on the translated versions, not in English. <english> links to the English policy.
		authoritative: `This translation is provided for convenience. The <english>English version</english> of this policy is the authoritative one.`,
		hero: {
			// <hl> is shown in the accent colour
			title: `Privacy <hl>Policy</hl>`,
			sub: `We collect as little as possible, never sell your data, and don't require an account. Here are the details.`,
			// {date} is a full date, already in your language ("July 16, 2026")
			updated: `Last updated: {date}`
		},
		short: {
			title: `The Short Version`,
			items: [
				`You don't need an account to use OpenPlan3D, and we don't ask for personal information.`,
				`Floor plans you create in the editor are stored in your own browser, not on our servers. A copy is uploaded only when you choose to share a plan, and it is kept for a limited time.`,
				`We use privacy-respecting analytics to understand aggregate traffic — never to build a profile of you.`,
				`We never sell your data or share it for advertising.`
			]
		},
		who: {
			title: `Who We Are`,
			// <email> is a link to the address; keep the address as it is
			body: `This website (<b>openplan3d.com</b>) and the OpenPlan3D floor plan editor are operated by Laan Labs ("we", "us", or "our"). This policy explains how we handle information when you visit this site and use our tools. If you have questions, contact us at <email>labs@laan.com</email>.`
		},
		collect: {
			title: `Information We Collect`,
			intro: `OpenPlan3D is designed to work without collecting personal information. Specifically:`,
			providedTitle: `Information you provide`,
			provided: `We do not require an account and do not operate signup, login, or contact forms on this site. If you email us directly, we receive your email address and whatever you choose to include in your message, and we use it only to respond to you.`,
			usageTitle: `Usage and device data`,
			usage: `When you visit the site, our hosting provider and analytics automatically process standard technical information such as your IP address, browser type, device type, referring page, and the pages you view. We use this to keep the site secure and to understand aggregate usage. We do not use it to identify you individually.`,
			plansTitle: `Floor plan data`,
			plans: `Designs, rooms, and furniture you create in the editor are saved locally in your browser (for example, in local storage) and are not uploaded to our servers unless you choose to share them, as described below. Exported files (PNG, SVG, DXF, PDF) are generated in your browser and saved directly to your device.`,
			sharedTitle: `Plans you choose to share`,
			sharedIntro: `Two features upload a copy of a plan to our servers. Neither runs unless you start it:`,
			// <b> marks the name of the feature
			sharedItems: [
				`<b>A link from our apps.</b> When you ask one of our apps for a link or QR code that opens a plan in the web editor, the app uploads the plan without its photos. Anyone who has the link can open that copy. It is deleted after about one day.`,
				`<b>Share with Assistant.</b> This uploads the plan, its notes and, if you leave them included, its photos. The copy can be read only with the share code and secret you are shown. It is deleted after seven days, or at once when you remove the share.`
			],
			sharedOutro: `If you give a share code and secret to an AI assistant, that assistant's provider receives the plan under its own privacy terms. After a copy is deleted, our storage provider can keep it recoverable for up to seven more days before it is gone for good.`
		},
		use: {
			title: `How We Use Information`,
			intro: `We use the limited information described above to:`,
			items: [
				`Operate, maintain, and secure the website;`,
				`Understand aggregate traffic and improve the product;`,
				`Diagnose technical problems and prevent abuse;`,
				`Respond to messages you send us.`
			],
			notSold: `We do <b>not</b> sell your personal information, and we do not use it for third-party advertising or cross-site tracking.`
		},
		cookies: {
			title: `Cookies & Analytics`,
			p1: `We aim to keep tracking minimal. The editor may use browser storage (such as local storage) to remember your work and preferences on your own device — this stays in your browser.`,
			p2: `We may use privacy-respecting analytics to measure aggregate, anonymized traffic (for example, how many people visit a page). Any analytics we use is configured to avoid building an advertising profile of you. Most browsers let you block or delete cookies and local storage through their settings; doing so will not prevent you from using OpenPlan3D.`
		},
		thirdParty: {
			title: `Third-Party Services`,
			intro: `We rely on a small number of trusted providers to run OpenPlan3D:`,
			items: [
				`<b>Hosting infrastructure</b> (Google Firebase / Google Cloud) to serve this website, store the plans you choose to share, and process standard server logs.`,
				`<b>Analytics</b>, where enabled, to measure aggregate site usage.`
			],
			outro: `These providers process data on our behalf under their own privacy and security terms. This site may also link to external sites (such as GitHub or 3D Splat App); their privacy practices are governed by their own policies.`
		},
		retention: {
			title: `Data Retention`,
			body: `Because your designs live in your own browser, you control them — clearing your browser data removes them. Copies you upload by sharing are deleted as described under “Plans you choose to share”. Server logs and aggregate analytics are retained only as long as needed for security and operational purposes, then discarded or anonymized.`
		},
		rights: {
			title: `Your Rights`,
			body: `Depending on where you live (for example, under the EU/UK GDPR or the California CCPA/CPRA), you may have rights to access, correct, delete, or restrict the processing of personal data we hold about you, and to object to certain processing. Since we don't maintain accounts and collect very little personal information, in most cases there is little to no personal data tied to you. To make a request or ask a question, email us at <email>labs@laan.com</email> and we'll respond within a reasonable timeframe.`
		},
		children: {
			title: `Children's Privacy`,
			body: `OpenPlan3D is not directed to children under 13, and we do not knowingly collect personal information from them. If you believe a child has provided us with personal information, please contact us and we will delete it.`
		},
		changes: {
			title: `Changes to This Policy`,
			body: `We may update this policy from time to time. When we do, we'll revise the "Last updated" date above. Significant changes will be reflected on this page, so we encourage you to review it periodically.`
		},
		contact: {
			title: `Contact`,
			body: `Questions about this privacy policy or your data? Reach us at <email>labs@laan.com</email>.`
		},
		cta: {
			title: `Start planning today`,
			body: `Free, open source, no signup. Your designs stay in your browser.`
		}
	}
} as const;

export default en;

/** `T` with every string literal widened to `string`, keeping keys and list lengths exact. */
type Widen<T> = T extends string ? string : { readonly [K in keyof T]: Widen<T[K]> };

/**
 * The shape every language file must have: the same keys as English, lists of the same length.
 * A missing or extra key in a translation is a compile error.
 */
export type Messages = Widen<typeof en>;
