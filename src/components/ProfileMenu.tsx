import { MapPin, Mail} from 'lucide-react';
type ProfileMenuProps = {
  onSendEmail: () => void;
};
function ProfileMenu({ onSendEmail }: ProfileMenuProps) {



  return (
    <aside className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">

      <header className="flex flex-col gap-2">
        <div className="flex flex-col gap-0.5">
          <h1 className="font-display text-2xl leading-7 font-medium text-[#181D19]">
            Tinte Lehlohonolo
          </h1>

          <p className="font-title text-sm font-bold text-[#013626]">
            Software Developer
          </p>
        </div>

        <p className="font-body text-xs leading-[18px] text-[#414944]">
            Backend-focused engineer building reliable APIs, data schemas, and full-stack internal tools.
        </p>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-[#C0C9C2] bg-white px-2 py-1 text-[#414944]">
        <MapPin
            size={13}
            strokeWidth={1.8}
            className="text-[#013626]"
        />

        <span className="font-mono text-[11px]">
            Randburg, Gauteng, South Africa
        </span>
        </span>

      </header>

      <nav className="flex flex-col gap-1 border-t border-[#C0C9C2] pt-3">
        {[
          ["Overview", "#about"],
          ["Experience", "#experience"],
          ["Featured Project", "#projects"],
          ["Technical Stack", "#stack"],
          ["Education", "#education"],
          ["Contact", "#contact"],
        ].map(([label, href], index) => (
          <a
            key={href}
            href={href}
            className={`py-0.5 font-label text-xs font-bold transition-colors ${
              index === 0
                ? "text-[#181D19]"
                : "text-[#414944] hover:text-[#013626]"
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-1.5">
        <button
          type="button"
          onClick={onSendEmail}
          className="inline-flex items-center justify-center gap-2 rounded bg-[#013626] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1E4D3B]"
        >
          <Mail size={14} strokeWidth={1.8} />
          Send email
        </button>

        <a
          href="https://github.com/Otshepahetse"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded border border-[#C0C9C2] bg-white px-3 py-1.5 text-xs font-bold text-[#181D19] hover:bg-[#F1F5EE]"
        >
          View GitHub
        </a>
      </div>

    </aside>
  );
}

export default ProfileMenu;
