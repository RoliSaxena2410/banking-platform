
"use client"
import Link from "next/link";
import { User, Mail, Phone, Lock } from "lucide-react";
import { useState } from "react";

interface Formdata ={
  
}

export default function RegisterPage() {
  const [error, setErrors] = useState("");
  const [formData, setFoemData] = useState<FormData>({

  })


  const validateEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePhone = (phone: string) => {
  return /^[6-9]\d{9}$/.test(phone);
};

const validatePassword = (password: string) => {
  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }

  if (!/[A-Z]/.test(password)) {
    return "Password must contain an uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must contain a lowercase letter.";
  }

  if (!/[0-9]/.test(password)) {
    return "Password must contain a number.";
  }

  return "";
};



  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4">
      <div className="w-full max-w-md">
        {/* Logo and heading */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 p-1">
            <img
              src="/icon.svg"
              alt="Pravora"
              className="h-full w-full rounded-xl"
            />
          </div>

          <h1 className="text-2xl font-bold">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join us and manage your finances easily
          </p>
        </div>

        {/* Registration card */}
        <div className="rounded-2xl border bg-white p-6 shadow-xl">
          <form className="space-y-4">
            <Input
              icon={<User className="h-4 w-4" />}
              placeholder="Full Name"
            />

            <Input
              icon={<Mail className="h-4 w-4" />}
              placeholder="Email Address"
              type="email"
            />

            <Input
              icon={<Phone className="h-4 w-4" />}
              placeholder="Mobile Number"
              type="tel"
            />

            <Input
              icon={<Lock className="h-4 w-4" />}
              placeholder="Password"
              type="password"
            />

            <Link
              href="/dashboard"
              className="block rounded-xl bg-blue-600 py-3 text-center font-semibold text-white hover:bg-blue-700"
            >
              Register
            </Link>
          </form>

          {/* Login link */}
          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

function Input({
  icon,
  placeholder,
  type = "text",
}: {
  icon: React.ReactNode;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        {icon}
      </span>

      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}

