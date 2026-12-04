"use client";

import { FiArrowLeft, FiDownload } from "react-icons/fi";

const LINKEDIN_URL = "https://www.linkedin.com/in/iniubong-udofot-b21984450";

export default function ResumePage() {
  return (
    <>
      <div className="resume-controls print:hidden">
        <div className="resume-controls-inner">
          <a href="/" className="resume-control-link">
            <FiArrowLeft /> Back to Portfolio
          </a>
          <a href="/RESUME.pdf" download="Iniubong-Udofot-Resume-2026.pdf" className="resume-download-button">
            <FiDownload /> Download PDF
          </a>
        </div>
      </div>

      <main className="resume-shell">
        <article className="resume-sheet">
          <ResumeHeader />

          <Section title="Professional Summary">
            <p>
              Product-focused Full-Stack Software Engineer with 6+ years of experience
              building complete web applications from idea and system design through
              implementation, testing, deployment, and operational support. Strong in
              React, Next.js, TypeScript, Node.js, Fastify, PostgreSQL, frontend
              architecture, API integration, and workflow automation. Delivered
              production and pre-launch platforms across healthcare, mobility, climate
              technology, AI, fintech, education, and online communities.
            </p>
          </Section>

          <Section title="Professional Experience">
            <ExperienceEntry
              role="Frontend Engineer"
              company="DCarbon - EDUMARCO Services"
              location="Abuja, Nigeria (Remote)"
              period="Jan 2024 - Present"
              bullets={[
                "Architected and delivered a connected climate-tech ecosystem spanning the customer platform, administration workflows, email CMS, and Strapi-powered content operations.",
                "Built data-rich interfaces for carbon-credit operations, environmental impact metrics, facility onboarding, document workflows, and sustainability reporting.",
                "Built accessible, reusable components and partnered with product, design, and backend teams to ship features across customer and internal applications.",
              ]}
              tech="React, Next.js, TypeScript, Tailwind CSS, Strapi, Node.js, Vercel"
            />

            <ExperienceEntry
              role="Frontend Team Leader"
              company="HermexTravels"
              location="Abuja, Nigeria (Remote)"
              period="Nov 2023 - Dec 2023"
              bullets={[
                "Led frontend delivery for a responsive travel-booking platform with real-time booking updates and interactive data experiences.",
                "Improved page-load performance by 40% through API optimization, code splitting, and lazy loading. Supported a mobile-first redesign associated with a 30% increase in engagement.",
                "Managed the Figma-to-production workflow and mentored developers through reviews, pair programming, and frontend standards.",
              ]}
              tech="React, Next.js, React Native, Tailwind CSS, Figma"
            />

            <ExperienceEntry
              role="AI & LLM Systems Developer"
              company="Sohclick Technology Limited"
              location="Remote"
              period="Jan 2022 - Dec 2023"
              bullets={[
                "Built React and Next.js interfaces for AI and NLP-powered enterprise applications and data-visualization workflows.",
                "Integrated Hugging Face models with data science and backend teams, and improved AI-feature performance by more than 25% through rendering and data-flow optimization.",
              ]}
              tech="React, Next.js, Python, AWS, Hugging Face, D3.js"
            />
          </Section>

          <Section title="Earlier Experience">
            <ExperienceEntry
              role="Software Developer"
              company="Sohclick Technology Limited"
              location="Jos, Plateau State"
              period="Jan 2021 - Dec 2022"
              bullets={["Built responsive applications and interactive dashboards for finance and education clients."]}
              tech="React, Next.js, Angular, Tailwind CSS, D3.js"
            />
            <ExperienceEntry
              role="Software Developer"
              company="HeroyFoods Ltd."
              location="Jos, Nigeria (Remote)"
              period="Jan 2020 - Sep 2020"
              bullets={["Built financial-management interfaces and reusable React components. Improved page-load speed by 25% through lazy loading and bundle optimization."]}
              tech="React, Next.js, Tailwind CSS, JavaScript"
            />
          </Section>

          <footer className="resume-page-footer">Iniubong Uko Udofot | Page 1 of 2</footer>
        </article>

        <article className="resume-sheet">
          <Section title="Selected End-to-End Products">
            <ProjectEntry
              title="Rocks & Gardens Clinics Hospital Management System"
              meta="Full-Stack Engineering | 2026 | Deployed client system"
              link="rocks-n-gardens-clinics-hms.vercel.app"
              linkLabel="Prototype demo"
              bullets={[
                "Designed and deployed a React/TypeScript, Node.js/Fastify, and PostgreSQL hospital platform connecting reception, nursing, consultations, inpatient care, laboratory, pharmacy, inventory, billing, receipts, subscriptions, and reporting.",
                "Delivered role-based access, versioned migrations, auditable clinical and financial workflows, clinic-network deployment, and documented backup and recovery procedures.",
                "Verified the connected-care release with 475 automated test cases across application, database, and browser workflows.",
              ]}
              tech="React, TypeScript, Node.js, Fastify, PostgreSQL, Vitest, Playwright"
            />

            <ProjectEntry
              title="Confluence Ride Mobility Platform"
              meta="Product & Full-Stack Engineer | 2026 | Pre-launch platform"
              link="confluence-rider.vercel.app"
              linkLabel="Project website"
              bullets={[
                "Built a five-application mobility ecosystem covering rider and driver web experiences, React Native mobile, an operations dashboard, a public website, and a TypeScript API server.",
                "Implemented authentication, driver onboarding and KYC, booking and trip operations, mapping and routing, payment and wallet controls, safety flows, and granular administration.",
                "Improved release readiness through database migrations, automated API and browser tests, accessibility checks, and deployment verification.",
              ]}
              tech="React, React Native, TypeScript, Fastify, PostgreSQL, Socket.IO, Playwright"
            />

            <ProjectEntry
              title="Ride with Me Booking & Driver Network"
              meta="Product & Full-Stack Engineer | 2026 | Pilot build"
              bullets={[
                "Built mobile-first guest booking with route and fare estimates, OTP verification, scheduled requests, private rider tracking, and driver counteroffers.",
                "Built tools for partner enrollment, driver availability, and WhatsApp dispatch, with safeguards against double-booking and duplicate settlements.",
              ]}
              tech="React, TypeScript, Node.js, Fastify, PostgreSQL, Vite, Playwright"
            />

            <ProjectEntry
              title="Corpers Connect Community Platform"
              meta="Founder & Product Engineer | 2024 - Present"
              link="corpersconnect.vercel.app"
              linkLabel="Project website"
              bullets={[
                "Conceived and built a full-stack community and social platform for Nigerian corps members, including web, mobile, administration, backend API, and public website experiences.",
                "Built real-time messaging, community posts, and role-based administration for the NYSC community.",
              ]}
              tech="Next.js, TypeScript, Node.js, PostgreSQL, React Native, Tailwind CSS"
            />
          </Section>

          <Section title="Core Technical Skills">
            <SkillRow label="Frontend" value="React, Next.js, TypeScript, JavaScript, Tailwind CSS, Redux, React Native" />
            <SkillRow label="Backend & Data" value="Node.js, Fastify, Express, REST, WebSockets, PostgreSQL, Drizzle, Firebase" />
            <SkillRow label="Cloud & Quality" value="Git, Docker, CI/CD, AWS, Vercel, Railway, Vitest, Playwright, accessibility testing" />
          </Section>

          <Section title="Additional Products & Leadership">
            <p>
              <strong>CPG Network:</strong> Founder and Lead Instructor providing programming education and remote mentorship. {" "}
              <strong>Einstein&apos;s CBT:</strong> Creator and Lead Developer of a multi-application WAEC examination-practice and analytics platform.
            </p>
          </Section>

          <div className="resume-two-column">
            <Section title="Education">
              <p><strong>B.Sc.(Ed), Computer Science</strong></p>
              <p>University of Jos, Nigeria | 2022</p>
            </Section>
            <Section title="Certifications">
              <p>HackerRank Frontend Developer</p>
              <p>HackerRank React Developer</p>
              <p>HNG Internship Completion</p>
            </Section>
          </div>

          <footer className="resume-page-footer">Iniubong Uko Udofot | Page 2 of 2</footer>
        </article>
      </main>

      <style jsx global>{`
        @page { size: A4; margin: 0; }
        * { box-sizing: border-box; }
        .resume-controls { position: sticky; top: 0; z-index: 50; background: rgba(10, 10, 18, 0.92); border-bottom: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(16px); }
        .resume-controls-inner { max-width: 210mm; margin: 0 auto; padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; }
        .resume-control-link, .resume-download-button { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; }
        .resume-control-link { color: rgba(255,255,255,0.7); }
        .resume-download-button { border: 0; border-radius: 999px; padding: 10px 18px; color: white; background: #6d28d9; cursor: pointer; }
        .resume-shell { min-height: 100vh; padding: 32px 0 64px; background: #07070d; }
        .resume-sheet { position: relative; width: 210mm; min-height: 296.8mm; margin: 0 auto 28px; padding: 13mm 15mm 14mm; background: #fff; color: #172033; font-family: Arial, Helvetica, sans-serif; font-size: 10.25pt; line-height: 1.31; box-shadow: 0 24px 80px rgba(0,0,0,0.35); }
        .resume-header { padding-bottom: 4.5mm; border-bottom: 2px solid #1d4ed8; margin-bottom: 4mm; }
        .resume-header h1 { margin: 0; color: #111827; font-size: 21pt; letter-spacing: 0.08em; line-height: 1; }
        .resume-title { margin: 5px 0 3px; color: #1d4ed8; font-size: 9.8pt; font-weight: 700; letter-spacing: 0.04em; }
        .resume-contact { margin: 0; color: #475569; font-size: 8.2pt; }
        .resume-contact a { color: #1d4ed8; text-decoration: none; }
        .resume-section { margin: 0 0 3.6mm; }
        .resume-section h2 { margin: 0 0 1.8mm; padding-bottom: 1mm; border-bottom: 1px solid #cbd5e1; color: #1d4ed8; font-size: 10pt; letter-spacing: 0.1em; text-transform: uppercase; }
        .resume-section p { margin: 0 0 1.2mm; }
        .skill-row { margin: 0; }
        .skill-row strong { color: #111827; }
        .experience-entry, .project-entry { margin-bottom: 2.8mm; }
        .entry-heading { display: flex; justify-content: space-between; gap: 6mm; align-items: baseline; }
        .entry-heading h3 { margin: 0; color: #111827; font-size: 11pt; }
        .entry-heading span { color: #475569; font-size: 9pt; white-space: nowrap; }
        .entry-subheading { margin: 0.3mm 0 0.9mm !important; color: #475569; font-size: 9pt; }
        .resume-list { margin: 0; padding: 0 0 0 4mm; list-style: disc outside; }
        .resume-list li { margin: 0 0 0.55mm; }
        .resume-list li::marker { color: #1d4ed8; }
        .entry-tech { margin-top: 0.7mm !important; color: #475569; font-size: 8.75pt; }
        .project-link { color: #1d4ed8; font-size: 9pt; font-weight: 600; white-space: nowrap; }
        .resume-two-column { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
        .resume-page-footer { position: absolute; left: 15mm; right: 15mm; bottom: 7mm; padding-top: 1.3mm; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 8pt; text-align: right; }
        @media screen and (max-width: 850px) {
          .resume-shell { padding: 0; }
          .resume-sheet { width: 100%; min-height: auto; margin: 0 0 16px; padding: 24px; box-shadow: none; }
          .resume-two-column { grid-template-columns: 1fr; }
          .entry-heading { align-items: flex-start; flex-direction: column; gap: 1px; }
          .resume-page-footer { position: static; margin-top: 24px; }
        }
        @media print {
          html, body { width: 210mm; background: white !important; }
          .resume-controls, .grain-overlay { display: none !important; }
          .resume-shell { padding: 0; background: white !important; }
          .resume-sheet { margin: 0; box-shadow: none; break-after: page; page-break-after: always; }
          .resume-sheet:last-child { break-after: auto; page-break-after: auto; }
        }
      `}</style>
    </>
  );
}

function ResumeHeader() {
  return (
    <header className="resume-header">
      <h1>INIUBONG UKO UDOFOT</h1>
      <p className="resume-title">FULL-STACK SOFTWARE ENGINEER | END-TO-END PRODUCT ENGINEER</p>
      <p className="resume-contact">
        Abuja, Nigeria | +234 802 498 3733 | {" "}
        <a href="mailto:iniubongudofot2000@gmail.com">iniubongudofot2000@gmail.com</a> | {" "}
        <a href={LINKEDIN_URL}>LinkedIn</a> | {" "}
        <a href="https://github.com/gloriousnetworker">GitHub</a> | {" "}
        <a href="https://gloriouslive.vercel.app">Portfolio</a>
      </p>
    </header>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="resume-section"><h2>{title}</h2>{children}</section>;
}

function SkillRow({ label, value }: { label: string; value: string }) {
  return <p className="skill-row"><strong>{label}:</strong> {value}</p>;
}

function ExperienceEntry({ role, company, location, period, bullets, tech }: {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tech: string;
}) {
  return (
    <div className="experience-entry">
      <div className="entry-heading"><h3>{role}</h3><span>{period}</span></div>
      <p className="entry-subheading">{company} | {location}</p>
      <ul className="resume-list">{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
      <p className="entry-tech"><strong>Technologies:</strong> {tech}</p>
    </div>
  );
}

function ProjectEntry({ title, meta, bullets, tech, link, linkLabel }: {
  title: string;
  meta: string;
  bullets: string[];
  tech: string;
  link?: string;
  linkLabel?: string;
}) {
  return (
    <div className="project-entry">
      <div className="entry-heading">
        <h3>{title}</h3>
        {link && <a className="project-link" href={`https://${link}`}>{linkLabel ?? link}</a>}
      </div>
      <p className="entry-subheading">{meta}</p>
      <ul className="resume-list">{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
      <p className="entry-tech"><strong>Technologies:</strong> {tech}</p>
    </div>
  );
}
