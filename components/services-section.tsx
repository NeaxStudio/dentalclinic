"use client";

import Image from "next/image";

const services = [
  {
    title: "Avaliação e Check-up",
    image: "/images/service-checkup.jpg",
    color: "bg-primary/80",
  },
  {
    title: "Clareamento dental",
    image: "/images/service-whitening.jpg",
    color: "bg-sky",
  },
  {
    title: "Aparelhos e alinhadores",
    image: "/images/service-aligners.jpg",
    color: "bg-beige",
  },
  {
    title: "Implantes dentários",
    image: "/images/service-implants.jpg",
    color: "bg-mint",
  },
  {
    title: "Restaurações",
    image: "/images/service-restoration.jpg",
    color: "bg-muted",
  },
  {
    title: "Estética do sorriso",
    image: "/images/service-aesthetics.jpg",
    color: "bg-primary/60",
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="py-16 lg:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-3 animate-fade-in-down">
            O que oferecemos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance animate-fade-in-up stagger-1">
            Nossos serviços
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto animate-fade-in-up stagger-2">
            Oferecemos uma gama completa de tratamentos odontológicos para cuidar 
            da saúde e estética do seu sorriso.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer animate-fade-in-up hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className={`${service.color} py-4 px-6 transition-all duration-300 ease-out`}>
                <h3 className="font-semibold text-foreground text-center">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
