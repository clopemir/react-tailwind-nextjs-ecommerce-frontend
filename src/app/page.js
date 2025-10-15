import HeroComponent from "@/components/HeroComponent";
import NewProducts from "@/components/NewProducts";
import Testimonial from "@/components/Testimonial";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <HeroComponent />
      <NewProducts />
      <Testimonial />
    </main>
  );
}
