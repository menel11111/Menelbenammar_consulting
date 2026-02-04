import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { WhoIHelp } from './components/WhoIHelp';
import { HowIHelp } from './components/HowIHelp';
import { UseCases } from './components/UseCases';
import { MyApproach } from './components/MyApproach';
import { Consulting } from './components/Consulting';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Services />
      <WhyWorkWithMe />
      <WhoIHelp />
      <HowIHelp />
      <UseCases />
      <MyApproach />
      <Consulting />
      <Credentials />
      <Contact />
      <Footer />
    </div>
  );
}