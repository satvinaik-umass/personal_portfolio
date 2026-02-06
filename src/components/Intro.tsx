import { motion } from 'framer-motion';
import ParticlesBackground from './ParticlesBackground.tsx';

const Intro = () => {
  return (
    <section id="intro" className="min-h-screen relative flex items-center bg-primary-50">
      <ParticlesBackground />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float delay-1000"></div>
      </div>

      <div className="max-w-8xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-accent/10 rounded-full animate-float delay-500"></div>
              <div className="absolute inset-4 bg-accent/20 rounded-full animate-float delay-300"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl">
                <img
                  src="/headshot.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover transform scale-105 object-[center_25%]"
                />
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg font-medium text-accent mb-4"
            >
              Hey world, it's nice to meet you! I'm
            </motion.h2>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-6xl lg:text-7xl font-semibold mb-6"
            >
              Satvi Naik
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-600 mb-8 max-w-lg"
              
            >
              A Senior at UMass Amherst excited to explore data science opportunities 
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="space-x-4"
            >
              <a 
                href="#contact" 
                className="inline-block px-8 py-3 bg-accent text-white rounded-lg hover:bg-accent-light transition-colors duration-300"
              >
                Get in Touch
              </a>
              <a 
                href="#projects" 
                className="inline-block px-8 py-3 border-2 border-accent text-accent rounded-lg hover:bg-accent hover:text-white transition-all duration-300"
              >
                View Projects
              </a>
            </motion.div>
          </motion.div>

          
        </div>
      </div>
    </section>
  );
};

export default Intro; 