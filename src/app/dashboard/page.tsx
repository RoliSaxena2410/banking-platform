import BalanceCard from "@/components/Dashboard/BalanceCard";
import TransactionList from "@/components/Dashboard/TransactionList";
import AppLayout from "@/components/Layout/AppLayout";
import { Plus, Receipt, Send } from "lucide-react";

export default function DashboardPage() { return ( <AppLayout> <div className="mx-auto max-w-7xl"> {/* Welcome */} <div className="mb-8"> <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl"> Good Morning, Roli 👋 </h1>

      <p className="mt-1 text-gray-500">
        Here's your financial overview.
      </p>
    </div>

    {/* Balance Cards */}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <BalanceCard
        title="Total Balance"
        amount="₹85,420"
        subtitle="Available balance"
        primary
      />

      <BalanceCard
        title="Savings"
        amount="₹52,300"
        subtitle="3.5% APY"
      />

      <BalanceCard
        title="Current Account"
        amount="₹33,120"
        subtitle="Available balance"
      />

      <BalanceCard
        title="Credit Card"
        amount="₹12,500"
        subtitle="Available limit"
      />
    </div>

    {/* Main Content */}
    <div className="mt-6 grid gap-6 lg:grid-cols-3">
      {/* Transactions */}
      <div className="lg:col-span-2">
        <TransactionList />
      </div>

      {/* Quick Actions */}
      <div className="rounded-2xl bg-blue-600 p-6 text-white shadow-sm">
        <h2 className="text-lg font-semibold">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-blue-100">
          Manage your money quickly.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <button className="flex flex-col items-center gap-2 rounded-xl bg-blue-500 p-3 hover:bg-blue-400">
            <Send className="h-5 w-5" />
            <span className="text-xs">
              Transfer
            </span>
          </button>

          <button className="flex flex-col items-center gap-2 rounded-xl bg-blue-500 p-3 hover:bg-blue-400">
            <Receipt className="h-5 w-5" />
            <span className="text-xs">
              Pay Bills
            </span>
          </button>

          <button className="flex flex-col items-center gap-2 rounded-xl bg-blue-500 p-3 hover:bg-blue-400">
            <Plus className="h-5 w-5" />
            <span className="text-xs">
              Add Money
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</AppLayout>
); }