import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { OrderForm } from "@/components/order-form";

const sampleBook = {
  id: 1,
  title: "Le Résistantialisme ou la Philosophie de la Résistance",
  slug: "le-resistantialisme-philosophie-resistance",
  description:
    "Un ouvrage fondateur qui explore la philosophie de la résistance comme posture intellectuelle et citoyenne. Nsondey Monsengo y développe une réflexion originale sur le rôle de la résistance dans la construction d'une société plus juste, en s'appuyant sur les traditions philosophiques africaines et universelles. Ce livre s'adresse à tous ceux qui croient en la force de la pensée critique comme moteur de transformation sociale. À travers une analyse rigoureuse et des perspectives novatrices, l'auteur invite le lecteur à repenser la résistance non pas comme opposition, mais comme affirmation d'une conscience libre et engagée.",
  coverImage: "/images/book1.jpg",
  price: 2500,
  pages: 280,
  isbn: null,
};

function formatPrice(cents: number) {
  return new Intl.NumberFormat("fr-FR").format(cents) + " FC";
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // In production, fetch from DB using slug
  const book = sampleBook;

  if (!book || book.slug !== slug) {
    // fallback to sample for demo
  }

  return (
    <div className="container mx-auto px-4 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          className="mb-8 -ml-2"
          render={<Link href="/books" />}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Retour aux livres
        </Button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          <div className="relative h-72 sm:h-96 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
            {book.coverImage ? (
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover"
              />
            ) : (
              <BookOpen className="h-24 w-24 text-muted-foreground/20" />
            )}
          </div>

          <div className="space-y-4">
            <h1 className="text-2xl sm:text-3xl font-bold">{book.title}</h1>
            <p className="text-sm text-muted-foreground">
              Par <strong>Nsondey Monsengo</strong>
            </p>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">{book.pages} pages</Badge>
              {book.isbn && (
                <span className="text-xs text-muted-foreground">
                  ISBN: {book.isbn}
                </span>
              )}
            </div>
            <p className="text-xl sm:text-2xl font-bold text-primary">
              {formatPrice(book.price)}
            </p>
            <Separator />
            <p className="text-muted-foreground leading-relaxed">
              {book.description}
            </p>
          </div>
        </div>

        <Separator className="my-12" />

        <div id="order" className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Commander ce livre
          </h2>
          <OrderForm
            bookId={book.id}
            bookTitle={book.title}
            bookPrice={book.price}
          />
        </div>
      </div>
    </div>
  );
}
