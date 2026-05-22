import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Droplet, Wind, Gift, Gem } from "lucide-react";
import { CategoryModal } from "./CategoryModal";
import { categoriesData } from "../data/categories";
import { ShopProduct } from "../types/shop";

const categories = [
  { name: "Maquillage", modalCategory: "Maquillage", description: "Sublimez votre beauté", icon: Sparkles, color: "from-violet-100 to-fuchsia-100", textColor: "text-violet-700" },
  { name: "Soin", modalCategory: "Soins", description: "Prenez soin de votre peau", icon: Droplet, color: "from-indigo-100 to-violet-100", textColor: "text-indigo-700" },
  { name: "Parfum", modalCategory: "Parfums", description: "Trouvez votre signature", icon: Wind, color: "from-purple-100 to-violet-200", textColor: "text-purple-700" },
  { name: "Coffret", modalCategory: "Bien-être", description: "Idées cadeaux et routines premium", icon: Gift, color: "from-fuchsia-100 to-violet-100", textColor: "text-fuchsia-700" },
  { name: "Marque", modalCategory: "Bien-être", description: "Sélection des marques iconiques", icon: Gem, color: "from-violet-100 to-purple-200", textColor: "text-violet-700" }
];

interface CategoriesSectionProps {
  onAddToCart: (product: ShopProduct) => void;
  onToggleFavorite: (product: ShopProduct) => void;
  favoriteIds: number[];
}

export const CategoriesSection = ({ onAddToCart, onToggleFavorite, favoriteIds }: CategoriesSectionProps) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section className="py-20 bg-gradient-to-b from-[var(--beauty-beige)] to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Explorez nos catégories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Découvrez une navigation claire entre maquillage, soin, parfum, coffret et marque.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.name}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => setActiveCategory(category.modalCategory)}
                className="cursor-pointer text-left"
              >
                <div className={`relative p-6 rounded-2xl bg-gradient-to-br ${category.color} overflow-hidden group h-full`}>
                  <div className="relative z-10">
                    <div className={`w-14 h-14 ${category.textColor} bg-white rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                    <p className="text-sm text-foreground/70">{category.description}</p>
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/30 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {activeCategory && categoriesData[activeCategory as keyof typeof categoriesData] && (
        <CategoryModal
          isOpen={!!activeCategory}
          onClose={() => setActiveCategory(null)}
          category={activeCategory}
          subCategories={categoriesData[activeCategory as keyof typeof categoriesData]}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
          favoriteIds={favoriteIds}
        />
      )}
    </section>
  );
};
