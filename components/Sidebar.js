"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Tasks", path: "/tasks" },
    { name: "Budget", path: "/budget" },
    { name: "Reports", path: "/reports" },
    { name: "AI Assistant", path: "/assistant" }
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">

      <h1 className="text-2xl font-bold mb-10">
        BuildTrack
      </h1>

      <nav className="space-y-3">

        {menu.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`block p-3 rounded-lg ${
              pathname === item.path
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-700"
            }`}
          >
            {item.name}
          </Link>
        ))}

      </nav>

      <p className="mt-20 text-sm text-gray-400">
        Construction Management
      </p>

    </aside>
  );
}