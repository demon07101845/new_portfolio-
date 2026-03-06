import { ExternalLink, Github } from 'lucide-react';

const glowStyles = `
  @property --angle {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
  }

  @keyframes borderRotate {
    0% { --angle: 0deg; }
    100% { --angle: 360deg; }
  }

  .glow-card-wrapper {
    position: relative;
    border-radius: 14px;
    padding: 2px;
    background: transparent;
  }

  .glow-card-wrapper::before,
  .glow-card-wrapper::after {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 16px;
    background: conic-gradient(
      from var(--angle),
      transparent 0deg,
      transparent 300deg,
      #0077aa 325deg,
      #0099cc 340deg,
      #00bbee 352deg,
      #0099cc 360deg
    );
    opacity: 0;
    transition: opacity 0.4s ease;
  }

  .glow-card-wrapper::after {
    inset: -6px;
    border-radius: 18px;
    filter: blur(10px);
  }

  .glow-card-wrapper:hover::before,
  .glow-card-wrapper:hover::after {
    opacity: 1;
    animation: borderRotate 3s linear infinite;
  }

  .glow-card-inner {
    position: relative;
    z-index: 1;
    border-radius: 12px;
    overflow: hidden;
    height: 100%;
    background: white;
  }
`;

export default function Projects() {
  const projects = [
    {
      title: 'Portfolio Website',
      description:
        'Designed intuitive and visually appealing interfaces that enhanced user satisfaction and engagement. Leveraged a user-centered design approach to create seamless and memorable interactions.',
      tags: ['React', 'Responsive Design', 'UI/UX'],
      gradient: 'from-blue-600 to-cyan-600',
      github: 'https://github.com/demon07101845/portfolio',
      demo: 'https://demon07101845.github.io/portfolio/',
    },
    {
      title: 'Grocery Website',
      description:
        'Designed intuitive and visually appealing interfaces that enhanced user satisfaction and engagement. Leveraged a user-centered design approach to create seamless and memorable interactions.',
      tags: ['React', 'E-Commerce', 'Frontend'],
      gradient: 'from-green-600 to-teal-600',
      github: 'https://github.com/demon07101845/UrbanCentre',
      demo: '#',
    },
    {
      title: 'Urban-Beatbox',
      description:
        'Designed intuitive and visually appealing interfaces that enhanced user satisfaction and engagement. Leveraged a user-centered design approach to create seamless and memorable interactions.',
      tags: ['React', 'Music', 'Audio'],
      gradient: 'from-orange-600 to-red-600',
      github: 'https://github.com/demon07101845/Urban-Beatbox',
      demo: '#',
    },
  ];

  return (
    <>
      <style>{glowStyles}</style>
      <section id="projects" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Featured Projects
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                A selection of my recent work showcasing various technologies
                and problem-solving approaches
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {projects.map((project, index) => (
                <div key={index} className="glow-card-wrapper group">
                  <div className="glow-card-inner shadow-lg flex flex-col">
                    <div
                      className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="flex gap-4">
                          <a
                            href={project.github}
                            className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            aria-label="View on GitHub"
                          >
                            <Github className="text-slate-900" size={20} />
                          </a>
                          <a
                            href={project.demo}
                            className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            aria-label="View Demo"
                          >
                            <ExternalLink
                              className="text-slate-900"
                              size={20}
                            />
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-2xl font-bold text-slate-900 mb-3">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 mb-4 leading-relaxed flex-1">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
