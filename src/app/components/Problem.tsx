import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle } from 'lucide-react';

export function Problem() {
  const problems = [
    "Traditional art is often seen as outdated or impractical",
    "Modern products lack emotional and cultural value",
    "Young generations feel disconnected from heritage"
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-card to-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl mb-4 text-primary" style={{ fontFamily: '"Playfair Display", serif' }}>
            The Problem We Solve
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Problems */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card p-8 rounded-2xl shadow-lg border border-border"
            >
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="w-8 h-8 text-destructive" />
                <h3 className="text-2xl text-primary">The Challenge</h3>
              </div>
              <ul className="space-y-4">
                {problems.map((problem, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground leading-relaxed">{problem}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Solution */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-primary/5 to-secondary/10 p-8 rounded-2xl shadow-lg border-2 border-primary/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle className="w-8 h-8 text-primary" />
                <h3 className="text-2xl text-primary">Our Solution</h3>
              </div>
              <p className="text-lg leading-relaxed text-foreground">
                We redesign heritage art into usable products like coasters, trinket trays, lanterns, 
                bookmarks, and décor—making culture relevant, aesthetic, and functional for today's generation.
              </p>
              <div className="mt-6 pt-6 border-t border-primary/20">
                <p className="text-sm text-muted-foreground italic">
                  "Bringing heritage home, one beautiful piece at a time."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}