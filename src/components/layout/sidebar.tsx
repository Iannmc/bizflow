
"use client";

import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ChartNoAxesCombined,
  MessageSquare,
  Settings,
  CircleHelp,
  Menu,
  X,
  ChevronDown,
  CalendarCheck,
  CalendarRange,
} from "lucide-react";

import { useState } from "react";

const mainLinks = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Customers", icon: Users },
  { label: "Report", icon: ChartNoAxesCombined },
  { label: "Messages", icon: MessageSquare },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-lg border bg-white p-2 shadow-sm lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[245px] flex-col border-r border-gray-100 bg-white px-5 py-6 transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding */}
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-lg font-bold text-white">
              B
            </div>

            <span className="text-xl font-bold tracking-tight text-gray-900">
              BizFlow
            </span>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="lg:hidden"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* Main navigation */}
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
          Menu
        </p>

        <nav className="space-y-1">
          {mainLinks.slice(0, 2).map((item, index) => {
            const Icon = item.icon;
            const active = index === 0;

            return (
              <a
                key={item.label}
                href="#"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition ${
                  active
                    ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon size={17} strokeWidth={1.8} />
                {item.label}
              </a>
            );
          })}

          {/* Expandable Bookings */}
          <div>
            <button
              onClick={() => setBookingsOpen(!bookingsOpen)}
              aria-expanded={bookingsOpen}
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-[13px] font-medium text-gray-500 transition hover:bg-gray-50 hover:text-gray-900"
            >
              <span className="flex items-center gap-3">
                <CalendarDays size={17} strokeWidth={1.8} />
                Bookings
              </span>

              <ChevronDown
                size={15}
                className={`transition-transform ${
                  bookingsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {bookingsOpen && (
              <div className="ml-7 mt-1 space-y-1 border-l border-gray-100 pl-4">
                <a
                  href="#"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-gray-50 hover:text-violet-600"
                >
                  <CalendarCheck size={15} />
                  All Bookings
                </a>

                <a
                  href="#"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-gray-50 hover:text-violet-600"
                >
                  <CalendarRange size={15} />
                  Booking Calendar
                </a>
              </div>
            )}
          </div>

          {mainLinks.slice(2).map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href="#"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-gray-500 transition hover:bg-gray-50 hover:text-gray-900"
              >
                <Icon size={17} strokeWidth={1.8} />
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Manage section */}
        <div className="mt-auto border-t border-gray-100 pt-6">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
            Manage
          </p>

          <a
            href="#"
            onClick={() => setOpen(false)}
            className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] text-gray-500 hover:bg-gray-50"
          >
            <Settings size={17} />
            Settings
          </a>

          <a
            href="#"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] text-gray-500 hover:bg-gray-50"
          >
            <CircleHelp size={17} />
            Help & Support
          </a>
        </div>
      </aside>
    </>
  );
}
