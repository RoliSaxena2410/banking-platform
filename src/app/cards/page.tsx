import AppLayout from "@/components/Layout/AppLayout";
import { Settings, Shield, Ban, ArrowRight, } from "lucide-react";
export default function CardsPage() { return ( <AppLayout> <div className="mx-auto max-w-5xl"> <div className="mb-8"> <h1 className="text-3xl font-bold">Cards</h1> <p className="mt-1 text-gray-500"> Manage your debit and credit cards. </p> </div>

    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-blue-500 p-6 text-white shadow-xl">
        <p className="text-sm font-medium">
          BANKING APP
        </p>

        <div className="mt-12">
          <div className="mb-4 h-9 w-12 rounded-md bg-yellow-300" />

          <p className="text-xl tracking-[0.3em]">
            **** **** **** 9012
          </p>
        </div>

        <div className="mt-8 flex items-end justify-between">
          <div>
            <p className="text-xs text-blue-200">
              CARD HOLDER
            </p>
            <p className="mt-1 font-medium">
              ROLI SAXENA
            </p>
          </div>

          <p className="text-xl font-bold">
            VISA
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <CardAction
          icon={<Settings />}
          title="Card Settings"
        />

        <CardAction
          icon={<Shield />}
          title="Manage Limits"
        />

        <CardAction
          icon={<Ban />}
          title="Block Card"
        />

        <CardAction
          icon={<ArrowRight />}
          title="View Transactions"
        />
      </div>
    </div>
  </div>
</AppLayout>
); }
function CardAction({ icon, title, }: { icon: React.ReactNode; title: string; }) { return ( <button className="flex w-full items-center justify-between rounded-xl border bg-white p-5 text-left shadow-sm hover:bg-gray-50"> <div className="flex items-center gap-4"> <div className="rounded-lg bg-blue-50 p-2 text-blue-600"> {icon} </div>

    <span className="font-medium">
      {title}
    </span>
  </div>

  <ArrowRight className="h-5 w-5 text-gray-400" />
</button>
); }