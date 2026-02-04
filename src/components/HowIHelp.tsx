import { ArrowRight } from 'lucide-react';

const transformations = [
  { before: 'Manual processes', after: 'Fully automated workflows' },
  { before: 'Generic websites', after: 'AI-powered, intelligent platforms' },
  { before: 'Scattered data', after: 'Unified, automated systems' },
  { before: 'Hours of research', after: 'AI-powered insights in minutes' },
  { before: 'Missed leads', after: 'Automated follow-up and nurturing' },
  { before: 'Unclear strategy', after: 'Clear AI adoption roadmap' },
  { before: 'Technical confusion', after: 'Strategic clarity and execution' },
  { before: 'Slow decision-making', after: 'Real-time data and AI-assisted analysis' },
];

export function HowIHelp() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            How I Help Companies
          </h2>
          <p className="text-lg text-slate-600">
            The transformation journey 🌟
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {transformations.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border-2 border-pink-200 hover:shadow-xl transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="text-slate-500 text-sm mb-1">Before</div>
                  <div className="text-slate-700 font-medium">{item.before}</div>
                </div>
                <ArrowRight className="w-6 h-6 text-pink-500 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                <div className="flex-1">
                  <div className="text-pink-500 text-sm mb-1">After</div>
                  <div className="text-slate-800 font-semibold">{item.after}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
