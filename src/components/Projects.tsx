import { useState } from 'react';
import { ArrowUpRight, Github, Calendar, Tag } from 'lucide-react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";

// --- STEP 1: Import the Lightbox component and its styles ---
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

// Define interfaces for type safety
interface Slide {
  src: string;
}

interface Project {
  title: string;
  description: string;
  image: string[];
  technologies: string[];
  githubUrl?: string;
  Checkitouthere?: string;
  date: string;
}

const Projects = () => {
  // --- STEP 2: Add state to manage the lightbox ---
  const [open, setOpen] = useState(false);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [index, setIndex] = useState(0);

  const projects: Project[] = [
    {
      title: "Smart-bin & Smart-attachment Projects",
      description: "A web-based IoT system that uses sensors to capture live environmental data (like bin level and temperature) and displays it on a real-time dashboard for remote monitoring. These are 2 projects which I have done in my internship at Sorty-X, a startup company.",
      image: ["/image1.png", "/image2.png"],
      technologies: ["React", "Node.js", "Firebase", "Sensors"],
      githubUrl: "#",
      date: "2025"
    },
    {
      title: "Water-Monitoring Web App",
      description: "A collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: ["/image3.png", "/image4.png", "/image5.png"],
      technologies: ["Node.js", "TypeScript", "Firebase", "Sensors"],
      Checkitouthere: "https://lnkd.in/gBZJ8DAz",
      githubUrl: "#",
      date: "2025"
    },
    {
      title: "Institue Document Retrieval System(A Real-Time Project)",
      description: "A Full-Stack Web Development project where worked on my college web application containing different modules using Figma and our team motive is to create a faculty-friendly websites of each module.",
      image: ["/image6.jpg"],
      technologies: ["React", "mern", "Chart.js", "Tailwind"],
      githubUrl: "#",
      date: "2025"
    }
  ];

  // --- STEP 3: Create a function to open the lightbox ---
  const openLightbox = (projectImages: string[] | string, imageIndex: number) => {
    // If projectImages is not an array, make it one
    const imageArray = Array.isArray(projectImages) ? projectImages : [projectImages];
    
    // Create the slides array for the lightbox
    const imageSlides = imageArray.map((imgSrc: string) => ({ src: imgSrc }));
    
    setSlides(imageSlides);
    setIndex(imageIndex);
    setOpen(true);
  };

  return (
    <> {/* Use a Fragment to wrap the section and the Lightbox */}
      <section id="projects" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Projects</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              A showcase of my recent work and personal projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, projectIndex) => (
              <div
                key={projectIndex}
                className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative overflow-hidden cursor-pointer">
                  {Array.isArray(project.image) ? (
                    <Carousel
                      showThumbs={false}
                      showStatus={false}
                      infiniteLoop={true}
                      autoPlay={true}
                      interval={3000}
                      className="project-carousel"
                      onClickItem={(imageIndex) => openLightbox(project.image, imageIndex)}
                    >
                      {project.image.map((imgSrc, imgIndex) => (
                        <div key={imgIndex}>
                          <img src={imgSrc} alt={`${project.title} screenshot ${imgIndex + 1}`} className="w-full h-48 object-cover" />
                        </div>
                      ))}
                    </Carousel>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                      onClick={() => openLightbox(project.image, 0)}
                    />
                  )}
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-gray-600" />
                      <span className="text-xs font-medium text-gray-600">{project.date}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">
                        <Tag className="w-3 h-3" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center space-x-4">
                    {project.Checkitouthere && (
                      <a href={project.Checkitouthere} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-200 text-sm font-semibold">
                        <ArrowUpRight className="w-4 h-4" />
                        <span>Check it out</span>
                      </a>
                    )}
                    {project.githubUrl && project.githubUrl !== "#" && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-semibold">
                        <Github className="w-4 h-4" />
                        <span>View Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- STEP 5: Add the Lightbox component to your page --- */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={slides}
        index={index}
      />
    </>
  );
};

export default Projects;