import { Github, ExternalLink } from 'lucide-react';
import { SectionHeading } from './About';

const projects = [
  {
    title: 'AI ATS Resume Analyzer',
    description: [
      'Developed a full-stack application to evaluate resumes against job descriptions using AI-based scoring.',
      'Built RESTful backend services using Spring Boot.',
      'Integrated Google Gemini API to generate actionable feedback.',
      'Designed PostgreSQL database schema for user data and analysis results.',
    ],
    technologies: ['React', 'Spring Boot', 'PostgreSQL', 'Gemini API'],
    links: {
      live: 'https://ai-ats-frontend.vercel.app/',
      frontend: 'https://github.com/harikarthik1/ai-ats-frontend',
      backend: 'https://github.com/harikarthik1/ai-ats-backend',
    },
  },
  {
    title: 'Note Application',
    description: [
      'Developed a secure note management application with user authentication.',
      'Implemented JWT-based authentication and role-based access control.',
      'Built REST APIs for full CRUD operations on notes.',
      'Used MongoDB for flexible document-based storage.',
    ],
    technologies: ['React', 'Spring Boot', 'MongoDB', 'JWT'],
    links: {
      live: 'https://note-frontend-sooty.vercel.app/',
      frontend: 'https://github.com/harikarthik1/Note-frontend',
      backend: 'https://github.com/harikarthik1/Note-backend',
    },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Projects" />

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col hover:border-sky-800/60 transition-all duration-300 hover:shadow-lg hover:shadow-sky-950/30"
            >
              <h3 className="text-lg font-semibold text-white mb-3">{project.title}</h3>

              <ul className="space-y-1.5 mb-5 flex-1">
                {project.description.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-400 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1 h-1 bg-sky-500 rounded-full flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 bg-sky-950/50 text-sky-400 text-xs rounded border border-sky-900/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-800">
                <LinkButton href={project.links.live} icon={<ExternalLink size={13} />} label="Live" />
                <LinkButton href={project.links.frontend} icon={<Github size={13} />} label="Frontend" />
                <LinkButton href={project.links.backend} icon={<Github size={13} />} label="Backend" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LinkButton({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-sky-400 transition-colors duration-200"
    >
      {icon}
      {label}
    </a>
  );
}
