export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                I am a full stack developer with expertise in creating and
                designing captivating websites. One of my major projects is the
                grocery store website. My journey in web development has
                equipped me with expertise in front-end technologies, responsive
                design, and a commitment to delivering seamless user
                experiences.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                I take pride in staying abreast of industry trends, continuously
                expanding my skillset, and approaching each project with
                enthusiasm and dedication. I specialize in designing intuitive
                and visually appealing interfaces that enhance user satisfaction
                and engagement.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                With a user-centered design approach, I create seamless and
                memorable interactions. My expertise includes front-end
                technologies, responsive design, and a commitment to building
                modern, functional websites that stand out.
              </p>
            </div>

            <div className="relative">
              <img
                src="/Screenshot 2026-03-04 043156.png"
                alt="About section showcase"
                className="w-full h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
