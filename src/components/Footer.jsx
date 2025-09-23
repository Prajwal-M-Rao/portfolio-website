// Footer.js

import { Github, Linkedin, Mail, ArrowUp, Heart } from "lucide-react";

// DEBUGGED: Using a 'div' wrapper to avoid global 'a' tag style conflicts.
// This is a much more robust solution.
const SocialLink = ({ href, icon: Icon, label, hoverColorClass }) => (
  <div
    className={`
      group 
      rounded-full 
      bg-slate-800 
      p-3 
      transition-all 
      duration-300 
      hover:-translate-y-1
      ${hoverColorClass}
    `}
  >
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="text-slate-300 transition-colors duration-300 group-hover:text-white"
    >
      <Icon size={22} />
    </a>
  </div>
);

const Footer = () => {
  const year = new Date().getFullYear();
  const yourName = "Prajwal M"; // Replace with your name

  const handleBackToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white">{yourName}</h3>
            <p className="mt-1 text-sm">Passionate Developer building digital experiences.</p>
          </div>

          <ul className="flex items-center gap-x-4">
            <li>
              <SocialLink
                href="https://github.com/Prajwal-M-Rao" // Replace with your link
                icon={Github}
                label="Visit my GitHub profile"
                hoverColorClass="hover:bg-purple-600"
              />
            </li>
            <li>
              <SocialLink
                href="https://www.linkedin.com/in/prajwal-m-aa3ba1248/" // Replace with your link
                icon={Linkedin}
                label="Connect with me on LinkedIn"
                hoverColorClass="hover:bg-blue-600"
              />
            </li>
          </ul>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="flex items-center text-sm">
            Made
            by {yourName}
          </p>
          <div className="flex items-center gap-6">
            <p className="text-sm text-slate-500">&copy; {year} All rights reserved.</p>
            <a
              href="#top"
              onClick={handleBackToTop}
              className="group flex items-center gap-2 rounded-full bg-slate-800 py-2 px-4 text-sm transition-colors hover:bg-slate-700 hover:text-white"
            >
              Back to top
              <ArrowUp
                size={16}
                className="transition-transform group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;