import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="min-h-screen relative flex items-center bg-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float delay-700"></div>
      </div>

      <div className="max-w-8xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg">
              <div className="absolute inset-0 bg-accent/10 rounded-2xl transform rotate-3"></div>
              <div className="absolute inset-0 bg-primary-100 rounded-2xl transform -rotate-3"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-xl">
                <h2 className="font-display text-4xl mb-6">About Me</h2>
                <div className="space-y-6 text-lg text-gray-600">
                  <p>
                    I'm a passionate student excited about all things data! With a strong background in computer science and data analytics, I love using my skills to
                    turn data into insights, and insights into action. 
                  </p>
                  <p>
                    Outside of school and work, you can find me exploring new cafes with unique drinks and food, talking a stroll saying
                    "hi" to every dog I see, or just enjoying the new england weather (which is pretty rare). 
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: false }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="bg-primary-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="font-display text-xl mb-2">ETL & Data Wrangling</h3>
              <p className="text-gray-600">Cleaning, transforming, and preparing messy datasets for meaningful analysis.</p>
            </div>
            <div className="bg-primary-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="font-display text-xl mb-2">Interactive Dashboards</h3>
              <p className="text-gray-600">Designing dynamic visualizations that help teams monitor trends and make data-backed decisions.</p>
            </div>
            <div className="bg-primary-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="font-display text-xl mb-2">Cloud & Data Pipelines</h3>
              <p className="text-gray-600">Building scalable cloud-based workflows to automate data collection, transformation, and delivery.</p>
            </div>
            <div className="bg-primary-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="font-display text-xl mb-2">Predictive Analytics</h3>
              <p className="text-gray-600">Leveraging machine learning to uncover patterns and forecast future outcomes.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About; 