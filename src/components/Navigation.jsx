import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

// A reusable, accessible navigation link component
const NavLink = ({ href, children, onClick, isActive }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`
        relative 
        px-3 
        py-2 
        text-sm 
        font-medium 
        transition-colors 
        duration-300 
        ${
          isActive
            ? "text-purple-600 dark:text-purple-400"
            : "text-slate-700 hover:text-purple-600 dark:text-slate-300 dark:hover:text-purple-400"
        }
      `}
    >
      {children}
      {isActive && (
        <span className="absolute inset-x-1 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"></span>
      )}
    </a>
  );
};

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const yourName = "Prajwal M"; // Replace with your name or initials

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    // { href: "#skills", label: "Skills" }, // Add back if you have a skills section
    { href: "#contact", label: "Contact" },
  ];

  // Effect for scroll-based styling and active section tracking
  useEffect(() => {
    const handleScroll = () => {
      // Handle background style on scroll
      setScrolled(window.scrollY > 20);

      // Determine active section
      const sections = navItems.map(item => document.querySelector(item.href));
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        if (section && scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
          setActiveSection(`#${section.id}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false); // Close mobile menu on navigation
  };

  return (
    <header
      className={`
        fixed 
        top-0 
        w-full 
        z-50 
        transition-all 
        duration-300 
        ${
          scrolled || isOpen
            ? "bg-white/80 shadow-md backdrop-blur-lg dark:bg-slate-900/80"
            : "bg-transparent"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, "#home")}
            className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
            aria-label="Homepage"
          >
            {yourName}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                isActive={activeSection === item.href}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-800 hover:bg-slate-100 hover:text-purple-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        id="mobile-menu"
        className={`
          md:hidden 
          transition-all 
          duration-300 
          ease-in-out 
          overflow-hidden
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <nav className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className={`
                block 
                rounded-md 
                px-3 
                py-2 
                text-base 
                font-medium 
                transition-colors 
                ${
                  activeSection === item.href
                    ? "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }
              `}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navigation;