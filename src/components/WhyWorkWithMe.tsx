import { CheckCircle } from 'lucide-react';

const benefits = [
  {
    title: 'Full-Spectrum Expertise',
    description: 'From business strategy to technical implementation',
  },
  {
    title: 'Backend + Frontend Mastery',
    description: 'Complete understanding of system infrastructure',
  },
  {
    title: 'Business-First Mindset',
    description: 'Business Management graduate who understands operations',
  },
  {
    title: 'Financial & Project Management',
    description: 'Strategic consulting for startups and enterprises',
  },
  {
    title: 'Practical Over Complicated',
    description: 'No over-engineered solutions, just what works',
  },
  {
    title: 'Trilingual Advantage',
    description: 'Serve clients in Arabic, French, and English',
  },
  {
    title: 'Proven Results',
    description: 'Real implementations, not just theory',
  },
  {
    title: 'Fast Execution',
    description: 'Quick learner who delivers reliable systems',
  },
];

export function WhyWorkWithMe() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Why Work With Me
          </h2>
          <p className="text-lg text-slate-600">
            Unique value that sets me apart 💫
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">{benefit.title}</h3>
              <p className="text-slate-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
