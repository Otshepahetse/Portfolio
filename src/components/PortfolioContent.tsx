import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

type SkillCategory = 'all' | 'languages' | 'frameworks' | 'databases';

const skillGroups = [
  {
    title: 'Programming Languages',
    category: 'languages',
    skills: ['C#', 'Java', 'TypeScript', 'JavaScript', 'Python', 'SQL'],
  },
  {
    title: 'Frameworks & Libraries',
    category: 'frameworks',
    skills: [
      '.NET',
      'Spring Boot',
      'Angular',
      'React',
      'Node.js / Express',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Databases',
    category: 'databases',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Tools & Practices',
    category: 'databases',
    skills: ['Git & GitHub', 'Postman', 'AWS Glue', 'RESTful APIs'],
  },
];

const filters: { label: string; value: SkillCategory }[] = [
  { label: 'All', value: 'all' },
  { label: 'Languages', value: 'languages' },
  { label: 'Frameworks', value: 'frameworks' },
  { label: 'Databases & Tools', value: 'databases' },
];

function SectionHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-label text-[11px] font-bold uppercase tracking-wider text-[#013626]">
        {label}
      </span>

      <h2 className="font-headline text-2xl leading-8 font-medium text-[#181D19]">
        {title}
      </h2>
    </div>
  );
}

function SkillTag({ children }: { children: string }) {
  return (
    <span className="rounded-sm border border-[#C0C9C2] bg-white px-2 py-1 font-mono text-[11px] text-[#414944]">
      {children}
    </span>
  );
}

function PortfolioContent() {
  const [activeFilter, setActiveFilter] =
    useState<SkillCategory>('all');

  const visibleGroups = skillGroups.filter(
    (group) =>
      activeFilter === 'all' || group.category === activeFilter
  );

  return (
    <main className="flex min-w-0 flex-col gap-12">

    {/* Desktop Overview */}
    <section
    id="about"
    className="hidden flex-col gap-4 border-b border-[#C0C9C2] pb-8 lg:flex"
    >
    <SectionHeading
        label="Overview"
        title="Dependable backend engineering, grounded in production delivery."
    />

    <p className="max-w-prose font-body text-[15px] leading-7 text-[#414944]">
        I focus on backend systems and full-stack web applications
        using C#, .NET, Java, Spring Boot, PostgreSQL, and Angular.
        Across internships in financial services and digital product
        teams, I have designed relational schemas, automated
        scheduled workflows, and maintained live production
        features in Agile sprints.
    </p>
    </section>

      {/* Experience */}
      <section
        id="experience"
        className="flex flex-col gap-5 border-b border-[#C0C9C2] pb-8"
      >
        <SectionHeading
          label="Experience"
          title="Engineering Roles"
        />

        <div className="flex flex-col gap-4">

          {/* Absa */}
          <article className="flex flex-col gap-4 rounded-md border border-[#C0C9C2] bg-white p-5">
            <header className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-lg font-bold text-[#181D19]">
                  Absa Group Limited
                </h3>

                <p className="font-body text-sm text-[#013626]">
                  Full Stack Software Development Intern
                </p>
              </div>

              <span className="font-mono text-[11px] text-[#414944]">
                Nov 2025 – May 2026
              </span>
            </header>

            <ul className="list-disc space-y-2 pl-4 font-body text-sm leading-6 text-[#414944]">
              <li>
                Delivered an automated email notification service in
                C# and .NET tracking lifecycle phase changes via AWS
                Glue, removing daily manual reporting for stakeholders.
              </li>
              <li>
                Co-developed feature usage analytics with a C#/.NET
                backend and Angular dashboard, giving product teams
                clear retention metrics.
              </li>
              <li>
                Designed PostgreSQL schemas for lifecycle tracking
                and built an in-app Angular document previewer for
                DOCX, PDF, Excel, CSV, and image files.
              </li>
            </ul>

            <div className="flex flex-wrap gap-2">
              {['C# / .NET', 'Angular', 'PostgreSQL', 'AWS Glue'].map(
                (skill) => (
                  <SkillTag key={skill}>{skill}</SkillTag>
                )
              )}
            </div>
          </article>

          {/* Shaper */}
          <article className="flex flex-col gap-4 rounded-md border border-[#C0C9C2] bg-white p-5">
            <header className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-lg font-bold text-[#181D19]">
                  Shaper — Digital Academy
                </h3>

                <p className="font-body text-sm text-[#013626]">
                  Software Development Intern
                </p>
              </div>

              <span className="font-mono text-[11px] text-[#414944]">
                Apr 2025 – Oct 2025
              </span>
            </header>

            <ul className="list-disc space-y-2 pl-4 font-body text-sm leading-6 text-[#414944]">
              <li>
                Built full-stack web applications within Agile
                cross-functional teams, shipping features in
                bi-weekly sprint cycles.
              </li>
              <li>
                Strengthened debugging, API integration, and
                collaborative code review practices across frontend
                and backend layers.
              </li>
            </ul>
          </article>

        </div>
      </section>

      {/* Featured Project */}
      <section
        id="projects"
        className="flex flex-col gap-5 border-b border-[#C0C9C2] pb-8"
      >
        <SectionHeading
          label="Featured Project"
          title="Selected Build"
        />

        <article className="flex flex-col gap-5 rounded-md border border-[#C0C9C2] bg-white p-5">
          <header className="flex flex-col gap-2">
            <h3 className="font-headline text-xl font-medium leading-7 text-[#181D19]">
              SubjeX — Academic & Career Recommendation System
            </h3>

            <p className="font-mono text-[11px] leading-5 text-[#944A19]">
              Angular · Spring Boot · PostgreSQL · Tesseract.js · Gemini AI
            </p>
          </header>

          <div className="flex flex-col gap-3">
            <p className="font-body text-sm leading-6 text-[#414944]">
              A recommendation platform helping Grade 9 learners
              choose high school subjects aligned with career paths,
              and Grade 12 learners identify eligible university
              courses from their matric results.
            </p>

            <ul className="list-disc space-y-2 pl-4 font-body text-sm leading-6 text-[#414944]">
              <li>
                Implemented client-side OCR with Tesseract.js to
                extract subjects and grades directly from uploaded
                result documents.
              </li>
              <li>
                Built Spring Boot scoring logic to compute APS
                totals and match students against university
                admission requirements.
              </li>
              <li>
                Integrated Gemini AI to generate tailored subject,
                career, and institution recommendations.
              </li>
            </ul>
          </div>

        {/*   <footer className="border-t border-[#C0C9C2] pt-4">
             <a
              href="https://github.com/Otshepahetse"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label text-sm font-bold text-[#013626] transition-colors hover:text-[#944A19]"
            >
              Explore repositories on GitHub
              <ArrowUpRight size={16} />
            </a>
          </footer>*/} 
        </article>
      </section>

      {/* Technical Stack */}
      <section
        id="stack"
        className="flex flex-col gap-5 border-b border-[#C0C9C2] pb-8"
      >
        <SectionHeading
          label="Technical Stack"
          title="Languages, Frameworks & Tools"
        />

        {/* Filters */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technical skills">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-sm px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  isActive
                    ? 'bg-[#013626] text-white'
                    : 'border border-[#C0C9C2] bg-[#F1F5EE] text-[#414944] hover:border-[#013626]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Skill Groups */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {visibleGroups.map((group) => (
            <div
              key={group.title}
              className="flex flex-col gap-3 rounded-md border border-[#C0C9C2] bg-[#F1F5EE] p-4"
            >
              <h3 className="font-title text-sm font-bold text-[#181D19]">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <SkillTag key={skill}>{skill}</SkillTag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        className="flex flex-col gap-5 border-b border-[#C0C9C2] pb-8"
      >
        <SectionHeading
          label="Education"
          title="Academic Foundation"
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <article className="flex flex-col gap-2 rounded-md border border-[#C0C9C2] bg-white p-4">
            <span className="font-mono text-[11px] text-[#414944]">
              Feb 2022 – Dec 2024
            </span>

            <h3 className="font-title text-sm font-bold text-[#181D19]">
              Diploma in Information Technology
            </h3>

            <p className="font-body text-xs text-[#414944]">
              Vaal University of Technology
            </p>
          </article>

          <article className="flex flex-col gap-2 rounded-md border border-[#C0C9C2] bg-white p-4">
            <span className="font-mono text-[11px] text-[#414944]">
              Apr 2025 – Oct 2025
            </span>

            <h3 className="font-title text-sm font-bold text-[#181D19]">
              IT: System Support (Level 5)
            </h3>

            <p className="font-body text-xs text-[#414944]">
              SpecCon eLearning LMS
            </p>
          </article>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="flex flex-col gap-5">
        <SectionHeading
          label="Contact"
          title="Get in Touch"
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">

          <a
            href="mailto:tintelehlohonolo359@gmail.com"
            className="group flex flex-col gap-2 rounded-md border border-[#C0C9C2] bg-[#F1F5EE] p-4 transition-colors hover:border-[#013626] hover:bg-white"
          >
            <header className="flex items-center justify-between">
              <h3 className="font-title text-sm font-bold text-[#181D19]">
                Email
              </h3>
              <ArrowUpRight size={16} className="text-[#414944]" />
            </header>

            <p className="break-all font-body text-xs text-[#414944]">
              tintelehlohonolo359@gmail.com
            </p>
          </a>

          <a
            href="https://github.com/Otshepahetse"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-2 rounded-md border border-[#C0C9C2] bg-[#F1F5EE] p-4 transition-colors hover:border-[#013626] hover:bg-white"
          >
            <header className="flex items-center justify-between">
              <h3 className="font-title text-sm font-bold text-[#181D19]">
                GitHub
              </h3>
              <ArrowUpRight size={16} className="text-[#414944]" />
            </header>

            <p className="font-mono text-[11px] text-[#414944]">
              github.com/Otshepahetse
            </p>
          </a>

          <a
            href="https://www.linkedin.com/in/lehlohonolotinte-1a12b72a0"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-2 rounded-md border border-[#C0C9C2] bg-[#F1F5EE] p-4 transition-colors hover:border-[#013626] hover:bg-white"
          >
            <header className="flex items-center justify-between">
              <h3 className="font-title text-sm font-bold text-[#181D19]">
                LinkedIn
              </h3>
              <ArrowUpRight size={16} className="text-[#414944]" />
            </header>

            <p className="font-mono text-[11px] text-[#414944]">
              lehlohonolotinte
            </p>
          </a>

        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C0C9C2] pt-4">
          <p className="font-body text-xs text-[#414944]">
            Tinte Lehlohonolo · Randburg, Gauteng
          </p>

          <p className="font-mono text-[11px] text-[#414944]">
            +27 72 686 6398
          </p>
        </footer>
      </section>

    </main>
  );
}

export default PortfolioContent;
