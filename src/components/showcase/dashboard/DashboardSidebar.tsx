import {
  Search, LayoutDashboard, Table2, Bell, Calendar,
  FileText, Settings, HelpCircle, ChevronDown, Plus,
  MessageCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Table2, label: 'Tables' },
  { icon: Bell, label: 'Notifications' },
  { icon: Calendar, label: 'Calendar', badge: true },
]

const prefItems = [
  { icon: FileText, label: 'Reports' },
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help Center' },
]

export function DashboardSidebar() {
  return (
    <div className="relative w-[200px] flex-shrink-0 border-r border-white/[0.06] flex flex-col py-4">
      {/* Brand */}
      <div className="px-4 mb-4 flex items-center gap-1.5">
        <Plus size={14} className="text-white/60" />
        <span className="text-sm font-semibold text-white">NeuraFlow</span>
      </div>

      {/* Search */}
      <div className="px-3 mb-4">
        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08]">
          <Search size={13} className="text-emerald-400/70" />
          <span className="text-xs text-white/30">Search</span>
        </div>
      </div>

      {/* User profile */}
      <div className="px-3 mb-4">
        <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] transition-colors cursor-pointer">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white">
            MS
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-white truncate">Mark Smith</div>
            <div className="text-[10px] text-white/40 truncate">Personal Account</div>
          </div>
          <ChevronDown size={12} className="text-white/30" />
        </div>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-2 space-y-0.5">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              'flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs transition-colors',
              item.active
                ? 'bg-white/[0.08] text-white font-medium'
                : 'text-white/50 hover:bg-white/[0.04] hover:text-white/70'
            )}
          >
            <item.icon size={15} />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && (
              <span className="w-4 h-4 rounded-full bg-blue-500 text-[9px] text-white flex items-center justify-center font-medium">
                3
              </span>
            )}
          </button>
        ))}

        {/* Preference section */}
        <div className="pt-4 pb-1">
          <span className="px-2.5 text-[10px] uppercase tracking-wider text-white/25 font-semibold">
            Preference
          </span>
        </div>
        {prefItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-xs text-white/50 hover:bg-white/[0.04] hover:text-white/70 transition-colors"
          >
            <item.icon size={15} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Floating pills */}
      <div className="absolute -left-3 top-[55%] flex flex-col gap-2">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500 text-white text-[11px] font-medium shadow-lg">
          <Calendar size={12} />
          Calendar
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500 text-white text-[11px] font-medium shadow-lg">
          <MessageCircle size={12} />
          Chat
        </div>
      </div>
    </div>
  )
}
