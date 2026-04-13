import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { articles, books } from "./schema";

async function seed() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql);

  console.log("Seeding articles...");
  await db.insert(articles).values([
    {
      title: "L'importance de la philosophie dans la société congolaise",
      slug: "importance-philosophie-societe-congolaise",
      excerpt:
        "Une réflexion sur le rôle de la pensée philosophique dans la construction d'une société plus juste et éclairée en République Démocratique du Congo.",
      content:
        "La philosophie, souvent perçue comme une discipline abstraite et éloignée des préoccupations quotidiennes, joue pourtant un rôle fondamental dans la structuration de nos sociétés...",
      category: "Philosophie",
      published: true,
    },
    {
      title: "Opinion du Peuple : Donner la voix aux citoyens",
      slug: "opinion-du-peuple-voix-citoyens",
      excerpt:
        "Comment l'institut Opinion du Peuple transforme la manière dont les citoyens congolais participent au débat politique.",
      content:
        "L'institut Opinion du Peuple est né d'une conviction simple mais puissante : chaque citoyen a le droit d'exprimer son opinion sur les affaires publiques...",
      category: "Politique",
      published: true,
    },
    {
      title: "Entrepreneuriat en Afrique : Défis et Opportunités",
      slug: "entrepreneuriat-afrique-defis-opportunites",
      excerpt:
        "Analyse des défis auxquels font face les jeunes entrepreneurs africains et les opportunités qui s'offrent à eux.",
      content:
        "L'Afrique est un continent en pleine mutation. Les jeunes entrepreneurs africains font face à des défis structurels importants, mais aussi à des opportunités sans précédent...",
      category: "Entrepreneuriat",
      published: true,
    },
  ]);

  console.log("Seeding books...");
  await db.insert(books).values([
    {
      title: "Le Résistantialisme ou la Philosophie de la Résistance",
      slug: "le-resistantialisme-philosophie-resistance",
      description:
        "Un ouvrage fondateur qui explore la philosophie de la résistance comme posture intellectuelle et citoyenne. Nsondey Monsengo y développe une réflexion originale sur le rôle de la résistance dans la construction d'une société plus juste.",
      price: 2500,
      pages: 280,
      isbn: null,
      published: true,
    },
  ]);

  console.log("Seed complete!");
}

seed().catch(console.error);
