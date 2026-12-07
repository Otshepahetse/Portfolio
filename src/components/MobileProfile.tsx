import { ArrowUpRight, MapPin } from "lucide-react";

type MobileProfileProps = {
  onSendEmail: () => void;
};

function MobileProfile({ onSendEmail }: MobileProfileProps) {
  const sections = [
    ["Overview", "#about"],
    ["Experience", "#experience"],
    ["SubjeX", "#projects"],
    ["Stack", "#stack"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="flex flex-col">
      <div className="-mx-4">
        {/* Compact top bar */}
        <header className="flex items-center justify-between gap-2 border-b border-[#C0C9C2] bg-[#F6FBF4] px-6 py-4">
          <span className="font-title text-base font-bold text-[#181D19]">
            Tinte Lehlohonolo
          </span>

          <button
            type="button"
            onClick={onSendEmail}
            className="inline-flex items-center gap-1 font-label text-xs font-bold text-[#013626]"
          >
            Email
            <ArrowUpRight size={14} />
          </button>
        </header>

        {/* Horizontal navigation */}
        <nav
          aria-label="Portfolio sections"
          className="flex items-center gap-4 overflow-x-auto border-b border-[#C0C9C2] bg-[#F1F5EE] px-6 py-3"
        >
          {sections.map(([label, href], index) => (
            <a
              key={href}
              href={href}
              className={`shrink-0 whitespace-nowrap font-label text-xs font-bold ${
                index === 0 ? "text-[#013626]" : "text-[#414944]"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* Mobile profile introduction */}
      <section
        id="about"
        className="flex flex-col gap-4 border-b border-[#C0C9C2] py-8"
      >
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[32px] leading-[38px] font-medium text-[#181D19]">
            Software Developer
          </h1>

          <span className="inline-flex w-fit items-center gap-1 rounded-sm border border-[#C0C9C2] bg-white px-2 py-1 text-[#414944]">
            <MapPin size={14} className="text-[#013626]" />
            <span className="font-mono text-xs">Randburg, Gauteng, South Africa</span>
          </span>
        </div>

        <h2 className="font-headline text-[26px] leading-8 font-medium text-[#181D19]">
          Dependable backend engineering, grounded in production delivery.
        </h2>

        <p className="font-body text-[15px] leading-[23px] text-[#414944]">
          Backend-focused developer working with C#, .NET, Java, Spring Boot,
          PostgreSQL, and Angular to build reliable APIs, relational schemas,
          and full-stack internal tools.
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onSendEmail}
            className="inline-flex items-center justify-center gap-1 rounded bg-[#013626] px-3 py-2.5 font-label text-sm font-bold text-white transition-colors hover:bg-[#1E4D3B]"
          >
            Send email
          </button>

          <a
            href="https://github.com/Otshepahetse"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded border border-[#C0C9C2] bg-white px-3 py-2.5 font-label text-sm font-bold text-[#181D19] transition-colors hover:bg-[#F1F5EE]"
          >
            View GitHub
          </a>
        </div>
      </section>
    </div>
  );
}

export default MobileProfile;
