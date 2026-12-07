import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Lock, Phone, KeyRound, User, ArrowRight, ShieldCheck, Sparkles } from "lucide-react"

export default function SignInForm({
  onSuccess,
  onSwitchToSignUp,
  onSubmitEmail,
  onSendOtp,
  onVerifyOtp,
  defaultMethod = "email" // 'email' | 'phone'
}) {
  const [method, setMethod] = useState(defaultMethod)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  // Phone OTP state
  const [phone, setPhone] = useState("")
  const [phoneStep, setPhoneStep] = useState("enter_phone") // 'enter_phone' | 'enter_otp'
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [demoOtp, setDemoOtp] = useState("123456")
  const [timer, setTimer] = useState(30)
  const [canResend, setCanResend] = useState(false)

  // Handle email login
  const handleEmailSubmit = async (e) => {
    e?.preventDefault()
    setErrorMessage("")
    if (!email || !password) {
      setErrorMessage("Please enter both email and password")
      return
    }
    setIsLoading(true)
    try {
      if (onSubmitEmail) {
        await onSubmitEmail({ email, password, rememberMe })
      } else {
        // Fallback demo
        if (onSuccess) onSuccess({ email, name: email.split("@")[0] })
      }
    } catch (err) {
      setErrorMessage(err.message || "Failed to sign in. Check your credentials.")
    } finally {
      setIsLoading(false)
    }
  }

  // Handle phone OTP request
  const handleSendPhoneOtp = async (e) => {
    e?.preventDefault()
    setErrorMessage("")
    const cleanNum = phone.replace(/[^\d]/g, "").slice(-10)
    if (cleanNum.length !== 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number")
      return
    }
    setIsLoading(true)
    try {
      if (onSendOtp) {
        const res = await onSendOtp(cleanNum)
        if (res?.demoOtp) setDemoOtp(res.demoOtp)
      }
      setPhoneStep("enter_otp")
      setTimer(30)
      setCanResend(false)
    } catch (err) {
      setPhoneStep("enter_otp")
    } finally {
      setIsLoading(false)
    }
  }

  // Handle OTP digit input
  const handleOtpDigitChange = (index, val) => {
    if (val.length > 1) {
      const chars = val.replace(/\D/g, "").slice(0, 6).split("")
      const updated = [...otp]
      chars.forEach((c, i) => { if (i < 6) updated[i] = c })
      setOtp(updated)
      return
    }
    const updated = [...otp]
    updated[index] = val
    setOtp(updated)
    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  // Handle verify OTP
  const handleVerifyOtpSubmit = async (e) => {
    e?.preventDefault()
    setErrorMessage("")
    const code = otp.join("")
    if (code.length !== 6) {
      setErrorMessage("Please enter the complete 6-digit OTP")
      return
    }
    setIsLoading(true)
    try {
      if (onVerifyOtp) {
        await onVerifyOtp({ phone: phone.replace(/[^\d]/g, "").slice(-10), otp: code })
      } else if (onSuccess) {
        onSuccess({ phone, name: `Student (${phone.slice(-4)})` })
      }
    } catch (err) {
      setErrorMessage(err.message || "Invalid OTP. Use demo OTP 123456.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md rounded-2xl shadow-xl border border-slate-200 bg-white">
      <CardContent className="p-6 sm:p-8 flex flex-col gap-5">
        {/* Header */}
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome Back</h2>
          <p className="text-sm text-slate-500">
            Sign in to access your purchases, listings, and messages
          </p>
        </div>

        {/* Method Toggle: Email vs Phone */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => { setMethod("email"); setErrorMessage(""); }}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              method === "email"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Email Login
          </button>
          <button
            type="button"
            onClick={() => { setMethod("phone"); setErrorMessage(""); }}
            className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              method === "phone"
                ? "bg-white text-[#ea580c] shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            Phone (OTP)
          </button>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-3 text-xs bg-red-50 text-red-700 border border-red-200 rounded-lg flex items-center gap-2">
            <span className="font-semibold">Error:</span> {errorMessage}
          </div>
        )}

        {/* EMAIL LOGIN FORM */}
        {method === "email" && (
          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
            {/* Email */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                <Mail className="h-5 w-5 text-slate-400 shrink-0" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                <Lock className="h-5 w-5 text-slate-400 shrink-0" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                />
              </div>
            </div>

            {/* Remember me & Forgot */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(!!checked)}
                />
                <Label htmlFor="remember" className="text-sm font-normal text-slate-600 cursor-pointer">
                  Remember me
                </Label>
              </div>
              <button
                type="button"
                onClick={() => alert("Password reset link sent to demo email!")}
                className="text-sm text-[#ea580c] hover:text-[#ea580c] hover:underline font-medium"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading}
              variant="default"
              className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99] mt-1"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        )}

        {/* PHONE OTP LOGIN FORM */}
        {method === "phone" && (
          <div className="flex flex-col gap-4">
            {phoneStep === "enter_phone" ? (
              <form onSubmit={handleSendPhoneOtp} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">Mobile Phone Number</Label>
                  <div className="flex items-center border border-slate-200 rounded-lg h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white overflow-hidden">
                    <span className="px-3 bg-slate-50 border-r border-slate-200 text-sm font-semibold text-slate-700 h-full flex items-center">
                      +91
                    </span>
                    <div className="flex items-center gap-2 px-3 flex-1">
                      <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                      <Input
                        id="phone"
                        type="tel"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                        placeholder="9876543210"
                        required
                        className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#ea580c]" />
                    We'll send a 6-digit verification code via SMS
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  variant="default"
                  className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99]"
                >
                  {isLoading ? "Sending OTP..." : "Get Verification Code"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtpSubmit} className="flex flex-col gap-4">
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#0b2546] font-semibold block">OTP sent to +91 {phone}</span>
                    <span className="text-[#ea580c]">Demo Code: <strong>{demoOtp}</strong></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOtp(demoOtp.split(""))
                    }}
                    className="px-2.5 py-1 bg-[#0b2546] hover:bg-[#ea580c] text-white font-medium rounded-lg shadow-xs"
                  >
                    Auto-Fill
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  <Label>Enter 6-Digit Code</Label>
                  <div className="grid grid-cols-6 gap-2">
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`otp-input-${idx}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Backspace" && !digit && idx > 0) {
                            document.getElementById(`otp-input-${idx - 1}`)?.focus()
                          }
                        }}
                        className="h-12 text-center text-lg font-bold rounded-lg border border-slate-200 focus:border-[#ea580c] focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white text-slate-900"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <button
                    type="button"
                    onClick={() => setPhoneStep("enter_phone")}
                    className="text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    Change Number
                  </button>
                  <button
                    type="button"
                    onClick={handleSendPhoneOtp}
                    className="text-[#ea580c] hover:underline font-medium"
                  >
                    Resend Code
                  </button>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  variant="default"
                  className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99]"
                >
                  {isLoading ? "Verifying..." : "Verify & Sign In"}
                </Button>
              </form>
            )}
          </div>
        )}

        {/* Divider */}
        <div className="relative my-1">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 text-slate-400 font-medium tracking-wider">
              Or continue with
            </span>
          </div>
        </div>

        {/* Social login buttons */}
        <div className="flex flex-col gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (onSuccess) onSuccess({ name: "Google User", email: "google.user@campus.edu" })
            }}
            className="w-full h-11 rounded-lg flex items-center justify-center gap-3 border-slate-200 hover:bg-slate-50 text-slate-700 font-medium"
          >
            <img
              src="https://cdn.21st.dev/assets/mirror/ba/ba9d249c43ce2f6a5beb69cd4db26ead682241b2b45d1b7d971a4dd70cdf4bc3.svg"
              alt="Google"
              width={18}
              height={18}
            />
            Continue with Google
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (onSuccess) onSuccess({ name: "Apple User", email: "apple.user@icloud.com" })
            }}
            className="w-full h-11 rounded-lg flex items-center justify-center gap-3 border-slate-200 hover:bg-slate-50 text-slate-700 font-medium"
          >
            <img
              src="https://cdn.21st.dev/assets/mirror/9d/9d00ea77a3240f291356c36261c5f45d7fa456f29c97a2f060caf0ed4b9c3231.svg"
              alt="Apple"
              width={18}
              height={18}
            />
            Continue with Apple
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (onSuccess) onSuccess({ name: "GitHub User", email: "github.dev@campus.edu" })
            }}
            className="w-full h-11 rounded-lg flex items-center justify-center gap-3 border-slate-200 hover:bg-slate-50 text-slate-700 font-medium"
          >
            <img
              src="https://cdn.21st.dev/assets/mirror/67/6704db389cf51b36c7a6dc3346134703d2d7b6b0237b60369e83d177c286f64f.svg"
              alt="GitHub"
              width={18}
              height={18}
            />
            Continue with GitHub
          </Button>
        </div>

        {/* Signup Link */}
        <p className="text-center text-sm text-slate-500 mt-1">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToSignUp}
            className="text-[#ea580c] font-semibold cursor-pointer hover:underline"
          >
            Sign Up
          </button>
        </p>
      </CardContent>
    </Card>
  )
}
