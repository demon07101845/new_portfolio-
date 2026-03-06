import { Briefcase, Calendar } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Experiences() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const experiences = [
    {
      title: 'Software Development Intern',
      company: 'Amazon',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
      period: 'Jan 2026 - Present',
      description:
        'Currently working as a Software Development Engineer Intern at Amazon, gaining hands-on experience in large-scale distributed systems, engineering best practices, and delivering customer-centric innovations.',
      achievements: [
        'Agentic AI Development',
        'AWS Technologies',
        'Distributed Systems',
      ],
    },
    {
      title: 'Software Engineer Intern',
      company: 'Ambak',
      logo: '/Screenshot 2026-03-05 221829.png',
      period: 'Oct 2024 - Dec 2024',
      description:
        'Worked as a Software Engineer Intern at Ambak, focusing on problem-solving and database management systems. Contributed to various projects and gained practical experience in backend development.',
      achievements: [
        'Problem Solving',
        'Database Management System (DBMS)',
        'Backend Development',
      ],
    },
  ];

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = cardRefs.current.indexOf(
            entry.target as HTMLDivElement,
          );
          if (index !== -1 && !visibleCards.includes(index)) {
            setVisibleCards((prev) => [...prev, index]);
          }
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardRefs.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, [visibleCards]);

  return (
    <section id="experiences" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              My Experience
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Professional experience and internships that shaped my career
              journey.
            </p>
          </div>

          <div className="relative">
            {/* Center Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 via-blue-600 to-cyan-600"></div>

            <div className="space-y-12 max-w-4xl mx-auto">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`transition-all duration-700 transform ${
                    visibleCards.includes(index)
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                >
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative ${
                      index % 2 === 1 ? 'md:direction-rtl' : ''
                    }`}
                  >
                    {/* Left or Right Content Based on Index */}
                    <div
                      className={`${
                        index % 2 === 0
                          ? 'md:col-span-1'
                          : 'md:col-span-1 md:order-2'
                      }`}
                    >
                      <div className="bg-gradient-to-br from-white to-slate-50 border-2 border-blue-200 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                        <div className="flex items-start gap-4 mb-4">
                          {/* Company Logo */}
                          <div className="w-16 h-16 bg-white border-2 border-blue-100 rounded-lg flex items-center justify-center shadow-md flex-shrink-0 overflow-hidden">
                            {exp.logo ? (
                              <img
                                src={exp.logo}
                                alt={exp.company}
                                className="w-14 h-14 object-contain"
                              />
                            ) : (
                              <Briefcase className="text-blue-600" size={28} />
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-slate-900">
                              {exp.title}
                            </h3>
                            <p className="text-blue-600 font-semibold text-sm">
                              {exp.company}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                          <Calendar size={14} />
                          <span>{exp.period}</span>
                        </div>

                        <p className="text-slate-700 text-sm leading-relaxed mb-4">
                          {exp.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {exp.achievements.map((achievement, i) => (
                            <span
                              key={i}
                              className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200"
                            >
                              {achievement}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Timeline Dot - Center */}
                    <div className="hidden md:flex justify-center absolute left-1/2 transform -translate-x-1/2 z-10">
                      <div className="w-12 h-12 bg-white border-4 border-blue-600 rounded-full flex items-center justify-center shadow-lg">
                        <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                      </div>
                    </div>

                    {/* Empty Space for Right Side */}
                    <div
                      className={`hidden md:block ${index % 2 === 1 ? 'md:order-1' : ''}`}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
