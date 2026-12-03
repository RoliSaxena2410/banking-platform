"use client";
import Link from "next/link";
import { Loader2, Lock, Mail, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import ForgotPasswordModal from "@/components/auth/ForgotPasswordModal";
import { useRouter } from "next/navigation";

interface FormError {
  email? : string,
  password?: string,
  general?: string
}

export default function Login() {


  
  const [isForgotPasswordOpen, setisForgotPasswordOpen] = useState(false)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<FormError>({});
  const [loading, setLoading] = useState(false);
  const[showPassword, setShowPassword] = useState(false);
  const router = useRouter()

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

const validateEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

  const handleLogin = async(e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError({});

    const newError: FormError ={}

    if(!email.trim()){
      newError.email ="Email is required."
    }else if (!validateEmail(email)){
      newError.email ="Enter a valid Email"
    }

    if(!(password.trim())){
      newError.password ="Password is required."
    }else {
  const passwordError = validatePassword(password);

  if (passwordError) {
    newError.password = passwordError;
  }
}
    if(Object.keys(newError).length> 0){
      setError(newError);
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve,1500))
    if(
      email === "admin@pravo.com" && password === "Demo@123"
    ) {
      router.push("/dashboard");
    } else {
    setError({
      general: "Invalid email or password.",
    });

      
  }
  setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4"> <div className="w-full max-w-md"> <div className="mb-8 text-center"> <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600"> <img src="/icon.svg" alt="Pravora" /> </div>
     
      <h1 className="text-2xl font-bold text-gray-900">
        Welcome Back
      </h1>

      <p className="mt-2 text-gray-500">
        Sign in to your banking account
      </p>
    </div>

      <div className="rounded-2xl border bg-white p-6 shadow-xl sm:p-8">
        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <label className="mb-2 block text-sm font-medium">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

              <input
                type="email"
                value={email}
                placeholder="Enter email or mobile"
                className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                onChange={(e) => {setEmail(e.target.value);
                  setError((prev) => ({
                    ...prev,
                    email: undefined

                }))
                }}
              />
             
            </div>
             {error && (
                <p className="mt-3 text-sm text-red-600">{error.email}</p>
              )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="Enter password"
                className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                onChange={(e) => {setPassword(e.target.value);
                  setError((prev) => ({
                    ...prev,
                    password: undefined

                }))
                }}
              />
              <button type ="button" onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                aria-label ={showPassword ? "Hide password": "Show Password"}>
              { showPassword ? (
                  <EyeOff className="h-5 w-5"/>): (
                    <Eye className="h-5 w-5"/>
               )}
              </button>
            </div>
            {error && (
                <p className="mt-3 text-sm text-red-600">{error.password}</p>
              )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <button
              type="button"
              className="text-blue-600 hover:underline"
              onClick={() => setisForgotPasswordOpen(true)}
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" disabled={loading} className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
          Login 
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
    <ForgotPasswordModal isOpen ={isForgotPasswordOpen} onClose={() => setisForgotPasswordOpen(false)}/>
       {loading && (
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

    
  )

}