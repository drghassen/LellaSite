import { motion } from "motion/react";
import { Button } from "./Button";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_10%_20%,rgba(127,0,255,0.18),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(236,72,153,0.16),transparent_32%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 border border-violet-200 rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 text-[var(--beauty-gold)]" />
              <span className="text-sm font-medium">Collection Printemps 2026</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Révélez votre
              <span className="block text-[var(--beauty-gold)] mt-2">Beauté Naturelle</span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/80 max-w-xl">
              Découvrez notre collection exclusive de produits de beauté premium, soigneusement sélectionnés pour sublimer votre peau.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="shadow-lg">Découvrir la collection</Button>
              <Button size="lg" variant="outline" className="bg-white/80">Nos nouveautés</Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div><div className="text-3xl font-bold text-[var(--beauty-gold)]">500+</div><div className="text-sm text-foreground/60">Produits</div></div>
              <div className="w-px h-12 bg-border"></div>
              <div><div className="text-3xl font-bold text-[var(--beauty-gold)]">50+</div><div className="text-sm text-foreground/60">Marques</div></div>
              <div className="w-px h-12 bg-border"></div>
              <div><div className="text-3xl font-bold text-[var(--beauty-gold)]">10k+</div><div className="text-sm text-foreground/60">Clients</div></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border border-violet-200/60 bg-white/70 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-200/40 via-fuchsia-200/20 to-white" />
              <div className="relative z-10 flex items-center justify-center h-full">
                <div className="text-center space-y-4 p-8">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[var(--beauty-gold)] to-fuchsia-500 rounded-full flex items-center justify-center shadow-xl">
                    <Sparkles className="w-16 h-16 text-white" />
                  </div>
                  <p className="text-2xl font-semibold">Luxe & Élégance</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
