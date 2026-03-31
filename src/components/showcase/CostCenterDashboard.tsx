import { useState } from 'react'

// ─── Data ────────────────────────────────────────────────────────────────────

const KPI_CARDS = [
  { label: 'Total Budget',     value: '$4,820,000', delta: '+12%',  positive: true,  icon: '💰', sub: 'FY 2026' },
  { label: 'Allocated',        value: '$3,241,500', delta: '67.2%', positive: true,  icon: '📊', sub: 'of total' },
  { label: 'Remaining',        value: '$1,578,500', delta: '-8%',   positive: false, icon: '💡', sub: 'unallocated' },
  { label: 'Cost Centers',     value: '20',         delta: '+3',    positive: true,  icon: '🏢', sub: 'active units' },
]

const HIERARCHY = [
  {
    id: 'cc-001', code: 'CC-001', name: 'Engineering',
    budget: 1_200_000, spent: 870_000, headcount: 42,
    children: [
      { id: 'cc-011', code: 'CC-011', name: 'Frontend', budget: 400_000, spent: 310_000, headcount: 14 },
      { id: 'cc-012', code: 'CC-012', name: 'Backend',  budget: 500_000, spent: 380_000, headcount: 18 },
      { id: 'cc-013', code: 'CC-013', name: 'DevOps',   budget: 300_000, spent: 180_000, headcount: 10 },
    ],
  },
  {
    id: 'cc-002', code: 'CC-002', name: 'Sales & Revenue',
    budget: 950_000, spent: 720_000, headcount: 31,
    children: [
      { id: 'cc-021', code: 'CC-021', name: 'SMB Sales',       budget: 400_000, spent: 290_000, headcount: 13 },
      { id: 'cc-022', code: 'CC-022', name: 'Enterprise Sales', budget: 550_000, spent: 430_000, headcount: 18 },
    ],
  },
  {
    id: 'cc-003', code: 'CC-003', name: 'Marketing',
    budget: 680_000, spent: 510_000, headcount: 18,
    children: [
      { id: 'cc-031', code: 'CC-031', name: 'Demand Gen',   budget: 280_000, spent: 210_000, headcount: 7 },
      { id: 'cc-032', code: 'CC-032', name: 'Brand',        budget: 220_000, spent: 170_000, headcount: 6 },
      { id: 'cc-033', code: 'CC-033', name: 'Product Mktg', budget: 180_000, spent: 130_000, headcount: 5 },
    ],
  },
  {
    id: 'cc-004', code: 'CC-004', name: 'Customer Success',
    budget: 520_000, spent: 390_000, headcount: 16,
    children: [
      { id: 'cc-041', code: 'CC-041', name: 'Onboarding', budget: 200_000, spent: 155_000, headcount: 6 },
      { id: 'cc-042', code: 'CC-042', name: 'Support',    budget: 320_000, spent: 235_000, headcount: 10 },
    ],
  },
  {
    id: 'cc-005', code: 'CC-005', name: 'Finance & Legal',
    budget: 470_000, spent: 310_000, headcount: 12,
    children: [],
  },
]

const NAV_ICONS = [
  { icon: '🤝', label: 'CRM',         active: false },
  { icon: '📁', label: 'Projects',    active: false },
  { icon: '🎫', label: 'Ticketing',   active: false },
  { icon: '💳', label: 'Finance',     active: true  },
  { icon: '🔑', label: 'OKRs',        active: false },
  { icon: '⚙️', label: 'Workflow',    active: false },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

const fmt = (n: number) =>
  n >= 1_000_000
    ? `$${(n / 1_000_000).toFixed(2)}M`
    : `$${(n / 1_000).toFixed(0)}K`

const pct = (spent: number, budget: number) =>
  Math.round((spent / budget) * 100)

function SpendBar({ spent, budget }: { spent: number; budget: number }) {
  const p = pct(spent, budget)
  const color = p > 90 ? '#ef4444' : p > 70 ? '#f59e0b' : '#2563eb'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <div style={{ width: `${p}%`, background: color }} className="h-full rounded-full transition-all" />
      </div>
      <span className="text-xs tabular-nums text-slate-400 w-8 text-right">{p}%</span>
    </div>
  )
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <aside className="w-[72px] bg-[#060d1f] flex flex-col items-center py-4 gap-1 border-r border-slate-800 shrink-0">
      {/* Logo */}
      <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-sm mb-4 shadow-lg shadow-blue-900/40">
        K
      </div>
      {NAV_ICONS.map(({ icon, label, active }) => (
        <button
          key={label}
          title={label}
          className={`
            w-full flex flex-col items-center py-3 gap-0.5 relative text-xs transition-colors
            ${active
              ? 'text-white bg-[#0f2a5e] border-l-2 border-blue-500'
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'}
          `}
        >
          <span className="text-base">{icon}</span>
        </button>
      ))}
      <div className="mt-auto">
        <button title="More" className="w-full flex flex-col items-center py-3 text-slate-600 hover:text-slate-400">
          <span className="text-base">⠿</span>
        </button>
      </div>
    </aside>
  )
}

function TopNav({ search, onSearch }: { search: string; onSearch: (v: string) => void }) {
  return (
    <div className="flex flex-col border-b border-slate-800 bg-[#080f20]">
      {/* Breadcrumb row */}
      <div className="h-12 flex items-center justify-between px-6 border-b border-slate-800/60">
        <nav className="flex items-center gap-1.5 text-xs text-slate-500">
          <span>Finance</span>
          <span>/</span>
          <span>Cost Management</span>
          <span>/</span>
          <span className="text-blue-400 font-semibold">Cost Center Hierarchy</span>
        </nav>
        <div className="flex items-center gap-3">
          <button className="w-7 h-7 flex items-center justify-center text-slate-500 hover:text-slate-300 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          </button>
          <button className="w-7 h-7 flex items-center justify-center text-slate-500 hover:text-slate-300 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          </button>
          <div className="flex items-center gap-2 pl-3 border-l border-slate-800">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-semibold shadow-sm">L</div>
            <span className="text-xs text-slate-300 font-medium">Lena Aravind</span>
            <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>
      </div>

      {/* Actions row */}
      <div className="h-12 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-semibold text-white">Hierarchy&nbsp;
            <span className="text-slate-400 font-normal">(20)</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 h-8 px-3 rounded-lg bg-slate-800 border border-slate-700">
            <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input
              value={search}
              onChange={e => onSearch(e.target.value)}
              placeholder="Search cost centers…"
              className="bg-transparent text-xs text-slate-300 placeholder-slate-500 outline-none w-44"
            />
          </div>
          <button className="h-8 px-3 flex items-center gap-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs hover:bg-slate-700 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
            Filter
          </button>
          <button className="h-8 px-4 flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-lg shadow-blue-900/30">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            New
          </button>
        </div>
      </div>
    </div>
  )
}

function KpiCard({ label, value, delta, positive, icon, sub }: typeof KPI_CARDS[0]) {
  return (
    <div className="bg-[#0d1b36] border border-slate-800 rounded-xl p-4 flex flex-col gap-3 hover:border-blue-800/50 transition-colors group">
      <div className="flex items-start justify-between">
        <div className="w-9 h-9 rounded-lg bg-blue-900/40 flex items-center justify-center text-base group-hover:bg-blue-900/60 transition-colors">
          {icon}
        </div>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${positive ? 'bg-emerald-900/40 text-emerald-400' : 'bg-red-900/40 text-red-400'}`}>
          {delta}
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold text-white tabular-nums">{value}</p>
        <p className="text-xs text-slate-400 mt-0.5">{label} <span className="text-slate-600">· {sub}</span></p>
      </div>
    </div>
  )
}

function SpendDonut({ spent, budget }: { spent: number; budget: number }) {
  const p = pct(spent, budget)
  const r = 28, cx = 36, cy = 36
  const circ = 2 * Math.PI * r
  const dash = (p / 100) * circ
  return (
    <svg width="72" height="72" viewBox="0 0 72 72">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e293b" strokeWidth="8" />
      <circle
        cx={cx} cy={cy} r={r} fill="none"
        stroke={p > 90 ? '#ef4444' : p > 70 ? '#f59e0b' : '#2563eb'}
        strokeWidth="8"
        strokeDasharray={`${dash} ${circ - dash}`}
        strokeDashoffset={circ * 0.25}
        strokeLinecap="round"
      />
      <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="11" fontWeight="700">
        {p}%
      </text>
    </svg>
  )
}

interface CostCenter {
  id: string; code: string; name: string; budget: number; spent: number; headcount: number;
  children?: Omit<CostCenter, 'children'>[]
}

function HierarchyRow({ node, depth = 0, expanded, onToggle }: {
  node: CostCenter; depth?: number; expanded: Set<string>; onToggle: (id: string) => void
}) {
  const hasChildren = node.children && node.children.length > 0
  const isOpen = expanded.has(node.id)
  const remaining = node.budget - node.spent
  const p = pct(node.spent, node.budget)
  const statusColor = p > 90 ? 'text-red-400' : p > 70 ? 'text-amber-400' : 'text-emerald-400'

  return (
    <>
      <tr className={`border-b border-slate-800/60 hover:bg-slate-800/30 transition-colors ${depth === 0 ? 'bg-[#0a1628]/30' : ''}`}>
        <td className="py-3 px-4">
          <div className="flex items-center gap-2" style={{ paddingLeft: depth * 20 }}>
            {hasChildren ? (
              <button
                onClick={() => onToggle(node.id)}
                className="w-5 h-5 flex items-center justify-center rounded text-slate-500 hover:text-blue-400 hover:bg-blue-900/20 transition-colors"
              >
                <svg className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : (
              <div className="w-5 h-5 flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-slate-700" />
              </div>
            )}
            <div>
              <p className={`text-sm font-medium ${depth === 0 ? 'text-white' : 'text-slate-300'}`}>{node.name}</p>
              <p className="text-xs text-slate-500">{node.code}</p>
            </div>
          </div>
        </td>
        <td className="py-3 px-4 text-sm text-slate-300 tabular-nums">{fmt(node.budget)}</td>
        <td className="py-3 px-4 text-sm text-slate-300 tabular-nums">{fmt(node.spent)}</td>
        <td className="py-3 px-4">
          <span className={`text-sm font-medium tabular-nums ${remaining >= 0 ? 'text-slate-300' : 'text-red-400'}`}>
            {fmt(Math.abs(remaining))}
          </span>
        </td>
        <td className="py-3 px-4 min-w-[140px]">
          <SpendBar spent={node.spent} budget={node.budget} />
        </td>
        <td className="py-3 px-4">
          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 ${statusColor}`}>
            {p > 90 ? '⚠ Over' : p > 70 ? '● On Track' : '✓ Good'}
          </span>
        </td>
        <td className="py-3 px-4 text-sm text-slate-400 tabular-nums">{node.headcount}</td>
        <td className="py-3 px-4">
          <button className="text-slate-600 hover:text-blue-400 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
            </svg>
          </button>
        </td>
      </tr>
      {isOpen && node.children?.map(child => (
        <HierarchyRow key={child.id} node={child} depth={depth + 1} expanded={expanded} onToggle={onToggle} />
      ))}
    </>
  )
}

function BudgetOverview() {
  return (
    <div className="bg-[#0d1b36] border border-slate-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-white">Budget Distribution</h3>
          <p className="text-xs text-slate-500 mt-0.5">Spend by department · FY 2026</p>
        </div>
        <select className="text-xs bg-slate-800 border border-slate-700 text-slate-300 rounded-lg px-2 py-1.5 outline-none">
          <option>FY 2026</option>
          <option>Q1 2026</option>
        </select>
      </div>
      <div className="space-y-4">
        {HIERARCHY.map(cc => {
          const p = pct(cc.spent, cc.budget)
          const colors = ['bg-blue-500', 'bg-violet-500', 'bg-sky-500', 'bg-cyan-500', 'bg-indigo-500']
          const idx = HIERARCHY.indexOf(cc)
          return (
            <div key={cc.id}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-300">{cc.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">{fmt(cc.spent)} / {fmt(cc.budget)}</span>
                  <span className="text-xs font-medium text-slate-300 w-8 text-right">{p}%</span>
                </div>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  style={{ width: `${p}%` }}
                  className={`h-full rounded-full ${colors[idx % colors.length]} transition-all`}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function TopSpenders() {
  const all = HIERARCHY.flatMap(cc => cc.children?.length ? cc.children : [cc])
    .sort((a, b) => pct(b.spent, b.budget) - pct(a.spent, a.budget))
    .slice(0, 5)

  return (
    <div className="bg-[#0d1b36] border border-slate-800 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white">Top Utilization</h3>
        <span className="text-xs text-slate-500">by % spent</span>
      </div>
      <div className="space-y-3">
        {all.map((cc, i) => (
          <div key={cc.id} className="flex items-center gap-3">
            <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-500 shrink-0">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-300 truncate">{cc.name}</span>
                <span className="text-xs font-semibold text-white tabular-nums ml-2">{pct(cc.spent, cc.budget)}%</span>
              </div>
              <SpendBar spent={cc.spent} budget={cc.budget} />
            </div>
            <SpendDonut spent={cc.spent} budget={cc.budget} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function CostCenterDashboard() {
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['cc-001', 'cc-002']))

  const toggle = (id: string) =>
    setExpanded(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const filtered = HIERARCHY.filter(cc =>
    cc.name.toLowerCase().includes(search.toLowerCase()) ||
    cc.code.toLowerCase().includes(search.toLowerCase()) ||
    cc.children?.some(c => c.name.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="flex h-screen bg-[#070e1f] text-white overflow-hidden font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav search={search} onSearch={setSearch} />

        <main className="flex-1 overflow-y-auto p-5 space-y-5">

          {/* KPI row */}
          <div className="grid grid-cols-4 gap-4">
            {KPI_CARDS.map(k => <KpiCard key={k.label} {...k} />)}
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <BudgetOverview />
            </div>
            <TopSpenders />
          </div>

          {/* Hierarchy Table */}
          <div className="bg-[#0d1b36] border border-slate-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-white">Cost Center Hierarchy</h2>
                <p className="text-xs text-slate-500 mt-0.5">All departments and sub-units · {filtered.length} top-level groups</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <button className="px-2.5 py-1 rounded-md bg-blue-900/30 text-blue-400 border border-blue-800/40 font-medium">Cards</button>
                <button className="px-2.5 py-1 rounded-md hover:bg-slate-800 transition-colors">Table</button>
                <button className="px-2.5 py-1 rounded-md hover:bg-slate-800 transition-colors">Tree</button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-[#090f22]">
                    {['Cost Center', 'Budget', 'Spent', 'Remaining', 'Utilization', 'Status', 'Headcount', ''].map(h => (
                      <th key={h} className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(cc => (
                    <HierarchyRow key={cc.id} node={cc} expanded={expanded} onToggle={toggle} />
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500">Showing {filtered.length} of {HIERARCHY.length} top-level cost centers</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3].map(p => (
                  <button key={p} className={`w-7 h-7 rounded text-xs ${p === 1 ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-800'}`}>{p}</button>
                ))}
              </div>
            </div>
          </div>

        </main>

        {/* Bottom accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-700 via-blue-500 to-sky-400 shrink-0" />
      </div>
    </div>
  )
}
