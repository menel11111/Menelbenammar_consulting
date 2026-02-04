import { Award, GraduationCap } from 'lucide-react';

const credentials = [
  {
    type: 'education',
    title: "Bachelor's in Business Management",
    subtitle: 'Mediterranean School of Business, 2024',
  },
  {
    type: 'cert',
    title: 'AI & Machine Learning Certified',
  },
  {
    type: 'cert',
    title: 'AI Agents Development Specialist',
  },
  {
    type: 'cert',
    title: 'Prompt Engineering Expert',
  },
  {
    type: 'cert',
    title: 'Python for AI Integration',
  },
  {
    type: 'cert',
    title: 'Financial & Project Management Experience',
  },
];

export function Credentials() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Credentials & Education
          </h2>
          <p className="text-lg text-slate-600">
            Backed by solid education and certifications 🎓
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-6 bg-gradient-to-br from-white to-pink-50 rounded-2xl border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                {cred.type === 'education' ? (
                  <GraduationCap className="w-6 h-6 text-white" />
                ) : (
                  <Award className="w-6 h-6 text-white" />
                )}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-slate-800 text-sm">{cred.title}</div>
                {cred.subtitle && <div className="text-slate-600 text-xs mt-1">{cred.subtitle}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
