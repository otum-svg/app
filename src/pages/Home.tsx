import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Programs } from "@/components/sections/Programs";
import { Membership } from "@/components/sections/Membership";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { BMICalculator } from "@/components/sections/BMICalculator";
import { Trainers } from "@/components/sections/Trainers";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="bg-[#0B0B0B] min-h-screen text-foreground relative selection:bg-primary selection:text-white">
      {/* Custom Cursor Glow */}
      <motion.div
        className="fixed w-[400px] h-[400px] rounded-full pointer-events-none z-0 hidden lg:block blur-[100px]"
        style={{
          background: "radial-gradient(circle, rgba(255,77,0,0.08) 0%, rgba(0,0,0,0) 70%)",
        }}
        animate={{
          x: mousePosition.x - 200,
          y: mousePosition.y - 200,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <WhyChooseUs />
        <Programs />
        <Membership />
        <Gallery />
        <Testimonials />
        <BMICalculator />
        <Trainers />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
