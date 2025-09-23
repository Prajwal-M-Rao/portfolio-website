import { Briefcase, Award } from 'lucide-react';
import myImage from '../assets/myimage2.jpg';
const StatCard = ({ icon, value, label, className }) => {
  return (
    <div className={`
      group
      transform
      rounded-2xl
      bg-white/50
      p-6
      backdrop-blur-sm
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-2
      hover:shadow-2xl
      dark:bg-slate-800/50
      dark:shadow-slate-800/50
      ${className}
    `}>
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-3 text-white shadow-md group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">{value}</p>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  const projectsCompleted = "10+";
  const awardWinningProjects = "2";

  return (
    <section id="about" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            About Me
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A little bit about my journey and expertise.
          </p>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Image Section - Fixed */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative w-full max-w-sm group">
              <div className="aspect-[4/5] w-full rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900">
                <img
                  src={myImage}
                  alt="Prajwal M - AI/ML Engineer and Full-Stack Developer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback if image fails to load
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback content if image doesn't load */}
                <div className="hidden w-full h-full items-center justify-center bg-gradient-to-br from-purple-500 to-blue-500">
                  <div className="text-center text-white">
                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                      <span className="text-4xl font-bold">P</span>
                    </div>
                    <p className="font-semibold">Prajwal M</p>
                  </div>
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                {/* Text overlay */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h4 className="font-bold text-2xl mb-1">Prajwal M</h4>
                  <p className="text-sm opacity-90 leading-tight">
                    AI/ML Engineer & Full-Stack Developer
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Text & Stats Section */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 dark:text-white">
                Passionate Developer & Lifelong Learner
              </h3>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed dark:text-slate-300">
                <p>
                  As an AI/ML Engineer and Full-Stack Developer, I specialize in creating intelligent, scalable solutions that bridge the gap between cutting-edge artificial intelligence and robust web applications. My passion lies in leveraging technology to solve real-world sustainability and automation challenges.
                </p>
                <p>
                  From developing AI-powered waste segregation systems to building comprehensive restaurant management platforms, I thrive on transforming complex problems into elegant, user-centric solutions. Over the past 10 months, my journey has combined embedded systems, AI, machine learning, and modern web technologies to create impactful innovations that have earned recognition and awards.
                </p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <StatCard
                icon={<Briefcase size={24} aria-hidden="true" />}
                value={projectsCompleted}
                label="Projects Completed"
              />
              <StatCard
                icon={<Award size={24} aria-hidden="true" />}
                value={awardWinningProjects}
                label="Award-Winning Projects"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;