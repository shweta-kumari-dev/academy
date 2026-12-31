import ADCASection from "../components/courseComponents/ADCASection";
import DCASection from "../components/courseComponents/DCASection";
import JuniorSchool from "../components/courseComponents/JuniorSchool";
import PageHero from "../components/courseComponents/PageHero";
import TenthClass from "../components/courseComponents/TenthClass";
import TwelfthStreams from "../components/courseComponents/TwelfthStreams";

export default function Courses() {
  return (
    <div className="bg-background text-on-surface">
      <PageHero />
      <main className="space-y-0">
        <JuniorSchool />
        <TenthClass />
        <TwelfthStreams />
        <DCASection />
        <ADCASection />
      </main>
    </div>
  );
}
