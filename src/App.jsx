import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Programs from './components/Programs';
import Pricing from './components/Pricing';
import Teachers from './components/Teachers';
import Results from './components/Results';
import Environment from './components/Environment';
import TrialForm from './components/TrialForm';
import Locations from './components/Locations';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <Programs />
        <Pricing />
        <Teachers />
        <Results />
        <Environment />
        <TrialForm />
        <Locations />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
