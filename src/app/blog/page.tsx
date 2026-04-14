import Link from "next/link";
import Image from "next/image";
import { CalendarDays, ArrowRight, PenLine, Clock, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const categoryColors: Record<string, string> = {
  Philosophie: "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
  Politique: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  Entrepreneuriat: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
};

const sampleArticles = [
  {
    id: 1,
    title: "L'importance de la philosophie dans la société congolaise",
    slug: "importance-philosophie-societe-congolaise",
    excerpt:
      "Une réflexion sur le rôle de la pensée philosophique dans la construction d'une société plus juste et éclairée en République Démocratique du Congo.",
    category: "Philosophie",
    coverImage: null,
    createdAt: "2024-12-15",
    readTime: "8 min",
    featured: true,
  },
  {
    id: 2,
    title: "Opinion du Peuple : Donner la voix aux citoyens",
    slug: "opinion-du-peuple-voix-citoyens",
    excerpt:
      "Comment l'institut Opinion du Peuple transforme la manière dont les citoyens congolais participent au débat politique.",
    category: "Politique",
    coverImage: null,
    createdAt: "2024-11-20",
    readTime: "6 min",
    featured: false,
  },
  {
    id: 3,
    title: "Entrepreneuriat en Afrique : Défis et Opportunités",
    slug: "entrepreneuriat-afrique-defis-opportunites",
    excerpt:
      "Analyse des défis auxquels font face les jeunes entrepreneurs africains et les opportunités qui s'offrent à eux.",
    category: "Entrepreneuriat",
    coverImage: null,
    createdAt: "2024-10-05",
    readTime: "10 min",
    featured: false,
  },
];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const featured = sampleArticles.find((a) => a.featured);
  const rest = sampleArticles.filter((a) => !a.featured);

  return (
    <>
      {/* Page header — image background */}
      <section className="relative overflow-hidden -mt-20">
        <Image
          src="/images/profil2.jpg"
          alt=""
          fill
          className="object-cover blur-[2px] scale-105"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative container mx-auto px-4 pt-32 pb-12 sm:pt-36 sm:pb-16 md:pb-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-sm text-white/90 mb-6">
              <PenLine className="h-3.5 w-3.5" />
              <span className="font-medium">Articles &amp; Réflexions</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">Blog</h1>
            <p className="text-lg text-white/60 max-w-xl mx-auto">
              Articles et réflexions sur la philosophie, la politique et
              l&apos;entrepreneuriat en Afrique.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 sm:py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          {/* Featured article */}
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="block group mb-12">
              <Card className="overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 border-transparent hover:border-primary/15">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="relative h-64 md:h-auto min-h-[18rem] bg-gradient-to-br from-violet-500/10 via-primary/5 to-indigo-500/10 flex items-center justify-center overflow-hidden">
                      {featured.coverImage ? (
                        <Image src={featured.coverImage} alt={featured.title} fill className="object-cover" />
                      ) : (
                        <div className="relative text-center px-8">
                          <div className="text-[8rem] font-heading font-bold text-primary/[0.06] leading-none">01</div>
                          <PenLine className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 text-primary/20" />
                        </div>
                      )}
                    </div>
                    <div className="p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[featured.category]}`}>
                          {featured.category}
                        </span>
                        <span className="text-xs text-muted-foreground">Article vedette</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 group-hover:text-primary transition-colors leading-tight">
                        {featured.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {featured.excerpt}
                      </p>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />{formatDate(featured.createdAt)}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{featured.readTime}</span>
                        </div>
                        <span className="text-sm font-semibold text-primary flex items-center gap-1.5">
                          Lire <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )}

          {/* Article grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((article, index) => (
              <Link key={article.id} href={`/blog/${article.slug}`} className="block group">
                <Card className="h-full overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 border-transparent hover:border-primary/15">
                  <CardContent className="p-0">
                    <div className="relative h-48 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center overflow-hidden">
                      {article.coverImage ? (
                        <Image src={article.coverImage} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <span className="text-7xl font-heading font-bold text-primary/[0.07]">
                          {String(index + 2).padStart(2, "0")}
                        </span>
                      )}
                    </div>
                    <div className="p-5 sm:p-7">
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${categoryColors[article.category] || "bg-secondary text-secondary-foreground"}`}>
                          {article.category}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {article.readTime}
                        </span>
                      </div>
                      <h2 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors leading-snug">
                        {article.title}
                      </h2>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="mt-5 pt-5 border-t border-border/50 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{formatDate(article.createdAt)}</span>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {sampleArticles.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <PenLine className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p className="text-lg font-medium">Aucun article pour le moment.</p>
            <p className="text-sm mt-2">Revenez bientôt pour de nouveaux contenus.</p>
          </div>
        )}
      </div>
    </>
  );
}
