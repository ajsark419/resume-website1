import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, Linkedin } from 'lucide-react';

// ======= PERSONALIZED INFO FROM CV =======
const NAME = 'Julian Sarkodie';
const TAGLINE = "IT/IM Technician — Streamlining systems, driving efficiency.";
const LOCATION = 'Accra, Ghana';
const EMAIL = 'juliansarkodie25@gmail.com';
const DOWNLOAD_LINK = '/Julian_Sarkodie_CV.pdf'; // Replace with your hosted CV link
const LINKEDIN = 'https://www.linkedin.com/in/julian-sarkodie-b501ab125/';

const CONTENT_ABOUT = `Resourceful IT/IM professional with experience supporting enterprise systems,
managing IT assets, and driving efficiency through process improvements. Adept at troubleshooting
networks, guiding end-users, and developing technology roadmaps that align with organizational
priorities. Combines technical expertise with a collaborative approach to enhance service delivery
and optimize IT operations.`;

const CONTENT_EXPERIENCE = [
  {
    role: 'National Service Personnel (Assistant IT/IM Technician)',
    org: 'Ministry of Sports and Recreation',
    period: 'Oct 2024 — Present',
    bullets: [
      'Streamlined IT support processes, improving staff satisfaction and reducing resolution times.',
      'Maintained IT asset inventory, improving lifecycle management and procurement decisions.',
      'Assisted in IT budget strategy development and technology roadmaps.',
      'Provided troubleshooting for networks and systems.'
    ],
  },
  {
    role: 'IT Help Desk Support (Internship)',
    org: 'University of Ghana Hospital',
    period: 'July 2023 — Aug 2023',
    bullets: [
      'Developed a help desk system to streamline staff support inquiries.',
      'Guided hospital staff (nurses, doctors, administrators) on MIS portal usage.',
      'Created new datasets for staff accounts.'
    ],
  },
  {
    role: 'Volunteer Roles',
    org: 'Pan-African Youth Union & Rugby Women’s Sevens Africa',
    period: 'Various',
    bullets: [
      'Coordinated logistics for attendees and managed broadcasting equipment.',
      'Managed Women’s 7’s website and accreditation processes.'
    ],
  },
];

const CONTENT_EDUCATION = [
  {
    degree: 'BSc Information Technology Management',
    school: 'University of Professional Studies, Accra (UPSA)',
    period: 'Sept 2022 — Aug 2024',
    details: 'Major in Technology Management. Research project on integrated mobile app for student resources.'
  },
  {
    degree: 'Diploma in Information Technology Management',
    school: 'University of Professional Studies, Accra (UPSA)',
    period: 'Sept 2020 — Aug 2022'
  }
];

const CONTENT_SKILLS = [
  'IT Operations', 'IT Help Desk Support', 'User/Application Support',
  'IT Infrastructure Management', 'Website Management', 'Teamwork & Collaboration'
];

const CONTENT_CERTS = [
  'Google IT Support Specialization — Coursera (2022)'
];

// =============================================

export default function SarkResumeSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-slate-100 p-6">
      <main className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between gap-4 py-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{NAME}</h1>
            <p className="mt-1 text-lg opacity-80">{TAGLINE}</p>
            <p className="mt-2 text-sm opacity-60">{LOCATION}</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={DOWNLOAD_LINK}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/95 text-slate-900 font-semibold px-4 py-2 shadow-lg hover:scale-105 transition-transform"
              download
            >
              <Download size={16} /> Download CV
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/6 px-4 py-2 hover:bg-white/6 transition"
            >
              <Mail size={16} /> Email
            </a>

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600/90 px-4 py-2 hover:bg-blue-700 transition"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="md:col-span-1 bg-white/3 rounded-2xl p-5"
          >
            <h3 className="text-xl font-semibold mb-3">About</h3>
            <p className="whitespace-pre-line text-sm opacity-90">{CONTENT_ABOUT}</p>

            <h3 className="text-xl font-semibold mt-6 mb-3">Skills</h3>
            <ul className="flex flex-wrap gap-2">
              {CONTENT_SKILLS.map((s) => (
                <li key={s} className="text-xs px-3 py-1 bg-white/6 rounded-full">{s}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-3">Certifications</h3>
            <ul className="list-disc list-inside text-sm opacity-90">
              {CONTENT_CERTS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </motion.aside>

          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2 bg-white/3 rounded-2xl p-6"
          >
            <h2 id="experience" className="text-2xl font-bold mb-4">Experience</h2>

            <div className="space-y-6">
              {CONTENT_EXPERIENCE.map((job) => (
                <article key={job.role} className="p-4 bg-white/4 rounded-xl">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{job.role}</h3>
                      <p className="text-sm opacity-80">{job.org}</p>
                    </div>
                    <p className="text-xs opacity-70">{job.period}</p>
                  </div>

                  <ul className="mt-3 list-disc list-inside text-sm opacity-90">
                    {job.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-3">Education</h2>
              <ul className="space-y-3">
                {CONTENT_EDUCATION.map((edu) => (
                  <li key={edu.degree}>
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="text-sm opacity-80">{edu.school}</p>
                    <p className="text-xs opacity-70">{edu.period}</p>
                    {edu.details && <p className="text-xs opacity-80">{edu.details}</p>}
                  </li>
                ))}
              </ul>
            </div>

            <div id="contact" className="mt-8 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Let’s connect</h3>
                <p className="text-sm opacity-80">Email: <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a></p>
                <p className="text-sm opacity-80">LinkedIn: <a href={LINKEDIN} className="underline">{LINKEDIN}</a></p>
              </div>

              <div className="text-right opacity-80 text-sm">Built with ❤️ — Ready To Work</div>
            </div>
          </motion.section>
        </section>

        <footer className="mt-12 text-center opacity-70 text-xs">
          SARKODIE JULIAN
        </footer>
      </main>
    </div>
  );
}