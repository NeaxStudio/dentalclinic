"use client";

import Image from "next/image";

const team = [
  {
    name: "Dra. Camila Rocha",
    role: "Ortodontista",
    image: "/images/team-1.jpg",
  },
  {
    name: "Dr. Lucas Ferreira",
    role: "Implantodontista",
    image: "/images/team-2.jpg",
  },
  {
    name: "Dra. Patrícia Souza",
    role: "Endodontista",
    image: "/images/team-3.jpg",
  },
  {
    name: "Dr. Rafael Mendes",
    role: "Clínico Geral",
    image: "/images/team-4.jpg",
  },
];

export function TeamSection() {
  return (
    <section id="dentistas" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-3 animate-fade-in-down">
            Conheça nossos profissionais
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance animate-fade-in-up stagger-1">
            Nossa equipe de especialistas
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto animate-fade-in-up stagger-2">
            Contamos com dentistas altamente qualificados e em constante 
            atualização para oferecer o melhor tratamento.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-card rounded-3xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-border animate-fade-in-up hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all hover-scale">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-semibold text-foreground text-lg">
                {member.name}
              </h3>
              <p className="text-primary text-sm mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
