// App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './screens/Home.jsx';
import Contact from './screens/Contact.jsx';
import Gallery from './screens/Gallery.jsx';
import Header from './homeComponents/navbar.jsx';
import Footer from './homeComponents/foooter.jsx';
import SignupForm from './authComponents/signUp.jsx';
import SignIn from './authComponents/Signin.jsx';
import AboutUsPage from './screens/aboutUs.jsx';
import Service from './screens/service.jsx';
import TaxFileDashboard from './sidebar/sidebar.jsx';
import ITRWizard from './screens/itrFileStep.jsx';
import DirectItr from './screens/directitr.jsx';
import { useEffect, useState } from 'react';
import ScrollToTop from './scrolltop.jsx';
import SuccessPage from './successmessage.jsx';
import { PrivacyPolicy, TermsAndConditions } from './screens/privacyPolicy.jsx';
import ProtectedRoute from './protect.jsx';
import ForgotPassword from './authComponents/ForgotPassword.jsx';
import ResetPassword from './authComponents/ResetPassword.jsx';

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