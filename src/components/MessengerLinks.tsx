import Image from "next/image";
import { ICONS_DIR, MESSENGER_LINKS } from "@/lib/content";

type MessengerLinksProps = {
  size?: number;
  className?: string;
};

export default function MessengerLinks({
  size = 24,
  className = "",
}: MessengerLinksProps) {
  const wrapperClass = ["flex items-center", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={wrapperClass}>
      {MESSENGER_LINKS.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.ariaLabel}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] transition-opacity hover:opacity-70"
        >
          <Image
            src={`${ICONS_DIR}/${link.icon}`}
            alt=""
            width={size}
            height={size}
            unoptimized
          />
          <span className="sr-only">{link.label}</span>
        </a>
      ))}
    </div>
  );
}
