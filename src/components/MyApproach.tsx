import { Search, Lightbulb, Wrench, TrendingUp, HeadphonesIcon } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description: 'Understand your business, challenges, and goals',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Strategize',
    description: 'Design automation roadmap and technical architecture',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Build',
    description: 'Implement AI-powered solutions and integrations',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Optimize',
    description: 'Test, refine, and maximize efficiency',
  },
  {
    number: '05',
    icon: HeadphonesIcon,
    title: 'Support',
    description: 'Ongoing consulting and system maintenance',
  },
];

export function MyApproach() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            My Approach
          </h2>
          <p className="text-lg text-slate-600">
            A proven process for successful transformation ✨
          </p>
        </div>
        
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 rounded-full"></div>
          
          <div className="grid md:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-3xl p-6 border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all group">
                  <div className="flex flex-col items-center text-center">
                    <div className="text-4xl font-bold text-pink-200 mb-4">{step.number}</div>
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xl">
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-800">{step.title}</h3>
                    <p className="text-slate-600 text-sm">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
