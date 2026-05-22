import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { productsData } from "../data/products";
import { formatPriceTnd } from "../utils/currency";

interface AllProductsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AllProductsModal = ({ isOpen, onClose }: AllProductsModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[60]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed z-[61] top-8 left-1/2 -translate-x-1/2 w-[96%] max-w-6xl max-h-[88vh] overflow-hidden rounded-2xl border border-white/40 bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between p-5 border-b border-border bg-gradient-to-r from-fuchsia-100 to-violet-100">
              <h2 className="text-xl font-bold">Tous les produits par catégorie</h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-white/50 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto max-h-[calc(88vh-76px)] space-y-6">
              {Object.entries(productsData).map(([category, products]) => (
                <div key={category} className="rounded-xl border border-border p-4">
                  <h3 className="font-bold text-[var(--beauty-gold)] mb-3">{category}</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {products.map((product) => (
                      <div key={product.id} className="rounded-lg bg-muted/40 p-3 border border-border/60">
                        <p className="font-medium text-sm line-clamp-2">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.brand}</p>
                        <p className="text-sm font-semibold mt-1">{formatPriceTnd(product.price)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
