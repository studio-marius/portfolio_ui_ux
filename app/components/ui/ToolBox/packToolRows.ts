/**
 * Splits cards into rows that fit the box's inner width, keeping the tools' order.
 * Uses the fewest rows that fit, then divides the cards over those rows so the widest row is
 * as narrow as possible (rows come out about equally full). Returns the card indexes per row,
 * back row first.
 */
export function packToolRows(
  cardWidths: number[],
  availableWidth: number,
  gap: number,
): number[][] {
  const cardCount = cardWidths.length;
  if (cardCount === 0) return [];

  const rowCount = countGreedyRows(cardWidths, availableWidth, gap);
  return balanceRows(cardWidths, rowCount, gap);
}

/** Fills each row with as many cards as fit: the fewest rows possible in this order. */
function countGreedyRows(cardWidths: number[], availableWidth: number, gap: number): number {
  let rowCount = 1;
  let rowWidth = 0;
  for (const width of cardWidths) {
    const widthWithCard = rowWidth === 0 ? width : rowWidth + gap + width;
    if (rowWidth > 0 && widthWithCard > availableWidth) {
      rowCount += 1;
      rowWidth = width;
    } else {
      rowWidth = widthWithCard;
    }
  }
  return rowCount;
}

/**
 * Splits the cards, in order, into exactly `rowCount` rows so that the widest row is as narrow
 * as possible. Small dynamic program: a toolbox holds tens of tools, not thousands.
 */
function balanceRows(cardWidths: number[], rowCount: number, gap: number): number[][] {
  const cardCount = cardWidths.length;
  const rows = Math.min(rowCount, cardCount);
  const widthOf = (start: number, end: number) => {
    let total = 0;
    for (let index = start; index < end; index += 1) total += cardWidths[index] ?? 0;
    return total + gap * (end - start - 1);
  };

  // widest[r][i]: the narrowest possible widest row when the first i cards fill r rows.
  const widest: number[][] = Array.from({ length: rows + 1 }, () =>
    new Array<number>(cardCount + 1).fill(Infinity),
  );
  const splitAt: number[][] = Array.from({ length: rows + 1 }, () =>
    new Array<number>(cardCount + 1).fill(0),
  );
  const firstRow = widest[0];
  if (firstRow) firstRow[0] = 0;

  for (let row = 1; row <= rows; row += 1) {
    const current = widest[row];
    const previous = widest[row - 1];
    const splits = splitAt[row];
    if (!current || !previous || !splits) continue;
    for (let end = row; end <= cardCount; end += 1) {
      for (let start = row - 1; start < end; start += 1) {
        const candidate = Math.max(previous[start] ?? Infinity, widthOf(start, end));
        if (candidate < (current[end] ?? Infinity)) {
          current[end] = candidate;
          splits[end] = start;
        }
      }
    }
  }

  const result: number[][] = [];
  let end = cardCount;
  for (let row = rows; row >= 1; row -= 1) {
    const start = splitAt[row]?.[end] ?? 0;
    result.unshift(Array.from({ length: end - start }, (_, offset) => start + offset));
    end = start;
  }
  return result;
}

/** Two packings are the same when every row holds the same cards. */
export function isSamePacking(first: number[][], second: number[][]): boolean {
  return (
    first.length === second.length &&
    first.every(
      (row, rowIndex) =>
        row.length === second[rowIndex]?.length &&
        row.every((cardIndex, position) => cardIndex === second[rowIndex]?.[position]),
    )
  );
}
