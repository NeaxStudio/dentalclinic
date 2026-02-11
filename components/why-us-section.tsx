"use client";

import Image from "next/image";
import { DollarSign, Users, Heart } from "lucide-react";

const features = [
  {
    icon: DollarSign,
    title: "Preço acessível",
    description: "Planos de pagamento flexíveis e preços justos para todos os tratamentos.",
  },
  {
    icon: Users,
    title: "Equipe profissional",
    description: "Dentistas especializados e em constante atualização técnica.",
  },
  {
    icon: Heart,
    title: "Atendimento humanizado",
    description: "Cuidado personalizado e ambiente acolhedor para sua tranquilidade.",
  },
];

export function WhyUsSection() {
  return (
    <section id="sobre" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <div className="relative animate-fade-in-left stagger-1">
            {/* Decorative Circle */}
            <div className="absolute -top-6 -left-6 w-64 h-64 bg-beige rounded-full -z-10 opacity-70 animate-float" />
            
            <div className="relative rounded-3xl overflow-hidden shadow-xl hover-scale">
              <Image
                src="/images/dentist-portrait.jpg"
                alt="Dentista profissional"
                width={500}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 lg:right-8 bg-primary text-primary-foreground rounded-2xl p-5 shadow-lg animate-slide-in-up stagger-2 hover-lift">
              <p className="text-4xl font-bold">15+</p>
              <p className="text-sm opacity-90">Anos de experiência</p>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8 animate-fade-in-right stagger-2">
            <div className="space-y-4">
              <p className="text-primary font-semibold uppercase tracking-wider text-sm animate-fade-in-down stagger-1">
                Por que nos escolher
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance animate-fade-in-up stagger-2">
                Por que você deve escolher nosso serviço odontológico?
              </h2>
              <p className="text-muted-foreground leading-relaxed animate-fade-in-up stagger-3">
                Nossa clínica oferece uma experiência odontológica diferenciada, 
                combinando tecnologia avançada, profissionais qualificados e um 
                ambiente projetado para o seu conforto. Acreditamos que um sorriso 
                saudável é a porta de entrada para uma vida mais feliz.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl p-5 border border-border hover:shadow-md transition-shadow flex items-start gap-4 animate-fade-in-up hover-glow"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
