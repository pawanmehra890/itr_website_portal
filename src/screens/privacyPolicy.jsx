// PrivacyPolicy.jsx
export function PrivacyPolicy() {
    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6 mt-[100px]">
            <h1 className="text-3xl font-bold textblue">Privacy Policy</h1>
            <p>
                At Tax File India, we are committed to protecting your privacy. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your information when you use our
                website or services.
            </p>

            <h2 className="text-xl font-semibold mt-6">Information We Collect</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Personal Information (Name, Email, Phone Number, etc.)</li>
                <li>Financial Documents and Tax Information</li>
                <li>Device and Usage Data (IP Address, Browser Type, etc.)</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6">How We Use Your Information</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>To file your income tax returns and provide related services</li>
                <li>To respond to your inquiries and offer support</li>
                <li>To comply with legal requirements</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6">Data Security</h2>
            <p>
                We use bank-grade encryption, firewalls, and secure servers to protect your information.
                Your data is never shared with third parties without your consent.
            </p>

            <h2 className="text-xl font-semibold mt-6">Changes to This Policy</h2>
            <p>
                We may update this Privacy Policy from time to time. Any changes will be reflected on this
                page with an updated effective date.
            </p>
        </div>
    );
}

// TermsAndConditions.jsx
export function TermsAndConditions() {
    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
            <h1 className="text-3xl font-bold textblue">Terms and Conditions</h1>
            <p>
                These Terms and Conditions govern your use of the Tax File India platform. By accessing or
                using our services, you agree to be bound by these terms.
            </p>

            <h2 className="text-xl font-semibold mt-6">Use of Services</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>You must be 18 years or older to use our services.</li>
                <li>Provide accurate and complete information during registration and tax filing.</li>
                <li>You are responsible for maintaining the confidentiality of your account.</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6">Limitation of Liability</h2>
            <p>
                Tax File India shall not be liable for any indirect, incidental, or consequential damages
                resulting from your use of our services.
            </p>

            <h2 className="text-xl font-semibold mt-6">Termination</h2>
            <p>
                We reserve the right to terminate or suspend your access if you violate any terms or misuse
                the platform.
            </p>

            <h2 className="text-xl font-semibold mt-6">Governing Law</h2>
            <p>
                These terms are governed by the laws of India. Any disputes shall be subject to the
                jurisdiction of courts in Uttar Pradesh, India.
            </p>
        </div>
    );
}
