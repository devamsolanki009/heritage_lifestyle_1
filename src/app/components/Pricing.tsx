import React from 'react';
import { motion } from 'motion/react';
import { TrendingDown, MapPin, Globe, Store } from 'lucide-react';

export function Pricing() {
  const locations = [
    { icon: Store, text: "School & neighborhood markets" },
    { icon: Globe, text: "Online platforms" },
    { icon: MapPin, text: "Social media" },
    { icon: Store, text: "Exhibitions & fairs" }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-card to-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Pricing Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl mb-4 text-primary" style={{ fontFamily: '"Playfair Display", serif' }}>
              Pricing Philosophy
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-8"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-8 md:p-12 rounded-2xl border-2 border-primary/20 shadow-xl mb-16"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="bg-card p-4 rounded-xl shadow-md">
                <TrendingDown className="w-12 h-12 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl mb-4 text-primary">Accessible Heritage for All</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  We follow a <span className="text-primary font-medium">penetration pricing strategy</span>—keeping 
                  prices affordable initially to build trust and long-term relationships. Our goal is to make heritage 
                  accessible to everyone, not just a select few.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Where to Buy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-primary" style={{ fontFamily: 'serif' }}>
              Where to Buy
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-8"></div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {locations.map((location, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all shadow-md hover:shadow-lg group"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:scale-110 transition-transform">
                    <location.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-foreground">{location.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-center mt-8"
          >
            <p className="text-sm text-muted-foreground italic">
              Expanding city-wise and globally
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}