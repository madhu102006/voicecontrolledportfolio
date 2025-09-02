import React from 'react';
// All icons imported in one clean line
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  return (
    // 👇 Changed id from "home" → "hero" for voice navigation consistency
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center">
          {/* Profile Image Placeholder */}
          <div className="w-32 h-32 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full mx-auto mb-8 flex items-center justify-center">
            <span className="text-4xl font-bold text-white">MS</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4 animate-fade-in">
            Madhusri Vemulapally
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-gray-600 mb-6 animate-fade-in-delay">
            Frontend Developer, React Specialist, UI/UX Enthusiast
          </h2>

          <div className="flex justify-center space-x-6 mb-8 animate-fade-in-delay-3">
            <a
              href="https://github.com/madhu102006?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Github className="w-6 h-6 text-gray-700" />
            </a>
            <a
              href="https://www.linkedin.com/in/vemulapally-madhusri-188849367/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Linkedin className="w-6 h-6 text-emerald-600" />
            </a>
            <a
              href="mailto:your.email@example.com" // <-- Replace with your real email
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Mail className="w-6 h-6 text-red-500" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in-delay-4">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              Get In Touch
            </button>
            
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;