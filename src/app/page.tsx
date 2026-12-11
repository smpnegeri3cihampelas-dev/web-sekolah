import fs from 'fs';
import path from 'path';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import LogoCarousel from '@/components/LogoCarousel';
import BentoNews from '@/components/BentoNews';
import About from '@/components/About';
import Curriculum from '@/components/Curriculum';
import Calendar from '@/components/Calendar';
import Gallery from '@/components/Gallery';
import Extracurricular from '@/components/Extracurricular';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function getHeroSlides(): string[] {
  try {
    const dir = path.join(process.cwd(), 'public', 'slideheroes');
    if (!fs.existsSync(dir)) return [];
    const files = fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
    return files.map((f) => `/slideheroes/${f}`);
  } catch {
    return [];
  }
}

export default function Home() {
  const heroSlides = getHeroSlides();

  return (
    <main className="flex flex-col items-center justify-center w-full min-h-screen bg-[#f8fafc]">
      <Navbar />
      <Hero slides={heroSlides} />
      <LogoCarousel />
      <BentoNews />
      <About />
      <Calendar />
      <Curriculum />
      <Gallery />
      <Extracurricular />
      <Contact />
      <Footer />
    </main>
  );
}


