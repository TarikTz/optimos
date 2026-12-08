/** A plain results table for the measured guide pages. */
export default function BenchmarkTable({ headers, rows, caption }: { headers: string[]; rows: string[][]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        <caption className="mb-3 text-left text-sm text-slate">{caption}</caption>
        <thead>
          <tr className="border-b border-steel">
            {headers.map((h) => (
              <th key={h} scope="col" className="py-2 pr-4 font-medium text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-steel/60">
              {row.map((cell, i) => (
                <td key={i} className={`py-2 pr-4 ${i === 0 ? "font-medium text-ink" : "text-charcoal tabular-nums"}`}>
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
