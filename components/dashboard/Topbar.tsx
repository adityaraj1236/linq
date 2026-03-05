"use client"

import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { UserButton } from "@clerk/nextjs"

export function Topbar() {
  return (
    <header className="h-16 border-b bg-white px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 w-full max-w-md">
        <Input placeholder="Search content, workflows..." />
      </div>

      <div className="flex items-center gap-4">
        <Bell size={18} className="text-neutral-600" />
        <Button>Create New</Button>
        <UserButton afterSignOutUrl="/" />
      </div>
    </header>
  )
}