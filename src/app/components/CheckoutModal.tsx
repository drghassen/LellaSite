import { AnimatePresence, motion } from "motion/react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Button } from "./Button";
import { formatPriceTnd } from "../utils/currency";
import { CartItem } from "../types/shop";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onIncrease: (productId: number) => void;
  onDecrease: (productId: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
}

export const CheckoutModal = ({
  isOpen,
  onClose,
  items,
  onIncrease,
  onDecrease,
  onRemove,
  onClear
}: CheckoutModalProps) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("cod");

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!items.length) return;

    const orderSummary = `Commande confirmée pour ${firstName} ${lastName} (${phone}), région: ${region}, paiement: ${paymentMethod === "online" ? "En ligne" : "Cash on delivery"}. Total: ${formatPriceTnd(total)}`;
    window.alert(orderSummary);
    onClear();
    onClose();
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
            className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[60]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed z-[61] top-8 left-1/2 -translate-x-1/2 w-[96%] max-w-4xl max-h-[88vh] overflow-hidden rounded-2xl border border-white/40 bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between p-5 border-b border-border bg-gradient-to-r from-violet-100 to-fuchsia-100">
              <h2 className="text-xl font-bold">Panier et livraison</h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-white/50 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-0 max-h-[calc(88vh-76px)] overflow-y-auto">
              <div className="p-5 border-r border-border">
                <h3 className="font-semibold mb-4">Produits sélectionnés</h3>
                {!items.length && <p className="text-sm text-muted-foreground">Votre panier est vide.</p>}
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.product.id} className="rounded-xl border border-border p-3">
                      <p className="font-medium text-sm">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground mb-3">{item.product.brand}</p>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onDecrease(item.product.id)}
                            className="p-1.5 rounded-md border border-border hover:bg-muted"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="min-w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onIncrease(item.product.id)}
                            className="p-1.5 rounded-md border border-border hover:bg-muted"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-semibold">{formatPriceTnd(item.product.price * item.quantity)}</span>
                          <button onClick={() => onRemove(item.product.id)} className="text-red-500 hover:text-red-600">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-lg font-bold text-[var(--beauty-gold)]">{formatPriceTnd(total)}</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                <h3 className="font-semibold">Informations client</h3>
                <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Nom" className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2" />
                <input required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Prénom" className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2" />
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Numéro téléphone" className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2" />
                <input required value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Région (livraison)" className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2" />

                <div className="rounded-xl border border-border p-3 space-y-2">
                  <p className="font-medium text-sm">Mode de paiement</p>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="payment" checked={paymentMethod === "online"} onChange={() => setPaymentMethod("online")} />
                    Paiement en ligne
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="payment" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                    Cash on delivery
                  </label>
                </div>

                <Button type="submit" className="w-full" disabled={!items.length}>Confirmer la commande</Button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

