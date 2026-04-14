"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import {
  Loader2,
  Mail,
  MapPin,
  Globe,
  CheckCircle,
  MessageCircle,
  ArrowUpRight,
  Send,
  Phone,
} from "lucide-react";

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Discutez directement",
    value: "+243 819 689 597",
    href: "https://wa.me/243819689597",
    color: "bg-[#25D366]/10 text-[#25D366]",
  },
  {
    icon: Mail,
    title: "Email",
    description: "Envoyez un message",
    value: "contact@nsondey.com",
    href: "mailto:contact@nsondey.com",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    icon: Globe,
    title: "Web",
    description: "Opinion du Peuple",
    value: "opiniondupeuple.cd",
    href: "https://opiniondupeuple.cd",
    color: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    icon: MapPin,
    title: "Localisation",
    description: "Basé à",
    value: "Kinshasa, RDC",
    href: null,
    color: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSuccess(true);
    toast.success("Message envoyé avec succès !");
    setLoading(false);
  }

  return (
    <>
      {/* Page header — image background */}
      <section className="relative overflow-hidden -mt-20">
        <Image
          src="/images/profil.jpg"
          alt=""
          fill
          className="object-cover blur-[2px] scale-105"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative container mx-auto px-4 pt-32 pb-12 sm:pt-36 sm:pb-16 md:pb-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-sm text-white/90 mb-6">
              <Send className="h-3.5 w-3.5" />
              <span className="font-medium">Restons en contact</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">Contact</h1>
            <p className="text-lg text-white/60 max-w-xl mx-auto">
              N&apos;hésitez pas à me contacter pour toute collaboration,
              question ou suggestion.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 sm:py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          {/* Contact methods grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12 sm:mb-16">
            {contactMethods.map((method) => {
              const Wrapper = method.href ? "a" : "div";
              const wrapperProps = method.href
                ? { href: method.href, target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
                <Wrapper
                  key={method.title}
                  {...wrapperProps}
                  className="group block"
                >
                  <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border-transparent hover:border-primary/10">
                    <CardContent className="p-4 sm:p-6">
                      <div className={`h-9 w-9 sm:h-11 sm:w-11 rounded-xl ${method.color} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <method.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] sm:text-xs text-muted-foreground mb-0.5">{method.description}</p>
                          <p className="text-xs sm:text-sm font-semibold break-all sm:break-normal">{method.value}</p>
                        </div>
                        {method.href && (
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-primary transition-colors shrink-0 mt-1" />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Wrapper>
              );
            })}
          </div>

          {/* Form section */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                Envoyez-moi un <span className="gradient-text">message</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Remplissez le formulaire et je vous répondrai dans les meilleurs délais.
                Vous pouvez aussi me contacter directement via WhatsApp pour une réponse plus rapide.
              </p>
              <div className="pt-4">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1da851] text-white shadow-md"
                  render={
                    <a href="https://wa.me/243819689597" target="_blank" rel="noopener noreferrer" />
                  }
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Discuter sur WhatsApp
                </Button>
              </div>
            </div>

            <div className="lg:col-span-3">
              {success ? (
                <Card className="border-emerald-500/20">
                  <CardContent className="p-10 text-center space-y-5">
                    <div className="h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto">
                      <CheckCircle className="h-8 w-8 text-emerald-500" />
                    </div>
                    <h3 className="text-xl font-bold">Message envoyé !</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto">
                      Merci pour votre message. Je vous répondrai dans les
                      meilleurs délais.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setSuccess(false)}
                    >
                      Envoyer un autre message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="shadow-xl shadow-black/[0.03] dark:shadow-black/[0.1]">
                  <CardContent className="p-5 sm:p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nom</Label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Votre nom complet"
                            className="h-11"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="votre@email.com"
                            className="h-11"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sujet</Label>
                        <Input
                          id="subject"
                          name="subject"
                          placeholder="Sujet de votre message"
                          className="h-11"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Décrivez votre demande en détail..."
                          rows={5}
                          required
                        />
                      </div>

                      <Button type="submit" className="w-full h-12 text-sm font-semibold shadow-md shadow-primary/20" disabled={loading}>
                        {loading ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="mr-2 h-4 w-4" />
                        )}
                        Envoyer le message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
