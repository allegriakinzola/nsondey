import Link from "next/link";
import Image from "next/image";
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
      {/* Hero — cinematic image background */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] flex items-center overflow-hidden -mt-20">
        <Image
          src="/images/book.jpg"
          alt=""
          fill
          className="object-cover blur-[3px] scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        <div className="absolute bottom-0 right-0 w-[25rem] h-[25rem] bg-primary/15 rounded-full blur-[120px]" />

        <div className="relative container mx-auto px-4 pt-28 pb-16 sm:pt-32 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-20 items-center max-w-6xl mx-auto">
            {/* Book cover */}
            <div className="flex justify-center order-2 lg:order-1">
              <div className="relative group" style={{ perspective: "1000px" }}>
                <div className="absolute -inset-12 bg-gradient-to-tr from-primary/20 via-violet-500/10 to-transparent blur-3xl rounded-3xl opacity-60" />
                <div className="transition-transform duration-700 group-hover:[transform:rotateY(-5deg)]" style={{ transformStyle: "preserve-3d" }}>
                  <div className="w-44 h-64 sm:w-56 sm:h-80 md:w-64 md:h-[22rem] rounded-r-xl rounded-l-sm shadow-2xl shadow-black/50 relative overflow-hidden ring-1 ring-white/10">
                    <Image
                      src="/images/book1.jpg"
                      alt="Le Résistantialisme ou la Philosophie de la Résistance"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/30 to-transparent" />
                  </div>
                  <div className="absolute -left-1 top-2 bottom-2 w-2 bg-gradient-to-r from-white/10 to-transparent rounded-l-sm" style={{ transform: "translateZ(-2px)" }} />
                </div>
              </div>
            </div>

            {/* Book text */}
            <div className="space-y-6 sm:space-y-8 order-1 lg:order-2">
              <div className="animate-in">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white/80 uppercase tracking-wider">
                  <BookOpen className="h-3 w-3" /> Publication
                </div>
              </div>

              <div className="animate-in-delay-1">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
                  Le Résistantialisme
                  <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-300 to-indigo-300 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">ou la Philosophie de la Résistance</span>
                </h1>
              </div>

              <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-lg animate-in-delay-2">
                Un ouvrage fondateur qui explore la philosophie de la résistance
                comme posture intellectuelle et citoyenne, en s&apos;appuyant sur les
                traditions philosophiques africaines et universelles.
              </p>

              <div className="flex items-center gap-5 sm:gap-8 animate-in-delay-2">
                <div>
                  <p className="text-3xl sm:text-4xl font-bold text-white">{formatPrice(2500)}</p>
                </div>
                <div className="h-10 w-px bg-white/20" />
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-white/80">Par Nsondey Monsengo</p>
                  <p className="text-xs text-white/50">280 pages · Livraison à Kinshasa</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2 animate-in-delay-3">
                <Button size="lg" className="h-12 sm:h-13 px-6 sm:px-8 shadow-xl font-semibold text-sm w-full sm:w-auto" render={<Link href="/books/le-resistantialisme-philosophie-resistance" />}>
                  Commander maintenant
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="h-12 sm:h-13 px-6 bg-[#25D366]/15 border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/25 font-semibold text-sm w-full sm:w-auto"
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
      <section className="py-16 sm:py-24 md:py-32 relative">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4 text-xs tracking-wider uppercase px-3 py-1">À propos du livre</Badge>
              <h2 className="text-3xl md:text-4xl font-bold">
                Pourquoi lire <span className="gradient-text">ce livre</span> ?
              </h2>
            </div>

            <div className="space-y-6 sm:space-y-8 text-base sm:text-lg text-muted-foreground leading-relaxed">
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
