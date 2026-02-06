import { motion } from 'framer-motion';
import { CodeBracketIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

const projects = [
  {
    title: 'Spotifynder',
    description: 'Spotify dating-style app! Find other users with similar music taste in your school and connect with them.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com/yourusername/ecommerce',
    demo: 'https://demo-ecommerce.com',
  },
  {
    title: 'Solar Panel Assesment - Case Study',
    description: 'Have you ever wondered how much money you could save by installing solar panels? This case study explores the financial benefits of solar panel installation with a data driven approach.',
    tech: ['React', 'Firebase', 'Material-UI', 'TypeScript'],
    github: 'https://github.com/yourusername/task-manager',
    demo: 'https://task-manager-demo.com',
  },
  {
    title: 'Personal Portfolio',
    description: 'Hey! You are on it right now!',
    tech: ['React', 'OpenWeather API', 'TailwindCSS'],
    github: 'https://github.com/yourusername/weather-app',
    demo: 'https://weather-dashboard-demo.com',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen relative flex items-center bg-neutral-light/50">
      <div className="section-container">
        <h2 className="section-title">Personal Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-600 hover:text-accent transition-colors"
                  >
                    <CodeBracketIcon className="w-4 h-4 mr-1" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-600 hover:text-accent transition-colors"
                  >
                    <ArrowTopRightOnSquareIcon className="w-4 h-4 mr-1" />
                    Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects; 