import { cn } from "./cn";

/**
 * A real <table> inside a horizontal-scroll box, so it stays readable on phones.
 * `highlightColumn` marks the Axession column in comparison tables.
 */
export type DataTableProps = {
  caption: string;
  /** Header for the row-label column. Visually hidden ("Item") when not given. */
  rowHeading?: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
  highlightColumn?: number;
  minWidth?: number;
};

export default function DataTable({ caption, rowHeading, columns, rows, highlightColumn, minWidth = 640 }: DataTableProps) {
  return (
    <div className="overflow-x-auto rounded-[2px] border border-rc-rule bg-rc-cream">
      <table className="w-full border-collapse text-[15px]" style={{ minWidth }}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-rc-sand text-left">
            <th scope="col" className="w-[30%] px-5 py-4 font-medium text-rc-ink">
              {rowHeading ? rowHeading : <span className="sr-only">Item</span>}
            </th>
            {columns.map((col, i) => (
              <th
                key={col}
                scope="col"
                className={cn(
                  "px-5 py-4 font-medium text-rc-ink",
                  i === highlightColumn && "bg-rc-amber text-rc-night font-semibold"
                )}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-rc-ledger">
              <th scope="row" className="px-5 py-4 text-left font-medium text-rc-ink">
                {row.label}
              </th>
              {row.cells.map((cell, i) => (
                <td
                  key={i}
                  className={cn("px-5 py-4 align-top leading-relaxed", i === highlightColumn && "bg-rc-highlight text-rc-ink")}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
