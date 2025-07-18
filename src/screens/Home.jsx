import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scroller } from 'react-scroll';
import Header from '../homeComponents/navbar';
import HeroSection from '../homeComponents/herosection';
import ProcessFlow from '../homeComponents/EasyStepsFileItr';
import PromotionCard from '../homeComponents/serviceCard';
import WhyChooseUs from '../homeComponents/whychooseus';
import PlansSection from '../homeComponents/PremiumCard';
import BenefitsSection from '../homeComponents/benefitsection';
import ConnectSection from '../homeComponents/connectsection';
import RealBenefitsSection from '../homeComponents/realbenefitsection';
import TeamSection from '../homeComponents/teamSection';
import TestimonialSlider from '../homeComponents/testinomial';
import FaqPage from './faq';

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
