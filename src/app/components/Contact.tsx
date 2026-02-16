import React from 'react';
import { motion } from 'motion/react';
import { Mail, Send } from 'lucide-react';
import { Button } from './ui/button';

export function Contact() {
  const contacts = [
    {
      name: "Khushi",
      email: "khushigadhia@appleglobal.in"
    },
    {
      name: "Dhriya",
      email: "dhriyapatel@appleglobal.in"
    },
    {
      name: "Shrihan",
      email: "shrihanbhargava@appleglobal.in"
    },
    {
      name: "Atharva",
      email: "atharvasolanki@appleglobal.in"
    }
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl mb-4 text-primary" style={{ fontFamily: '"Playfair Display", serif' }}>
            Contact Us
          </h2>
          <p className="text-lg text-muted-foreground mb-4">
            Have questions? We'd love to hear from you
          </p>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {contacts.map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all shadow-md hover:shadow-lg group"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="mb-1 text-primary">{contact.name}</h3>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-8 md:p-12 rounded-2xl border border-primary/20">
              <h3 className="text-2xl md:text-3xl mb-4 text-primary">
                Let's Bring Heritage Home Together
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                Whether you're interested in our products, collaborations, or just want to learn more 
                about our mission, we're here to connect.
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground group shadow-lg"
                onClick={() => window.location.href = 'mailto:khushigadhia@appleglobal.in'}
              >
                <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}