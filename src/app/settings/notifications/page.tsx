import AppLayout from "@/components/Layout/AppLayout";
import { Bell, CreditCard, LogIn, Megaphone } from "lucide-react";
const notifications = [ { title: "Transaction Alerts", description: "Get notified whenever money moves in or out.", icon: CreditCard, enabled: true, }, { title: "Payment Alerts", description: "Receive alerts for successful and failed payments.", icon: Bell, enabled: true, }, { title: "Login Alerts", description: "Get notified when your account is accessed.", icon: LogIn, enabled: true, }, { title: "Marketing Notifications", description: "Receive offers, promotions and product updates.", icon: Megaphone, enabled: false, }, ];
export default function NotificationsPage() { return ( <AppLayout> <div className="space-y-8"> <div> <h1 className="text-2xl font-bold text-gray-900"> Notifications </h1>
TypeScript


    <p className="mt-1 text-sm text-gray-500">
      Choose which notifications you want to receive.
    </p>
  </div>

  <div className="rounded-xl bg-white p-6 shadow-sm">
    <div className="divide-y divide-gray-100">
      {notifications.map((notification) => {
        const Icon = notification.icon;

        return (
          <div
            key={notification.title}
            className="flex items-center gap-4 py-5"
          >
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Icon size={21} />
            </div>

            <div className="flex-1">
              <h2 className="font-medium text-gray-900">
                {notification.title}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {notification.description}
              </p>
            </div>

            {/* UI-only toggle for Phase 1 */}
            <div
              className={`relative h-6 w-11 rounded-full ${
                notification.enabled
                  ? "bg-blue-600"
                  : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  notification.enabled
                    ? "left-6"
                    : "left-1"
                }`}
              />
            </div>
          </div>
        );
      })}
    </div>
  </div>
</div>
</AppLayout>
); }