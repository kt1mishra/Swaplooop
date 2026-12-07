import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Lock, Phone, User, Building, ShieldCheck, Sparkles } from "lucide-react"

export default function SignUpForm({
  onSuccess,
  onSwitchToSignIn,
  onSubmitEmail,
  onSendOtp,
  onVerifyOtp,
  defaultMethod = "email"
}) {
  const [method, setMethod] = useState(defaultMethod)
  const [fullName, setFullName] = useState("")
  const [college, setCollege] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [agreeTerms, setAgreeTerms] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  // Phone OTP state
  const [phone, setPhone] = useState("")
  const [phoneStep, setPhoneStep] = useState("enter_phone") // 'enter_phone' | 'enter_otp'
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [demoOtp, setDemoOtp] = useState("123456")
  const [timer, setTimer] = useState(30)

  // Handle email sign up
  const handleEmailSubmit = async (e) => {
    e?.preventDefault()
    setErrorMessage("")
    if (!fullName || !email || !password) {
      setErrorMessage("Please fill in your name, email, and password")
      return
    }
    if (!agreeTerms) {
      setErrorMessage("Please accept the terms & conditions to proceed")
      return
    }
    setIsLoading(true)
    try {
      if (onSubmitEmail) {
        await onSubmitEmail({ name: fullName, college, email, password })
      } else if (onSuccess) {
        onSuccess({ name: fullName, college, email })
      }
    } catch (err) {
      setErrorMessage(err.message || "Failed to create account")
    } finally {
      setIsLoading(false)
    }
  }

  // Handle send phone OTP
  const handleSendPhoneOtp = async (e) => {
    e?.preventDefault()
    setErrorMessage("")
    if (!fullName) {
      setErrorMessage("Please enter your full name first")
      return
    }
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
    } catch (err) {
      setPhoneStep("enter_otp")
    } finally {
      setIsLoading(false)
    }
  }

  // Handle OTP digit changes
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
      const nextInput = document.getElementById(`signup-otp-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  // Handle verify phone OTP
  const handleVerifyOtpSubmit = async (e) => {
    e?.preventDefault()
    setErrorMessage("")
    const code = otp.join("")
    if (code.length !== 6) {
      setErrorMessage("Please enter the complete 6-digit verification code")
      return
    }
    setIsLoading(true)
    try {
      if (onVerifyOtp) {
        await onVerifyOtp({
          phone: phone.replace(/[^\d]/g, "").slice(-10),
          otp: code,
          name: fullName,
          college: college || "Campus Community"
        })
      } else if (onSuccess) {
        onSuccess({ name: fullName, college, phone })
      }
    } catch (err) {
      setErrorMessage(err.message || "Invalid OTP code. Try demo code 123456.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md rounded-2xl shadow-xl border border-slate-200 bg-white">
      <CardContent className="p-6 sm:p-8 flex flex-col gap-5">
        {/* Header */}
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Create Account</h2>
          <p className="text-sm text-slate-500">
            Join SwapLoop to buy, sell, and connect with students on campus
          </p>
        </div>

        {/* Method Toggle */}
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
            Sign Up with Email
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

        {/* Common Name field for both */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-name">Full Name</Label>
          <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
            <User className="h-5 w-5 text-slate-400 shrink-0" />
            <Input
              id="signup-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              required
              className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="signup-college">College / Hostel (Optional)</Label>
          <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
            <Building className="h-5 w-5 text-slate-400 shrink-0" />
            <Input
              id="signup-college"
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="e.g. Delhi University / Block B"
              className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
            />
          </div>
        </div>

        {/* EMAIL SIGN UP */}
        {method === "email" && (
          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="signup-email">Campus or Personal Email</Label>
              <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                <Mail className="h-5 w-5 text-slate-400 shrink-0" />
                <Input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@college.edu or email@domain.com"
                  required
                  className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="signup-password">Create Password</Label>
              <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                <Lock className="h-5 w-5 text-slate-400 shrink-0" />
                <Input
                  id="signup-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <Checkbox
                id="agree"
                checked={agreeTerms}
                onCheckedChange={(checked) => setAgreeTerms(!!checked)}
              />
              <Label htmlFor="agree" className="text-xs font-normal text-slate-600 cursor-pointer">
                I agree to the <span className="text-[#ea580c] underline">Terms of Service</span> and <span className="text-[#ea580c] underline">Campus Marketplace Policy</span>
              </Label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              variant="default"
              className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99] mt-1"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>
        )}

        {/* PHONE OTP SIGN UP */}
        {method === "phone" && (
          <div className="flex flex-col gap-4">
            {phoneStep === "enter_phone" ? (
              <form onSubmit={handleSendPhoneOtp} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="signup-phone">Mobile Phone Number</Label>
                  <div className="flex items-center border border-slate-200 rounded-lg h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white overflow-hidden">
                    <span className="px-3 bg-slate-50 border-r border-slate-200 text-sm font-semibold text-slate-700 h-full flex items-center">
                      +91
                    </span>
                    <div className="flex items-center gap-2 px-3 flex-1">
                      <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                      <Input
                        id="signup-phone"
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
                    Instant verification via SMS OTP
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  variant="default"
                  className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99]"
                >
                  {isLoading ? "Sending OTP..." : "Get OTP Code"}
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
                    onClick={() => setOtp(demoOtp.split(""))}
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
                        id={`signup-otp-${idx}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Backspace" && !digit && idx > 0) {
                            document.getElementById(`signup-otp-${idx - 1}`)?.focus()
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
                  {isLoading ? "Verifying..." : "Verify & Complete Signup"}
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
              Or sign up with
            </span>
          </div>
        </div>

        {/* Social login buttons */}
        <div className="flex flex-col gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (onSuccess) onSuccess({ name: fullName || "Google User", email: "google.user@campus.edu" })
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
              if (onSuccess) onSuccess({ name: fullName || "Apple User", email: "apple.user@icloud.com" })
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
              if (onSuccess) onSuccess({ name: fullName || "GitHub User", email: "github.dev@campus.edu" })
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

        {/* Sign In Link */}
        <p className="text-center text-sm text-slate-500 mt-1">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToSignIn}
            className="text-[#ea580c] font-semibold cursor-pointer hover:underline"
          >
            Sign In
          </button>
        </p>
      </CardContent>
    </Card>
  )
}
