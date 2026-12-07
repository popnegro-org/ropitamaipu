import Navbar from '@/components/Navbar';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Hero from '@/components/Hero';
import Catalog from '@/components/Catalog';
import HowToBuy from '@/components/HowToBuy';
import InfoSection from '@/components/InfoSection';
import InstagramSection from '@/components/InstagramSection';
import Footer from '@/components/Footer';
import FaqSection from '@/components/FaqSection';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <HowToBuy />
        <InfoSection />
        <FaqSection />
        <InstagramSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
