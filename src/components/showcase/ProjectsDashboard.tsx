import { useState } from 'react'

// ─── Data ─────────────────────────────────────────────────────────────────────

const KPI_CARDS = [
  { label: 'Total Projects',  value: '12',     delta: '+2 this month', positive: true,  icon: '📁', sub: 'across all teams' },
  { label: 'Active Sprints',  value: '5',      delta: 'in progress',   positive: true,  icon: '⚡', sub: 'current cycle'   },
  { label: 'Open Issues',     value: '48',     delta: '-12%',          positive: true,  icon: '🐛', sub: 'vs last sprint'  },
  { label: 'Team Velocity',   value: '84 pts', delta: '+18%',          positive: true,  icon: '📈', sub: 'story points'    },
]

type Status = 'Active' | 'Planning' | 'On Hold' | 'Completed'

interface Project {
  id: string
  name: string
  description: string
  status: Status
  progress: number
  dueDate: string
  daysLeft: number
  members: string[]
  openTasks: number
  totalTasks: number
  color: string
}

const PROJECTS: Project[] = [
  { id: 'p1', name: 'Nova Platform',    description: 'Next-gen SaaS infrastructure with multi-tenant architecture and real-time sync.',  status: 'Active',    progress: 72, dueDate: 'Apr 15', daysLeft: 16,  members: ['AM','JL','KR','TS'],        openTasks: 14, totalTasks: 38, color: '#3b82f6' },
  { id: 'p2', name: 'Atlas API',        description: 'RESTful & GraphQL gateway layer with rate limiting, auth middleware, and versioning.', status: 'Active',    progress: 58, dueDate: 'May 2',  daysLeft: 33,  members: ['RB','NP','CW'],             openTasks: 21, totalTasks: 45, color: '#8b5cf6' },
  { id: 'p3', name: 'Orbit UI',         description: 'Component design system with accessibility-first tokens and Storybook integration.', status: 'Active',    progress: 89, dueDate: 'Apr 5',  daysLeft: 6,   members: ['LM','JD','AK','RS','PO'],   openTasks: 5,  totalTasks: 52, color: '#06b6d4' },
  { id: 'p4', name: 'Prism Analytics',  description: 'Self-serve BI dashboards with streaming data pipelines and AI-powered insights.',   status: 'Planning',  progress: 23, dueDate: 'Jun 20', daysLeft: 82,  members: ['VH','BN'],                  openTasks: 8,  totalTasks: 18, color: '#0ea5e9' },
  { id: 'p5', name: 'Nexus CRM',        description: 'Customer relationship management with deal tracking, sequences, and integrations.',  status: 'On Hold',   progress: 41, dueDate: 'Jul 1',  daysLeft: 93,  members: ['FC','MW','DL','YK'],        openTasks: 9,  totalTasks: 30, color: '#6366f1' },
  { id: 'p6', name: 'Beacon Mobile',    description: 'Cross-platform React Native app with offline-first sync and push notifications.',   status: 'Completed', progress: 100,dueDate: 'Mar 28', daysLeft: -2,  members: ['ZP','AS','TG'],             openTasks: 0,  totalTasks: 67, color: '#10b981' },
]

const ACTIVITY = [
  { type: 'commit',   color: 'bg-blue-500',    label: 'Pushed 3 commits to',   target: 'nova/main',           time: '2m ago',  author: 'AM' },
  { type: 'pr',       color: 'bg-violet-500',  label: 'Merged PR #248 in',      target: 'Atlas API',           time: '18m ago', author: 'RB' },
  { type: 'issue',    color: 'bg-emerald-500', label: 'Closed issue #412 in',   target: 'Orbit UI',            time: '1h ago',  author: 'LM' },
  { type: 'sprint',   color: 'bg-sky-500',     label: 'Started Sprint 12 for',  target: 'Nova Platform',       time: '2h ago',  author: 'AM' },
  { type: 'member',   color: 'bg-amber-500',   label: 'Added to team:',         target: 'Prism Analytics',     time: '3h ago',  author: 'VH' },
  { type: 'comment',  color: 'bg-pink-500',    label: 'Commented on issue #88', target: 'Nexus CRM',           time: '5h ago',  author: 'FC' },
  { type: 'deploy',   color: 'bg-indigo-500',  label: 'Deployed v2.4.1 of',     target: 'Orbit UI',            time: '6h ago',  author: 'JD' },
  { type: 'review',   color: 'bg-orange-500',  label: 'Requested review on',    target: 'Atlas API PR #251',   time: '8h ago',  author: 'NP' },
]

type Priority = 'High' | 'Medium' | 'Low'
type BoardStatus = 'todo' | 'in-progress' | 'in-review' | 'done'

interface Task {
  id: string; title: string; project: string; projectColor: string; priority: Priority; assignee: string; status: BoardStatus
}

const TASKS: Task[] = [
  { id: 't1',  title: 'Set up CI/CD pipeline',          project: 'Nova',    projectColor: '#3b82f6', priority: 'High',   assignee: 'AM', status: 'todo'        },
  { id: 't2',  title: 'Design token audit',             project: 'Orbit',   projectColor: '#06b6d4', priority: 'Medium', assignee: 'LM', status: 'todo'        },
  { id: 't3',  title: 'Rate limiter middleware',        project: 'Atlas',   projectColor: '#8b5cf6', priority: 'High',   assignee: 'RB', status: 'todo'        },
  { id: 't4',  title: 'Mobile push notifications',      project: 'Beacon',  projectColor: '#10b981', priority: 'Low',    assignee: 'ZP', status: 'todo'        },
  { id: 't5',  title: 'Auth token refresh flow',        project: 'Nova',    projectColor: '#3b82f6', priority: 'High',   assignee: 'JL', status: 'in-progress' },
  { id: 't6',  title: 'Dashboard streaming charts',     project: 'Prism',   projectColor: '#0ea5e9', priority: 'High',   assignee: 'VH', status: 'in-progress' },
  { id: 't7',  title: 'Accessible modal component',     project: 'Orbit',   projectColor: '#06b6d4', priority: 'Medium', assignee: 'AK', status: 'in-progress' },
  { id: 't8',  title: 'Deal pipeline drag & drop',      project: 'Nexus',   projectColor: '#6366f1', priority: 'Medium', assignee: 'MW', status: 'in-progress' },
  { id: 't9',  title: 'PR: GraphQL resolvers',          project: 'Atlas',   projectColor: '#8b5cf6', priority: 'High',   assignee: 'NP', status: 'in-review'   },
  { id: 't10', title: 'PR: Token theming system',       project: 'Orbit',   projectColor: '#06b6d4', priority: 'Medium', assignee: 'RS', status: 'in-review'   },
  { id: 't11', title: 'PR: User onboarding flow',       project: 'Nova',    projectColor: '#3b82f6', priority: 'Low',    assignee: 'TS', status: 'in-review'   },
  { id: 't12', title: 'Multi-tenant DB schema',         project: 'Nova',    projectColor: '#3b82f6', priority: 'High',   assignee: 'KR', status: 'done'        },
  { id: 't13', title: 'Storybook 7 upgrade',            project: 'Orbit',   projectColor: '#06b6d4', priority: 'Low',    assignee: 'JD', status: 'done'        },
  { id: 't14', title: 'API versioning strategy',        project: 'Atlas',   projectColor: '#8b5cf6', priority: 'Medium', assignee: 'CW', status: 'done'        },
  { id: 't15', title: 'Offline sync engine',            project: 'Beacon',  projectColor: '#10b981', priority: 'High',   assignee: 'AS', status: 'done'        },
]

const BOARD_COLS: { key: BoardStatus; label: string; dotColor: string }[] = [
  { key: 'todo',        label: 'To Do',      dotColor: 'bg-slate-500' },
  { key: 'in-progress', label: 'In Progress',dotColor: 'bg-blue-500'  },
  { key: 'in-review',   label: 'In Review',  dotColor: 'bg-amber-400' },
  { key: 'done',        label: 'Done',        dotColor: 'bg-emerald-500' },
]

const NAV_ITEMS = [
  { icon: '⊞',  label: 'Dashboard', active: false },
  { icon: '📁', label: 'Projects',   active: true  },
  { icon: '✓',  label: 'Tasks',      active: false },
  { icon: '👥', label: 'Team',       active: false },
  { icon: '📊', label: 'Analytics',  active: false },
  { icon: '⚙️', label: 'Settings',   active: false },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<Status, string> = {
  Active:    'bg-blue-900/50 text-blue-300 border-blue-700/40',
  Planning:  'bg-amber-900/40 text-amber-300 border-amber-700/40',
  'On Hold': 'bg-slate-700/50 text-slate-400 border-slate-600/40',
  Completed: 'bg-emerald-900/40 text-emerald-300 border-emerald-700/40',
}

const PRIORITY_STYLES: Record<Priority, string> = {
  High:   'bg-red-900/40 text-red-400',
  Medium: 'bg-amber-900/40 text-amber-400',
  Low:    'bg-slate-700/50 text-slate-400',
}

function Avatar({ initials, color = '#2563eb', size = 'sm' }: { initials: string; color?: string; size?: 'sm' | 'xs' }) {
  const dim = size === 'xs' ? 'w-5 h-5 text-[9px]' : 'w-6 h-6 text-[10px]'
  return (
    <div
      className={`${dim} rounded-full flex items-center justify-center font-semibold text-white ring-1 ring-slate-900 shrink-0`}
      style={{ background: color }}
    >
      {initials}
    </div>
  )
}

function AvatarStack({ members, max = 4 }: { members: string[]; max?: number }) {
  const shown = members.slice(0, max)
  const extra = members.length - max
  const colors = ['#3b82f6','#8b5cf6','#06b6d4','#10b981','#f59e0b','#ef4444','#6366f1','#0ea5e9']
  return (
    <div className="flex items-center -space-x-1.5">
      {shown.map((m, i) => <Avatar key={m} initials={m} color={colors[i % colors.length]} />)}
      {extra > 0 && (
        <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[10px] text-slate-300 font-semibold ring-1 ring-slate-900">
          +{extra}
        </div>
      )}
    </div>
  )
}

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
      <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, background: color }} />
    </div>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <aside className="w-[72px] bg-[#050a17] flex flex-col items-center py-4 gap-1 border-r border-slate-800/70 shrink-0">
      <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-sm mb-4 shadow-lg shadow-blue-900/50">
        P
      </div>
      {NAV_ITEMS.map(({ icon, label, active }) => (
        <button
          key={label}
          title={label}
          className={`w-full flex flex-col items-center py-3 relative transition-colors ${
            active
              ? 'text-white bg-[#0f2347] border-l-2 border-blue-500'
              : 'text-slate-600 hover:text-slate-300 hover:bg-slate-800/40'
          }`}
        >
          <span className="text-base leading-none">{icon}</span>
        </button>
      ))}
      <div className="mt-auto flex flex-col items-center gap-1 pt-2 border-t border-slate-800/60 w-full">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-[11px] font-semibold">
          A
        </div>
      </div>
    </aside>
  )
}

function TopNav({ search, onSearch }: { search: string; onSearch: (v: string) => void }) {
  return (
    <div className="flex flex-col border-b border-slate-800/70 bg-[#080d1e] shrink-0">
      {/* Breadcrumb */}
      <div className="h-11 flex items-center justify-between px-5 border-b border-slate-800/40">
        <nav className="flex items-center gap-1.5 text-xs text-slate-500">
          <span className="hover:text-slate-300 cursor-pointer transition-colors">Workspace</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span className="text-blue-400 font-semibold">Projects</span>
        </nav>
        <div className="flex items-center gap-2.5">
          <button className="w-7 h-7 flex items-center justify-center text-slate-500 hover:text-slate-300 transition-colors rounded-lg hover:bg-slate-800">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          </button>
          <div className="flex items-center gap-2 pl-2.5 border-l border-slate-800">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-[10px] font-semibold">A</div>
            <span className="text-xs text-slate-300 font-medium">Alex Morgan</span>
            <svg className="w-3 h-3 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="h-11 flex items-center justify-between px-5">
        <h1 className="text-sm font-semibold text-white">
          All Projects <span className="text-slate-500 font-normal">(12)</span>
        </h1>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 h-7 px-2.5 rounded-lg bg-slate-800/80 border border-slate-700/60">
            <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input
              value={search}
              onChange={e => onSearch(e.target.value)}
              placeholder="Search projects…"
              className="bg-transparent text-xs text-slate-300 placeholder-slate-600 outline-none w-36"
            />
          </div>
          <button className="h-7 px-2.5 flex items-center gap-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-400 text-xs hover:bg-slate-700/60 transition-colors">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
            Filter
          </button>
          <button className="h-7 px-3 flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-lg shadow-blue-900/30">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            New Project
          </button>
        </div>
      </div>
    </div>
  )
}

function KpiCard({ label, value, delta, positive, icon, sub }: typeof KPI_CARDS[0]) {
  return (
    <div className="bg-[#0c1528] border border-slate-800/70 rounded-xl p-4 flex flex-col gap-3 hover:border-blue-800/40 transition-colors group">
      <div className="flex items-start justify-between">
        <div className="w-9 h-9 rounded-lg bg-blue-900/30 flex items-center justify-center text-base group-hover:bg-blue-900/50 transition-colors">
          {icon}
        </div>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${positive ? 'bg-emerald-900/40 text-emerald-400' : 'bg-red-900/40 text-red-400'}`}>
          {delta}
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold text-white tabular-nums">{value}</p>
        <p className="text-xs text-slate-500 mt-0.5">{label} <span className="text-slate-700">· {sub}</span></p>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-[#0c1528] border border-slate-800/70 rounded-xl p-4 flex flex-col gap-3 hover:border-slate-700/70 transition-colors group relative overflow-hidden">
      {/* color accent left border */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-xl" style={{ background: project.color }} />

      <div className="flex items-start justify-between pl-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold text-white truncate">{project.name}</h3>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_STYLES[project.status]}`}>
              {project.status}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 line-clamp-1">{project.description}</p>
        </div>
        <button className="text-slate-700 hover:text-slate-400 transition-colors ml-2 shrink-0 opacity-0 group-hover:opacity-100">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" /></svg>
        </button>
      </div>

      <div className="pl-2">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-slate-500">Progress</span>
          <span className="text-xs font-semibold text-slate-300">{project.progress}%</span>
        </div>
        <ProgressBar value={project.progress} color={project.color} />
      </div>

      <div className="flex items-center justify-between pl-2">
        <AvatarStack members={project.members} />
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            {project.openTasks}/{project.totalTasks}
          </span>
          <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md ${project.daysLeft < 0 ? 'bg-red-900/30 text-red-400' : project.daysLeft <= 7 ? 'bg-amber-900/30 text-amber-400' : 'bg-slate-800 text-slate-400'}`}>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            {project.daysLeft < 0 ? `${Math.abs(project.daysLeft)}d overdue` : project.daysLeft === 0 ? 'Due today' : `${project.dueDate}`}
          </span>
        </div>
      </div>
    </div>
  )
}

function ActivityFeed() {
  return (
    <div className="bg-[#0c1528] border border-slate-800/70 rounded-xl p-4 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
        <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View all</button>
      </div>
      <div className="space-y-3 overflow-y-auto flex-1">
        {ACTIVITY.map((item, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <div className="flex flex-col items-center shrink-0">
              <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${item.color}`} />
              {i < ACTIVITY.length - 1 && <div className="w-px flex-1 bg-slate-800 mt-1 min-h-[16px]" />}
            </div>
            <div className="flex-1 min-w-0 pb-1">
              <p className="text-xs text-slate-300 leading-relaxed">
                <span className="font-medium">{item.label}</span>{' '}
                <span className="text-blue-400">{item.target}</span>
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Avatar initials={item.author} size="xs" />
                <span className="text-[10px] text-slate-600">{item.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TaskCard({ task }: { task: Task }) {
  return (
    <div className="bg-[#0c1528] border border-slate-800/60 rounded-lg p-3 hover:border-slate-700/60 transition-colors group cursor-grab active:cursor-grabbing">
      <p className="text-xs text-slate-200 font-medium leading-relaxed mb-2">{task.title}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span
            className="text-[10px] font-semibold px-1.5 py-0.5 rounded text-white"
            style={{ background: task.projectColor + '40', color: task.projectColor }}
          >
            {task.project}
          </span>
          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${PRIORITY_STYLES[task.priority]}`}>
            {task.priority}
          </span>
        </div>
        <Avatar initials={task.assignee} size="xs" />
      </div>
    </div>
  )
}

function SprintBoard() {
  return (
    <div className="bg-[#0c1528] border border-slate-800/70 rounded-xl overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-800/70 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-white">Sprint Board</h2>
          <p className="text-xs text-slate-500 mt-0.5">Sprint 12 · Mar 24 – Apr 7</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">15 tasks</span>
          <button className="h-6 px-2.5 rounded-md bg-slate-800 border border-slate-700/60 text-xs text-slate-300 hover:bg-slate-700 transition-colors">
            Sprint Settings
          </button>
        </div>
      </div>
      <div className="p-4 grid grid-cols-4 gap-3">
        {BOARD_COLS.map(col => {
          const colTasks = TASKS.filter(t => t.status === col.key)
          return (
            <div key={col.key} className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                <span className="text-xs font-semibold text-slate-300">{col.label}</span>
                <span className="ml-auto text-[10px] font-semibold bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded-full">
                  {colTasks.length}
                </span>
              </div>
              <div className="space-y-2">
                {colTasks.map(t => <TaskCard key={t.id} task={t} />)}
              </div>
              <button className="w-full mt-1 h-7 flex items-center justify-center gap-1 rounded-lg border border-dashed border-slate-700/60 text-xs text-slate-600 hover:text-slate-400 hover:border-slate-600 transition-colors">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                Add task
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Main ──────────────────────────────────────────────────────────────────────

export default function ProjectsDashboard() {
  const [search, setSearch] = useState('')

  const filtered = PROJECTS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex h-screen bg-[#070c1a] text-white overflow-hidden font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav search={search} onSearch={setSearch} />

        <main className="flex-1 overflow-y-auto p-5 space-y-5">

          {/* KPI row */}
          <div className="grid grid-cols-4 gap-4">
            {KPI_CARDS.map(k => <KpiCard key={k.label} {...k} />)}
          </div>

          {/* Projects grid + Activity feed */}
          <div className="grid grid-cols-3 gap-4">
            {/* Project cards — 2/3 width */}
            <div className="col-span-2">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-white">Projects</h2>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <button className="px-2 py-1 rounded-md bg-blue-900/30 text-blue-400 border border-blue-800/30 font-medium">Cards</button>
                  <button className="px-2 py-1 rounded-md hover:bg-slate-800 transition-colors">List</button>
                  <button className="px-2 py-1 rounded-md hover:bg-slate-800 transition-colors">Timeline</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
                {filtered.length === 0 && (
                  <div className="col-span-2 flex flex-col items-center justify-center py-16 text-slate-600">
                    <span className="text-3xl mb-2">🔍</span>
                    <p className="text-sm">No projects match "{search}"</p>
                  </div>
                )}
              </div>
            </div>

            {/* Activity feed — 1/3 width */}
            <ActivityFeed />
          </div>

          {/* Sprint board */}
          <SprintBoard />

        </main>

        {/* Bottom accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-700 via-blue-500 to-sky-400 shrink-0" />
      </div>
    </div>
  )
}
