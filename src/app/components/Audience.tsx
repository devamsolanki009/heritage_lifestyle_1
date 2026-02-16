import React from 'react';
import { motion } from 'motion/react';
import { Users, Heart, Gift, Sprout } from 'lucide-react';

export function Audience() {
  const audiences = [
    { icon: Users, text: "Gen Z & Gen Alpha" },
    { icon: Heart, text: "Young adults who love aesthetic products" },
    { icon: Gift, text: "Parents looking for meaningful gifts" },
    { icon: Sprout, text: "People who value culture, creativity, and sustainability" }
  ];

  const uses = [
    "Perfect for gifting",
    "Home & office décor",
    "Daily use items",
    "Conscious living"
  ];

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl mb-4 text-primary" style={{ fontFamily: '"Playfair Display", serif' }}>
            Who Is This For?
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Audience Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
            {audiences.map((audience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-b from-primary/5 to-secondary/5 p-6 rounded-xl border border-border text-center hover:border-primary/50 transition-all"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <audience.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  {audience.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Use Cases */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-r from-muted/50 to-muted/30 p-8 rounded-2xl border border-border"
          >
            <h3 className="text-2xl mb-6 text-center text-primary">Perfect For</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {uses.map((use, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="bg-card p-4 rounded-lg text-center shadow-sm border border-border"
                >
                  <div className="w-2 h-2 bg-primary rounded-full mx-auto mb-2"></div>
                  <p className="text-sm text-muted-foreground">{use}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}