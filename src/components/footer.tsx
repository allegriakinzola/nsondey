import Link from "next/link";
import { Globe, Mail, ArrowUpRight, Sparkles, MessageCircle } from "lucide-react";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/blog", label: "Blog" },
  { href: "/books", label: "Livres" },
  { href: "/about", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  {
    href: "https://web.facebook.com/LeNsondey",
    label: "Facebook",
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
    ),
  },
  {
    href: "https://wa.me/243819689597",
    label: "WhatsApp",
    icon: <MessageCircle className="h-4 w-4" />,
  },
  {
    href: "https://opiniondupeuple.cd",
    label: "Web",
    icon: <Globe className="h-4 w-4" />,
  },
  {
    href: "mailto:contact@nsondey.com",
    label: "Email",
    icon: <Mail className="h-4 w-4" />,
  },
];

export function Footer() {
  return (
    <footer className="relative border-t noise-texture">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/20 to-muted/50" />
      <div className="relative container mx-auto px-4">
        {/* Top section */}
        <div className="py-10 sm:py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-5">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center">
                  <Sparkles className="h-3.5 w-3.5 text-white" />
                </div>
                <span className="text-base font-bold font-heading">
                  Le <span className="gradient-text">Nsondey</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mb-8">
                Philosophie · Politique · Entrepreneuriat.
                <br />
                Assistant scientifique à l&apos;Université Loyola du Congo.
                Fondateur de l&apos;institut Opinion du Peuple.
              </p>
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 w-10 rounded-xl bg-muted/80 hover:bg-primary/10 hover:text-primary flex items-center justify-center transition-all duration-200 hover:scale-105"
                    aria-label={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="sm:col-span-1 lg:col-span-3">
              <h4 className="text-xs font-semibold mb-5 uppercase tracking-[0.15em] text-foreground/60">Navigation</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* External links */}
            <div className="sm:col-span-1 lg:col-span-4">
              <h4 className="text-xs font-semibold mb-5 uppercase tracking-[0.15em] text-foreground/60">Liens externes</h4>
              <ul className="space-y-3">
                <li>
                  <a href="https://opiniondupeuple.cd" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5">
                    Opinion du Peuple <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </a>
                </li>
                <li>
                  <a href="https://web.facebook.com/LeNsondey" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5">
                    Facebook <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/243819689597" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5">
                    WhatsApp <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} Nsondey Monsengo · Tous droits réservés
          </p>
          <p className="text-xs text-muted-foreground/60">
            Kinshasa, République Démocratique du Congo
          </p>
        </div>
      </div>
    </footer>
  );
}
