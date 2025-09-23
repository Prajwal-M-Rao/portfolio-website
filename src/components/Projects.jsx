import React, { useState, useRef, useEffect, useCallback } from "react";
import { Github, X, ChevronLeft, ChevronRight } from "lucide-react";
import krushi_ai_bot from '../assets/krushi_ai_bot.png';
import revision from '../assets/revision.jpg';

// --- Project Data with Authentic Case Studies ---
const projectData = [
  {
    title: "AI Based Dry Waste Segregator",
    description: "An automated waste segregation system achieving 90%+ accuracy in classifying plastic, paper, glass, and metal using MobileNet and Raspberry Pi.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800&h=600&fit=crop",
    technologies: ["Raspberry Pi 5", "Python", "OpenCV", "MobileNet", "TensorFlow", "Servo Motors"],
    githubUrl: "https://github.com/Prajwal-M-Rao/AI-Based-Dry-Waste-Segregator",
    achievement: "Finalist at Anveshana 2024-25",
    teamProject: true,
    caseStudy: {
      problem: `India generates approximately 48 million tons of solid waste annually, with inefficient manual sorting at recycling facilities leading to contaminated materials and environmental pollution. Traditional methods are labor-intensive, hazardous, and struggle to keep pace with growing waste volumes.`,
      role: [
        "Developed and integrated MobileNetV2 CNN model for real-time waste classification",
        "Designed and assembled the complete hardware system including conveyor belt and servo motor control",
        "Implemented image preprocessing pipeline using OpenCV for various lighting conditions",
        "Led system testing and validation with real-world waste samples achieving 90%+ accuracy",
        "Collaborated with team members on mechanical design and power management solutions"
      ],
      process: [
        "Waste materials placed on motorized conveyor belt for steady transportation",
        "High-resolution camera captures detailed images as items pass through detection zone",
        "Raspberry Pi 5 processes images using pre-trained MobileNet model for classification",
        "AI model classifies waste into 4 categories: glass, metal, paper, and plastic",
        "Servo motors with 180-degree rotation direct classified waste into designated bins",
        "System operates in real-time with optimized conveyor speed to prevent motion blur"
      ],
      outcome: [
        "Achieved 90%+ classification accuracy across all waste categories in testing",
        "Successfully automated waste segregation reducing need for manual labor by 80%",
        "System processes waste in real-time with minimal contamination between categories",
        "Recognized as Finalist at Anveshana 2024-25 national-level competition",
        "Created scalable solution adaptable for municipal waste management and smart cities",
        "Demonstrated cost-effective approach with total project cost of ₹15,638"
      ],
      businessImpact: [
        "Target customers: Municipal corporations, recycling industries, educational institutions",
        "Revenue model through product sales, maintenance services, and government contracts",
        "Estimated 80% reduction in manual labor costs for waste management facilities",
        "Supports circular economy by improving recycling efficiency and reducing landfill dependency"
      ],
    }
  },
  {
    title: "KrushiAl - Agricultural Rover",
    description: "Award-winning embedded hardware rover that autonomously collects soil data and provides intelligent crop suggestions using machine learning algorithms for precision agriculture.",
    image: krushi_ai_bot,
    technologies: ["Embedded Hardware", "Machine Learning", "Python", "IoT Sensors", "Autonomous Navigation", "Data Analytics"],
    githubUrl: "#",
    achievement: "1st Place - Fusion Techanthon 3.0 National Hackathon",
    teamProject: true,
    caseStudy: {
      problem: `Indian agriculture faces critical challenges with 70% of farmers practicing traditional farming methods leading to suboptimal crop yields and soil degradation. Lack of accessible soil analysis technology and precision agriculture tools results in improper fertilizer usage, crop selection errors, and reduced farm productivity affecting food security.`,
      role: [
        "Architected embedded system design integrating multiple IoT sensors for soil parameter monitoring",
        "Developed machine learning algorithms for crop recommendation based on soil pH, moisture, and nutrient levels",
        "Implemented semi-autonomous navigation system for rover movement across agricultural fields",
        "Designed data collection and analysis pipeline processing real-time sensor readings",
        "Led hardware-software integration ensuring reliable operation in outdoor agricultural environments",
        "Collaborated on mechanical design for all-terrain mobility and weather-resistant sensor housing"
      ],
      process: [
        "Rover equipped with pH sensors, moisture detectors, and nutrient analyzers traverses farmland",
        "Multi-sensor array collects comprehensive soil data including acidity, water content, nitrogen, phosphorus, and potassium levels",
        "Embedded microcontroller processes sensor readings and transmits data via IoT connectivity",
        "Machine learning model analyzes soil parameters against crop requirement database",
        "Algorithm considers seasonal factors, local climate data, and historical yield patterns",
        "System generates personalized crop recommendations with optimal planting schedules and fertilizer suggestions",
        "Real-time data visualization dashboard provides farmers actionable insights for decision-making"
      ],
      outcome: [
        "Achieved accuracy in crop recommendations validated against agricultural expert assessments",
        "Successfully automated soil analysis reducing manual testing time from hours to minutes",
        "Won 1st Place at Fusion Techanthon 3.0 National Hackathon among 104 participating teams",
        "Created cost-effective precision agriculture solution accessible to small and medium farmers",
        "Established foundation for scalable IoT-based farm management systems",
        "Generated comprehensive soil health reports with actionable recommendations for crop optimization"
      ],
      businessImpact: [
        "Target market: Small to medium farmers, agricultural cooperatives, precision farming companies",
        "Revenue streams through rover sales, subscription-based soil analysis services, and data analytics",
        "Potential 20-30% increase in crop yields through optimized crop selection and soil management",
        "Estimated 40% reduction in fertilizer costs through precise nutrient application recommendations",
        "Scalable solution for agricultural technology companies and government farming initiatives"
      ],
    }
  },
  {
    title: "Face-OCR Audio Mapper",
    description: "Assistive technology system combining face recognition, OCR, and TTS to convert visual information into spoken audio for visually impaired users.",
    image: revision,
    technologies: ["Raspberry Pi 3B+", "Python", "OpenCV", "Tesseract OCR", "Google TTS", "IR Camera"],
    githubUrl: "#",
    teamProject: true,
    caseStudy: {
      problem: `Visually impaired individuals face significant challenges accessing printed documents, signs, and recognizing people, as traditional screen readers are limited to digital text. Manual assistance is not always available, limiting independence and mobility.`,
      role: [
        "Implemented complete OCR pipeline using Tesseract and OpenCV for text extraction",
        "Developed face recognition system with encoding and comparison algorithms",
        "Integrated Google Text-to-Speech for real-time audio conversion and playback",
        "Handled hardware integration with Raspberry Pi 3B+, IR camera, and audio output",
        "Led system testing and optimization for response time under 2 seconds"
      ],
      process: [
        "High-resolution IR camera captures images of documents or faces",
        "Image preprocessing: grayscale conversion, thresholding, and noise removal using morphological operations",
        "Dual processing paths: Face recognition compares with pre-encoded database, OCR extracts text using Tesseract",
        "Face recognition returns USN/name if match found, OCR converts extracted text to string format",
        "Google TTS engine converts text to speech and saves as MP3 file",
        "Pygame library plays audio output through wired earphones for immediate feedback"
      ],
      outcome: [
        "Achieved 85%+ OCR accuracy on printed documents across various fonts and sizes",
        "Delivered audio feedback in less than 2 seconds from image capture to speech output",
        "Successfully integrated face recognition with database matching for person identification",
        "Enhanced accessibility for visually impaired users in reading printed materials",
        "Created foundation for future integration with smart glasses and wearable devices",
        "Demonstrated practical assistive technology with real-world applications"
      ],
    }
  },
  {
    title: "Smart Restaurant Management System",
    description: "Comprehensive web-based platform integrating order management, reservations, customer feedback, and ML-powered sales forecasting for restaurants.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&h=600&fit=crop",
    technologies: ["Python", "Django", "HTML/CSS", "JavaScript", "SQLite", "Scikit-learn", "Bootstrap"],
    githubUrl: "https://github.com/Prajwal-M-Rao/Smart-Restaurant-Management-System",
    caseStudy: {
      problem: `Restaurants face operational inefficiencies through manual order handling, poor table reservation management, and significant food waste due to inaccurate demand forecasting. These issues lead to customer dissatisfaction and reduced profitability.`,
      role: [
        "Architected complete backend system using Django framework with SQLite database",
        "Designed comprehensive database schema for orders, reservations, inventory, and customer feedback",
        "Developed machine learning sales forecasting model using Scikit-learn with 85%+ accuracy",
        "Created responsive frontend interface with HTML, CSS, JavaScript, and Bootstrap",
        "Implemented API endpoints for ML model integration and real-time data processing"
      ],
      process: [
        "Django-based web application with separate modules for orders, reservations, and feedback",
        "Customer interface for menu browsing, order placement, and table reservations",
        "Staff dashboard for order management, table status tracking, and inventory monitoring",
        "ML model analyzes historical sales data with feature engineering (day, time, season, weather)",
        "Linear Regression and Decision Tree algorithms predict daily sales demand",
        "API endpoint exposes predictions to inventory system for automated stock management"
      ],
      outcome: [
        "Achieved 85%+ accuracy in daily sales forecasting across different restaurant types",
        "Reduced food waste by approximately 20% through accurate demand prediction",
        "Improved table utilization rate by 30% with optimized reservation management",
        "Enhanced customer satisfaction through streamlined ordering and feedback systems",
        "Created scalable solution suitable for small to mid-sized restaurant operations",
        "Demonstrated successful integration of AI/ML with traditional restaurant operations"
      ],
      businessImpact: [
        "Cost reduction through optimized inventory management and reduced waste",
        "Revenue increase via improved table turnover and customer experience",
        "Operational efficiency gains through automated forecasting and order management",
        "Scalable model applicable to restaurant chains and food service industries"
      ],
    }
  },
  {
    title: "Handwritten Text Summarizer",
    description: "Summarizes handwritten notes using transformer-based NLP models.",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&h=600&fit=crop",
    technologies: ["Python", "Transformers", "NLP", "OCR"],
    githubUrl: "#",
    teamProject: false,
    caseStudy: null
  },
  {
    title: "Currency Exchange Rate Predictor",
    description: "ML model predicting INR-USD currency exchange rates with improved efficiency.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&h=600&fit=crop",
    technologies: ["Python", "Pandas", "Scikit-learn", "Decision Trees"],
    githubUrl: "#",
    teamProject: false,
    caseStudy: null
  },
  {
    title: "Chatbot using LangChain RAG",
    description: "Conversational AI chatbot leveraging LangChain with Retrieval-Augmented Generation.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&h=600&fit=crop",
    technologies: ["LangChain", "Python", "LLMs", "Vector Databases"],
    githubUrl: "#",
    teamProject: false,
    caseStudy: null
  },
  // {
  //   title: "n8n Email & Google Chat Automation",
  //   description: "Automation workflows for email parsing and Google Chat integration using n8n.",
  //   image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=800&h=600&fit=crop",
  //   technologies: ["n8n", "APIs", "Automation", "React", "ExpressJS"],
  //   githubUrl: "#",
  //   teamProject: false,
  //   caseStudy: null
  // },
  // {
  //   title: "Workplace Seat Management Software",
  //   description: "Web app for managing workplace seating arrangements and bookings.",
  //   image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&h=600&fit=crop",
  //   technologies: ["React", "Express.js", "Firebase", "Typescript", "TailwindCSS"],
  //   githubUrl: "#",
  //   teamProject: false,
  //   caseStudy: null
  // }
];


// --- TechTag Component ---
const TechTag = ({ children }) => (
  <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-300">
    {children}
  </span>
);

// --- Case Study Modal with ACCESSIBILITY ENHANCEMENTS ---
const CaseStudyModal = ({ project, onClose }) => {
  const modalRef = useRef(null);

  // Hook for Focus Trapping and Escape key handling
  useEffect(() => {
    const modalNode = modalRef.current;
    if (!modalNode) return;

    // Find all focusable elements within the modal
    const focusableElements = modalNode.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Focus the first element (the close button) when the modal opens
    firstElement?.focus();

    const handleKeyDown = (e) => {
      // Handle Tab key for focus trapping
      if (e.key === 'Tab') {
        if (e.shiftKey) { // Shift+Tab
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else { // Tab
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }

      // Handle Escape key to close the modal
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Cleanup function to remove event listeners when the modal closes
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);


  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div 
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 p-8 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-red-500 transition-colors duration-200 z-10"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        <img
          src={project.image}
          alt={project.title}
          className="rounded-xl w-full h-64 object-cover mb-6"
        />

        <div className="mb-6">
          <h2 id="case-study-title" className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
            {project.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-lg mb-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.achievement && (
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                🏆 {project.achievement}
              </div>
            )}
            {project.teamProject && (
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                👥 Team Project
              </div>
            )}
          </div>
        </div>

        {/* Case Study Sections */}
        {project.caseStudy && (
          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3 flex items-center">
                The Problem & Context
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3 flex items-center">
                My Role & Technical Contributions
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                {project.caseStudy.role.map((item, i) => (
                  <li key={i} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3 flex items-center">
                System Architecture & Implementation
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                {project.caseStudy.process.map((item, i) => (
                  <li key={i} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3 flex items-center">
                Results & Technical Achievements
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                {project.caseStudy.outcome.map((item, i) => (
                  <li key={i} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </section>

            {project.caseStudy.businessImpact && (
              <section>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3 flex items-center">
                  Business Impact & Market Potential
                </h3>
                <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
                  {project.caseStudy.businessImpact.map((item, i) => (
                    <li key={i} className="leading-relaxed">{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        <section className="mt-8">
          <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-3 flex items-center">
            Technologies & Tools
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
          </div>
        </section>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {project.githubUrl !== "#" ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-purple-500 hover:text-purple-500 dark:border-slate-600 dark:text-slate-300 dark:hover:border-purple-400 dark:hover:text-purple-400 transition-colors duration-200"
              >
                <Github size={16} />
                View Source Code
              </a>
            ) : (
              <span className="text-sm text-slate-500 dark:text-slate-400 italic">
                Code repository available upon request
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Project Card Component ---
const ProjectCard = ({ project, index, onOpen }) => (
  <article
    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-800 cursor-pointer"
    style={{
      opacity: 0,
      transform: 'translateY(20px)',
      animation: `fadeInUp 0.6s ease-out ${index * 150}ms forwards`
    }}
    onClick={() => onOpen(project)}
  >
    <div className="relative h-56 w-full overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        {project.achievement && (
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            🏆 {project.achievement}
          </div>
        )}
        {project.teamProject && (
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            👥 Team Project
          </div>
        )}
      </div>
    </div>

    <div className="flex flex-1 flex-col p-6">
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
        {project.title}
      </h3>
      <p className="flex-grow text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.slice(0, 3).map((tech) => (
          <TechTag key={tech}>{tech}</TechTag>
        ))}
        {project.technologies.length > 3 && (
          <span className="inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-500 dark:bg-slate-600 dark:text-slate-400">
            +{project.technologies.length - 3} more
          </span>
        )}
      </div>

      {project.caseStudy && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpen(project);
          }}
          className="mt-auto rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-md hover:opacity-90 transition-opacity duration-200 hover:shadow-lg"
        >
          Read Full Case Study
        </button>
      )}
    </div>
  </article>
);

// --- Main Component ---
const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  
  const scrollContainerRef = useRef(null);
  const mainSectionRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollPosition = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) {
      const isAtStart = el.scrollLeft <= 0;
      const isAtEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      setCanScrollLeft(!isAtStart);
      setCanScrollRight(!isAtEnd);
    }
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      checkScrollPosition();
      el.addEventListener('scroll', checkScrollPosition);
      window.addEventListener('resize', checkScrollPosition);
    }
    return () => {
      if (el) {
        el.removeEventListener('scroll', checkScrollPosition);
        window.removeEventListener('resize', checkScrollPosition);
      }
    };
  }, [checkScrollPosition]);
  
  useEffect(() => {
    const mainNode = mainSectionRef.current?.parentNode;
    if (activeProject && mainNode) {
        // Hide all siblings of the main projects section
        Array.from(mainNode.children).forEach(child => {
            if (child !== mainSectionRef.current) {
                child.setAttribute('aria-hidden', 'true');
            }
        });
    } else if (mainNode) {
        Array.from(mainNode.children).forEach(child => {
            child.removeAttribute('aria-hidden');
        });
    }
  }, [activeProject]);


  const scroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = direction === 'left' ? -el.clientWidth * 0.75 : el.clientWidth * 0.75;
      el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-custom { scrollbar-width: thin; }
        .scrollbar-custom::-webkit-scrollbar { height: 8px; }
        .scrollbar-custom::-webkit-scrollbar-track { background: #f1f5f9; border-radius: 10px; }
        .dark .scrollbar-custom::-webkit-scrollbar-track { background: #1e293b; }
        .scrollbar-custom::-webkit-scrollbar-thumb { background: linear-gradient(45deg, #7c3aed, #3b82f6); border-radius: 10px; }
        .scrollbar-custom::-webkit-scrollbar-thumb:hover { background: linear-gradient(45deg, #6d28d9, #2563eb); }
      `}</style>

      <section ref={mainSectionRef} id="projects" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              Engineering AI Solutions for Real-World Impact
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              From automating waste management to empowering visually impaired users, my projects combine
              cutting-edge AI with practical engineering to solve pressing challenges in sustainability and accessibility.
            </p>
            <div className="mt-6 w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              aria-label="Scroll projects left"
              className={`hidden md:flex absolute top-1/2 -left-4 z-20 -translate-y-1/2 items-center justify-center w-12 h-12 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all duration-300 hover:scale-110 disabled:opacity-0 disabled:pointer-events-none`}
            >
              <ChevronLeft size={24} />
            </button>

            <div 
              ref={scrollContainerRef}
              className="overflow-x-auto scrollbar-custom scroll-smooth -mx-4 px-4"
            >
              <div className="flex gap-6 w-max pb-4" style={{ minWidth: '100%' }}>
                {projectData.map((project, index) => (
                  <div key={project.title} className="flex-shrink-0 w-80">
                    <ProjectCard
                      project={project}
                      index={index}
                      onOpen={setActiveProject}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              aria-label="Scroll projects right"
              className={`hidden md:flex absolute top-1/2 -right-4 z-20 -translate-y-1/2 items-center justify-center w-12 h-12 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all duration-300 hover:scale-110 disabled:opacity-0 disabled:pointer-events-none`}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {activeProject && (
          <CaseStudyModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </section>
    </>
  );
};

export default Projects;