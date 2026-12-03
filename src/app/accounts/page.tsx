import AppLayout from "@/components/Layout/AppLayout";
import { Wallet, PiggyBank, CreditCard, Plus, } from "lucide-react";

const accounts = [ { name: "Savings Account", number: "**** 4521", balance: "₹52,300", type: "Savings", icon: PiggyBank, }, { name: "Current Account", number: "**** 7812", balance: "₹33,120", type: "Current", icon: Wallet, }, { name: "Credit Card", number: "**** 9012", balance: "₹12,500", type: "Credit", icon: CreditCard, }, ];
export default function AccountsPage() { return ( <AppLayout> <div className="mx-auto max-w-7xl"> <div className="mb-8"> <h1 className="text-3xl font-bold"> Accounts </h1>
    <p className="mt-1 text-gray-500">
        Manage all your accounts in one place.
      </p>
    </div>

    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {accounts.map((account) => {
        const Icon = account.icon;

        return (
          <div
            key={account.name}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-blue-50 p-3">
                <Icon className="h-6 w-6 text-blue-600" />
              </div>

              <span className="text-xs text-gray-500">
                {account.type}
              </span>
            </div>

            <h2 className="mt-6 font-semibold">
              {account.name}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {account.number}
            </p>

            <p className="mt-5 text-2xl font-bold">
              {account.balance}
            </p>

            <button className="mt-5 w-full rounded-xl border border-blue-600 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50">
              View Details
            </button>
          </div>
        );
      })}

      <button className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 text-blue-600 hover:bg-blue-50">
        <Plus className="mb-3 h-8 w-8" />
        <span className="font-semibold">
          Add New Account
        </span>
      </button>
    </div>
  </div>
</AppLayout>
); }