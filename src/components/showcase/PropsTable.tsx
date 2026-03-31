interface PropRow {
  prop: string
  type: string
  default?: string
  description: string
  required?: boolean
}

interface PropsTableProps {
  rows: PropRow[]
}

export function PropsTable({ rows }: PropsTableProps) {
  return (
    <div className="border border-notion-border dark:border-dark-border rounded-md overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-notion-bg-secondary dark:bg-dark-bg-secondary border-b border-notion-border dark:border-dark-border">
            <th className="text-left px-4 py-2.5 font-semibold text-notion-text dark:text-dark-text">Prop</th>
            <th className="text-left px-4 py-2.5 font-semibold text-notion-text dark:text-dark-text">Type</th>
            <th className="text-left px-4 py-2.5 font-semibold text-notion-text dark:text-dark-text">Default</th>
            <th className="text-left px-4 py-2.5 font-semibold text-notion-text dark:text-dark-text">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.prop} className={i % 2 === 0 ? 'bg-white dark:bg-dark-bg' : 'bg-notion-bg-secondary/50 dark:bg-dark-bg-secondary/50'}>
              <td className="px-4 py-2.5 font-mono text-primary-600 dark:text-primary-300 font-medium">
                {row.prop}{row.required && <span className="text-danger ml-1">*</span>}
              </td>
              <td className="px-4 py-2.5 font-mono text-xs text-notion-text-secondary dark:text-dark-text-secondary">{row.type}</td>
              <td className="px-4 py-2.5 font-mono text-xs text-notion-text-secondary dark:text-dark-text-secondary">{row.default ?? '—'}</td>
              <td className="px-4 py-2.5 text-notion-text-secondary dark:text-dark-text-secondary">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
