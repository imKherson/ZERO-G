import { AppProvider } from "@/components/AppProvider";
import IntroLoader from "@/components/IntroLoader";
import Navbar from "@/components/Navbar";
import HomeLanding from "@/components/HomeLanding";
import BeverageHero from "@/components/BeverageHero";
import BeverageMenu from "@/components/BeverageMenu";
import BrandStory from "@/components/BrandStory";
import Footer from "@/components/Footer";
import ShoppingBagDrawer from "@/components/ShoppingBagDrawer";

export default function Home() {
  return (
    <AppProvider>
      <IntroLoader />
      <Navbar />
      <main>
        <HomeLanding />
        <BeverageHero />
        <BeverageMenu />
        <BrandStory />
      </main>
      <Footer />
      <ShoppingBagDrawer />
    </AppProvider>
  );
}
