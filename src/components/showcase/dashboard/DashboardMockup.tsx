import { DashboardSidebar } from './DashboardSidebar'
import { DashboardMain } from './DashboardMain'
import { DashboardFloatingCard } from './DashboardFloatingCard'

export function DashboardMockup() {
  return (
    <div className="relative mx-auto max-w-[1100px] px-6 -mt-24 pb-12">
      <div className="backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-glass overflow-hidden">
        <div className="flex min-h-[480px]">
          <DashboardSidebar />
          <DashboardMain />
          <div className="py-4 pr-4">
            <DashboardFloatingCard />
          </div>
        </div>
      </div>
    </div>
  )
}
