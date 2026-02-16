import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, HandHeart, Leaf, IndianRupee, QrCode } from 'lucide-react';

export function Innovation() {
  const features = [
    {
      icon: HandHeart,
      title: "Handmade & Artisan-Crafted",
      description: "Each product is lovingly crafted by skilled artisans"
    },
    {
      icon: Sparkles,
      title: "Authentic Indian Heritage Art",
      description: "Inspired by genuine traditional art forms"
    },
    {
      icon: Leaf,
      title: "Sustainable & Affordable",
      description: "Eco-friendly materials at beginner-friendly prices"
    },
    {
      icon: QrCode,
      title: "QR Code Integration",
      description: "Scan to discover the art form, brand story, and authenticity"
    }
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
            Our Innovation
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-4">
            What Makes Us Unique
          </p>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-b from-muted/50 to-muted/20 p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
            >
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg mb-2 text-primary">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* QR Code Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto mt-12 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-8 rounded-2xl border border-primary/20"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="bg-card p-4 rounded-xl shadow-md">
              <QrCode className="w-16 h-16 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl mb-3 text-primary">
                Every Product Tells a Story
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-2">
                Each product includes a unique QR code. When scanned, you'll discover:
              </p>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  The art form used
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Our brand story
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Behind-the-scenes photos & videos
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Proof of handmade authenticity
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}