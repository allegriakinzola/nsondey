import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const sampleArticle = {
  id: 1,
  title: "L'importance de la philosophie dans la société congolaise",
  slug: "importance-philosophie-societe-congolaise",
  excerpt:
    "Une réflexion sur le rôle de la pensée philosophique dans la construction d'une société plus juste et éclairée.",
  content: `
La philosophie, souvent perçue comme une discipline abstraite et éloignée des préoccupations quotidiennes, joue pourtant un rôle fondamental dans la structuration de nos sociétés. En République Démocratique du Congo, où les défis socio-politiques sont nombreux, la pensée philosophique offre des outils essentiels pour comprendre, analyser et transformer notre réalité.

## Le rôle de la pensée critique

La pensée critique, pilier de la philosophie, permet aux citoyens de questionner les discours dominants, d'analyser les structures de pouvoir et de participer activement à la vie démocratique. Dans un contexte où la désinformation peut facilement se propager, cultiver l'esprit critique devient un acte de résistance intellectuelle.

## Philosophie et engagement citoyen

L'engagement citoyen ne peut se limiter au vote. Il implique une compréhension profonde des enjeux sociaux, une capacité à formuler des alternatives et une volonté de contribuer au bien commun. La philosophie nous offre les outils conceptuels pour penser ces enjeux avec rigueur et nuance.

## Vers une philosophie africaine contemporaine

La philosophie africaine, riche de traditions orales et de sagesses ancestrales, a beaucoup à offrir au monde contemporain. En conjuguant ces héritages avec les apports de la philosophie occidentale, nous pouvons construire une pensée originale, enracinée dans nos réalités tout en étant ouverte sur le monde.

## Conclusion

Investir dans l'enseignement et la diffusion de la philosophie en RDC n'est pas un luxe intellectuel, mais une nécessité pour construire une société plus juste, plus éclairée et plus résiliente.
  `,
  category: "Philosophie",
  createdAt: "2024-12-15",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // In production, fetch from DB using slug
  const article = sampleArticle;

  if (!article || article.slug !== slug) {
    // fallback to sample for demo
  }

  return (
    <article className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <Button
          variant="ghost"
          className="mb-8 -ml-2"
          render={<Link href="/blog" />}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Retour au blog
        </Button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="secondary">{article.category}</Badge>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <CalendarDays className="h-3 w-3" />
              {formatDate(article.createdAt)}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            {article.title}
          </h1>
          <p className="text-lg text-muted-foreground">{article.excerpt}</p>
        </div>

        <Separator className="mb-8" />

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          {article.content.split("\n").map((line, i) => {
            if (line.startsWith("## ")) {
              return (
                <h2 key={i} className="text-2xl font-bold mt-8 mb-4">
                  {line.replace("## ", "")}
                </h2>
              );
            }
            if (line.trim() === "") return null;
            return (
              <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                {line}
              </p>
            );
          })}
        </div>
      </div>
    </article>
  );
}
