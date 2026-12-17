import type { OrderingItem } from '../types';

/** Convert AI ordering data without silently treating display order as the answer. */
export function normalizeOrderingItems(input: unknown, sequence?: unknown): OrderingItem[] | undefined {
  if (!Array.isArray(input) || input.length < 2) return undefined;

  const records = Array.from(input, (entry: unknown, i) => {
    if (typeof entry === 'string') return { id: `order_${i + 1}`, text: entry, rank: undefined, imageUrl: undefined };
    if (!entry || typeof entry !== 'object') return undefined;
    const value = entry as Record<string, unknown>;
    return {
      id: typeof value.id === 'string' && value.id.trim() ? value.id : `order_${i + 1}`,
      text: typeof value.text === 'string' ? value.text : '',
      rank: value.correctOrder,
      imageUrl: typeof value.imageUrl === 'string' && value.imageUrl ? value.imageUrl : undefined,
    };
  });

  const items = records.filter((item): item is NonNullable<typeof item> => Boolean(item && (item.text.trim() || item.imageUrl)));
  if (items.length !== input.length || new Set(items.map(item => item.id)).size !== items.length) return undefined;

  const isPermutation = (values: unknown[], start: number): values is number[] =>
    values.length === items.length && new Set(values).size === items.length && Array.from(values).every(
      value => typeof value === 'number' && Number.isInteger(value) && value >= start && value < items.length + start,
    );

  const itemRanks = items.map(item => item.rank);
  const normalizedItemRanks = isPermutation(itemRanks, 0)
    ? itemRanks
    : isPermutation(itemRanks, 1) ? itemRanks.map(rank => rank - 1) : undefined;

  let ranks: number[];
  if (sequence !== undefined) {
    // The AI prompt encodes the answer as zero-based indexes in solution order.
    if (!Array.isArray(sequence) || !isPermutation(sequence, 0)) return undefined;
    ranks = new Array(items.length);
    sequence.forEach((itemIndex, rank) => { ranks[itemIndex] = rank; });
    if (itemRanks.some(rank => rank !== undefined) &&
        (!normalizedItemRanks || normalizedItemRanks.some((rank, i) => rank !== ranks[i]))) return undefined;
  } else {
    // Legacy structured answers can use zero- or one-based per-item ranks.
    if (!normalizedItemRanks) return undefined;
    ranks = normalizedItemRanks;
  }

  return items.map(({ id, text, imageUrl }, i) => ({
    id, text, correctOrder: ranks[i], ...(imageUrl ? { imageUrl } : {}),
  }));
}
