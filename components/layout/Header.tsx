"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Database, Upload, MessageSquare, LayoutDashboard } from "lucide-react";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "首页", icon: LayoutDashboard },
    { href: "/upload", label: "数据上传", icon: Upload },
    { href: "/query", label: "数据查询", icon: Database },
    { href: "/ai", label: "AI对话", icon: MessageSquare },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-xl font-bold text-blue-600">Main_Title</h1>
          </Link>

          <nav className="flex space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive 
                      ? "text-blue-600 bg-blue-50 border border-blue-200" 
                      : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}