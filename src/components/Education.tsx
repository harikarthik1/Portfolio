import { GraduationCap, Calendar } from 'lucide-react';
import { SectionHeading } from './About';

const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Amrita Vishwa Vidyapeetham',
    period: '2022 – 2026',
    score: 'CGPA: 7.99 (till 7th semester)',
  },
  {
    degree: 'Industry Ready Certification — Full Stack Development',
    institution: 'NxtWave Disruptive Technologies',
    period: '2023 – Present',
    score: null,
  },
  {
    degree: '12th (Intermediate)',
    institution: 'Sri Chaitanya Junior College',
    period: '2020 – 2022',
    score: 'Score: 918 / 1000',
  },
  {
    degree: '10th (ICSE)',
    institution: 'Kotak Salesian School',
    period: '2019 – 2020',
    score: 'Score: 511 / 600',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 bg-gray-900/40">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Education" />

        <div className="mt-12 relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-800 hidden sm:block" />

          <div className="space-y-6">
            {education.map((item) => (
              <div key={item.degree} className="sm:pl-12 relative">
                {/* Dot */}
                <div className="hidden sm:flex absolute left-0 top-5 w-8 h-8 bg-gray-900 border-2 border-sky-600 rounded-full items-center justify-center">
                  <GraduationCap size={14} className="text-sky-400" />
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-sky-800/60 transition-colors duration-300">
                  <h3 className="text-white font-semibold text-base mb-1">{item.degree}</h3>
                  <p className="text-sky-400 text-sm mb-2">{item.institution}</p>
                  <div className="flex flex-wrap items-center gap-4 text-gray-500 text-xs">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {item.period}
                    </span>
                    {item.score && (
                      <span className="text-gray-400 font-medium">{item.score}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
