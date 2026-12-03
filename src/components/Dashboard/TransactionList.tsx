import { ArrowDownLeft, ArrowUpRight, } from "lucide-react";
const transactions = [ { description: "Salary Credit", date: "02 Oct 2026", amount: "+ ₹85,000", type: "credit", status: "Completed", }, { description: "Amazon", date: "01 Oct 2026", amount: "- ₹2,400", type: "debit", status: "Completed", }, { description: "Swiggy", date: "30 Sep 2026", amount: "- ₹650", type: "debit", status: "Completed", }, { description: "Electricity Bill", date: "29 Sep 2026", amount: "- ₹2,100", type: "debit", status: "Pending", }, ];
export default function TransactionList() { return ( <div className="rounded-2xl border bg-white shadow-sm"> <div className="flex items-center justify-between border-b p-5"> <div> <h2 className="font-semibold text-gray-900"> Recent Transactions </h2>

      <p className="text-sm text-gray-500">
        Your latest account activity
      </p>
    </div>

    <a
      href="/transactions"
      className="text-sm font-medium text-blue-600 hover:underline"
    >
      View All
    </a>
  </div>

  <div className="divide-y">
    {transactions.map((transaction) => (
      <div
        key={`${transaction.description}-${transaction.date}`}
        className="flex items-center justify-between gap-4 p-5"
      >
        <div className="flex items-center gap-3">
          <div
            className={`rounded-full p-2 ${
              transaction.type === "credit"
                ? "bg-green-100"
                : "bg-red-100"
            }`}
          >
            {transaction.type === "credit" ? (
              <ArrowDownLeft className="h-4 w-4 text-green-600" />
            ) : (
              <ArrowUpRight className="h-4 w-4 text-red-600" />
            )}
          </div>

          <div>
            <p className="text-sm font-medium text-gray-900">
              {transaction.description}
            </p>

            <p className="text-xs text-gray-500">
              {transaction.date}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p
            className={`text-sm font-semibold ${
              transaction.type === "credit"
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {transaction.amount}
          </p>

          <span
            className={`text-xs ${
              transaction.status === "Pending"
                ? "text-orange-500"
                : "text-green-600"
            }`}
          >
            {transaction.status}
          </span>
        </div>
      </div>
    ))}
  </div>
</div>
); }