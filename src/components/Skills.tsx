import { SectionHeading } from './About';

const skillGroups = [
  {
    category: 'Languages',
    skills: ['Java', 'JavaScript', 'Python'],
  },
  {
    category: 'Backend',
    skills: ['Spring Boot', 'Spring Security', 'REST APIs', 'JWT Authentication'],
  },
  {
    category: 'Frontend',
    skills: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'MongoDB'],
  },
  {
    category: 'Cloud',
    skills: ['AWS EC2', 'AWS S3'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'Postman'],
  },
  {
    category: 'Operating Systems',
    skills: ['Windows', 'Linux'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-gray-900/40">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Skills" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-sky-800/60 transition-colors duration-300"
            >
              <h3 className="text-sky-400 text-xs font-semibold uppercase tracking-widest mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-gray-800 hover:bg-sky-900/40 text-gray-300 hover:text-sky-300 text-xs rounded-md border border-gray-700 hover:border-sky-700/50 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
