// import Nav from "@/components/layout/Nav";
// import Footer from "@/components/layout/Footer";
// import Hero from "@/components/sections/Hero";
// import TechStack from "@/components/sections/TechStack";
// import Intro from "@/components/sections/Intro";
// import Services from "@/components/sections/Services";
// import Experience from "@/components/sections/Experience";
// import Projects from "@/components/sections/Projects";
// import Skills from "@/components/sections/Skills";
// import CTA from "@/components/sections/CTA";

// export default function Home() {
//   return (
//     <>
//       <Nav />
//       <main className="max-w-[1200px] mx-auto px-6 pt-32 lg:pt-48 pb-24">
//         <Hero />
//         <TechStack />
//         <Intro />
//         <Services />
//         <Experience />
//         <Projects />
//         <Skills />
//         <CTA />
//       </main>
//       <Footer />
//     </>
//   );
// }

import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TechStack from "@/components/sections/TechStack";
import Intro from "@/components/sections/Intro";
import Services from "@/components/sections/Services";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="max-w-[1200px] mx-auto px-6 pb-24">
       <Hero />
       <TechStack />
       <Intro />
       <Services />
       <Experience />
       <Projects />
       <Skills />
       <CTA />
      </main>
      <Footer />
    </>
  );
}