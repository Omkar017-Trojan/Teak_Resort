import {
  Navbar,
  HeroSection,
  TrustStrip,
  AboutSection,
  AmenitiesSection,
  StatsBand,
  AccommodationSection,
  ExperiencesSection,
  GallerySection,
  VideoSection,
  PackagesSection,
  ReviewsSection,
  LocationSection,
  FaqSection,
  ContactSection,
  Footer,
  BackToTop,
} from "@/components";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <TrustStrip />
      <AboutSection />
      <AmenitiesSection />
      <StatsBand />
      <AccommodationSection />
      <ExperiencesSection />
      <GallerySection />
      <VideoSection />
      <PackagesSection />
      <ReviewsSection />
      <LocationSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <BackToTop />
    </main>
  );
}