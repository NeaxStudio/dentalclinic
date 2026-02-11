"use client";

import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const schedule = [
  { day: "Segunda-feira", hours: "8h – 19h" },
  { day: "Terça-feira", hours: "8h – 19h" },
  { day: "Quarta-feira", hours: "8h – 19h" },
  { day: "Quinta-feira", hours: "8h – 19h" },
  { day: "Sexta-feira", hours: "8h – 19h" },
  { day: "Sábado", hours: "8h – 14h" },
  { day: "Domingo", hours: "Fechado" },
];

const links = [
  { label: "Sobre nós", href: "#sobre" },
  { label: "Nossos dentistas", href: "#dentistas" },
  { label: "Serviços", href: "#servicos" },
  { label: "Perguntas frequentes", href: "#faq" },
  { label: "Contate-nos", href: "#contato" },
];

export function Footer() {
  return (
    <footer id="contato" className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <span className="font-bold text-xl">
                Aurora <span className="text-primary">Odonto</span>
              </span>
            </div>
            
            <p className="text-background/70 leading-relaxed">
              Cuidando do seu sorriso com carinho e tecnologia de ponta desde 2010.
            </p>

            <div className="space-y-4">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-background/80 hover:text-primary transition-colors"
              >
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Av. das Flores, 1250 - Centro<br />São Paulo - SP, 01310-100</span>
              </a>
              
              <a 
                href="tel:+5511987654321"
                className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>(11) 98765-4321</span>
              </a>
              
              <a 
                href="mailto:contato@auroraodonto.com.br"
                className="flex items-center gap-3 text-background/80 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>contato@auroraodonto.com.br</span>
              </a>
            </div>
          </div>

          {/* Page Links */}
          <div className="space-y-6">
            <h3 className="font-semibold text-lg">Página</h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Schedule Panel */}
          <div id="agendar" className="bg-card text-card-foreground rounded-3xl p-6 lg:p-8">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-lg">Agendar</h3>
            </div>
            
            <ul className="space-y-3 mb-6">
              {schedule.map((item) => (
                <li
                  key={item.day}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-muted-foreground">{item.day}</span>
                  <span className={item.hours === "Fechado" ? "text-destructive" : "text-foreground font-medium"}>
                    {item.hours}
                  </span>
                </li>
              ))}
            </ul>

            <Button 
              asChild
              className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <a href="tel:+5511987654321">
                Marque uma consulta
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-center text-background/50 text-sm">
            © 2025 Aurora Odonto Clínica. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
