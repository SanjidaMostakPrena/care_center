import About from "@/Component/About";
import Banner from "@/Component/Banner";
import Footer from "@/Component/Layout/Footer";
import Services from "@/Component/Services";
import Testimonials from "@/Component/Testimonials";


export const metadata = {
  title: "Care.xyz | Trusted Baby & Elderly Care Services",
  description: "Book trusted baby sitting, elderly and sick care services easily at your home.",
};

export default function Home() {
  return (
    <>
      <Banner />
      <About />
      <Services />
      <Testimonials />
      
    </>
  );
}
