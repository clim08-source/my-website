import HomeBeach from "@/components/HomeBeach";
import HomeHero from "@/components/HomeHero";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-mist">
      <main id="main">
        <HomeHero>
          <HomeBeach />
        </HomeHero>
      </main>
      <SiteFooter className="bg-sand text-black" />
    </div>
  );
}
