import { User, MapPin, Mail, Phone } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="About Me" />

        <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-gray-300 text-base leading-relaxed mb-4">
              I'm a Computer Science graduate with strong fundamentals in Java and Spring Boot,
              experienced in building backend systems and RESTful APIs. I enjoy designing clean
              service architectures and writing efficient, maintainable code.
            </p>
            <p className="text-gray-300 text-base leading-relaxed mb-4">
              I'm proficient in JWT authentication and working with both relational (PostgreSQL) and
              NoSQL (MongoDB) databases. I'm also comfortable with API testing, debugging, and
              managing code with Git and GitHub.
            </p>
            <p className="text-gray-300 text-base leading-relaxed">
              Currently pursuing my B.Tech in CSE at Amrita Vishwa Vidyapeetham (2022–2026), I'm
              actively seeking backend development opportunities where I can contribute and grow.
            </p>
          </div>

          <div className="space-y-4">
            <InfoRow icon={<User size={16} />} label="Name" value="Hari Sada Karthik Pillala" />
            <InfoRow icon={<MapPin size={16} />} label="Location" value="Visakhapatnam, India" />
            <InfoRow
              icon={<Mail size={16} />}
              label="Email"
              value="pillalakarthik7895@gmail.com"
              href="mailto:pillalakarthik7895@gmail.com"
            />
            <InfoRow icon={<Phone size={16} />} label="Phone" value="+91 7207166629" href="tel:+917207166629" />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-3 p-4 bg-gray-900 border border-gray-800 rounded-lg">
      <span className="mt-0.5 text-sky-400 flex-shrink-0">{icon}</span>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">{label}</p>
        {href ? (
          <a href={href} className="text-gray-200 text-sm hover:text-sky-400 transition-colors">
            {value}
          </a>
        ) : (
          <p className="text-gray-200 text-sm">{value}</p>
        )}
      </div>
    </div>
  );
}

export function SectionHeading({ title }: { title: string }) {
  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-bold text-white">{title}</h2>
      <div className="mt-2 h-1 w-12 bg-sky-500 rounded-full" />
    </div>
  );
}
