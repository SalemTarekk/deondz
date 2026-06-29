"use client";

import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";
import {
  useState,
  useCallback,
  type ReactNode,
  type TableHTMLAttributes,
} from "react";

interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => ReactNode;
}

interface TableProps<T> extends TableHTMLAttributes<HTMLTableElement> {
  columns: Column<T>[];
  data: T[];
  emptyState?: ReactNode;
  className?: string;
}

function Table<T extends Record<string, unknown>>({
  columns,
  data,
  emptyState,
  className = "",
  ...props
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const handleSort = useCallback(
    (key: string) => {
      if (sortKey === key) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      } else {
        setSortKey(key);
        setSortDir("asc");
      }
    },
    [sortKey],
  );

  const sorted = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey];
    const bVal = b[sortKey];

    if (aVal == null) return 1;
    if (bVal == null) return -1;

    const cmp =
      typeof aVal === "number" && typeof bVal === "number"
        ? aVal - bVal
        : String(aVal).localeCompare(String(bVal));

    return sortDir === "asc" ? cmp : -cmp;
  });

  return (
    <div className="w-full overflow-auto rounded-lg border border-border">
      <table
        className={`w-full caption-bottom text-sm ${className}`}
        role="table"
        {...props}
      >
        <thead>
          <tr className="border-b border-border bg-muted/50">
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              const SortIcon = isSorted
                ? sortDir === "asc"
                  ? ChevronUp
                  : ChevronDown
                : ChevronsUpDown;

              return (
                <th
                  key={col.key}
                  scope="col"
                  className={`h-10 px-4 text-left align-middle font-medium text-muted-foreground ${col.sortable ? "cursor-pointer select-none hover:text-foreground" : ""}`}
                  onClick={() => col.sortable && handleSort(col.key)}
                  aria-sort={
                    isSorted
                      ? sortDir === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                >
                  <span className="inline-flex items-center gap-1">
                    {col.header}
                    {col.sortable && <SortIcon className="h-4 w-4" />}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="h-24 text-center text-muted-foreground"
              >
                {emptyState || "No results found."}
              </td>
            </tr>
          ) : (
            sorted.map((row, i) => (
              <tr
                key={(row.id as string) || i}
                className="border-b border-border transition-colors hover:bg-muted/50"
              >
                {columns.map((col) => (
                  <td key={col.key} className="p-4 align-middle">
                    {col.render
                      ? col.render(row)
                      : (row[col.key] as ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export { Table };
export type { Column, TableProps };
