import React from 'react';
import { motion } from 'motion/react';
import { Heart, Target } from 'lucide-react';
import behindScenesImg from "../../assets/behind-scenes.jpeg";


export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl mb-4 text-primary" style={{ fontFamily: '"Playfair Display", serif' }}>
            About the Brand
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-2 md:order-1"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={behindScenesImg}
                alt="Behind the scenes - Team crafting products"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 md:order-2 space-y-6"
          >
            {/* Who We Are */}
            <div className="bg-muted/50 p-6 rounded-xl border border-border">
              <div className="flex items-start gap-3 mb-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl md:text-2xl text-primary">Who We Are</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                We are a creative team passionate about reviving traditional Indian art forms by transforming 
                them into modern, functional, and affordable lifestyle products. Our mission is to keep heritage 
                alive—not in museums, but in daily life.
              </p>
            </div>

            {/* Why We Exist */}
            <div className="bg-muted/50 p-6 rounded-xl border border-border">
              <div className="flex items-start gap-3 mb-3">
                <div className="bg-secondary/20 p-2 rounded-lg">
                  <Target className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-xl md:text-2xl text-primary">Why We Exist</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                Today, many products look similar and lack meaning, while traditional crafts are slowly fading. 
                Ancestral Aura bridges this gap by merging ancient art with modern design, creating items that 
                are personal, thoughtful, and culturally meaningful.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}