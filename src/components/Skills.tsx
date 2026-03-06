import {
  Braces,
  Code,
  Atom,
  Server,
  Database,
  Code2,
  Box,
  GitBranch,
  Cloud,
} from 'lucide-react';

const iconMap = {
  Java: Braces,
  'C++': Code,
  React: Atom,
  'Node.js': Server,
  MongoDB: Database,
  PostgreSQL: Database,
  JavaScript: Code,
  TypeScript: Code,
  Python: Code2,
  Docker: Box,
  Git: GitBranch,
  AWS: Cloud,
};

export default function Skills() {
  const skills = [
    { name: 'Java', color: 'from-orange-600 to-red-600' },
    { name: 'C++', color: 'from-blue-600 to-blue-800' },
    { name: 'React', color: 'from-cyan-400 to-blue-500' },
    { name: 'Node.js', color: 'from-green-600 to-green-800' },
    { name: 'MongoDB', color: 'from-green-500 to-green-700' },
    { name: 'PostgreSQL', color: 'from-blue-500 to-blue-700' },
    { name: 'JavaScript', color: 'from-yellow-400 to-yellow-600' },
    { name: 'TypeScript', color: 'from-blue-600 to-blue-700' },
    { name: 'Python', color: 'from-blue-500 to-yellow-500' },
    { name: 'Docker', color: 'from-blue-400 to-blue-600' },
    { name: 'Git', color: 'from-orange-600 to-red-600' },
    { name: 'AWS', color: 'from-orange-400 to-orange-600' },
  ];

  const allSkills = [...skills, ...skills, ...skills];

  return (
    <section id="skills" className="py-20 bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Technologies and tools I work with to create exceptional digital
              experiences.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10"></div>

          <div className="flex gap-8 animate-scroll-left mb-8">
            {allSkills.map((skill, index) => {
              const IconComponent = iconMap[skill.name];
              return (
                <div key={index} className="flex-shrink-0 group">
                  <div
                    className={`w-40 h-40 bg-gradient-to-br ${skill.color} rounded-2xl flex flex-col items-center justify-center shadow-2xl transform transition-all duration-300 hover:scale-110 hover:rotate-3`}
                  >
                    <div className="mb-2 group-hover:scale-125 transition-transform">
                      <IconComponent
                        size={64}
                        className="text-white"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="text-white font-bold text-lg">{skill.name}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-8 animate-scroll-right">
            {allSkills.map((skill, index) => {
              const IconComponent = iconMap[skill.name];
              return (
                <div key={index} className="flex-shrink-0 group">
                  <div
                    className={`w-40 h-40 bg-gradient-to-br ${skill.color} rounded-2xl flex flex-col items-center justify-center shadow-2xl transform transition-all duration-300 hover:scale-110 hover:-rotate-3`}
                  >
                    <div className="mb-2 group-hover:scale-125 transition-transform">
                      <IconComponent
                        size={64}
                        className="text-white"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="text-white font-bold text-lg">{skill.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Constantly learning and adapting to new technologies to deliver
            cutting-edge solutions. My toolkit spans across frontend, backend,
            databases, and cloud infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
}
