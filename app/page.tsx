import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import StateCarousel from "@/components/StateCarousel";
import AboutSplit from "@/components/AboutSplit";
import PopularTrips from "@/components/PopularTrips";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import InstagramGallery from "@/components/InstagramGallery";
import EnquirySection from "@/components/EnquirySection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <StateCarousel />
      <AboutSplit />
      <PopularTrips />
      <WhyChooseUs />
      <Testimonials />
      <InstagramGallery />
      <EnquirySection />
    </>
  );
}
