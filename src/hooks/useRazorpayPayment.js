import { useCallback } from "react";
import { toast } from "react-toastify";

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
    const initiatePayment = useCallback(
        async (formData, onSuccess, onFailure) => {
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                toast.error("Failed to load Razorpay SDK");
                return;
            }

            const finalAmount = formData?.totalPrice - formData?.discount - (formData?.couponDiscount || 0);

            const options = {
                key: "rzp_live_yvRrOEyWyCROgF",
                amount: Math.round(finalAmount * 100),
                currency: "INR",
                name: "ITR Filing Service",
                description: `Payment for ${formData?.planType || "service"}`,
                prefill: {
                    name: userData?.fullName || "",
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

            const rzp = new window.Razorpay(options); // ✅ Access from window
            rzp.open();

            rzp.on("payment.failed", (response) => {
                toast.error(`Payment failed: ${response.error.description}`);
                if (typeof onFailure === "function") {
                    onFailure(response.error);
                }
            });
        },
        [userData]
    );

    return { initiatePayment };
};
