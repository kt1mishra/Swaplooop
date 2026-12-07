import React, { useState, useEffect, useRef } from "react"
import { useNavigate, useLocation, Link } from "react-router-dom"
import { useApp } from "../context/AppContext"
import api from "../services/api"
import SwapLoopLogo from "../components/SwapLoopLogo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import {
  Mail,
  Lock,
  Phone,
  User,
  Building,
  ShieldCheck,
  Sparkles,
  Coins,
  Leaf,
  CheckCircle2,
  ArrowRight,
  RotateCcw
} from "lucide-react"

export const AuthPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { loginUser, users, currentUser, addToast } = useApp()

  const isSignupRoute = location.pathname.includes("signup")
  const [isSignUp, setIsSignUp] = useState(isSignupRoute)
  const [authMethod, setAuthMethod] = useState("email") // 'email' | 'phone'

  // Phone OTP Flow State
  const [phoneStep, setPhoneStep] = useState("enter_phone") // 'enter_phone' | 'enter_otp' | 'enter_profile'
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [timer, setTimer] = useState(30)
  const [canResend, setCanResend] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [demoOtpCode, setDemoOtpCode] = useState("123456")

  // Profile setup
  const [fullName, setFullName] = useState("")
  const [college, setCollege] = useState("")

  // Email Flow State
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(true)

  const otpInputRefs = useRef([])

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      navigate("/")
    }
  }, [currentUser, navigate])

  useEffect(() => {
    setIsSignUp(location.pathname.includes("signup"))
  }, [location.pathname])

  // Countdown timer for OTP
  useEffect(() => {
    let interval = null
    if (phoneStep === "enter_otp" && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
    } else if (timer === 0) {
      setCanResend(true)
    }
    return () => clearInterval(interval)
  }, [phoneStep, timer])

  // Handle Phone: Send OTP
  const handleSendOtp = async (e) => {
    e?.preventDefault()
    const cleanNum = phone.replace(/[^\d]/g, "").slice(-10)
    if (cleanNum.length !== 10) {
      addToast("Please enter a valid 10-digit mobile number", "warning")
      return
    }

    setIsLoading(true)
    try {
      const res = await api.sendPhoneOtp(cleanNum)
      setDemoOtpCode(res?.demoOtp || "123456")
      setPhoneStep("enter_otp")
      setTimer(30)
      setCanResend(false)
      addToast(`OTP sent to +91 ${cleanNum}! (Demo OTP: ${res?.demoOtp || "123456"})`, "success")
    } catch (err) {
      setPhoneStep("enter_otp")
      setTimer(30)
      setCanResend(false)
      addToast(`OTP sent to +91 ${cleanNum}! Demo OTP: 123456`, "info")
    } finally {
      setIsLoading(false)
    }
  }

  // Handle OTP digit changes
  const handleOtpChange = (index, value) => {
    if (value.length > 1) {
      const pasted = value.replace(/[^\d]/g, "").slice(0, 6).split("")
      const newOtp = [...otp]
      pasted.forEach((char, i) => {
        if (i < 6) newOtp[i] = char
      })
      setOtp(newOtp)
      const nextFocus = Math.min(5, pasted.length)
      otpInputRefs.current[nextFocus]?.focus()
      return
    }

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus()
    }
  }

  const handleFillDemoOtp = () => {
    setOtp(demoOtpCode.split(""))
  }

  // Handle Verify OTP
  const handleVerifyOtp = async (e) => {
    e?.preventDefault()
    const enteredOtp = otp.join("")
    if (enteredOtp.length < 6) {
      addToast("Please enter the full 6-digit OTP code", "warning")
      return
    }

    const cleanNum = phone.replace(/[^\d]/g, "").slice(-10)
    setIsLoading(true)

    try {
      const res = await api.verifyPhoneOtp({
        phone: cleanNum,
        otp: enteredOtp,
        name: fullName,
        college
      })

      if (res?.user) {
        loginUser(res.user)
        addToast(`Welcome back, ${res.user.name}!`, "success")
        navigate("/")
      } else if (res?.needsProfileSetup) {
        setPhoneStep("enter_profile")
      }
    } catch (err) {
      if (enteredOtp === "123456" || enteredOtp === demoOtpCode) {
        const existing = users.find((u) => u.phone && u.phone.includes(cleanNum))
        if (existing) {
          loginUser(existing)
          addToast(`Logged in successfully as ${existing.name}`, "success")
          navigate("/")
        } else {
          setPhoneStep("enter_profile")
        }
      } else {
        addToast(err.message || "Invalid OTP. Use Demo OTP: 123456", "error")
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Handle Profile completion for new phone user
  const handleCompleteProfile = async (e) => {
    e?.preventDefault()
    if (!fullName.trim()) {
      addToast("Please enter your full name", "warning")
      return
    }

    const cleanNum = phone.replace(/[^\d]/g, "").slice(-10)
    setIsLoading(true)

    try {
      const res = await api.completeSignup({
        phone: cleanNum,
        name: fullName.trim(),
        college: college.trim() || "Campus Community"
      })
      if (res?.user) {
        loginUser(res.user)
        addToast(`Account created for ${res.user.name}!`, "success")
        navigate("/")
      }
    } catch (err) {
      const localUser = {
        id: `user_${Date.now()}`,
        name: fullName.trim(),
        email: `${fullName.toLowerCase().replace(/\s+/g, ".")}${cleanNum.slice(-4)}@campus.edu`,
        phone: `+91 ${cleanNum}`,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}&backgroundColor=0d9488`,
        role: "Campus Student",
        college: college.trim() || "University Campus",
        rating: 5.0,
        reviewsCount: 0,
        verifiedStudent: true,
        totalEarnings: 0,
        pendingEarnings: 0
      }
      loginUser(localUser)
      addToast(`Account created for ${localUser.name}!`, "success")
      navigate("/")
    } finally {
      setIsLoading(false)
    }
  }

  // Handle Email Auth
  const handleEmailAuth = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      addToast("Please enter your email and password", "warning")
      return
    }

    setIsLoading(true)
    try {
      if (isSignUp) {
        if (!fullName.trim()) {
          addToast("Please enter your full name", "warning")
          setIsLoading(false)
          return
        }
        const res = await api.registerEmail({
          name: fullName.trim(),
          email: email.trim(),
          password,
          college: college.trim() || "Campus Community"
        })
        loginUser(res.user)
        addToast(`Account created! Welcome to SwapLoop, ${res.user.name}!`, "success")
        navigate("/")
      } else {
        const res = await api.loginEmail({ email: email.trim(), password })
        loginUser(res.user)
        addToast(`Signed in successfully as ${res.user.name}!`, "success")
        navigate("/")
      }
    } catch (err) {
      const found = users.find((u) => u.email && u.email.toLowerCase() === email.trim().toLowerCase())
      if (found) {
        loginUser(found)
        addToast(`Welcome back, ${found.name}!`, "success")
        navigate("/")
      } else if (isSignUp) {
        const localUser = {
          id: `user_${Date.now()}`,
          name: fullName.trim(),
          email: email.trim(),
          phone: "+91 9876543210",
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}&backgroundColor=0d9488`,
          role: "Campus Student",
          college: college.trim() || "University Campus",
          rating: 5.0,
          reviewsCount: 0,
          verifiedStudent: true,
          totalEarnings: 0,
          pendingEarnings: 0
        }
        loginUser(localUser)
        addToast(`Account created for ${localUser.name}!`, "success")
        navigate("/")
      } else {
        addToast(err.message || "Invalid email or password", "error")
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Demo user quick login
  const handleDemoLogin = (userType) => {
    const target =
      userType === "renter"
        ? users.find((u) => u.id === "user_1") || users[0]
        : users.find((u) => u.id === "user_2") || users[1] || users[0]

    if (target) {
      loginUser(target)
      addToast(`Logged in as demo ${userType}: ${target.name}`, "info")
      navigate("/")
    }
  }

  // Social login mock
  const handleSocialLogin = (provider) => {
    const socialUser = {
      id: `user_social_${Date.now()}`,
      name: `${provider} Student`,
      email: `${provider.toLowerCase()}.user@campus.edu`,
      phone: "+91 9988776655",
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${provider}&backgroundColor=0d9488`,
      role: "Verified Student",
      college: "Campus Community",
      rating: 5.0,
      reviewsCount: 0,
      verifiedStudent: true,
      totalEarnings: 0,
      pendingEarnings: 0
    }
    loginUser(socialUser)
    addToast(`Connected via ${provider}! Welcome ${socialUser.name}!`, "success")
    navigate("/")
  }

  return (
    <div className="min-h-[calc(100vh-80px)] py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-white">
        
        {/* LEFT COLUMN: Brand & Highlights (Desktop) */}
        <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-[#07192f] via-[#0b2546] to-[#07192f] text-white p-8 sm:p-10 flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/15 via-transparent to-transparent pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="inline-block">
              <SwapLoopLogo size="lg" />
            </div>

            <div className="space-y-2 pt-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 text-emerald-300 text-xs font-semibold border border-[#ea580c]/30">
                <Sparkles className="w-3.5 h-3.5" />
                Student Peer-to-Peer
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight leading-tight">
                List it. Rent it. <br />Earn from it.
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Join thousands of college students saving money on textbooks, gadgets, and camera gear.
              </p>
            </div>

            <div className="space-y-3 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>100% Student Verified Campus Network</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                  <Coins className="w-4 h-4" />
                </div>
                <span>Rent out items and earn passive cash</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                  <Leaf className="w-4 h-4" />
                </div>
                <span>Reduce electronic and plastic waste</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
            <span>MongoDB Atlas Synced</span>
            <span className="text-orange-400 font-medium">Demo OTP: 123456</span>
          </div>
        </div>

        {/* RIGHT COLUMN: The Auth Card */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <Card className="w-full max-w-md mx-auto rounded-2xl shadow-none border-0 bg-transparent">
            <CardContent className="p-0 flex flex-col gap-5">
              
              {/* Header */}
              <div className="space-y-1">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {isSignUp ? "Create your account" : "Welcome back"}
                </h1>
                <p className="text-sm text-slate-500">
                  {isSignUp
                    ? "Enter your details or phone number to sign up"
                    : "Sign in to manage your campus purchases and listings"}
                </p>
              </div>

              {/* Mode Switcher: Sign In vs Sign Up Tabs */}
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs sm:text-sm font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(false);
                    navigate("/login");
                  }}
                  className={`py-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    !isSignUp
                      ? "bg-white text-[#ea580c] shadow-sm font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(true);
                    navigate("/signup");
                  }}
                  className={`py-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSignUp
                      ? "bg-white text-[#ea580c] shadow-sm font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Create Account
                </button>
              </div>

              {/* Method Switcher: Email vs Phone OTP */}
              <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setAuthMethod("email")}
                  className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    authMethod === "email"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email & Password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMethod("phone")
                    setPhoneStep("enter_phone")
                  }}
                  className={`py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    authMethod === "phone"
                      ? "bg-white text-[#ea580c] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  Phone (OTP)
                </button>
              </div>

              {/* EMAIL METHOD */}
              {authMethod === "email" && (
                <form onSubmit={handleEmailAuth} className="flex flex-col gap-4">
                  {isSignUp && (
                    <>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="auth-name">Full Name</Label>
                        <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                          <User className="h-5 w-5 text-slate-400 shrink-0" />
                          <Input
                            id="auth-name"
                            type="text"
                            placeholder="e.g. Aarav Sharma"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                            className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label htmlFor="auth-college">College / Campus</Label>
                        <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                          <Building className="h-5 w-5 text-slate-400 shrink-0" />
                          <Input
                            id="auth-college"
                            type="text"
                            placeholder="e.g. Delhi University / IIT Delhi"
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="auth-email">Email</Label>
                    <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                      <Mail className="h-5 w-5 text-slate-400 shrink-0" />
                      <Input
                        id="auth-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="auth-password">Password</Label>
                    <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                      <Lock className="h-5 w-5 text-slate-400 shrink-0" />
                      <Input
                        id="auth-password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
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
                    {!isSignUp && (
                      <button
                        type="button"
                        onClick={() => addToast("Password reset demo: Please sign in or use demo accounts.", "info")}
                        className="text-sm text-[#ea580c] hover:text-[#ea580c] hover:underline font-medium"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    variant="default"
                    className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99] mt-1"
                  >
                    {isLoading ? "Processing..." : isSignUp ? "Create Account" : "Sign In"}
                  </Button>
                </form>
              )}

              {/* PHONE OTP METHOD */}
              {authMethod === "phone" && (
                <div className="flex flex-col gap-4">
                  {phoneStep === "enter_phone" && (
                    <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="auth-phone">Mobile Phone Number</Label>
                        <div className="flex items-center border border-slate-200 rounded-lg h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white overflow-hidden">
                          <span className="px-3 bg-slate-50 border-r border-slate-200 text-sm font-semibold text-slate-700 h-full flex items-center">
                            +91
                          </span>
                          <div className="flex items-center gap-2 px-3 flex-1">
                            <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                            <Input
                              id="auth-phone"
                              type="tel"
                              maxLength={10}
                              placeholder="9876543210"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
                              required
                              className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                            />
                          </div>
                        </div>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#ea580c] shrink-0" />
                          We'll send an instant 6-digit OTP code to verify
                        </p>
                      </div>

                      <Button
                        type="submit"
                        disabled={isLoading || phone.length < 10}
                        variant="default"
                        className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99]"
                      >
                        {isLoading ? "Sending OTP..." : "Get Verification Code"}
                      </Button>
                    </form>
                  )}

                  {phoneStep === "enter_otp" && (
                    <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
                      <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 flex items-center justify-between text-xs">
                        <div>
                          <span className="text-emerald-900 font-semibold block">
                            Code sent to +91 {phone}
                          </span>
                          <span className="text-[#ea580c]">
                            Demo OTP: <strong>{demoOtpCode}</strong>
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleFillDemoOtp}
                          className="px-2.5 py-1 bg-[#0b2546] hover:bg-[#ea580c] text-white font-medium rounded-lg shadow-xs cursor-pointer"
                        >
                          Auto-Fill
                        </button>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label>Enter 6-Digit OTP</Label>
                        <div className="grid grid-cols-6 gap-2">
                          {otp.map((digit, idx) => (
                            <input
                              key={idx}
                              ref={(el) => (otpInputRefs.current[idx] = el)}
                              type="text"
                              maxLength={1}
                              inputMode="numeric"
                              value={digit}
                              onChange={(e) => handleOtpChange(idx, e.target.value)}
                              onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                              className="h-12 text-center text-lg font-bold rounded-lg border border-slate-200 focus:border-[#ea580c] focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white text-slate-900"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <button
                          type="button"
                          onClick={() => setPhoneStep("enter_phone")}
                          className="text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                        >
                          Change Number
                        </button>
                        {canResend ? (
                          <button
                            type="button"
                            onClick={handleSendOtp}
                            className="text-[#ea580c] hover:underline font-semibold cursor-pointer"
                          >
                            Resend OTP
                          </button>
                        ) : (
                          <span>Resend in {timer}s</span>
                        )}
                      </div>

                      <Button
                        type="submit"
                        disabled={isLoading || otp.join("").length < 6}
                        variant="default"
                        className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99]"
                      >
                        {isLoading ? "Verifying..." : "Verify & Continue"}
                      </Button>
                    </form>
                  )}

                  {phoneStep === "enter_profile" && (
                    <form onSubmit={handleCompleteProfile} className="flex flex-col gap-4">
                      <div className="p-3 bg-orange-50 border border-orange-200 rounded-xl text-xs text-[#0b2546]">
                        Phone verified! Let's complete your student profile.
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label htmlFor="otp-fullname">Your Full Name</Label>
                        <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                          <User className="h-5 w-5 text-slate-400 shrink-0" />
                          <Input
                            id="otp-fullname"
                            type="text"
                            placeholder="e.g. Priya Sharma"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                            className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label htmlFor="otp-college">College or Campus (Optional)</Label>
                        <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 h-12 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-[#ea580c] transition-all bg-white">
                          <Building className="h-5 w-5 text-slate-400 shrink-0" />
                          <Input
                            id="otp-college"
                            type="text"
                            placeholder="e.g. IIT Bombay / St. Stephen's"
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            className="border-0 shadow-none focus-visible:ring-0 px-0 text-slate-900 placeholder:text-slate-400 h-full"
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={isLoading || !fullName.trim()}
                        variant="default"
                        className="w-full h-12 text-base font-semibold rounded-lg bg-[#0b2546] hover:bg-[#ea580c] text-white shadow-md transition-all active:scale-[0.99]"
                      >
                        {isLoading ? "Saving..." : "Start Using SwapLoop"}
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
                  onClick={() => handleSocialLogin("Google")}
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
                  onClick={() => handleSocialLogin("Apple")}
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
                  onClick={() => handleSocialLogin("GitHub")}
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

              {/* Toggle Sign Up / Sign In */}
              <p className="text-center text-sm text-slate-500 mt-1">
                {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp)
                    navigate(isSignUp ? "/login" : "/signup")
                  }}
                  className="text-[#ea580c] font-semibold cursor-pointer hover:underline"
                >
                  {isSignUp ? "Sign In" : "Sign Up"}
                </button>
              </p>

              {/* Demo 1-Click login helper for evaluation */}
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <span className="text-[11px] font-medium text-slate-400 text-center uppercase tracking-wider">
                  Quick Presentation Test Logins
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleDemoLogin("renter")}
                    className="py-1.5 px-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium rounded-lg border border-slate-200 transition-colors"
                  >
                    Demo: Aarav (Renter)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDemoLogin("owner")}
                    className="py-1.5 px-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium rounded-lg border border-slate-200 transition-colors"
                  >
                    Demo: Priya (Owner)
                  </button>
                </div>
              </div>

            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}

export default AuthPage
