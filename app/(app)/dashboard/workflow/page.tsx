import { WorkflowCanvas } from "@/components/dashboard/WorkflowCanvas"
import { NodePalette } from "@/components/dashboard/NodePalette"
import { NodePropertiesPanel } from "@/components/dashboard/NodePropertiesPanel"

export default function WorkflowPage() {
  return (
    <div className="flex h-[calc(100vh-64px)]">
      <NodePalette />
      <WorkflowCanvas />
      {/* <NodePropertiesPanel /> */}
    </div>
  )
}