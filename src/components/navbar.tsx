"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/blog", label: "Blog" },
  { href: "/books", label: "Livres" },
  { href: "/about", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "py-2"
          : "py-3"
      )}
    >
      <div className={cn(
        "container mx-auto px-4 transition-all duration-500",
        scrolled ? "max-w-full" : ""
      )}>
        <div className={cn(
          "flex h-14 items-center justify-between px-5 transition-all duration-500 rounded-2xl",
          scrolled
            ? "glass border shadow-lg shadow-black/[0.03] dark:shadow-black/[0.1]"
            : "bg-transparent"
        )}>
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center group-hover:scale-105 group-hover:shadow-md group-hover:shadow-primary/25 transition-all duration-300">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight font-heading">
              Le <span className="gradient-text">Nsondey</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center">
            <div className={cn(
              "flex items-center gap-0.5 rounded-xl px-1.5 py-1 transition-colors",
              scrolled ? "" : "bg-muted/50 backdrop-blur-sm"
            )}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-all duration-200",
                    pathname === link.href
                      ? "bg-background shadow-sm text-foreground dark:bg-card"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="ml-4 pl-4 border-l border-border/50">
              <ThemeToggle />
            </div>
          </nav>

          <div className="flex md:hidden items-center gap-1.5">
            <ThemeToggle />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl">
                    <Menu className="h-5 w-5" />
                  </Button>
                }
              />
              <SheetContent side="right" className="w-80 p-0">
                <div className="p-6 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center">
                        <Sparkles className="h-3.5 w-3.5 text-white" />
                      </div>
                      <span className="text-base font-bold font-heading">Le Nsondey</span>
                    </div>
                  </div>
                </div>
                <nav className="flex flex-col gap-1 p-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "px-4 py-3 text-sm font-medium rounded-xl transition-all",
                        pathname === link.href
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
