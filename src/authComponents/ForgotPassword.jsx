"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { BaseUrl } from "../interceptor/baseUrl.js";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            toast.error("Please enter your email address");
            return;
        }

        const formData = new FormData()
        formData.append("email", email)
        setLoading(true);

        try {
            await axios.post(
                `${BaseUrl}api/v1/users/send-reset-password-link`,
                formData
            );

            toast.success("If your email exists, a reset link has been sent in your email.");
            setEmail("");
            // Do not navigate, just show message
        } catch (error) {
            if (error.response) {
                toast.error(`❌ ${error.response?.data?.message || "Failed to send reset link"}`);
            } else {
                toast.error("❌ Network error. Please try again.");
            }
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
                    <div className="mb-6">
                        <Link to="/SignIn" className="flex items-center text-blue-600 hover:text-blue-800 mb-4">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Sign In
                        </Link>
                        <h2 className="text-3xl font-bold text-blue-700 mb-2">Forgot Password</h2>
                        <p className="text-gray-600 text-sm">
                            Enter your email address and we'll send you a link to reset your password.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-6">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    className="w-full pl-10 pr-4 py-3 rounded-full bg-gray-100 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
                                } text-white font-medium py-3 px-4 rounded-full transition duration-150 ease-in-out mb-4`}
                        >
                            {loading ? (
                                <>
                                    <ClipLoader color="white" loading={loading} size={24} />
                                    <span className="ml-2">Sending...</span>
                                </>
                            ) : (
                                "Send Reset Link"
                            )}
                        </button>

                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                Remember your password?{" "}
                                <Link to="/SignIn" className="text-blue-600 hover:text-blue-800 font-medium">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword; 