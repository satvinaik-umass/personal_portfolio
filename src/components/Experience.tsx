import { motion } from 'framer-motion';
import { BriefcaseIcon } from '@heroicons/react/24/outline';

const experiences = [
  {
    title: 'Data Analyst Intern',
    company: 'Philips',
    period: 'Jan 2025 - Present',
    description: 'Led development of multiple full-stack applications using React, Node.js, and AWS. Mentored junior developers and implemented CI/CD pipelines.',
  },
  {
    title: 'AI/ML Intern',
    company: 'Meta Scifor Technologies',
    period: 'June 2024 - November 2024',
    description: 'Developed responsive web applications and e-commerce solutions. Worked with React, TypeScript, and various backend technologies.',
  },
  {
    title: 'Software Engineer Intern',
    company: 'Seven Star Oil Field Equipments',
    period: 'Aug 2023 - September 2023',
    description: 'Built and maintained web applications using modern JavaScript frameworks. Collaborated with design team on UI/UX improvements.',
  },
  {
    title: 'Data Science Intern',
    company: 'Colaberry inc.',
    period: 'May 2022 - Aug 2022',
    description: 'Built and maintained web applications using modern JavaScript frameworks. Collaborated with design team on UI/UX improvements.',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="min-h-screen relative flex items-center">
      <div className="section-container">
        <h2 className="section-title">Professional Experience</h2>
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: false }}
              className="relative pl-8 pb-12 last:pb-0"
            >
              {/* Timeline line */}
              <div className="absolute left-0 top-0 h-full w-px bg-accent/20">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                    <BriefcaseIcon className="w-3 h-3 text-accent" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900">{exp.title}</h3>
                <p className="text-accent font-medium">{exp.company}</p>
                <p className="text-sm text-gray-500 mb-4">{exp.period}</p>
                <p className="text-gray-600">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience; 