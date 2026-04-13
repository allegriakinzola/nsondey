import Link from "next/link";
import { BookOpen, ArrowRight, MessageCircle, Feather, Sparkles, BookMarked } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function formatPrice(cents: number) {
  return new Intl.NumberFormat("fr-FR").format(cents) + " FC";
}

const highlights = [
  { icon: Feather, label: "Philosophie africaine", desc: "Enracinée dans les traditions de pensée du continent" },
  { icon: Sparkles, label: "Résistance créatrice", desc: "La résistance comme affirmation de conscience" },
  { icon: BookMarked, label: "280 pages", desc: "Une analyse rigoureuse et des perspectives novatrices" },
];

export default function BooksPage() {
  return (
    <>
      {/* Hero section for the single book */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 noise-texture" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-violet-500/[0.03] rounded-full blur-[100px]" />
        <div className="absolute top-0 right-0 w-[25rem] h-[25rem] bg-primary/[0.04] rounded-full blur-[80px]" />

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center max-w-6xl mx-auto">
            {/* Book visual */}
            <div className="flex justify-center order-1">
              <div className="relative group">
                {/* Glow */}
                <div className="absolute -inset-12 bg-gradient-to-tr from-primary/15 via-violet-500/10 to-transparent blur-3xl rounded-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />

                {/* 3D book effect */}
                <div className="relative" style={{ perspective: "1000px" }}>
                  <div className="relative transition-transform duration-700 group-hover:[transform:rotateY(-5deg)]" style={{ transformStyle: "preserve-3d" }}>
                    {/* Book cover */}
                    <div className="w-56 h-80 md:w-64 md:h-[22rem] bg-gradient-to-br from-primary via-violet-600 to-indigo-700 rounded-r-xl rounded-l-sm shadow-2xl shadow-primary/20 flex flex-col items-center justify-center p-8 relative overflow-hidden">
                      {/* Texture overlay */}
                      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

                      <div className="relative text-center text-white space-y-4">
                        <div className="h-px w-12 bg-white/30 mx-auto" />
                        <BookOpen className="h-10 w-10 mx-auto opacity-60" />
                        <div className="space-y-1">
                          <p className="text-[10px] uppercase tracking-[0.25em] opacity-60">Nsondey Monsengo</p>
                          <h3 className="text-base font-bold leading-tight">Le Résistantialisme</h3>
                          <p className="text-xs opacity-70">ou la Philosophie de la Résistance</p>
                        </div>
                        <div className="h-px w-12 bg-white/30 mx-auto" />
                      </div>

                      {/* Spine highlight */}
                      <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/20 to-transparent" />
                    </div>

                    {/* Book spine shadow */}
                    <div className="absolute -left-1 top-2 bottom-2 w-2 bg-gradient-to-r from-primary/60 to-primary/30 rounded-l-sm" style={{ transform: "translateZ(-2px)" }} />
                  </div>
                </div>

                {/* Floating decorative elements */}
                <div className="absolute -top-6 -right-6 w-20 h-20 border border-primary/10 rounded-full" style={{ animation: "float 5s ease-in-out infinite" }} />
                <div className="absolute -bottom-4 -left-8 w-14 h-14 bg-primary/5 rounded-xl rotate-12" style={{ animation: "float 6s ease-in-out 1s infinite" }} />
              </div>
            </div>

            {/* Book text */}
            <div className="space-y-8 order-2">
              <div className="animate-in">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-xs font-semibold text-primary uppercase tracking-wider">
                  <BookOpen className="h-3 w-3" /> Publication
                </div>
              </div>

              <div className="animate-in-delay-1">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05]">
                  Le Résistantialisme
                  <br />
                  <span className="gradient-text-warm text-3xl md:text-4xl lg:text-5xl">ou la Philosophie de la Résistance</span>
                </h1>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg animate-in-delay-2">
                Un ouvrage fondateur qui explore la philosophie de la résistance
                comme posture intellectuelle et citoyenne, en s&apos;appuyant sur les
                traditions philosophiques africaines et universelles.
              </p>

              <div className="flex items-center gap-8 animate-in-delay-2">
                <div>
                  <p className="text-4xl font-bold gradient-text">{formatPrice(2500)}</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">Par Nsondey Monsengo</p>
                  <p className="text-xs text-muted-foreground">280 pages · Livraison à Kinshasa</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2 animate-in-delay-3">
                <Button size="lg" className="h-13 px-8 shadow-lg shadow-primary/20 font-semibold text-sm" render={<Link href="/books/le-resistantialisme-philosophie-resistance" />}>
                  Commander maintenant
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="h-13 px-6 bg-[#25D366]/10 border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 hover:text-[#1da851] font-semibold text-sm"
                  render={<a href="https://wa.me/243819689597?text=Bonjour%2C%20je%20souhaite%20commander%20le%20livre%20Le%20R%C3%A9sistantialisme." target="_blank" rel="noopener noreferrer" />}>
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Commander via WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-t border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            {highlights.map((h) => (
              <div key={h.label} className="py-10 md:px-10 flex gap-5 items-start">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <h.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">{h.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About the book */}
      <section className="py-24 md:py-32 relative">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4 text-xs tracking-wider uppercase px-3 py-1">À propos du livre</Badge>
              <h2 className="text-3xl md:text-4xl font-bold">
                Pourquoi lire <span className="gradient-text">ce livre</span> ?
              </h2>
            </div>

            <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Le Résistantialisme</strong> est bien plus qu&apos;un ouvrage académique.
                C&apos;est un manifeste intellectuel qui redéfinit la résistance non pas comme une simple opposition,
                mais comme <strong className="text-foreground">l&apos;affirmation d&apos;une conscience libre et engagée</strong>.
              </p>
              <p>
                Nsondey Monsengo y développe une réflexion originale sur le rôle de la résistance dans
                la construction d&apos;une société plus juste. En s&apos;appuyant sur les traditions philosophiques
                africaines et universelles, il propose un cadre de pensée novateur pour comprendre les
                dynamiques sociales et politiques du continent.
              </p>
              <p>
                Ce livre s&apos;adresse à tous ceux qui croient en la force de la <strong className="text-foreground">pensée critique
                comme moteur de transformation sociale</strong> — étudiants, chercheurs, citoyens engagés
                et décideurs politiques.
              </p>
            </div>

            <div className="mt-12 text-center">
              <Button size="lg" className="px-8 shadow-lg shadow-primary/20 font-semibold" render={<Link href="/books/le-resistantialisme-philosophie-resistance" />}>
                <BookOpen className="mr-2 h-4 w-4" />
                Voir les détails et commander
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
