import { motion, AnimatePresence } from "motion/react";
import { X, ChevronRight } from "lucide-react";
import { Button } from "./Button";
import { useState } from "react";
import { ProductListModal } from "./ProductListModal";
import { productsData } from "../data/products";
import { ShopProduct } from "../types/shop";

interface SubCategory {
  name: string;
  products: ShopProduct[];
}

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
  subCategories: SubCategory[];
  onAddToCart?: (product: ShopProduct) => void;
  onToggleFavorite?: (product: ShopProduct) => void;
  favoriteIds?: number[];
}

export const CategoryModal = ({ isOpen, onClose, category, subCategories, onAddToCart, onToggleFavorite, favoriteIds = [] }: CategoryModalProps) => {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);

  const handleBackToCategories = () => {
    setSelectedSubCategory(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-5xl max-h-[80vh] bg-background rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-border bg-muted/30">
              <h2 className="text-2xl font-bold">{category}</h2>
              <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[calc(80vh-88px)] p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subCategories.map((subCat, index) => (
                  <div key={index} className="space-y-3">
                    <h3 className="font-bold text-lg text-[var(--beauty-gold)] border-b border-border pb-2">{subCat.name}</h3>
                    <button
                      onClick={() => setSelectedSubCategory(subCat.name)}
                      className="w-full text-left group flex items-center justify-between hover:bg-muted p-3 rounded-lg transition-colors border border-transparent hover:border-[var(--beauty-gold)]"
                    >
                      <div>
                        <div className="text-sm font-medium group-hover:text-[var(--beauty-gold)] transition-colors">Voir tous les produits</div>
                        <div className="text-xs text-muted-foreground">{subCat.products.length} articles disponibles</div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[var(--beauty-gold)] group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-border bg-muted/30">
              <Button onClick={onClose} className="w-full">
                Voir tous les produits {category}
              </Button>
            </div>
          </motion.div>

          {selectedSubCategory && productsData[selectedSubCategory] && (
            <ProductListModal
              isOpen={!!selectedSubCategory}
              onClose={onClose}
              onBack={handleBackToCategories}
              title={selectedSubCategory}
              products={productsData[selectedSubCategory]}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              favoriteIds={favoriteIds}
            />
          )}
        </>
      )}
    </AnimatePresence>
  );
};
