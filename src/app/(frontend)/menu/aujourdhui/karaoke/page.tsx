import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'

import liste from '@/frontend/data/karaoke-20261218.json'
import KaraokeListe from './KaraokeListe'
import s from '../menu-vivant.module.css'

// La liste des chansons du karaoké de domlebo, accessible depuis le QR (labrassee.cafe/karaoke).
// 20/11/2026 : première liste (Cédric 18 h 29). 18/12/2026 : Méga super karaoké des Fêtes, liste combinée de Dom
// (courriel du 10/12) ; Noël et nouveautés = ses titres en gras. Recopiées telles quelles ; rien n'est réécrit.
export const metadata: Metadata = {
  title: 'Méga super karaoké des Fêtes — La Brassée',
  description: 'La liste des chansons du Méga super karaoké 100 % franco des Fêtes.',
  robots: { index: false, follow: false },
}

export default function KaraokePage() {
  return (
    <main className={s.page}>
      <header className={s.entete}>
        <h1 className={s.titre}>🎄 Méga super karaoké des Fêtes</h1>
        <p className={s.maj}>Le vendredi 18 décembre 2026 · 100 % franco</p>
      </header>
      <KaraokeListe sections={liste.sections} noel={liste.noel} />
      <p className={s.pied}>
        <Link href="/menu/aujourdhui">← Voir le menu</Link>
      </p>
    </main>
  )
}
