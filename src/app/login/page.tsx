
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail, Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  type LoginFormData,
} from "@/lib/validations/authSchema";

import ForgotPasswordModal from "@/components/auth/ForgotPasswordModal";



export default function Login() {
  const router = useRouter();

   const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Form state
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [generalError, setGeneralError] = useState("");

  // Form submission
   const handleLogin = async (data: LoginFormData) => {
    setGeneralError("");

    try {
      // Temporary demo authentication
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (
        data.email === "admin@pravo.com" &&
        data.password === "Demo@123"
      ) {
        router.push("/dashboard");
      } else {
        setGeneralError("Invalid email or password.");
      }
    } catch {
      setGeneralError("Something went wrong. Please try again.");
    }
  };

  // Register fields and clear general errors when editing
  const emailField = register("email");
  const passwordField = register("password");

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600">
            <img src="/icon.svg" alt="Pravora" width="40" height="40" className="h-10 w-10 object-contain" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-gray-500">
            Sign in to your banking account
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-xl sm:p-8">
          <form className="space-y-5" onSubmit={handleSubmit(handleLogin)} noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                 <input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email ? "email-error" : undefined
                  }
                  className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                  {...emailField}
                  onChange={(e) => {
                    emailField.onChange(e);
                    setGeneralError("");
                  }}
                  disabled={isSubmitting}
                />
              </div>

                {errors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-3 text-sm text-red-600"
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                 <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className="w-full rounded-xl border py-3 pl-10 pr-12 outline-none focus:border-blue-500"
                  {...passwordField}
                  onChange={(e) => {
                    passwordField.onChange(e);
                    setGeneralError("");
                  }}
                  disabled={isSubmitting}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

               {errors.password && (
                <p
                  id="password-error"
                  role="alert"
                  className="mt-3 text-sm text-red-600"
                >
                  {errors.password.message}
                  </p>
              )}
            </div>

            {/* Remember me and Forgot password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                className="text-blue-600 hover:underline"
                onClick={() => setIsForgotPasswordOpen(true)}
              >
                Forgot password?
              </button>
            </div>

            {/* General error */}
           {generalError && (
              <p role="alert" className="text-sm text-red-600">
                {generalError}
              </p>
            )}

            {/* Login button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-6 border-t pt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-blue-600 hover:underline"
            >
              Register
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot password modal */}
      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
      />

      {/* Loading overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-white px-8 py-7 shadow-2xl">
            <Loader2 className="h-10 w-10 animate-spin text-blue-600" />

            <div className="text-center">
              <p className="font-semibold text-gray-900">
                Logging in...
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Please wait
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
