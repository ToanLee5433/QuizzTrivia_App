import { normalizeOrderingItems } from './normalizeOrderingItems';

const values = ['5', '2', '9', '1'];

test('inverts the exact solution encoded by the AI prompt', () => {
  const items = normalizeOrderingItems(values, [3, 1, 0, 2]);
  expect(items?.map(item => item.text)).toEqual(values);
  expect(items?.map(item => item.correctOrder)).toEqual([2, 1, 3, 0]);
  expect(items && [...items].sort((a, b) => a.correctOrder - b.correctOrder).map(item => item.text))
    .toEqual(['1', '2', '5', '9']);
});

test('keeps legacy IDs and media while converting one-based ranks', () => {
  expect(normalizeOrderingItems([
    { id: 'a', text: 'Earlier', correctOrder: 2, imageUrl: '/test.svg' },
    { id: 'b', text: 'Later', correctOrder: 1 },
  ])).toEqual([
    { id: 'a', text: 'Earlier', correctOrder: 1, imageUrl: '/test.svg' },
    { id: 'b', text: 'Later', correctOrder: 0 },
  ]);
});

test('accepts already zero-based ranks', () => {
  expect(normalizeOrderingItems([{ text: 'A', correctOrder: 1 }, { text: 'B', correctOrder: 0 }])
    ?.map(item => item.correctOrder)).toEqual([1, 0]);
});

test.each([[0, 1, 1, 3], [0, 1, 2, 4], [0, 1], [1, 2, 3, 4], [0, 1, 2, '3'], null, undefined].map(value => [value]))(
  'rejects invalid or missing solution %p', sequence => {
    expect(normalizeOrderingItems(values, sequence)).toBeUndefined();
  },
);

test('rejects duplicate IDs and blank items', () => {
  expect(normalizeOrderingItems([{ id: 'a', text: 'A' }, { id: 'a', text: 'B' }], [0, 1])).toBeUndefined();
  expect(normalizeOrderingItems(['A', ' '], [0, 1])).toBeUndefined();
});

test('rejects sparse input and conflicting rank metadata', () => {
  expect(normalizeOrderingItems(values, [0, 1, , 3])).toBeUndefined();
  expect(normalizeOrderingItems([{text: 'A', correctOrder: 0}, {text: 'B', correctOrder: 1}], [1, 0])).toBeUndefined();
});

test('retains image-only items without inventing a text label', () => {
  expect(normalizeOrderingItems([{imageUrl: '/test.svg'}, 'B'], [1, 0])?.[0])
    .toEqual({id: 'order_1', text: '', imageUrl: '/test.svg', correctOrder: 1});
});
