"use client";

import { useState } from "react";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";
import { BaseUrl } from "../interceptor/baseUrl.js";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";


const SignupForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredMethod: "phone",
    message: "",
    password: "", referalCode: ""
  });

  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [otpStep, setOtpStep] = useState(false); // show OTP form after signup
  const [otpResendLoading, setOtpResendLoading] = useState(false);
  const [otpResendDisabled, setOtpResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "radio" ? value : value,
    });
  };

  const startResendCountdown = () => {
    setOtpResendDisabled(true);
    let timer = 30;
    setCountdown(timer);

    const interval = setInterval(() => {
      timer -= 1;
      setCountdown(timer);

      if (timer <= 0) {
        clearInterval(interval);
        setOtpResendDisabled(false);
      }
    }, 1000);
  };

  const handleResendOtp = async () => {
    setOtpResendLoading(true);
    try {
      const payload = {
        contactType: "email",
        contactValue: formData.email,
      };

      await axios.post(`${BaseUrl}api/v1/users/resendOtp`, payload);
      toast.success(" OTP sent successfully in your email!");
      startResendCountdown();
    } catch (error) {
      toast.error(
        `Error: ${error.response?.data?.message || "Failed to resend OTP"}`
      );
    } finally {
      setOtpResendLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    console.log(formData.phone, 'hi')
    setLoading(true);

    const payload = {
      fullName: formData.name,
      email: formData.email,
      mobileNumber: Number(formData.phone),
      plainPassword: formData.password,
      description: formData.message || "Registering a new customer.",
      referralCode: formData.referalCode || null
    };

    try {
      const res = await axios.post(
        `${BaseUrl}api/v1/users/createCustomerWithOtp`,
        payload
      );
      toast.success("OTP sent successfully in your email! Please verify.");
      setOtpStep(true); // show OTP form
      startResendCountdown();
    } catch (error) {
      toast.error(
        `Error: ${error.response?.data?.message || "Signup failed"}`
      );

    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    if (!otp || otp.length < 4) {
      toast.error("Please enter a valid OTP.");
      return;
    }

    setLoading(true);

    const otpPayload = {
      contactType: "email",
      contactValue: formData.email,
      otp,
    };

    try {
      const res = await axios.post(
        `${BaseUrl}api/v1/users/verifyOtp`,
        otpPayload
      );
      console.log(res);
      toast.success("✅ OTP verified. Signup complete!");
      localStorage.setItem('accessToken', res?.data?.token);
      navigate('/SignIn');
    } catch (error) {
      toast.error(
        `OTP Verification failed: ${error.response?.data?.message || "Invalid OTP"}`
      );
    } finally {
      setLoading(false);
    }
  };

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

      {/* Right side - Form */}
      <div className="w-full md:w-1/2 p-8 flex items-center justify-center">
        <div className="w-full max-w-md shadow-sm border mt-5 rounded p-10">
          {!otpStep ? (
            <>
              <h2 className="text-3xl font-bold text-blue-700 mb-8">Sign Up</h2>
              <form onSubmit={handleSubmit}>
                {[
                  { name: "name", type: "text", placeholder: "Name" },
                  { name: "email", type: "email", placeholder: "Email" },
                  { name: "phone", type: "tel", placeholder: "Phone" },
                  { name: "referalCode", type: "text", placeholder: "Referral Code" },
                  {
                    name: "password",
                    type: "password",
                    placeholder: "Password",
                  },
                ].map((field) => (
                  <div className="mb-4" key={field.name}>
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.name !== "referalCode"}
                      minLength={field.name === "password" ? 6 : undefined}
                      className="w-full px-4 py-3 rounded-full bg-gray-100 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0"
                    />

                  </div>
                ))}
                <div className="mb-5 flex justify-center underline gap-1">
                  <p className="text-sm">
                    Already Have an Account?
                  </p>
                  <Link to='/SignIn' className="text-sm text-blue-600">
                    Sign in
                  </Link>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
                    } text-white font-medium py-3 px-4 rounded-full transition duration-150 ease-in-out`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <ClipLoader color="white" loading={loading} size={24} />
                      <span className="ml-2">Submitting...</span>
                    </div>
                  ) : (
                    "Signup"
                  )}
                </button>
              </form>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-green-700 mb-8">Verify OTP</h2>
              <form onSubmit={handleOtpSubmit}>
                <div className="mb-4">
                  <input
                    type="number"
                    name="otp"
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    maxLength={6}
                    className="w-full px-4 py-3 rounded-full bg-gray-100 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0"
                    required
                  />
                </div>

                <div className="mb-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={otpResendDisabled || otpResendLoading}
                    className="text-sm text-blue-600 hover:text-blue-800 disabled:text-gray-400"
                  >
                    {otpResendLoading ? (
                      <ClipLoader color="#3b82f6" loading={otpResendLoading} size={16} />
                    ) : (
                      `Resend OTP${countdown > 0 ? ` (${countdown}s)` : ''}`
                    )}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full ${loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
                    } text-white font-medium py-3 px-4 rounded-full transition duration-150 ease-in-out`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <ClipLoader color="white" loading={loading} size={24} />
                      <span className="ml-2">Verifying...</span>
                    </div>
                  ) : (
                    "Verify OTP"
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignupForm;