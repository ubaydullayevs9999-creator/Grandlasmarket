import Hero from "../components/Hero";
import Categories from "../components/Categories";
import BrandBanner from "../components/BrandBanner";
import PopularProducts from "../components/PopularProducts";
import WhyUs from "../components/WhyUs";
import About from "../components/About";
import Calculator from "../components/Calculator";
import Steps from "../components/Steps";
import Reviews from "../components/Reviews";
import CtaBanner from "../components/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <BrandBanner />
      <PopularProducts />
      <WhyUs />
      <About />
      <Calculator />
      <Steps />
      <Reviews />
      <CtaBanner />
    </>
  );
}
