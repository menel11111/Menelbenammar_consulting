import { ArrowRight, MapPin } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 px-4 py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="mb-6 flex items-center justify-center gap-2 text-slate-600">
          <MapPin className="w-4 h-4 text-pink-500" />
          <span className="font-medium">Dubai, UAE</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent leading-tight">
          Transform Your Business with AI-Powered Automation & Strategic Consulting
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-700 mb-4 max-w-4xl mx-auto leading-relaxed">
          I help companies streamline operations, build intelligent systems, and scale efficiently through automation, AI integration, and strategic guidance
        </p>
        
        <p className="text-lg text-pink-600 font-semibold mb-10">
          Menel Ben Ammar • AI Automation & Business Consultant ✨
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection('services')}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:shadow-2xl hover:scale-105 transition-all text-lg font-medium"
          >
            Start Your AI Journey
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-pink-600 border-2 border-pink-300 rounded-full hover:bg-pink-50 hover:shadow-xl hover:scale-105 transition-all text-lg font-medium"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </section>
  );
}