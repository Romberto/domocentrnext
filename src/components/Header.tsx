import Image from "next/image";
import Link from "next/link";
import { CONTACTS, NAV } from "@/lib/content";
import MessengerLinks from "@/components/MessengerLinks";
import MobileMenu from "@/components/MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white">
      <div className="mx-auto grid h-[76px] w-full max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="#"
          className="justify-self-start"
          aria-label="Домоцентр — наверх страницы"
        >
          <picture>
            <source media="(min-width: 980px)" srcSet="/images/logo2.jpg" />
            <Image
              src="/images/logo3.jpg"
              alt="Логотип Домоцентр"
              width={200}
              height={80}
              priority
              className="h-[52px] w-auto"
            />
          </picture>
        </Link>

        <nav className="hidden md:block" aria-label="Основная навигация">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-medium text-ink transition-colors hover:text-wood"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 sm:gap-3 md:flex">
            <a
              href={CONTACTS.phoneHref}
              className="whitespace-nowrap text-base font-bold text-ink transition-colors hover:text-wood"
            >
              {CONTACTS.phone}
            </a>
            <MessengerLinks size={22} className="gap-1" />
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
