import FeaturedItems from '../components/FeaturedItems.jsx';
import FeaturesSection from '../components/FeaturesSection.jsx';
import HeroSection from '../components/HeroSection.jsx';
import InnovationSection from '../components/InnovationSection.jsx';
import MaterialsSection from '../components/MaterialsSection.jsx';

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <MaterialsSection />
            <InnovationSection />
            <FeaturesSection />
            <FeaturedItems />
        </>
    );
}