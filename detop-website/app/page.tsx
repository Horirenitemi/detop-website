import Hero from "@/components/Hero";
import Contact from "@/app/contact/page";
import About from "@/app/about/page";
import Products from "@/app/products/page";
import Wholesale from "@/app/wholesale/page";
import Retail from "@/app/retail/page";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Products />
      <Wholesale />
      <Retail />
      <Contact />

    </main>
  );
}
