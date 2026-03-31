import { DashboardHero } from './dashboard/DashboardHero'
import { DashboardMockup } from './dashboard/DashboardMockup'

export default function DashboardShowcase() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white overflow-x-hidden">
      <DashboardHero />
      <DashboardMockup />
    </div>
  )
}
