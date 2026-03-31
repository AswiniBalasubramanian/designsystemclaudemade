export function TaskGauge({ percentage = 88 }: { percentage?: number }) {
  const radius = 58
  const strokeWidth = 10
  const circumference = Math.PI * radius
  const offset = circumference * (1 - percentage / 100)
  const size = 150

  return (
    <div className="relative flex flex-col items-center">
      <svg
        width={size}
        height={size / 2 + 10}
        viewBox={`0 0 ${size} ${size / 2 + 10}`}
        className="overflow-visible"
      >
        {/* Background arc */}
        <circle
          cx={size / 2}
          cy={size / 2 + 5}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference / 2}
          transform={`rotate(180 ${size / 2} ${size / 2 + 5})`}
        />
        {/* Filled arc */}
        <circle
          cx={size / 2}
          cy={size / 2 + 5}
          r={radius}
          fill="none"
          stroke="url(#gaugeGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference / 2 + offset / 2}
          transform={`rotate(180 ${size / 2} ${size / 2 + 5})`}
        />
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
      </svg>
      {/* Center percentage */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
        <span className="text-2xl font-bold text-white">{percentage}%</span>
      </div>
      {/* Labels */}
      <div className="flex justify-between w-full mt-1 px-1">
        <span className="text-[10px] text-white/40">0%</span>
        <span className="text-[10px] text-white/40">100%</span>
      </div>
    </div>
  )
}
