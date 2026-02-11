"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-sky -z-10" />
      <div className="absolute right-0 top-0 w-1/2 h-full bg-secondary/50 rounded-bl-[100px] -z-10 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8">
            <div className="inline-flex items-center gap-2 bg-card rounded-full px-4 py-2 shadow-sm animate-fade-in-down stagger-1">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                Cuidando do seu sorriso desde 2010
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance animate-fade-in-up stagger-2">
              Ilumine seu sorriso{" "}
              <span className="text-primary">todos os dias.</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed animate-fade-in-up stagger-3">
              Na Aurora Odonto, combinamos tecnologia de ponta com atendimento humanizado 
              para transformar a saúde bucal da sua família. Descubra um novo padrão de 
              cuidado odontológico.
            </p>
            
            <div className="flex flex-wrap gap-4 animate-fade-in-up stagger-4">
              <Button 
                asChild
                size="lg"
                className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground hover-lift"
              >
                <a href="#agendar">
                  Marque uma consulta
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-all duration-300 ease-out" />
                </a>
              </Button>
              <Button 
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8 border-primary text-primary hover:bg-primary/10 bg-transparent hover-glow"
              >
                <a href="#servicos" className="transition-all duration-300 ease-out">Conheça nossos serviços</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4 animate-fade-in-up stagger-5">
              <div className="opacity-0 animate-fade-in-up stagger-1">
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Anos de experiência</p>
              </div>
              <div className="opacity-0 animate-fade-in-up stagger-2">
                <p className="text-3xl font-bold text-primary">50k+</p>
                <p className="text-sm text-muted-foreground">Pacientes atendidos</p>
              </div>
              <div className="opacity-0 animate-fade-in-up stagger-3">
                <p className="text-3xl font-bold text-primary">98%</p>
                <p className="text-sm text-muted-foreground">Satisfação</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-fade-in-right stagger-3">
            {/* Decorative Circle */}
            <div className="absolute -top-8 -right-8 w-72 h-72 bg-beige rounded-full -z-10 opacity-60 hidden lg:block animate-float" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full -z-10 animate-pulse-glow" />
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl hover-scale">
              <Image
                src="/images/hero-smile.jpg"
                alt="Paciente sorrindo com saúde bucal"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
                priority
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-4 -left-4 lg:-left-8 bg-card rounded-2xl p-4 shadow-lg animate-slide-in-up stagger-4 hover-lift">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-mint flex items-center justify-center animate-bounce-soft">
                  <svg className="w-6 h-6 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-foreground">+2.500</p>
                  <p className="text-sm text-muted-foreground">Sorrisos transformados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
