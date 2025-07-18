// App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './screens/Home';
import Contact from './screens/Contact';
import Gallery from './screens/Gallery';
import Header from './homeComponents/navbar';
import Footer from './homeComponents/foooter';
import SignupForm from './authComponents/signUp';
import SignIn from './authComponents/Signin';
import AboutUsPage from './screens/aboutUs';
import Service from './screens/service';
import TaxFileDashboard from './sidebar/sidebar';
import ITRWizard from './screens/itrFileStep';
import DirectItr from './screens/directitr';
import { useEffect, useState } from 'react';
import ScrollToTop from './scrolltop';
import SuccessPage from './successmessage';
import { PrivacyPolicy, TermsAndConditions } from './screens/privacyPolicy';
import ProtectedRoute from './protect';
import ForgotPassword from './authComponents/ForgotPassword';
import ResetPassword from './authComponents/ResetPassword';

function AppContent() {
  const location = useLocation();
  const isDashboard = location.pathname === '/TaxFileDashboard';


  // Then use this component in your App.js or layout component
  return (
    <>

      {!isDashboard && <Header />}
      <Routes>
        <Route path="/TaxFileDashboard" element={<TaxFileDashboard />} />
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/SignupForm" element={<SignupForm />} />
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/Service" element={<Service />} />
        <Route path="/itrsteps" element={<ProtectedRoute> <ITRWizard /></ProtectedRoute>} />
        <Route path="/success" element={<SuccessPage />} />


        <Route path="/DirectItr/:itrType" element={<ProtectedRoute><DirectItr /></ProtectedRoute>} />
        <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
        <Route path="/TermsAndConditions" element={<TermsAndConditions />} />
        <Route path="/ForgetPassword" element={<ForgotPassword />} />
        <Route path="/reset-password/?" element={<ResetPassword />} />





        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isDashboard && <Footer />}
    </>
  );
}

function App() {
  return (
    <>

      <Router basename='/'>
        <ScrollToTop />

        <AppContent />
      </Router>
    </>

  );
}

export default App;