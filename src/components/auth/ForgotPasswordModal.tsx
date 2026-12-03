
"use client";

import { useState } from "react";
import {
  X,
  Mail,
  ShieldCheck,
  Lock,
  CheckCircle,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";

type Step = "phone" | "otp" | "password" | "success";

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Errors{
  phone?:string;
  otp?:string;
  password?:string
  confirmPassword?:string
}

export default function ForgotPasswordModal({
  isOpen,
  onClose,
}: ForgotPasswordModalProps) {
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const[errors,setErrors]=useState<Errors>({})
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (!isOpen) {
    return null;
  }

  const resetModal = () => {
    setStep("phone");
    setPhone("");
    setOtp("");
    setErrors({})
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const handleSendOtp = async (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
    setErrors({});

    if (!phone.trim()){
      setErrors({phone: "Phone number is required"})
      return;
    } 

    if(!/^[6-9]\d{9}$/.test(phone)){
      setErrors({phone: "Please enter a valid 10-digit mobile number"})
      return;
    }

    try{
      const response = await fetch ("/api/auth/forget-password/send-otp",{
      method: "POST",
      headers:{
          "CONTENT-TYPE": "application/json"
      },
      body:JSON.stringify({
         phone,
      })
    })

    const data = await response.json();
    
    if(!response.ok){
      setErrors({
        phone: data.message || "Unable to send OTP"
      });
      return;
    }

   setStep("otp");

  
  } catch(error){
      console.error("Send OTP error:",error)
      setErrors({
        phone: "Unable to Send OTP"
      })
  }

    
  };

  const handleVerifyOtp = async (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
    setErrors({});

    if (!otp.trim()){
      setErrors({otp: "OTP is required"})
      return;
    } 

    if(!/^\d{6}$/.test(otp)){
      setErrors({otp: "Please enter a valid 6-digit OTP"})
      return;
    }


    try{
      const response = await fetch("/api/auth/forget-password/validate-otp",{
        method: 'POST',
        headers:{
          "CONTENT-TYPE": "application/json"
        },
        body:JSON.stringify({
          phone, otp
        })
      })

      const data = await response.json();

      if(!response.ok){
      setErrors({
        otp: data.message || "Unable to Verify OTP"
      });
      return;
    }
    setStep("password");
    }catch(error){
      console.error("Verify OTP errors:",error)
      setErrors({
        otp: "Unable to Verify OTP"
      })
  }

    
  };


const handleResetPassword = (e: React.FormEvent<HTMLFormElement>) => {
   e.preventDefault();
    const newErrors: Errors = {};

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters.";
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password =
        "Password must contain an uppercase letter.";
    } else if (!/[a-z]/.test(password)) {
      newErrors.password =
        "Password must contain a lowercase letter.";
    } else if (!/[0-9]/.test(password)) {
      newErrors.password =
        "Password must contain a number.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStep("success");
  };

  const renderEmailStep = () => (
    <form onSubmit={handleSendOtp}>
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
          <Mail className="h-7 w-7 text-blue-600" />
        </div>

        <h2
          id="forgot-password-title"
          className="text-2xl font-bold text-gray-900"
        >
          Forgot Password?
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Enter your phone Number and we'll send you an OTP.
        </p>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Phone Number
        </label>

        <input
          type="tel"
          value={phone}
          onChange={(e) => {setPhone(e.target.value);
            setErrors((prev) => ({
              ...prev,
              phone: undefined

           } ))
          }}
          maxLength={10}
          placeholder="Enter your phone number"
          required
          inputMode="numeric"
              autoComplete="tel"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

  {errors.phone && (
    <p className="mt-1 text-sm text-red-500">
      {errors.phone}
    </p>
  )}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        Send OTP
      </button>
    </form>
  );

  const renderOtpStep = () => (
    <form onSubmit={handleVerifyOtp}>
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
          <ShieldCheck className="h-7 w-7 text-blue-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Verify OTP
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Enter the 6-digit OTP sent to
        </p>

        <p className="mt-1 text-sm font-semibold text-blue-600">
          {phone}
        </p>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          OTP
        </label>

        <input
          type="text"
          inputMode="numeric"
          value={otp}
          onChange={(e) =>
            {setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
              setErrors((prev) => ({
                ...prev,
                otp: undefined
              }))
            }}
          placeholder="Enter 6-digit OTP"
          maxLength={6}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-center text-lg tracking-[0.5em] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        {errors.otp && (
    <p className="mt-1 text-sm text-red-500">
      {errors.otp}
    </p>
  )}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        Verify OTP
      </button>

      <button
        type="button"
        onClick={() => setStep("phone")}
        className="mt-4 flex w-full items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Change phone number
      </button>
    </form>
  );

  const renderPasswordStep = () => (
    <form onSubmit={handleResetPassword}>
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
          <Lock className="h-7 w-7 text-blue-600" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Create New Password
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Create a strong password for your account.
        </p>
      </div>

      {/* New Password */}
      <div className="mb-4">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          New Password
        </label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
                  setPassword(e.target.value);

                  setErrors((prev) => ({
                    ...prev,
                    password: undefined,
                  }));
                }}
            placeholder="Enter new password"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            aria-label={
              showPassword ? "Hide password" : "Show password"
            }
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>

             {errors.password && (
    <p className="mt-1 text-sm text-red-500">
      {errors.password}
    </p>
  )}
        </div>
      </div>

      {/* Confirm Password */}
      <div className="mb-5">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Confirm Password
        </label>

        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => {
                  setConfirmPassword(e.target.value);

                  setErrors((prev) => ({
                    ...prev,
                    confirmPassword: undefined,
                  }));
                }}
            placeholder="Confirm new password"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            aria-label={
              showConfirmPassword
                ? "Hide confirm password"
                : "Show confirm password"
            }
          >
            {showConfirmPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
             {errors.confirmPassword && (
    <p className="mt-1 text-sm text-red-500">
      {errors.confirmPassword}
    </p>
  )}
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        Reset Password
      </button>
    </form>
  );

  const renderSuccessStep = () => (
    <div className="text-center">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <CheckCircle className="h-9 w-9 text-green-600" />
      </div>

      <h2 className="text-2xl font-bold text-gray-900">
        Password Reset Successful
      </h2>

      <p className="mt-3 text-sm leading-6 text-gray-500">
        Your password has been successfully updated.
        You can now log in using your new password.
      </p>

      <button
        type="button"
        onClick={handleClose}
        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        Back to Login
      </button>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="forgot-password-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal content */}
        {step === "phone" && renderEmailStep()}
        {step === "otp" && renderOtpStep()}
        {step === "password" && renderPasswordStep()}
        {step === "success" && renderSuccessStep()}
      </div>
    </div>
  );
}

