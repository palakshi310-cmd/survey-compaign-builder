// Styling schema: every styling control is described once here.
// The Styling tab renders from it, and the default style state is derived from it.
const f = (key, label, type, def, opts) => ({ key, label, type, def, opts });
export const FONTS = ['Inter', 'Arial', 'Georgia', 'Times New Roman', 'Courier New', 'Verdana', 'Trebuchet MS'];
const W = ['300', '400', '500', '600', '700', '800'];
const AL = ['left', 'center', 'right'];
const mg = (d = 0) => [['mt', 'Top'], ['mb', 'Bottom'], ['ml', 'Left'], ['mr', 'Right']].map(([k, l]) => f(k, 'Margin ' + l, 'num', d));
const rad = (d) => [['tl', 'TL'], ['tr', 'TR'], ['bl', 'BL'], ['br', 'BR']].map(([k, l]) => f('r' + k, 'Radius ' + l, 'num', d));
const typo = (color, size, weight, align, m) => [
  f('color', 'Color', 'color', color), f('font', 'Font Family', 'select', FONTS[0], FONTS),
  f('size', 'Font Size (px)', 'num', size), f('weight', 'Font Weight', 'select', weight, W),
  f('bold', 'Bold', 'bool', false), f('italic', 'Italic', 'bool', false), f('underline', 'Underline', 'bool', false),
  f('align', 'Alignment', 'select', align, AL), ...mg(m),
];
const optState = (border, color, bg) => [
  f('borderColor', 'Border Color', 'color', border), f('color', 'Text Color', 'color', color),
  f('bg', 'Background Color', 'color', bg), f('borderWidth', 'Border Width', 'num', 1),
  f('font', 'Font', 'select', FONTS[0], FONTS), f('size', 'Font Size', 'num', 14),
  f('weight', 'Font Weight', 'select', '400', W), f('italic', 'Italic', 'bool', false),
  f('align', 'Alignment', 'select', 'left', AL),
];
const btn = (full) => [
  f('full', 'Occupy Full Width', 'bool', full), f('borderColor', 'Border Color', 'color', '#4f46e5'),
  f('color', 'Text Color', 'color', '#ffffff'), f('bg', 'Background Color', 'color', '#4f46e5'),
  f('font', 'Font', 'select', FONTS[0], FONTS), f('size', 'Font Size', 'num', 15),
  f('bold', 'Bold', 'bool', true), f('italic', 'Italic', 'bool', false),
  f('height', 'Height', 'num', 44), f('width', 'Width', 'num', 160), f('borderWidth', 'Border Width', 'num', 0),
  ...rad(10), f('align', 'Alignment', 'select', 'center', AL), ...mg(8),
];

export const SECTIONS = [
  { id: 'appearance', title: 'Appearance', fields: [
    f('bg', 'Background Color', 'color', '#ffffff'), ...rad(18), f('delay', 'Delay (seconds)', 'num', 0, { min: 0, step: 0.5 }),
    f('backdropColor', 'Backdrop Color', 'color', '#000000'),
    f('backdropOpacity', 'Backdrop Opacity (0-1)', 'num', 0.5, { min: 0, max: 1, step: 0.05 }) ] },
  { id: 'title', title: 'Question Title', fields: typo('#111827', 20, '700', 'left', 6) },
  { id: 'subtitle', title: 'Question Subtitle', fields: typo('#6b7280', 14, '400', 'left', 6) },
  { id: 'option', title: 'Option List', fields: [
    f('layout', 'Option Layout', 'select', 'radio', ['radio', 'checkbox', 'filled', 'alternative']),
    f('height', 'Option Height', 'num', 44), f('bulletSpacing', 'Bullet Spacing', 'num', 10),
    f('optionSpacing', 'Option Spacing', 'num', 8), f('radius', 'Corner Radius (all)', 'num', 10) ] },
  { id: 'selected', title: 'Selected Option', fields: optState('#4f46e5', '#312e81', '#eef2ff') },
  { id: 'unselected', title: 'Unselected Option', fields: optState('#d1d5db', '#374151', '#ffffff') },
  { id: 'comment', title: 'Additional Comment', fields: optState('#d1d5db', '#111827', '#ffffff') },
  { id: 'cta', title: 'CTA Button', fields: btn(true) },
  { id: 'cross', title: 'Cross Button', fields: [
    f('enabled', 'Enable', 'bool', true), f('style', 'Style', 'select', 'circle', ['plain', 'circle', 'square', 'thin']),
    f('color', 'Cross Color', 'color', '#374151'), f('fill', 'Fill Color', 'color', '#f3f4f6'),
    f('stroke', 'Stroke Color', 'color', '#d1d5db'), f('size', 'Size', 'num', 28),
    f('icon', 'Custom Cross Icon', 'file', null, { accept: 'image/*' }), ...mg(0) ] },
  { id: 'tyTitle', ty: true, title: 'Title', fields: typo('#111827', 22, '700', 'center', 6) },
  { id: 'tySubtitle', ty: true, title: 'Subtitle', fields: typo('#6b7280', 14, '400', 'center', 6) },
  { id: 'tyImage', ty: true, title: 'Image', fields: [f('width', 'Width', 'num', 120), f('height', 'Height', 'num', 120), ...mg(8)] },
  { id: 'tyButton', ty: true, title: 'Button', fields: btn(false) },
];

export const defaultStyle = Object.fromEntries(
  SECTIONS.map((s) => [s.id, Object.fromEntries(s.fields.map((x) => [x.key, x.def]))])
);

const theme = (p) => ({
  appearance: { bg: p.bg }, title: { color: p.t }, subtitle: { color: p.s }, tyTitle: { color: p.t }, tySubtitle: { color: p.s },
  unselected: { bg: p.card, borderColor: p.line, color: p.t }, selected: { bg: p.selBg, borderColor: p.acc, color: p.selT },
  comment: { bg: p.card, borderColor: p.line, color: p.t }, cta: { bg: p.acc, borderColor: p.acc, color: p.btnT },
  tyButton: { bg: p.acc, borderColor: p.acc, color: p.btnT }, cross: { color: p.t, fill: p.card, stroke: p.line },
});
export const PRESETS = {
  Indigo: {},
  Midnight: theme({ bg: '#111827', t: '#f9fafb', s: '#9ca3af', card: '#1f2937', line: '#374151', acc: '#818cf8', selBg: '#312e81', selT: '#ffffff', btnT: '#111827' }),
  Sunset: theme({ bg: '#fff7ed', t: '#7c2d12', s: '#9a3412', card: '#ffffff', line: '#fed7aa', acc: '#ea580c', selBg: '#ffedd5', selT: '#7c2d12', btnT: '#ffffff' }),
  Forest: theme({ bg: '#f0fdf4', t: '#14532d', s: '#166534', card: '#ffffff', line: '#bbf7d0', acc: '#16a34a', selBg: '#dcfce7', selT: '#14532d', btnT: '#ffffff' }),
};
export const withPreset = (name) =>
  Object.fromEntries(Object.keys(defaultStyle).map((g) => [g, { ...defaultStyle[g], ...PRESETS[name][g] }]));
