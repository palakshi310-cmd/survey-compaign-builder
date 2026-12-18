import { defaultStyle } from './schema';
export const uid = () => Math.random().toString(36).slice(2, 9);
export const newOpt = (text) => ({ id: uid(), text });
export const newQ = (i) => ({
  id: uid(), title: `Question ${i + 1}`, subtitle: 'Choose the option that fits best',
  options: [newOpt('Option 1'), newOpt('Option 2')], comments: false, logic: [], submitText: 'Submit',
});
export const resize = (qs, n) => Array.from({ length: n }, (_, i) => qs[i] || newQ(i));
export const initialConfig = {
  content: {
    numPages: 2, questions: resize([], 2),
    thankYou: { enabled: true, media: null, title: 'Thank you!', subtitle: 'Your response has been recorded.',
      ctaText: 'Done', redirect: 'close', redirectUrl: 'https://example.com' },
  },
  style: defaultStyle,
};

// Merge any saved/imported config with defaults so old or partial files never crash the app.
export const normalize = (s) => {
  const content = { ...initialConfig.content, ...s.content, thankYou: { ...initialConfig.content.thankYou, ...s.content.thankYou } };
  const n = Math.max(1, Math.min(20, +content.numPages || 1));
  return {
    content: { ...content, numPages: n, questions: resize(Array.isArray(content.questions) ? content.questions : [], n) },
    style: Object.fromEntries(Object.keys(defaultStyle).map((g) => [g, { ...defaultStyle[g], ...s.style?.[g] }])),
  };
};
