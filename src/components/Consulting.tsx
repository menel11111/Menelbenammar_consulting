import { Target, DollarSign, Code, Building, BarChart, Users } from 'lucide-react';

const consultingServices = [
  {
    icon: Target,
    title: 'Strategic AI Adoption Planning',
  },
  {
    icon: DollarSign,
    title: 'Financial Project Management for Startups',
  },
  {
    icon: Code,
    title: 'Technical Architecture Consulting',
  },
  {
    icon: Building,
    title: 'Backend/Frontend Infrastructure Design',
  },
  {
    icon: BarChart,
    title: 'Operational Efficiency Audits',
  },
  {
    icon: Users,
    title: 'Team Training & AI Education',
  },
];

export function Consulting() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Consulting Services
          </h2>
          <p className="text-lg text-slate-600">
            Strategic guidance that bridges business and technology 💼
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {consultingServices.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-purple-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-slate-800">{service.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
