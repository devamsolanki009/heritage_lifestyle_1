import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, IndianRupee } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import tracletImg from "../../assets/traclet.jpeg";
import ResinBrew from "../../assets/ResinBrew.jpeg";
import bookmark from "../../assets/bookmark.jpeg";

export function Products() {
  const products = [
    {
      name: "Traclet",
      description: "Elegant heritage-inspired trays perfect for jewelry and small keepsakes.",
      price: 120,
      image: tracletImg
    },
    {
      name: "ResinBrew (Coasters)",
      description: "Artistic coasters designed for desks and coffee tables.",
      price: 230,
      image: ResinBrew
    },
    {
      name: "Lippan Lantern",
      description: "A modern lantern inspired by traditional Lippan art.",
      price: 120,
      image: "https://images.unsplash.com/photo-1762660344752-81b12cff3be4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW50ZXJuJTIwdHJhZGl0aW9uYWwlMjBkZWNvcmF0aXZlfGVufDF8fHx8MTc3MDczNzEyNHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Ecomarks (Bookmarks)",
      description: "Eco-friendly heritage bookmarks for everyday readers.",
      price: 50,
      image: bookmark
    }
  ];

  return (
    <section id="products" className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl mb-4 text-primary" style={{ fontFamily: '"Playfair Display", serif' }}>
            Our Products
          </h2>
          <p className="text-lg text-muted-foreground mb-4">
            Heritage art reimagined for modern living
          </p>
          <div className="w-16 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden aspect-square">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="text-xl mb-2 text-primary">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed h-12">
                  {product.description}
                </p>
                
                {/* Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-2xl text-primary">
                    <IndianRupee className="w-5 h-5" />
                    <span>{product.price}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-primary hover:text-primary-foreground hover:bg-primary"
                  >
                    <ShoppingBag className="w-4 h-4 mr-1" />
                    View
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground italic">
            All products are handcrafted with love and come with a QR code revealing their heritage story.
          </p>
        </motion.div>
      </div>
    </section>
  );
}