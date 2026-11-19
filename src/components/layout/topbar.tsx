
"use client";

import {
  Search,
  Bell,
  Settings,
  ChevronDown,
  CalendarDays,
} from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex h-[76px] w-full items-center justify-between border-b border-gray-100 bg-white px-8">
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <CalendarDays size={17} />
        <span>Wednesday, November 19, 2026</span>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex w-[260px] items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-2.5">
          <Search size={17} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        <button className="relative text-gray-500 hover:text-violet-600">
          <Bell size={20} />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-violet-600" />
        </button>

        <button className="text-gray-500 hover:text-violet-600">
          <Settings size={20} />
        </button>

        <div className="flex items-center gap-2 border-l border-gray-100 pl-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
            JD
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">John Doe</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>

          <ChevronDown size={15} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}
