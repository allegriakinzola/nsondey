"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "243819689597";

interface OrderFormProps {
  bookId: number;
  bookTitle: string;
  bookPrice: number;
}

function formatPrice(cents: number) {
  return new Intl.NumberFormat("fr-FR").format(cents) + " FC";
}

function buildWhatsAppUrl(data: {
  name: string;
  email: string;
  phone: string;
  address: string;
  quantity: number;
  bookTitle: string;
  totalPrice: string;
}) {
  const message = [
    `Bonjour, je souhaite commander un livre.`,
    ``,
    `📖 *Livre :* ${data.bookTitle}`,
    `📦 *Quantité :* ${data.quantity}`,
    `💰 *Total :* ${data.totalPrice}`,
    ``,
    `👤 *Nom :* ${data.name}`,
    `📧 *Email :* ${data.email}`,
    `📱 *Téléphone :* ${data.phone}`,
    `📍 *Adresse de livraison :* ${data.address}`,
    ``,
    `Merci de confirmer la disponibilité et les modalités de livraison.`,
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function OrderForm({ bookTitle, bookPrice }: OrderFormProps) {
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const address = formData.get("address") as string;

    const url = buildWhatsAppUrl({
      name,
      email,
      phone,
      address,
      quantity,
      bookTitle,
      totalPrice: formatPrice(bookPrice * quantity),
    });

    window.open(url, "_blank");
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nom complet</Label>
            <Input
              id="name"
              name="name"
              placeholder="Votre nom complet"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="votre@email.com"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Téléphone</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+243 ..."
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Adresse de livraison</Label>
            <Textarea
              id="address"
              name="address"
              placeholder="Votre adresse complète à Kinshasa"
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantité</Label>
            <Input
              id="quantity"
              name="quantity"
              type="number"
              min={1}
              max={10}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-xl font-bold gradient-text">
                {formatPrice(bookPrice * quantity)}
              </p>
            </div>
            <Button type="submit" size="lg" className="bg-[#25D366] hover:bg-[#1da851] text-white shadow-md">
              <MessageCircle className="mr-2 h-4 w-4" />
              Commander via WhatsApp
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
