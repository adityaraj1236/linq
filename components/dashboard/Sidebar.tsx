"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FileText,
  Workflow,
  Calendar,
  CheckCircle,
  BarChart3,
  Users,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Content Studio", href: "/dashboard/content", icon: FileText },
  { name: "Workflow Builder", href: "/dashboard/workflow", icon: Workflow },
  { name: "Scheduled Posts", href: "#", icon: Calendar },
  { name: "Approvals", href: "#", icon: CheckCircle },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Team", href: "#", icon: Users },
  { name: "Settings", href: "#", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-white">
      <div className="flex h-16 items-center px-6 border-b">
        <span className="text-lg font-semibold tracking-tight">
          LinqAI
        </span>
      </div>

      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-600 hover:bg-neutral-100"
              )}
            >
              <Icon size={16} />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
