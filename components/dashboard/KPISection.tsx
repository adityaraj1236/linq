import { Card } from "@/components/ui/card"

const kpis = [
  { label: "Posts Scheduled", value: "42" },
  { label: "Posts Published (7d)", value: "128" },
  { label: "Pending Approvals", value: "6" },
  { label: "Engagement Rate", value: "4.8%" },
]

export function KPISection() {
  return (
    <div className="grid grid-cols-4 gap-6">
      {kpis.map((kpi) => (
        <Card key={kpi.label} className="p-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">
              {kpi.label}
            </p>
            <p className="text-3xl font-semibold tracking-tight">
              {kpi.value}
            </p>
          </div>
        </Card>
      ))}
    </div>
  )
}