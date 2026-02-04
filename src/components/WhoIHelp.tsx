import { Rocket, TrendingUp, Building2 } from 'lucide-react';

const clientTypes = [
  {
    icon: Rocket,
    title: 'Startups',
    tagline: 'Launch with AI-powered infrastructure from day one',
    benefits: [
      'Financial planning and operational setup',
      'Scalable automation systems that grow with you',
      'Technical consulting for non-technical founders',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Growing Companies',
    tagline: 'Scale operations without scaling headcount',
    benefits: [
      'AI integration into existing systems',
      'Process optimization and workflow automation',
      'Strategic technology roadmaps',
    ],
  },
  {
    icon: Building2,
    title: 'Enterprises',
    tagline: 'Modernize operations with intelligent automation',
    benefits: [
      'Complex system integrations and migrations',
      'Custom AI-powered solutions',
      'Change management and team training',
    ],
  },
];

export function WhoIHelp() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Who I Help
          </h2>
          <p className="text-lg text-slate-600">
            Tailored solutions for every stage of growth 🚀
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {clientTypes.map((client, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-white to-pink-50 rounded-3xl p-8 border-2 border-pink-200 hover:border-pink-400 hover:shadow-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <client.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-slate-800">{client.title}</h3>
              <p className="text-pink-600 font-medium mb-6 italic">"{client.tagline}"</p>
              <ul className="space-y-3">
                {client.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-600">
                    <span className="text-pink-500 mt-1 flex-shrink-0">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
