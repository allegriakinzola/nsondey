import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, PenLine, GraduationCap, Globe, Lightbulb, Quote, Sparkles, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const domains = [
  {
    icon: Lightbulb,
    title: "Philosophie",
    description: "Réflexions profondes sur la condition humaine, l'éthique et la pensée critique appliquée à nos sociétés africaines.",
    color: "from-violet-500/10 to-indigo-500/10 dark:from-violet-500/20 dark:to-indigo-500/20",
    iconBg: "bg-violet-500/10 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
    number: "01",
  },
  {
    icon: Globe,
    title: "Politique",
    description: "Analyses des dynamiques politiques en RDC et en Afrique centrale pour une gouvernance éclairée et démocratique.",
    color: "from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20",
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    number: "02",
  },
  {
    icon: GraduationCap,
    title: "Entrepreneuriat",
    description: "Vision entrepreneuriale et développement socio-économique pour une Afrique innovante et prospère.",
    color: "from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/20 dark:to-teal-500/20",
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    number: "03",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden -mt-20">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 noise-texture" />
        <div className="absolute top-0 left-0 w-[40rem] h-[40rem] bg-primary/[0.03] rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[35rem] h-[35rem] bg-violet-500/[0.03] rounded-full blur-[100px] translate-x-1/3 translate-y-1/3" />

        <div className="relative container mx-auto px-4 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="order-2 lg:order-1 lg:col-span-7 space-y-8">
              <div className="animate-in">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-sm text-primary shimmer">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="font-medium">Philosophe · Politologue · Entrepreneur</span>
                </div>
              </div>

              <div className="animate-in-delay-1">
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.02] text-shadow-sm">
                  Nsondey
                  <br />
                  <span className="gradient-text">Monsengo</span>
                </h1>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-in-delay-2">
                Assistant scientifique à l&apos;<strong className="text-foreground font-semibold">Université Loyola du Congo</strong>.
                Fondateur de l&apos;institut{" "}
                <strong className="text-foreground font-semibold">Opinion du Peuple</strong>.
              </p>

              <div className="flex items-center gap-3 text-sm text-muted-foreground animate-in-delay-2">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <MapPin className="h-3.5 w-3.5" />
                <span>Kinshasa, République Démocratique du Congo</span>
              </div>

              <div className="flex flex-wrap gap-4 pt-2 animate-in-delay-3">
                <Button size="lg" className="px-7 h-12 shadow-lg shadow-primary/25 text-sm font-semibold" render={<Link href="/books" />}>
                  <BookOpen className="mr-2 h-4 w-4" />
                  Découvrir le livre
                </Button>
                <Button size="lg" variant="outline" className="px-7 h-12 text-sm font-semibold" render={<Link href="/blog" />}>
                  <PenLine className="mr-2 h-4 w-4" />
                  Lire le blog
                </Button>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-6 pt-6 animate-in-delay-4">
                <a href="https://opiniondupeuple.cd" target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors">
                  <Globe className="h-3.5 w-3.5" /> opiniondupeuple.cd <ArrowUpRight className="h-2.5 w-2.5" />
                </a>
                <a href="https://web.facebook.com/LeNsondey" target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  Facebook <ArrowUpRight className="h-2.5 w-2.5" />
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center">
              <div className="relative animate-in">
                {/* Outer decorative circle */}
                <div className="absolute -inset-10 rounded-full border border-dashed border-primary/10" style={{ animation: "spin-slow 40s linear infinite" }} />
                <div className="absolute -inset-6 rounded-full border border-primary/10" style={{ animation: "pulse-ring 3s ease-out infinite" }} />
                <div className="absolute -inset-16 rounded-full border border-primary/5" style={{ animation: "pulse-ring 3s ease-out infinite 1.5s" }} />

                {/* Glow behind photo */}
                <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-primary/30 via-violet-500/15 to-transparent blur-3xl" />

                {/* Photo */}
                <div
                  className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden ring-[3px] ring-background shadow-2xl shadow-primary/15"
                  style={{ animation: "float 6s ease-in-out infinite" }}
                >
                  <Image
                    src="/images/profil.jpg"
                    alt="Nsondey Monsengo"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Floating badges */}
                <div className="absolute -bottom-3 -right-3 bg-card/95 backdrop-blur-sm border shadow-lg rounded-2xl px-4 py-2.5 flex items-center gap-2.5"
                     style={{ animation: "float 5s ease-in-out 1s infinite" }}>
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground">Fondateur</p>
                    <p className="text-xs font-bold">Opinion du Peuple</p>
                  </div>
                </div>

                <div className="absolute -top-2 -left-4 bg-card/95 backdrop-blur-sm border shadow-lg rounded-2xl px-4 py-2.5 flex items-center gap-2.5"
                     style={{ animation: "float 5s ease-in-out 2s infinite" }}>
                  <div className="h-8 w-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                    <GraduationCap className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground">Assistant</p>
                    <p className="text-xs font-bold">ULC</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50">
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Découvrir</span>
          <div className="w-px h-8 bg-gradient-to-b from-muted-foreground/30 to-transparent" />
        </div>
      </section>

      {/* Domains Section */}
      <section className="py-28 md:py-36 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-[30rem] bg-primary/[0.02] rounded-full blur-[100px]" />
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-20 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-xs font-semibold text-primary uppercase tracking-wider mb-6">
              Expertise
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Trois domaines,{" "}
              <span className="gradient-text">une vision</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Des réflexions et contributions interconnectées
              pour façonner la société congolaise et africaine.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {domains.map((domain) => (
              <Card key={domain.title} className="group relative hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 card-shine border-transparent hover:border-primary/15 bg-card/80 backdrop-blur-sm">
                <div className={`absolute inset-0 bg-gradient-to-br ${domain.color} rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <CardContent className="relative p-8 lg:p-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className={`h-14 w-14 rounded-2xl ${domain.iconBg} flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                      <domain.icon className={`h-7 w-7 ${domain.iconColor}`} />
                    </div>
                    <span className="text-4xl font-bold text-muted-foreground/10 font-heading group-hover:text-primary/10 transition-colors">{domain.number}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{domain.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {domain.description}
                  </p>
                  <div className="mt-6 pt-6 border-t border-border/50">
                    <span className="text-xs font-semibold text-primary flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                      En savoir plus <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Book Showcase */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/60 via-muted/30 to-background" />
        <div className="absolute inset-0 noise-texture" />
        <div className="relative container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            {/* Book visual */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-8 bg-gradient-to-tr from-primary/10 via-violet-500/5 to-transparent blur-3xl rounded-3xl" />
                <div className="relative bg-gradient-to-br from-primary/[0.08] via-card to-violet-500/[0.04] rounded-3xl border p-12 md:p-16 shadow-2xl shadow-primary/5">
                  <div className="w-40 h-56 md:w-48 md:h-64 mx-auto bg-card rounded-xl shadow-2xl border-2 border-border/50 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
                    <div className="absolute inset-0 shimmer" />
                    <BookOpen className="h-10 w-10 text-primary/50" />
                    <div className="px-4 text-center">
                      <div className="h-1.5 w-20 bg-primary/20 rounded mb-2 mx-auto" />
                      <div className="h-1 w-14 bg-primary/10 rounded mx-auto" />
                    </div>
                    <span className="text-[9px] font-medium text-muted-foreground/50 uppercase tracking-wider mt-2">Nsondey M.</span>
                  </div>
                  {/* Decorative elements around book */}
                  <div className="absolute top-6 right-6 w-16 h-16 border border-primary/10 rounded-full" />
                  <div className="absolute bottom-6 left-6 w-10 h-10 bg-primary/5 rounded-lg rotate-12" />
                </div>
              </div>
            </div>

            {/* Book text */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-xs font-semibold text-primary uppercase tracking-wider">
                Nouveau livre
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                Le Résistantialisme
                <br />
                <span className="gradient-text-warm">ou la Philosophie de la Résistance</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Un ouvrage fondateur qui explore la philosophie de la résistance
                comme posture intellectuelle et citoyenne. Une réflexion originale
                sur le rôle de la résistance dans la construction d&apos;une société plus juste.
              </p>
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-3xl font-bold gradient-text">2 500 FC</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div>
                  <p className="text-sm text-muted-foreground">280 pages</p>
                  <p className="text-sm text-muted-foreground">Livraison à Kinshasa</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button size="lg" className="h-12 px-8 shadow-lg shadow-primary/20 font-semibold" render={<Link href="/books/le-resistantialisme-philosophie-resistance" />}>
                  Commander le livre
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                {/* <Button size="lg" variant="outline" className="h-12 px-6 bg-[#25D366]/10 border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 hover:text-[#1da851]"
                  render={<a href="https://wa.me/243819689597?text=Bonjour%2C%20je%20souhaite%20commander%20le%20livre%20Le%20R%C3%A9sistantialisme." target="_blank" rel="noopener noreferrer" />}>
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-card/80 backdrop-blur-sm rounded-[2rem] border p-12 md:p-20 shadow-xl shimmer">
              <Quote className="absolute top-8 left-10 h-16 w-16 text-primary/[0.07]" />
              <Quote className="absolute bottom-8 right-10 h-16 w-16 text-primary/[0.07] rotate-180" />
              <div className="text-center space-y-8 relative">
                <p className="text-2xl md:text-3xl lg:text-4xl font-heading font-medium leading-snug text-foreground/90">
                  &laquo; Chaque opinion compte dans la construction d&apos;une
                  démocratie solide. La philosophie nous donne les outils pour
                  penser avec rigueur et agir avec <span className="gradient-text">conscience</span>. &raquo;
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden ring-2 ring-primary/20">
                    <Image src="/images/profil.jpg" alt="Nsondey" width={48} height={48} className="object-cover w-full h-full" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold">Nsondey Monsengo</p>
                    <p className="text-xs text-muted-foreground">Fondateur · Opinion du Peuple</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 md:py-36 relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-xs font-semibold text-primary uppercase tracking-wider mb-6">
              Explorer
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Contenus &amp; <span className="gradient-text">Publications</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link href="/blog" className="group block">
              <Card className="relative h-full hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 overflow-hidden border-transparent hover:border-primary/15">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="relative p-10 lg:p-12">
                  <div className="flex items-start justify-between mb-8">
                    <div className="h-14 w-14 rounded-2xl bg-violet-500/10 dark:bg-violet-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <PenLine className="h-7 w-7 text-violet-600 dark:text-violet-400" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground/30 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">Blog</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Articles et analyses sur la philosophie, la politique et l&apos;entrepreneuriat en Afrique.
                  </p>
                  <div className="mt-8 pt-6 border-t border-border/50">
                    <span className="text-sm font-semibold text-primary flex items-center gap-2">
                      Explorer les articles <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/about" className="group block">
              <Card className="relative h-full hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 overflow-hidden border-transparent hover:border-primary/15">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="relative p-10 lg:p-12">
                  <div className="flex items-start justify-between mb-8">
                    <div className="h-14 w-14 rounded-2xl bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Sparkles className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground/30 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">À propos</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Parcours, mission et valeurs d&apos;un intellectuel engagé pour la transformation de la société.
                  </p>
                  <div className="mt-8 pt-6 border-t border-border/50">
                    <span className="text-sm font-semibold text-primary flex items-center gap-2">
                      Découvrir le parcours <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
