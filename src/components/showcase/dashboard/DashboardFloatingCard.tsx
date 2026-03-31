import { CheckCircle, ArrowRight, Calendar, MessageCircle, Bell } from 'lucide-react'

export function DashboardFloatingCard() {
  return (
    <div className="flex flex-col gap-3 w-[220px] flex-shrink-0">
      {/* Top icon row */}
      <div className="flex items-center justify-end gap-2">
        <button className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/[0.1] transition-colors">
          <Calendar size={14} />
        </button>
        <button className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/[0.1] transition-colors">
          <MessageCircle size={14} />
        </button>
        <button className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/[0.1] transition-colors">
          <Bell size={14} />
        </button>
      </div>

      {/* New task card */}
      <div className="backdrop-blur-lg bg-white/[0.06] border border-white/[0.1] rounded-xl p-4 animate-float shadow-glass">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] text-white/40 uppercase tracking-wider">New task</span>
          <ArrowRight size={14} className="text-white/30" />
        </div>
        <p className="text-sm text-white/90 font-medium leading-snug mb-3">
          Analyze, customize, and understand search queries
        </p>
        <div className="flex gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-400 text-[11px] border border-blue-500/20">
            Development
          </span>
          <span className="px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-400 text-[11px] border border-purple-500/20">
            Research
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-emerald-400">
          <CheckCircle size={14} />
          <span className="text-sm font-medium">99%</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-3 text-[11px] text-white/40 px-1">
        <span className="flex items-center gap-1">
          <span className="text-blue-400">13h</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="text-blue-400">6</span>
        </span>
      </div>
    </div>
  )
}
