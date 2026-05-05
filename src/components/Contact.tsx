import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle } from 'lucide-react';
import { SectionHeading } from './About';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gray-900/40">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Contact" />

        <div className="mt-12 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              I'm open to backend development roles, internships, and collaboration
              opportunities. Feel free to reach out — I'd love to connect.
            </p>

            <div className="space-y-4">
              <ContactInfo
                icon={<Mail size={16} />}
                label="Email"
                value="pillalakarthik7895@gmail.com"
                href="mailto:pillalakarthik7895@gmail.com"
              />
              <ContactInfo
                icon={<Phone size={16} />}
                label="Phone"
                value="+91 7207166629"
                href="tel:+917207166629"
              />
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-12 bg-gray-900 border border-gray-800 rounded-xl">
                <CheckCircle size={36} className="text-green-400" />
                <p className="text-white font-semibold">Message sent!</p>
                <p className="text-gray-400 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-sky-400 text-sm hover:underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Field
                  label="Name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                />
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Your message..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 focus:border-sky-600 text-gray-200 text-sm rounded-lg px-4 py-3 outline-none placeholder-gray-600 resize-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-2.5 bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                  <Send size={14} />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="block text-xs text-gray-400 mb-1.5 uppercase tracking-wide">{label}</label>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-gray-900 border border-gray-700 focus:border-sky-600 text-gray-200 text-sm rounded-lg px-4 py-3 outline-none placeholder-gray-600 transition-colors"
      />
    </div>
  );
}

function ContactInfo({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <div className="flex items-start gap-3 p-4 bg-gray-900 border border-gray-800 rounded-lg">
      <span className="mt-0.5 text-sky-400 flex-shrink-0">{icon}</span>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">{label}</p>
        <a href={href} className="text-gray-200 text-sm hover:text-sky-400 transition-colors">
          {value}
        </a>
      </div>
    </div>
  );
}
