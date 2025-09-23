import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from "lucide-react";
import { useState } from "react";

// A reusable, accessible component for contact information items
const ContactInfoItem = ({ icon, title, value, href }) => {
  return (
    <li className="flex items-start">
      <div className="flex-shrink-0">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-md">
          {icon}
        </div>
      </div>
      <div className="ml-4">
        <h4 className="text-lg font-semibold text-slate-800 dark:text-white">{title}</h4>
        <a
          href={href}
          className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
        >
          {value}
        </a>
      </div>
    </li>
  );
};

// A reusable, styled input component for consistency
const FormInput = ({ id, name, type = "text", placeholder, value, onChange, required = false, label }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
      {label}
    </label>
    <input
      type={type}
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className="w-full rounded-lg border-slate-300 bg-slate-50/50 px-4 py-3 text-slate-800 transition-all duration-300 placeholder:text-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 dark:border-slate-600 dark:bg-slate-800/50 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-purple-500 dark:focus:ring-purple-500/50"
    />
  </div>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // 'idle', 'sending', 'success', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus("sending");

  try {
    const response = await fetch("https://formspree.io/f/movnglva", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => setStatus("idle"), 3000);
    } else {
      setStatus("error");
    }
  } catch (err) {
    setStatus("error");
  }
};

  return (
    <section id="contact" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            I'm excited to hear about new projects and opportunities. Let's connect!
          </p>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-16">
          {/* Left Side: Contact Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 dark:text-white">
              Let's Start a Conversation
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-8 dark:text-slate-300">
              Have a project in mind, a question, or just want to say hello? Use the form or contact me directly. I look forward to hearing from you.
            </p>
            <ul className="space-y-8">
              <ContactInfoItem
                icon={<Mail size={20} aria-hidden="true" />}
                title="Email"
                value="raoprajwalm@gmail.com"
                href="mailto:raoprajwalm@gmail.com"
              />
              <ContactInfoItem
                icon={<Phone size={20} aria-hidden="true" />}
                title="Phone"
                value="+91 8317371953"
                href="tel:+918317371953"
              />
              <ContactInfoItem
                icon={<MapPin size={20} aria-hidden="true" />}
                title="Location"
                value="Banglore, India"
                href="#" // You can link to a Google Maps location
              />
            </ul>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-3 rounded-2xl bg-white/50 p-8 shadow-xl backdrop-blur-sm sm:p-10 dark:bg-slate-800/50 dark:shadow-slate-800/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              <FormInput
                id="name"
                name="name"
                label="Your Name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <FormInput
                id="email"
                name="email"
                type="email"
                label="Your Email"
                placeholder="john.doe@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or just say hello!"
                  className="w-full resize-none rounded-lg border-slate-300 bg-slate-50/50 px-4 py-3 text-slate-800 transition-all duration-300 placeholder:text-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 dark:border-slate-600 dark:bg-slate-800/50 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-purple-500 dark:focus:ring-purple-500/50"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="group flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4 text-lg font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" /> Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={20} className="mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;