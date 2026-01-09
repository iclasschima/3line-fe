"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Search,
  Home,
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  BarChart3,
  Users,
  HelpCircle,
  Settings,
  Bell,
  X,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const [dismissed, setDismissed] = useState(false);

  const navItems = [
    { icon: Home, label: "Home", href: "#" },
    { icon: LayoutDashboard, label: "Dashboard", href: "#", badge: "10" },
    { icon: FolderKanban, label: "Projects", href: "#" },
    { icon: CheckSquare, label: "Tasks", href: "#" },
    { icon: BarChart3, label: "Reporting", href: "#" },
    { icon: Users, label: "Users", href: "#" },
    { icon: HelpCircle, label: "Support", href: "#" },
    { icon: Settings, label: "Settings", href: "#", active: true },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-white border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        flex flex-col
      `}
      >
        {/* Mobile close button */}
        <div className="lg:hidden flex justify-end p-4">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Logo */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-lg font-semibold text-gray-900">3Line</h1>
        </div>

        {/* Search */}
        <div className="px-4 py-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Olivia Rhye" className="pl-10" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 overflow-y-auto">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`
                      flex items-center gap-3 px-3 py-2 rounded-lg
                      transition-colors
                      ${
                        item.active
                          ? "bg-[#F9FAFB] text-gray-900 font-medium"
                          : "text-gray-600 hover:bg-gray-100"
                      }
                    `}
                  >
                    <Icon className={`h-5 w-5 ${item.active ? "text-gray-900" : "text-gray-600"}`} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="bg-gray-200 text-gray-600 text-xs font-medium px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* New features banner */}
        {!dismissed && (
          <div className="px-4 py-4 border-t border-gray-200">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-1">
                New features available!
              </h3>
              <p className="text-xs text-gray-600 mb-3">
                Check out the new dashboard view. Pages now load faster.
              </p>
              <div className="relative w-full mb-3 rounded-lg overflow-hidden">
                <div className="relative aspect-video w-full">
                  <Image
                    src="/new-features-image.png"
                    alt="New dashboard features"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 240px"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => setDismissed(true)}
                >
                  Dismiss
                </Button>
                <Button variant="outline" size="sm" className="text-xs h-7">
                  What's new?
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* User profile */}
        <div className="px-4 py-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
              <Image
                src="/profile-pic.png"
                alt="Olivia Rhye"
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                Olivia Rhye
              </p>
              <p className="text-xs text-gray-500 truncate">
                olivia@untitledui.com
              </p>
            </div>

            <Button variant="ghost" size="icon" className="h-8 w-8">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
