import { dfDisplay } from "@/components/apps/driveflow/font";
import {
  HomeHero,
  HomeMarquee,
  HomeApps,
  HomeAbout,
  HomeFinalCta,
} from "@/components/home";

export default function HomePage() {
  return (
    <div data-page="home" className={`${dfDisplay.variable} bg-white text-ink`}>
      <HomeHero />
      <HomeMarquee />
      <HomeApps />
      <HomeAbout />
      <HomeFinalCta />
    </div>
  );
}
