import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Data Analytics',
    skills: [
        { name: 'SQL', level: 'Intermediate' },
        { name: 'Tableau / Power BI', level: 'Advanced' },
        { name: 'Excel', level: 'Advanced' },
        { name: 'Matplotlib / Seaborn', level: 'Intermediate' },
    ],
  },
  {
    title: 'Coding Languages',
    skills: [
      { name: 'Python', level: 'Advanced' },
      { name: 'Java', level: 'Advanced' },
      { name: 'R', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate' },
    ],
  },
  {
    title: 'Tools & Frameworks',
    skills: [
      { name: 'Git', level: 'Advanced' },
      { name: 'AWS', level: 'Intermediate' },
      { name: 'React.js', level: 'Intermediate' },
      { name: 'Node.js', level: 'Intermediate' },
    ],
  },
];

const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'June2024',
  },
  {
    name: 'Machine Learning Certification',
    issuer: 'Harvard Extension School',
    date: 'May 2025',
  },
  {
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: 'Coming Soon!',
  },
];

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen relative flex items-center">
      <div className="section-container">
        <h2 className="section-title">Skills & Certifications</h2>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: false }}
              className="bg-white rounded-xl p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between">
                    <span className="text-gray-700">{skill.name}</span>
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-semibold mb-6 text-center">Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-sm border border-neutral/10"
              >
                <h4 className="font-semibold text-lg mb-2">{cert.name}</h4>
                <p className="text-accent">{cert.issuer}</p>
                <p className="text-sm text-gray-500">{cert.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills; 