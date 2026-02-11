"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Quais serviços vocês oferecem?",
    answer:
      "Oferecemos uma gama completa de tratamentos: limpeza e prevenção, clareamento dental, implantes, ortodontia com aparelhos e alinhadores invisíveis, restaurações estéticas, tratamento de canal e muito mais.",
  },
  {
    question: "Com que frequência devo fazer check-up?",
    answer:
      "Recomendamos visitas a cada 6 meses para check-up e limpeza profissional. Pacientes com condições específicas podem precisar de acompanhamento mais frequente.",
  },
  {
    question: "Vocês atendem convênios?",
    answer:
      "Sim! Trabalhamos com os principais convênios odontológicos do mercado. Entre em contato para verificar se o seu plano é aceito em nossa clínica.",
  },
  {
    question: "Os procedimentos doem?",
    answer:
      "Utilizamos técnicas modernas de anestesia e sedação para garantir seu conforto durante todos os procedimentos. Nossa equipe é treinada para proporcionar uma experiência tranquila.",
  },
  {
    question: "Como agendar uma consulta?",
    answer:
      "Você pode agendar pelo WhatsApp, telefone, ou diretamente pelo formulário em nosso site. Respondemos em até 2 horas durante o horário comercial.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-left stagger-1">
            <div className="space-y-4">
              <p className="text-primary font-semibold uppercase tracking-wider text-sm animate-fade-in-down">
                Perguntas frequentes
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance animate-fade-in-up stagger-1">
                Tem alguma dúvida? Nosso time está a um clique de distância.
              </h2>
              <p className="text-muted-foreground leading-relaxed animate-fade-in-up stagger-2">
                Confira as perguntas mais comuns de nossos pacientes. Se não encontrar 
                o que procura, entre em contato conosco.
              </p>
            </div>

            {/* Accordion */}
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-card rounded-2xl border border-border overflow-hidden animate-fade-in-up hover-glow"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition-all duration-300 ease-out"
                    aria-expanded={openIndex === index}
                  >
                    <span className="font-medium text-foreground pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index ? "max-h-40" : "max-h-0"
                    }`}
                  >
                    <p className="px-5 pb-5 text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image with Overlays */}
          <div className="relative animate-fade-in-right stagger-2">
            <div className="relative rounded-3xl overflow-hidden shadow-xl hover-scale">
              <Image
                src="/images/phone-chat.jpg"
                alt="Atendimento via chat"
                width={500}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Chat Bubbles */}
            <div className="absolute top-8 -left-4 lg:-left-8 bg-card rounded-2xl p-4 shadow-lg max-w-[200px] animate-slide-in-up stagger-1 hover-lift">
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="w-4 h-4 text-primary animate-bounce-soft" />
                <span className="text-xs text-muted-foreground">Mensagem</span>
              </div>
              <p className="text-sm text-foreground">
                {"Olá! Como posso ajudar você hoje?"}
              </p>
            </div>

            {/* Doctor Contact Card */}
            <div className="absolute bottom-8 -right-4 lg:-right-8 bg-card rounded-2xl p-4 shadow-lg animate-slide-in-up stagger-2 hover-lift">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden hover-scale">
                  <Image
                    src="/images/team-1.jpg"
                    alt="Dra. Camila Rocha"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    Dra. Camila Rocha
                  </p>
                  <p className="text-xs text-muted-foreground">Ortodontista</p>
                </div>
              </div>
              <Button
                size="sm"
                className="w-full mt-3 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs hover-lift"
              >
                <Send className="w-3 h-3 mr-1" />
                Enviar uma mensagem
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
