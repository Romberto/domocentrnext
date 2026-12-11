import { CONTACTS } from "@/lib/content";
import MessengerLinks from "@/components/MessengerLinks";

export default function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
        <p className="text-base font-bold">
          Домоцентр — дома из СИП-панелей и газобетона
        </p>

        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-white/80">
          <span>{CONTACTS.address}</span>
          <span aria-hidden="true">·</span>
          <a
            href={CONTACTS.phoneHref}
            className="text-white underline-offset-4 hover:underline focus-visible:outline-white"
          >
            {CONTACTS.phone}
          </a>
          <span aria-hidden="true">·</span>
          <span>{CONTACTS.email}</span>
        </p>

        <MessengerLinks size={28} className="gap-3" />
      </div>
    </footer>
  );
}
