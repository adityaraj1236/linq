import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export function NodePropertiesPanel() {
  return (
    <div className="w-72 border-l bg-white p-6 space-y-6">
      <h2 className="text-sm font-semibold">Node Settings</h2>

      <div className="space-y-2">
        <label className="text-xs text-neutral-500">Name</label>
        <Input />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm">Enabled</span>
        <Switch />
      </div>

      <Button className="w-full">Save</Button>
    </div>
  )
}