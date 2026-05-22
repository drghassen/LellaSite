export const productsData: Record<string, any[]> = {
  // MAQUILLAGE - TEINT
  "Teint": [
    { id: 1, name: "Fond de Teint Liquide Longue Tenue", brand: "RADIANCE", price: 42.90, originalPrice: 54.90, rating: 4.8, reviews: 342, isNew: true, discount: 22, description: "Couvrance modulable, fini naturel, tient 24h" },
    { id: 2, name: "Fond de Teint Cushion Éclat", brand: "LUMIÈRE", price: 38.90, rating: 4.9, reviews: 567, isBestSeller: true, description: "Hydratant et léger, SPF 30, effet bonne mine" },
    { id: 3, name: "Correcteur Anti-Cernes HD", brand: "PURE", price: 24.90, rating: 4.7, reviews: 234, description: "Anti-fatigue, haute couvrance, ne marque pas" },
    { id: 4, name: "Poudre Libre Matifiante", brand: "SOFT", price: 29.90, originalPrice: 35.90, rating: 4.6, reviews: 445, discount: 17, description: "Contrôle la brillance, fixe le maquillage" },
    { id: 5, name: "Highlighter Liquide Rose Gold", brand: "LUXE", price: 32.90, rating: 4.9, reviews: 289, isBestSeller: true, description: "Éclat intense, effet rosé lumineux" },
    { id: 6, name: "Blush Crème Multi-Usage", brand: "GLOW", price: 26.90, rating: 4.8, reviews: 198, isNew: true, description: "Texture fondante, fini naturel et frais" }
  ],

  // MAQUILLAGE - YEUX
  "Yeux": [
    { id: 7, name: "Mascara Volume XXL Noir Intense", brand: "RADIANCE", price: 22.90, rating: 4.9, reviews: 892, isBestSeller: true, description: "Volume spectaculaire, brosse courbée" },
    { id: 8, name: "Eyeliner Feutre Ultra Précis", brand: "PURE", price: 16.90, rating: 4.7, reviews: 456, description: "Tracé parfait, tenue waterproof" },
    { id: 9, name: "Palette Fards à Paupières Nude", brand: "ESSENCE", price: 44.90, originalPrice: 59.90, rating: 4.8, reviews: 678, discount: 25, isNew: true, description: "12 teintes mates et nacrées" },
    { id: 10, name: "Gel Sourcils Longue Tenue", brand: "SOFT", price: 18.90, rating: 4.6, reviews: 234, description: "Fixation forte, tenue 24h" },
    { id: 11, name: "Crayon Yeux Kajal Intense", brand: "LUXE", price: 14.90, rating: 4.8, reviews: 367, description: "Texture crémeuse, glisse facilement" },
    { id: 12, name: "Base Paupières Perfectrice", brand: "LUMIÈRE", price: 19.90, rating: 4.7, reviews: 289, description: "Intensifie les couleurs, tenue prolongée" }
  ],

  // MAQUILLAGE - LÈVRES
  "Lèvres": [
    { id: 13, name: "Rouge à Lèvres Mat Velours", brand: "LUXE", price: 24.90, rating: 4.9, reviews: 1243, isBestSeller: true, description: "Fini mat confortable, pigmentation intense" },
    { id: 14, name: "Gloss Volumateur Brillance", brand: "GLOW", price: 18.90, rating: 4.7, reviews: 567, description: "Effet repulpant, brillance miroir" },
    { id: 15, name: "Crayon Contour Lèvres Nude", brand: "RADIANCE", price: 15.90, rating: 4.6, reviews: 345, description: "Trace précise, texture douce" },
    { id: 16, name: "Baume Teinté Rose Gold SPF15", brand: "SOFT", price: 12.90, rating: 4.8, reviews: 789, isNew: true, description: "Hydratation intense, touche de couleur" },
    { id: 17, name: "Lip Tint Longue Tenue", brand: "PURE", price: 19.90, originalPrice: 24.90, rating: 4.7, reviews: 456, discount: 20, description: "Couleur qui dure, léger comme l'eau" },
    { id: 18, name: "Huile à Lèvres Nourrissante", brand: "ESSENCE", price: 16.90, rating: 4.9, reviews: 234, description: "Réparation intense, brillance naturelle" }
  ],

  // SOINS - VISAGE
  "Visage": [
    { id: 19, name: "Nettoyant Doux Micellaire", brand: "PURE", price: 22.90, rating: 4.8, reviews: 892, isBestSeller: true, description: "Nettoie en douceur, peaux sensibles" },
    { id: 20, name: "Sérum Vitamine C Éclat", brand: "RADIANCE", price: 54.90, originalPrice: 69.90, rating: 4.9, reviews: 1456, discount: 22, isNew: true, description: "Anti-taches, éclat immédiat, antioxydant" },
    { id: 21, name: "Crème Hydratante Acide Hyaluronique", brand: "LUMIÈRE", price: 39.90, rating: 4.8, reviews: 2341, isBestSeller: true, description: "Hydratation 72h, repulpe la peau" },
    { id: 22, name: "Masque Argile Purifiant", brand: "SOFT", price: 28.90, rating: 4.7, reviews: 567, description: "Détoxifie, resserre les pores" },
    { id: 23, name: "Gommage Enzymatique Doux", brand: "ESSENCE", price: 32.90, rating: 4.6, reviews: 345, description: "Exfoliation douce, grain de peau affiné" },
    { id: 24, name: "Lotion Tonique Hydratante", brand: "AURA", price: 26.90, rating: 4.8, reviews: 678, isNew: true, description: "Équilibre le pH, prépare la peau" }
  ],

  // SOINS - YEUX & LÈVRES
  "Yeux & Lèvres": [
    { id: 25, name: "Crème Contour Yeux Anti-Âge", brand: "LUMIÈRE", price: 44.90, rating: 4.9, reviews: 789, isBestSeller: true, description: "Réduit rides et cernes, effet liftant" },
    { id: 26, name: "Sérum Lèvres Repulpant", brand: "LUXE", price: 29.90, rating: 4.7, reviews: 234, description: "Effet volume naturel, hydrate" },
    { id: 27, name: "Patches Yeux Or 24K", brand: "DIVINE", price: 34.90, originalPrice: 44.90, rating: 4.8, reviews: 456, discount: 22, description: "Anti-poches, éclat instantané" },
    { id: 28, name: "Démaquillant Yeux Biphasé", brand: "PURE", price: 18.90, rating: 4.8, reviews: 1234, description: "Waterproof, respecte les cils" },
    { id: 29, name: "Baume Lèvres Réparateur Nuit", brand: "SOFT", price: 16.90, rating: 4.9, reviews: 567, isNew: true, description: "Réparation intense, lèvres douces" }
  ],

  // SOINS - CORPS
  "Corps": [
    { id: 30, name: "Lait Corps Hydratant Parfumé", brand: "ESSENCE", price: 28.90, rating: 4.8, reviews: 892, description: "Hydratation 48h, parfum délicat" },
    { id: 31, name: "Huile Sèche Scintillante", brand: "GLOW", price: 34.90, originalPrice: 42.90, rating: 4.9, reviews: 456, discount: 19, isBestSeller: true, description: "Nourrit et sublime, paillettes dorées" },
    { id: 32, name: "Gommage Corps Sucre & Miel", brand: "PURE", price: 32.90, rating: 4.7, reviews: 345, description: "Exfolie en douceur, peau satinée" },
    { id: 33, name: "Crème Mains Anti-Âge", brand: "LUMIÈRE", price: 16.90, rating: 4.8, reviews: 678, description: "Anti-taches, non grasse" },
    { id: 34, name: "Masque Pieds Réparateur", brand: "SOFT", price: 19.90, rating: 4.6, reviews: 234, isNew: true, description: "Pieds doux et réparés" }
  ],

  // PARFUMS - FEMME
  "Femme": [
    { id: 35, name: "Eau de Parfum Rose Oud", brand: "ESSENCE", price: 89.90, rating: 4.9, reviews: 567, isBestSeller: true, description: "Notes florales et boisées, 50ml" },
    { id: 36, name: "Eau de Toilette Fleur de Cerisier", brand: "BLOOM", price: 54.90, rating: 4.8, reviews: 892, description: "Fraîche et fruitée, 100ml" },
    { id: 37, name: "Parfum Oriental Ambre & Vanille", brand: "DIVINE", price: 124.90, originalPrice: 149.90, rating: 4.9, reviews: 345, discount: 17, description: "Sensuel et envoûtant, 75ml" },
    { id: 38, name: "Eau Fraîche Agrumes & Jasmin", brand: "AURA", price: 64.90, rating: 4.7, reviews: 234, isNew: true, description: "Légère et pétillante, 100ml" },
    { id: 39, name: "Parfum Fruité Pêche & Pivoine", brand: "BLOOM", price: 79.90, rating: 4.8, reviews: 456, description: "Gourmand et fleuri, 50ml" }
  ],

  // PARFUMS - HOMME
  "Homme": [
    { id: 40, name: "Eau de Parfum Bois de Cèdre", brand: "ESSENCE", price: 84.90, rating: 4.8, reviews: 678, isBestSeller: true, description: "Masculin et élégant, 75ml" },
    { id: 41, name: "Eau de Toilette Fraîcheur Marine", brand: "AURA", price: 52.90, rating: 4.7, reviews: 345, description: "Aquatique et vivifiant, 100ml" },
    { id: 42, name: "Parfum Boisé Cuir & Tabac", brand: "DIVINE", price: 94.90, originalPrice: 119.90, rating: 4.9, reviews: 234, discount: 21, description: "Intense et raffiné, 50ml" },
    { id: 43, name: "Cologne Citrus Vétiver", brand: "NOVA", price: 64.90, rating: 4.6, reviews: 456, isNew: true, description: "Énergisant et frais, 100ml" }
  ],

  // PARFUMS - UNISEXE
  "Unisexe": [
    { id: 44, name: "Parfum Unisexe Musc Blanc", brand: "ESSENCE", price: 99.90, rating: 4.9, reviews: 567, isBestSeller: true, description: "Doux et enveloppant, 75ml" },
    { id: 45, name: "Brume Corporelle Fleur d'Oranger", brand: "BLOOM", price: 34.90, rating: 4.8, reviews: 892, description: "Légère et rafraîchissante, 200ml" },
    { id: 46, name: "Huile Parfumée Ambre Gris", brand: "LUXE", price: 44.90, rating: 4.7, reviews: 234, description: "Concentré et luxueux, 30ml" }
  ],

  // COFFRETS - SOINS
  "Coffrets Soins": [
    { id: 47, name: "Coffret Hydratation Intense", brand: "LUMIÈRE", price: 89.90, rating: 4.9, reviews: 456, isBestSeller: true, description: "Crème + sérum + masque hydratant" },
    { id: 48, name: "Coffret Anti-Âge Premium", brand: "DIVINE", price: 129.90, originalPrice: 169.90, rating: 4.8, reviews: 234, discount: 24, description: "Routine complète anti-rides" },
    { id: 49, name: "Coffret Éclat Vitamine C", brand: "RADIANCE", price: 79.90, rating: 4.7, reviews: 345, isNew: true, description: "Sérum + crème + nettoyant éclat" },
    { id: 50, name: "Coffret Purifiant Détox", brand: "PURE", price: 64.90, rating: 4.8, reviews: 567, description: "Masque + gommage + lotion purifiante" }
  ],

  // COFFRETS - MAQUILLAGE
  "Coffrets Maquillage": [
    { id: 51, name: "Palette Tout-en-Un Luxe", brand: "LUXE", price: 94.90, rating: 4.9, reviews: 892, isBestSeller: true, description: "Yeux + joues + lèvres, 30 teintes" },
    { id: 52, name: "Coffret Lèvres Mat Collection", brand: "RADIANCE", price: 54.90, rating: 4.8, reviews: 345, description: "5 rouges à lèvres + 1 crayon" },
    { id: 53, name: "Kit Teint Parfait Pro", brand: "LUMIÈRE", price: 84.90, originalPrice: 109.90, rating: 4.7, reviews: 234, discount: 23, description: "Fond de teint + poudre + blush" },
    { id: 54, name: "Collection Yeux Smoky", brand: "ESSENCE", price: 69.90, rating: 4.8, reviews: 456, description: "Palette + mascara + eyeliner" }
  ],

  // COFFRETS - PARFUMS
  "Coffrets Parfums": [
    { id: 55, name: "Trio Parfums Iconiques", brand: "ESSENCE", price: 149.90, rating: 4.9, reviews: 567, isBestSeller: true, description: "3 parfums 30ml + trousse luxe" },
    { id: 56, name: "Duo Parfum & Lotion Corps", brand: "BLOOM", price: 94.90, rating: 4.8, reviews: 234, description: "Parfum 50ml + lotion 200ml" },
    { id: 57, name: "Collection Miniatures Découverte", brand: "DIVINE", price: 59.90, rating: 4.7, reviews: 678, description: "6 miniatures 10ml, édition limitée" }
  ],

  // MARQUES - PREMIUM
  "Premium": [
    { id: 58, name: "Sérum Premium Or 24K", brand: "RADIANCE", price: 149.90, rating: 4.9, reviews: 234, isBestSeller: true, description: "Anti-âge luxe, pépites d'or" },
    { id: 59, name: "Crème Visage Caviar Noir", brand: "LUMIÈRE", price: 189.90, rating: 4.8, reviews: 156, description: "Régénération cellulaire, texture velours" },
    { id: 60, name: "Parfum Signature Oud Impérial", brand: "ESSENCE", price: 224.90, rating: 4.9, reviews: 89, description: "Haute parfumerie, flacon cristal" },
    { id: 61, name: "Masque Visage Diamant", brand: "PURE", price: 94.90, rating: 4.7, reviews: 178, description: "Éclat instantané, poudre de diamant" }
  ],

  // MARQUES - TENDANCE
  "Tendance": [
    { id: 62, name: "Gloss Holographique", brand: "SOFT", price: 24.90, rating: 4.8, reviews: 892, isNew: true, description: "Effet arc-en-ciel, brillance 3D" },
    { id: 63, name: "Palette Néon Electric", brand: "LUXE", price: 44.90, rating: 4.7, reviews: 567, description: "12 teintes fluos et vibrantes" },
    { id: 64, name: "Highlighter Liquide Multicolore", brand: "GLOW", price: 29.90, rating: 4.9, reviews: 1234, isBestSeller: true, description: "Change de couleur selon la lumière" },
    { id: 65, name: "Mascara Coloré Violet", brand: "DIVINE", price: 22.90, rating: 4.6, reviews: 345, description: "Volume intense, pigment vibrant" }
  ],

  // MARQUES - NOUVEAUTÉS
  "Nouveautés": [
    { id: 66, name: "Sérum Probiotique Nouvelle Génération", brand: "NOVA", price: 64.90, rating: 4.9, reviews: 234, isNew: true, description: "Renforce la barrière cutanée" },
    { id: 67, name: "Fond de Teint Adaptable AI", brand: "AURA", price: 54.90, rating: 4.8, reviews: 456, isNew: true, description: "S'adapte à votre carnation" },
    { id: 68, name: "Brume Florale Hydra-Boost", brand: "BLOOM", price: 34.90, rating: 4.7, reviews: 567, isNew: true, description: "Fixe le maquillage, hydrate 24h" }
  ]
};
