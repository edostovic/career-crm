"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  LayoutDashboard, Briefcase, FileText, PenLine, MessagesSquare, Users, BarChart3, Settings, ChevronLeft, ChevronRight
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/dashboard/kanban", label: "Pipeline", icon: LayoutDashboard },
  { href: "/dashboard/jobs", label: "Jobs", icon: Briefcase },
  { href: "/dashboard/resume-builder", label: "Resume", icon: FileText },
  { href: "/dashboard/cover-letters", label: "Cover Letters", icon: PenLine },
  { href: "/dashboard/interview-prep", label: "Interview Prep", icon: MessagesSquare },
  { href: "/dashboard/contacts", label: "Contacts", icon: Users },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen">
      <aside className={`${collapsed ? "w-16" : "w-56"} bg-white border-r border-gray-200 flex flex-col transition-all duration-200`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          {!collapsed && <span className="font-serif-display text-lg text-[#1A1A2E]">CareerCRM</span>}
          <button onClick={() => setCollapsed(!collapsed)} className="p-1 hover:bg-gray-100 rounded">
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors
                  ${active ? "bg-[#00D084]/10 text-[#00D084] font-medium" : "text-gray-600 hover:bg-gray-50"}`}
              >
                <item.icon size={20} />
                {!collapsed && item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-gray-100 flex items-center gap-2">
          <UserButton afterSignOutUrl="/" />
          {!collapsed && <span className="text-sm text-gray-500">Profile</span>}
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
