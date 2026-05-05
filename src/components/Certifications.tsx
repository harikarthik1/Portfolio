import { Award, ExternalLink } from 'lucide-react';
import { SectionHeading } from './About';

const certifications = [
  {
    title: 'React',
    date: 'Jun 2025',
    href: 'https://drive.google.com/file/d/1Ztd-iGJo0FYDu2zMVx7ecqN9bS3nuz08/view',
  },
  {
    title: 'Node.js',
    date: 'Mar 2025',
    href: 'https://drive.google.com/file/d/1TOTEx34p2TuWJdQQDyjjfmxKv6Y8WX3w/view',
  },
  {
    title: 'Introduction to MongoDB',
    date: 'Feb 2025',
    href: 'https://drive.google.com/file/d/1vK03sQrwiZWOGLPzTgLsDciTpReMTYo_/view',
  },
  {
    title: 'AWS Educate: Introduction to Cloud 101',
    date: 'Sep 2024',
    href: 'https://www.credly.com/badges/85b85b25-2541-45dc-b76f-9ab8435abd59/public_url',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Certifications" />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col gap-3 hover:border-sky-700/60 hover:shadow-lg hover:shadow-sky-950/20 transition-all duration-300"
            >
              <div className="w-10 h-10 bg-sky-950/60 border border-sky-900/50 rounded-lg flex items-center justify-center group-hover:bg-sky-900/50 transition-colors">
                <Award size={18} className="text-sky-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white text-sm font-semibold leading-snug mb-1 group-hover:text-sky-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-gray-500 text-xs">{cert.date}</p>
              </div>
              <div className="flex items-center gap-1 text-gray-600 group-hover:text-sky-500 text-xs transition-colors">
                <ExternalLink size={11} />
                View Certificate
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
