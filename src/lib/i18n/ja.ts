// Japanese (日本語) messages for openplan3d.com. Same keys as en.ts, which is the source text.
// Until it is translated this file holds the English text: translate every value in place.
// `npm run i18n:check ja` lists what is still English and verifies the rules below.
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

const ja: Messages = {
	site: {
		// Search keywords (meta keywords), comma-separated. Use the terms people search for in your language.
		keywords: `間取り図 作成 無料, 間取り図 ソフト, 間取り 作成 アプリ, 間取り 3D, 間取りシミュレーション, 家具配置 シミュレーション, 部屋 レイアウト, 間取り図 スキャン, LiDAR 間取り, RoomPlan, 間取り図 DXF SVG 書き出し, 間取り図 オープンソース, インテリア シミュレーション, 住宅設計 ソフト 無料`
	},

	// Language switcher. In `suggest` and `suggestAction`, {language} is the name of YOUR language
	// in itself ("Deutsch", "日本語"): the sentence is shown to visitors whose browser is set to it.
	language: {
		// SHORT. Accessible name of the switcher button.
		label: `言語`,
		suggest: `このページは{language}でもご覧いただけます。`,
		// SHORT
		suggestAction: `{language}で表示`,
		// SHORT. Accessible name of the close button.
		dismiss: `閉じる`
	},

	// Used on several pages. All SHORT: these are buttons and navigation items.
	common: {
		// Apple's official badge wording. Use Apple's own phrase for your language.
		appStore: `App Storeからダウンロード`,
		openEditor: `エディターを開く`,
		launchEditor: `エディターを起動`,
		startDesigning: `無料で始める`,
		tryFreeEditor: `無料のエディターを試す`,
		getIphoneApp: `iPhoneアプリを入手`,
		iphoneApp: `iPhoneアプリ`,
		features: `機能`,
		help: `ヘルプ`,
		faq: `よくある質問`,
		privacyPolicy: `プライバシーポリシー`,
		// Put between the names in a list of products: "Cedreo, Coohom, HomeByMe".
		listSeparator: `、`
	},

	// Header navigation. All SHORT: the items share one row.
	nav: {
		getApp: `アプリを入手`,
		moreApps: `ほかのアプリ`,
		allApps: `すべてのアプリ`,
		allAppsTag: `アイコン・対応環境・詳細`,
		moreOpenApps: `ほかのオープンソースアプリ`,
		toggleMenu: `メニューを開閉`
	},

	footer: {
		blurb: `2Dの作図、3D表示、iPhoneのLiDARによる部屋のスキャンに対応した、無料・オープンソースの間取り図エディター。登録は不要です。`,
		// SHORT (column headings and links)
		product: `製品`,
		alternatives: `代替ツール`,
		openSource: `オープンソース`,
		contributing: `開発に参加`,
		license: `ライセンス`
	},

	// ---------------------------------------------------------------------------------------
	// UI labels of the OpenPlan3D web editor (app.openplan3d.com), quoted on the Help page and
	// in the FAQ as {ui.key}. These MUST be exactly what the editor shows in your language: copy
	// them from the editor's own translation, do not translate them freshly. If the editor is not
	// available in your language, keep the English label.
	// ---------------------------------------------------------------------------------------
	ui: {
		// 3D view toolbar (top right of the 3D view)
		topDownView: `俯瞰ビュー`,
		wallsTransparent: `壁を透明にする`,
		// 3D view, layers menu
		allFloorsStacked: `すべての階を積み重ねて表示`,
		activeFloorOnly: `現在の階のみ`,
		otherFloors: `ほかの階`,
		solid: `不透明`,
		translucent: `半透明`,
		// Floor selector at the top of the editor
		groundFloor: `1階`,
		emptyFloor: `空の階`,
		addTopFloor: `最上階に追加`,
		addFloorBelow: `下に階を追加`,
		// Name of the left-hand panel, used as "the Build panel"
		build: `作図`,
		// Build panel and its import dialog
		importRoomPlan: `RoomPlanを読み込む`,
		importJson: `JSONを読み込む`,
		addToThisPlan: `この間取り図に追加`,
		floor: `階`,
		import: `読み込む`,
		addStairs: `階段を追加`,
		// Layers menu at the bottom of the 2D plan
		layers: `レイヤー`,
		floorBelow: `下の階`,
		// Selection toolbar
		moveTo: `別の階へ移動`,
		// Settings dialog
		settings: `設定`,
		project: `プロジェクト`,
		floorElevations: `各階の高さ`,
		// Properties panels
		stairProperties: `階段のプロパティ`,
		wallProperties: `壁のプロパティ`,
		straight: `直階段`,
		lShaped: `L字型`,
		uShaped: `U字型（折り返し）`,
		spiral: `らせん階段`,
		risers: `段数`,
		up: `上り`,
		down: `下り`,
		openToFloorBelow: `下の階まで吹き抜けにする`
	},

	// UI labels of the OpenPlan3D iPhone app, quoted as {ios.key}. Same rule: they must match what
	// the app shows in your language; if the app is not translated into it, keep the English label.
	ios: {
		startScanning: `スキャンを開始`,
		finish: `終了`,
		sendToOpenPlan3D: `OpenPlan3Dに送信`,
		export: `書き出す`,
		exportEditablePlan: `編集可能な間取り図を書き出す（JSON）`,
		openToFloorBelow: `下の階まで吹き抜けにする`
	},

	// ---------------------------------------------------------------------------------------
	// The Laan Labs app family: footer bar, "More Apps" menu, home page cards, /about and /apps.
	// App names are brands and are not listed here. `tagline` is SHORT (one line under the name
	// in a 236px-wide tile, about 28 characters); `platform` is SHORT.
	// ---------------------------------------------------------------------------------------
	family: {
		apps: {
			stockpilescan: {
				tagline: `資材の山の体積を計測`,
				blurb: `砂利や砂、ウッドチップ、土の山のまわりをiPhoneを持って歩くだけで、3Dモデルと体積の計測値、共有できるレポートが手に入ります。無料で、広告もサブスクリプションもアカウントもありません。`,
				platform: `iPhone`
			},
			'3dsplatapp': {
				tagline: `MacでGaussian Splatting`,
				blurb: `Gaussian SplattingのシーンをMac上でローカルに学習。写真やCOLMAP、Nerfstudioのプロジェクトを読み込み、PLY、SPZ、SOGなどの形式で書き出せます。Mac App Storeで無料で入手できます。`,
				platform: `macOS`
			},
			openplan3d: {
				tagline: `2Dと3Dの間取り図`,
				blurb: `無料・オープンソースの間取り図エディター。2Dで描き、3Dで歩きまわり、iPhoneのLiDARで部屋をスキャンできます。登録は不要。ほかのオープンなプランナーを支えるエンジンとファイル形式でもあります。`,
				platform: `Web · iPhone、iPad & Mac`
			},
			openshape3d: {
				tagline: `ダイレクトモデリングCAD`,
				blurb: `指先でスケッチし、押し出し、フィレットをかけて、本物の3Dソリッドをつくれます。OpenCASCADEカーネルを採用したダイレクトモデリングCADで、3Dプリントや機械加工向けにSTEP形式で書き出せます。`,
				platform: `iPad、iPhone & Mac · Web`
			},
			openkitchen3d: {
				tagline: `キッチン・キャビネット設計`,
				blurb: `キャビネットの並びを2D、立面図、リアルタイムの3Dで計画。通路幅などのクリアランスチェックと部材表も備えています。OpenPlan3Dの部屋を開き、完成したキッチンをOpenPlan3D JSONとして書き出せます。`,
				platform: `Web · iPhone、iPad & Mac`
			},
			opencatio3d: {
				tagline: `キャティオの設計と製作図`,
				blurb: `家に面した、安全で実際に組み立てられるキャティオ（猫用の屋外スペース）を3Dで設計。安全性と猫の快適さをチェックし、資材リスト、カットリスト、PDFを作成できます。OpenPlan3Dの家の壁を読み込めます。`,
				platform: `Web · iPhone、iPad & Mac`
			},
			opensurvey3d: {
				tagline: `iPhone・iPadで測量`,
				blurb: `現場をLiDAR点群やフォトグラメトリでスキャンし、測量座標に合わせて配置。ARでプロジェクトの設備を探し、プロジェクトをWebマップとして共有できます。無料・オープンソースのGNSS現場作業ツールです。`,
				platform: `iPhone & iPad`
			},
			openlandscape3d: {
				tagline: `3Dで育つ庭づくり`,
				blurb: `家のまわりの庭を計画。地域に合った植物を選び、季節ごとの姿と10年間の成長を3Dで確かめられます。OpenPlan3Dの間取り図を家の外形として読み込めます。`,
				platform: `Web · iPhone、iPad & Mac`
			},
			openwater: {
				tagline: `GPSスピード・フォイル記録`,
				blurb: `ウイングフォイル、ダウンウィンド、ウインドサーフィン、カイトサーフィン、セーリングのための、オープンソースのGPSスピード・テクニック記録アプリ。あらゆるスピード項目、フォイリング時間、セッションのリプレイに対応。アカウント不要で、データが端末の外に出ることはありません。`,
				platform: `iPhone & Apple Watch`
			},
			laanlabs: {
				tagline: `アプリを手がけるスタジオ`,
				blurb: `Laan Labsは、コンピュータービジョン、空間コンピューティング、AIを通じて、現実世界で役立つインテリジェンスをかたちにしています。動くプロトタイプは数週間で、製品化は数か月で。このページのアプリはすべてこのスタジオから生まれました。`,
				platform: `スタジオ`
			}
		},
		// Footer bar. Headings are SHORT.
		bar: {
			labs: `Laan Labsのほかのアプリ`,
			open: `オープンソースのアプリ`,
			madeBy: `開発元`,
			here: `このサイト`
		},
		// The /apps page
		page: {
			metaTitle: `Laan Labsのほかのアプリ | OpenPlan3D`,
			metaDescription: `Laan Labsのアプリをまとめてご紹介。住まい、キッチン、庭、キャティオのための無料・オープンソースの3Dプランナー、iPad向けダイレクトモデリングCAD、土地測量、MacでのGaussian Splatting、資材の山の体積計測、ウォータースポーツ向けGPSトラッカーがそろっています。`,
			eyebrow: `Laan Labsから`,
			title: `ひとつのスタジオから生まれた、アプリのファミリー`,
			// {app} is "OpenPlan3D"
			lede: `{app}は、Laan Labsが開発するアプリのひとつです。オープンなアプリはどれも無料・オープンソースで、ファイル形式を共有しているため、家の間取り図、キッチン、庭、キャティオのデータをアプリ間でやり取りできます。下のリンクはいずれも、各アプリのサイトを新しいウィンドウで開きます。`,
			openTitle: `オープンソースのアプリ`,
			openSub: `無料、オープンソース、アカウント不要。共通の3Dエンジンとオープンなファイル形式で動いています。`,
			labsTitle: `Laan Labsのほかのアプリ`,
			labsSub: `同じスタジオがつくる、コンピュータービジョンと3Dキャプチャのツール。`,
			studioTitle: `スタジオについて`,
			// {site} is a domain name such as "openkitchen3d.com"
			visit: `{site}を見る`,
			here: `このサイト`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Comparison table (home page and /alternatives). SHORT: row labels do not wrap, and the
	// cell qualifiers sit in narrow columns (about 12 characters).
	// ---------------------------------------------------------------------------------------
	compare: {
		rows: {
			free: `無料で使える`,
			noAccount: `アカウント不要`,
			noWatermark: `透かしなしで書き出し`,
			drawing2d: `2D間取り図の作図`,
			view3d: `3D表示`,
			lidar: `iPhone LiDARで部屋をスキャン`,
			dxf: `DXF / CAD書き出し`,
			openSource: `オープンソース`
		},
		cells: {
			trial: `体験版のみ`,
			limited: `制限あり`,
			paid: `有料`,
			webOnly: `Web版のみ`,
			proOnly: `Pro版のみ`
		},
		// Tooltips of the ✓ and — cells
		yes: `対応`,
		no: `非対応`
	},

	// ---------------------------------------------------------------------------------------
	// Home page  /
	// ---------------------------------------------------------------------------------------
	home: {
		meta: {
			title: `無料の間取り図エディター — 2D・3D対応、オープンソース | OpenPlan3D`,
			description: `無料・オープンソースの間取り図エディター。2Dで間取り図を描き、3Dで確認、140種類以上の家具を配置。iPhoneのLiDAR（Apple RoomPlan）で部屋をスキャンし、PNG・SVG・DXF・PDFで書き出せます。登録不要、有料機能なし。`,
			// Shown when the page is shared in social media and chat apps
			shareDescription: `無料・オープンソースの間取り図エディター。2Dで描いて3Dで確認、iPhoneのLiDARで部屋をスキャンし、PNG・SVG・DXF・PDFで書き出せます。登録不要、有料機能なし。`
		},
		// Descriptions for search engines (structured data); not visible on the page.
		schema: {
			app: `2Dの作図、3D表示、140種類以上の家具モデル、Apple RoomPlanによるLiDARスキャンの読み込み、PNG／SVG／DXF／PDFでの書き出しに対応した、無料・オープンソースの間取り図エディター。`,
			appFeatures: `2D間取り図の作図、3D表示、140種類以上の家具モデル、Apple RoomPlanの読み込み、GLB/glTFの読み込み、DXFの書き出し、PDFの書き出し`,
			capture: `iPhoneのLiDARとApple RoomPlanで部屋をスキャンし、編集できる間取り図を作成。無料、アカウント不要。`,
			splat: `Gaussian Splattingで、写真や動画をMac上でフォトリアルな3Dシーンに変換。LiDARは不要です。`,
			survey: `内蔵GPSまたはRTK受信機を使い、iPhoneやiPadを測量機器に変える、無料・オープンソースの土地測量アプリ。`,
			shape: `iPadとiPhone向けの無料・オープンソースのダイレクトモデリングCADアプリ。OpenCASCADEカーネルで、正確な3Dソリッドをスケッチ、押し出し、フィレット加工できます。`,
			water: `ウイングフォイル、ダウンウィンド、ウインドサーフィン、カイトサーフィン、セーリングのための、無料・オープンソースのGPSスピード・テクニック記録アプリ。アカウント不要で、データは端末内にとどまります。`
		},
		hero: {
			pill: `完全無料・オープンソース · 登録不要、有料機能なし`,
			// Main headline, very large type. <br> is the preferred line break.
			title: `無料・オープンソースの<br>間取り図エディター`,
			sub: `2Dで間取り図を描き、3Dで立体的に確認し、140種類以上の家具を配置。すべてブラウザで完結します。Apple RoomPlanで撮ったiPhoneのLiDARスキャンも読み込め、PNG・SVG・DXF・PDFで書き出せます。`,
			// SHORT: three items on one row, each after a ✓
			checks: [`ブラウザで動作`, `アカウント不要`, `データは手元に保存`],
			imageAlt: `OpenPlan3Dの2D間取り図エディター。青図風のグリッド上に、リアルタイムの寸法表示つきの壁、ドア、窓、家具が描かれている`
		},
		answer: `<b>OpenPlan3Dは、ブラウザで動く無料・オープンソースの間取り図ソフトです。</b>2Dの間取り図づくりや3Dの住まいの設計に、RoomSketcher、Floorplanner、SketchUpの代わりとして使えます。サブスクリプションも透かしも、アカウントも必要ありません。`,
		features: {
			eyebrow: `必要な機能がすべてそろう`,
			title: `2Dで描き、3Dで歩き、どこへでも書き出す。`,
			drawing: {
				title: `2Dで間取り図を作図`,
				body: `壁、部屋、ドア、窓を正確な寸法で配置。グリッドへのスナップや、ヤード・ポンド法とメートル法の切り替えにも対応しています。`
			},
			view3d: {
				title: `すぐに3Dで確認`,
				body: `いつでも3Dに切り替えて、プランの中をぐるりと見てまわれます。140種類以上の家具を置いたり、手持ちのGLB/glTFモデルを読み込んだりできます。`
			},
			export: {
				title: `CAD向けにも印刷にも`,
				body: `間取り図をPNG、SVG、DXF、PDF、JSONで書き出し。AutoCADでの作業にも、印刷にも、お客様との共有にもそのまま使えます。`
			}
		},
		capture: {
			eyebrow: `iPhone向けOpenPlan3D Capture`,
			title: `実際の部屋をスキャンして、編集できる間取り図に。`,
			lead: `部屋をひと回りするだけ。iPhoneのLiDARとApple RoomPlanが、壁、ドア、窓、家具を自動で検出します。スマートフォンで細かく整えたら、ここで間取り図を開いて設計を続けられます。`,
			checks: [
				`スキャンから数秒で間取り図に。手作業の採寸は不要`,
				`アカウント不要。スキャンは端末内に保存`,
				`私たちのほかのアプリと同じく、無料`
			],
			explore: `iPhoneアプリを詳しく見る`
		},
		splat: {
			imageAlt: `3D Splat App — Macで作成した、Gaussian Splattingによるフォトリアルな3Dシーン`,
			// SHORT: label on the video thumbnail
			watch: `動画で見る：3D Splat App`,
			iconAlt: `3D Splat Appのアイコン`,
			eyebrow: `OpenPlan3Dの開発チームから`,
			title: `3D Splat App — 写真からフォトリアルな3Dへ`,
			lead: `Gaussian Splattingで、写真や動画を実物そっくりの3Dシーンに。すべてMac上で完結します。LiDARは不要で、どんなカメラで撮った数枚の写真や短い動画でもかまいません。`,
			checks: [
				`まず実際の空間を記録し、細部を見ながら間取り図を設計`,
				`リフォームやホームステージングで、フォトリアルな「ビフォー」をお客様に提示`,
				`どんなカメラでもOK。3Dの再構成はお使いのMacで実行`
			],
			// SHORT: button
			cta: `Mac版3D Splat Appを入手`
		},
		moreApps: {
			eyebrow: `OpenPlan3Dの開発チームから`,
			title: `同じチームがつくる、ほかの無料アプリ`,
			lead: `考え方はOpenPlan3Dと同じです。本格的な機能を、サブスクリプションもアカウントもなしで。そして、できる限りオープンソースで。`,
			// {app} is an app name such as "OpenKitchen3D"
			visit: `{app}を見る`
		},
		useCases: {
			eyebrow: `こんな方に`,
			title: `ひとつの間取り図ツールで、さまざまな用途に`,
			items: {
				realEstate: {
					title: `不動産の物件情報`,
					body: `物件掲載用の正確な間取り図を作成。iPhoneでスキャンすれば、数分できれいなPNGやPDFを書き出せます。`
				},
				remodels: {
					title: `リフォーム・リノベーション`,
					body: `いまの空間を記録してから、壁の変更、家具の配置、部屋の構成を3Dで試せます。`
				},
				interior: {
					title: `インテリアデザイン`,
					body: `140種類以上の家具や手持ちのGLBモデルで間取り図をコーディネートし、歩きまわれる3Dビューでお客様にご提案。`
				},
				moving: {
					title: `引っ越し・家具の配置`,
					body: `そのソファが入るかどうか、引っ越し前に確認。実際の寸法で部屋のレイアウトを計画できます。`
				},
				landlords: {
					title: `賃貸オーナー・賃貸物件`,
					body: `各部屋の間取りや床面積を、メジャーではなくスキャンで記録できます。`
				},
				cad: {
					title: `CADでの作業`,
					body: `DXFで書き出して、AutoCADなどのCADソフトで作業を続行。OpenPlan3Dは、素早く最初の下図をつくるためのツールです。`
				}
			}
		},
		compare: {
			eyebrow: `ほかのツールとの比較`,
			title: `ほかでは有料の機能も、無料で`,
			lead: `多くの間取り図アプリでは、書き出し、透かしの除去、CAD形式がサブスクリプションの対象になっています。OpenPlan3Dなら、そのすべてが無料。magicplan、RoomSketcher、Floorplanner、Planner 5D、SketchUpの代わりとして、本格的に使えます。`,
			link: `詳しい比較と代替ツールを見る`,
			// {list} is a list of product names
			more: `{list}などの無料の代替ツールとしてもお使いいただけます。`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `{date}時点で各製品が公開している機能と価格に基づいています。他社のプランは変更されることがあるため、最新情報は各社のサイトでご確認ください。`
		},
		faq: {
			title: `よくある質問`,
			lead: `短く、要点をまとめた回答です。検索エンジンやAIアシスタント向けに、FAQPageの構造化データとしても提供しています。`,
			items: {
				free: {
					q: `OpenPlan3Dは本当に無料ですか？`,
					a: `はい。OpenPlan3Dは完全無料のオープンソースソフトウェアです。有料プランも透かしも登録もありません。ソースコードはすべてGitHubで公開しています。`
				},
				scan: {
					q: `iPhoneで部屋をスキャンして間取り図を作れますか？`,
					a: `はい。無料のOpenPlan3D Captureアプリは、iPhoneのLiDARとApple RoomPlanを使い、1分ほど部屋を歩きまわるだけで編集できる間取り図に変換します。`
				},
				formats: {
					q: `どの形式で書き出せますか？`,
					a: `共有用のPNGとPDF、ベクター画像のSVG、AutoCADなどのCADソフト向けのDXF、そして再編集用のJSONです。`
				},
				floors: {
					q: `OpenPlan3Dで、複数の階と階段がある家をモデリングできますか？`,
					// {helpUrl} is the address of the Help page in your language, e.g. "openplan3d.com/de/help"
					a: `はい。iPhoneで階ごとにスキャンし、Webエディターでそれらを1つの間取り図の各階としてまとめます。各階の高さを設定し（地下やスキップフロアにも対応）、階段と吹き抜けでつなげます。手順は{helpUrl}のヘルプページで詳しく説明しています。`
				},
				account: {
					q: `アカウントは必要ですか？`,
					a: `いいえ。エディターはブラウザで動作し、間取り図はお使いの端末に保存されます。アカウントもログインもクラウドも必要ありません。`
				},
				compare: {
					q: `OpenPlan3DとRoomSketcherやFloorplannerとの違いは何ですか？`,
					a: `OpenPlan3Dは、2Dの作図、3D表示、家具、書き出しをサブスクリプションなしで利用できます。また、完全なオープンソースで、Apple RoomPlanの読み込みにも標準で対応しています。`
				},
				alternative: {
					q: `magicplan、RoomSketcher、Floorplannerの無料の代替ツールはありますか？`,
					a: `はい。OpenPlan3Dは、magicplan、RoomSketcher、Floorplanner、Planner 5D、SketchUpといった有料の間取り図アプリに代わる、無料・オープンソースのツールです。サブスクリプションも透かしもアカウントもありません。2Dの作図、3D表示、iPhoneのLiDARスキャン、DXFの書き出しを無料で利用できます。`
				},
				family: {
					q: `OpenPlan3Dは、OpenKitchen3D、OpenLandscape3D、OpenCatio3Dと連携できますか？`,
					// "Open in OpenPlan3D" is a button in OpenLandscape3D and OpenCatio3D: keep it in
					// English unless those apps show it in your language.
					a: `はい。これらは同じチームがつくる無料のWebプランナーで、OpenPlan3D JSON形式を共通で使っています。いずれもOpenPlan3D JSONを書き出せ、そのファイルはOpenPlan3Dエディターの「{ui.importJson}」で開けます。OpenLandscape3DとOpenCatio3Dでは、「Open in OpenPlan3D」でデザインを直接エディターに送ることもできます。逆に、OpenPlan3Dの間取り図はそれぞれのアプリで開けます。その壁が、キッチンでは部屋に、庭では家の外形に、キャティオでは取り付け先の壁になります。`
				}
			}
		},
		cta: {
			title: `さっそく、住まいをデザインしてみませんか？`,
			body: `無料、オープンソース、登録不要。いますぐブラウザで始められます。`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Features page  /features
	// ---------------------------------------------------------------------------------------
	features: {
		meta: {
			title: `機能 | 無料の2D/3D間取り図ソフト - OpenPlan3D`,
			description: `OpenPlan3Dの機能をご紹介。壁を描き、ドアや窓を配置し、140種類以上の3D家具で部屋をコーディネート。Apple RoomPlanのスキャン読み込み、2D・3D表示の切り替え、多彩な形式での書き出しに対応。完全無料です。`
		},
		hero: {
			pill: `完全無料 — 有料プランも課金の壁もありません`,
			// <hl> is shown in the accent colour
			title: `充実の機能、<br><hl>費用はゼロ</hl>`,
			// <github> links to the source code
			sub: `本格的な間取り図の設計、可視化、共有に必要なものがすべてそろっています。すべてブラウザで動き、完全無料で、<github>オープンソース</github>です。`
		},
		shots: {
			floorplanAlt: `OpenPlan3Dの2D間取り図エディター。壁、ドア、窓、家具と、ヤード・ポンド法の寸法ラベルが入った詳細な部屋のレイアウト`,
			floorplanCaption: `家具と寸法の入った2D間取り図`,
			view3dAlt: `OpenPlan3Dの3D表示。同じ間取り図を、リアルなテクスチャ、家具、照明でレンダリングしたもの`,
			view3dCaption: `テクスチャと家具を反映した3Dビュー`
		},
		groups: {
			drawing: {
				title: `2D間取り図の作図`,
				desc: `クリックとドラッグの直感的な操作で、正確な間取り図を作図。複数の部屋がある複雑なレイアウトも数分で完成します。`,
				alt: `2D間取り図の作図画面。壁、部屋、ドア、窓と、ヤード・ポンド法の寸法ラベル`,
				bullets: [
					`クリックで壁を配置し、角は自動でスナップ`,
					`サイズを自由に設定できるドアと窓`,
					`直交モードとフリーハンドモード`,
					`履歴をさかのぼれる取り消し・やり直し`,
					`グリッドへのスナップで、ぴったりそろうレイアウト`
				]
			},
			view3d: {
				title: `3D表示`,
				desc: `間取り図がリアルタイムの3Dビューで立体的に。直感的な回転操作で、プランの中を自在に見てまわれます。`,
				alt: `家具、テクスチャ、リアルな照明を反映した間取り図の3Dレンダリング`,
				bullets: [
					`2Dから3Dへ瞬時に変換`,
					`カメラの回転、パン、ズーム操作`,
					`本物の写真をもとにした、フォトリアルな壁と床のテクスチャ`,
					`ダイナミックな照明と影`,
					`ワンクリックで2Dと3Dを切り替え`
				]
			},
			furniture: {
				title: `140種類以上の家具モデル`,
				desc: `部屋の種類ごとに整理された、増え続ける3D家具ライブラリで空間をコーディネート。`,
				bullets: [
					`リビング、寝室、キッチン、バスルーム、書斎の家具`,
					`ドラッグ＆ドロップで配置`,
					`サイズ変更も回転も自由自在`,
					`実物どおりの正確な寸法`,
					`2Dビューと3Dビューの両方に表示`
				]
			},
			roomplan: {
				title: `Apple RoomPlan・LiDARの読み込み`,
				desc: `iPhoneやiPadのApple RoomPlanで実際の部屋をスキャンし、その結果をエディターに直接読み込めます。端末のLiDARセンサーで、部屋を正確に記録できます。`,
				bullets: [
					`RoomPlanのJSONファイルを直接読み込み`,
					`壁、ドア、窓を自動で検出`,
					`スキャンした部屋もほかの間取り図と同じように編集`,
					`iPhoneやiPadのLiDARによる高い精度`,
					`手作業での採寸は不要`
				]
			},
			mesh: {
				title: `GLB/glTF 3Dモデルの読み込み`,
				desc: `GLBまたはglTF形式の3Dモデルを読み込めます。オリジナルの家具や建築要素など、どんな3Dオブジェクトでも間取り図に追加できます。`,
				bullets: [
					`標準的なGLB・glTF形式に対応`,
					`オリジナルの家具や設備を読み込み`,
					`読み込んだモデルの配置、回転、拡大縮小`,
					`2Dビューと3Dビューの両方に表示`
				]
			},
			units: {
				title: `ヤード・ポンド法とメートル法`,
				desc: `使い慣れた単位で作業できます。切り替えると、すべての寸法がリアルタイムで更新されます。`,
				bullets: [
					`フィート/インチとメートル/センチメートル`,
					`壁にリアルタイムの寸法ラベルを表示`,
					`単位はいつでも切り替え可能`,
					`どの形式でも変わらない精度`
				]
			},
			export: {
				title: `多彩な形式で書き出し`,
				desc: `印刷、共有、CADツールでの編集など、用途に合わせた形式で間取り図を書き出せます。`,
				bullets: [
					`PNG — 高解像度のラスター画像`,
					`SVG — 拡大しても劣化しないベクター画像`,
					`DXF — AutoCAD互換の形式`,
					`PDF — そのまま印刷できる書類`,
					`JSON — バックアップや共有に使える間取り図の全データ`
				]
			},
			floors: {
				title: `複数階に対応`,
				desc: `共通の外形をもとに、階ごとに独立した間取り図で複数階建ての建物を設計できます。`,
				bullets: [`複数の階を追加・管理`, `階どうしで間取りをコピー`, `階をすばやく切り替え`]
			},
			textures: {
				title: `本物の写真テクスチャ`,
				desc: `壁や床などの面に、リアルな素材を適用。木材、タイル、カーペット、コンクリートなどから選べます。`,
				bullets: [`厳選したテクスチャライブラリ`, `部屋ごと、面ごとに適用`, `3Dビューでリアルにレンダリング`]
			},
			free: {
				title: `ずっと無料、ずっとオープンソース`,
				desc: `OpenPlan3Dは完全無料で、有料プランも課金の壁もなく、登録も必要ありません。ソースコードはGitHubで公開しています。`,
				bullets: [
					`隠れた費用や有料機能はなし`,
					`アカウントも登録も不要`,
					`GitHubでオープンソース公開。コードの確認も開発への参加も自由`,
					`コミュニティとともに進める開発`
				]
			}
		},
		cta: {
			title: `実際に使ってみる`,
			body: `すべての機能を無料でお試しください。アカウントは不要、オープンソースです。`,
			// SHORT: buttons
			editor: `無料のエディターを開く`,
			source: `GitHubでソースを見る`
		}
	},

	// ---------------------------------------------------------------------------------------
	// iPhone app page  /capture
	// The screenshots stay in English. Their alt texts describe them for people who cannot see
	// them; names of on-screen buttons may stay in English there.
	// ---------------------------------------------------------------------------------------
	capture: {
		meta: {
			title: `iPhone LiDAR間取りスキャンアプリ（無料） | OpenPlan3D Capture`,
			description: `OpenPlan3D Captureは、LiDAR（Apple RoomPlan）で部屋をスキャンし、編集できる間取り図に変える無料・オープンソースのiPhoneアプリです。壁の微調整、3D表示、PNG・SVG・DXF・PDF・USDZでの書き出しに対応。アカウント不要で、スキャンは端末内に保存されます。`,
			shareTitle: `OpenPlan3D Capture — iPhoneのLiDARで間取り図をスキャン`,
			shareDescription: `LiDARで部屋をスキャンし、編集できる間取り図に変える無料・オープンソースのiPhoneアプリ。アカウント不要で、スキャンは端末内に保存されます。`
		},
		hero: {
			title: `部屋をスキャン。<br>すぐに<hl>間取り図。</hl>`,
			sub: `iPhoneを部屋に向けるだけで、OpenPlan3D Captureが数秒で編集できる間取り図をつくります。壁、ドア、窓、家具はLiDARで自動検出。無料、オープンソース、アカウント不要。スキャンは端末内に保存されます。`,
			// SHORT: button
			github: `GitHubで見る`,
			requires: `LiDARセンサーを搭載したiPhoneまたはiPad Proが必要です。Apple RoomPlanを使用しています。`,
			imageAlt: `OpenPlan3D Captureアプリのホーム画面。Start Scanningボタンと、最近スキャンした部屋の間取り図サムネイル`
		},
		gallery: {
			title: `数回タップするだけで、スキャンから間取り図まで`,
			lead: `スキャン、調整、書き出しまで、すべてスマートフォンで。もっと広い画面で作業したくなったら、OpenPlan3Dで間取り図全体を開けます。`,
			alts: {
				welcome: `OpenPlan3D Captureのウェルカム画面。無料、オープンソース、アカウント不要の案内と、Start Scanningボタン`,
				home: `OpenPlan3D Captureのホーム画面。最近スキャンした部屋が間取り図のサムネイルで並んでいる`,
				editor: `OpenPlan3D Captureで間取り図を編集中。壁のハンドルをドラッグすると、2.10 mの寸法ラベルがリアルタイムで表示される`,
				view3d: `OpenPlan3D Captureの3Dビュー。スキャンしたアパートの部屋、壁、家具`,
				export: `OpenPlan3D Captureの書き出し画面。PNG、SVG、DXF、PDF、USDZと、Open in OpenPlan3Dの選択肢`
			}
		},
		groups: {
			scan: {
				title: `RoomPlanを活用したLiDARでの部屋のスキャン`,
				desc: `iPhoneを持って部屋を歩くと、OpenPlan3D Captureがその場で間取り図をつくっていきます。壁、ドア、窓、家具はApple RoomPlanが自動で検出するので、手作業の採寸は必要ありません。`,
				alt: `OpenPlan3D Captureのホーム画面。Start Scanningと、最近のスキャン（Living Room、Kitchen、Office）`,
				bullets: [
					`壁、ドア、窓を自動で検出`,
					`家具も自動で認識して配置`,
					`LiDARによる実物どおりの正確な寸法`,
					`スキャンしたすべての部屋をライブラリに保存`
				]
			},
			edit: {
				title: `壁を1本ずつ微調整`,
				desc: `スキャンはゴールではなく、出発点です。寸法を見ながら壁のハンドルをドラッグしたり、壁を分割したり、ドアや窓を思いどおりの位置に置いたりできます。`,
				alt: `OpenPlan3D Captureでの壁の編集。ハイライトされた間仕切り壁と、2.10 mの寸法ラベル`,
				bullets: [
					`画面上の寸法をリアルタイムで見ながらハンドルをドラッグ`,
					`壁、ドア、窓の追加と編集`,
					`タップで壁を分割・削除`,
					`調整中はいつでも取り消し・やり直し`
				]
			},
			view3d: {
				title: `すぐに3Dで確認`,
				desc: `間取り図から、空間のリアルタイム3Dモデルにすぐ切り替え。壁、ドア、窓、家具が自動で表示され、回転させてあらゆる角度から眺められます。`,
				alt: `OpenPlan3D Captureの3Dビュー。リビングと寝室にラベルが付いたサンプルのアパート`,
				bullets: [
					`タップひとつで2D間取り図と3Dを切り替え`,
					`家具や設備も3Dで表示`,
					`ドラッグで回転させて空間を見てまわる`,
					`部屋ごとの面積を自動で計算`
				]
			},
			export: {
				title: `OpenPlan3Dで開くことも、自由に書き出すことも`,
				desc: `スキャンをOpenPlan3DのWebエディターに直接送って設計を続けることも、どこでも使えるファイルとして書き出すこともできます。アカウントは不要です。`,
				alt: `OpenPlan3D Captureの書き出しオプション：PNG、SVG、DXF、PDF、USDZ、Open in OpenPlan3D`,
				bullets: [
					`タップひとつでOpenPlan3DのWebエディターへ`,
					`PNG、SVG、DXF、PDF、USDZで書き出し`,
					`ARやApple Quick Lookに使えるUSDZ`,
					`ファイルは端末に直接保存`
				]
			},
			privacy: {
				title: `無料、オープンソース、プライバシーも安心`,
				desc: `すべての処理はスマートフォンの中で完結します。アカウントの作成もクラウドへのアップロードもなく、書き出したり共有したりしない限り、スキャンは端末から出ません。`,
				alt: `OpenPlan3D Captureの紹介画面。無料、オープンソース、アカウント不要であることを紹介している`,
				bullets: [
					`登録も課金もなし。完全無料`,
					`スキャンは初期設定で端末内に保存`,
					`OpenPlan3Dのほかの部分と同じくオープンソース`,
					`広告なし、デザインの追跡もなし`
				]
			}
		},
		steps: {
			title: `3ステップ、メジャーは不要`,
			scan: {
				title: `スキャン`,
				desc: `iPhoneを持って部屋を歩きます。壁、開口部、家具はLiDARが自動で記録します。`
			},
			refine: {
				title: `調整`,
				desc: `寸法を見ながら壁を調整し、ドアや窓を微調整して、2Dや3Dでレイアウトを確認します。`
			},
			export: {
				title: `書き出す・開く`,
				desc: `OpenPlan3Dエディターに送って設計を続けるか、PNG、SVG、DXF、PDF、USDZで書き出します。`
			}
		},
		cta: {
			title: `次の間取り図は、iPhoneから`,
			body: `App StoreでOpenPlan3Dを入手して部屋をスキャン・調整するか、無料のWebエディターで設計を始めましょう。`,
			// SHORT: buttons
			editor: `Webエディターを開く`,
			github: `GitHubで見る`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Alternatives page  /alternatives
	// Factual and non-disparaging: keep the claims exactly as strong as in English.
	// ---------------------------------------------------------------------------------------
	alternatives: {
		meta: {
			title: `無料の間取り図ソフト — magicplan・RoomSketcherなどの代替 | OpenPlan3D`,
			description: `OpenPlan3Dは、magicplan、RoomSketcher、Floorplanner、Planner 5D、SketchUpといった有料の間取り図アプリに代わる、無料・オープンソースのツールです。機能、価格、透かし、iPhoneのLiDARスキャン、DXFの書き出しを比較できます。`,
			shareTitle: `magicplan、RoomSketcher、Floorplanner、SketchUpの無料の代替ツール | OpenPlan3D`,
			shareDescription: `サブスクリプションも透かしもアカウントも不要な、無料・オープンソースの間取り図エディター。人気の有料アプリとOpenPlan3Dを比較してみましょう。`,
			twitterTitle: `magicplan、RoomSketcher、Floorplanner、SketchUpの無料の代替ツール`,
			twitterDescription: `サブスクリプションも透かしもアカウントも不要な、無料・オープンソースの間取り図エディター。`
		},
		hero: {
			pill: `無料・オープンソース · サブスクリプションなし、透かしなし`,
			title: `有料の間取り図アプリに代わる、無料の選択肢`,
			sub: `magicplan、RoomSketcher、Floorplanner、Planner 5D、SketchUpは、いずれも書き出し、透かしの除去、CAD形式のいずれかをサブスクリプションの対象にしています。OpenPlan3Dなら、2Dの作図、3D表示、iPhoneのLiDARスキャン、DXFの書き出しを無料・オープンソースで利用できます。`
		},
		table: {
			eyebrow: `機能を並べて比較`,
			title: `OpenPlan3Dとの比較`,
			// {date} is a month and year, already in your language ("July 2026")
			note: `{date}時点で各製品が公開している機能と価格に基づいています。他社のプランや機能は変更されることがあるため、最新の詳細は各社のサイトでご確認ください。`
		},
		more: {
			title: `こんなツールの代わりにも`,
			body: `ほかのツールと比べていますか？ OpenPlan3Dは無料・オープンソースの代替ツールとして、ほかの間取り図ツールや住宅設計ツールとも比較検討されています。たとえば次のようなツールです。`
		},
		vs: {
			eyebrow: `代替ツールを1つずつ比較`,
			title: `OpenPlan3Dなら無料で使えるもの`,
			// {name} is a competitor's product name
			heading: `OpenPlan3Dと{name}の比較`,
			items: {
				magicplan: {
					what: `プロジェクトごとに課金される有料の現場向けアプリで、iPhoneでのLiDAR/ARによる部屋のスキャンで人気があります。`,
					angle: `OpenPlan3D Captureも、iPhoneのLiDARとApple RoomPlanで部屋をスキャンできます。無料で、プロジェクトごとの料金もアカウントもありません。スキャンをエディターで開き、DXF、PDF、SVGで無料で書き出せます。`
				},
				roomsketcher: {
					what: `フリーミアム型の2D/3D間取り図ツールで、無料版では3D出力に透かしが入り、間取り図のレンダリングごとに料金がかかります。`,
					angle: `OpenPlan3Dでは、2Dも3Dも透かしなし、レンダリングごとの料金なしで無料で書き出せます。エディター全体がオープンソースです。`
				},
				floorplanner: {
					what: `フリーミアム型のプランナーで、無料プランではプロジェクト数に上限があり、書き出せるのは透かし入りの低解像度画像のみで、DXFやDWGには対応していません。`,
					angle: `OpenPlan3Dなら、間取り図は無制限、フル解像度で書き出せ、CAD向けのDXFも無料。クレジットもサブスクリプションも不要です。`
				},
				planner5d: {
					what: `フリーミアム型の住宅設計アプリで、無料のレンダリングには透かしが入り、家具カタログも制限されています。`,
					angle: `OpenPlan3Dは透かしなし。140種類以上の家具モデルを無料で使え、GLB/glTFの読み込みにも対応し、コードはオープンソースです。`
				},
				sketchup: {
					what: `汎用の3Dモデリングソフトです。無料のWeb版ではCAD（DWG/DXF）の読み込み・書き出しと商用利用ができず、SketchUp Proは有料のサブスクリプションです。`,
					angle: `OpenPlan3Dは間取り図のために設計されたツールで、ブラウザで無料で動作し、ProプランなしでCAD向けのDXFを書き出せます。`
				}
			}
		},
		faq: {
			title: `無料の代替ツールに関する質問`,
			items: {
				magicplan: {
					q: `magicplanの無料の代替ツールで、いちばんおすすめは？`,
					a: `OpenPlan3Dは、magicplanに代わる無料・オープンソースのツールです。連携アプリのOpenPlan3D Captureは、magicplanと同じようにiPhoneのLiDARとApple RoomPlanで部屋をスキャンしますが、プロジェクトごとの料金もサブスクリプションもアカウントもありません。`
				},
				watermarks: {
					q: `透かしが入らない無料の間取り図ツールはありますか？`,
					a: `はい。OpenPlan3Dは、間取り図をPNG、SVG、DXF、PDFで透かしなしで書き出せ、有料プランもありません。RoomSketcher、Floorplanner、Planner 5Dの無料プランとは異なります。`
				},
				dxf: {
					q: `AutoCAD用のDXFを書き出せる無料の間取り図ソフトは？`,
					a: `OpenPlan3DはDXFを無料で書き出せます。FloorplannerやSketchUpをはじめ、ほとんどの代替ツールでは、DXFやDWGの書き出しは有料プランでのみ提供されています。`
				}
			}
		},
		cta: {
			title: `無料のツールに乗り換えよう。アカウントは不要`,
			body: `ブラウザでエディターを開いて、いますぐ設計を始めましょう。`,
			// SHORT: button
			features: `すべての機能を見る`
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
			title: `ヘルプ：階・階段・3Dビュー | OpenPlan3D`,
			description: `OpenPlan3Dで、3Dで部屋の中をのぞく方法、複数の階をスキャンしてまとめる方法、地下やスキップフロアの床高の設定、階段・踊り場・吹き抜けの追加方法を説明します。`,
			shareTitle: `OpenPlan3Dヘルプ：階・階段・3Dビュー`,
			shareDescription: `複数階の家、地下、スキップフロア、階段、3Dビューについての手順つきの回答。`
		},
		hero: {
			pill: `ヘルプとよくある質問`,
			title: `階、階段、3Dビュー`,
			sub: `3Dで部屋の中をのぞく方法、複数の階を1つの間取り図にまとめる方法、階段で階をつなぐ方法を、手順を追って説明します。`
		},
		// Accessible name of the table of contents
		toc: `このページの内容`,
		sections: {
			'3d-view': `3Dで部屋の中をのぞく`,
			floors: `2階建て以上の家`,
			stairs: `階段`
		},
		answers: {
			ceiling: {
				q: `3Dで天井が邪魔をして部屋が見えないのはなぜですか？`,
				a: `OpenPlan3Dのスキャンと3Dビューには天井がありません。部屋はドールハウスのように上が開いていて、真上からのぞき込めます。部屋が天井でふさがれている場合は、ほかのスキャンアプリで作成した3Dメッシュを見ているか、目的の階の上に別の階が描画されている可能性が高いです。`,
				body: [
					{
						p: `OpenPlan3DのiPhoneアプリでスキャンすると、壁、ドア、窓、家具が記録されますが、天井は記録されません。どちらの3Dビューでも、部屋はドールハウスのように上が開いた状態で表示されます。`
					},
					{
						ul: [
							`<b>iPhoneの場合：</b>スキャンの確認画面で3Dに切り替え、上方向にドラッグして視点を傾けると、部屋の中を見下ろせます。`,
							`<b>Webエディターの場合：</b>上部の<b>3D</b>をクリックし、ドラッグで回転、スクロールでズームします。3Dビュー右上の<b>「{ui.topDownView}」</b>を使うと真上から見下ろせ、<b>「{ui.wallsTransparent}」</b>を使うと壁の向こうが透けて見えます。`
						]
					},
					{ p: `それでも何かが部屋を覆っている場合、原因はたいてい次のいずれかです。` },
					{
						ul: [
							`<b>別の階が上に重なっている。</b><b>「{ui.allFloorsStacked}」</b>がオンのときは、編集中の階より上の階も描画されます。さらに<b>「{ui.otherFloors}」</b>が<b>「{ui.solid}」</b>になっていると、上の階で隠れてしまいます。「{ui.otherFloors}」を<b>「{ui.translucent}」</b>にするか、<b>「{ui.activeFloorOnly}」</b>に戻してください。`,
							`<b>ほかのアプリで作成したメッシュスキャンである。</b>テクスチャ付きの3Dメッシュを記録するアプリは、天井も含めてカメラに写ったものをすべて記録します。OpenPlan3Dでは、読み込んだ3Dモデルから天井を切り取ることはできません。OpenPlan3Dアプリの<b>「{ios.startScanning}」</b>で部屋をスキャンし直すか、メッシュを作成したアプリで天井を取り除いてください。`,
							`<b>カメラが部屋の中に入っている。</b>カメラが天井より低い位置に来るまでズームインすると、部屋の天井を下から見ることになります。ズームアウトするか、「{ui.topDownView}」を使ってください。`
						]
					}
				]
			},
			'scan-floors': {
				q: `複数の階がある家をスキャンできますか？ それとも階ごとに別のプロジェクトが必要ですか？`,
				a: `iPhoneでは、階ごとに別々のスキャンを行います。スキャン1つで、その階の2D間取り図ができます。家全体を3Dで見るには、Webエディターでそれらのスキャンを1つの間取り図の各階としてまとめます。`,
				body: [
					{
						p: `iPhoneアプリでは、一度に1つの階をスキャンします。1つの階を歩いてまわったら「{ios.finish}」をタップし、次の階は新しいスキャンを始めます。階段をスキャンする必要はありません。`
					},
					{
						ul: [
							`<b>別々のスキャン</b>だけで、各階の2D間取り図は作成できます。`,
							`<b>複数の階を1つの間取り図にまとめる</b>と、各階が実際の高さに置かれ、階段でつながった家全体の3Dモデルになります。作成はWebエディターで行います。手順は次の回答で説明します。`
						]
					}
				]
			},
			'combine-scans': {
				q: `異なる階のスキャンを1つの間取り図にまとめるには？`,
				a: `いずれか1つの階のスキャンをWebエディターで開き、ほかの階の数だけ上または下に階を追加します。続いて、ほかのスキャンをそれぞれ「{ui.importRoomPlan}」→「{ui.addToThisPlan}」で該当する階に読み込みます。`,
				body: [
					{
						ol: [
							`<b>1つの階のスキャンを開きます。</b>メインの階などのスキャンを、iPhoneの<b>「{ios.sendToOpenPlan3D}」</b>を使ってWebエディターで開きます。これが間取り図の最初の階「{ui.groundFloor}」になります。`,
							`<b>ほかの階を追加します。</b>エディター上部の階の名前の横にある<b>+</b>をクリックします。上の階は<b>「{ui.addTopFloor}」</b>から、地下など下の階は<b>「{ui.addFloorBelow}」</b>から、それぞれ1階分ずつ<b>「{ui.emptyFloor}」</b>を選びます。階に好きな名前を付けるには、階の名前の横にある鉛筆アイコンをクリックします。`,
							`<b>ほかのスキャンをiPhoneから書き出します。</b>ほかの階のスキャンごとに、確認画面で<b>「{ios.export}」</b>をタップし、<b>「{ios.exportEditablePlan}」</b>を選んで、ファイルを保存するかAirDropでパソコンに送ります。`,
							`<b>各スキャンを該当する階に読み込みます。</b>エディターの「{ui.build}」パネルで<b>「{ui.importRoomPlan}」</b>をクリックし、ファイルを選びます。<b>「{ui.addToThisPlan}」</b>を選択し、<b>「{ui.floor}」</b>で読み込み先の階を選んで、<b>「{ui.import}」</b>をクリックします。`,
							`<b>位置を合わせます。</b>読み込んだスキャンは選択された状態になっているので、ドラッグや回転で正しい位置に合わせます。下の階を目安として表示するには、2D間取り図の下部にある<b>「{ui.layers}」</b>を開き、<b>「{ui.floorBelow}」</b>をオンにします。`,
							`<b>各階の高さを設定します。</b>手順は下の回答で説明します。`
						]
					},
					{
						p: `スキャンが違う階に入ってしまった場合は、読み込み直さずに<link-move-to-floor>別の階へ移動</link-move-to-floor>できます。`
					}
				]
			},
			'move-to-floor': {
				q: `壁や家具を別の階に移すには？`,
				a: `移したいものを選択し、選択範囲の上のツールバーにあるレイヤーボタン（{ui.moveTo}）をクリックして、移動先の階を選びます。位置はそのまま保たれ、壁はドアや窓ごと移動します。`,
				body: [
					{
						ol: [
							`<b>選択します：</b>アイテムをクリックするか、ドラッグで複数を囲むか、Ctrl+A（Macでは⌘A）でその階のすべてを選択します。読み込んだばかりのスキャンは、すでに選択された状態です。`,
							`<b>移動します：</b>選択範囲の上のツールバーにあるレイヤーボタン<b>「{ui.moveTo}」</b>をクリックし、メニューから「（階の名前）へ移動」で移動先の階を選びます。エディターがその階に切り替わり、移動したアイテムは選択されたままになります。`
						]
					},
					{
						p: `すべてが元の位置をそのまま保つので、壁は上下の階とずれません。`
					},
					{
						ul: [
							`<b>壁</b>は、ドアや窓ごと移動します。`,
							`<b>名前の付いた部屋</b>は、その壁がすべて移動すると一緒に移動します。`,
							`<b>取り消し</b>を使えば、1回の操作ですべて元に戻ります。`
						]
					},
					{ p: `このボタンは、間取り図に2つ以上の階があるときだけ表示されます。` }
				]
			},
			'floor-heights': {
				q: `各階の高さを設定したり、地下を追加したりするには？`,
				a: `「{ui.settings}」を開いて「{ui.project}」タブを選び、「{ui.floorElevations}」で各階の高さをセンチメートル単位で入力します。マイナスの値を入れると、その階は地面より下になります。`,
				body: [
					{
						p: `エディター上部の歯車アイコンをクリックして<b>「{ui.settings}」</b>を開き、<b>「{ui.project}」</b>タブを選びます。<b>「{ui.floorElevations}」</b>で、各階の地面からの高さをセンチメートル単位で入力します（1 ft ≈ 30.5 cm）。初期設定では、各階は300 cm間隔で配置されます。`
					},
					{
						ul: [
							`<b>地下：</b><b>「{ui.addFloorBelow}」</b>で追加した階は、いちばん下の階の300 cm下に置かれます。つまり、1階が0なら−300です。実際の深さ、たとえば−280などに変更してください。`,
							`<b>階の順序は保たれます：</b>「{ui.addFloorBelow}」はいちばん下の階のさらに下に、「{ui.addTopFloor}」はいちばん上の階のさらに上に追加されます。各階の高さは、すぐ下の階より高くしてください。`,
							`<b>測り方のコツ：</b>2つの階の間の段数を数え、1段の高さを掛けます。1段はふつう約18 cm（7 in）なので、15段なら約270 cmです。`
						]
					}
				]
			},
			'split-level': {
				q: `スキップフロアの家や、2つの階の間にある玄関はどうモデリングしますか？`,
				a: `中間の階を独立した階にし、その高さを上下の階の間に設定します。そこから上りの階段と下りの階段を1つずつ追加します。`,
				body: [
					{
						p: `立つことのできる高さごとに、それぞれを独立した階として扱い、階の名前の横にある鉛筆アイコンで名前を付けます。たとえば、半地下の階、半階上がった正面玄関、上階の居住スペースは、次の3つの階になります。`
					},
					{
						ul: [
							`<b>地下：</b>高さ0。`,
							`<b>玄関：</b>約140 cm、または階段の段数から求めた高さ。`,
							`<b>上階：</b>約280 cm。`
						]
					},
					{
						p: `玄関のような小さな階は、その階の壁だけで構いません。玄関の階に、居住スペースへの<b>「{ui.up}」</b>の階段と、地下への<b>「{ui.down}」</b>の階段を1つずつ追加します。それぞれの階段は、行き先の階まで自動で届きます（次のセクションを参照）。`
					}
				]
			},
			'add-stairs': {
				q: `階と階の間に階段を追加するには？`,
				a: `「{ui.build}」パネルで「{ui.addStairs}」を選び、間取り図をクリックします。「{ui.stairProperties}」で形状、段数、方向を選びます。「{ui.up}」の階段は上の階へ、「{ui.down}」の階段は下の階へ、それらの階がどの高さにあってもつながります。`,
				body: [
					{
						ol: [
							`<b>配置します：</b>「{ui.build}」パネルで<b>「{ui.addStairs}」</b>を選び、間取り図上で階段を始めたい位置をクリックします。`,
							`<b>設定します：</b>階段を選択すると<b>「{ui.stairProperties}」</b>が開きます。形状（<b>「{ui.straight}」</b>、<b>「{ui.lShaped}」</b>、<b>「{ui.uShaped}」</b>、<b>「{ui.spiral}」</b>）と<b>「{ui.risers}」</b>を選んだら、ドラッグや回転で階段を正しい位置に合わせます。`,
							`<b>方向を選びます：</b><b>「{ui.up}」</b>の階段は、その階からすぐ上の階へ上がります。<b>「{ui.down}」</b>の階段は、その階からすぐ下の階へ下ります。高さを設定する必要はありません。階段は2つの階の高さの差を自動でつなぎます。`
						]
					},
					{
						p: `階段は、両端のどちらかの階に1回だけ配置すれば十分です。両方の階に配置した場合（下の階に「{ui.up}」、上の階に「{ui.down}」を同じ位置に）、3Dでは2つが重なって1本の階段になります。`
					}
				]
			},
			landings: {
				q: `階段に踊り場を付けられますか？`,
				a: `L字型とU字型の階段には、曲がる位置に踊り場が含まれます。スキップフロアの玄関のように、そこから歩いて出られる踊り場をつくるには、その高さを独立した階にします。`,
				body: [
					{
						ul: [
							`<b>階段が曲がる位置の踊り場：</b>「{ui.stairProperties}」で<b>「{ui.lShaped}」</b>または<b>「{ui.uShaped}」</b>を選びます。踊り場は階段の一部になります。`,
							`<b>そこから歩いて出られる踊り場</b>（玄関や、2つの階の間の中間階など）：独自の高さをもつ独立した階にします。そのうえで、<link-split-level>スキップフロアの家</link-split-level>と同じように、そこから上の階への階段と、下の階への階段を1つずつ追加します。`
						]
					}
				]
			},
			stairwell: {
				q: `吹き抜けをつくり、階と階の間の階段を3Dで見るには？`,
				a: `上の階で開口部を壁で囲み、その部屋を選択して「{ui.openToFloorBelow}」をオンにします。3Dでは、「{ui.allFloorsStacked}」で階の間を通る階段が表示され、「{ui.activeFloorOnly}」では開口部から下の階の階段が見えます。`,
				body: [
					{
						ol: [
							`<b>開口部を囲みます：</b>上の階で、階段の上にあたる開口部のまわりに壁を描きます。壁ではなく手すりにしたい場合は、「{ui.wallProperties}」で壁の高さを低くします。`,
							`<b>床を取り除きます：</b>その空間の内側をクリックして部屋を選択し、<b>「{ui.openToFloorBelow}」</b>をオンにします。その部分の床がなくなり、床面積からも除外されます。`,
							{
								text: `<b>3Dで確認します：</b>3Dビュー右上のレイヤーボタンをクリックします。`,
								ul: [
									`<b>「{ui.allFloorsStacked}」</b>では、すべての階がそれぞれの高さに描画され、その間に階段が表示されます。`,
									`<b>「{ui.activeFloorOnly}」</b>では、表示中の階だけが表示されますが、開口部から下の階段を見下ろすこともできます。`
								]
							}
						]
					},
					{
						p: `iPhoneでは、同じ設定が部屋のプロパティにあります：<b>「{ios.openToFloorBelow}」</b>。`
					}
				]
			}
		},
		// <github> links to the issue tracker, <faq> to the FAQ on the home page
		more: `解決しない場合は、<github>GitHub</github>で質問するか、<faq>よくある質問</faq>をご覧ください。`,
		cta: {
			title: `ブラウザで試してみる`,
			body: `無料、オープンソース、登録不要。`
		}
	},

	// ---------------------------------------------------------------------------------------
	// About page  /about
	// ---------------------------------------------------------------------------------------
	about: {
		meta: {
			title: `OpenPlan3Dについて | 無料・オープンソースの住宅設計ツール`,
			description: `OpenPlan3Dは、Laan Labsが開発する無料・オープンソースの間取り図エディターです。LiDARによる部屋のスキャンにも対応し、2Dと3Dで住まいを設計できます。アカウント不要、有料機能もありません。`
		},
		hero: {
			// <hl> is shown in the accent colour
			title: `<hl>OpenPlan3D</hl>について`,
			sub: `間取り図づくりのツールは、無料で、速く、どこでも使えるべきだと考えています。`
		},
		vision: {
			title: `私たちのビジョン`,
			p1: `OpenPlan3Dの出発点は、シンプルな考えでした。高価なソフトにお金を払うことも、またひとつアカウントを増やすこともなく、誰もが本格的で使いやすい間取り図エディターを使えるようにしたい、ということです。`,
			p2: `リビングの模様替えでも、リフォームの計画でも、新しい家をゼロから設計する場合でも、OpenPlan3Dはプロ並みのツールをブラウザでそのまま提供します。2Dで描き、3Dで確かめ、実物の家具モデルを置き、必要な形式で書き出せます。`
		},
		free: {
			title: `完全無料、条件なし`,
			p1: `OpenPlan3Dは<b>完全無料</b>です。有料プランも、課金の壁も、機能の制限もなく、登録も必要ありません。すべての機能を、誰でも、いつでも使えます。`,
			p2: `アイデアをスケッチする住まい手の方にも、インテリアデザインを学ぶ学生にも、お客様向けのプレゼンテーションをつくるプロにも、設計ツールは誰にでも開かれているべきだと私たちは考えています。`
		},
		openSource: {
			title: `オープンソース`,
			body: `間取り図エディターは完全なオープンソースで、GitHubで公開しています。コミュニティからの貢献、フィードバック、機能のリクエストを歓迎します。コードを読むのも、フォークするのも、それをもとに開発するのも自由です。`,
			// {repo} is the repository name "theLodgeBots/open3dFloorplan"
			link: `GitHubで見る — {repo}`
		},
		builtBy: {
			title: `開発：Laan Labs`,
			p1: `Laan Labsは、クリエイティブな人のための役立つツールづくりに取り組む、小さな独立系スタジオです。私たちはオープンソースソフトウェアの力を信じ、本格的なツールを誰もが使えるようにすることを目指しています。`,
			p2: `OpenPlan3Dは、SvelteKitやThree.jsといったモダンなWeb技術を使い、大切な細部に心を配ってつくられています。`
		},
		otherApps: {
			title: `ほかのアプリ`,
			body: `OpenPlan3Dは、同じ考え方でつくっている無料ツールのファミリーの一員です。サブスクリプションもアカウントもなく、できる限りオープンソースで提供しています。OpenKitchen3D、OpenLandscape3D、OpenCatio3Dは、OpenPlan3Dと間取り図を直接やり取りできます。`
		},
		cta: {
			title: `さっそく計画を始めましょう`,
			body: `無料、オープンソース、登録不要。開いてすぐにデザインを始められます。`,
			// SHORT: button
			source: `ソースコードを見る`
		}
	},

	// ---------------------------------------------------------------------------------------
	// Privacy policy  /privacy
	// A legal text: translate faithfully, without adding or dropping anything.
	// ---------------------------------------------------------------------------------------
	privacy: {
		meta: {
			title: `プライバシーポリシー | OpenPlan3D`,
			description: `OpenPlan3Dのプライバシーポリシー。当社が収集するデータ（ほとんどありません）、その利用方法、お客様の権利について説明します。アカウントなし、データの販売なし、Web上でのお客様の追跡もありません。`,
			shareDescription: `OpenPlan3Dのプライバシーポリシー。当社が収集するデータ（ほとんどありません）、その利用方法、お客様の権利について説明します。`
		},
		// Shown only on the translated versions, not in English. <english> links to the English policy.
		authoritative: `この翻訳は便宜上提供するものです。本ポリシーは<english>英語版</english>を正本とします。`,
		hero: {
			// <hl> is shown in the accent colour
			title: `プライバシー<hl>ポリシー</hl>`,
			sub: `当社は収集する情報を最小限にとどめ、お客様のデータを販売することはなく、アカウントも必要としません。詳細は以下のとおりです。`,
			// {date} is a full date, already in your language ("July 16, 2026")
			updated: `最終更新日：{date}`
		},
		short: {
			title: `概要`,
			items: [
				`OpenPlan3Dの利用にアカウントは不要であり、当社が個人情報の提供を求めることはありません。`,
				`エディターで作成した間取り図は、当社のサーバーではなく、お客様ご自身のブラウザに保存されます。お客様が間取り図の共有を選んだ場合に限りコピーがアップロードされ、限られた期間だけ保管されます。`,
				`当社は、全体的なトラフィックを把握するためにプライバシーに配慮したアクセス解析を使用しています。お客様個人のプロファイルを作成するために使用することはありません。`,
				`当社がお客様のデータを販売すること、または広告目的で共有することはありません。`
			]
		},
		who: {
			title: `運営者`,
			// <email> is a link to the address; keep the address as it is
			body: `本ウェブサイト（<b>openplan3d.com</b>）およびOpenPlan3D間取り図エディターは、Laan Labs（以下「当社」といいます）が運営しています。本ポリシーは、お客様が本サイトにアクセスし、当社のツールを利用する際に、当社が情報をどのように取り扱うかを説明するものです。ご質問がある場合は、<email>labs@laan.com</email>までご連絡ください。`
		},
		collect: {
			title: `当社が収集する情報`,
			intro: `OpenPlan3Dは、個人情報を収集せずに動作するよう設計されています。具体的には次のとおりです。`,
			providedTitle: `お客様が提供する情報`,
			provided: `当社はアカウントを必要とせず、本サイトでは登録、ログイン、お問い合わせのフォームを運用していません。お客様が当社に直接メールを送信された場合、当社はお客様のメールアドレスと、お客様がメッセージに含めることを選択した内容を受け取り、それらをお客様への返信のためにのみ使用します。`,
			usageTitle: `利用状況および端末に関するデータ`,
			usage: `お客様が本サイトにアクセスすると、当社のホスティングプロバイダーおよびアクセス解析ツールが、IPアドレス、ブラウザの種類、端末の種類、参照元ページ、閲覧したページなどの標準的な技術情報を自動的に処理します。当社はこれらの情報を、本サイトの安全を維持し、全体的な利用状況を把握するために使用します。お客様個人を特定するために使用することはありません。`,
			plansTitle: `間取り図のデータ`,
			plans: `お客様がエディターで作成したデザイン、部屋、家具は、お客様のブラウザ内（たとえばローカルストレージ）にローカルに保存され、下記のとおりお客様が共有を選んだ場合を除き、当社のサーバーにアップロードされることはありません。書き出したファイル（PNG、SVG、DXF、PDF）はお客様のブラウザ内で生成され、お客様の端末に直接保存されます。`,
			sharedTitle: `お客様が共有を選んだ間取り図`,
			sharedIntro: `間取り図のコピーを当社のサーバーにアップロードする機能は2つあります。いずれも、お客様が開始しない限り実行されません。`,
			sharedItems: [
				`<b>アプリからのリンク。</b>当社のアプリで、間取り図をウェブエディターで開くためのリンクまたはQRコードを作成すると、アプリは写真を除いた間取り図をアップロードします。リンクを知っている人は誰でもそのコピーを開くことができます。コピーは約1日後に削除されます。`,
				`<b>アシスタントと共有。</b>間取り図、そのメモ、および（含めたままにした場合は）写真をアップロードします。コピーは、表示される共有コードとシークレットがなければ読み取れません。7日後、またはお客様が共有を削除した時点で直ちに削除されます。`
			],
			sharedOutro: `共有コードとシークレットをAIアシスタントに渡した場合、そのアシスタントの提供事業者が、同事業者のプライバシー条件に基づいて間取り図を受け取ります。コピーの削除後も、当社のストレージ事業者が最長でさらに7日間、復元可能な状態で保持することがあり、その後完全に消去されます。`
		},
		use: {
			title: `情報の利用方法`,
			intro: `当社は、上記の限られた情報を次の目的で使用します。`,
			items: [
				`本ウェブサイトの運営、保守および安全確保`,
				`全体的なトラフィックの把握および製品の改善`,
				`技術的な問題の診断および不正利用の防止`,
				`お客様から当社に送信されたメッセージへの返信`
			],
			notSold: `当社は、お客様の個人情報を販売<b>しません</b>。また、第三者の広告やクロスサイトトラッキングのために使用することもありません。`
		},
		cookies: {
			title: `Cookieおよびアクセス解析`,
			p1: `当社は、トラッキングを最小限にとどめるよう努めています。エディターは、お客様の作業内容や設定をお客様ご自身の端末に記憶するため、ブラウザのストレージ（ローカルストレージなど）を使用することがあります。これらはお客様のブラウザ内にとどまります。`,
			p2: `当社は、全体的かつ匿名化されたトラフィック（たとえば、あるページを訪れた人数）を計測するため、プライバシーに配慮したアクセス解析を使用することがあります。当社が使用するアクセス解析は、お客様の広告プロファイルを作成しないよう設定されています。ほとんどのブラウザでは、設定からCookieやローカルストレージをブロックまたは削除できます。そうした場合でも、OpenPlan3Dの利用が妨げられることはありません。`
		},
		thirdParty: {
			title: `第三者のサービス`,
			intro: `当社は、OpenPlan3Dを運営するために、少数の信頼できるプロバイダーを利用しています。`,
			items: [
				`<b>ホスティング基盤</b>（Google Firebase／Google Cloud）：本ウェブサイトの配信、お客様が共有を選んだ間取り図の保管、および標準的なサーバーログの処理のため。`,
				`<b>アクセス解析</b>（有効にしている場合）：本サイトの全体的な利用状況の計測のため。`
			],
			outro: `これらのプロバイダーは、各社のプライバシーおよびセキュリティに関する規約に基づき、当社に代わってデータを処理します。また、本サイトには外部サイト（GitHubや3D Splat Appなど）へのリンクが含まれる場合があります。それらのサイトにおけるプライバシーの取り扱いは、各サイトのポリシーに従います。`
		},
		retention: {
			title: `データの保持`,
			body: `お客様のデザインはお客様ご自身のブラウザ内に保存されるため、その管理はお客様に委ねられています。ブラウザのデータを消去すると、デザインも削除されます。共有によってアップロードされたコピーは、「お客様が共有を選んだ間取り図」に記載のとおり削除されます。サーバーログおよび全体的なアクセス解析データは、セキュリティおよび運用上の目的に必要な期間に限り保持され、その後、破棄または匿名化されます。`
		},
		rights: {
			title: `お客様の権利`,
			body: `お客様の居住地によっては（たとえば、EU／英国のGDPRや米国カリフォルニア州のCCPA/CPRAに基づき）、当社が保有するお客様の個人データについて、アクセス、訂正、削除、処理の制限を求める権利や、特定の処理に異議を申し立てる権利を有する場合があります。当社はアカウントを管理しておらず、収集する個人情報もごくわずかであるため、ほとんどの場合、お客様に結び付く個人データはほとんど、またはまったくありません。ご請求やご質問は、<email>labs@laan.com</email>までメールでお送りください。合理的な期間内に回答いたします。`
		},
		children: {
			title: `子どものプライバシー`,
			body: `OpenPlan3Dは13歳未満の子どもを対象としたものではなく、当社が13歳未満の子どもから故意に個人情報を収集することはありません。子どもが当社に個人情報を提供したとお考えの場合は、当社までご連絡ください。当該情報を削除いたします。`
		},
		changes: {
			title: `本ポリシーの変更`,
			body: `当社は、本ポリシーを随時更新することがあります。更新した場合は、上記の「最終更新日」を改めます。重要な変更は本ページに反映されますので、定期的にご確認いただくことをおすすめします。`
		},
		contact: {
			title: `お問い合わせ`,
			body: `本プライバシーポリシーまたはお客様のデータに関するご質問は、<email>labs@laan.com</email>までご連絡ください。`
		},
		cta: {
			title: `さっそく計画を始めましょう`,
			body: `無料、オープンソース、登録不要。デザインはお客様のブラウザ内にとどまります。`
		}
	}
};

export default ja;
