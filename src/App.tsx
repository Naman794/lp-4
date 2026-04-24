import Header from './components/Header';
import Hero from './components/Hero';
import QuickAccess from './components/QuickAccess';
import AiAssistant from './components/AiAssistant';
import FindDoctor from './components/FindDoctor';
import TrustNumbers from './components/TrustNumbers';
import Specialities from './components/Specialities';
import Amenities from './components/Amenities';
import HealthPackages from './components/HealthPackages';
import Testimonials from './components/Testimonials';
import CeoNote from './components/CeoNote';
import NewsMedia from './components/NewsMedia';
import HealthInsights from './components/HealthInsights';
import Awards from './components/Awards';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-gray-800">
      <Header />
      <main className="flex-1">
        <Hero />
        <QuickAccess />
        <AiAssistant />
        <FindDoctor />
        <TrustNumbers />
        <Specialities />
        <Amenities />
        <HealthPackages />
        <Testimonials />
        <CeoNote />
        <NewsMedia />
        <HealthInsights />
        <Awards />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
