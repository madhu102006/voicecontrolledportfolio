import React from 'react';
import { Code, Users, Lightbulb, Target } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable and scalable code following best practices"
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborating effectively with cross-functional teams"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Always learning new technologies and finding creative solutions"
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Focused on delivering high-quality solutions on time"
    }
  ];

  return (
    // 👇👇 Added id="about" here for voice navigation
    <section id="about" className="py-20 bg-white">  
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Get to know more about my journey, skills, and what drives me as a developer
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">My Story</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
             I'm a front-end developer passionate about building clean, responsive, and user-focused digital experiences. I combine design sensibility with technical precision to deliver intuitive interfaces.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              I create modern web applications using React.js,Frameworks,Firebase.My work blends performance, accessibility, and design precision
            </p>
            <p className="text-gray-600 leading-relaxed">
            I follow clean coding principles, emphasize scalability, and continuously explore new tools. Each project reflects thoughtful design and attention to detail.
            I'm active in the open-source community and stay aligned with modern front-end practices to create polished, adaptable solutions.
            Open to new opportunities and collaborations — let's build something impactful together.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <item.icon className="w-8 h-8 text-emerald-600 mb-3" />
                <h4 className="font-semibold text-gray-800 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;