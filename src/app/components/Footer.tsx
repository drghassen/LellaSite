import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "./Button";
import { Input } from "./Input";

export const Footer = () => {
  return (
    <footer className="bg-[var(--beauty-black)] text-white">
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Restez informée</h3>
              <p className="text-white/70">
                Inscrivez-vous à notre newsletter et recevez 10% de réduction sur votre première commande
              </p>
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <Input
                  type="email"
                  placeholder="Votre adresse email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
              </div>
              <Button className="bg-[var(--beauty-gold)] hover:bg-[var(--beauty-gold)]/90 text-black">
                S'inscrire
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">
              <span className="text-[var(--beauty-gold)]">LELLA</span>
            </h2>
            <p className="text-white/70 mb-6 max-w-sm">
              Votre destination beauté premium. Des produits de qualité pour révéler votre éclat naturel.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[var(--beauty-gold)] rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[var(--beauty-gold)] rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[var(--beauty-gold)] rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[var(--beauty-gold)] rounded-full flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Boutique</h4>
            <ul className="space-y-3 text-white/70">
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Nouveautés</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Maquillage</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Soins</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Parfums</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Coffrets</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-3 text-white/70">
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Livraison</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Retours</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Guide des tailles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Informations</h4>
            <ul className="space-y-3 text-white/70">
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">À propos</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Conditions</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Cookies</a></li>
              <li><a href="#" className="hover:text-[var(--beauty-gold)] transition-colors">Mentions légales</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">© 2026 LELLA. Tous droits réservés.</p>
            <div className="flex items-center gap-4 text-sm text-white/50">
              <span>Paiement sécurisé</span>
              <div className="flex gap-2">
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-bold">VISA</div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-bold">MC</div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-bold">PP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
