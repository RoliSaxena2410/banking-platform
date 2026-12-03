"use client";
import { useState } from "react"; import { Search, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import AppLayout from "@/components/Layout/AppLayout";
const transactions = [["02 Oct 2026", "Salary Credit", "Income", "+ ₹85,000", "Completed"], ["01 Oct 2026", "Amazon", "Shopping", "- ₹2,400", "Completed"], ["30 Sep 2026", "Swiggy", "Food & Dining", "- ₹650", "Completed"], ["29 Sep 2026", "Electricity Bill", "Bills", "- ₹2,100", "Pending"], ["28 Sep 2026", "Transfer to Rohan", "Transfer", "- ₹5,000", "Completed"],];
export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const filteredTransactions = transactions.filter((transaction) => transaction[1].toLowerCase().includes(search.toLowerCase()));
  return (<AppLayout> <div className="mx-auto max-w-7xl"> <div className="mb-8"> <h1 className="text-3xl font-bold"> Transactions </h1>

    <p className="mt-1 text-gray-500">
      View and manage your transaction history.
    </p>
  </div>

    <div className="rounded-2xl border bg-white shadow-sm">
      <div className="border-b p-5">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-left text-sm font-medium text-gray-500">
                Date
              </th>
              <th className="px-5 py-4 text-left text-sm font-medium text-gray-500">
                Description
              </th>
              <th className="px-5 py-4 text-left text-sm font-medium text-gray-500">
                Type
              </th>
              <th className="px-5 py-4 text-right text-sm font-medium text-gray-500">
                Amount
              </th>
              <th className="px-5 py-4 text-right text-sm font-medium text-gray-500">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {filteredTransactions.map((transaction) => {
              const isCredit = transaction[3].startsWith("+");

              return (
                <tr
                  key={`${transaction[0]}-${transaction[1]}`}
                  className="hover:bg-gray-50"
                >
                  <td className="px-5 py-4 text-sm">
                    {transaction[0]}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`rounded-full p-2 ${isCredit
                            ? "bg-green-100"
                            : "bg-red-100"
                          }`}
                      >
                        {isCredit ? (
                          <ArrowDownLeft className="h-4 w-4 text-green-600" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 text-red-600" />
                        )}
                      </div>

                      {transaction[1]}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {transaction[2]}
                  </td>

                  <td
                    className={`px-5 py-4 text-right font-semibold ${isCredit
                        ? "text-green-600"
                        : "text-red-600"
                      }`}
                  >
                    {transaction[3]}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <span

                      className={`rounded-full px-3 py-1 text-xs ${transaction[4] === "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-green-100 text-green-700"
                        }`}
                    >
                      {transaction[4]}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  </AppLayout>
  );
}