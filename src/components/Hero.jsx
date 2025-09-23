import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

// Reusable Button Component for Primary CTA
const PrimaryButton = ({ href, children }) => (
  <a
    href={href}
    onClick={(e) => {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }}
    className="
      inline-block
      transform
      rounded-full
      bg-white
      px-8
      py-4
      font-bold
      text-purple-700
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-1
      hover:bg-slate-100
      hover:shadow-2xl
      hover:shadow-purple-500/20
    "
  >
    {children}
  </a>
);

// Reusable Button Component for Secondary CTA
const SecondaryButton = ({ href, children }) => (
  <a
    href={href}
    onClick={(e) => {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }}
    className="
      inline-block
      transform
      rounded-full
      border-2
      border-white/80
      px-8
      py-4
      font-bold
      text-white
      transition-all
      duration-300
      hover:-translate-y-1
      hover:border-white
      hover:bg-white/10
    "
  >
    {children}
  </a>
);

// Reusable Social Link for consistency
const HeroSocialLink = ({ href, icon: Icon, label }) => (
  <a
    href={href}
    aria-label={label}
    target="_blank"
    rel="noopener noreferrer"
    className="
      transform 
      rounded-full 
      bg-white/10 
      p-3 
      text-white 
      backdrop-blur-sm 
      transition-all 
      duration-300 
      hover:-translate-y-1 
      hover:bg-white/20
    "
  >
    <Icon size={24} />
  </a>
);

const Hero = () => {
  const yourName = "Prajwal M"; // Replace with your name

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Shapes & Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_top_left,_rgba(120,81,169,0.3),_transparent_40%)]"></div>
      <div className="absolute bottom-0 right-0 h-full w-full bg-[radial-gradient(circle_at_bottom_right,_rgba(37,99,235,0.3),_transparent_40%)]"></div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
        <div className="animate-fade-in-up">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
            Hello, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              {yourName}
            </span>
          </h1>
          <p className="mt-4 text-xl text-slate-300 sm:text-2xl md:leading-relaxed">
            I transform complex problems into elegant, intelligent solutions.
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            From AI-powered automation to scalable web applications, I build technology that makes a difference.
          </p>
        </div>

        <div className="mt-12 flex animate-fade-in-up flex-wrap items-center justify-center gap-4 [animation-delay:400ms]">
          <PrimaryButton href="#projects">View My Work</PrimaryButton>
          <SecondaryButton href="#contact">Get In Touch</SecondaryButton>
        </div>

        <div className="mt-12 flex animate-fade-in-up justify-center gap-x-6 [animation-delay:600ms]">
          <HeroSocialLink href="https://github.com/Prajwal-M-Rao" icon={Github} label="Visit my GitHub" />
          <HeroSocialLink href="https://www.linkedin.com/in/prajwal-m-aa3ba1248/" icon={Linkedin} label="Connect on LinkedIn" />
          <HeroSocialLink href="mailto:raoprajwalm@gmail.com" icon={Mail} label="Send me an email" />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 animate-bounce"
      >
        <ArrowDown size={32} className="text-white/70 transition-colors hover:text-white" />
      </a>
    </section>
  );
};

export default Hero;