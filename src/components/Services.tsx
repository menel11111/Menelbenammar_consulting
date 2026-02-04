import { Workflow, Brain, Globe, MessageSquare, Link2, Briefcase, Code, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Workflow,
    title: 'Advanced n8n Automation Solutions',
    tagline: 'Eliminate 80% of repetitive tasks with custom automation workflows',
    features: [
      'Build complex integrations connecting your entire tech stack',
      'End-to-end automation from trigger to execution',
      'Expert-level n8n implementations for any business need',
    ],
  },
  {
    icon: Brain,
    title: 'AI-Powered Business Operations',
    tagline: 'Let AI handle research, analysis, and decision support while you focus on strategy',
    features: [
      'Intelligent task management systems that learn and adapt',
      'Automated content organization and data processing',
      'AI-driven insights for better business decisions',
    ],
  },
  {
    icon: Globe,
    title: 'AI-Powered Website Development',
    tagline: 'Build intelligent websites that work for you 24/7',
    features: [
      'Full-stack AI integration (backend + frontend)',
      'Smart websites with chatbots, automation, and personalization',
      'Convert your website into a lead-generating machine',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Smart AI Assistants & Chatbots',
    tagline: '24/7 customer service without the overhead',
    features: [
      'AI voice and chat systems for reception, support, and engagement',
      'Conversational automation that feels human',
      'Custom AI agents for your specific business needs',
    ],
  },
  {
    icon: Link2,
    title: 'Custom API Integrations',
    tagline: 'Connect any tool to any system - no limitations',
    features: [
      'Seamless data flow between business applications',
      'Build bridges between AI tools and your existing software',
      'Backend and frontend infrastructure expertise',
    ],
  },
  {
    icon: Briefcase,
    title: 'Business & Financial Project Management Consulting',
    tagline: 'Strategic guidance for startups and growing companies',
    features: [
      'Financial planning and project management support',
      'AI adoption roadmaps and implementation strategies',
      'Operational efficiency audits and optimization plans',
    ],
  },
  {
    icon: Code,
    title: 'Full-Stack Development Consulting',
    tagline: 'Deep understanding of backend and frontend infrastructure',
    features: [
      'Architecture design for scalable AI-powered systems',
      'Technical guidance for development teams',
      'Bridge the gap between business goals and technical execution',
    ],
  },
  {
    icon: Sparkles,
    title: 'Prompt Engineering & AI Optimization',
    tagline: 'Get 10x better results from your AI tools',
    features: [
      'Custom AI solutions tailored to your specific needs',
      'Maximize ROI on AI investments',
      'Train your team to leverage AI effectively',
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            What I Offer
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Value-driven solutions that transform your business ✨
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-white to-pink-50 rounded-3xl p-8 border-2 border-pink-200 hover:border-pink-400 hover:shadow-2xl transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 text-slate-800">{service.title}</h3>
                  <p className="text-pink-600 font-medium italic">"{service.tagline}"</p>
                </div>
              </div>
              <ul className="space-y-2 mt-4">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-600">
                    <span className="text-pink-500 mt-1 flex-shrink-0">✓</span>
                    <span>{feature}</span>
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
