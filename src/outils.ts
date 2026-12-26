const formateur = new Intl.NumberFormat("fr-SN", { style: "currency", currency: "XOF" });

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}

import type { Produit as ProduitTri, Tri } from "./types.ts";

export function trierProduits(produits: ProduitTri[], tri: Tri): ProduitTri[] {
  switch (tri) {
    case "aucun":
      return [...produits];
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) => a.nom.localeCompare(b.nom, "fr"));
  }
}

export function estTri(valeur: string): valeur is Tri {
  return ["aucun", "prix-croissant", "prix-decroissant", "nom"].includes(valeur);
}