import { useCallback } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { BaseUrl } from "../interceptor/baseUrl.js";
import { getStorageValue } from "../interceptor/local.js";

// Load Razorpay script helper
const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            return resolve(true);
        }

        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

export const useRazorpayPayment = ({ userData }) => {
    console.log(userData, 'userData')
    const initiatePayment = useCallback(
        async (formData, onSuccess, onFailure) => {
            try {
                const scriptLoaded = await loadRazorpayScript();
                if (!scriptLoaded) {
                    toast.error("Failed to load Razorpay SDK");
                    return;
                }
                // Calculate final amount dynamically
                const finalAmount = formData?.totalPrice - (formData?.discount || 0) - (formData?.couponDiscount || 0) - (formData?.walletAmount || 0);
                // const finalAmount = 1
                // const finalAmount = 1

                // Call create-order API
                const accessToken = getStorageValue('accessToken');
                if (!accessToken) {
                    toast.error("User not authenticated.");
                    return;
                }

                const orderResponse = await axios.post(
                    `${BaseUrl}api/razorpay/create-order`,
                    {
                        amount: finalAmount
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );

                if (!orderResponse) {
                    toast.error("Failed to create payment order");
                    return;
                }

                const orderId = orderResponse.data?.orderId;
                console.log(orderId)
                if (!orderId) {
                    toast.error("Invalid order ID received");
                    return;
                }

                const options = {
                    key: "rzp_live_yvRrOEyWyCROgF",
                    amount: Math.round(finalAmount * 100), // 1 rupee = 100 paise
                    currency: "INR",
                    name: "ITR Filing Service",
                    description: `Payment for ${formData?.paymentPlan || "service"}`,
                    order_id: orderId, // Use the order ID from API
                    prefill: {
                        name: userData?.firstName || "",
                        email: userData?.email || "",
                        contact: userData?.mobileNumber || "",
                    },
                    theme: { color: "#3399cc" },

                    handler: (response) => {
                        if (typeof onSuccess === "function") {
                            onSuccess({
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_signature: response.razorpay_signature,
                            });
                        }
                    },
                };

                const rzp = new window.Razorpay(options);
                rzp.open();

                rzp.on("payment.failed", (response) => {
                    toast.error(`Payment failed: ${response.error.description}`);
                    if (typeof onFailure === "function") {
                        onFailure(response.error);
                    }
                });

            } catch (error) {
                console.error("Payment initiation error:", error);
                toast.error("Failed to initiate payment. Please try again.");
                if (typeof onFailure === "function") {
                    onFailure(error);
                }
            }
        },
        [userData]
    );

    return { initiatePayment };
};
