import { motion } from "motion/react";
import { Truck, Shield, Award, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Livraison Offerte",
    description: "Dès 170 TND d'achat, partout en Tunisie"
  },
  {
    icon: Shield,
    title: "Paiement Sécurisé",
    description: "Vos données sont protégées"
  },
  {
    icon: Award,
    title: "Qualité Premium",
    description: "Produits certifiés et authentiques"
  },
  {
    icon: HeadphonesIcon,
    title: "Support 7j/7",
    description: "Une équipe à votre écoute"
  }
];

export const FeaturesSection = () => {
  return (
    <section className="py-16 bg-[var(--beauty-beige)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                  <Icon className="w-8 h-8 text-[var(--beauty-gold)]" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
