"use client"

export function NodePalette() {
  const nodes = [
    "Trigger",
    "Core LLM",
    "Instagram",
    "LinkedIn",
    "X",
    "Facebook",
    "WhatsApp",
    "YouTube",
  ]

  const onDragStart = (
    event: React.DragEvent,
    nodeType: string
  ) => {
    event.dataTransfer.setData(
      "application/reactflow",
      nodeType
    )
    event.dataTransfer.effectAllowed = "move"
  }

  return (
    <div className="p-4 space-y-3 bg-neutral-50 h-full border-r">
      <h2 className="text-sm font-semibold text-neutral-600 mb-2">
        Workflow Nodes
      </h2>

      {nodes.map((node) => (
        <div
          key={node}
          onDragStart={(e) => onDragStart(e, node)}
          draggable
          className="border rounded-md px-3 py-2 text-sm cursor-grab bg-white hover:bg-neutral-100 transition shadow-sm"
        >
          {node}
        </div>
      ))}
    </div>
  )
}