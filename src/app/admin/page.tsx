"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Loader2, Plus, PenLine, BookOpen, ShoppingCart } from "lucide-react";

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function ArticleForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const title = fd.get("title") as string;

    const data = {
      title,
      slug: slugify(title),
      excerpt: fd.get("excerpt") as string,
      content: fd.get("content") as string,
      coverImage: (fd.get("coverImage") as string) || null,
      category: fd.get("category") as string,
      published: fd.get("published") === "on",
    };

    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      toast.success("Article créé avec succès !");
      (e.target as HTMLFormElement).reset();
    } catch {
      toast.error("Erreur lors de la création de l'article");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="art-title">Titre</Label>
        <Input id="art-title" name="title" placeholder="Titre de l'article" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="art-category">Catégorie</Label>
        <Input id="art-category" name="category" placeholder="Philosophie, Politique, etc." />
      </div>
      <div className="space-y-2">
        <Label htmlFor="art-excerpt">Résumé</Label>
        <Textarea id="art-excerpt" name="excerpt" placeholder="Court résumé de l'article" rows={2} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="art-content">Contenu</Label>
        <Textarea id="art-content" name="content" placeholder="Contenu complet de l'article (Markdown supporté)" rows={10} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="art-cover">Image de couverture (URL)</Label>
        <Input id="art-cover" name="coverImage" placeholder="https://..." />
      </div>
      <div className="flex items-center gap-2">
        <Switch id="art-published" name="published" />
        <Label htmlFor="art-published">Publier immédiatement</Label>
      </div>
      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        <Plus className="mr-2 h-4 w-4" />
        Créer l&apos;article
      </Button>
    </form>
  );
}

function BookForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const title = fd.get("title") as string;

    const data = {
      title,
      slug: slugify(title),
      description: fd.get("description") as string,
      coverImage: (fd.get("coverImage") as string) || null,
      price: parseInt(fd.get("price") as string),
      pages: parseInt(fd.get("pages") as string) || null,
      isbn: (fd.get("isbn") as string) || null,
      published: fd.get("published") === "on",
    };

    try {
      const res = await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      toast.success("Livre créé avec succès !");
      (e.target as HTMLFormElement).reset();
    } catch {
      toast.error("Erreur lors de la création du livre");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="book-title">Titre</Label>
        <Input id="book-title" name="title" placeholder="Titre du livre" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="book-desc">Description</Label>
        <Textarea id="book-desc" name="description" placeholder="Description du livre" rows={4} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="book-price">Prix (FC)</Label>
          <Input id="book-price" name="price" type="number" placeholder="2500" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="book-pages">Pages</Label>
          <Input id="book-pages" name="pages" type="number" placeholder="280" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="book-isbn">ISBN</Label>
        <Input id="book-isbn" name="isbn" placeholder="978-0-000-00001-0" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="book-cover">Image de couverture (URL)</Label>
        <Input id="book-cover" name="coverImage" placeholder="https://..." />
      </div>
      <div className="flex items-center gap-2">
        <Switch id="book-published" name="published" />
        <Label htmlFor="book-published">Publier immédiatement</Label>
      </div>
      <Button type="submit" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        <Plus className="mr-2 h-4 w-4" />
        Ajouter le livre
      </Button>
    </form>
  );
}

function OrdersList() {
  const [orders, setOrders] = useState<Array<{
    id: number;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    quantity: number;
    totalPrice: number;
    status: string;
    createdAt: string;
  }>>([]);
  const [loaded, setLoaded] = useState(false);

  async function loadOrders() {
    try {
      const res = await fetch("/api/orders");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setOrders(data);
      setLoaded(true);
    } catch {
      toast.error("Erreur lors du chargement des commandes");
    }
  }

  if (!loaded) {
    return (
      <div className="text-center py-8">
        <Button onClick={loadOrders}>Charger les commandes</Button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-8">
        Aucune commande pour le moment.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold">{order.customerName}</span>
              <Badge variant={order.status === "pending" ? "secondary" : "default"}>
                {order.status === "pending" ? "En attente" : order.status}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>{order.customerEmail} · {order.customerPhone}</p>
              <p>Quantité: {order.quantity} · Total: {new Intl.NumberFormat("fr-FR").format(order.totalPrice)} FC</p>
              <p className="text-xs">{new Date(order.createdAt).toLocaleDateString("fr-FR")}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Administration</h1>
        <p className="text-muted-foreground mb-8">
          Gérer les articles, livres et commandes.
        </p>

        <Tabs defaultValue="articles">
          <TabsList className="mb-6">
            <TabsTrigger value="articles">
              <PenLine className="mr-2 h-4 w-4" /> Articles
            </TabsTrigger>
            <TabsTrigger value="books">
              <BookOpen className="mr-2 h-4 w-4" /> Livres
            </TabsTrigger>
            <TabsTrigger value="orders">
              <ShoppingCart className="mr-2 h-4 w-4" /> Commandes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="articles">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Nouvel article</h2>
                <Separator className="mb-6" />
                <ArticleForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="books">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Nouveau livre</h2>
                <Separator className="mb-6" />
                <BookForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Commandes</h2>
                <Separator className="mb-6" />
                <OrdersList />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
