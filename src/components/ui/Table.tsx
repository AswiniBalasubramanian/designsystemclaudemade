import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Checkbox } from './Checkbox'

export interface Column<T extends Record<string, unknown>> {
  key: keyof T
  label: string
  sortable?: boolean
  width?: string
  render?: (value: T[keyof T], row: T) => React.ReactNode
}

export interface TableProps<T extends Record<string, unknown>> {
  columns: Column<T>[]
  data: T[]
  pageSize?: number
  selectable?: boolean
  emptyState?: React.ReactNode
  className?: string
  filterValue?: string
}

export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  pageSize = 10,
  selectable = false,
  emptyState,
  className,
  filterValue = '',
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Set<number>>(new Set())

  const filtered = useMemo(() => {
    if (!filterValue) return data
    const q = filterValue.toLowerCase()
    return data.filter(row =>
      Object.values(row).some(v => String(v).toLowerCase().includes(q))
    )
  }, [data, filterValue])

  const sorted = useMemo(() => {
    if (!sortKey) return filtered
    return [...filtered].sort((a, b) => {
      const av = String(a[sortKey])
      const bv = String(b[sortKey])
      return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av)
    })
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.ceil(sorted.length / pageSize)
  const pageData = sorted.slice((page - 1) * pageSize, page * pageSize)

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(1)
  }

  const toggleRow = (i: number) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const toggleAll = () => {
    setSelected(prev => prev.size === pageData.length ? new Set() : new Set(pageData.map((_, i) => i)))
  }

  return (
    <div className={cn('border border-notion-border dark:border-dark-border rounded-md overflow-hidden', className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-notion-bg-secondary dark:bg-dark-bg-secondary border-b border-notion-border dark:border-dark-border">
              {selectable && (
                <th className="w-10 px-4 py-3">
                  <Checkbox
                    checked={selected.size === pageData.length && pageData.length > 0}
                    indeterminate={selected.size > 0 && selected.size < pageData.length}
                    onChange={toggleAll}
                  />
                </th>
              )}
              {columns.map(col => (
                <th
                  key={String(col.key)}
                  className={cn('px-4 py-3 text-left font-semibold text-xs text-notion-text-secondary dark:text-dark-text-secondary uppercase tracking-wider', col.width && `w-[${col.width}]`)}
                  style={col.width ? { width: col.width } : undefined}
                >
                  {col.sortable ? (
                    <button
                      onClick={() => handleSort(col.key)}
                      className="flex items-center gap-1 hover:text-notion-text dark:hover:text-dark-text transition-colors"
                    >
                      {col.label}
                      {sortKey === col.key
                        ? (sortDir === 'asc' ? <ChevronUp size={13} /> : <ChevronDown size={13} />)
                        : <ChevronsUpDown size={13} className="opacity-40" />}
                    </button>
                  ) : col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-12 text-center text-notion-text-secondary dark:text-dark-text-secondary text-sm">
                  {emptyState ?? 'No data available'}
                </td>
              </tr>
            ) : (
              pageData.map((row, i) => (
                <tr
                  key={i}
                  className={cn(
                    'border-b border-notion-border dark:border-dark-border last:border-0 hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover transition-colors',
                    selected.has(i) && 'bg-info-bg dark:bg-primary-900/20'
                  )}
                >
                  {selectable && (
                    <td className="w-10 px-4 py-3">
                      <Checkbox checked={selected.has(i)} onChange={() => toggleRow(i)} />
                    </td>
                  )}
                  {columns.map(col => (
                    <td key={String(col.key)} className="px-4 py-3 text-notion-text dark:text-dark-text">
                      {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-notion-border dark:border-dark-border bg-notion-bg-secondary dark:bg-dark-bg-secondary">
          <span className="text-xs text-notion-text-secondary dark:text-dark-text-secondary">
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, sorted.length)} of {sorted.length}
          </span>
          <div className="flex gap-1">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="px-3 py-1 text-xs border border-notion-border dark:border-dark-border rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover disabled:opacity-40 disabled:cursor-not-allowed text-notion-text dark:text-dark-text"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={cn(
                  'px-3 py-1 text-xs border rounded',
                  p === page
                    ? 'bg-primary-500 border-primary-500 text-white'
                    : 'border-notion-border dark:border-dark-border hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover text-notion-text dark:text-dark-text'
                )}
              >
                {p}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className="px-3 py-1 text-xs border border-notion-border dark:border-dark-border rounded hover:bg-notion-bg-hover dark:hover:bg-dark-bg-hover disabled:opacity-40 disabled:cursor-not-allowed text-notion-text dark:text-dark-text"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
