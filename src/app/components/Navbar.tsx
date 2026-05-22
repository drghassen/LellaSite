import { useState } from "react";
import { Search, ShoppingCart, Heart, User, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CategoryModal } from "./CategoryModal";
import { categoriesData } from "../data/categories";
import { ShopProduct } from "../types/shop";

interface NavbarProps {
  cartCount: number;
  favoriteCount: number;
  onOpenCart: () => void;
  onOpenAllProducts: () => void;
  onAddToCart?: (product: ShopProduct) => void;
  onToggleFavorite?: (product: ShopProduct) => void;
  favoriteIds?: number[];
}

export const Navbar = ({ cartCount, favoriteCount, onOpenCart, onOpenAllProducts, onAddToCart, onToggleFavorite, favoriteIds = [] }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const navLinks = [
    { name: "Nouveautés", href: "#new", hasModal: false },
    { name: "Maquillage", hasModal: true, modalCategory: "Maquillage" },
    { name: "Soins", hasModal: true, modalCategory: "Soins" },
    { name: "Parfums", hasModal: true, modalCategory: "Parfums" },
    { name: "Coffrets", hasModal: true, modalCategory: "Bien-être" },
    { name: "Marques", hasModal: true, modalCategory: "Bien-être" }
  ];

  const handleCategoryClick = (link: { hasModal: boolean; href?: string; modalCategory?: string }) => {
    if (link.hasModal && link.modalCategory) {
      setActiveCategory(link.modalCategory);
      setIsMenuOpen(false);
      return;
    }

    if (link.href) {
      window.location.hash = link.href;
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border shadow-sm">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(127,0,255,0.14),_transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold tracking-tight">
              <span className="text-[var(--beauty-gold)]">LELLA</span>
            </motion.h1>
          </div>

          <div className="hidden lg:flex items-center space-x-2 bg-white/60 px-3 py-2 rounded-full border border-[var(--beauty-rose-dark)]/50 shadow-sm">
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => handleCategoryClick(link)} className="text-sm font-medium text-foreground/80 hover:text-white hover:bg-primary px-4 py-2 rounded-full transition-colors">
                {link.name}
              </button>
            ))}
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Rechercher un produit, une marque..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/70 rounded-full text-sm border border-transparent focus:border-[var(--beauty-gold)] focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button onClick={onOpenAllProducts} className="hidden xl:inline-flex px-4 py-2 rounded-full bg-primary text-white text-sm font-medium hover:opacity-90 transition-opacity">Voir tous les produits</button>

            <button className="p-2 hover:bg-muted rounded-full transition-colors relative">
              <Heart className="w-5 h-5" />
              {favoriteCount > 0 && <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">{favoriteCount}</span>}
            </button>
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button onClick={onOpenCart} className="p-2 hover:bg-muted rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">{cartCount}</span>}
            </button>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 hover:bg-muted rounded-full transition-colors">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="md:hidden pb-4 space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input type="text" placeholder="Rechercher..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-muted rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <button onClick={onOpenAllProducts} className="w-full px-4 py-2 rounded-full bg-primary text-white text-sm font-medium">Voir tous les produits</button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden border-t border-border bg-background">
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <button key={link.name} onClick={() => handleCategoryClick(link)} className="w-full text-left block px-4 py-3 text-base font-medium hover:bg-muted rounded-lg transition-colors">
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
    </nav>
  );
};
