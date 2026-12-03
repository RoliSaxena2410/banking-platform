"use client";

import Link from "next/link";
import { Menu, Bell, UserCircle, Search } from "lucide-react";
import { useState } from "react";
import NotificationModal from "./NotificationModal";

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
   const [notificationsOpen, setNotificationsOpen] = useState(false);
  return (
    <>
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b bg-white px-4 shadow-sm sm:px-6 lg:ml-64 lg:px-8">
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6 text-gray-700" />
        </button>

        {/* Search */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="w-64 rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
         <button
            type="button"
            onClick={() => setNotificationsOpen(true)}
            className="relative rounded-full p-2 hover:bg-gray-100"
            aria-label="Open notifications"
            aria-haspopup="dialog"
            aria-expanded={notificationsOpen}
          >
            <Bell className="h-5 w-5 text-gray-600" />

            {/* Notification badge */}
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </button>
        

        {/* User */}
        <Link
          href="/profile"
          className="flex items-center gap-2 rounded-lg p-2 hover:bg-gray-100"
        >
          <UserCircle className="h-9 w-9 text-blue-600" />

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Roli Saxena
            </p>

            <p className="text-xs text-gray-500">
              Customer
            </p>
          </div>
        </Link>
      </div>
    </header>

      {/* Notification Modal */}
      <NotificationModal
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
      </>
  );
}

