import React from 'react';
import { motion } from 'motion/react';
import { User, Crown, Palette, TrendingUp, DollarSign } from 'lucide-react';

export function Team() {
  const team = [
    {
      name: "Khushi",
      role: "CEO",
      icon: Crown,
      color: "from-primary/20 to-primary/5"
    },
    {
      name: "Dhriya",
      role: "Product Designer",
      icon: Palette,
      color: "from-secondary/20 to-secondary/5"
    },
    {
      name: "Shrihan",
      role: "Finance Manager",
      icon: TrendingUp,
      color: "from-accent/20 to-accent/5"
    },
    {
      name: "Atharva",
      role: "Chief Finance Manager",
      icon: DollarSign,
      color: "from-primary/20 to-accent/10"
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
            The Think Tank
          </h2>
          <p className="text-lg text-muted-foreground mb-4">
            Meet the creative minds behind Ancestral Aura
          </p>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className={`bg-gradient-to-b ${member.color} p-6 rounded-2xl border border-border hover:border-primary/50 transition-all shadow-lg hover:shadow-xl text-center`}>
                {/* Icon Avatar */}
                <div className="bg-card w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform border-2 border-primary/20">
                  <member.icon className="w-10 h-10 text-primary" />
                </div>
                
                {/* Name */}
                <h3 className="text-xl mb-1 text-primary">{member.name}</h3>
                
                {/* Role */}
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto mt-12 text-center"
        >
          <p className="text-muted-foreground leading-relaxed">
            A passionate team of young entrepreneurs dedicated to preserving India's cultural heritage 
            while creating sustainable, modern products for the conscious consumer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}