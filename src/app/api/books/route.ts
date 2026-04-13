import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { books } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const allBooks = await db
      .select()
      .from(books)
      .where(eq(books.published, true))
      .orderBy(desc(books.createdAt));

    return NextResponse.json(allBooks);
  } catch (error) {
    console.error("Error fetching books:", error);
    return NextResponse.json(
      { error: "Erreur lors du chargement des livres" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, slug, description, coverImage, price, pages, isbn, published } =
      body;

    const [newBook] = await db
      .insert(books)
      .values({
        title,
        slug,
        description,
        coverImage,
        price,
        pages,
        isbn,
        published: published ?? false,
      })
      .returning();

    return NextResponse.json(newBook, { status: 201 });
  } catch (error) {
    console.error("Error creating book:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création du livre" },
      { status: 500 }
    );
  }
}
