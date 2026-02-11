"use client";

import { Phone, MapPin, Calendar, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground py-2.5 px-4 text-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-4 md:gap-6">
          <a 
            href="tel:+5511987654321" 
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">Ligue-nos agora:</span>
            <span>(11) 98765-4321</span>
          </a>
          <div className="hidden md:flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Av. das Flores, 1250 - Centro, São Paulo</span>
          </div>
          <div className="hidden lg:flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>Seg–Sáb: 8h às 19h</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a 
            href="#" 
            aria-label="Facebook"
            className="hover:opacity-80 transition-opacity"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a 
            href="#" 
            aria-label="Twitter"
            className="hover:opacity-80 transition-opacity"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a 
            href="#" 
            aria-label="Instagram"
            className="hover:opacity-80 transition-opacity"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a 
            href="#" 
            aria-label="YouTube"
            className="hover:opacity-80 transition-opacity"
          >
            <Youtube className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
