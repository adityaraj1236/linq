import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export function ActivityFeed() {
  return (
    <Card className="p-6">
      <h2 className="text-sm font-medium mb-4">
        Recent Activity
      </h2>

      <div className="space-y-4 text-sm">
        <div>
          <p className="font-medium">AI generated LinkedIn draft</p>
          <p className="text-neutral-500 text-xs">2 minutes ago</p>
        </div>

        <Separator />

        <div>
          <p className="font-medium">Instagram post approved</p>
          <p className="text-neutral-500 text-xs">10 minutes ago</p>
        </div>

        <Separator />

        <div>
          <p className="font-medium">Workflow published</p>
          <p className="text-neutral-500 text-xs">1 hour ago</p>
        </div>

        <Separator />

        <div>
          <p className="font-medium">Content scheduled for YouTube</p>
          <p className="text-neutral-500 text-xs">Today</p>
        </div>
      </div>
    </Card>
  )
}