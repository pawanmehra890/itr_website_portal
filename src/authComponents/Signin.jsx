"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { BaseUrl } from "../interceptor/baseUrl.js";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { setStorageValue } from "../interceptor/local.js";


const SignIn = () => {
  const [formData, setFormData] = useState({
    identifier: "", // email or phone
    password: "",
  });

  const navigate = useNavigate()
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // OTP verification states
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [contactType, setContactType] = useState("email"); // email or phone

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6); // Only allow digits, max 6
    setOtp(value);
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    if (!otp || otp.length < 4) {
      toast.error("Please enter a valid OTP.");
      return;
    }

    setOtpLoading(true);

    const otpPayload = {
      contactType: contactType,
      contactValue: formData.identifier,
      otp,
    };

    try {
      const res = await axios.post(
        `${BaseUrl}api/v1/users/verifyOtp`,
        otpPayload
      );
      console.log(res);
      toast.success("✅ OTP verified. Login successful!");
      setStorageValue('accessToken', res?.data?.token);
      setStorageValue('userId', res?.data?.user?.userId);
      localStorage.setItem('name', res?.data?.user?.fullName)
      console.log(res?.data?.user?.fullName, 'res?.data?.user?.fullName')

    } catch (error) {
      toast.error(
        `OTP Verification failed: ${error.response?.data?.message || "Invalid OTP"}`
      );
    } finally {
      setOtpLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      identifier: formData.identifier,
      password: formData.password,
    };

    try {
      const response = await axios.post(
        `${BaseUrl}api/v1/auth/login`,
        payload
      );
      setStorageValue('accessToken', response?.data?.token)
      setStorageValue('userId', response?.data?.user?.userId)
      localStorage.setItem('name', response?.data?.user?.fullName)
      toast.success("✅ Login successful!");
      navigate('/TaxFileDashboard');


      // You can now save the token, redirect user, etc.
    } catch (error) {
      if (error.response) {
        console.log(error?.response)
        const errorMessage = error.response?.data?.message || error.response?.data;

        // Check if account is not verified
        if (errorMessage && errorMessage.includes("Account not verified")) {
          setShowOtpForm(true);
          // Determine if identifier is email or phone
          const isEmail = formData.identifier.includes('@');
          setContactType(isEmail ? "email" : "phone");
          toast.info("Please verify your account with OTP sent to your email.");
        } else {
          toast.error(`❌ ${errorMessage || "user not found"}`);
        }
      } else {
        toast.error("❌ Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    setShowOtpForm(false);
    setOtp("");
    setOtpLoading(false);
  };

  // OTP Verification Form
  if (showOtpForm) {
    return (
      <div className="flex flex-col md:flex-row bg-white mt-[100px] mb-[100px]">
        {/* Left side - Background image */}
        <div className="w-full md:w-1/2 relative">
          <div className="absolute inset-0 z-10"></div>
          <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: `url(/auth.jpg)` }}
          ></div>
        </div>

        {/* Right side - OTP Form */}
        <div className="w-full md:w-1/2 p-8 flex items-center justify-center">
          <div className="w-full max-w-md shadow-sm border mt-5 rounded p-10">
            <div className="flex items-center   justify-center mb-6">

              <h2 className="text-3xl font-bold text-blue-700">Verify OTP</h2>
            </div>

            <div className="mb-6 text-center">
              <p className="text-gray-600 mb-2">
                OTPs have been sent to your {contactType === "email" ? "email" : "phone"}
              </p>
              <p className="text-sm text-gray-500">
                {formData.identifier}
              </p>
            </div>

            <form onSubmit={handleOtpSubmit}>
              <div className="mb-6">
                <input
                  type="text"
                  value={otp}
                  onChange={handleOtpChange}
                  placeholder="Enter  OTP"
                  className="w-full px-4 py-3 rounded-full bg-gray-100 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0 text-center text-lg font-mono tracking-widest"
                  maxLength={6}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={otpLoading || otp.length < 4}
                className={`w-full ${otpLoading || otp.length < 4
                  ? "bg-gray-400"
                  : "bg-blue-600 hover:bg-blue-700"
                  } text-white font-medium py-3 px-4 rounded-full transition duration-150 ease-in-out`}
              >
                {otpLoading ? (
                  <>
                    <ClipLoader color="white" loading={otpLoading} size={24} />
                    <span className="ml-2">Verifying...</span>
                  </>
                ) : (
                  "Verify OTP"
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Didn't receive OTP?{" "}
                <button
                  onClick={() => {
                    // You can implement resend OTP functionality here
                    toast.info("OTP resent to your email/phone");
                  }}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Resend
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row bg-white mt-[100px] mb-[100px]">
      {/* Left side - Background image */}
      <div className="w-full md:w-1/2 relative">
        <div className="absolute inset-0 z-10">

        </div>
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(/auth.jpg)` }}
        ></div>
      </div>

      {/* Right side - Form */}
      <div className="w-full md:w-1/2 p-8 flex items-center justify-center">
        <div className="w-full max-w-md shadow-sm border mt-5 rounded p-10">
          <h2 className="text-3xl font-bold text-blue-700 mb-8">Sign In</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                type="text"
                name="identifier"
                value={formData.identifier}
                onChange={handleChange}
                placeholder="Email"
                className="w-full px-4 py-3 rounded-full bg-gray-100 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0"
                required
              />
            </div>

            <div className="mb-4 relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-3 pr-12 rounded-full bg-gray-100 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-[10px] top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                  </svg>
                )}
              </button>
            </div>
            <div className="mb-6 flex flex-col items-center space-y-3">
              <div className="flex items-center gap-1">
                <p className="text-sm text-gray-600">
                  Don't have an account?
                </p>
                <Link to='/SignupForm' className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                  Sign up
                </Link>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-xs text-gray-500 px-2">OR</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>
              <div className="flex items-center gap-1">
                <p className="text-sm text-gray-600">
                  Forgot your password?
                </p>
                <Link to='/ForgetPassword' className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                  Reset it
                </Link>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
                } text-white font-medium py-3 px-4 rounded-full transition duration-150 ease-in-out`}
            >
              {loading ?
                (
                  <>
                    <ClipLoader color="white" loading={loading} size={24} />

                  </>
                )
                : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
