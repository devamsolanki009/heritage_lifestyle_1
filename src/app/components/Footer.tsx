import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-card to-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 pb-8 border-b border-border">
            {/* Brand */}
            <div className="text-center md:text-left">
              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity group mx-auto md:mx-0"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl text-primary" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Ancestral Aura
                  </h3>
                  <p className="text-xs text-muted-foreground italic">
                    Modern Creations, Ancient Souls
                  </p>
                </div>
              </button>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              <a
                href="#about"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                About
              </a>
              <a
                href="#products"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Products
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p className="text-center md:text-left">
              © 2026 Ancestral Aura. All rights reserved.
            </p>
            <p className="flex items-center gap-2 text-center">
              Crafted with <Heart className="w-4 h-4 text-primary fill-primary" /> for heritage lovers
            </p>
          </div>

          {/* Mission Statement */}
          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground italic max-w-2xl mx-auto">
              "Keeping India's heritage alive—not in museums, but in daily life. 
              Each product tells a story, each purchase preserves a tradition."
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}