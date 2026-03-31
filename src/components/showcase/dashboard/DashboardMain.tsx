import { Plus, Sparkles, Clock, Users, ExternalLink } from 'lucide-react'
import { TaskGauge } from './TaskGauge'

export function DashboardMain() {
  return (
    <div className="flex-1 p-6 min-w-0">
      {/* Greeting */}
      <div className="mb-6">
        <h2 className="text-lg font-medium text-white/80 mb-1">Hello, Mark</h2>
        <h1 className="text-2xl font-bold text-white">How can I help you today?</h1>
      </div>

      {/* Tag pills */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium border border-blue-500/30 hover:bg-blue-500/30 transition-colors">
          <Plus size={12} />
          Ask AI
        </button>
        <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 text-white/60 text-xs hover:bg-white/[0.04] transition-colors">
          <Sparkles size={12} />
          Management
        </button>
        <button className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 text-white/60 text-xs hover:bg-white/[0.04] transition-colors">
          <Plus size={12} />
          New...
        </button>
      </div>

      {/* Content cards row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Welcome card */}
        <div className="backdrop-blur-lg bg-white/[0.04] border border-white/[0.08] rounded-xl p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-white/40 mb-1">Welcome back,</p>
              <h3 className="text-base font-semibold text-white">Mark Smith</h3>
            </div>
            <button className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/40 hover:bg-white/[0.1] transition-colors">
              <ExternalLink size={12} />
            </button>
          </div>
          <p className="text-xs text-white/50 leading-relaxed mb-4">
            Weekly review and refinement of project prototypes.
          </p>

          {/* Meeting info */}
          <div className="backdrop-blur-sm bg-white/[0.04] border border-white/[0.06] rounded-lg p-3 mb-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Clock size={12} className="text-blue-400" />
              <span className="text-[11px] text-white/70 font-medium">01:30–02:40 pm on Tuesday</span>
            </div>
            <p className="text-[11px] text-white/40 mb-2.5">
              Weekly review and refinement of project prototypes.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Users size={11} className="text-white/30" />
                <span className="text-[10px] text-white/30">5 guests</span>
                {/* Avatar stack */}
                <div className="flex -space-x-1.5 ml-1">
                  {['from-blue-400 to-cyan-400', 'from-purple-400 to-pink-400', 'from-amber-400 to-orange-400'].map((gradient, i) => (
                    <div
                      key={i}
                      className={`w-5 h-5 rounded-full bg-gradient-to-br ${gradient} border-2 border-[#1a1a2e]`}
                    />
                  ))}
                  <div className="w-5 h-5 rounded-full bg-white/10 border-2 border-[#1a1a2e] flex items-center justify-center text-[8px] text-white/50">
                    +2
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium transition-colors">
            Join Meeting
          </button>
        </div>

        {/* Task completion card */}
        <div className="backdrop-blur-lg bg-white/[0.04] border border-white/[0.08] rounded-xl p-5">
          <div className="mb-1">
            <h3 className="text-sm font-semibold text-white">Task completion</h3>
            <p className="text-[11px] text-white/40">From all projects</p>
          </div>
          <div className="flex items-center justify-center py-2">
            <TaskGauge percentage={88} />
          </div>
        </div>
      </div>
    </div>
  )
}
