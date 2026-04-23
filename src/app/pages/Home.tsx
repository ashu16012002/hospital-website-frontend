import { HeroSlider } from "../components/home/HeroSlider";
import { StatsSection } from "../components/home/StatsSection";
import { AboutSection } from "../components/home/AboutSection";
import { DoctorsSection } from "../components/home/DoctorsSection";
import { SpecialitiesSection } from "../components/home/SpecialitiesSection";
import { LocationsSection } from "../components/home/LocationsSection";
import { HealthPackagesSection } from "../components/home/HealthPackagesSection";
import { BlogsSection } from "../components/home/BlogsSection";
import { EventsSection } from "../components/home/EventsSection";
import { TestimonialsSection } from "../components/home/TestimonialsSection";

export function Home() {
  return (
    <div className="pt-20">
      <HeroSlider />
      <StatsSection />
      <AboutSection />
      <DoctorsSection />
      <SpecialitiesSection />
      <LocationsSection />
      <HealthPackagesSection />
      <BlogsSection />
      <EventsSection />
      <TestimonialsSection />
    </div>
  );
}
