import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Location from './components/Location';
import Cta from './components/Cta';
import Footer from './components/Footer';
import FloatingTikTok from './components/FloatingTikTok';
import FloatingEmail from './components/FloatingEmail';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Location />
      <Cta />
      <Footer />

      {/* Floating action buttons — last so they sit on top */}
      <FloatingTikTok />
      <FloatingEmail />
      <FloatingWhatsApp />
    </>
  );
}

export default App;