"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CONTACTS, ICONS_DIR, MESSENGER_LINKS, NAV } from "@/lib/content";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Открыть меню"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex h-11 w-11 items-center justify-center rounded-[8px] text-ink transition-colors hover:bg-ink/10"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>

      <div
        className={`fixed inset-0 z-[60] bg-ink/50 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={close}
        aria-hidden="true"
      />

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Меню"
        className={`fixed inset-y-0 right-0 z-[70] flex w-[300px] max-w-[85vw] flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
          <span className="text-base font-extrabold text-ink">Меню</span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Закрыть меню"
            className="flex h-11 w-11 items-center justify-center rounded-[8px] text-ink transition-colors hover:bg-ink/10"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 px-6 py-6" aria-label="Мобильная навигация">
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="block rounded-[10px] px-3 py-3 text-lg font-bold text-ink transition-colors hover:bg-cream"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-muted">
            Связаться с нами
          </p>
          <ul className="mt-3 space-y-1">
            {MESSENGER_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-cream"
                >
                  <Image
                    src={`${ICONS_DIR}/${link.icon}`}
                    alt=""
                    width={24}
                    height={24}
                    unoptimized
                  />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-ink/10 px-6 py-5">
          <a
            href={CONTACTS.phoneHref}
            className="block text-lg font-extrabold text-ink transition-colors hover:text-wood"
          >
            {CONTACTS.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
