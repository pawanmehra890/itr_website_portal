import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { BaseUrl } from "../interceptor/baseUrl.js";

const ResetPassword = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const query = new URLSearchParams(location.search);
    const token = query.get("token");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newPassword || newPassword.length < 6) {
            toast.error("Password must be at least 6 characters.");
            return;
        }
        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }
        setLoading(true);
        try {
            await axios.post(`${BaseUrl}api/v1/users/reset-password`, {
                token,
                newPassword,
            });
            toast.success("Password reset successful! Please sign in.");
            navigate("/SignIn");
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to reset password. Try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="bg-white p-8 rounded shadow text-center">
                    <h2 className="text-2xl font-bold mb-4 text-red-600">Invalid or missing token</h2>
                    <p className="text-gray-600">Please use the link sent to your email.</p>
                </div>
            </div>
        );
    }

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
                    <h2 className="text-3xl font-bold text-blue-700 mb-6">Reset Password</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-6">
                            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">
                                New Password
                            </label>
                            <input
                                type="password"
                                id="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="Enter new password"
                                className="w-full px-4 py-3 rounded-full bg-gray-100 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0"
                                minLength={6}
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Re-enter new password"
                                className="w-full px-4 py-3 rounded-full bg-gray-100 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0"
                                minLength={6}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"} text-white font-medium py-3 px-4 rounded-full transition duration-150 ease-in-out`}
                        >
                            {loading ? (
                                <>
                                    <ClipLoader color="white" loading={loading} size={24} />
                                    <span className="ml-2">Resetting...</span>
                                </>
                            ) : (
                                "Reset Password"
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword; 