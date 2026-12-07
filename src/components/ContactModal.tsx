import { useEffect } from "react";
import { X } from "lucide-react";

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

function ContactModal({ isOpen, onClose }: ContactModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    // Prevent background scrolling while the modal is open.
    document.body.style.overflow = "hidden";

    // Allow closing with the Escape key.
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-xl border border-[#C0C9C2] bg-[#F6FBF4] shadow-xl sm:max-w-lg sm:rounded-lg"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal header */}
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[#C0C9C2] p-5 sm:p-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] font-bold uppercase tracking-wider text-[#013626]">
              Contact
            </span>

            <h2
              id="contact-title"
              className="font-headline text-xl font-medium text-[#181D19] sm:text-2xl"
            >
              Let's start a conversation.
            </h2>

            <p className="font-body text-sm leading-5 text-[#414944]">
              Have a question or an opportunity? Send me a message.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact form"
            className="shrink-0 rounded p-2 text-[#414944] transition-colors hover:bg-[#F1F5EE] hover:text-[#013626]"
          >
            <X size={20} />
          </button>
        </header>

        {/* Scrollable form area */}
        <div className="overflow-y-auto overscroll-contain p-5 sm:p-6">
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => event.preventDefault()}
          >
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="font-label text-xs font-bold text-[#181D19]"
              >
                Your name
              </label>

              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                required
                className="w-full rounded border border-[#C0C9C2] bg-white px-3 py-3 font-body text-base text-[#181D19] outline-none transition-colors focus:border-[#013626]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="font-label text-xs font-bold text-[#181D19]"
              >
                Email address
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                className="w-full rounded border border-[#C0C9C2] bg-white px-3 py-3 font-body text-base text-[#181D19] outline-none transition-colors focus:border-[#013626]"
              />
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-subject"
                className="font-label text-xs font-bold text-[#181D19]"
              >
                Subject
              </label>

              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What would you like to discuss?"
                required
                className="w-full rounded border border-[#C0C9C2] bg-white px-3 py-3 font-body text-base text-[#181D19] outline-none transition-colors focus:border-[#013626]"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="font-label text-xs font-bold text-[#181D19]"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                required
                className="w-full resize-y rounded border border-[#C0C9C2] bg-white px-3 py-3 font-body text-base text-[#181D19] outline-none transition-colors focus:border-[#013626]"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded bg-[#013626] px-4 py-3 font-label text-sm font-bold text-white transition-colors hover:bg-[#1E4D3B]"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactModal;
