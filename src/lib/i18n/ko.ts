// Korean (한국어) messages for openplan3d.com. Same keys as en.ts, which is the source text.
// Until it is translated this file holds the English text: translate every value in place.
// `npm run i18n:check ko` lists what is still English and verifies the rules below.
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

const ko: Messages = {
	site: {
		// Search keywords (meta keywords), comma-separated. Use the terms people search for in your language.
		keywords: `무료 평면도 프로그램, 평면도 그리기, 평면도 만들기, 무료 도면 프로그램, 집 구조도 그리기, 3D 인테리어 시뮬레이션, 가구 배치 시뮬레이션, 방 배치도, 인테리어 설계 프로그램, 오픈소스 평면도, 온라인 평면도 편집기, iPhone 평면도 앱, LiDAR 방 스캔, Apple RoomPlan 가져오기, 평면도 DXF·SVG 내보내기`
	},

	// Language switcher. In `suggest` and `suggestAction`, {language} is the name of YOUR language
	// in itself ("Deutsch", "日本語"): the sentence is shown to visitors whose browser is set to it.
	language: {
		// SHORT. Accessible name of the switcher button.
		label: `언어`,
		suggest: `이 페이지는 {language}로도 볼 수 있습니다.`,
		// SHORT
		suggestAction: `{language}로 보기`,
		// SHORT. Accessible name of the close button.
		dismiss: `닫기`
	},

	// Used on several pages. All SHORT: these are buttons and navigation items.
	common: {
		// Apple's official badge wording. Use Apple's own phrase for your language.
		appStore: `App Store에서 다운로드하기`,
		openEditor: `편집기 열기`,
		launchEditor: `편집기 실행`,
		startDesigning: `무료로 디자인 시작하기`,
		tryFreeEditor: `무료 편집기 써 보기`,
		getIphoneApp: `iPhone 앱 받기`,
		iphoneApp: `iPhone 앱`,
		features: `기능`,
		help: `도움말`,
		faq: `FAQ`,
		privacyPolicy: `개인정보 처리방침`,
		// Put between the names in a list of products: "Cedreo, Coohom, HomeByMe".
		listSeparator: `, `
	},

	// Header navigation. All SHORT: the items share one row.
	nav: {
		getApp: `앱 받기`,
		moreApps: `다른 앱`,
		allApps: `전체 앱`,
		allAppsTag: `아이콘, 플랫폼, 상세 정보`,
		moreOpenApps: `다른 오픈소스 앱`,
		toggleMenu: `메뉴 열기/닫기`
	},

	footer: {
		blurb: `2D 도면 작성, 3D 시각화, iPhone LiDAR 방 스캔까지 지원하는 무료 오픈소스 평면도 편집기. 가입 없이 바로 쓸 수 있습니다.`,
		// SHORT (column headings and links)
		product: `제품`,
		alternatives: `대안 비교`,
		openSource: `오픈소스`,
		contributing: `기여하기`,
		license: `라이선스`
	},

	// ---------------------------------------------------------------------------------------
	// UI labels of the OpenPlan3D web editor (app.openplan3d.com), quoted on the Help page and
	// in the FAQ as {ui.key}. These MUST be exactly what the editor shows in your language: copy
	// them from the editor's own translation, do not translate them freshly. If the editor is not
	// available in your language, keep the English label.
	// ---------------------------------------------------------------------------------------
	ui: {
		// 3D view toolbar (top right of the 3D view)
		topDownView: `위에서 보기`,
		wallsTransparent: `벽 투명하게 보기`,
		// 3D view, layers menu
		allFloorsStacked: `모든 층 쌓아서 보기`,
		activeFloorOnly: `현재 층만 보기`,
		otherFloors: `다른 층`,
		solid: `불투명`,
		translucent: `반투명`,
		// Floor selector at the top of the editor
		groundFloor: `1층`,
		emptyFloor: `빈 층`,
		addTopFloor: `맨 위에 층 추가`,
		addFloorBelow: `아래층 추가`,
		// Name of the left-hand panel, used as "the Build panel"
		build: `만들기`,
		// Build panel and its import dialog
		importRoomPlan: `RoomPlan 가져오기`,
		importJson: `JSON 가져오기`,
		addToThisPlan: `이 평면도에 추가`,
		floor: `층`,
		import: `가져오기`,
		addStairs: `계단 추가`,
		// Layers menu at the bottom of the 2D plan
		layers: `레이어`,
		floorBelow: `아래층`,
		// Selection toolbar
		moveTo: `다른 층으로 이동`,
		// Settings dialog
		settings: `설정`,
		project: `프로젝트`,
		floorElevations: `층 높이`,
		// Properties panels
		stairProperties: `계단 속성`,
		wallProperties: `벽 속성`,
		straight: `직선형`,
		lShaped: `L자형`,
		uShaped: `U자형`,
		spiral: `나선형`,
		risers: `단 수`,
		up: `오름`,
		down: `내림`,
		openToFloorBelow: `아래층으로 트인 공간`
	},

	// UI labels of the OpenPlan3D iPhone app, quoted as {ios.key}. Same rule: they must match what
	// the app shows in your language; if the app is not translated into it, keep the English label.
	ios: {
		startScanning: `스캔 시작`,
		finish: `완료`,
		sendToOpenPlan3D: `OpenPlan3D로 보내기`,
		export: `내보내기`,
		exportEditablePlan: `편집 가능한 평면도 내보내기(JSON)`,
		openToFloorBelow: `아래층으로 트인 공간`
	},

	// ---------------------------------------------------------------------------------------
	// The Laan Labs app family: footer bar, "More Apps" menu, home page cards, /about and /apps.
	// App names are brands and are not listed here. `tagline` is SHORT (one line under the name
	// in a 236px-wide tile, about 28 characters); `platform` is SHORT.
	// ---------------------------------------------------------------------------------------
	family: {
		apps: {
			stockpilescan: {
				tagline: `자재 더미 부피 측정`,
				blurb: `자갈·모래·멀칭재·흙 더미 둘레를 iPhone을 들고 한 바퀴 걸으면 3D 모델과 부피 측정값, 공유할 수 있는 보고서가 나옵니다. 광고도, 구독도, 계정도 없는 무료 앱입니다.`,
				platform: `iPhone`
			},
			'3dsplatapp': {
				tagline: `Mac에서 Gaussian Splatting`,
				blurb: `Mac에서 직접 Gaussian Splatting 장면을 학습시키세요. 사진이나 COLMAP, Nerfstudio 프로젝트를 가져와 PLY, SPZ, SOG 등으로 내보낼 수 있습니다. Mac App Store에서 무료로 받을 수 있습니다.`,
				platform: `macOS`
			},
			openplan3d: {
				tagline: `2D·3D 평면도`,
				blurb: `무료 오픈소스 평면도 편집기. 2D로 그리고, 3D로 둘러보고, iPhone LiDAR로 방을 스캔하세요. 가입은 필요 없습니다. 다른 오픈소스 플래너들의 바탕이 되는 엔진이자 파일 형식입니다.`,
				platform: `웹 · iPhone, iPad & Mac`
			},
			openshape3d: {
				tagline: `다이렉트 모델링 CAD`,
				blurb: `손끝으로 실제 3D 솔리드를 스케치하고, 돌출하고, 모깎기하세요. OpenCASCADE 커널 기반의 다이렉트 모델링 CAD로, 3D 프린팅과 기계 가공을 위한 STEP 내보내기를 지원합니다.`,
				platform: `iPad, iPhone & Mac · 웹`
			},
			openkitchen3d: {
				tagline: `주방·수납장 설계`,
				blurb: `2D, 입면도, 실시간 3D로 수납장 배치를 계획하고, 여유 공간 점검과 자재 명세서까지 받아 보세요. OpenPlan3D의 방을 그대로 열고, 완성한 주방은 OpenPlan3D JSON으로 다시 내보냅니다.`,
				platform: `웹 · iPhone, iPad & Mac`
			},
			opencatio3d: {
				tagline: `캣티오 설계와 시공 도면`,
				blurb: `집에 맞춰 안전하고 실제로 지을 수 있는 캣티오(고양이용 야외 공간)를 3D로 설계하세요. 안전과 복지 점검을 거쳐 자재 목록, 재단 목록, PDF까지 받을 수 있습니다. OpenPlan3D의 집 벽체를 읽어 옵니다.`,
				platform: `웹 · iPhone, iPad & Mac`
			},
			opensurvey3d: {
				tagline: `iPhone·iPad로 하는 측량`,
				blurb: `현장을 LiDAR 포인트 클라우드나 사진 측량으로 스캔하고, 캡처를 측량 좌표에 고정하고, AR로 프로젝트 자산을 찾고, 프로젝트를 웹 지도로 공유하세요. 무료 오픈소스 GNSS 현장 측량 도구입니다.`,
				platform: `iPhone & iPad`
			},
			openlandscape3d: {
				tagline: `3D로 자라나는 정원`,
				blurb: `집 주변 마당을 설계하세요. 지역에 맞는 식물, 사계절의 변화, 10년간의 성장을 3D로 확인할 수 있습니다. OpenPlan3D 평면도를 집의 외곽선으로 가져옵니다.`,
				platform: `웹 · iPhone, iPad & Mac`
			},
			openwater: {
				tagline: `GPS 속도·포일 트래커`,
				blurb: `윙포일, 다운윈드, 윈드서핑, 카이트서핑, 세일링을 위한 오픈소스 GPS 속도·기술 트래커. 모든 속도 부문 기록, 포일 위 시간, 세션 리플레이까지 담았습니다. 계정이 필요 없고, 데이터는 기기 밖으로 나가지 않습니다.`,
				platform: `iPhone & Apple Watch`
			},
			laanlabs: {
				tagline: `이 앱들을 만드는 스튜디오`,
				blurb: `Laan Labs는 컴퓨터 비전, 공간 컴퓨팅, AI로 현실 세계를 이해하는 기술을 만듭니다. 작동하는 프로토타입은 몇 주 만에, 실제 서비스는 몇 달 만에 내놓습니다. 이 페이지의 모든 앱이 이 스튜디오에서 나왔습니다.`,
				platform: `스튜디오`
			}
		},
		// Footer bar. Headings are SHORT.
		bar: {
			labs: `Laan Labs의 다른 앱`,
			open: `오픈소스 앱`,
			madeBy: `만든 곳`,
			here: `지금 여기`
		},
		// The /apps page
		page: {
			metaTitle: `Laan Labs의 다른 앱 | OpenPlan3D`,
			metaDescription: `Laan Labs의 모든 앱을 한곳에서 만나 보세요. 집, 주방, 정원, 캣티오를 위한 무료 오픈소스 3D 플래너, iPad용 다이렉트 모델링 CAD, 토지 측량, Mac용 Gaussian Splatting, 자재 더미 부피 측정, 수상 스포츠용 GPS 트래커까지.`,
			eyebrow: `Laan Labs의 앱`,
			title: `하나의 스튜디오, 하나의 앱 패밀리`,
			// {app} is "OpenPlan3D"
			lede: `{app} 역시 Laan Labs가 만든 앱입니다. 오픈소스 앱은 모두 무료이고 파일 형식을 공유하기 때문에, 집 평면도, 주방, 정원, 캣티오 설계를 앱끼리 자유롭게 주고받을 수 있습니다. 아래 링크는 모두 각 앱의 사이트를 새 창으로 엽니다.`,
			openTitle: `오픈소스 앱`,
			openSub: `무료, 오픈소스, 계정 불필요. 공통 3D 엔진과 개방형 파일 형식으로 만들었습니다.`,
			labsTitle: `Laan Labs의 다른 앱`,
			labsSub: `같은 스튜디오에서 만든 컴퓨터 비전·3D 캡처 도구입니다.`,
			studioTitle: `스튜디오`,
			// {site} is a domain name such as "openkitchen3d.com"
			visit: `{site} 방문하기`,
			here: `지금 여기`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Comparison table (home page and /alternatives). SHORT: row labels do not wrap, and the
	// cell qualifiers sit in narrow columns (about 12 characters).
	// ---------------------------------------------------------------------------------------
	compare: {
		rows: {
			free: `무료 사용`,
			noAccount: `계정 불필요`,
			noWatermark: `워터마크 없는 내보내기`,
			drawing2d: `2D 평면도 그리기`,
			view3d: `3D 시각화`,
			lidar: `iPhone LiDAR 방 스캔`,
			dxf: `DXF / CAD 내보내기`,
			openSource: `오픈소스`
		},
		cells: {
			trial: `체험판 한정`,
			limited: `제한적`,
			paid: `유료`,
			webOnly: `웹 전용`,
			proOnly: `Pro 전용`
		},
		// Tooltips of the ✓ and — cells
		yes: `예`,
		no: `아니요`
	},

	// ---------------------------------------------------------------------------------------
	// Home page  /
	// ---------------------------------------------------------------------------------------
	home: {
		meta: {
			title: `무료 평면도 편집기 — 2D·3D, 오픈소스 | OpenPlan3D`,
			description: `무료 오픈소스 평면도 편집기. 2D로 그리고 3D로 보고, 140개 이상의 가구 모델로 꾸미세요. iPhone LiDAR(Apple RoomPlan) 방 스캔, PNG·SVG·DXF·PDF 내보내기까지. 가입도 유료 결제도 없습니다.`,
			// Shown when the page is shared in social media and chat apps
			shareDescription: `무료 오픈소스 평면도 편집기. 2D로 그리고 3D로 보고, iPhone LiDAR로 방을 스캔해 PNG, SVG, DXF, PDF로 내보내세요. 가입도 유료 결제도 없습니다.`
		},
		// Descriptions for search engines (structured data); not visible on the page.
		schema: {
			app: `2D 도면 작성, 3D 시각화, 140개 이상의 가구 모델, Apple RoomPlan LiDAR 가져오기, PNG/SVG/DXF/PDF 내보내기를 지원하는 무료 오픈소스 평면도 편집기.`,
			appFeatures: `2D 평면도 그리기, 3D 시각화, 140개 이상의 가구 모델, Apple RoomPlan 가져오기, GLB/glTF 가져오기, DXF 내보내기, PDF 내보내기`,
			capture: `iPhone LiDAR와 Apple RoomPlan으로 방을 스캔해 편집 가능한 평면도를 만듭니다. 무료이며 계정이 필요 없습니다.`,
			splat: `Mac에서 Gaussian Splatting으로 사진과 동영상을 실사 같은 3D 장면으로 바꿉니다. LiDAR가 필요 없습니다.`,
			survey: `내장 GPS나 RTK 수신기로 iPhone이나 iPad를 측량 장비로 바꿔 주는 무료 오픈소스 토지 측량 앱.`,
			shape: `iPad와 iPhone을 위한 무료 오픈소스 다이렉트 모델링 CAD 앱. OpenCASCADE 커널로 정밀한 3D 솔리드를 스케치하고, 돌출하고, 모깎기할 수 있습니다.`,
			water: `윙포일, 다운윈드, 윈드서핑, 카이트서핑, 세일링을 위한 무료 오픈소스 GPS 속도·기술 트래커. 계정이 필요 없고 데이터는 기기에만 저장됩니다.`
		},
		hero: {
			pill: `100% 무료 · 오픈소스 · 가입도 유료 결제도 없음`,
			// Main headline, very large type. <br> is the preferred line break.
			title: `무료 오픈소스<br>평면도 편집기`,
			sub: `브라우저에서 2D 평면도를 그리고, 3D로 확인하고, 140개 이상의 모델로 가구를 배치하세요. Apple RoomPlan으로 만든 iPhone LiDAR 스캔을 가져오고, PNG, SVG, DXF, PDF로 내보낼 수 있습니다.`,
			// SHORT: three items on one row, each after a ✓
			checks: [`브라우저에서 바로 실행`, `계정 불필요`, `데이터는 내 기기에`],
			imageAlt: `청사진 격자 위에 실시간 치수가 표시되는 벽과 문, 창문, 가구가 그려진 OpenPlan3D 2D 평면도 편집기`
		},
		answer: `<b>OpenPlan3D는 무료 오픈소스 평면도 소프트웨어</b>로, 브라우저에서 바로 실행됩니다. 2D 평면도와 3D 주택 설계에서 RoomSketcher, Floorplanner, SketchUp을 대신할 수 있으며, 구독료도 워터마크도 계정도 필요 없습니다.`,
		features: {
			eyebrow: `필요한 모든 것`,
			title: `2D로 그리고, 3D로 둘러보고, 어디로든 내보내세요.`,
			drawing: {
				title: `2D 평면도 그리기`,
				body: `정확한 치수로 벽, 방, 문, 창문을 그리세요. 격자 스냅을 지원하며 미터법과 야드파운드법 단위를 모두 쓸 수 있습니다.`
			},
			view3d: {
				title: `즉시 3D로 보기`,
				body: `언제든 3D로 전환해 디자인을 이리저리 돌려 보세요. 140개 이상의 모델로 가구를 배치하거나 직접 만든 GLB/glTF 메시를 가져올 수 있습니다.`
			},
			export: {
				title: `CAD·인쇄용 내보내기`,
				body: `평면도를 PNG, SVG, DXF, PDF, JSON으로 내보내세요. AutoCAD 작업, 인쇄, 고객과의 공유에 바로 쓸 수 있습니다.`
			}
		},
		capture: {
			eyebrow: `iPhone용 OpenPlan3D Capture`,
			title: `실제 방을 스캔하면, 편집 가능한 평면도가 됩니다.`,
			lead: `방을 한 바퀴 걸으면 iPhone LiDAR와 Apple RoomPlan이 벽, 문, 창문, 가구를 자동으로 인식합니다. 휴대폰에서 다듬은 다음, 여기에서 평면도를 열어 계속 디자인하세요.`,
			checks: [
				`스캔에서 평면도까지 몇 초, 줄자는 필요 없습니다`,
				`계정 없음 — 스캔은 내 기기에만 저장됩니다`,
				`저희가 만드는 다른 앱처럼 무료입니다`
			],
			explore: `iPhone 앱 살펴보기`
		},
		splat: {
			imageAlt: `3D Splat App — Mac에서 만든 실사 같은 Gaussian Splatting 장면`,
			// SHORT: label on the video thumbnail
			watch: `영상: 3D Splat App 사용 모습`,
			iconAlt: `3D Splat App 아이콘`,
			eyebrow: `OpenPlan3D를 만든 팀에서`,
			title: `3D Splat App — 사진을 실사 같은 3D로`,
			lead: `사진과 동영상을 Gaussian Splatting으로 실물 그대로의 3D 장면으로 바꾸세요. 모든 처리가 Mac에서 이루어집니다. LiDAR는 필요 없습니다. 어떤 카메라로 찍은 사진 몇 장이나 짧은 영상이면 충분합니다.`,
			checks: [
				`실제 공간을 먼저 담아 두고, 실제 디테일을 보면서 평면도를 설계하세요`,
				`리모델링과 홈스테이징 고객에게 실사 같은 ‘비포’ 모습을 보여 주세요`,
				`어떤 카메라로 찍어도 됩니다 — 재구성은 Mac에서 처리됩니다`
			],
			// SHORT: button
			cta: `Mac용 3D Splat App 받기`
		},
		moreApps: {
			eyebrow: `OpenPlan3D를 만든 팀에서`,
			title: `같은 팀이 만든 다른 무료 앱`,
			lead: `OpenPlan3D와 같은 생각으로 만들었습니다. 제대로 쓸 수 있는 도구, 구독 없음, 계정 없음, 그리고 가능한 한 오픈소스로.`,
			// {app} is an app name such as "OpenKitchen3D"
			visit: `{app} 방문하기`
		},
		useCases: {
			eyebrow: `이런 분들께 맞습니다`,
			title: `평면도 도구 하나로 다양한 일을`,
			items: {
				realEstate: {
					title: `부동산 매물`,
					body: `매물에 넣을 정확한 평면도를 만드세요. iPhone으로 스캔하고, 몇 분 만에 깔끔한 PNG나 PDF로 내보낼 수 있습니다.`
				},
				remodels: {
					title: `리모델링·인테리어 공사`,
					body: `지금 공간을 그대로 담아 두고, 벽 변경, 가구 배치, 방 구성을 3D로 미리 시험해 보세요.`
				},
				interior: {
					title: `인테리어 디자인`,
					body: `140개 이상의 모델이나 직접 만든 GLB 메시로 평면도를 꾸미고, 고객에게 걸어 다니며 둘러볼 수 있는 3D 화면을 보여 주세요.`
				},
				moving: {
					title: `이사·가구 배치 계획`,
					body: `이삿날 전에 소파가 들어갈지 확인하세요. 실제 치수로 방 배치를 계획할 수 있습니다.`
				},
				landlords: {
					title: `임대인·임대 매물`,
					body: `줄자 대신 스캔으로 세대 구조와 면적을 기록하세요.`
				},
				cad: {
					title: `CAD 작업`,
					body: `DXF로 내보내 AutoCAD 등 CAD 소프트웨어에서 이어서 작업하세요. OpenPlan3D로 첫 초안을 빠르게 잡을 수 있습니다.`
				}
			}
		},
		compare: {
			eyebrow: `한눈에 비교`,
			title: `다른 앱은 유료, 여기서는 무료`,
			lead: `대부분의 평면도 앱은 내보내기, 워터마크 제거, CAD 형식을 구독해야만 쓸 수 있게 해 두었습니다. OpenPlan3D는 이 모든 것을 무료로 제공합니다. magicplan, RoomSketcher, Floorplanner, Planner 5D, SketchUp을 제대로 대신할 수 있는 선택지입니다.`,
			link: `전체 비교와 대안 보기`,
			// {list} is a list of product names
			more: `{list} 등의 무료 대안이기도 합니다.`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `각 제품이 {date} 기준으로 공개한 기능과 가격을 바탕으로 했습니다. 경쟁 제품의 요금제는 바뀔 수 있으니 최신 정보는 각 사이트에서 확인하세요.`
		},
		faq: {
			title: `자주 묻는 질문`,
			lead: `짧고 명확한 답변입니다. 검색 엔진과 AI 어시스턴트를 위해 FAQPage 구조화 데이터로도 제공됩니다.`,
			items: {
				free: {
					q: `OpenPlan3D는 정말 무료인가요?`,
					a: `네. OpenPlan3D는 100% 무료 오픈소스입니다. 프리미엄 요금제도, 워터마크도, 가입도 없습니다. 전체 소스 코드는 GitHub에 공개되어 있습니다.`
				},
				scan: {
					q: `iPhone으로 방을 스캔해 평면도를 만들 수 있나요?`,
					a: `네. 무료 앱 OpenPlan3D Capture는 iPhone LiDAR와 Apple RoomPlan을 이용해, 1분 정도 방을 걸어 다니기만 하면 편집 가능한 평면도를 만들어 줍니다.`
				},
				formats: {
					q: `어떤 형식으로 내보낼 수 있나요?`,
					a: `공유용 PNG와 PDF, 벡터 그래픽용 SVG, AutoCAD 및 CAD 소프트웨어용 DXF, 다시 편집하기 위한 JSON을 지원합니다.`
				},
				floors: {
					q: `OpenPlan3D로 여러 층과 계단이 있는 집을 만들 수 있나요?`,
					// {helpUrl} is the address of the Help page in your language, e.g. "openplan3d.com/de/help"
					a: `네. iPhone에서 층마다 따로 스캔한 다음, 웹 편집기에서 스캔들을 한 평면도의 층으로 합치세요. 층마다 높이를 정하고(지하층과 스킵 플로어 포함), 계단과 계단 위 트인 공간으로 층을 연결하면 됩니다. 단계별 안내는 도움말 페이지 {helpUrl}에서 볼 수 있습니다.`
				},
				account: {
					q: `계정이 필요한가요?`,
					a: `아니요. 편집기는 브라우저에서 실행되고 평면도는 내 기기에 저장됩니다. 계정도, 로그인도, 클라우드도 필요 없습니다.`
				},
				compare: {
					q: `OpenPlan3D는 RoomSketcher나 Floorplanner와 비교해 어떤가요?`,
					a: `OpenPlan3D는 구독 없이 2D 도면 작성, 3D 시각화, 가구 배치, 내보내기를 모두 지원합니다. 또한 완전한 오픈소스이며 Apple RoomPlan 가져오기를 기본으로 지원합니다.`
				},
				alternative: {
					q: `magicplan, RoomSketcher, Floorplanner를 대신할 무료 앱이 있나요?`,
					a: `네. OpenPlan3D는 magicplan, RoomSketcher, Floorplanner, Planner 5D, SketchUp 같은 유료 평면도 앱의 무료 오픈소스 대안입니다. 구독도, 워터마크도, 계정도 없습니다. 2D 도면 작성, 3D 시각화, iPhone LiDAR 스캔, DXF 내보내기를 모두 무료로 쓸 수 있습니다.`
				},
				family: {
					q: `OpenPlan3D를 OpenKitchen3D, OpenLandscape3D, OpenCatio3D와 함께 쓸 수 있나요?`,
					// "Open in OpenPlan3D" is a button in OpenLandscape3D and OpenCatio3D: keep it in
					// English unless those apps show it in your language.
					a: `네. 이 앱들은 같은 팀이 만든 무료 웹 플래너로, OpenPlan3D JSON 형식을 공유합니다. 각 앱에서 OpenPlan3D JSON으로 내보낸 파일은 OpenPlan3D 편집기의 ‘{ui.importJson}’ 기능으로 열 수 있고, OpenLandscape3D와 OpenCatio3D는 ‘Open in OpenPlan3D’ 버튼으로 디자인을 편집기에 바로 보낼 수도 있습니다. 반대로 OpenPlan3D 평면도는 각 앱에서 열 수 있습니다. 평면도의 벽이 주방 앱에서는 주방이 들어갈 방이, 정원 앱에서는 집의 외곽선이, 캣티오 앱에서는 캣티오를 붙일 집 벽이 됩니다.`
				}
			}
		},
		cta: {
			title: `내 공간을 디자인해 볼까요?`,
			body: `무료, 오픈소스, 가입 불필요. 지금 바로 브라우저에서 시작하세요.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Features page  /features
	// ---------------------------------------------------------------------------------------
	features: {
		meta: {
			title: `기능 | 무료 2D/3D 평면도 소프트웨어 - OpenPlan3D`,
			description: `OpenPlan3D의 기능을 살펴보세요. 벽 그리기, 문과 창문 배치, 140개 이상의 3D 모델로 가구 배치, Apple RoomPlan 스캔 가져오기, 2D·3D 보기 전환, 다양한 형식으로 내보내기까지. 100% 무료입니다.`
		},
		hero: {
			pill: `100% 무료 — 프리미엄 요금제도, 유료 결제도 없음`,
			// <hl> is shown in the accent colour
			title: `강력한 기능,<br><hl>비용은 0원</hl>`,
			// <github> links to the source code
			sub: `전문가 수준의 평면도를 디자인하고, 시각화하고, 공유하는 데 필요한 모든 것을 브라우저에서. 완전히 무료이며 <github>오픈소스</github>입니다.`
		},
		shots: {
			floorplanAlt: `벽, 문, 창문, 가구, 야드파운드법 치수 레이블이 표시된 상세한 방 배치를 보여 주는 OpenPlan3D 2D 평면도 편집기`,
			floorplanCaption: `가구와 치수가 표시된 2D 평면도`,
			view3dAlt: `같은 평면도를 사실적인 텍스처, 가구, 조명으로 렌더링한 OpenPlan3D 3D 시각화`,
			view3dCaption: `텍스처와 가구가 적용된 3D 렌더링 화면`
		},
		groups: {
			drawing: {
				title: `2D 평면도 그리기`,
				desc: `클릭하고 끄는 직관적인 방식으로 정확한 평면도를 그리세요. 방이 여러 개인 복잡한 구조도 몇 분이면 완성됩니다.`,
				alt: `벽, 방, 문, 창문과 야드파운드법 단위의 치수 레이블이 표시된 2D 평면도 그리기 화면`,
				bullets: [
					`클릭으로 벽을 놓으면 모서리가 자동으로 스냅`,
					`크기를 조절할 수 있는 문과 창문 추가`,
					`직교 그리기와 자유 그리기 모드`,
					`전체 기록을 지원하는 실행 취소/다시 실행`,
					`픽셀 단위로 정확한 배치를 위한 격자 스냅`
				]
			},
			view3d: {
				title: `3D 시각화`,
				desc: `평면도가 실시간 3D 화면에서 생생하게 살아납니다. 직관적인 궤도 조작으로 디자인 곳곳을 둘러보세요.`,
				alt: `가구, 텍스처, 사실적인 조명이 적용된 평면도의 3D 렌더링`,
				bullets: [
					`2D에서 3D로 즉시 변환`,
					`카메라 궤도 회전, 화면 이동, 확대·축소`,
					`실제 사진으로 만든 사실적인 벽·바닥 텍스처`,
					`동적 조명과 그림자`,
					`클릭 한 번으로 2D와 3D 전환`
				]
			},
			furniture: {
				title: `140개 이상의 가구 모델`,
				desc: `방 유형별로 정리되어 있고 계속 늘어나는 3D 가구 모델로 공간을 꾸미세요.`,
				bullets: [
					`거실, 침실, 주방, 욕실, 서재 가구`,
					`끌어서 놓기로 배치`,
					`자유로운 크기 조절과 회전`,
					`실제와 같은 정확한 치수`,
					`2D와 3D 화면 모두에 표시되는 모델`
				]
			},
			roomplan: {
				title: `Apple RoomPlan·LiDAR 가져오기`,
				desc: `iPhone이나 iPad에서 Apple RoomPlan으로 실제 방을 스캔하고, 그 결과를 편집기로 바로 가져오세요. 기기의 LiDAR 센서로 방을 정밀하게 담을 수 있습니다.`,
				bullets: [
					`RoomPlan JSON 파일 바로 가져오기`,
					`벽, 문, 창문 자동 인식`,
					`스캔한 방도 일반 평면도처럼 편집`,
					`iPhone·iPad의 LiDAR로 얻는 정밀도`,
					`줄자로 잴 필요 없음`
				]
			},
			mesh: {
				title: `GLB/glTF 3D 메시 가져오기`,
				desc: `GLB나 glTF 형식의 3D 모델을 직접 가져오세요. 나만의 가구, 건축 요소, 어떤 3D 개체든 평면도에 추가할 수 있습니다.`,
				bullets: [
					`표준 GLB·glTF 형식 지원`,
					`맞춤 가구와 설비 가져오기`,
					`가져온 모델의 배치, 회전, 크기 조절`,
					`2D와 3D 화면 모두에 표시되는 모델`
				]
			},
			units: {
				title: `미터법·야드파운드법 단위`,
				desc: `편한 측정 단위로 작업하세요. 단위를 바꾸면 모든 치수가 실시간으로 바뀝니다.`,
				bullets: [
					`피트/인치와 미터/센티미터`,
					`벽에 실시간으로 표시되는 치수 레이블`,
					`언제든 단위 전환`,
					`어떤 형식에서도 일관된 정밀도`
				]
			},
			export: {
				title: `다양한 형식으로 내보내기`,
				desc: `인쇄, 공유, CAD 도구에서의 추가 편집 등 필요한 형식으로 평면도를 내보내세요.`,
				bullets: [
					`PNG — 고해상도 래스터 이미지`,
					`SVG — 크기를 자유롭게 바꿀 수 있는 벡터 그래픽`,
					`DXF — AutoCAD 호환 형식`,
					`PDF — 바로 인쇄할 수 있는 문서`,
					`JSON — 백업이나 공유를 위한 전체 평면도 데이터`
				]
			},
			floors: {
				title: `여러 층 지원`,
				desc: `층마다 독립된 평면도를 그리면서 공통된 건물 외곽선을 공유해, 여러 층으로 된 건물을 설계하세요.`,
				bullets: [`여러 층 추가와 관리`, `층 사이 평면 배치 복사`, `즉시 층 전환`]
			},
			textures: {
				title: `실사 사진 텍스처`,
				desc: `벽, 바닥, 각종 표면에 사실적인 재질을 입히세요. 목재, 타일, 카펫, 콘크리트 등 다양하게 고를 수 있습니다.`,
				bullets: [`엄선한 텍스처 모음`, `방별 또는 표면별 적용`, `3D 화면에서 사실적인 렌더링`]
			},
			free: {
				title: `언제까지나 무료, 언제까지나 오픈소스`,
				desc: `OpenPlan3D는 프리미엄 요금제도, 유료 결제도, 가입도 없는 완전 무료 도구입니다. 소스 코드는 GitHub에 공개되어 있습니다.`,
				bullets: [
					`숨은 비용도, 유료 전용 기능도 없음`,
					`계정이나 가입 불필요`,
					`GitHub에 공개된 오픈소스 — 코드를 살펴보고 기여하세요`,
					`커뮤니티와 함께하는 개발`
				]
			}
		},
		cta: {
			title: `직접 확인해 보세요`,
			body: `계정 없이 모든 기능을 무료로 써 보세요. 오픈소스입니다.`,
			// SHORT: buttons
			editor: `무료 편집기 열기`,
			source: `GitHub에서 소스 보기`
		}
	},

	// ---------------------------------------------------------------------------------------
	// iPhone app page  /capture
	// The screenshots stay in English. Their alt texts describe them for people who cannot see
	// them; names of on-screen buttons may stay in English there.
	// ---------------------------------------------------------------------------------------
	capture: {
		meta: {
			title: `iPhone LiDAR 평면도 스캐너 앱 — 무료 | OpenPlan3D Capture`,
			description: `OpenPlan3D Capture는 LiDAR(Apple RoomPlan)로 방을 스캔해 편집 가능한 평면도로 만들어 주는 무료 오픈소스 iPhone 앱입니다. 벽을 다듬고, 3D로 보고, PNG, SVG, DXF, PDF, USDZ로 내보내세요. 계정이 필요 없고 스캔은 내 기기에 저장됩니다.`,
			shareTitle: `OpenPlan3D Capture — iPhone LiDAR로 평면도 스캔`,
			shareDescription: `LiDAR로 방을 스캔해 편집 가능한 평면도로 만들어 주는 무료 오픈소스 iPhone 앱. 계정이 필요 없고, 스캔은 내 기기에 저장됩니다.`
		},
		hero: {
			title: `방을 스캔하면<br><hl>평면도</hl>가 됩니다.`,
			sub: `iPhone을 방에 비추기만 하면 OpenPlan3D Capture가 몇 초 만에 편집 가능한 평면도를 만듭니다. 벽, 문, 창문, 가구는 LiDAR로 자동 인식됩니다. 무료, 오픈소스, 계정 불필요. 스캔은 내 기기에 저장됩니다.`,
			// SHORT: button
			github: `GitHub에서 보기`,
			requires: `LiDAR 센서가 있는 iPhone 또는 iPad Pro가 필요합니다. Apple RoomPlan 기반입니다.`,
			imageAlt: `Start Scanning 버튼과 평면도 미리보기로 표시된 최근 방 스캔이 보이는 OpenPlan3D Capture 앱 홈 화면`
		},
		gallery: {
			title: `몇 번의 탭으로 스캔에서 평면도까지`,
			lead: `스캔하고, 다듬고, 내보내기까지 모두 휴대폰에서. 더 넓은 화면에서 작업하고 싶다면 OpenPlan3D에서 전체 평면도를 여세요.`,
			alts: {
				welcome: `OpenPlan3D Capture 시작 화면: 무료, 오픈소스, 계정 없음이라는 안내와 Start Scanning 버튼`,
				home: `최근 방 스캔이 평면도 미리보기로 표시된 OpenPlan3D Capture 홈 화면`,
				editor: `OpenPlan3D Capture에서 평면도를 편집하는 모습 — 실시간 2.10 m 치수 레이블이 붙은 벽 핸들을 끌고 있음`,
				view3d: `방, 벽, 가구가 있는 스캔한 아파트를 보여 주는 OpenPlan3D Capture 3D 화면`,
				export: `PNG, SVG, DXF, PDF, USDZ와 Open in OpenPlan3D 옵션이 있는 OpenPlan3D Capture 내보내기 화면`
			}
		},
		groups: {
			scan: {
				title: `RoomPlan 기반 LiDAR 방 캡처`,
				desc: `iPhone을 들고 방을 걸어 다니면 OpenPlan3D Capture가 그 자리에서 평면도를 만들어 갑니다. Apple RoomPlan이 벽, 문, 창문, 가구를 자동으로 인식하므로 직접 잴 필요가 없습니다.`,
				alt: `Start Scanning 버튼과 최근 스캔(Living Room, Kitchen, Office)이 표시된 OpenPlan3D Capture 홈 화면`,
				bullets: [
					`벽, 문, 창문 자동 인식`,
					`가구도 알아서 인식해 배치`,
					`LiDAR로 얻는 실제와 같은 정확한 치수`,
					`스캔한 방을 모두 보관함에 저장`
				]
			},
			edit: {
				title: `벽 하나하나 세밀하게`,
				desc: `스캔은 출발점일 뿐, 끝이 아닙니다. 실시간 치수를 보며 벽 핸들을 끌고, 벽을 분할하고, 문과 창문을 원하는 위치에 정확히 놓으세요.`,
				alt: `강조 표시된 내벽과 2.10 m 치수 레이블이 보이는 OpenPlan3D Capture의 벽 편집 화면`,
				bullets: [
					`화면에 실시간 치수가 표시되는 핸들 끌기`,
					`벽, 문, 창문 추가와 편집`,
					`탭 한 번으로 벽 분할 또는 삭제`,
					`다듬는 동안 언제든 실행 취소와 다시 실행`
				]
			},
			view3d: {
				title: `바로 3D로 확인`,
				desc: `평면도에서 공간의 실시간 3D 모델로 바로 전환하세요. 벽, 문, 창문, 가구가 자동으로 나타나고, 돌려 가며 어느 각도에서든 볼 수 있습니다.`,
				alt: `거실과 침실 영역에 레이블이 붙은 샘플 아파트의 OpenPlan3D Capture 3D 화면`,
				bullets: [
					`탭 한 번으로 2D 평면도와 3D 전환`,
					`가구와 설비를 3D로 표시`,
					`끌어서 회전하며 공간 둘러보기`,
					`방별 면적 자동 계산`
				]
			},
			export: {
				title: `OpenPlan3D에서 열거나, 어디로든 내보내기`,
				desc: `스캔을 OpenPlan3D 웹 편집기로 바로 보내 계속 디자인하거나, 파일로 내보내 어디서든 활용하세요. 계정은 필요 없습니다.`,
				alt: `OpenPlan3D Capture의 내보내기 옵션: PNG, SVG, DXF, PDF, USDZ, Open in OpenPlan3D`,
				bullets: [
					`탭 한 번으로 OpenPlan3D 웹 편집기에 전달`,
					`PNG, SVG, DXF, PDF, USDZ로 내보내기`,
					`AR과 Apple Quick Look을 위한 USDZ`,
					`파일은 기기에 바로 저장`
				]
			},
			privacy: {
				title: `무료, 오픈소스, 그리고 프라이버시`,
				desc: `모든 작업이 휴대폰 안에서 이루어집니다. 만들어야 할 계정도, 클라우드 업로드도 없습니다. 직접 내보내거나 공유하지 않는 한 스캔은 기기에만 남습니다.`,
				alt: `무료, 오픈소스, 계정 없음을 강조하는 OpenPlan3D Capture 소개 화면`,
				bullets: [
					`가입도 유료 결제도 없는 완전 무료`,
					`스캔은 기본적으로 기기에만 저장`,
					`OpenPlan3D의 다른 부분처럼 오픈소스`,
					`광고 없음, 디자인 추적 없음`
				]
			}
		},
		steps: {
			title: `세 단계면 끝, 줄자는 필요 없습니다`,
			scan: {
				title: `스캔`,
				desc: `iPhone을 들고 방을 걸어 다니세요. LiDAR가 벽, 문과 창문, 가구를 자동으로 담아냅니다.`
			},
			refine: {
				title: `다듬기`,
				desc: `실시간 치수를 보며 벽을 조정하고, 문과 창문을 손보고, 2D나 3D로 배치를 확인하세요.`
			},
			export: {
				title: `내보내기 또는 열기`,
				desc: `OpenPlan3D 편집기로 보내 계속 디자인하거나, PNG, SVG, DXF, PDF, USDZ로 내보내세요.`
			}
		},
		cta: {
			title: `다음 평면도는 iPhone으로 시작하세요`,
			body: `App Store에서 OpenPlan3D를 받아 방을 스캔하고 다듬거나, 무료 웹 편집기에서 바로 디자인을 시작하세요.`,
			// SHORT: buttons
			editor: `웹 편집기 열기`,
			github: `GitHub에서 보기`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Alternatives page  /alternatives
	// Factual and non-disparaging: keep the claims exactly as strong as in English.
	// ---------------------------------------------------------------------------------------
	alternatives: {
		meta: {
			title: `무료 평면도 소프트웨어 — magicplan, RoomSketcher 등의 대안 | OpenPlan3D`,
			description: `OpenPlan3D는 magicplan, RoomSketcher, Floorplanner, Planner 5D, SketchUp 같은 유료 평면도 앱의 무료 오픈소스 대안입니다. 기능, 가격, 워터마크, iPhone LiDAR 스캔, DXF 내보내기를 비교해 보세요.`,
			shareTitle: `magicplan, RoomSketcher, Floorplanner, SketchUp의 무료 대안 | OpenPlan3D`,
			shareDescription: `구독도, 워터마크도, 계정도 없는 무료 오픈소스 평면도 편집기. OpenPlan3D를 인기 있는 유료 앱과 비교해 보세요.`,
			twitterTitle: `magicplan, RoomSketcher, Floorplanner, SketchUp의 무료 대안`,
			twitterDescription: `구독도, 워터마크도, 계정도 없는 무료 오픈소스 평면도 편집기.`
		},
		hero: {
			pill: `무료 · 오픈소스 · 구독도 워터마크도 없음`,
			title: `유료 평면도 앱의 무료 대안`,
			sub: `magicplan, RoomSketcher, Floorplanner, Planner 5D, SketchUp은 모두 내보내기, 워터마크 제거, CAD 형식 가운데 일부를 구독해야만 쓸 수 있게 해 두었습니다. OpenPlan3D는 2D 도면 작성, 3D 시각화, iPhone LiDAR 스캔, DXF 내보내기를 무료 오픈소스로 제공합니다.`
		},
		table: {
			eyebrow: `나란히 비교`,
			title: `OpenPlan3D 한눈에 비교`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `각 제품이 {date} 기준으로 공개한 기능과 가격을 바탕으로 했습니다. 경쟁 제품의 요금제와 기능은 바뀔 수 있으니 최신 정보는 각 제품의 사이트에서 확인하세요.`
		},
		more: {
			title: `이런 도구의 대안이기도 합니다`,
			body: `여러 도구를 비교하고 계신가요? OpenPlan3D는 다른 평면도·주택 디자인 도구와도 자주 비교되는 무료 오픈소스 대안입니다. 예를 들면 다음과 같습니다.`
		},
		vs: {
			eyebrow: `대안별로 하나씩`,
			title: `OpenPlan3D에서 무료로 누리는 것`,
			// {name} is a competitor's product name
			heading: `OpenPlan3D와 {name} 비교`,
			items: {
				magicplan: {
					what: `iPhone에서 LiDAR/AR 방 스캔으로 인기 있는 유료 현장용 앱으로, 프로젝트마다 요금을 받습니다.`,
					angle: `OpenPlan3D Capture도 iPhone LiDAR와 Apple RoomPlan으로 방을 스캔합니다. 무료이며, 프로젝트당 요금도 계정도 없습니다. 스캔을 편집기에서 열고 DXF, PDF, SVG로 무료로 내보내세요.`
				},
				roomsketcher: {
					what: `부분 유료 2D/3D 평면도 도구로, 무료 요금제에서는 3D 결과물에 워터마크가 들어가고 평면도 렌더링마다 요금이 부과됩니다.`,
					angle: `OpenPlan3D는 2D와 3D를 워터마크도 렌더링당 요금도 없이 무료로 내보내며, 편집기 전체가 오픈소스입니다.`
				},
				floorplanner: {
					what: `부분 유료 플래너로, 무료 요금제에서는 프로젝트 수가 제한되고 저해상도에 워터마크가 들어간 이미지만 내보낼 수 있으며 DXF와 DWG는 지원하지 않습니다.`,
					angle: `OpenPlan3D에서는 평면도를 무제한으로 만들고, 원본 해상도로 내보내고, CAD용 DXF도 무료로 쓸 수 있습니다. 크레딧도 구독도 필요 없습니다.`
				},
				planner5d: {
					what: `무료 렌더링에 워터마크를 넣고 가구 카탈로그를 제한하는 부분 유료 홈 디자인 앱입니다.`,
					angle: `OpenPlan3D는 워터마크가 없고, 140개 이상의 무료 가구 모델에 GLB/glTF 가져오기까지 지원하며, 코드가 오픈소스입니다.`
				},
				sketchup: {
					what: `범용 3D 모델링 프로그램입니다. 무료 웹 버전에서는 CAD(DWG/DXF) 가져오기·내보내기와 상업적 사용이 막혀 있고, SketchUp Pro는 유료 구독입니다.`,
					angle: `OpenPlan3D는 평면도 전용으로 만들어졌고, 브라우저에서 무료로 실행되며, Pro 요금제 없이도 CAD용 DXF를 내보냅니다.`
				}
			}
		},
		faq: {
			title: `무료 대안에 관한 질문`,
			items: {
				magicplan: {
					q: `magicplan의 무료 대안으로 가장 좋은 것은 무엇인가요?`,
					a: `OpenPlan3D는 magicplan의 무료 오픈소스 대안입니다. 함께 쓰는 앱인 OpenPlan3D Capture는 magicplan처럼 iPhone LiDAR와 Apple RoomPlan으로 방을 스캔하지만, 프로젝트당 요금도, 구독도, 계정도 없습니다.`
				},
				watermarks: {
					q: `워터마크 없는 무료 평면도 도구가 있나요?`,
					a: `네. OpenPlan3D는 RoomSketcher, Floorplanner, Planner 5D의 무료 요금제와 달리 워터마크도 유료 요금제도 없이 평면도를 PNG, SVG, DXF, PDF로 내보냅니다.`
				},
				dxf: {
					q: `AutoCAD용 DXF를 내보낼 수 있는 무료 평면도 소프트웨어는 무엇인가요?`,
					a: `OpenPlan3D는 DXF를 무료로 내보냅니다. Floorplanner와 SketchUp을 비롯한 대부분의 대안은 유료 요금제에서만 DXF나 DWG 내보내기를 제공합니다.`
				}
			}
		},
		cta: {
			title: `무료로 갈아타세요 — 계정은 필요 없습니다`,
			body: `브라우저에서 편집기를 열고 지금 바로 디자인을 시작하세요.`,
			// SHORT: button
			features: `모든 기능 보기`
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
			title: `도움말: 층, 계단, 3D 보기 | OpenPlan3D`,
			description: `OpenPlan3D에서 3D로 방 안을 들여다보는 법, 여러 층을 스캔해 합치는 법, 지하층과 스킵 플로어의 층 높이를 정하는 법, 계단과 계단참, 계단 위 트인 공간을 추가하는 법을 안내합니다.`,
			shareTitle: `OpenPlan3D 도움말: 층, 계단, 3D 보기`,
			shareDescription: `여러 층 주택, 지하층, 스킵 플로어, 계단, 3D 보기에 관한 단계별 안내.`
		},
		hero: {
			pill: `도움말 · 자주 묻는 질문`,
			title: `층, 계단, 그리고 3D 보기`,
			sub: `3D로 방 안을 들여다보고, 여러 층을 한 평면도에 넣고, 계단으로 층을 잇는 방법을 단계별로 안내합니다.`
		},
		// Accessible name of the table of contents
		toc: `이 페이지의 내용`,
		sections: {
			'3d-view': `3D로 방 안 들여다보기`,
			floors: `층이 여러 개인 집`,
			stairs: `계단`
		},
		answers: {
			ceiling: {
				q: `3D에서 천장이 방을 가려요. 왜 그런가요?`,
				a: `OpenPlan3D의 스캔과 3D 화면에는 천장이 없습니다. 방은 인형의 집처럼 위가 트여 있어 곧장 내려다볼 수 있습니다. 천장이 방을 가린다면 다른 스캔 앱에서 만든 3D 메시를 보고 있거나, 보려는 층 위에 다른 층이 그려져 있을 가능성이 큽니다.`,
				body: [
					{
						p: `OpenPlan3D iPhone 앱으로 만든 스캔에는 벽, 문, 창문, 가구가 기록되고 천장은 기록되지 않습니다. 두 3D 화면 모두 방을 인형의 집처럼 위가 트인 모습으로 보여 줍니다.`
					},
					{
						ul: [
							`<b>iPhone에서:</b> 스캔 검토 화면에서 3D로 전환한 뒤 위로 끌어 화면을 기울이면 방 안을 내려다볼 수 있습니다.`,
							`<b>웹 편집기에서:</b> 위쪽의 <b>3D</b>를 클릭한 다음, 끌어서 궤도를 돌리고 스크롤해 확대·축소하세요. 3D 화면 오른쪽 위의 <b>{ui.topDownView}</b> 버튼은 바로 위에서 내려다보게 해 주고, <b>{ui.wallsTransparent}</b> 버튼은 벽 너머를 볼 수 있게 해 줍니다.`
						]
					},
					{ p: `그래도 무언가 방을 가린다면 대개 다음 중 하나입니다.` },
					{
						ul: [
							`<b>위에 다른 층이 있습니다.</b> <b>{ui.allFloorsStacked}</b> 옵션이 켜져 있으면 편집 중인 층 위의 층들도 함께 그려지고, <b>{ui.otherFloors}</b> 설정이 <b>{ui.solid}</b> 옵션이면 그 층들이 편집 중인 층을 가립니다. {ui.otherFloors} 설정을 <b>{ui.translucent}</b> 옵션으로 바꾸거나 <b>{ui.activeFloorOnly}</b> 옵션으로 돌아가세요.`,
							`<b>다른 앱으로 만든 메시 스캔입니다.</b> 텍스처가 입혀진 3D 메시를 캡처하는 앱은 천장을 포함해 카메라에 잡힌 모든 것을 기록하며, OpenPlan3D는 가져온 3D 모델에서 천장만 잘라 낼 수 없습니다. 대신 OpenPlan3D 앱의 <b>{ios.startScanning}</b> 버튼으로 방을 스캔하거나, 메시를 만든 앱에서 천장을 잘라 내세요.`,
							`<b>카메라가 방 안에 있습니다.</b> 카메라가 천장 높이 아래로 들어갈 만큼 확대하면 방의 천장을 아래에서 올려다보게 됩니다. 축소하거나 {ui.topDownView} 버튼을 사용하세요.`
						]
					}
				]
			},
			'scan-floors': {
				q: `여러 층으로 된 집도 스캔할 수 있나요? 아니면 프로젝트를 따로 만들어야 하나요?`,
				a: `iPhone에서 층마다 별도로 스캔하세요. 각 스캔만으로도 2D 평면도가 만들어집니다. 집 전체를 3D로 보려면 웹 편집기에서 스캔들을 한 평면도의 층으로 합치세요.`,
				body: [
					{
						p: `iPhone 앱은 한 번에 한 층씩 스캔합니다. 한 층을 다 돌았으면 {ios.finish} 버튼을 탭하고, 다음 층은 새 스캔으로 시작하세요. 계단은 스캔하지 않아도 됩니다.`
					},
					{
						ul: [
							`<b>스캔을 따로따로</b> 해 두기만 해도 층마다 2D 평면도를 얻을 수 있습니다.`,
							`<b>여러 층을 담은 하나의 평면도</b>를 만들면 각 층이 실제 높이에 놓이고 층 사이에 계단이 있는, 집 전체의 3D 모델을 얻을 수 있습니다. 다음 답변에서 설명하는 대로 웹 편집기에서 만드세요.`
						]
					}
				]
			},
			'combine-scans': {
				q: `여러 층의 스캔을 하나의 평면도로 합치려면 어떻게 하나요?`,
				a: `한 층의 스캔을 웹 편집기에서 열고, 나머지 층마다 그 위나 아래에 층을 추가한 다음, {ui.importRoomPlan} → {ui.addToThisPlan} 순서로 나머지 스캔을 각자의 층에 가져오세요.`,
				body: [
					{
						ol: [
							`<b>한 층의 스캔을 엽니다.</b> iPhone에서 <b>{ios.sendToOpenPlan3D}</b> 버튼을 눌러 주 생활층 같은 한 층의 스캔을 웹 편집기에서 여세요. 이 층이 평면도의 첫 층이 되며, 층 이름은 ‘{ui.groundFloor}’입니다.`,
							`<b>나머지 층을 추가합니다.</b> 편집기 위쪽의 층 이름 옆에 있는 <b>+</b>를 클릭하세요. 위에 놓일 층은 <b>{ui.addTopFloor}</b>에서, 지하층처럼 아래에 놓일 층은 <b>{ui.addFloorBelow}</b>에서 <b>{ui.emptyFloor}</b> 항목을 선택하고, 층마다 이를 반복합니다. 층 이름을 직접 정하려면 층 이름 옆의 연필 아이콘을 클릭하세요.`,
							`<b>나머지 스캔을 iPhone에서 내보냅니다.</b> 다른 층의 스캔마다 검토 화면에서 <b>{ios.export}</b> 버튼을 탭하고 <b>{ios.exportEditablePlan}</b> 항목을 선택한 다음, 파일을 저장하거나 AirDrop으로 컴퓨터에 보내세요.`,
							`<b>각 스캔을 해당 층에 가져옵니다.</b> 편집기의 {ui.build} 패널에서 <b>{ui.importRoomPlan}</b> 버튼을 클릭하고 파일을 선택하세요. <b>{ui.addToThisPlan}</b> 옵션을 선택하고, <b>{ui.floor}</b> 항목에서 스캔이 들어갈 층을 고른 뒤 <b>{ui.import}</b> 버튼을 클릭합니다.`,
							`<b>위치를 맞춥니다.</b> 가져온 스캔은 선택된 상태로 들어오므로, 끌거나 회전해 제자리에 놓으세요. 이때 아래층을 기준으로 삼으려면 2D 평면도 아래쪽의 <b>{ui.layers}</b> 메뉴를 열고 <b>{ui.floorBelow}</b> 항목을 켜세요.`,
							`<b>층마다 높이를 설정합니다.</b> 방법은 아래에서 설명합니다.`
						]
					},
					{
						p: `스캔이 엉뚱한 층에 들어갔다면 다시 가져오지 말고 <link-move-to-floor>다른 층으로 옮기세요</link-move-to-floor>.`
					}
				]
			},
			'move-to-floor': {
				q: `벽이나 가구를 다른 층으로 옮기려면 어떻게 하나요?`,
				a: `옮길 대상을 선택하고, 선택 항목 위 도구 모음의 레이어 버튼({ui.moveTo})을 클릭한 뒤 옮길 층을 고르세요. 모든 항목은 위치가 그대로 유지되고, 벽에 달린 문과 창문도 함께 옮겨집니다.`,
				body: [
					{
						ol: [
							`<b>선택:</b> 항목을 클릭하거나, 여러 항목을 상자로 끌어 감싸거나, Ctrl+A(Mac에서는 ⌘A)를 눌러 층의 모든 항목을 선택하세요. 방금 가져온 스캔은 이미 선택되어 있습니다.`,
							`<b>이동:</b> 선택 항목 위 도구 모음의 레이어 버튼(<b>{ui.moveTo}</b>)을 클릭하고, 메뉴에서 옮길 층을 선택하세요. 편집기가 그 층으로 전환되고, 옮긴 항목은 선택된 상태로 남습니다.`
						]
					},
					{
						p: `모든 항목이 정확한 위치를 그대로 유지하므로, 벽은 위아래 층과 어긋나지 않습니다.`
					},
					{
						ul: [
							`<b>벽</b>을 옮기면 벽에 달린 문과 창문도 함께 옮겨집니다.`,
							`<b>이름이 있는 방</b>은 그 방의 벽이 모두 옮겨질 때 함께 옮겨집니다.`,
							`<b>실행 취소</b> 한 번이면 모두 원래대로 돌아갑니다.`
						]
					},
					{ p: `이 버튼은 평면도에 층이 두 개 이상일 때만 나타납니다.` }
				]
			},
			'floor-heights': {
				q: `층 높이를 설정하거나 지하층을 추가하려면 어떻게 하나요?`,
				a: `{ui.settings} 창의 {ui.project} 탭을 열고, {ui.floorElevations} 항목에 층마다 높이를 센티미터 단위로 입력하세요. 음수를 입력하면 그 층이 지면보다 아래에 놓입니다.`,
				body: [
					{
						p: `편집기 위쪽의 톱니바퀴 아이콘을 클릭해 <b>{ui.settings}</b> 창을 열고 <b>{ui.project}</b> 탭으로 가세요. <b>{ui.floorElevations}</b> 항목에 층마다 지면 기준 높이를 센티미터 단위로 입력합니다(1 ft ≈ 30.5 cm). 층 간격은 처음에 300 cm로 정해져 있습니다.`
					},
					{
						ul: [
							`<b>지하층</b>을 <b>{ui.addFloorBelow}</b> 메뉴로 추가하면 가장 낮은 층보다 300 cm 아래에서 시작합니다. 즉 1층이 0이면 지하층은 −300입니다. 실제 깊이에 맞게, 예를 들어 −280으로 바꾸세요.`,
							`<b>층 순서는 유지됩니다.</b> {ui.addFloorBelow} 메뉴로 추가한 층은 가장 낮은 층 아래에, {ui.addTopFloor} 메뉴로 추가한 층은 가장 높은 층 위에 놓입니다. 각 층의 높이를 바로 아래층보다 높게 유지하세요.`,
							`<b>쉽게 재는 방법:</b> 두 층 사이의 계단 수를 세고 한 단의 높이를 곱하세요. 한 단은 보통 18 cm(7 in) 정도이므로, 15단이면 약 270 cm입니다.`
						]
					}
				]
			},
			'split-level': {
				q: `스킵 플로어 주택이나 두 층 사이에 현관이 있는 집은 어떻게 만드나요?`,
				a: `중간 높이의 층을 별도의 층으로 만들고 높이를 위아래 층 사이 값으로 정한 다음, 그 층에서 올라가는 계단과 내려가는 계단을 하나씩 추가하세요.`,
				body: [
					{
						p: `올라서서 다닐 수 있는 높이마다 별도의 층으로 다루고, 층 이름 옆의 연필 아이콘으로 각각 이름을 붙이세요. 예를 들어 반지하층, 반 층 올라간 현관, 위층 생활 공간은 세 개의 층이 됩니다.`
					},
					{
						ul: [
							`<b>반지하층:</b> 높이 0.`,
							`<b>현관:</b> 약 140 cm, 또는 계단 수로 계산한 높이.`,
							`<b>위층:</b> 약 280 cm.`
						]
					},
					{
						p: `현관처럼 작은 층은 그 층의 벽만 있어도 됩니다. 현관 층에서 생활 공간으로 가는 <b>{ui.up}</b> 방향 계단 하나와 반지하층으로 가는 <b>{ui.down}</b> 방향 계단 하나를 추가하세요. 각 계단은 이어지는 층까지 자동으로 닿습니다(다음 섹션 참고).`
					}
				]
			},
			'add-stairs': {
				q: `층 사이에 계단을 추가하려면 어떻게 하나요?`,
				a: `{ui.build} 패널에서 {ui.addStairs} 버튼을 선택하고 평면도를 클릭하세요. {ui.stairProperties}에서 모양, 단 수, 방향을 고릅니다. {ui.up} 방향 계단은 위층으로 올라가고 {ui.down} 방향 계단은 아래층으로 내려가며, 두 층의 높이가 얼마든 그에 맞춰집니다.`,
				body: [
					{
						ol: [
							`<b>배치:</b> {ui.build} 패널에서 <b>{ui.addStairs}</b> 버튼을 선택하고, 평면도에서 계단이 시작되는 지점을 클릭하세요.`,
							`<b>설정:</b> 계단을 선택하면 <b>{ui.stairProperties}</b> 패널이 열립니다. 모양(<b>{ui.straight}</b>, <b>{ui.lShaped}</b>, <b>{ui.uShaped}</b>, <b>{ui.spiral}</b> 중 하나)과 <b>{ui.risers}</b> 값을 정한 다음, 계단을 끌고 회전해 제자리에 놓으세요.`,
							`<b>방향 선택:</b> <b>{ui.up}</b> 방향 계단은 그 층에서 바로 위층으로 올라가고, <b>{ui.down}</b> 방향 계단은 그 층에서 아래층으로 내려갑니다. 높이는 따로 정하지 않아도 됩니다. 계단은 두 층의 높이 차이만큼 자동으로 이어집니다.`
						]
					},
					{
						p: `계단 한 구간은 양 끝 층 중 한 곳에만 있으면 됩니다. 두 층 모두에 그려 두었다면(같은 위치에 아래층은 {ui.up}, 위층은 {ui.down}), 3D에서는 두 계단이 하나의 계단으로 맞물려 보입니다.`
					}
				]
			},
			landings: {
				q: `계단에 계단참을 넣을 수 있나요?`,
				a: `L자형과 U자형 계단에는 꺾이는 곳에 계단참이 있습니다. 스킵 플로어의 현관처럼 걸어서 드나드는 계단참이라면 그 높이를 별도의 층으로 만드세요.`,
				body: [
					{
						ul: [
							`<b>계단이 꺾이는 곳의 계단참:</b> {ui.stairProperties}에서 <b>{ui.lShaped}</b> 또는 <b>{ui.uShaped}</b> 모양을 선택하세요. 계단참은 계단의 일부입니다.`,
							`<b>걸어서 드나드는 계단참</b>(현관이나 두 층 사이의 반 층 등)은 그 높이에 별도의 층으로 만드세요. 그런 다음 <link-split-level>스킵 플로어 주택</link-split-level>에서처럼 그 층에서 위층으로 올라가는 계단과 아래층으로 내려가는 계단을 하나씩 추가하세요.`
						]
					}
				]
			},
			stairwell: {
				q: `계단 위 트인 공간을 만들고, 3D에서 층 사이의 계단을 보려면 어떻게 하나요?`,
				a: `위층에서 트인 부분을 벽으로 둘러싸고, 그 방을 선택해 {ui.openToFloorBelow} 옵션을 켜세요. 3D에서 {ui.allFloorsStacked} 옵션은 층 사이를 잇는 계단을 보여 주고, {ui.activeFloorOnly} 옵션은 트인 공간을 통해 아래층 계단을 보여 줍니다.`,
				body: [
					{
						ol: [
							`<b>트인 부분 둘러싸기:</b> 위층에서 계단 위로 트일 부분의 둘레에 벽을 그리세요. 벽 대신 난간을 원하면 {ui.wallProperties}에서 벽 높이를 낮추세요.`,
							`<b>바닥 없애기:</b> 그 공간 안쪽을 클릭해 방을 선택한 다음, <b>{ui.openToFloorBelow}</b> 옵션을 켜세요. 그 자리의 바닥이 사라지고 바닥 면적에서도 빠집니다.`,
							{
								text: `<b>3D에서 확인:</b> 3D 화면 오른쪽 위의 레이어 버튼을 클릭하세요.`,
								ul: [
									`<b>{ui.allFloorsStacked}</b> 옵션은 모든 층을 각자의 높이에 그리고, 그 사이에 계단을 보여 줍니다.`,
									`<b>{ui.activeFloorOnly}</b> 옵션은 지금 있는 층만 보여 주지만, 트인 공간을 통해 아래층 계단을 내려다볼 수 있습니다.`
								]
							}
						]
					},
					{
						p: `iPhone 앱에서도 방 속성의 <b>{ios.openToFloorBelow}</b> 옵션으로 같은 설정을 할 수 있습니다.`
					}
				]
			}
		},
		// <github> links to the issue tracker, <faq> to the FAQ on the home page
		more: `그래도 해결되지 않나요? <github>GitHub</github>에 질문을 남기거나 <faq>자주 묻는 질문</faq>을 확인하세요.`,
		cta: {
			title: `브라우저에서 바로 써 보세요`,
			body: `무료, 오픈소스, 가입 불필요.`
		}
	},

	// ---------------------------------------------------------------------------------------
	// About page  /about
	// ---------------------------------------------------------------------------------------
	about: {
		meta: {
			title: `OpenPlan3D 소개 | 무료 오픈소스 주택 설계 도구`,
			description: `OpenPlan3D는 Laan Labs가 만든 무료 오픈소스 평면도 편집기입니다. LiDAR 방 스캔을 지원하며 2D와 3D로 집을 설계할 수 있습니다. 계정도, 유료 결제도 필요 없습니다.`
		},
		hero: {
			// <hl> is shown in the accent colour
			title: `<hl>OpenPlan3D</hl> 소개`,
			sub: `평면도 도구는 무료이고, 빠르고, 어디서나 작동해야 합니다.`
		},
		vision: {
			title: `비전`,
			p1: `OpenPlan3D는 단순한 생각에서 출발했습니다. 비싼 소프트웨어를 사거나 또 하나의 계정을 만들지 않아도, 누구나 강력하고 쓰기 쉬운 평면도 편집기를 쓸 수 있어야 한다는 것입니다.`,
			p2: `거실 가구 배치를 바꾸든, 리모델링을 계획하든, 새집을 처음부터 설계하든, OpenPlan3D는 브라우저에서 바로 전문가급 도구를 제공합니다. 2D로 그리고, 3D로 시각화하고, 실제 모델로 가구를 배치하고, 필요한 형식으로 내보내세요.`
		},
		free: {
			title: `완전 무료, 조건 없음`,
			p1: `OpenPlan3D는 <b>100% 무료</b>입니다. 프리미엄 요금제도, 유료 결제도, 기능 제한도, 가입도 없습니다. 모든 기능을 누구나 언제나 쓸 수 있습니다.`,
			p2: `아이디어를 스케치하는 집주인이든, 인테리어 디자인을 배우는 학생이든, 고객 프레젠테이션을 준비하는 전문가든, 디자인 도구는 누구나 쓸 수 있어야 한다고 저희는 믿습니다.`
		},
		openSource: {
			title: `오픈소스`,
			body: `평면도 편집기는 완전한 오픈소스로 GitHub에 공개되어 있습니다. 커뮤니티의 기여, 의견, 기능 요청을 환영합니다. 코드를 살펴보고, 포크하고, 그 위에 새로운 것을 만들어 보세요.`,
			// {repo} is the repository name "theLodgeBots/open3dFloorplan"
			link: `GitHub에서 보기 — {repo}`
		},
		builtBy: {
			title: `Laan Labs가 만듭니다`,
			p1: `Laan Labs는 창작하는 사람들을 위한 유용한 도구를 만드는 작은 독립 스튜디오입니다. 저희는 오픈소스 소프트웨어의 가치를 믿으며, 강력한 도구를 누구나 쓸 수 있게 만들고자 합니다.`,
			p2: `OpenPlan3D는 SvelteKit, Three.js 같은 최신 웹 기술로, 그리고 중요한 디테일에 쏟은 많은 정성으로 만들어졌습니다.`
		},
		otherApps: {
			title: `저희가 만든 다른 앱`,
			body: `OpenPlan3D는 구독 없음, 계정 없음, 가능한 한 오픈소스라는 같은 원칙으로 만드는 무료 도구 패밀리의 하나입니다. OpenKitchen3D, OpenLandscape3D, OpenCatio3D는 OpenPlan3D와 평면도를 직접 주고받습니다.`
		},
		cta: {
			title: `오늘 바로 설계를 시작하세요`,
			body: `무료, 오픈소스, 가입 불필요. 열기만 하면 바로 디자인할 수 있습니다.`,
			// SHORT: button
			source: `소스 코드 보기`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Privacy policy  /privacy
	// A legal text: translate faithfully, without adding or dropping anything.
	// ---------------------------------------------------------------------------------------
	privacy: {
		meta: {
			title: `개인정보 처리방침 | OpenPlan3D`,
			description: `OpenPlan3D 개인정보 처리방침. 저희가 수집하는 데이터(거의 없음), 그 이용 방법, 이용자의 권리를 안내합니다. 계정 없음, 데이터 판매 없음, 웹 전반에 걸친 추적 없음.`,
			shareDescription: `OpenPlan3D 개인정보 처리방침. 저희가 수집하는 데이터(거의 없음), 그 이용 방법, 이용자의 권리를 안내합니다.`
		},
		// Shown only on the translated versions, not in English. <english> links to the English policy.
		authoritative: `이 번역본은 편의를 위해 제공되며, 본 방침은 <english>영문판</english>을 정본으로 합니다.`,
		hero: {
			// <hl> is shown in the accent colour
			title: `개인정보 <hl>처리방침</hl>`,
			sub: `저희는 최소한의 정보만 수집하고, 이용자의 데이터를 절대 판매하지 않으며, 계정을 요구하지 않습니다. 자세한 내용은 아래와 같습니다.`,
			// {date} is a full date, already in your language ("July 16, 2026")
			updated: `최종 수정일: {date}`
		},
		short: {
			title: `요약`,
			items: [
				`OpenPlan3D를 이용하는 데 계정이 필요하지 않으며, 저희는 개인정보를 요청하지 않습니다.`,
				`이용자가 편집기에서 만든 평면도는 저희 서버가 아니라 이용자 본인의 브라우저에 저장됩니다. 이용자가 평면도를 공유하기로 선택한 경우에만 사본이 업로드되며, 제한된 기간 동안만 보관됩니다.`,
				`저희는 전체 트래픽을 파악하기 위해 개인정보를 존중하는 분석 도구를 사용하며, 이를 이용자 개인의 프로필을 만드는 데에는 절대 사용하지 않습니다.`,
				`저희는 이용자의 데이터를 절대 판매하지 않으며, 광고 목적으로 공유하지 않습니다.`
			]
		},
		who: {
			title: `운영 주체`,
			// <email> is a link to the address; keep the address as it is
			body: `이 웹사이트(<b>openplan3d.com</b>)와 OpenPlan3D 평면도 편집기는 Laan Labs(이하 ‘저희’)가 운영합니다. 본 방침은 이용자가 이 사이트를 방문하고 저희 도구를 이용할 때 저희가 정보를 어떻게 처리하는지 설명합니다. 문의 사항이 있으면 <email>labs@laan.com</email>으로 연락해 주시기 바랍니다.`
		},
		collect: {
			title: `수집하는 정보`,
			intro: `OpenPlan3D는 개인정보를 수집하지 않고도 작동하도록 설계되었습니다. 구체적으로는 다음과 같습니다.`,
			providedTitle: `이용자가 제공하는 정보`,
			provided: `저희는 계정을 요구하지 않으며, 이 사이트에서 회원 가입, 로그인 또는 문의 양식을 운영하지 않습니다. 이용자가 저희에게 직접 이메일을 보내는 경우, 저희는 이용자의 이메일 주소와 이용자가 메시지에 포함하기로 선택한 내용을 받게 되며, 이를 이용자에게 회신하는 데에만 사용합니다.`,
			usageTitle: `이용 정보 및 기기 정보`,
			usage: `이용자가 사이트를 방문하면 저희 호스팅 제공업체와 분석 도구가 IP 주소, 브라우저 유형, 기기 유형, 참조 페이지, 조회한 페이지 등 표준적인 기술 정보를 자동으로 처리합니다. 저희는 이 정보를 사이트의 보안을 유지하고 전체 이용 현황을 파악하는 데 사용하며, 이용자를 개인적으로 식별하는 데에는 사용하지 않습니다.`,
			plansTitle: `평면도 데이터`,
			plans: `이용자가 편집기에서 만든 디자인, 방, 가구는 이용자의 브라우저에 로컬로 저장되며(예: 로컬 스토리지), 아래에 설명된 대로 이용자가 공유를 선택하지 않는 한 저희 서버에 업로드되지 않습니다. 내보낸 파일(PNG, SVG, DXF, PDF)은 이용자의 브라우저에서 생성되어 이용자의 기기에 직접 저장됩니다.`,
			sharedTitle: `이용자가 공유하기로 선택한 평면도`,
			sharedIntro: `평면도 사본을 저희 서버에 업로드하는 기능은 두 가지입니다. 둘 다 이용자가 직접 시작하지 않으면 실행되지 않습니다.`,
			sharedItems: [
				`<b>앱에서 만든 링크.</b> 저희 앱에서 평면도를 웹 편집기로 여는 링크나 QR 코드를 요청하면, 앱이 사진을 제외한 평면도를 업로드합니다. 링크를 가진 사람은 누구나 그 사본을 열 수 있습니다. 사본은 약 하루 뒤에 삭제됩니다.`,
				`<b>어시스턴트와 공유.</b> 평면도와 메모, 그리고 포함된 상태로 둔 경우 사진을 업로드합니다. 사본은 화면에 표시되는 공유 코드와 시크릿이 있어야만 읽을 수 있습니다. 7일 뒤에 삭제되며, 이용자가 공유를 제거하면 즉시 삭제됩니다.`
			],
			sharedOutro: `공유 코드와 시크릿을 AI 어시스턴트에 제공하면, 해당 어시스턴트의 제공업체가 자체 개인정보 처리 조건에 따라 평면도를 받게 됩니다. 사본이 삭제된 뒤에도 저희 스토리지 제공업체가 최대 7일 더 복구 가능한 상태로 보관할 수 있으며, 그 후 완전히 삭제됩니다.`
		},
		use: {
			title: `정보의 이용`,
			intro: `저희는 위에서 설명한 제한된 정보를 다음 목적으로 이용합니다.`,
			items: [
				`웹사이트의 운영, 유지 관리 및 보안`,
				`전체 트래픽의 파악 및 제품 개선`,
				`기술적 문제의 진단 및 남용 방지`,
				`이용자가 저희에게 보낸 메시지에 대한 회신`
			],
			notSold: `저희는 이용자의 개인정보를 판매하지 <b>않으며</b>, 이를 제3자 광고나 사이트 간 추적에 사용하지 않습니다.`
		},
		cookies: {
			title: `쿠키 및 분석`,
			p1: `저희는 추적을 최소한으로 유지하고자 합니다. 편집기는 이용자의 작업 내용과 설정을 이용자 본인의 기기에 기억하기 위해 브라우저 저장소(로컬 스토리지 등)를 사용할 수 있으며, 이 정보는 이용자의 브라우저 안에 남습니다.`,
			p2: `저희는 집계되고 익명화된 트래픽(예: 한 페이지를 방문하는 사람의 수)을 측정하기 위해 개인정보를 존중하는 분석 도구를 사용할 수 있습니다. 저희가 사용하는 분석 도구는 모두 이용자의 광고 프로필이 만들어지지 않도록 설정되어 있습니다. 대부분의 브라우저에서는 설정을 통해 쿠키와 로컬 스토리지를 차단하거나 삭제할 수 있으며, 그렇게 하더라도 OpenPlan3D를 이용하는 데에는 지장이 없습니다.`
		},
		thirdParty: {
			title: `제3자 서비스`,
			intro: `저희는 OpenPlan3D를 운영하기 위해 신뢰할 수 있는 소수의 제공업체를 이용합니다.`,
			items: [
				`<b>호스팅 인프라</b>(Google Firebase / Google Cloud): 이 웹사이트를 제공하고, 이용자가 공유하기로 선택한 평면도를 저장하며, 표준 서버 로그를 처리합니다.`,
				`<b>분석 도구</b>(활성화된 경우): 전체 사이트 이용 현황을 측정합니다.`
			],
			outro: `이들 제공업체는 각자의 개인정보 보호 및 보안 약관에 따라 저희를 대신하여 데이터를 처리합니다. 이 사이트에는 외부 사이트(GitHub, 3D Splat App 등)로 연결되는 링크가 있을 수 있으며, 해당 사이트의 개인정보 처리 관행은 각 사이트의 방침을 따릅니다.`
		},
		retention: {
			title: `데이터 보관`,
			body: `이용자의 디자인은 이용자 본인의 브라우저에 저장되므로 이용자가 직접 관리하며, 브라우저 데이터를 삭제하면 디자인도 삭제됩니다. 공유를 통해 업로드한 사본은 ‘이용자가 공유하기로 선택한 평면도’에 설명된 대로 삭제됩니다. 서버 로그와 집계된 분석 데이터는 보안 및 운영 목적에 필요한 기간 동안만 보관한 후 폐기하거나 익명화합니다.`
		},
		rights: {
			title: `이용자의 권리`,
			body: `거주 지역에 따라(예: EU/영국 GDPR 또는 캘리포니아주 CCPA/CPRA에 따라) 이용자는 저희가 보유한 이용자에 관한 개인정보에 대하여 열람, 정정, 삭제 또는 처리 제한을 요구할 권리와 특정 처리에 반대할 권리를 가질 수 있습니다. 저희는 계정을 운영하지 않고 개인정보를 거의 수집하지 않으므로, 대부분의 경우 이용자와 연결된 개인정보는 거의 또는 전혀 없습니다. 요청이나 문의가 있으면 <email>labs@laan.com</email>으로 이메일을 보내 주시기 바라며, 저희는 합리적인 기간 내에 답변드리겠습니다.`
		},
		children: {
			title: `아동의 개인정보`,
			body: `OpenPlan3D는 13세 미만 아동을 대상으로 하지 않으며, 저희는 아동의 개인정보를 고의로 수집하지 않습니다. 아동이 저희에게 개인정보를 제공했다고 생각되는 경우 저희에게 연락해 주시면 해당 정보를 삭제하겠습니다.`
		},
		changes: {
			title: `본 방침의 변경`,
			body: `저희는 본 방침을 수시로 변경할 수 있습니다. 변경하는 경우 위의 ‘최종 수정일’ 날짜를 수정합니다. 중요한 변경 사항은 이 페이지에 반영되므로, 주기적으로 확인하시기를 권장합니다.`
		},
		contact: {
			title: `문의`,
			body: `본 개인정보 처리방침이나 이용자의 데이터에 관해 궁금한 점이 있으십니까? <email>labs@laan.com</email>으로 연락해 주시기 바랍니다.`
		},
		cta: {
			title: `오늘 바로 설계를 시작하세요`,
			body: `무료, 오픈소스, 가입 불필요. 디자인은 브라우저에 저장됩니다.`
		}
	}
};

export default ko;
