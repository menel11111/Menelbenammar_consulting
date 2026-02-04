import { Zap, TrendingDown, Clock, Rocket, Link, Lightbulb, BarChart3 } from 'lucide-react';

const useCases = [
  {
    icon: Zap,
    text: 'Build AI-powered websites that convert visitors into customers',
  },
  {
    icon: TrendingDown,
    text: 'Reduce operational costs by 40% through intelligent automation',
  },
  {
    icon: Clock,
    text: 'Save 20+ hours per week on manual tasks',
  },
  {
    icon: Rocket,
    text: 'Launch your startup with optimized financial and operational structure',
  },
  {
    icon: Link,
    text: 'Connect 10+ tools into one seamless workflow',
  },
  {
    icon: Lightbulb,
    text: 'Get strategic guidance from business planning to technical execution',
  },
  {
    icon: BarChart3,
    text: 'Scale efficiently with AI handling routine operations',
  },
];

export function UseCases() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Real-World Impact
          </h2>
          <p className="text-lg text-slate-600">
            See what's possible with the right solutions 💡
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-gradient-to-br from-white to-pink-50 rounded-2xl border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                <useCase.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-slate-700 pt-2">{useCase.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
