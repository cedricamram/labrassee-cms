/**
 * Menu vivant — lit le menu publié (table public.menu_vivant).
 * Projet « Menu vivant par QR » (idée de Sébastien, GO Cédric 29/09/2026).
 *
 * v2 (Cédric, 29/09 21h33) : le contenu est le MENU PAPIER (menu_data.json, le fichier
 * même qui produit la carte imprimée) ; la caisse (Koomi, lecture seule) ne fait que
 * tenir les prix. Construit sur le Mac par ~/labrassee-scripts/bin/menu_v2/menu_vivant.py.
 */
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './surlascene-data'

export type Produit = {
  nom: string
  detail?: string
  format?: string
  etiquette?: string
  prix?: number[]
  prix_texte?: string
  /** Tableau à colonnes du papier : « Court ou allongé » 3,60 $ … */
  formats?: { libelle: string; ttc: number }[]
}
export type Section = {
  titre?: string
  sous_titre?: string
  produits?: Produit[]
  groupes?: { titre?: string; produits: Produit[] }[]
  jours?: { day?: string; vg?: string; viande?: string; text?: string }[]
  listes?: { titre: string; noms: string[] }[]
  encadres?: { titre?: string; texte?: string; prix?: string }[]
}
export type Page = { id: string; titre: string; sous_titre?: string; sections: Section[] }
export type CorrespondanceKoomi = { id: number; statut: string; nom: string }
export type Controle = {
  retrouves_en_caisse: number
  corriges: { produit: string; papier: number; caisse: number }[]
  non_retrouves: string[]
  filtres_inactifs_koomi: string[]
}
export type MenuVivant = {
  version: number
  koomi_lu_le: string
  /** Date de l'audit Koomi (statuts Active/Inactive) utilisé pour le filtrage. */
  koomi_audit_le?: string
  genere_le: string
  pages: Page[]
  /** Table de correspondance nom_normalisé → {id Koomi, statut, nom original}. */
  correspondances_koomi?: Record<string, CorrespondanceKoomi>
  controle?: Controle
  /** 18/12/2026 : prix TTC des bières lus dans la caisse, par nom normalisé (menu_vivant.py prix_bieres). */
  prix_bieres?: {
    fut: Record<string, { nom: string; verre?: number; pinte?: number }>
    canette: Record<string, { nom: string; prix: number }>
    /** 18/12 17h : les canettes « 0% … » de la caisse, sans le préfixe (demande d'Apollon). */
    sansalcool?: Record<string, { nom: string; prix: number }>
  }
}

export async function getMenuVivant(): Promise<MenuVivant | null> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/menu_vivant?select=contenu&id=eq.1`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      next: { revalidate: 600, tags: ['menu-vivant'] },
    })
    if (!res.ok) {
      console.error('[menu-vivant] lecture impossible', res.status)
      return null
    }
    const rows = (await res.json()) as Array<{ contenu: MenuVivant }>
    const menu = rows[0]?.contenu
    // Un document d'un autre format (v1) ne s'affiche pas à moitié : repli honnête.
    return menu && menu.version >= 2 && Array.isArray(menu.pages) ? menu : null
  } catch (e) {
    console.error('[menu-vivant] erreur', e)
    return null
  }
}

/**
 * Potage du moment (12/10/2026) : le NOM seulement, et seulement s'il est au bain-marie.
 * Porte publique étroite `potage_au_menu()` (security definer) : ni ingrédients, ni état
 * interne, ni reste de la table. Vide → le bloc « Aujourd'hui » ne s'affiche pas.
 */
export async function getPotageDuJour(): Promise<string[]> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/potage_au_menu`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: '{}',
      next: { revalidate: 300, tags: ['menu-vivant'] },
    })
    if (!res.ok) return []
    const rows = (await res.json()) as Array<{ nom?: string }>
    return rows.map((r) => (r.nom ?? '').trim()).filter(Boolean)
  } catch {
    return []
  }
}

export function prixFr(n: number): string {
  return n.toLocaleString('fr-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' $'
}

export function dateFr(iso: string): string {
  return new Date(iso).toLocaleDateString('fr-CA', {
    timeZone: 'America/Toronto', weekday: 'long', day: 'numeric', month: 'long',
  })
}

/** « GRILLED CHEESE » → « Grilled cheese » : le papier est en capitales, l'écran se lit mieux sans. */
export function casse(s?: string): string {
  if (!s) return ''
  if (s !== s.toUpperCase()) return s
  const bas = s.toLocaleLowerCase('fr-CA')
  return bas.charAt(0).toLocaleUpperCase('fr-CA') + bas.slice(1)
}

// ── PRIX DES BIÈRES (18/12/2026, Héphaïstos) ──────────────────────────────────────────────────────
// Flux : getMenuVivant().prix_bieres = { fut: {nom normalisé → {nom, verre?, pinte?}}, canette: {… → {nom, prix}} },
// prix TTC lus dans la caisse chaque matin à 05h45 (menu_vivant.py). Pour une bière de MENU_BIERES :
//   trouverPrixBiere(menu.prix_bieres?.fut, 'Brume du jour')  → { nom, verre: 8.5, pinte: 11.5 } ou undefined
// undefined = la caisse ne l'a pas (encore) : on n'affiche pas de prix, on n'en invente jamais.
export function normNomBiere(x: string): string {
  return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^l /, '')
}
export function trouverPrixBiere<T>(table: Record<string, T> | undefined, nom: string): T | undefined {
  if (!table) return undefined
  const k = normNomBiere(nom)
  const cles = Object.keys(table)
  const c = cles.find((x) => normNomBiere(x) === k) ?? cles.find((x) => { const n = normNomBiere(x); return n.startsWith(k) || k.startsWith(n) })
    ?? parMots(cles, k)
  return c ? table[c] : undefined
}
// Dernier recours (18/12 17h) : tous les mots du nom le plus court se retrouvent dans l'autre, petits mots
// exclus, au moins deux mots (« Shelton Sûre aux framboises » = « Shelton Sure framboises » de la caisse).
// Un seul mot ne suffit jamais : « Blonde » ne prend pas le prix d'une autre blonde.
const PETITS_MOTS = new Set(['a', 'au', 'aux', 'l', 'le', 'la', 'les', 'de', 'du', 'des', 'd', 'et', 'en'])
function parMots(cles: string[], k: string): string | undefined {
  const mots = (x: string) => new Set(x.split(' ').filter((m) => m && !PETITS_MOTS.has(m)))
  const a = mots(k)
  let meilleure: string | undefined
  let score = 0
  for (const x of cles) {
    const b = mots(normNomBiere(x))
    const [petit, grand] = a.size <= b.size ? [a, b] : [b, a]
    if (petit.size < 2 || ![...petit].every((m) => grand.has(m))) continue
    if (petit.size > score) { score = petit.size; meilleure = x }
  }
  return meilleure
}
