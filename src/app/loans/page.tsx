
import AppLayout from "@/components/Layout/AppLayout";
import {
  Home,
  Car,
  Briefcase,
  ArrowRight,
} from "lucide-react";

const loans = [
  {
    title: "Personal Loan",
    description: "Flexible loan for your personal needs",
    icon: Briefcase,
    amount: "Up to ₹10 Lakhs",
  },
  {
    title: "Home Loan",
    description: "Make your dream home a reality",
    icon: Home,
    amount: "Up to ₹1 Crore",
  },
  {
    title: "Car Loan",
    description: "Finance your next vehicle",
    icon: Car,
    amount: "Up to ₹25 Lakhs",
  },
];

export default function LoansPage() {
  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Loans
          </h1>

          <p className="mt-1 text-gray-500">
            Explore loan options that fit your needs.
          </p>
        </div>

        {/* Loan Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {loans.map((loan) => {
            const Icon = loan.icon;

            return (
              <div
                key={loan.title}
                className="rounded-2xl border bg-white p-6 shadow-sm"
              >
                {/* Icon */}
                <div className="w-fit rounded-xl bg-blue-50 p-3">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>

                {/* Title */}
                <h2 className="mt-6 text-lg font-semibold">
                  {loan.title}
                </h2>

                {/* Description */}
                <p className="mt-2 text-sm text-gray-500">
                  {loan.description}
                </p>

                {/* Amount */}
                <p className="mt-5 font-semibold text-blue-600">
                  {loan.amount}
                </p>

                {/* Button */}
                <button
                  type="button"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}

