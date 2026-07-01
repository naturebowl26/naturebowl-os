import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TodaySpecial from "../components/TodaySpecial";
import WeeklyMenu from "../components/WeeklyMenu";
import Drinks from "../components/Drinks";
import Footer from "../components/Footer";
import Cart from "../components/CartDrawer";
import CartDrawer from "../components/CartDrawer";
import SignatureMenu from "../components/SignatureMenu";
import Categories from "../components/Categories";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Categories />
      
      <TodaySpecial />

      <SignatureMenu />

      <section id="weekly">
        <WeeklyMenu />
      </section>

      {/* Shopping Cart */}

      <Drinks />

      <Footer />

      <CartDrawer />
    </>
  );
}