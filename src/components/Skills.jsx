import React, { useState } from 'react';
import { 
  SiReact, 
  SiJavascript, 
  SiHtml5, 
  SiCss3, 
  SiBootstrap, 
  SiJquery, 
  SiNodedotjs, 
  SiPython, 
  SiDjango, 
  SiMysql, 
  SiSqlite, 
  SiFirebase, 
  SiMongodb,
  SiGit, 
  SiDocker, 
  SiFigma,
  SiTensorflow,
  SiScikitlearn,
  SiOpencv,
  SiPandas,
  SiNumpy,
  SiKeras,
  SiRaspberrypi,
  SiArduino
} from 'react-icons/si';
import { FaAws, FaBrain, FaRobot, FaEye, FaCogs, FaCode, FaServer, FaCogs as FaTools, FaMicrochip } from 'react-icons/fa';
import { BiChip } from 'react-icons/bi';

const skillsData = {
  "Frontend": [
    { name: "React.js", icon: <SiReact size={20} className="text-sky-500" /> },
    { name: "JavaScript", icon: <SiJavascript size={20} className="text-yellow-400" /> },
    { name: "HTML5", icon: <SiHtml5 size={20} className="text-orange-600" /> },
    { name: "CSS3", icon: <SiCss3 size={20} className="text-blue-500" /> },
    { name: "Bootstrap", icon: <SiBootstrap size={20} className="text-purple-600" /> },
    { name: "jQuery", icon: <SiJquery size={20} className="text-blue-700" /> },
  ],
  "Backend": [
    { name: "Python", icon: <SiPython size={20} className="text-yellow-400" /> },
    { name: "Django", icon: <SiDjango size={20} className="text-green-700" /> },
    { name: "Node.js", icon: <SiNodedotjs size={20} className="text-green-600" /> },
    { name: "MySQL", icon: <SiMysql size={20} className="text-blue-600" /> },
    { name: "SQLite", icon: <SiSqlite size={20} className="text-gray-600" /> },
    { name: "Firebase", icon: <SiFirebase size={20} className="text-orange-500" /> },
  ],
  "AI/ML": [
    { name: "TensorFlow", icon: <SiTensorflow size={20} className="text-orange-500" /> },
    { name: "Keras", icon: <SiKeras size={20} className="text-red-600" /> },
    { name: "OpenCV", icon: <SiOpencv size={20} className="text-green-600" /> },
    { name: "scikit-learn", icon: <SiScikitlearn size={20} className="text-orange-400" /> },
    { name: "Pandas", icon: <SiPandas size={20} className="text-blue-700" /> },
    { name: "NumPy", icon: <SiNumpy size={20} className="text-blue-500" /> },
    { name: "Deep Learning", icon: <FaBrain size={20} className="text-purple-600" /> },
    { name: "CNN", icon: <FaRobot size={20} className="text-indigo-600" /> },
    { name: "YOLO", icon: <FaEye size={20} className="text-green-600" /> },
    { name: "GenAI & LLMs", icon: <FaBrain size={20} className="text-pink-600" /> },
  ],
  "Hardware": [
    { name: "Raspberry Pi", icon: <SiRaspberrypi size={20} className="text-red-600" /> },
    { name: "Arduino", icon: <SiArduino size={20} className="text-teal-600" /> },
    { name: "IoT Sensors", icon: <BiChip size={20} className="text-purple-600" /> },
    { name: "Computer Vision", icon: <FaEye size={20} className="text-blue-600" /> },
  ],
  "Tools": [
    { name: "Git", icon: <SiGit size={20} className="text-orange-600" /> },
    { name: "Docker", icon: <SiDocker size={20} className="text-blue-500" /> },
    { name: "n8n", icon: <FaCogs size={20} className="text-purple-500" /> },
    { name: "Figma", icon: <SiFigma size={20} className="text-purple-500" /> },
  ]
};

const BentoGrid = ({ selectedCategory }) => {
  const getSkillsToShow = () => {
    if (selectedCategory === 'All') {
      return Object.entries(skillsData).flatMap(([category, skills]) => 
        skills.map(skill => ({ ...skill, category }))
      );
    }
    return skillsData[selectedCategory]?.map(skill => ({ ...skill, category: selectedCategory })) || [];
  };

  const skillsToShow = getSkillsToShow();

  const gradients = [
    'from-blue-500 to-purple-600',
    'from-green-500 to-blue-500', 
    'from-purple-500 to-pink-500',
    'from-orange-500 to-red-500',
    'from-cyan-500 to-blue-500',
    'from-pink-500 to-rose-500',
    'from-indigo-500 to-purple-500',
    'from-teal-500 to-green-500'
  ];

  return (
    <div className="mb-20">      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4 max-w-7xl mx-auto">
        {skillsToShow.map((skill, index) => (
          <div
            key={`${skill.category}-${skill.name}`}
            className={`group p-4 rounded-2xl bg-gradient-to-br shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer animate-fade-in ${
              gradients[index % gradients.length]
            } ${
              // Make some tiles larger for visual interest
              (index % 7 === 0 || index % 11 === 0) ? 'md:col-span-2' : ''
            } ${
              index % 13 === 0 ? 'md:row-span-2' : ''
            }`}
            style={{ 
              animationDelay: `${index * 50}ms`,
              minHeight: index % 13 === 0 ? '120px' : '80px'
            }}
          >
            <div className="text-white text-center h-full flex flex-col justify-center">
              <div className="mb-2 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                {React.cloneElement(skill.icon, { 
                  size: (index % 7 === 0 || index % 11 === 0) ? 28 : 24, 
                  className: 'text-white' 
                })}
              </div>
              <p className="font-bold text-xs sm:text-sm">{skill.name}</p>
              {selectedCategory === 'All' && (
                <p className="text-xs opacity-80 mt-1">{skill.category}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { name: 'All', icon: <FaCode size={16} />, color: 'from-slate-500 to-slate-700' },
    { name: 'Frontend', icon: <FaCode size={16} />, color: 'from-blue-500 to-cyan-500' },
    { name: 'Backend', icon: <FaServer size={16} />, color: 'from-green-500 to-emerald-500' },
    { name: 'AI/ML', icon: <FaBrain size={16} />, color: 'from-purple-500 to-pink-500' },
    { name: 'Hardware', icon: <FaMicrochip size={16} />, color: 'from-red-500 to-orange-500' },
    { name: 'Tools', icon: <FaTools size={16} />, color: 'from-indigo-500 to-purple-500' },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Skills & Expertise
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Comprehensive expertise spanning AI/ML, embedded systems, and modern full-stack development
          </p>
        </div>

        {/* Category Toolbar */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-2xl p-2 shadow-xl border border-white/20 dark:border-slate-700/50">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`group relative flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    selectedCategory === category.name
                      ? `bg-gradient-to-r ${category.color} text-white shadow-lg transform scale-105`
                      : 'text-slate-600 dark:text-slate-400 hover:bg-white/70 dark:hover:bg-slate-700/70 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </span>
                  <span>{category.name}</span>
                  
                  {/* Active indicator */}
                  {selectedCategory === category.name && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full opacity-80"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <BentoGrid selectedCategory={selectedCategory} />
      </div>
      
      {/* Fixed: Changed jsx={true} to jsx="true" */}
      <style jsx="true">{`
        @keyframes fade-in {
          from { 
            opacity: 0; 
            transform: translateY(10px) scale(0.95); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Skills;