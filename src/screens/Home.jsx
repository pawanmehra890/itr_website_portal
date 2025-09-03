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
            {/*<ConnectSection />*/}
        </>
    );
}

export default Home;
