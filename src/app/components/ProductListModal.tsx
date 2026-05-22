import { motion, AnimatePresence } from "motion/react";
import { X, ArrowLeft, ShoppingCart, Heart } from "lucide-react";
import { Button } from "./Button";
import { Badge } from "./Badge";
import { formatPriceTnd } from "../utils/currency";
import { ShopProduct } from "../types/shop";

interface ProductListModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBack: () => void;
  title: string;
  products: ShopProduct[];
  onAddToCart?: (product: ShopProduct) => void;
  onToggleFavorite?: (product: ShopProduct) => void;
  favoriteIds?: number[];
}

export const ProductListModal = ({ isOpen, onClose, onBack, title, products, onAddToCart, onToggleFavorite, favoriteIds = [] }: ProductListModalProps) => {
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
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-6xl max-h-[85vh] bg-background rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-border bg-gradient-to-r from-[var(--beauty-rose-light)] to-[var(--beauty-beige)]">
              <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-2 hover:bg-white/50 rounded-full transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h2 className="text-2xl font-bold">{title}</h2>
                  <p className="text-sm text-muted-foreground">{products.length} produits disponibles</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/50 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[calc(85vh-88px)] p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
                  >
                    <div className="relative aspect-square bg-gradient-to-br from-[var(--beauty-rose-light)] to-[var(--beauty-beige)] flex items-center justify-center">
                      <span className="text-6xl font-bold text-[var(--beauty-gold)] opacity-20">{product.brand[0]}</span>

                      <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {product.isNew && <Badge variant="default">Nouveau</Badge>}
                        {product.isBestSeller && <Badge className="bg-[var(--beauty-gold)] text-white">Best Seller</Badge>}
                        {product.discount && <Badge variant="destructive">-{product.discount}%</Badge>}
                      </div>

                      <button
                        onClick={() => onToggleFavorite?.(product)}
                        className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Heart className={`w-4 h-4 ${favoriteIds.includes(product.id) ? "fill-red-500 text-red-500" : ""}`} />
                      </button>
                    </div>

                    <div className="p-4 space-y-3">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.brand}</p>
                        <h3 className="font-semibold text-base mt-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-medium">{product.rating}</span>
                          <span className="text-[var(--beauty-gold)]">★</span>
                        </div>
                        <span className="text-xs text-muted-foreground">({product.reviews} avis)</span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div>
                          <span className="text-lg font-bold">{formatPriceTnd(product.price)}</span>
                          {product.originalPrice && <span className="text-sm text-muted-foreground line-through ml-2">{formatPriceTnd(product.originalPrice)}</span>}
                        </div>
                      </div>

                      <Button size="sm" className="w-full" onClick={() => onAddToCart?.(product)}>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Ajouter
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
