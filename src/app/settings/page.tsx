import Link from "next/link"; import { Shield, Bell, Lock, UserRound, Globe, ChevronRight, Settings as SettingsIcon, } from "lucide-react";
import AppLayout from "@/components/Layout/AppLayout";
const settingsOptions =
 [ { title: "Account Settings", description: "Manage your personal and account information", icon: UserRound, href: "/profile", },
   { title: "Security", description: "Password, two-factor authentication and devices", icon: Shield, href: "/settings/security", }, 
   { title: "Notifications", description: "Manage transaction and account alerts", icon: Bell, href: "/settings/notifications", },
    
   ];
export default function SettingsPage() { return ( 
   <AppLayout> <div className="mx-auto max-w-6xl"> <div className="mb-8"> <h1 className="text-3xl font-bold"> Settings </h1> </div>

  <div className="rounded-xl bg-white p-6 shadow-sm">
   

    <div className="divide-y divide-gray-100">
      {settingsOptions.map((option) => {
        const Icon = option.icon;

        return (
          <Link
            key={option.title}
            href={option.href}
            className="flex items-center gap-4 py-5 transition hover:bg-gray-50"
          >
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Icon size={21} />
            </div>

            <div className="flex-1">
              <h3 className="font-medium text-gray-900">
                {option.title}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {option.description}
              </p>
            </div>

            <ChevronRight
              size={20}
              className="text-gray-400"
            />
          </Link>
        );
      })}
    </div>
  </div>
</div>
</AppLayout>
); }