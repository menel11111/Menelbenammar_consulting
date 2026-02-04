const techCategories = [
  {
    category: 'Automation & AI',
    tools: [
      { name: 'n8n', level: 'Advanced' },
      { name: 'ChatGPT', level: 'Expert' },
      { name: 'Claude', level: 'Expert' },
      { name: 'DeepSeek', level: 'Advanced' },
      { name: 'AI Agents', level: 'Advanced' },
      { name: 'Prompt Engineering', level: 'Expert' },
    ],
  },
  {
    category: 'Development',
    tools: [
      { name: 'Python', level: 'Intermediate' },
      { name: 'API Integration', level: 'Advanced' },
      { name: 'Backend Infrastructure', level: 'Intermediate' },
      { name: 'Frontend Development', level: 'Intermediate' },
      { name: 'Full-Stack Architecture', level: 'Intermediate' },
    ],
  },
  {
    category: 'Business Tools',
    tools: [
      { name: 'ElevenLabs', level: 'Intermediate' },
      { name: 'Runway', level: 'Intermediate' },
      { name: 'Midjourney', level: 'Advanced' },
      { name: 'Project Management', level: 'Advanced' },
      { name: 'Financial Planning', level: 'Intermediate' },
    ],
  },
];

export function TechStack() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Tech Stack & Capabilities
          </h2>
          <p className="text-lg text-slate-600">
            Tools and expertise I bring to every project 🛠️
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {techCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-pink-50 rounded-3xl p-8 border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all"
            >
              <h3 className="text-xl font-semibold mb-6 text-slate-800 text-center pb-4 border-b-2 border-pink-200">
                {category.category}
              </h3>
              <div className="space-y-3">
                {category.tools.map((tool, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-white rounded-xl border border-pink-100 hover:border-pink-300 transition-colors"
                  >
                    <span className="text-slate-700 font-medium">{tool.name}</span>
                    <span className="text-xs px-3 py-1 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 rounded-full font-medium">
                      {tool.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
