import { productsData } from "./products";

export const categoriesData = {
  Maquillage: [
    {
      name: "Teint",
      products: productsData["Teint"] || []
    },
    {
      name: "Yeux",
      products: productsData["Yeux"] || []
    },
    {
      name: "Lèvres",
      products: productsData["Lèvres"] || []
    }
  ],
  Soins: [
    {
      name: "Visage",
      products: productsData["Visage"] || []
    },
    {
      name: "Yeux & Lèvres",
      products: productsData["Yeux & Lèvres"] || []
    },
    {
      name: "Corps",
      products: productsData["Corps"] || []
    }
  ],
  Parfums: [
    {
      name: "Femme",
      products: productsData["Femme"] || []
    },
    {
      name: "Homme",
      products: productsData["Homme"] || []
    },
    {
      name: "Unisexe",
      products: productsData["Unisexe"] || []
    }
  ],
  "Bien-être": [
    {
      name: "Coffrets Soins",
      products: productsData["Coffrets Soins"] || []
    },
    {
      name: "Coffrets Maquillage",
      products: productsData["Coffrets Maquillage"] || []
    },
    {
      name: "Coffrets Parfums",
      products: productsData["Coffrets Parfums"] || []
    },
    {
      name: "Marques Premium",
      products: productsData["Premium"] || []
    },
    {
      name: "Marques Tendance",
      products: productsData["Tendance"] || []
    },
    {
      name: "Marques Nouveautés",
      products: productsData["Nouveautés"] || []
    }
  ]
};
