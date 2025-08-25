import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scroller } from 'react-scroll';
import Header from '../homeComponents/navbar.jsx';
import HeroSection from '../homeComponents/herosection.jsx';
import ProcessFlow from '../homeComponents/EasyStepsFileItr.jsx';
import PromotionCard from '../homeComponents/serviceCard.jsx';
import WhyChooseUs from '../homeComponents/whychooseus.jsx';
import PlansSection from '../homeComponents/PremiumCard.jsx';
import BenefitsSection from '../homeComponents/benefitsection.jsx';
import ConnectSection from '../homeComponents/connectsection.jsx';
import RealBenefitsSection from '../homeComponents/realbenefitsection.jsx';
import TeamSection from '../homeComponents/teamSection.js';
import TestimonialSlider from '../homeComponents/testinomial.jsx';
import FaqPage from './faq.jsx';

function Home() {
  const location = useLocation();

  useEffect(() => {
    // Check if we need to scroll to a specific section after navigation
    if (location.state?.scrollTo) {
      // Small delay to ensure the page has loaded
      setTimeout(() => {
        scroller.scrollTo(location.state.scrollTo, {
          duration: 800,
          smooth: 'easeInOutQuart',
          offset: -80, // adjust for fixed navbar if needed
        });
      }, 100);
    }
  }, [location.state]);

  useEffect(() => {
    // WhatsApp Chat Widget Integration
    const url = 'https://wati-integration-prod-service.clare.ai/v2/watiWidget.js?93649';
    const s = document.createElement('script');
    s.type = 'text/javascript';
    s.async = true;
    s.src = url;

    const options = {
      "enabled": true,
      "chatButtonSetting": {
        "backgroundColor": "#00e785",
        "ctaText": "Chat with us",
        "borderRadius": "25",
        "marginLeft": "0",
        "marginRight": "20",
        "marginBottom": "20",
        "ctaIconWATI": false,
        "position": "left"
      },
      "brandSetting": {
        "brandName": "Tax File India",
        "brandSubTitle": "undefined",
        "brandImg": "https://www.taxfileindia.in/logo1.png",
        "welcomeText": "Welcome\nHow can we help you?",
        "messageText": "Hello, %0A I have a question about {{page_link}}",
        "backgroundColor": "#00e785",
        "ctaText": "Chat with us",
        "borderRadius": "25",
        "autoShow": false,
        "phoneNumber": "917303166773"
      }
    };

    s.onload = function () {
      if (window.CreateWhatsappChatWidget) {
        window.CreateWhatsappChatWidget(options);
      }
    };

    const x = document.getElementsByTagName('script')[0];
    if (x && x.parentNode) {
      x.parentNode.insertBefore(s, x);
    }

    // Cleanup function to remove the script when component unmounts
    return () => {
      if (s.parentNode) {
        s.parentNode.removeChild(s);
      }
    };
  }, []);

  return (
    <>
      <HeroSection />
      <ProcessFlow />
      <PlansSection />
      <WhyChooseUs />
      <PromotionCard />
      <RealBenefitsSection />
      <BenefitsSection />
      <TestimonialSlider />
      {/* <TeamSection /> */}
      <FaqPage />
      <ConnectSection />
    </>
  );
}

export default Home;
