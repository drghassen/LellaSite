import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { Card } from "./Card";

const testimonials = [
  {
    name: "Amina Ben Youssef",
    location: "Tunis",
    rating: 5,
    text: "Des produits exceptionnels. Ma peau est plus lumineuse et la livraison a été très rapide.",
    product: "Sérum Vitamine C"
  },
  {
    name: "Ons Trabelsi",
    location: "Sfax",
    rating: 5,
    text: "Qualité premium et service professionnel. L'expérience d'achat est fluide du début à la fin.",
    product: "Crème Hydratante"
  },
  {
    name: "Marwa Gharbi",
    location: "Sousse",
    rating: 5,
    text: "Très satisfaite des résultats après deux semaines. Les conseils produits sont pertinents.",
    product: "Masque Purifiant"
  },
  {
    name: "Ines Chaabane",
    location: "Nabeul",
    rating: 5,
    text: "Excellente boutique beauté, prix cohérents et produits authentiques. Je recommande vivement.",
    product: "Huile Précieuse"
  }
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-[var(--beauty-rose-light)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Ce que disent nos clientes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Plus de 10 000 clientes satisfaites nous font confiance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full p-6 relative">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-[var(--beauty-rose)] opacity-20" />

                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[var(--beauty-gold)] text-[var(--beauty-gold)]" />
                  ))}
                </div>

                <p className="text-foreground/80 mb-6 text-sm leading-relaxed">"{testimonial.text}"</p>

                <div className="mt-auto">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  <p className="text-xs text-[var(--beauty-gold)] mt-2">Achat vérifié: {testimonial.product}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
