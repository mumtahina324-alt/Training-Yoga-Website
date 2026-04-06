import CustomerSection from "./Component/CustomerSection";
import Footer from "./Component/Footer";
import HeaderSection from "./Component/HeaderSection";
import HeroSection from "./Component/HeroSection";
import InstructorSection from "./Component/InstructorSection";
import JourneySection from "./Component/JourneySection";
import MeetSection from "./Component/MeetSection";
import NavSection from "./Component/NavSection";
import YogaPage from "./Component/YogaPage";

export default function App() {
  return (
    <div>
      <HeaderSection />
      <NavSection />
      <HeroSection />
      <JourneySection />
      <YogaPage />
      <MeetSection />
      <InstructorSection />
      <CustomerSection />
      <Footer />
    </div>
  );
}
