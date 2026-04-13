import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  MapPin,
  Globe,
  BookOpen,
  Lightbulb,
  Users,
  ArrowRight,
  Target,
  Heart,
  Sparkles,
  MessageCircle,
} from "lucide-react";

const timeline = [
  {
    icon: MapPin,
    title: "Origines",
    description: "Né à Mushie, province de Maï-Ndombe, RDC.",
    iconBg: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
  {
    icon: GraduationCap,
    title: "Formation académique",
    description:
      "Études en philosophie et sciences politiques. Assistant scientifique à l'Université Loyola du Congo (ULC).",
    iconBg: "bg-violet-500/10 dark:bg-violet-500/20",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    icon: Globe,
    title: "Opinion du Peuple",
    description:
      "Fondation de l'institut de sondage Opinion du Peuple (opiniondupeuple.cd) pour donner la voix aux citoyens congolais.",
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: BookOpen,
    title: "Publications",
    description:
      "Auteur du Résistantialisme, un ouvrage fondateur sur la philosophie de la résistance en Afrique.",
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Pensée critique",
    description: "Questionner, analyser et comprendre pour mieux agir dans un monde complexe.",
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    icon: Users,
    title: "Engagement citoyen",
    description: "Participer activement à la vie de la cité et au débat public démocratique.",
    iconBg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: Heart,
    title: "Ouverture",
    description: "Enraciné dans nos réalités africaines, ouvert sur le monde et ses savoirs.",
    iconBg: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero - Profile Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 noise-texture" />
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-primary/[0.03] rounded-full blur-[100px]" />

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Photo */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative animate-in">
                  <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-primary/20 via-violet-500/10 to-transparent blur-3xl" />
                  <div className="relative">
                    <div className="w-64 h-72 md:w-72 md:h-80 rounded-3xl overflow-hidden ring-[3px] ring-background shadow-2xl shadow-primary/10">
                      <Image
                        src="/images/profil2.jpg"
                        alt="Nsondey Monsengo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    {/* Floating badge */}
                    <div className="absolute -bottom-4 -right-4 bg-card/95 backdrop-blur-sm border shadow-xl rounded-2xl px-5 py-3"
                         style={{ animation: "float 5s ease-in-out infinite" }}>
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Sparkles className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Auteur de</p>
                          <p className="text-xs font-bold">Le Résistantialisme</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="lg:col-span-7 space-y-6">
                <div className="animate-in">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-sm text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="font-medium">Portrait</span>
                  </div>
                </div>

                <div className="animate-in-delay-1">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05]">
                    Nsondey
                    <br />
                    <span className="gradient-text">Monsengo</span>
                  </h1>
                </div>

                <p className="text-primary font-semibold animate-in-delay-1">
                  Philosophe · Politologue · Entrepreneur
                </p>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-lg animate-in-delay-2">
                  Intellectuel congolais basé à Kinshasa, assistant scientifique à
                  l&apos;<strong className="text-foreground">Université Loyola du Congo</strong> et fondateur
                  de l&apos;institut de sondage <strong className="text-foreground">Opinion du Peuple</strong>.
                </p>

                <p className="text-muted-foreground leading-relaxed max-w-lg animate-in-delay-2">
                  Passionné par les questions de gouvernance, d&apos;éthique et de
                  développement en Afrique, il s&apos;engage à travers l&apos;écriture,
                  la recherche et l&apos;action citoyenne pour contribuer à la
                  transformation positive de la société congolaise.
                </p>

                <div className="flex flex-wrap gap-3 pt-2 animate-in-delay-3">
                  <Badge variant="secondary" className="gap-1.5 py-1.5 px-3">
                    <MapPin className="h-3 w-3" /> Kinshasa, RDC
                  </Badge>
                  <Badge variant="secondary" className="gap-1.5 py-1.5 px-3">
                    <GraduationCap className="h-3 w-3" /> Université Loyola
                  </Badge>
                  <Badge variant="secondary" className="gap-1.5 py-1.5 px-3">
                    <Globe className="h-3 w-3" /> opiniondupeuple.cd
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parcours - vertical timeline */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-xs font-semibold text-primary uppercase tracking-wider mb-6">
                Parcours
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Mon <span className="gradient-text">cheminement</span>
              </h2>
            </div>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-border to-transparent" />

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div key={item.title} className={`relative flex items-start gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    {/* Dot on timeline */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-background z-10" />

                    {/* Empty space for opposite side */}
                    <div className="hidden md:block md:w-1/2" />

                    {/* Card */}
                    <div className="ml-16 md:ml-0 md:w-1/2">
                      <Card className="group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                        <CardContent className="p-7 flex gap-5">
                          <div className="shrink-0">
                            <div className={`h-12 w-12 rounded-2xl ${item.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                              <item.icon className={`h-6 w-6 ${item.iconColor}`} />
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="text-xs font-mono text-primary/40 font-bold">0{index + 1}</span>
                              <h3 className="font-bold text-lg">{item.title}</h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-muted/20 to-transparent" />
        <div className="absolute inset-0 noise-texture" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-card/80 backdrop-blur-sm rounded-[2rem] border p-12 md:p-20 shadow-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-primary/5 to-transparent rounded-tr-full" />
              <div className="relative max-w-2xl mx-auto text-center space-y-8">
                <div className="inline-flex h-16 w-16 rounded-2xl bg-primary/10 items-center justify-center mx-auto">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">
                  Ma <span className="gradient-text">mission</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Contribuer à l&apos;éveil des consciences et à la transformation
                  positive de la société congolaise à travers la recherche, l&apos;écriture
                  et l&apos;engagement citoyen. En donnant la voix aux citoyens via
                  l&apos;institut Opinion du Peuple, nous croyons que{" "}
                  <strong className="text-foreground">chaque opinion compte</strong>{" "}
                  dans la construction d&apos;une démocratie solide.
                </p>
                <div className="flex items-center justify-center gap-3 pt-4">
                  <div className="h-px w-12 bg-primary/20" />
                  <span className="text-sm font-semibold text-primary">Nsondey Monsengo</span>
                  <div className="h-px w-12 bg-primary/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-24 md:py-32 relative">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-xs font-semibold text-primary uppercase tracking-wider mb-6">
                Principes
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Mes <span className="gradient-text">valeurs</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((v) => (
                <Card key={v.title} className="group hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 overflow-hidden border-transparent hover:border-primary/10">
                  <CardContent className="relative p-9 text-center">
                    <div className={`h-16 w-16 rounded-2xl ${v.iconBg} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <v.icon className={`h-8 w-8 ${v.iconColor}`} />
                    </div>
                    <h3 className="font-bold text-xl mb-3">{v.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {v.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 md:pb-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-gradient-to-br from-primary/5 via-card to-violet-500/5 rounded-3xl border p-10 md:p-14 text-center overflow-hidden">
              <div className="absolute top-4 right-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
              <div className="relative space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold">
                  Envie de collaborer ?
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  N&apos;hésitez pas à me contacter pour toute collaboration,
                  question ou échange d&apos;idées.
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-2">
                  <Button size="lg" className="h-12 px-8 shadow-lg shadow-primary/20 font-semibold group/btn" render={<Link href="/contact" />}>
                    Me contacter
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="h-12 px-6 bg-[#25D366]/10 border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 hover:text-[#1da851] font-semibold"
                    render={<a href="https://wa.me/243819689597" target="_blank" rel="noopener noreferrer" />}>
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
