import Header from '@/components/Header';
import Hero from '@/sections/Hero';
import Modes from '@/sections/Modes';
import Maps from '@/sections/Maps';
import Weapons from '@/sections/Weapons';
import Why from '@/sections/Why';
import Footer from '@/sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-page-gradient">
      <Header />
      <main>
        <Hero />
        <Modes />
        <Maps />
        <Weapons />
        <Why />
      </main>
      <Footer />
    </div>
  );
}

export default App;
