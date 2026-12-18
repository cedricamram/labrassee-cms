import React from 'react'
import type { Metadata } from 'next'

import Menu from '@/frontend/pages/Menu'
import { MENU_BIERES } from '@/frontend/data/menu-texte'
import { getMenuVivant, prixFr, trouverPrixBiere } from '@/frontend/lib/menu-vivant'

export const metadata: Metadata = {
  title: 'Le menu — La Brassée',
  description:
    "Ce qu'on sert à La Brassée. Cafés, plats du jour, grilled cheese, scones maison, bières d'ici, vins, cocktails. Les prix incluent les taxes.",
}

// Le menu V2 lit `src/frontend/data/menu_v2.json` (statique, build-time) —
// pas de revalidate utile. Quand le menu bouge, on regénère le JSON via le
// pipeline menu_v2/build.py (côté Cédric) puis on copie le fichier dans le
// repo et on push.
// Les prix des bières viennent de la caisse (flux menu_vivant, TTC, relu chaque matin à 5 h 45) :
// on ne les recopie jamais à la main. Une bière que la caisse n'a pas : pas de prix.
export default async function MenuPage() {
  const vivant = await getMenuVivant()
  const prixBieres: Record<string, string> = {}
  for (const i of MENU_BIERES.fut.items) {
    const p = trouverPrixBiere(vivant?.prix_bieres?.fut, i.nom)
    if (p?.verre && p?.pinte) prixBieres[`fut:${i.nom}`] = `${prixFr(p.verre)} · ${prixFr(p.pinte)}`
  }
  for (const i of MENU_BIERES.canette.items) {
    const p = trouverPrixBiere(vivant?.prix_bieres?.canette, i.nom)
    if (p?.prix) prixBieres[`canette:${i.nom}`] = prixFr(p.prix)
  }
  for (const i of MENU_BIERES.sansAlcool.items) {
    const p = trouverPrixBiere(vivant?.prix_bieres?.sansalcool, `${i.detail} ${i.nom}`)
    if (p?.prix) prixBieres[`autre:${i.nom}`] = prixFr(p.prix)
  }
  return <Menu prixBieres={prixBieres} />
}
