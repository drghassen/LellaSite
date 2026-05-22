import { motion } from "motion/react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { formatPriceTnd } from "../utils/currency";
import { ShopProduct } from "../types/shop";

interface ProductCardProps extends ShopProduct {
  onAddToCart?: (product: ShopProduct) => void;
  onToggleFavorite?: (product: ShopProduct) => void;
  isFavorite?: boolean;
}

export const ProductCard = ({
  name,
  brand,
  price,
  originalPrice,
  rating,
  reviews,
  image,
  isNew,
  isBestSeller,
  discount,
  id,
  description,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false
}: ProductCardProps) => {
  const product: ShopProduct = {
    id,
    name,
    brand,
    price,
    originalPrice,
    rating,
    reviews,
    image,
    isNew,
    isBestSeller,
    discount,
    description
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card hover className="group">
        <div className="relative aspect-square bg-muted overflow-hidden">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[var(--beauty-rose-light)] to-[var(--beauty-beige)]">
              <span className="text-4xl font-bold text-[var(--beauty-gold)] opacity-30">{brand[0]}</span>
            </div>
          )}

          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isNew && <Badge variant="default">Nouveau</Badge>}
            {isBestSeller && <Badge className="bg-[var(--beauty-gold)] text-white">Best Seller</Badge>}
            {discount && <Badge variant="destructive">-{discount}%</Badge>}
          </div>

          <button
            onClick={() => onToggleFavorite?.(product)}
            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[var(--beauty-rose)]"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="sm" className="w-full bg-white text-black hover:bg-[var(--beauty-rose)]" onClick={() => onAddToCart?.(product)}>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Ajouter au panier
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground uppercase tracking-wide">{brand}</p>
              <h3 className="font-medium text-foreground line-clamp-2 mt-1">{name}</h3>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-[var(--beauty-gold)] text-[var(--beauty-gold)]" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">({reviews})</span>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <span className="text-lg font-bold text-foreground">{formatPriceTnd(price)}</span>
            {originalPrice && <span className="text-sm text-muted-foreground line-through">{formatPriceTnd(originalPrice)}</span>}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
