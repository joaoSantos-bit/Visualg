export type Animation =
  | { op: 'compare' | 'swap' | 'sort'; barsIdxs: number[] }
  | { op: 'override'; barIdx: number; value: number };

export type SortingResult = [Animation[], number[]];
export type SortingFunction = (barsValues: number[]) => SortingResult;
