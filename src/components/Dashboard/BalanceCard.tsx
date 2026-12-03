
interface BalanceCardProps {
  title: string;
  amount: string;
  subtitle: string;
  primary?: boolean;
}

export default function BalanceCard({
  title,
  amount,
  subtitle,
  primary = false,
}: BalanceCardProps) {
  return (
    <div
      className={`rounded-2xl p-5 shadow-sm ${
        primary
          ? "bg-blue-600 text-white"
          : "border bg-white text-gray-900"
      }`}
    >
      <p
        className={`text-sm ${
          primary ? "text-blue-100" : "text-gray-500"
        }`}
      >
        {title}
      </p>

      <h2 className="mt-3 text-2xl font-bold">
        {amount}
      </h2>

      <p
        className={`mt-2 text-xs ${
          primary ? "text-blue-100" : "text-gray-500"
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}

