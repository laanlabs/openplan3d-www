// Competitor comparison data for the homepage table and the /alternatives page.
// Cells are intentionally QUALITATIVE (no exact prices) so the page stays accurate
// as competitors change their plans. Facts reviewed against each product's public
// pricing/help pages as of the date below — keep this honest and non-disparaging.

import type { Messages } from '$lib/i18n';

// ISO date of the last review; pages show it as a month and year in their own language.
export const LAST_REVIEWED = '2026-07-01';

// Column order. OpenPlan3D is always first.
export const apps = ['OpenPlan3D', 'magicplan', 'RoomSketcher', 'Floorplanner', 'Planner 5D', 'SketchUp'];

// The texts live in the message files (src/lib/i18n): `compare.rows.<row>` for the row labels
// and `compare.cells.<cell>` for the short qualifiers.
type RowKey = keyof Messages['compare']['rows'];

// A cell is either 'yes' / 'no' (shown as ✓ / —), or the key of a short qualifier.
export type Cell = 'yes' | 'no' | keyof Messages['compare']['cells'];

export interface Row {
	row: RowKey;
	cells: Cell[]; // aligned to `apps`
}

export const rows: Row[] = [
	{ row: 'free', cells: ['yes', 'trial', 'limited', 'limited', 'limited', 'webOnly'] },
	{ row: 'noAccount', cells: ['yes', 'no', 'no', 'no', 'no', 'no'] },
	{ row: 'noWatermark', cells: ['yes', 'paid', 'paid', 'paid', 'paid', 'yes'] },
	{ row: 'drawing2d', cells: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
	{ row: 'view3d', cells: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'] },
	{ row: 'lidar', cells: ['yes', 'yes', 'no', 'no', 'no', 'no'] },
	{ row: 'dxf', cells: ['yes', 'paid', 'no', 'paid', 'no', 'proOnly'] },
	{ row: 'openSource', cells: ['yes', 'no', 'no', 'no', 'no', 'no'] }
];

// Additional well-known floor plan / home design tools people search for
// alternatives to. Named (not linked) below the comparison table to capture
// "alternative to X" long-tail queries without sending link equity to competitors.
export const otherAlternatives: string[] = [
	'Cedreo',
	'Coohom',
	'HomeByMe',
	'Homestyler',
	'SmartDraw',
	'Live Home 3D',
	'Chief Architect',
	'Room Planner',
	'Foyr Neo',
	'Sweet Home 3D',
	'Space Designer 3D',
	'Roomstyler',
	'Morpholio Board',
	'AutoCAD'
];

// The per-competitor cards on /alternatives. What each product is and the free-alternative
// angle are in the message files: `alternatives.vs.items.<key>.what` / `.angle`.
export const competitors: { key: keyof Messages['alternatives']['vs']['items']; name: string }[] = [
	{ key: 'magicplan', name: 'magicplan' },
	{ key: 'roomsketcher', name: 'RoomSketcher' },
	{ key: 'floorplanner', name: 'Floorplanner' },
	{ key: 'planner5d', name: 'Planner 5D' },
	{ key: 'sketchup', name: 'SketchUp' }
];
