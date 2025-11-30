import HeroSlider from "/src/Components/HomePageComponents/HeroSlider.jsx";
import AboutJET from "/src/Components/HomePageComponents/AboutJET.jsx";
import Metrics from "/src/Components/HomePageComponents/Metrics.jsx";
import WhyChooseUs from "/src/Components/HomePageComponents/WhyChooseUs.jsx";
import HomeBanner from "/src/Components/HomePageComponents/HomeBanner.jsx";
import OurPatners from "/src/Components/HomePageComponents/OurPatners.jsx";
import Testimonials from "/src/Components/HomePageComponents/Testimonials.jsx";


export default function HomePage() {
  return (
    <>
      <HeroSlider />

      <AboutJET />

      <Metrics />

      <WhyChooseUs />

      <div className="hidden sm:block">
        <HomeBanner />
      </div>

      <OurPatners />

      <Testimonials />

    </>
  );
}
