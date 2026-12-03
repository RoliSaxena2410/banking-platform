import AppLayout from "@/components/Layout/AppLayout";
import { CheckCircle2, PiggyBank, Plus } from "lucide-react";
export default function SavingsPage() { return ( <AppLayout> <div className="mx-auto max-w-6xl"> <div className="mb-8"> <h1 className="text-3xl font-bold"> Savings </h1>

      <p className="mt-1 text-gray-500">
        Grow your money and reach your financial goals.
      </p>
    </div>

    <div className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-2xl bg-blue-600 p-6 text-white lg:col-span-2">
        <PiggyBank className="h-8 w-8" />

        <p className="mt-8 text-sm text-blue-100">
          Total Savings
        </p>

        <h2 className="mt-2 text-4xl font-bold">
          ₹52,300
        </h2>

        <p className="mt-2 text-sm text-blue-100">
          Earning 3.5% APY
        </p>

        <button className="mt-8 flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-600">
          <Plus className="h-4 w-4" />
          Add Money
        </button>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="font-semibold">
          Savings Benefits
        </h2>

        <div className="mt-6 space-y-5">
          {[
            "High interest rates",
            "No minimum balance",
            "Easy access anytime",
            "Secure digital banking",
          ].map((item) => (
            <div
              key={item}
              className="flex gap-3 text-sm"
            >
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</AppLayout>
); }