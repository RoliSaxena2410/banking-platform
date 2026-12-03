"use client";

import { X, Bell, CheckCircle, AlertCircle, CreditCard } from "lucide-react";

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const notifications = [
  {
    id: 1,
    title: "Payment Successful",
    message: "Your payment of ₹2,500 was completed successfully.",
    time: "10 minutes ago",
    icon: CheckCircle,
  },
  {
    id: 2,
    title: "New Transaction",
    message: "₹5,000 has been credited to your account.",
    time: "1 hour ago",
    icon: CreditCard,
  },
  {
    id: 3,
    title: "Security Alert",
    message: "A new login was detected on your account.",
    time: "2 hours ago",
    icon: AlertCircle,
  },
];

export default function NotificationModal({
  isOpen,
  onClose,
}: NotificationModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-end bg-black/30 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="mt-16 w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2">
              <Bell className="h-5 w-5 text-blue-600" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Notifications
              </h2>
              <p className="text-xs text-gray-500">
                Your latest updates
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100"
            aria-label="Close notifications"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {/* Notifications */}
        <div className="max-h-[60vh] overflow-y-auto">
          {notifications.map((notification) => {
            const Icon = notification.icon;

            return (
              <div
                key={notification.id}
                className="flex gap-3 border-b px-5 py-4 transition hover:bg-gray-50"
              >
                <div className="mt-1 rounded-full bg-blue-100 p-2">
                  <Icon className="h-4 w-4 text-blue-600" />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-800">
                    {notification.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {notification.message}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {notification.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}