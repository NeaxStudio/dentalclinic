"use client";

import Image from "next/image";
import { Quote } from "lucide-react";

export function TestimonialSection() {
  return (
    <section className="py-16 lg:py-24 bg-mint/40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-mint/60 rounded-[2rem] lg:rounded-[3rem] p-8 lg:p-16 relative overflow-hidden animate-fade-in-up">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 animate-float" />
          
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Image */}
            <div className="relative flex justify-center lg:justify-start animate-fade-in-left stagger-1">
              <div className="w-64 h-80 lg:w-72 lg:h-96 rounded-full overflow-hidden shadow-xl hover-scale">
                <Image
                  src="/images/testimonial.jpg"
                  alt="Depoimento de paciente"
                  width={300}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Signature Placeholder */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0">
                <svg
                  width="120"
                  height="40"
                  viewBox="0 0 120 40"
                  className="text-foreground/60"
                >
                  <path
                    d="M10 30 Q30 10 50 25 T90 15 Q100 10 110 20"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-6 animate-fade-in-right stagger-2">
              <Quote className="w-12 h-12 text-primary/40 animate-bounce-soft" />
              
              <blockquote className="text-xl lg:text-2xl font-medium text-foreground leading-relaxed animate-fade-in-up stagger-1">
                {"A equipe da Aurora Odonto transformou completamente minha relação com o dentista. Depois de anos com medo, finalmente encontrei profissionais que me tratam com carinho e paciência. Meu sorriso nunca esteve tão bonito!"}
              </blockquote>
              
              <div className="space-y-1 animate-fade-in-up stagger-2">
                <p className="font-bold text-foreground text-lg">
                  Marina Costa Silva
                </p>
                <p className="text-muted-foreground">
                  Paciente há 3 anos | Tratamento de ortodontia
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 animate-fade-in-up stagger-3">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current hover-scale"
                    viewBox="0 0 24 24"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
