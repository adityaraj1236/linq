"use client"

import React, { useCallback, useRef } from "react"
import {
  ReactFlow,
  Background,
  Controls,
  addEdge,
  Connection,
  Edge,
  Node,
  useEdgesState,
  useNodesState,
  ReactFlowProvider,
  Handle,
  Position,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"

let id = 0
const getId = () => `node_${id++}`

const modelOptions = ["GPT-4", "GPT-4o-mini", "Claude"]

/* ---------------- CUSTOM NODES ---------------- */

const TriggerNode = ({ id, data }: any) => {
  const [rawText, setRawText] = React.useState("")
  const [userPrompt, setUserPrompt] = React.useState("")
  const [mediaFiles, setMediaFiles] = React.useState<File[]>([])

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    const files = Array.from(e.target.files)
    setMediaFiles(files)
  }

  return (
    <div className="bg-white border rounded-md shadow-sm p-4 w-72">
      <div className="text-xs font-semibold text-neutral-500 mb-2">
        TRIGGER
      </div>

      {/* Raw Text */}
      <textarea
        value={rawText}
        onChange={(e) => setRawText(e.target.value)}
        placeholder="Raw Text"
        className="w-full text-xs border rounded-md p-2 mb-2 bg-neutral-50"
      />

      {/* User Prompt */}
      <textarea
        value={userPrompt}
        onChange={(e) => setUserPrompt(e.target.value)}
        placeholder="User Prompt"
        className="w-full text-xs border rounded-md p-2 mb-3 bg-neutral-50"
      />

      {/* Media Upload */}
      <label className="text-xs text-neutral-500 block mb-1">
        Media Upload
      </label>

      <input
        type="file"
        multiple
        accept="image/*,video/*"
        onChange={handleMediaChange}
        className="w-full text-xs border rounded-md p-2 bg-neutral-50"
      />

      {/* Media Preview */}
      {mediaFiles.length > 0 && (
        <div className="flex gap-2 mt-3 flex-wrap">
          {mediaFiles.map((file, index) => (
            <div
              key={index}
              className="w-12 h-12 bg-neutral-200 rounded-md text-[10px] flex items-center justify-center overflow-hidden"
            >
              {file.type.startsWith("image") ? "IMG" : "VID"}
            </div>
          ))}
        </div>
      )}

      <Handle type="source" position={Position.Right} />
    </div>
  )
}
const CoreLLMNode = ({ data }: any) => (
  <div className="bg-white border rounded-md shadow-sm p-4 w-72">
    <div className="text-xs font-semibold text-neutral-500 mb-2">
      CORE LLM (Master Brain)
    </div>

    <select className="w-full text-xs border rounded-md p-2 mb-3 bg-neutral-50">
      {modelOptions.map((m) => (
        <option key={m}>{m}</option>
      ))}
    </select>

    <div className="text-xs text-neutral-500 mb-1">
      Temperature
    </div>
    <input type="range" min="0" max="1" step="0.1" className="w-full mb-3" />

    <div className="text-xs text-neutral-400">
      Outputs: masterDraft
    </div>

    <Handle type="target" position={Position.Left} />
    <Handle type="source" position={Position.Right} />
  </div>
)

const PlatformNode = ({ data }: any) => (
  <div className="bg-white border rounded-md shadow-sm p-4 w-64">
    <div className="text-xs font-semibold text-neutral-500 mb-2">
      {data.label}
    </div>

    <select className="w-full text-xs border rounded-md p-2 mb-3 bg-neutral-50">
      {modelOptions.map((m) => (
        <option key={m}>{m}</option>
      ))}
    </select>

    <button className="text-xs px-3 py-1 border rounded-md bg-neutral-100 hover:bg-neutral-200 transition mb-2">
      Regenerate
    </button>

    <div className="text-xs text-neutral-400">
      Input: masterDraft → Output: platformDraft
    </div>

    <Handle type="target" position={Position.Left} />
    <Handle type="source" position={Position.Right} />
  </div>
)

/* ---------------- REVIEW NODE ---------------- */

const ReviewNode = ({ id, data }: any) => {
  const { platform } = data

  return (
    <div className="bg-white border rounded-md shadow-sm p-4 w-72">
      <div className="text-xs font-semibold text-neutral-500 mb-2">
        {platform} Review
      </div>

      <textarea
        defaultValue={data.content}
        className="w-full text-xs border rounded-md p-2 mb-3 bg-neutral-50 min-h-[80px]"
        placeholder="Edit final content..."
      />

      <div className="text-xs text-neutral-500 mb-1">
        Media Preview
      </div>

      <div className="flex gap-2 mb-3">
        <div className="w-12 h-12 bg-neutral-200 rounded-md" />
        <div className="w-12 h-12 bg-neutral-200 rounded-md" />
      </div>

      <div className="flex flex-wrap gap-2">
        <button className="text-xs px-2 py-1 border rounded-md bg-neutral-100 hover:bg-neutral-200">
          Regenerate
        </button>
        <button className="text-xs px-2 py-1 border rounded-md bg-neutral-100 hover:bg-neutral-200">
          Save Draft
        </button>
        <button className="text-xs px-2 py-1 border rounded-md bg-neutral-100 hover:bg-neutral-200">
          Schedule
        </button>
        <button className="text-xs px-2 py-1 border rounded-md bg-neutral-800 text-white hover:bg-neutral-900">
          Publish Now
        </button>
      </div>

      <Handle type="target" position={Position.Left} />
    </div>
  )
}

const nodeTypes = {
  trigger: TriggerNode,
  coreLLM: CoreLLMNode,
  platform: PlatformNode,
  review: ReviewNode,
}

/* ---------------- WORKFLOW CANVAS ---------------- */

export function WorkflowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)

  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  const onConnect = useCallback(
    (params: Edge | Connection) => {
      const sourceNode = nodes.find((n) => n.id === params.source)
      const targetNode = nodes.find((n) => n.id === params.target)

      if (!sourceNode || !targetNode) return

      // Trigger → Core LLM only
      if (
        sourceNode.type === "trigger" &&
        targetNode.type !== "coreLLM"
      )
        return

      // Core LLM → Platform
      if (
        sourceNode.type === "coreLLM" &&
        targetNode.type === "platform"
      ) {
        setEdges((eds) => addEdge(params, eds))

        // Auto-create Review node if not exists
        const existingReview = nodes.find(
          (n) =>
            n.type === "review" &&
            n.data?.platform === targetNode.data.label
        )

        if (!existingReview) {
          const reviewNodeId = getId()

          const reviewNode: Node = {
            id: reviewNodeId,
            type: "review",
            position: {
              x: targetNode.position.x + 250,
              y: targetNode.position.y,
            },
            data: {
              platform: targetNode.data.label,
              content: "",
              model: "GPT-4",
            },
          }

          setNodes((nds) => [...nds, reviewNode])

          setEdges((eds) =>
            addEdge(
              {
                id: getId(),
                source: targetNode.id,
                target: reviewNodeId,
              },
              eds
            )
          )
        }

        return
      }

      // Platform → Review allowed
      if (
        sourceNode.type === "platform" &&
        targetNode.type === "review"
      ) {
        setEdges((eds) => addEdge(params, eds))
        return
      }

      // Disallow Review → anything
      if (sourceNode.type === "review") return

      setEdges((eds) => addEdge(params, eds))
    },
    [nodes, setEdges, setNodes]
  )

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()

      const type = event.dataTransfer.getData("application/reactflow")
      if (!type) return

      const bounds = reactFlowWrapper.current?.getBoundingClientRect()
      if (!bounds) return

      const position = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      }

      // Prevent multiple Core LLM nodes
      if (
        type === "Core LLM" &&
        nodes.some((n) => n.type === "coreLLM")
      )
        return

      let nodeType = ""
      if (type === "Trigger") nodeType = "trigger"
      else if (type === "Core LLM") nodeType = "coreLLM"
      else nodeType = "platform"

      const newNode: Node = {
        id: getId(),
        type: nodeType,
        position,
        data: { label: type },
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [nodes, setNodes]
  )

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
  }, [])

  return (
    <ReactFlowProvider>
      <div
        className="flex-1 bg-neutral-50"
        ref={reactFlowWrapper}
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Background gap={20} size={1} />
          <Controls />
        </ReactFlow>
      </div>
    </ReactFlowProvider>
  )
}