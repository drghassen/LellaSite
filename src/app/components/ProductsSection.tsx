import { ProductCard } from "./ProductCard";
import { Button } from "./Button";
import { ArrowRight } from "lucide-react";
import { ShopProduct } from "../types/shop";

const products: ShopProduct[] = [
  { id: 1001, name: "Sérum Éclat Vitamine C", brand: "RADIANCE", price: 45.99, originalPrice: 59.99, rating: 4.8, reviews: 234, isNew: true, discount: 23, description: "Teint lumineux et anti-oxydant" },
  { id: 1002, name: "Crème Hydratante Luxe", brand: "LUMIÈRE", price: 89.99, rating: 4.9, reviews: 567, isBestSeller: true, description: "Hydratation intense 72h" },
  { id: 1003, name: "Masque Purifiant Argile", brand: "PURE", price: 32.99, originalPrice: 39.99, rating: 4.7, reviews: 189, discount: 18, description: "Purifie et resserre les pores" },
  { id: 1004, name: "Huile Précieuse Visage", brand: "ESSENCE", price: 67.99, rating: 4.9, reviews: 423, isBestSeller: true, description: "Nutrition premium" },
  { id: 1005, name: "Eau Micellaire Apaisante", brand: "SOFT", price: 24.99, rating: 4.6, reviews: 892, isNew: true, description: "Nettoyage doux" },
  { id: 1006, name: "Baume Lèvres Rose Gold", brand: "LUXE", price: 19.99, originalPrice: 24.99, rating: 4.8, reviews: 1243, discount: 20, description: "Soin et brillance" },
  { id: 1007, name: "Crème Contour des Yeux", brand: "RADIANCE", price: 54.99, rating: 4.7, reviews: 345, isBestSeller: true, description: "Anti-fatigue" },
  { id: 1008, name: "Gommage Doux Exfoliant", brand: "PURE", price: 29.99, rating: 4.8, reviews: 678, isNew: true, description: "Peau lisse et lumineuse" }
];

interface ProductsSectionProps {
  onAddToCart: (product: ShopProduct) => void;
  onToggleFavorite: (product: ShopProduct) => void;
  favoriteIds: number[];
  onOpenAllProducts: () => void;
}

export const ProductsSection = ({ onAddToCart, onToggleFavorite, favoriteIds, onOpenAllProducts }: ProductsSectionProps) => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-2">Nos Best-Sellers</h2>
            <p className="text-lg text-muted-foreground">Les produits préférés de nos clients</p>
          </div>
          <Button variant="ghost" className="hidden md:inline-flex" onClick={onOpenAllProducts}>
            Voir tout
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              isFavorite={favoriteIds.includes(product.id)}
            />
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="w-full sm:w-auto" onClick={onOpenAllProducts}>
            Voir tous les produits
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};
