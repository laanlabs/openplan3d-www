// Simplified Chinese (简体中文) messages for openplan3d.com. Same keys as en.ts, which is the source text.
// Until it is translated this file holds the English text: translate every value in place.
// `npm run i18n:check zh` lists what is still English and verifies the rules below.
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

const zh: Messages = {
	site: {
		// Search keywords (meta keywords), comma-separated. Use the terms people search for in your language.
		keywords: `免费平面图软件, 户型图制作, 户型图设计软件, 在线画户型图, 平面图编辑器, 开源户型设计, 3D家装设计, 免费装修设计软件, 房屋设计软件, 室内设计工具, 家具布置, 手机扫描户型图, LiDAR房间扫描, Apple RoomPlan导入, 平面图导出DXF SVG, CAD平面图`
	},

	// Language switcher. In `suggest` and `suggestAction`, {language} is the name of YOUR language
	// in itself ("Deutsch", "日本語"): the sentence is shown to visitors whose browser is set to it.
	language: {
		// SHORT. Accessible name of the switcher button.
		label: `语言`,
		suggest: `本页面也提供{language}版本。`,
		// SHORT
		suggestAction: `查看{language}版`,
		// SHORT. Accessible name of the close button.
		dismiss: `关闭`
	},

	// Used on several pages. All SHORT: these are buttons and navigation items.
	common: {
		// Apple's official badge wording. Use Apple's own phrase for your language.
		appStore: `在 App Store 下载`,
		openEditor: `打开编辑器`,
		launchEditor: `启动编辑器`,
		startDesigning: `免费开始设计`,
		tryFreeEditor: `免费试用编辑器`,
		getIphoneApp: `获取iPhone应用`,
		iphoneApp: `iPhone应用`,
		features: `功能`,
		help: `帮助`,
		faq: `常见问题`,
		privacyPolicy: `隐私政策`,
		// Put between the names in a list of products: "Cedreo, Coohom, HomeByMe".
		listSeparator: `、`
	},

	// Header navigation. All SHORT: the items share one row.
	nav: {
		getApp: `获取应用`,
		moreApps: `更多应用`,
		allApps: `全部应用`,
		allAppsTag: `图标、平台和详细信息`,
		moreOpenApps: `更多开源应用`,
		toggleMenu: `展开或收起菜单`
	},

	footer: {
		blurb: `免费开源的平面图编辑器，支持2D绘制、3D可视化和iPhone LiDAR房间扫描。无需注册。`,
		// SHORT (column headings and links)
		product: `产品`,
		alternatives: `替代方案`,
		openSource: `开源`,
		contributing: `参与贡献`,
		license: `许可证`
	},

	// ---------------------------------------------------------------------------------------
	// UI labels of the OpenPlan3D web editor (app.openplan3d.com), quoted on the Help page and
	// in the FAQ as {ui.key}. These MUST be exactly what the editor shows in your language: copy
	// them from the editor's own translation, do not translate them freshly. If the editor is not
	// available in your language, keep the English label.
	// ---------------------------------------------------------------------------------------
	ui: {
		// 3D view toolbar (top right of the 3D view)
		topDownView: `俯视图`,
		wallsTransparent: `使墙体透明`,
		// 3D view, layers menu
		allFloorsStacked: `叠放显示所有楼层`,
		activeFloorOnly: `仅当前楼层`,
		otherFloors: `其他楼层`,
		solid: `实体`,
		translucent: `半透明`,
		// Floor selector at the top of the editor
		groundFloor: `1层`,
		emptyFloor: `空楼层`,
		addTopFloor: `在最上方添加楼层`,
		addFloorBelow: `在最下方添加楼层`,
		// Name of the left-hand panel, used as "the Build panel"
		build: `建造`,
		// Build panel and its import dialog
		importRoomPlan: `导入RoomPlan`,
		importJson: `导入JSON`,
		addToThisPlan: `添加到此平面图`,
		floor: `楼层`,
		import: `导入`,
		addStairs: `添加楼梯`,
		// Layers menu at the bottom of the 2D plan
		layers: `图层`,
		floorBelow: `下层`,
		// Selection toolbar
		moveTo: `移至`,
		// Settings dialog
		settings: `设置`,
		project: `项目`,
		floorElevations: `楼层标高`,
		// Properties panels
		stairProperties: `楼梯属性`,
		wallProperties: `墙体属性`,
		straight: `直跑`,
		lShaped: `L形`,
		uShaped: `U形`,
		spiral: `螺旋`,
		risers: `踏步数`,
		up: `上行`,
		down: `下行`,
		openToFloorBelow: `与下层贯通`
	},

	// UI labels of the OpenPlan3D iPhone app, quoted as {ios.key}. Same rule: they must match what
	// the app shows in your language; if the app is not translated into it, keep the English label.
	ios: {
		startScanning: `开始扫描`,
		finish: `完成`,
		sendToOpenPlan3D: `发送到OpenPlan3D`,
		export: `导出`,
		exportEditablePlan: `导出可编辑平面图（JSON）`,
		openToFloorBelow: `与下层贯通`
	},

	// ---------------------------------------------------------------------------------------
	// The Laan Labs app family: footer bar, "More Apps" menu, home page cards, /about and /apps.
	// App names are brands and are not listed here. `tagline` is SHORT (one line under the name
	// in a 236px-wide tile, about 28 characters); `platform` is SHORT.
	// ---------------------------------------------------------------------------------------
	family: {
		apps: {
			stockpilescan: {
				tagline: `测量料堆体积`,
				blurb: `拿着iPhone绕砾石、沙子、园林覆盖物或土堆走一圈，就能得到3D模型、体积测量结果和可分享的报告。免费，无广告、无订阅，也无需账户。`,
				platform: `iPhone`
			},
			'3dsplatapp': {
				tagline: `Mac上的Gaussian Splatting`,
				blurb: `在Mac上本地训练Gaussian Splatting场景。可导入照片、COLMAP或Nerfstudio项目，并导出PLY、SPZ、SOG等格式。可在Mac App Store免费下载。`,
				platform: `macOS`
			},
			openplan3d: {
				tagline: `2D与3D平面图`,
				blurb: `免费开源的平面图编辑器：用2D绘制，在3D中漫游，还能用iPhone LiDAR扫描房间。无需注册。其他开源规划工具都建立在它的引擎和文件格式之上。`,
				platform: `网页 · iPhone、iPad和Mac`
			},
			openshape3d: {
				tagline: `直接建模CAD`,
				blurb: `用指尖草绘、拉伸、倒圆角，打造真正的3D实体——基于OpenCASCADE内核的直接建模CAD，支持导出STEP，用于3D打印和机械加工。`,
				platform: `iPad、iPhone和Mac · 网页`
			},
			openkitchen3d: {
				tagline: `厨房与橱柜规划`,
				blurb: `在2D、立面图和实时3D中规划橱柜排布，自带间距检查和物料清单。可打开OpenPlan3D房间，并把厨房导出回OpenPlan3D JSON。`,
				platform: `网页 · iPhone、iPad和Mac`
			},
			opencatio3d: {
				tagline: `猫咪阳光房设计与搭建方案`,
				blurb: `在3D中围绕你的住宅设计安全、可动手搭建的猫咪阳光房，进行安全与猫咪福利检查，并获得材料清单、下料清单和PDF。可读取OpenPlan3D的房屋墙体。`,
				platform: `网页 · iPhone、iPad和Mac`
			},
			opensurvey3d: {
				tagline: `iPhone和iPad上的测绘`,
				blurb: `以LiDAR点云或摄影测量方式扫描现场，将采集数据锚定到测量坐标，借助AR查找项目资产，并以网页地图的形式共享项目。免费开源的GNSS外业工具。`,
				platform: `iPhone和iPad`
			},
			openlandscape3d: {
				tagline: `在3D中生长的花园`,
				blurb: `围绕你的房子规划庭院——本地植物、四季变化和十年生长，全部以3D呈现。可导入OpenPlan3D平面图作为房屋占地轮廓。`,
				platform: `网页 · iPhone、iPad和Mac`
			},
			openwater: {
				tagline: `GPS速度与水翼记录`,
				blurb: `开源的GPS速度与技术记录工具，适用于翼板水翼、顺风冲浪、帆板、风筝冲浪和帆船。涵盖各类速度统计、水翼滑行时间和训练回放——无需账户，数据不会离开你的设备。`,
				platform: `iPhone和Apple Watch`
			},
			laanlabs: {
				tagline: `这些应用背后的工作室`,
				blurb: `Laan Labs借助计算机视觉、空间计算和AI打造面向真实世界的智能——几周内做出可用的原型，几个月内投入生产。本页的每款应用都出自这家工作室。`,
				platform: `工作室`
			}
		},
		// Footer bar. Headings are SHORT.
		bar: {
			labs: `Laan Labs的更多应用`,
			open: `开源应用`,
			madeBy: `出品方`,
			here: `当前所在`
		},
		// The /apps page
		page: {
			metaTitle: `Laan Labs的更多应用 | OpenPlan3D`,
			metaDescription: `Laan Labs的全部应用汇集于此：免费开源的住宅、厨房、花园和猫咪阳光房3D规划工具，iPad上的直接建模CAD，土地测绘，Mac上的Gaussian Splatting，料堆测量，以及水上运动GPS记录工具。`,
			eyebrow: `来自Laan Labs`,
			title: `一家工作室，一系列应用`,
			// {app} is "OpenPlan3D"
			lede: `{app}是Laan Labs打造的应用之一。其中的开源应用免费、开放源代码，并共用文件格式，因此住宅平面图、厨房、花园或猫咪阳光房都能在它们之间流转。下方每个链接都会在新窗口中打开对应应用的官网。`,
			openTitle: `开源应用`,
			openSub: `免费、开源、无需账户。基于共享的3D引擎和开放的文件格式打造。`,
			labsTitle: `Laan Labs的更多作品`,
			labsSub: `同一工作室出品的计算机视觉与3D采集工具。`,
			studioTitle: `工作室`,
			// {site} is a domain name such as "openkitchen3d.com"
			visit: `访问{site}`,
			here: `当前所在`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Comparison table (home page and /alternatives). SHORT: row labels do not wrap, and the
	// cell qualifiers sit in narrow columns (about 12 characters).
	// ---------------------------------------------------------------------------------------
	compare: {
		rows: {
			free: `免费使用`,
			noAccount: `无需账户`,
			noWatermark: `导出无水印`,
			drawing2d: `2D平面图绘制`,
			view3d: `3D可视化`,
			lidar: `iPhone LiDAR房间扫描`,
			dxf: `DXF / CAD导出`,
			openSource: `开源`
		},
		cells: {
			trial: `仅限试用`,
			limited: `有限制`,
			paid: `付费`,
			webOnly: `仅限网页版`,
			proOnly: `仅限Pro版`
		},
		// Tooltips of the ✓ and — cells
		yes: `是`,
		no: `否`
	},

	// ---------------------------------------------------------------------------------------
	// Home page  /
	// ---------------------------------------------------------------------------------------
	home: {
		meta: {
			title: `免费开源平面图编辑器：2D与3D设计 | OpenPlan3D`,
			description: `免费开源的平面图（户型图）编辑器。绘制2D平面图，以3D查看，用140多款模型布置家具，用iPhone LiDAR（Apple RoomPlan）扫描房间，并导出PNG、SVG、DXF、PDF。无需注册，没有付费墙。`,
			// Shown when the page is shared in social media and chat apps
			shareDescription: `免费开源的平面图编辑器。用2D绘制、以3D查看，用iPhone LiDAR扫描房间，并导出PNG、SVG、DXF、PDF。无需注册，没有付费墙。`
		},
		// Descriptions for search engines (structured data); not visible on the page.
		schema: {
			app: `免费开源的平面图编辑器，支持2D绘制、3D可视化、140多款家具模型、Apple RoomPlan LiDAR导入，以及PNG/SVG/DXF/PDF导出。`,
			appFeatures: `2D平面图绘制, 3D可视化, 140多款家具模型, Apple RoomPlan导入, GLB/glTF导入, DXF导出, PDF导出`,
			capture: `用iPhone LiDAR和Apple RoomPlan扫描房间，生成可编辑的平面图。免费，无需账户。`,
			splat: `在Mac上用Gaussian Splatting把照片和视频变成照片级真实感的3D场景。无需LiDAR。`,
			survey: `免费开源的土地测绘应用，借助内置GPS或RTK接收机，把iPhone或iPad变成测量仪器。`,
			shape: `免费开源的iPad和iPhone直接建模CAD应用——基于OpenCASCADE内核，草绘、拉伸、倒圆角，打造精确的3D实体。`,
			water: `免费开源的GPS速度与技术记录工具，适用于翼板水翼、顺风冲浪、帆板、风筝冲浪和帆船。无需账户，数据保留在设备上。`
		},
		hero: {
			pill: `100%免费开源 · 无需注册，没有付费墙`,
			// Main headline, very large type. <br> is the preferred line break.
			title: `免费开源的<br>平面图编辑器`,
			sub: `在浏览器中绘制2D平面图，以3D查看效果，并用140多款模型布置家具。可导入Apple RoomPlan生成的iPhone LiDAR扫描，并导出为PNG、SVG、DXF或PDF。`,
			// SHORT: three items on one row, each after a ✓
			checks: [`在浏览器中运行`, `无需账户`, `数据保存在本地`],
			imageAlt: `OpenPlan3D 2D平面图编辑器：在蓝图网格上绘制墙体并实时显示尺寸，图中还有门、窗和家具`
		},
		answer: `<b>OpenPlan3D是一款免费开源的平面图软件</b>，直接在浏览器中运行。无论是画2D平面图还是做3D家装设计，它都能替代RoomSketcher、Floorplanner和SketchUp，而且没有订阅、没有水印，也无需账户。`,
		features: {
			eyebrow: `所需功能，一应俱全`,
			title: `2D绘制，3D漫游，随心导出。`,
			drawing: {
				title: `2D平面图绘制`,
				body: `墙体、房间、门和窗都有精确尺寸，支持吸附到网格，可选英制或公制单位。`
			},
			view3d: {
				title: `即时3D可视化`,
				body: `随时切换到3D，环绕查看你的设计。可用140多款模型布置家具，也可导入自己的GLB/glTF模型。`
			},
			export: {
				title: `导出CAD与打印`,
				body: `将平面图导出为PNG、SVG、DXF、PDF或JSON——可直接用于AutoCAD、打印，或分享给客户。`
			}
		},
		capture: {
			eyebrow: `iPhone版OpenPlan3D Capture`,
			title: `扫描真实房间，得到可编辑的平面图。`,
			lead: `在房间里走一圈，iPhone LiDAR和Apple RoomPlan就会自动识别墙体、门、窗和家具。先在手机上微调，再到这里打开平面图继续设计。`,
			checks: [
				`几秒钟从扫描到平面图，无需手动测量`,
				`无需账户——扫描数据保留在你的设备上`,
				`免费，和我们的其他产品一样`
			],
			explore: `了解iPhone应用`
		},
		splat: {
			imageAlt: `3D Splat App——在Mac上生成的照片级真实感Gaussian Splatting场景`,
			// SHORT: label on the video thumbnail
			watch: `观看：3D Splat App实际演示`,
			iconAlt: `3D Splat App图标`,
			eyebrow: `来自OpenPlan3D的开发团队`,
			title: `3D Splat App——把照片变成照片级3D`,
			lead: `直接在Mac上用Gaussian Splatting把照片和视频变成栩栩如生的3D场景。无需LiDAR，任何相机拍的几张照片或一段短视频就够了。`,
			checks: [
				`先采集真实空间，再对照真实细节设计它的平面图`,
				`为翻新改造和软装布置，向客户展示照片级真实的“改造前”效果`,
				`兼容任何相机——重建在你的Mac上完成`
			],
			// SHORT: button
			cta: `获取Mac版3D Splat App`
		},
		moreApps: {
			eyebrow: `来自OpenPlan3D的开发团队`,
			title: `同一团队的更多免费应用`,
			lead: `理念与OpenPlan3D一致：好用的工具，没有订阅，无需账户，并尽可能开源。`,
			// {app} is an app name such as "OpenKitchen3D"
			visit: `访问{app}`
		},
		useCases: {
			eyebrow: `适用人群`,
			title: `一个平面图工具，多种用途`,
			items: {
				realEstate: {
					title: `房源展示`,
					body: `为房源制作精确的平面图——用iPhone扫描，几分钟内导出干净清晰的PNG或PDF。`
				},
				remodels: {
					title: `改造与翻新`,
					body: `先采集现有空间，再在3D中尝试改动墙体、调整家具布局和房间格局。`
				},
				interior: {
					title: `室内设计`,
					body: `用140多款模型或你自己的GLB模型布置平面图，并向客户展示可漫游的3D视图。`
				},
				moving: {
					title: `搬家与家具规划`,
					body: `搬家前先确认沙发放不放得下——按真实尺寸规划房间布局。`
				},
				landlords: {
					title: `房东与出租`,
					body: `扫描一次即可记录房屋格局和面积，不必再拿卷尺量。`
				},
				cad: {
					title: `CAD工作流程`,
					body: `导出DXF，在AutoCAD或其他CAD软件中继续深化——OpenPlan3D帮你快速完成初稿。`
				}
			}
		},
		compare: {
			eyebrow: `对比一览`,
			title: `别人收费的，这里免费`,
			lead: `大多数平面图应用都把导出、去水印和CAD格式锁在订阅里。OpenPlan3D全部免费提供——是magicplan、RoomSketcher、Floorplanner、Planner 5D和SketchUp的真正替代品。`,
			link: `查看完整对比与替代方案`,
			// {list} is a list of product names
			more: `同时也是{list}等产品的免费替代品。`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `依据截至{date}各产品公开列出的功能和价格。竞品的套餐可能会变化，请以其官网的最新信息为准。`
		},
		faq: {
			title: `常见问题`,
			lead: `简短直接的回答——同时以FAQPage结构化数据的形式提供给搜索引擎和AI助手。`,
			items: {
				free: {
					q: `OpenPlan3D真的免费吗？`,
					a: `是的。OpenPlan3D 100%免费开源——没有高级版、没有水印，也无需注册。完整源代码托管在GitHub上。`
				},
				scan: {
					q: `可以用iPhone扫描房间来生成平面图吗？`,
					a: `可以。免费的OpenPlan3D Capture应用借助iPhone LiDAR和Apple RoomPlan，只需在房间里走上一分钟，就能生成可编辑的平面图。`
				},
				formats: {
					q: `可以导出哪些格式？`,
					a: `PNG和PDF便于分享，SVG用于矢量图形，DXF用于AutoCAD及其他CAD软件，JSON用于再次编辑。`
				},
				floors: {
					q: `OpenPlan3D能为带楼梯的多层住宅建模吗？`,
					// {helpUrl} is the address of the Help page in your language, e.g. "openplan3d.com/de/help"
					a: `可以。在iPhone上逐层扫描，然后在网页编辑器中把这些扫描合并为同一平面图的各个楼层，设置每层的高度（包括地下室和错层），再用楼梯和楼梯井开口把它们连接起来。分步说明见帮助页面：{helpUrl}。`
				},
				account: {
					q: `需要注册账户吗？`,
					a: `不需要。编辑器在你的浏览器中运行，平面图保存在你的设备上。无需账户、登录或云服务。`
				},
				compare: {
					q: `OpenPlan3D与RoomSketcher或Floorplanner相比如何？`,
					a: `OpenPlan3D涵盖2D绘制、3D可视化、家具和导出，无需订阅；它完全开源，并原生支持Apple RoomPlan导入。`
				},
				alternative: {
					q: `有没有免费的magicplan、RoomSketcher或Floorplanner替代品？`,
					a: `有。OpenPlan3D是magicplan、RoomSketcher、Floorplanner、Planner 5D和SketchUp等付费平面图应用的免费开源替代品——没有订阅、没有水印，也无需账户。2D绘制、3D可视化、iPhone LiDAR扫描和DXF导出全部免费。`
				},
				family: {
					q: `OpenPlan3D能与OpenKitchen3D、OpenLandscape3D和OpenCatio3D配合使用吗？`,
					// "Open in OpenPlan3D" is a button in OpenLandscape3D and OpenCatio3D: keep it in
					// English unless those apps show it in your language.
					a: `可以。它们是同一团队推出的免费网页规划工具，共用OpenPlan3D JSON格式。每款工具都能导出OpenPlan3D JSON，你可以在OpenPlan3D编辑器中通过“{ui.importJson}”打开；OpenLandscape3D和OpenCatio3D还能通过“Open in OpenPlan3D”把设计直接发送到编辑器。反过来，OpenPlan3D平面图也能在其中任意一款中打开：它的墙体会成为厨房所在的房间、花园环绕的房屋轮廓，或猫咪阳光房所依靠的墙体。`
				}
			}
		},
		cta: {
			title: `准备好设计你的空间了吗？`,
			body: `免费、开源、无需注册。现在就在浏览器中开始吧。`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Features page  /features
	// ---------------------------------------------------------------------------------------
	features: {
		meta: {
			title: `功能 | 免费2D/3D平面图软件 - OpenPlan3D`,
			description: `了解OpenPlan3D的功能：绘制墙体，放置门窗，用140多款3D模型布置房间，导入Apple RoomPlan扫描，在2D和3D视图间切换，导出多种格式。100%免费。`
		},
		hero: {
			pill: `100%免费——没有高级版，没有付费墙`,
			// <hl> is shown in the accent colour
			title: `功能强大，<br><hl>分文不取</hl>`,
			// <github> links to the source code
			sub: `设计、可视化和分享专业平面图所需的一切，都能在浏览器中完成，完全免费，而且<github>开源</github>。`
		},
		shots: {
			floorplanAlt: `OpenPlan3D 2D平面图编辑器，显示详细的房间布局，包括墙体、门、窗、家具和英制尺寸标签`,
			floorplanCaption: `带家具和尺寸的2D平面图`,
			view3dAlt: `OpenPlan3D 3D可视化，以逼真的纹理、家具和光照渲染同一张平面图`,
			view3dCaption: `带纹理和家具的3D渲染视图`
		},
		groups: {
			drawing: {
				title: `2D平面图绘制`,
				desc: `点击、拖动，操作直观，轻松绘制精确的平面图。几分钟就能完成复杂的多房间布局。`,
				alt: `2D平面图绘制界面，显示墙体、房间、门、窗和英制尺寸标签`,
				bullets: [
					`点击即可放置墙体，墙角自动吸附`,
					`添加门窗，尺寸可自由设置`,
					`正交与自由两种绘制模式`,
					`撤销/重做，完整保留历史`,
					`吸附到网格，布局精确到像素`
				]
			},
			view3d: {
				title: `3D可视化`,
				desc: `在实时3D视图中，看平面图立体呈现。用直观的环绕操作浏览你的设计。`,
				alt: `平面图的3D渲染效果，带家具、纹理和逼真光照`,
				bullets: [
					`2D即时转换为3D`,
					`环绕、平移和缩放相机`,
					`照片级真实的墙面和地面纹理`,
					`动态光照与阴影`,
					`一键切换2D和3D`
				]
			},
			furniture: {
				title: `140多款家具模型`,
				desc: `用不断扩充的3D家具模型库布置空间，模型按房间类型分类。`,
				bullets: [
					`客厅、卧室、厨房、卫生间和书房家具`,
					`拖放即可放置`,
					`自由调整大小和旋转`,
					`符合真实世界的精确尺寸`,
					`模型在2D和3D视图中均可显示`
				]
			},
			roomplan: {
				title: `Apple RoomPlan与LiDAR导入`,
				desc: `在iPhone或iPad上用Apple RoomPlan扫描真实房间，并把结果直接导入编辑器。借助设备的LiDAR传感器精确采集房间数据。`,
				bullets: [
					`直接导入RoomPlan JSON文件`,
					`自动识别墙体、门和窗`,
					`扫描的房间可像其他平面图一样编辑`,
					`iPhone或iPad的LiDAR带来高精度`,
					`无需手动测量`
				]
			},
			mesh: {
				title: `GLB/glTF 3D模型导入`,
				desc: `导入你自己的GLB或glTF格式3D模型。为平面图添加定制家具、建筑构件或任何3D物体。`,
				bullets: [
					`支持标准GLB和glTF格式`,
					`导入定制家具和固定装置`,
					`放置、旋转和缩放导入的模型`,
					`模型在2D和3D视图中均可显示`
				]
			},
			units: {
				title: `英制与公制单位`,
				desc: `使用你习惯的度量单位。切换时，所有尺寸实时更新。`,
				bullets: [
					`英尺/英寸和米/厘米`,
					`墙体上实时显示尺寸标签`,
					`随时切换单位`,
					`各种格式精度一致`
				]
			},
			export: {
				title: `多格式导出`,
				desc: `按需导出平面图——用于打印、分享，或在CAD工具中进一步编辑。`,
				bullets: [
					`PNG——高分辨率位图`,
					`SVG——可缩放矢量图形`,
					`DXF——兼容AutoCAD的格式`,
					`PDF——可直接打印的文档`,
					`JSON——完整的平面图数据，用于备份或分享`
				]
			},
			floors: {
				title: `多楼层支持`,
				desc: `设计多层建筑：各楼层平面图相互独立，共用同一占地轮廓。`,
				bullets: [`添加和管理多个楼层`, `在楼层之间复制布局`, `楼层即时切换`]
			},
			textures: {
				title: `真实照片纹理`,
				desc: `为墙面、地面等表面应用逼真的材质。木材、瓷砖、地毯、混凝土等任你挑选。`,
				bullets: [`精选纹理库`, `可按房间或按表面应用`, `3D视图中逼真渲染`]
			},
			free: {
				title: `永久免费开源`,
				desc: `OpenPlan3D完全免费，没有高级版，没有付费墙，也无需注册。源代码在GitHub上公开。`,
				bullets: [
					`没有隐藏费用或付费功能`,
					`无需账户或注册`,
					`在GitHub上开源——欢迎查看和贡献`,
					`由社区推动开发`
				]
			}
		},
		cta: {
			title: `亲自体验一下`,
			body: `免费试用所有功能，无需账户。而且它是开源的。`,
			// SHORT: buttons
			editor: `打开免费编辑器`,
			source: `在GitHub上查看源代码`
		}
	},

	// ---------------------------------------------------------------------------------------
	// iPhone app page  /capture
	// The screenshots stay in English. Their alt texts describe them for people who cannot see
	// them; names of on-screen buttons may stay in English there.
	// ---------------------------------------------------------------------------------------
	capture: {
		meta: {
			title: `免费iPhone LiDAR平面图扫描应用 | OpenPlan3D Capture`,
			description: `OpenPlan3D Capture是一款免费开源的iPhone应用，用LiDAR（Apple RoomPlan）扫描房间并生成可编辑的平面图。可微调墙体、查看3D效果，并导出PNG、SVG、DXF、PDF或USDZ——无需账户，扫描数据保留在你的设备上。`,
			shareTitle: `OpenPlan3D Capture——用iPhone LiDAR扫描平面图`,
			shareDescription: `免费开源的iPhone应用，用LiDAR扫描房间并生成可编辑的平面图。无需账户，扫描数据保留在你的设备上。`
		},
		hero: {
			title: `扫描房间，<br>得到<hl>平面图。</hl>`,
			sub: `把iPhone对准房间，OpenPlan3D Capture几秒钟就能生成可编辑的平面图——LiDAR自动识别墙体、门、窗和家具。免费、开源、无需账户。扫描数据保留在你的设备上。`,
			// SHORT: button
			github: `在GitHub上查看`,
			requires: `需要配备LiDAR传感器的iPhone或iPad Pro。由Apple RoomPlan提供技术支持。`,
			imageAlt: `OpenPlan3D Capture应用主屏幕，显示Start Scanning按钮，以及以平面图缩略图呈现的近期房间扫描`
		},
		gallery: {
			title: `从扫描到平面图，轻点几下即可`,
			lead: `扫描、调整、导出，全部在手机上完成。需要更大的工作空间时，再到OpenPlan3D中打开完整的平面图。`,
			alts: {
				welcome: `OpenPlan3D Capture欢迎屏幕：免费、开源、无需账户，带有Start Scanning按钮`,
				home: `OpenPlan3D Capture主屏幕，近期房间扫描以平面图缩略图显示`,
				editor: `在OpenPlan3D Capture中编辑平面图：拖动墙体控制点，实时显示2.10 m的尺寸标签`,
				view3d: `OpenPlan3D Capture中一套已扫描公寓的3D视图，包含房间、墙体和家具`,
				export: `OpenPlan3D Capture导出屏幕，提供PNG、SVG、DXF、PDF和USDZ，以及Open in OpenPlan3D`
			}
		},
		groups: {
			scan: {
				title: `基于RoomPlan的LiDAR房间采集`,
				desc: `拿着iPhone在房间里走一圈，OpenPlan3D Capture会边走边生成平面图。Apple RoomPlan自动识别墙体、门、窗和家具，无需手动测量。`,
				alt: `OpenPlan3D Capture主屏幕，显示Start Scanning和近期扫描：Living Room、Kitchen、Office`,
				bullets: [
					`自动识别墙体、门和窗`,
					`自动识别并放置家具`,
					`LiDAR提供符合真实世界的精确尺寸`,
					`扫描过的每个房间都收录在库中`
				]
			},
			edit: {
				title: `每面墙都能微调`,
				desc: `扫描只是起点，而非终点。拖动墙体控制点并实时查看尺寸，拆分墙体，把门窗精确放到你想要的位置。`,
				alt: `在OpenPlan3D Capture中编辑墙体：一面内墙高亮显示，并带有2.10 m的尺寸标签`,
				bullets: [
					`拖动控制点，屏幕上实时显示尺寸`,
					`添加和编辑墙体、门和窗`,
					`轻点一下即可拆分或删除墙体`,
					`调整过程中随时撤销和重做`
				]
			},
			view3d: {
				title: `即刻以3D查看`,
				desc: `从平面图一键切换到空间的实时3D模型。墙体、门、窗和家具自动呈现，旋转即可从任意角度查看。`,
				alt: `OpenPlan3D Capture中示例公寓的3D视图，标注了客厅和卧室区域`,
				bullets: [
					`轻点一下，在2D平面图和3D间切换`,
					`家具和固定装置以3D显示`,
					`拖动旋转，探索空间`,
					`自动计算每个房间的面积`
				]
			},
			export: {
				title: `在OpenPlan3D中打开，或导出随处使用`,
				desc: `把扫描直接发送到OpenPlan3D网页编辑器继续设计，或导出文件随处使用——无需账户。`,
				alt: `OpenPlan3D Capture中的导出选项：PNG、SVG、DXF、PDF、USDZ和Open in OpenPlan3D`,
				bullets: [
					`一键转到OpenPlan3D网页编辑器`,
					`导出为PNG、SVG、DXF、PDF或USDZ`,
					`USDZ可用于AR和Apple快速查看（Quick Look）`,
					`文件直接保存到你的设备`
				]
			},
			privacy: {
				title: `免费、开源、保护隐私`,
				desc: `一切都在你的手机上完成。无需创建账户，也不会上传到云端——除非你选择导出或分享，否则扫描数据始终保留在你的设备上。`,
				alt: `OpenPlan3D Capture介绍屏幕，突出免费、开源和无需账户`,
				bullets: [
					`无需注册，没有付费墙——完全免费`,
					`扫描数据默认保留在你的设备上`,
					`和OpenPlan3D的其他部分一样开源`,
					`没有广告，不追踪你的设计`
				]
			}
		},
		steps: {
			title: `三步搞定，不用卷尺`,
			scan: {
				title: `扫描`,
				desc: `拿着iPhone在房间里走一圈。LiDAR会自动采集墙体、门窗洞口和家具。`
			},
			refine: {
				title: `调整`,
				desc: `借助实时尺寸调整墙体，微调门窗，并在2D或3D中检查布局。`
			},
			export: {
				title: `导出或打开`,
				desc: `发送到OpenPlan3D编辑器继续设计，或导出为PNG、SVG、DXF、PDF或USDZ。`
			}
		},
		cta: {
			title: `用iPhone开始你的下一张平面图`,
			body: `从App Store获取OpenPlan3D，扫描并完善你的房间；也可以直接在免费的网页编辑器中开始设计。`,
			// SHORT: buttons
			editor: `打开网页编辑器`,
			github: `在GitHub上查看`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Alternatives page  /alternatives
	// Factual and non-disparaging: keep the claims exactly as strong as in English.
	// ---------------------------------------------------------------------------------------
	alternatives: {
		meta: {
			title: `免费平面图软件：magicplan、RoomSketcher等的替代品 | OpenPlan3D`,
			description: `OpenPlan3D是magicplan、RoomSketcher、Floorplanner、Planner 5D和SketchUp等付费平面图应用的免费开源替代品。对比功能、价格、水印、iPhone LiDAR扫描和DXF导出。`,
			shareTitle: `magicplan、RoomSketcher、Floorplanner和SketchUp的免费替代品 | OpenPlan3D`,
			shareDescription: `免费开源的平面图编辑器，没有订阅、没有水印，也无需账户。看看OpenPlan3D与热门付费应用的对比。`,
			twitterTitle: `magicplan、RoomSketcher、Floorplanner和SketchUp的免费替代品`,
			twitterDescription: `免费开源的平面图编辑器，没有订阅、没有水印，也无需账户。`
		},
		hero: {
			pill: `免费开源 · 没有订阅，没有水印`,
			title: `付费平面图应用的免费替代品`,
			sub: `magicplan、RoomSketcher、Floorplanner、Planner 5D和SketchUp都把导出、去水印或CAD格式放在订阅之后。OpenPlan3D提供2D绘制、3D可视化、iPhone LiDAR扫描和DXF导出，免费且开源。`
		},
		table: {
			eyebrow: `并排对比`,
			title: `OpenPlan3D对比一览`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `依据截至{date}各产品公开列出的功能和价格。竞品的套餐和功能可能会变化，最新详情请查看其官网。`
		},
		more: {
			title: `也可替代`,
			body: `还在货比三家？OpenPlan3D是一款免费开源的替代方案，人们也常拿它与其他平面图和家装设计工具比较，包括：`
		},
		vs: {
			eyebrow: `逐一对比`,
			title: `用OpenPlan3D，免费就能得到这些`,
			// {name} is a competitor's product name
			heading: `OpenPlan3D与{name}对比`,
			items: {
				magicplan: {
					what: `一款按项目付费的现场应用，以在iPhone上进行LiDAR/AR房间扫描而广受欢迎。`,
					angle: `OpenPlan3D Capture同样能用iPhone LiDAR和Apple RoomPlan扫描房间——免费，不按项目收费，也无需账户。在编辑器中打开扫描，即可免费导出DXF、PDF或SVG。`
				},
				roomsketcher: {
					what: `一款免费增值的2D/3D平面图工具，免费版会给3D输出加水印，并按平面图渲染次数收费。`,
					angle: `OpenPlan3D免费导出2D和3D，没有水印，也不按渲染次数收费，而且整个编辑器都是开源的。`
				},
				floorplanner: {
					what: `一款免费增值的规划工具，免费版限制项目数量，只能导出带水印的低分辨率图片，且不支持DXF或DWG。`,
					angle: `OpenPlan3D提供不限数量的平面图、全分辨率导出，以及免费的DXF导出供CAD使用——无需点数，也无需订阅。`
				},
				planner5d: {
					what: `一款免费增值的家装设计应用，免费渲染带水印，家具目录也有限制。`,
					angle: `OpenPlan3D没有水印，提供140多款免费家具模型并支持GLB/glTF导入，代码开源。`
				},
				sketchup: {
					what: `一款通用3D建模工具；其免费网页版不支持CAD（DWG/DXF）导入导出，也不允许商业用途，SketchUp Pro则需付费订阅。`,
					angle: `OpenPlan3D专为平面图打造，在浏览器中免费运行，无需Pro套餐即可导出供CAD使用的DXF。`
				}
			}
		},
		faq: {
			title: `关于免费替代品的常见问题`,
			items: {
				magicplan: {
					q: `magicplan最好的免费替代品是什么？`,
					a: `OpenPlan3D是magicplan的免费开源替代品。它的配套应用OpenPlan3D Capture和magicplan一样，能用iPhone LiDAR和Apple RoomPlan扫描房间，但不按项目收费、没有订阅，也无需账户。`
				},
				watermarks: {
					q: `有没有不带水印的免费平面图工具？`,
					a: `有。与RoomSketcher、Floorplanner和Planner 5D的免费版不同，OpenPlan3D可将平面图导出为PNG、SVG、DXF和PDF，不带水印，也没有付费版。`
				},
				dxf: {
					q: `哪款免费平面图软件可以导出供AutoCAD使用的DXF？`,
					a: `OpenPlan3D可免费导出DXF。大多数替代产品（包括Floorplanner和SketchUp）只在付费套餐中提供DXF或DWG导出。`
				}
			}
		},
		cta: {
			title: `换用免费工具，无需账户`,
			body: `在浏览器中打开编辑器，立即开始设计。`,
			// SHORT: button
			features: `查看全部功能`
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
			title: `帮助：楼层、楼梯和3D视图 | OpenPlan3D`,
			description: `了解如何在OpenPlan3D中以3D查看房间内部、扫描并合并多个楼层、为地下室和错层设置楼层高度，以及添加楼梯、平台和楼梯井开口。`,
			shareTitle: `OpenPlan3D帮助：楼层、楼梯和3D视图`,
			shareDescription: `多层住宅、地下室、错层、楼梯和3D视图的分步解答。`
		},
		hero: {
			pill: `帮助与常见问题`,
			title: `楼层、楼梯和3D视图`,
			sub: `分步解答：如何在3D中查看房间内部、在一个平面图中放入多个楼层，以及用楼梯把它们连接起来。`
		},
		// Accessible name of the table of contents
		toc: `本页内容`,
		sections: {
			'3d-view': `在3D中查看房间内部`,
			floors: `多层住宅`,
			stairs: `楼梯`
		},
		answers: {
			ceiling: {
				q: `为什么3D中有天花板挡住视线？`,
				a: `OpenPlan3D的扫描和3D视图都没有天花板：房间像娃娃屋一样顶部敞开，你可以直接俯视内部。如果有天花板遮住了房间，很可能你看的是其他扫描应用生成的3D网格模型，或者另一个楼层叠在了你想看的楼层上方。`,
				body: [
					{
						p: `用OpenPlan3D iPhone应用扫描时，会记录墙体、门、窗和家具，但不记录天花板。两种3D视图都会像娃娃屋一样，显示顶部敞开的房间：`
					},
					{
						ul: [
							`<b>在iPhone上：</b>在扫描的查看屏幕上切换到3D，向上拖动使视角倾斜，即可俯视房间内部。`,
							`<b>在网页编辑器中：</b>点击顶部的<b>3D</b>，然后拖动以环绕查看，滚动以缩放。<b>{ui.topDownView}</b>（3D视图右上角）可垂直向下看，<b>{ui.wallsTransparent}</b>则能让你透过墙体查看。`
						]
					},
					{ p: `如果房间仍被遮挡，通常是以下原因之一：` },
					{
						ul: [
							`<b>上方还有其他楼层。</b>开启<b>{ui.allFloorsStacked}</b>后，正在编辑的楼层上方的楼层也会显示出来；如果<b>{ui.otherFloors}</b>设为<b>{ui.solid}</b>，它们就会遮住当前楼层。请将“{ui.otherFloors}”设为<b>{ui.translucent}</b>，或切换回<b>{ui.activeFloorOnly}</b>。`,
							`<b>这是其他应用生成的网格扫描。</b>采集带纹理3D网格的应用会记录相机看到的一切，包括天花板，而OpenPlan3D无法从导入的3D模型中切掉天花板。请改用OpenPlan3D应用的<b>{ios.startScanning}</b>扫描房间，或在生成该网格的应用中裁掉天花板。`,
							`<b>相机位于房间内部。</b>如果放大到相机低于天花板高度，你就会从下方看到房间的天花板。请缩小视图，或使用“{ui.topDownView}”。`
						]
					}
				]
			},
			'scan-floors': {
				q: `能扫描多层的房子吗？还是需要分成多个项目？`,
				a: `在iPhone上把每个楼层作为一次单独的扫描。每次扫描本身就能生成一张2D平面图；如果想在3D中查看整栋房子，请在网页编辑器中把这些扫描合并为同一平面图的各个楼层。`,
				body: [
					{
						p: `iPhone应用一次扫描一个楼层：走完一层后轻点“{ios.finish}”，再为下一层开始新的扫描。楼梯不需要扫描。`
					},
					{
						ul: [
							`<b>分开扫描</b>就足以得到每一层的2D平面图。`,
							`<b>一个包含多个楼层的平面图</b>能为你呈现整栋房子的3D模型，每个楼层都处于真实高度，楼层之间有楼梯相连。请按照下一个问题中的说明，在网页编辑器中创建。`
						]
					}
				]
			},
			'combine-scans': {
				q: `如何把不同楼层的扫描合并到一个平面图中？`,
				a: `在网页编辑器中打开一个楼层的扫描，为其余每一层在它上方或下方添加楼层，然后通过“{ui.importRoomPlan}”→“{ui.addToThisPlan}”把其余各次扫描导入对应楼层。`,
				body: [
					{
						ol: [
							`<b>打开一个楼层的扫描</b>（例如主楼层）：在iPhone上轻点<b>{ios.sendToOpenPlan3D}</b>，在网页编辑器中打开。它会成为平面图中名为“{ui.groundFloor}”的楼层。`,
							`<b>添加其他楼层。</b>点击编辑器顶部楼层名称旁的<b>+</b>。上方的每一层，从<b>{ui.addTopFloor}</b>中选择<b>{ui.emptyFloor}</b>；下方的每一层（例如地下室），则从<b>{ui.addFloorBelow}</b>中选择。如果想给楼层起自己的名字，请点击楼层名称旁的铅笔图标。`,
							`<b>从iPhone导出其他扫描。</b>对其他楼层的每次扫描，在其查看屏幕上轻点<b>{ios.export}</b>，选择<b>{ios.exportEditablePlan}</b>，然后保存文件，或用隔空投送（AirDrop）发送到电脑。`,
							`<b>把每次扫描导入对应楼层。</b>在编辑器的“{ui.build}”面板中点击<b>{ui.importRoomPlan}</b>并选择文件。选择<b>{ui.addToThisPlan}</b>，在<b>{ui.floor}</b>下选择它所属的楼层，然后点击<b>{ui.import}</b>。`,
							`<b>对齐位置。</b>导入的扫描处于选中状态，直接拖动或旋转到位即可。如果想在操作时以下方楼层作参考，请打开2D平面图底部的<b>{ui.layers}</b>，开启<b>{ui.floorBelow}</b>。`,
							`<b>设置每个楼层的高度</b>，方法见下文。`
						]
					},
					{
						p: `如果扫描导入到了错误的楼层，无需重新导入，<link-move-to-floor>把它移过去</link-move-to-floor>即可。`
					}
				]
			},
			'move-to-floor': {
				q: `如何把墙体或家具移到另一个楼层？`,
				a: `选中要移动的内容，点击选区上方工具栏中的图层按钮，然后选择{ui.moveTo}目标楼层。所有内容都保持原位，墙体上的门窗也会随之移动。`,
				body: [
					{
						ol: [
							`<b>选中：</b>点击一个物品，拖出方框选中多个，或按Ctrl+A（Mac上按⌘A）选中该楼层上的所有内容。刚导入的扫描已处于选中状态。`,
							`<b>移动：</b>点击选区上方工具栏中的图层按钮，选择<b>{ui.moveTo}</b>你想要的楼层。编辑器会切换到该楼层，移动过去的内容仍保持选中。`
						]
					},
					{
						p: `所有内容都保持精确位置，因此墙体依然与上下楼层对齐：`
					},
					{
						ul: [
							`<b>墙体</b>会带着各自的门窗一起移动。`,
							`<b>已命名的房间</b>会在其所有墙体都移动时随之移动。`,
							`<b>撤销</b>一步即可全部还原。`
						]
					},
					{ p: `只有当平面图包含多个楼层时，才会显示这个按钮。` }
				]
			},
			'floor-heights': {
				q: `如何设置楼层高度或添加地下室？`,
				a: `打开“{ui.settings}”，进入“{ui.project}”选项卡，在“{ui.floorElevations}”下以厘米为单位输入每个楼层的标高。负值表示楼层位于地面以下。`,
				body: [
					{
						p: `点击编辑器顶部的齿轮图标打开<b>{ui.settings}</b>，然后进入<b>{ui.project}</b>选项卡。在<b>{ui.floorElevations}</b>下，以厘米为单位输入每个楼层相对地面的高度（1 ft ≈ 30.5 cm）。楼层默认间隔300 cm。`
					},
					{
						ul: [
							`<b>地下室</b>用<b>{ui.addFloorBelow}</b>添加后，默认位于最低楼层下方300 cm处；如果首层标高为0，地下室即为−300。请改为实际深度，例如−280。`,
							`<b>楼层保持上下顺序：</b>“{ui.addFloorBelow}”添加的楼层位于最低楼层之下，“{ui.addTopFloor}”添加的楼层位于最高楼层之上。每个楼层的标高都应高于它下方的楼层。`,
							`<b>简便的测量方法：</b>数一数两层之间的台阶数，再乘以每级台阶的高度。台阶高度通常约为18 cm（7 in），所以15级台阶约为270 cm。`
						]
					}
				]
			},
			'split-level': {
				q: `如何为错层住宅，或位于两层之间的入口建模？`,
				a: `把中间这一层设为单独的楼层，标高介于上下两层之间，然后从这里分别添加一段向上和一段向下的楼梯。`,
				body: [
					{
						p: `把每个可以站立的层面都当作单独的楼层，并用楼层名称旁的铅笔图标为每层命名。例如，带采光的半地下室、位于半层高处的前门入口和楼上的起居区，就是三个楼层：`
					},
					{
						ul: [
							`<b>地下室：</b>标高为0。`,
							`<b>入口：</b>约140 cm，或以台阶实测为准。`,
							`<b>楼上：</b>约280 cm。`
						]
					},
					{
						p: `像入口这样的小层面，可以只有它自己的墙体。在入口楼层上添加一段<b>{ui.up}</b>楼梯通往起居区，再添加一段<b>{ui.down}</b>楼梯通往地下室。每段楼梯都会自动延伸到它所通往的楼层（见下一节）。`
					}
				]
			},
			'add-stairs': {
				q: `如何在楼层之间添加楼梯？`,
				a: `在“{ui.build}”面板中选择“{ui.addStairs}”，然后点击平面图。在“{ui.stairProperties}”中选择形状、踏步数和方向。“{ui.up}”楼梯通往上一层，“{ui.down}”楼梯通往下一层，无论这些楼层位于什么高度。`,
				body: [
					{
						ol: [
							`<b>放置：</b>在“{ui.build}”面板中选择<b>{ui.addStairs}</b>，然后在平面图上楼梯的起点处点击。`,
							`<b>设置：</b>选中楼梯，打开<b>{ui.stairProperties}</b>。选择形状（<b>{ui.straight}</b>、<b>{ui.lShaped}</b>、<b>{ui.uShaped}</b>或<b>{ui.spiral}</b>）和<b>{ui.risers}</b>，然后拖动并旋转楼梯到位。`,
							`<b>选择方向：</b>选择<b>{ui.up}</b>时，楼梯从所在楼层通往上一层；选择<b>{ui.down}</b>时，楼梯从所在楼层通往下一层。无需设置高度：楼梯会自动跨越两个楼层标高之间的距离。`
						]
					},
					{
						p: `每段楼梯只需添加一次，放在两端任一楼层上即可。如果两层平面图上都有它（下层为“{ui.up}”，上层为“{ui.down}”，位置相同），在3D中两者会对齐为同一段楼梯。`
					}
				]
			},
			landings: {
				q: `楼梯可以有平台吗？`,
				a: `L形和U形楼梯在转弯处自带平台。如果需要能走出去的平台（例如错层的入口），请把该层面设为单独的楼层。`,
				body: [
					{
						ul: [
							`<b>楼梯转弯处的平台：</b>在“{ui.stairProperties}”中选择<b>{ui.lShaped}</b>或<b>{ui.uShaped}</b>。平台是楼梯的一部分。`,
							`<b>能走出去的平台</b>，例如入口或两层之间的半层：把它设为单独的楼层，并设置自己的标高。然后从这里添加一段向上通往上层的楼梯和一段向下通往下层的楼梯，做法同<link-split-level>错层住宅</link-split-level>。`
						]
					}
				]
			},
			stairwell: {
				q: `如何做出楼梯井开口，并在3D中看到楼层之间的楼梯？`,
				a: `在上层楼层用墙体围出开口，选中该房间并开启“{ui.openToFloorBelow}”。在3D中，“{ui.allFloorsStacked}”会显示楼层之间的楼梯，“{ui.activeFloorOnly}”则可透过开口看到下方的楼梯。`,
				body: [
					{
						ol: [
							`<b>围出开口：</b>在上层楼层，沿楼梯上方的开口绘制墙体。如果想用栏杆代替整面墙，可在“{ui.wallProperties}”中降低墙高。`,
							`<b>去掉楼板：</b>在该空间内点击以选中房间，然后开启<b>{ui.openToFloorBelow}</b>。此处的楼板会被去掉，也不再计入楼层面积。`,
							{
								text: `<b>在3D中检查：</b>点击3D视图右上角的图层按钮。`,
								ul: [
									`<b>{ui.allFloorsStacked}</b>按各自的高度绘制每个楼层，并显示楼层之间的楼梯。`,
									`<b>{ui.activeFloorOnly}</b>只显示你当前所在的楼层，但你仍可透过开口看到下方的楼梯。`
								]
							}
						]
					},
					{
						p: `在iPhone上，同样的设置位于房间属性中：<b>{ios.openToFloorBelow}</b>。`
					}
				]
			}
		},
		// <github> links to the issue tracker, <faq> to the FAQ on the home page
		more: `还没解决？请在<github>GitHub</github>上提问，或查看<faq>常见问题</faq>。`,
		cta: {
			title: `在浏览器中试一试`,
			body: `免费、开源、无需注册。`
		}
	},

	// ---------------------------------------------------------------------------------------
	// About page  /about
	// ---------------------------------------------------------------------------------------
	about: {
		meta: {
			title: `关于OpenPlan3D | 免费开源家装设计工具`,
			description: `OpenPlan3D是由Laan Labs打造的免费开源平面图编辑器。在2D和3D中设计住宅，支持LiDAR房间扫描。无需账户，没有付费墙。`
		},
		hero: {
			// <hl> is shown in the accent colour
			title: `关于<hl>OpenPlan3D</hl>`,
			sub: `平面图工具就该免费、快速，在哪儿都能用。`
		},
		vision: {
			title: `我们的愿景`,
			p1: `OpenPlan3D源于一个简单的想法：每个人都应该能用上一款功能强大、简单易用的平面图编辑器，而不必为昂贵的软件付费，也不必再多注册一个账户。`,
			p2: `无论你是想重新布置客厅、规划装修，还是从零开始设计新家，OpenPlan3D都能直接在浏览器中为你提供专业级工具。用2D绘制，以3D呈现，用真实模型布置家具，并导出为你需要的任何格式。`
		},
		free: {
			title: `完全免费，没有附加条件`,
			p1: `OpenPlan3D<b>100%免费</b>。没有高级版、没有付费墙、没有功能限制，也无需注册。所有功能始终向所有人开放。`,
			p2: `我们相信，设计工具应该人人可用——无论你是勾画想法的房主、学习室内设计的学生，还是为客户准备方案演示的专业人士。`
		},
		openSource: {
			title: `开源`,
			body: `这款平面图编辑器完全开源，代码托管在GitHub上。我们欢迎社区的贡献、反馈和功能建议。你可以查看代码、Fork仓库，并在此基础上继续开发。`,
			// {repo} is the repository name "theLodgeBots/open3dFloorplan"
			link: `在GitHub上查看：{repo}`
		},
		builtBy: {
			title: `由Laan Labs打造`,
			p1: `Laan Labs是一家独立的小型工作室，专注于为创意人士打造实用工具。我们信奉开源软件，致力于让强大的工具人人可用。`,
			p2: `OpenPlan3D采用现代Web技术构建——SvelteKit、Three.js，以及对每个重要细节的用心打磨。`
		},
		otherApps: {
			title: `我们的其他应用`,
			body: `OpenPlan3D属于一个免费工具家族，这些工具都遵循同样的原则：没有订阅，无需账户，并尽可能开源。OpenKitchen3D、OpenLandscape3D和OpenCatio3D可直接与OpenPlan3D互通平面图。`
		},
		cta: {
			title: `今天就开始规划`,
			body: `免费、开源、无需注册。打开就能开始设计。`,
			// SHORT: button
			source: `查看源代码`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Privacy policy  /privacy
	// A legal text: translate faithfully, without adding or dropping anything.
	// ---------------------------------------------------------------------------------------
	privacy: {
		meta: {
			title: `隐私政策 | OpenPlan3D`,
			description: `OpenPlan3D隐私政策。了解我们收集哪些数据（几乎没有）、如何使用这些数据，以及你享有的权利。无需账户，不出售数据，不跨网站追踪你。`,
			shareDescription: `OpenPlan3D隐私政策。了解我们收集哪些数据（几乎没有）、如何使用这些数据，以及你享有的权利。`
		},
		// Shown only on the translated versions, not in English. <english> links to the English policy.
		authoritative: `本译文仅为方便阅读而提供。本政策以<english>英文版本</english>为准。`,
		hero: {
			// <hl> is shown in the accent colour
			title: `隐私<hl>政策</hl>`,
			sub: `我们尽可能少地收集信息，绝不出售你的数据，也不要求注册账户。详情如下。`,
			// {date} is a full date, already in your language ("July 16, 2026")
			updated: `最后更新：{date}`
		},
		short: {
			title: `简要说明`,
			items: [
				`使用OpenPlan3D无需账户，我们也不会索取个人信息。`,
				`你在编辑器中创建的平面图存储在你自己的浏览器中，而不是我们的服务器上。只有在你选择共享平面图时才会上传一份副本，并且只保留有限的时间。`,
				`我们使用尊重隐私的分析工具来了解总体流量，绝不用于建立你的个人画像。`,
				`我们绝不出售你的数据，也不会为广告目的共享你的数据。`
			]
		},
		who: {
			title: `我们是谁`,
			// <email> is a link to the address; keep the address as it is
			body: `本网站（<b>openplan3d.com</b>）和OpenPlan3D平面图编辑器由Laan Labs（以下简称“我们”）运营。本政策说明你访问本网站和使用我们的工具时，我们如何处理相关信息。如有疑问，请通过<email>labs@laan.com</email>与我们联系。`
		},
		collect: {
			title: `我们收集的信息`,
			intro: `OpenPlan3D的设计宗旨是在不收集个人信息的情况下运行。具体而言：`,
			providedTitle: `你提供的信息`,
			provided: `我们不要求注册账户，本网站也不设注册、登录或联系表单。如果你直接给我们发送电子邮件，我们会收到你的电子邮件地址以及你选择在邮件中提供的任何内容，并且仅将其用于回复你。`,
			usageTitle: `使用数据和设备数据`,
			usage: `你访问本网站时，我们的托管服务商和分析工具会自动处理标准技术信息，例如你的IP地址、浏览器类型、设备类型、来源页面以及你浏览的页面。我们使用这些信息来保障网站安全并了解总体使用情况，不会用其识别你的个人身份。`,
			plansTitle: `平面图数据`,
			plans: `你在编辑器中创建的设计、房间和家具保存在你浏览器的本地（例如本地存储中），除非你按下文所述选择共享，否则不会上传到我们的服务器。导出的文件（PNG、SVG、DXF、PDF）在你的浏览器中生成，并直接保存到你的设备上。`,
			sharedTitle: `你选择共享的平面图`,
			sharedIntro: `有两项功能会把平面图的副本上传到我们的服务器。除非由你启动，否则它们都不会运行：`,
			sharedItems: [
				`<b>来自我们应用的链接。</b>当你在我们的应用中生成用于在网页编辑器中打开平面图的链接或二维码时，应用会上传不含照片的平面图。任何拥有该链接的人都可以打开这份副本。它会在大约一天后删除。`,
				`<b>共享给助手。</b>此功能会上传平面图、其备注，以及（如果你保留勾选）其照片。只有凭向你显示的共享码和密钥才能读取这份副本。它会在七天后删除，或在你移除共享时立即删除。`
			],
			sharedOutro: `如果你把共享码和密钥提供给 AI 助手，该助手的提供商会依据其自身的隐私条款收到平面图。副本删除后，我们的存储服务商可能会将其以可恢复状态再保留最多七天，之后才会彻底清除。`
		},
		use: {
			title: `我们如何使用信息`,
			intro: `我们将上述有限的信息用于：`,
			items: [
				`运营、维护网站并保障其安全；`,
				`了解总体流量并改进产品；`,
				`诊断技术问题并防止滥用；`,
				`回复你发给我们的消息。`
			],
			notSold: `我们<b>不会</b>出售你的个人信息，也不会将其用于第三方广告或跨网站追踪。`
		},
		cookies: {
			title: `Cookie与分析`,
			p1: `我们力求将追踪降到最低。编辑器可能会使用浏览器存储空间（例如本地存储），在你自己的设备上记住你的作品和偏好设置——这些数据保留在你的浏览器中。`,
			p2: `我们可能会使用尊重隐私的分析工具来衡量经过汇总和匿名化处理的流量（例如有多少人访问某个页面）。我们使用的任何分析工具都经过配置，以避免建立你的广告画像。大多数浏览器允许你通过设置阻止或删除Cookie和本地存储；这样做不会妨碍你使用OpenPlan3D。`
		},
		thirdParty: {
			title: `第三方服务`,
			intro: `我们依靠少数值得信赖的服务商来运行OpenPlan3D：`,
			items: [
				`<b>托管基础设施</b>（Google Firebase / Google Cloud），用于提供本网站、存储你选择共享的平面图并处理标准服务器日志。`,
				`<b>分析服务</b>（如已启用），用于衡量网站的总体使用情况。`
			],
			outro: `这些服务商根据其自身的隐私和安全条款代表我们处理数据。本网站还可能链接到外部网站（例如GitHub或3D Splat App）；这些网站的隐私做法受其各自政策的约束。`
		},
		retention: {
			title: `数据保留`,
			body: `由于你的设计保存在你自己的浏览器中，因此由你掌控——清除浏览器数据即会将其删除。你通过共享上传的副本会按“你选择共享的平面图”中的说明删除。服务器日志和汇总分析数据仅在安全和运营目的所需的期限内保留，之后将被丢弃或匿名化。`
		},
		rights: {
			title: `你的权利`,
			body: `根据你所在的地区（例如依据欧盟/英国GDPR或加利福尼亚州CCPA/CPRA），你可能有权访问、更正、删除我们所持有的与你相关的个人数据，或限制对其的处理，并有权反对某些处理。由于我们不维护账户，且收集的个人信息极少，在大多数情况下，与你相关的个人数据很少甚至没有。如需提出请求或咨询问题，请发送电子邮件至<email>labs@laan.com</email>，我们将在合理期限内回复。`
		},
		children: {
			title: `儿童隐私`,
			body: `OpenPlan3D并非面向13岁以下儿童，我们也不会在知情的情况下收集他们的个人信息。如果你认为有儿童向我们提供了个人信息，请与我们联系，我们将予以删除。`
		},
		changes: {
			title: `本政策的变更`,
			body: `我们可能会不时更新本政策。届时，我们将修改上方的“最后更新”日期。重大变更将在本页面上体现，因此建议你定期查阅。`
		},
		contact: {
			title: `联系我们`,
			body: `对本隐私政策或你的数据有疑问？请通过<email>labs@laan.com</email>联系我们。`
		},
		cta: {
			title: `今天就开始规划`,
			body: `免费、开源、无需注册。你的设计保留在你的浏览器中。`
		}
	}
};

export default zh;
