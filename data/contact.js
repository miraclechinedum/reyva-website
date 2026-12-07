/**
 * Options for the project enquiry form.
 * Budget ranges use a single configurable currency symbol — change it here
 * (and the ranges, if needed) to match the markets Reyva quotes in.
 */

export const CURRENCY = '$';

export const projectTypes = [
  { value: 'brand', label: 'Brand & creative' },
  { value: 'web', label: 'Web & digital experience' },
  { value: 'software', label: 'Software & product development' },
  { value: 'systems', label: 'Systems & digital transformation' },
  { value: 'mixed', label: 'A mix of things / not sure yet' }
];

export const budgets = [
  { value: 'under-10k', label: `Under ${CURRENCY}10k` },
  { value: '10k-25k', label: `${CURRENCY}10k – ${CURRENCY}25k` },
  { value: '25k-50k', label: `${CURRENCY}25k – ${CURRENCY}50k` },
  { value: '50k-100k', label: `${CURRENCY}50k – ${CURRENCY}100k` },
  { value: '100k-plus', label: `${CURRENCY}100k +` },
  { value: 'not-sure', label: 'Not sure yet — happy to discuss' }
];

export const timelines = [
  { value: 'asap', label: 'As soon as possible' },
  { value: '1-3-months', label: 'Within 1–3 months' },
  { value: '3-6-months', label: 'In 3–6 months' },
  { value: '6-plus-months', label: '6 months or more' },
  { value: 'flexible', label: 'Flexible / not sure yet' }
];
