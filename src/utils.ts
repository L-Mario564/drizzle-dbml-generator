import type { AnyColumn } from 'drizzle-orm';

export function formatList(
  items: string[],
  escapeName: (name: string) => string,
  escapeSpaces: boolean = false
) {
  return items
    .reduce(
      (str, item) => `${str}, ${escapeSpaces && item.includes(' ') ? escapeName(item) : item}`,
      ''
    )
    .slice(2);
}

export function wrapColumns(columns: AnyColumn[], escapeName: (name: string) => string) {
  const formatted = formatList(
    columns.map((column) => column.name),
    escapeName,
    true
  );
  return columns.length === 1 ? columns[0].name : `(${formatted})`;
}

export function wrapColumnNames(columns: string[], escapeName: (name: string) => string) {
  return columns.length === 1 ? columns[0] : `(${formatList(columns, escapeName)})`;
}

export function partitionArray<T>(arr: T[], predicate: (item: T) => boolean): T[][] {
  const arr1: T[] = [];
  const arr2: T[] = [];

  arr.forEach(
    (item) => predicate(item) 
    ? arr1.push(item)
    : arr2.push(item)
  );
  return [arr1, arr2]
}
