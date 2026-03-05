import { KPISection } from "@/components/dashboard/KPISection"
import { ActivityFeed } from "@/components/dashboard/ActivityFeed"
import { Card } from "@/components/ui/card"

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Overview
        </h1>
        <p className="text-sm text-neutral-500 mt-1">
          Monitor publishing performance and team activity.
        </p>
      </div>

      <KPISection />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4">
          <ActivityFeed />
        </div>

        <div className="col-span-8">
          <Card className="p-6">
            <h2 className="text-sm font-medium mb-4">
              Publishing Calendar
            </h2>
            <div className="h-80 border rounded-md flex items-center justify-center text-neutral-400 text-sm">
              Calendar Preview
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}