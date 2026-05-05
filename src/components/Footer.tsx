import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Hari Sada Karthik Pillala
        </p>

        <div className="flex items-center gap-4">
          <SocialLink href="https://github.com/harikarthik1" icon={<Github size={16} />} label="GitHub" />
          <SocialLink
            href="https://linkedin.com/in/karthik-pillala-ba2821255"
            icon={<Linkedin size={16} />}
            label="LinkedIn"
          />
          <SocialLink
            href="mailto:pillalakarthik7895@gmail.com"
            icon={<Mail size={16} />}
            label="Email"
          />
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-gray-500 hover:text-sky-400 transition-colors duration-200"
    >
      {icon}
    </a>
  );
}
