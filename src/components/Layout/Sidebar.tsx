
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Wallet,
  ArrowLeftRight,
  CreditCard,
  PiggyBank,
  Landmark,
  Settings,
  LogOut,
  X,
  Send,
} from "lucide-react";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    name: "Accounts",
    href: "/accounts",
    icon: Wallet,
  },
  {
    name: "Transactions",
    href: "/transactions",
    icon: ArrowLeftRight,
  },
   {
    name: "Payments",
    href: "/payments",
    icon: Send,
  },
  {
    name: "Cards",
    href: "/cards",
    icon: CreditCard,
  },
  {
    name: "Savings",
    href: "/savings",
    icon: PiggyBank,
  },
  {
    name: "Loans",
    href: "/loans",
    icon: Landmark,
  },
];

export default function Sidebar({
  isOpen = false,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-blue-800 text-white shadow-xl transition-transform duration-300
        lg:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      {/* Logo */}
      <div className="flex h-20 items-center justify-between border-b border-blue-700 px-5">
        <Link
          href="/dashboard"
          className="flex items-center gap-3"
          onClick={onClose}
        >
          <div className="rounded-lg bg-white p-1">
            <img
              src="/icon.svg"
              alt="Pravora"
              className="h-10 w-10 rounded-lg"
            />
          </div>

          <div>
            <h1 className="font-bold">Pravora</h1>
            <p className="text-xs text-blue-200">
              Digital Banking
            </p>
          </div>
        </Link>

        <button
          onClick={onClose}
          className="rounded-lg p-2 hover:bg-blue-700 lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-blue-300">
          Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-blue-100 hover:bg-blue-700"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom menu */}
      <div className="border-t border-blue-700 p-4">
        <Link
          href="/settings"
          onClick={onClose}
          className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
            pathname === "/settings"
              ? "bg-blue-600 text-white"
              : "text-blue-100 hover:bg-blue-700"
          }`}
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </Link>

        <Link
          href="/login"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-blue-100 hover:bg-blue-700"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}

