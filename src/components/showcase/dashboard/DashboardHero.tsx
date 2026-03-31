import { Sparkles } from 'lucide-react'

export function DashboardHero() {
  return (
    <div className="relative overflow-hidden pt-10 pb-36">
      {/* Galaxy background layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,_rgba(59,130,246,0.15)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,_rgba(56,189,248,0.08)_0%,_transparent_50%)]" />

      {/* Stars */}
      <div className="absolute inset-0 overflow-hidden">
        {[
          { top: '12%', left: '10%', size: 1.5, opacity: 0.4 },
          { top: '20%', left: '25%', size: 1, opacity: 0.3 },
          { top: '8%', left: '70%', size: 2, opacity: 0.5 },
          { top: '30%', left: '85%', size: 1, opacity: 0.25 },
          { top: '15%', left: '50%', size: 1.5, opacity: 0.35 },
          { top: '25%', left: '40%', size: 1, opacity: 0.2 },
          { top: '5%', left: '60%', size: 1.5, opacity: 0.3 },
          { top: '18%', left: '15%', size: 1, opacity: 0.4 },
          { top: '35%', left: '30%', size: 1.5, opacity: 0.2 },
          { top: '10%', left: '90%', size: 2, opacity: 0.3 },
        ].map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Brand */}
      <div className="relative px-8 mb-8">
        <span className="text-lg font-light tracking-widest text-white/40 italic">zelios</span>
      </div>

      {/* Dotted decorative lines */}
      <div className="absolute top-[45%] left-[30%] w-[40%] h-px border-t border-dashed border-white/[0.08]" />
      <div className="absolute top-[42%] left-[35%] w-[30%] h-px border-t border-dashed border-white/[0.08]" />

      {/* Central glowing icon */}
      <div className="relative flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/20 flex items-center justify-center shadow-glow-blue animate-glow-pulse">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
          </div>
          {/* Small connector dots */}
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            <div className="w-1 h-1 rounded-full bg-blue-400/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400/30" />
            <div className="w-1 h-1 rounded-full bg-blue-400/20" />
          </div>
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            <div className="w-1 h-1 rounded-full bg-blue-400/20" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400/30" />
            <div className="w-1 h-1 rounded-full bg-blue-400/40" />
          </div>
        </div>

        {/* Headings */}
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
          Smart Control
        </h1>
        <p className="text-xl md:text-2xl text-white/50 font-light italic tracking-wide">
          Customized Dashboard
        </p>
      </div>

      {/* Right sparkle decoration */}
      <div className="absolute top-[30%] right-[8%] text-blue-400/30 animate-glow-pulse">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" />
        </svg>
      </div>
    </div>
  )
}
