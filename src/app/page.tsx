import HomeHero from "@/components/HomeHero";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-mist">
      <main id="main">
        <HomeHero />
      </main>
      <SiteFooter />
    </div>
  );
}
