
import AppLayout from "@/components/Layout/AppLayout";
import { ArrowUpRight, ArrowDownLeft, Receipt, Plus, CreditCard, } from "lucide-react";
const recentPayments = [ { name: "Electricity Bill", date: "24 Sep 2026", amount: "₹2,450", status: "Completed", type: "Bill Payment", }, { name: "Amazon", date: "22 Sep 2026", amount: "₹3,299", status: "Completed", type: "UPI Payment", }, { name: "John Smith", date: "20 Sep 2026", amount: "₹5,000", status: "Completed", type: "Money Transfer", }, { name: "Netflix", date: "18 Sep 2026", amount: "₹649", status: "Pending", type: "Subscription", }, ];
export default function PaymentsPage() { return ( <AppLayout> <div className="mx-auto max-w-7xl"> <div className="mb-8"> <h1 className="text-3xl font-bold"> Payments </h1>

    <p className="mt-1 text-sm text-gray-500">
      Send money, pay bills and manage your payments.
    </p>
  </div>

  {/* Quick Payment Actions */}
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {/* Send Money */}
    <button className="flex items-center gap-4 rounded-xl bg-blue-600 p-5 text-left text-white shadow-sm transition hover:bg-blue-700">
      <div className="rounded-lg bg-white/20 p-3">
        <ArrowUpRight size={24} />
      </div>

      <div>
        <p className="font-semibold">Send Money</p>
        <p className="text-sm text-blue-100">
          Transfer money
        </p>
      </div>
    </button>

    {/* Receive Money */}
    <button className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:shadow-md">
      <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
        <ArrowDownLeft size={24} />
      </div>

      <div>
        <p className="font-semibold text-gray-900">
          Receive Money
        </p>
        <p className="text-sm text-gray-500">
          Request money
        </p>
      </div>
    </button>

    {/* Pay Bills */}
    <button className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:shadow-md">
      <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
        <Receipt size={24} />
      </div>

      <div>
        <p className="font-semibold text-gray-900">
          Pay Bills
        </p>
        <p className="text-sm text-gray-500">
          Utilities & bills
        </p>
      </div>
    </button>

    {/* Add Beneficiary */}
    <button className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:shadow-md">
      <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
        <Plus size={24} />
      </div>

      <div>
        <p className="font-semibold text-gray-900">
          Add Beneficiary
        </p>
        <p className="text-sm text-gray-500">
          Manage recipients
        </p>
      </div>
    </button>
  </div>

  {/* Payment Summary */}
  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">
        Total Payments
      </p>

      <h2 className="mt-2 text-2xl font-bold text-gray-900">
        ₹24,580
      </h2>

      <p className="mt-2 text-sm text-green-600">
        12 payments this month
      </p>
    </div>

    <div className="rounded-xl bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">
        Money Sent
      </p>

      <h2 className="mt-2 text-2xl font-bold text-gray-900">
        ₹18,430
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Across 8 transactions
      </p>
    </div>

    <div className="rounded-xl bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">
        Pending Payments
      </p>

      <h2 className="mt-2 text-2xl font-bold text-gray-900">
        ₹649
      </h2>

      <p className="mt-2 text-sm text-orange-500">
        1 payment pending
      </p>
    </div>
  </div>

  {/* Payment Methods */}
  <div className="rounded-xl bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <div>

<h2 className="text-lg font-semibold text-gray-900">
          Payment Methods
        </h2>

        <p className="text-sm text-gray-500">
          Your saved payment accounts
        </p>
      </div>

      <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
        Manage
      </button>
    </div>

    <div className="mt-5 flex items-center gap-4 rounded-lg border border-gray-200 p-4">
      <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
        <CreditCard size={22} />
      </div>

      <div className="flex-1">
        <p className="font-medium text-gray-900">
          Primary Savings Account
        </p>

        <p className="text-sm text-gray-500">
          Account ending •••• 4821
        </p>
      </div>

      <span className="text-sm font-medium text-green-600">
        Active
      </span>
    </div>
  </div>

  {/* Recent Payments */}
  <div className="rounded-xl bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Payments
        </h2>

        <p className="text-sm text-gray-500">
          Your latest payment activity
        </p>
      </div>

      <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
        View All
      </button>
    </div>

    <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[650px]">
        <thead>
          <tr className="border-b border-gray-200 text-left text-sm text-gray-500">
            <th className="pb-3 font-medium">Payment</th>
            <th className="pb-3 font-medium">Type</th>
            <th className="pb-3 font-medium">Date</th>
            <th className="pb-3 text-right font-medium">Amount</th>
            <th className="pb-3 text-right font-medium">Status</th>
          </tr>
        </thead>

        <tbody>
          {recentPayments.map((payment) => (
            <tr
              key={`${payment.name}-${payment.date}`}
              className="border-b border-gray-100 last:border-0"
            >
              <td className="py-4 font-medium text-gray-900">
                {payment.name}
              </td>

              <td className="py-4 text-sm text-gray-500">
                {payment.type}
              </td>

              <td className="py-4 text-sm text-gray-500">
                {payment.date}
              </td>

              <td className="py-4 text-right font-medium text-gray-900">
                {payment.amount}
              </td>

              <td className="py-4 text-right">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    payment.status === "Completed"
                      ? "bg-green-50 text-green-600"
                      : "bg-orange-50 text-orange-600"
                  }`}
                >
                  {payment.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>
</AppLayout>
); }