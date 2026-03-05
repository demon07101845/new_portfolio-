import {
  Mail,
  Calendar,
  Clock,
  Settings,
  Github,
  Linkedin,
  Code2,
} from 'lucide-react';
import { useTyping } from '../hooks/useTyping';

export default function Hero() {
  const typedText = useTyping([
    'Full Stack Developer',
    'Web Developer',
    'UI/UX Enthusiast',
    'Creative Problem Solver',
  ]);
  return (
    <section
      id="hero"
      className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6bTAgNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6">
            <div
              className="space-y-3 animate-fade-in"
              style={{ animationDelay: '0.1s' }}
            >
              <p className="text-blue-400 text-lg font-medium tracking-wide">
                Hello, I'm
              </p>
              <h1 className="text-6xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 drop-shadow-lg">
                Ankit Sharma
              </h1>
              <div className="text-2xl md:text-3xl text-gray-300 font-light h-[50px] flex items-center">
                <span>{typedText}</span>
                <span className="animate-pulse text-blue-400 ml-1">|</span>
              </div>
            </div>

            <p
              className="text-gray-400 text-lg max-w-lg leading-relaxed animate-fade-in"
              style={{ animationDelay: '0.2s' }}
            >
              I craft beautiful, functional, and user-centered digital
              experiences that make a difference.
            </p>

            <div
              className="flex gap-4 pt-6 animate-fade-in"
              style={{ animationDelay: '0.3s' }}
            >
              <a
                href="#contact"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/50"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="px-8 py-3 border-2 border-blue-400 hover:bg-blue-400/10 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30"
              >
                View Work
              </a>
            </div>

            <div
              className="flex gap-6 pt-6 animate-fade-in"
              style={{ animationDelay: '0.4s' }}
            >
              <a
                href="https://github.com/demon07101845"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-all duration-300 transform hover:scale-110"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/ankit-sharma-9b7b3a251/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-all duration-300 transform hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Right Animated Section */}
          <div className="relative h-[600px] hidden md:block perspective">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Central glowing orb with mouse parallax */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-blue-500/30 to-cyan-500/20 rounded-full blur-3xl transition-all duration-100"></div>

                {/* Top Left - Mail Icon */}
                <div className="absolute top-12 left-8 animate-float">
                  <div className="group">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/60 transition-all duration-300 group-hover:shadow-blue-400/80 group-hover:scale-110">
                      <Mail className="text-white" size={40} />
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-blue-400/20 animate-pulse"></div>
                  </div>
                </div>

                {/* Top Right - Calendar Icon */}
                <div className="absolute top-20 right-12 animate-float-delay-1">
                  <div className="group">
                    <div className="w-24 h-24 bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/60 transition-all duration-300 group-hover:shadow-cyan-400/80 group-hover:scale-110">
                      <Calendar className="text-white" size={40} />
                    </div>
                    <div
                      className="absolute inset-0 rounded-full border-2 border-cyan-400/20 animate-pulse"
                      style={{ animationDelay: '0.5s' }}
                    ></div>
                  </div>
                </div>

                {/* Bottom Left - Clock Icon with slow spin */}
                <div className="absolute bottom-24 left-12 animate-float-delay-2">
                  <div className="group">
                    <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/60 transition-all duration-300 group-hover:shadow-blue-400/80 group-hover:scale-110">
                      <Clock
                        className="text-white animate-spin-slow"
                        size={44}
                      />
                    </div>
                    <div
                      className="absolute inset-0 rounded-full border-2 border-blue-400/20 animate-pulse"
                      style={{ animationDelay: '1s' }}
                    ></div>
                  </div>
                </div>

                {/* Bottom Right - Settings Icon with slow spin */}
                <div className="absolute bottom-12 right-12 animate-float-delay-3">
                  <div className="group">
                    <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center shadow-2xl shadow-cyan-500/60 transition-all duration-300 group-hover:shadow-cyan-400/80 group-hover:scale-110">
                      <Settings
                        className="text-white animate-spin-slow"
                        size={40}
                      />
                    </div>
                    <div
                      className="absolute inset-0 rounded-full border-2 border-cyan-400/20 animate-pulse"
                      style={{ animationDelay: '1.5s' }}
                    ></div>
                  </div>
                </div>

                {/* Right Center - 24/7 Badge */}
                <div className="absolute top-1/3 right-6 animate-bounce-smooth">
                  <div className="group">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-4 rounded-full shadow-2xl shadow-blue-500/60 transition-all duration-300 group-hover:shadow-blue-400/80 group-hover:scale-110">
                      <p className="text-white font-bold text-xl">24/7</p>
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-blue-400/20 animate-pulse"></div>
                  </div>
                </div>

                {/* Center Bottom - Code Icon */}
                <div
                  className="absolute bottom-20 left-1/2 -translate-x-1/2 animate-float"
                  style={{ animationDelay: '0.2s' }}
                >
                  <div className="group">
                    <div className="w-28 h-28 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg shadow-2xl shadow-purple-500/60 flex items-center justify-center transition-all duration-300 group-hover:shadow-purple-400/80 group-hover:scale-110">
                      <Code2 className="text-white" size={44} />
                    </div>
                    <div className="absolute inset-0 rounded-lg border-2 border-purple-400/20 animate-pulse"></div>
                  </div>
                </div>

                {/* Floating dots for extra polish */}
                <div
                  className="absolute top-1/4 left-1/3 w-3 h-3 bg-blue-400 rounded-full animate-float"
                  style={{ animationDelay: '0.5s' }}
                ></div>
                <div
                  className="absolute top-1/3 right-1/4 w-3 h-3 bg-cyan-400 rounded-full animate-float-delay-1"
                  style={{ animationDelay: '1s' }}
                ></div>
                <div
                  className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-blue-300 rounded-full animate-float-delay-2"
                  style={{ animationDelay: '0.7s' }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-blue-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
