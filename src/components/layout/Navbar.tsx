import { profile } from "@/data/profile";
import { buttonClasses } from "@/lib/buttonStyles";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/** Sticky header: name, section links (from the small breakpoint up), CV button. No JavaScript. */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 px-5 py-3 sm:px-8">
        <a href="#home" className="text-[15px] font-medium text-ink transition-colors hover:text-accent">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-muted transition-colors hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={profile.cvPath} download className={buttonClasses("secondary", "min-h-10 px-4 py-2")}>
          CV
        </a>
      </nav>
    </header>
  );
}
