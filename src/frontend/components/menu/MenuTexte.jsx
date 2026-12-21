'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import styled from 'styled-components'

import { MENU_SALE, MENU_BOISSONS_CHAUDES, MENU_BIERES, MENU_SUCRE } from '../../data/menu-texte'

// Menu en TEXTE, sous le feuilletage d'images (option A validée par Cédric
// le 13/08/2026 : « on garde le feuilletage, on ajoute le texte dessous »).
//
// Pourquoi : le feuilletage est beau et imite l'objet papier, mais Google
// n'en lit pas un mot et les lecteurs d'écran non plus. Personne ne pouvait
// chercher « grilled cheese Rosemont » et nous trouver.
//
// Données : `src/frontend/data/menu-texte.js`, extrait du menu papier.

const Bloc = styled.section`
  width: 100%;
  background: var(--color-dark);
  padding: 10px 24px 70px;
`

// Replié par défaut (Cédric, 13/08 : « c'est moche en vrai »). Le feuilletage
// reste la vedette ; le texte existe pour Google, les lecteurs d'écran et
// quiconque préfère lire. <details> natif = contenu bien présent dans le DOM,
// donc indexé — rien n'est caché en CSS.
const Repli = styled.details`
  max-width: 860px;
  margin: 0 auto;
  border-top: 1px solid rgba(205, 196, 157, 0.18);
  padding-top: 28px;

  &[open] summary::after {
    content: '−';
  }
`

const Poignee = styled.summary`
  list-style: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-din-condensed);
  font-size: 15px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-accent);
  padding: 9px 2px;
  transition: color 0.2s ease;

  &::-webkit-details-marker {
    display: none;
  }

  &::after {
    content: '+';
    font-size: 17px;
    color: var(--color-brand);
  }

  &:hover {
    color: var(--color-brand);
  }
`

const Colonnes = styled.div`
  column-count: 2;
  column-gap: 22px;
  margin-top: 12px;

  > * {
    break-inside: avoid;
  }

  @media (max-width: 834px) {
    column-count: 1;
  }
`

// Une « page » du menu papier : papier crème, lignes en filigrane, bandeau
// « taxes incluses », la couleur de la page (relevée sur les images du menu,
// Cédric 18/12/2026 : « retrouver les repères visuels du menu en image »).
const Carte = styled.section`
  --c: ${(p) => p.$couleur};
  margin: 0 0 18px;
  border-radius: 18px;
  overflow: hidden;
  color: #2b1d12;
  padding: 0 0 10px;
  background-color: #f4efe3;
  background-image:
    repeating-radial-gradient(circle at 18% 6%, transparent 0 13px, color-mix(in srgb, var(--c) 9%, transparent) 13px 15px),
    repeating-radial-gradient(circle at 92% 60%, transparent 0 17px, color-mix(in srgb, var(--c) 8%, transparent) 17px 19px);
`

const Entete = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px 10px;
  border-bottom: 3px solid var(--c);
`

const Partie = styled.h3`
  font-family: var(--font-din-condensed);
  font-size: 30px;
  line-height: 1;
  color: #2b1d12;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0;
`

const Taxes = styled.span`
  font-family: var(--font-din-condensed);
  font-size: 11px;
  line-height: 1.05;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-align: center;
  color: #2b1d12;
  background: var(--color-brand);
  padding: 5px 8px;
  border-radius: 5px;
  transform: rotate(3deg);
  flex: 0 0 auto;
`

const Famille = styled.h4`
  display: inline-block;
  margin: 12px 0 4px 14px;
  background: var(--c);
  color: #fff;
  font-family: var(--font-acumin);
  font-weight: 700;
  font-size: 13.5px;
  line-height: 1;
  letter-spacing: 0.02em;
  padding: 7px 13px;
  border-radius: 999px;
  transform: rotate(-1deg);
`

const Note = styled.p`
  font-family: var(--font-acumin);
  font-size: 13.5px;
  line-height: 1.4;
  color: #5a4a3a;
  margin: 5px 16px 0;
`

const Liste = styled.ul`
  list-style: none;
  margin: 4px 10px 2px;
  padding: 0 12px;
  background: rgba(255, 253, 248, 0.78);
  border: 1px solid color-mix(in srgb, var(--c) 28%, #e4d9bd);
  border-radius: 12px;
`

const Ligne = styled.li`
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid color-mix(in srgb, var(--c) 14%, transparent);

  &:last-child {
    border-bottom: 0;
  }
`

const Nom = styled.span`
  font-family: var(--font-acumin);
  font-weight: 700;
  font-size: 15.5px;
  line-height: 1.25;
  color: #2b1d12;
  flex: 0 1 auto;
  overflow-wrap: anywhere;
`

const Etiquette = styled.em`
  font-style: normal;
  font-family: var(--font-acumin);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #fff;
  background: var(--c);
  border-radius: 999px;
  padding: 2px 7px;
  margin-left: 6px;
  white-space: nowrap;
  vertical-align: 1px;
`

const Detail = styled.span`
  font-family: var(--font-acumin);
  font-weight: 400;
  font-size: 12.5px;
  line-height: 1.3;
  color: #6a5a48;
  margin-left: 6px;
`

const Pointilles = styled.span`
  flex: 1 1 14px;
  border-bottom: 1.5px dotted color-mix(in srgb, var(--c) 50%, #b9a98a);
  transform: translateY(-3px);
  min-width: 14px;
`

const Prix = styled.span`
  font-family: var(--font-acumin);
  font-weight: 800;
  font-size: 15.5px;
  color: #2b1d12;
  white-space: nowrap;
`

// Plats du jour : un jour par bloc, une ligne viande, une ligne végé, prix au bout.
const Jour = styled.li`
  padding: 8px 0;
  border-bottom: 1px solid color-mix(in srgb, var(--c) 14%, transparent);

  &:last-child {
    border-bottom: 0;
  }
`

const NomJour = styled.span`
  display: block;
  font-family: var(--font-din-condensed);
  font-size: 14px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c);
  margin-bottom: 2px;
`

const Rang = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 1px 0;
`

const NomRang = styled.span`
  font-family: var(--font-acumin);
  font-weight: 600;
  font-size: 14.5px;
  line-height: 1.25;
  color: #2b1d12;
  flex: 0 1 auto;
`

const Renvoi = styled.p`
  font-family: var(--font-acumin);
  font-size: 14px;
  line-height: 1.5;
  color: #5a4a3a;
  margin: 12px 16px 0;

  a {
    color: var(--c);
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`

const Pied = styled.p`
  font-family: var(--font-acumin);
  font-size: 13px;
  color: var(--color-accent);
  text-align: center;
  margin: 54px 0 0;
`

/** Une entrée de menu : nom, étiquette, précision, prix. */
const Item = ({ nom, tag, detail, compo, prix }) => (
  <Ligne>
    <Nom>
      {nom}
      {tag ? <Etiquette>{tag}</Etiquette> : null}
      {compo || detail ? <Detail>{compo || detail}</Detail> : null}
    </Nom>
    {prix ? <Pointilles aria-hidden="true" /> : null}
    {prix ? <Prix>{prix}</Prix> : null}
  </Ligne>
)

/** Sépare « Risotto Viande (SG) 15,00 $ » en nom + prix (le prix est la fin de la phrase). */
const separerPrix = (texte) => {
  const m = texte.match(/\s(\d+,\d{2} \$)$/)
  return m ? { nom: texte.slice(0, m.index), prix: m[1] } : { nom: texte, prix: '' }
}

const Rangee = ({ texte, tag }) => {
  const { nom, prix } = separerPrix(texte)
  const [titre, ...reste] = nom.split(' — ')
  return (
    <Rang>
      <NomRang>
        {tag ? <Etiquette style={{ marginLeft: 0, marginRight: 6 }}>{tag}</Etiquette> : null}
        {titre}
        {reste.length ? <Detail>{reste.join(' — ')}</Detail> : null}
      </NomRang>
      {prix ? <Pointilles aria-hidden="true" /> : null}
      {prix ? <Prix>{prix}</Prix> : null}
    </Rang>
  )
}

const MenuTexte = ({ prixBieres = {} }) => {
  const bc = MENU_BOISSONS_CHAUDES
  const platsDuJour = MENU_SALE.sections[0]

  const repli = useRef(null)

  // Le lien « Lire le menu en texte » (sous le feuilletage) pointe ici : on ouvre le
  // repli à l'arrivée, sinon la personne tombe sur une poignée fermée.
  useEffect(() => {
    const ouvrirSiAncre = () => {
      if (window.location.hash === '#menu-texte' && repli.current) repli.current.open = true
    }
    ouvrirSiAncre()
    window.addEventListener('hashchange', ouvrirSiAncre)
    return () => window.removeEventListener('hashchange', ouvrirSiAncre)
  }, [])

  return (
    <Bloc id="menu-texte">
      <Repli ref={repli}>
        <Poignee>Le menu en toutes lettres</Poignee>
        <Colonnes>
        <Carte $couleur="#785424">
        <Entete>
          <Partie>{bc.titre}</Partie>
          <Taxes>Taxes<br />incluses</Taxes>
        </Entete>
        <Note>{bc.chapeau}</Note>

        <Famille>{bc.cafes.titre}</Famille>
        {bc.cafes.notes.map((n) => (
          <Note key={n}>{n}</Note>
        ))}
        <Liste>
          {bc.cafes.items.map((i) => (
            <Item key={i.nom} {...i} />
          ))}
        </Liste>

        <Famille>{bc.lattes.titre}</Famille>
        {bc.lattes.notes.map((n) => (
          <Note key={n}>{n}</Note>
        ))}
        <Liste>
          {bc.lattes.items.map((i) => (
            <Item key={i.nom} {...i} />
          ))}
        </Liste>

        <Famille>{bc.formatsThe.titre}</Famille>
        <Note>{bc.formatsThe.note}</Note>
        <Liste>
          {bc.formatsThe.items.map((i) => (
            <Item key={i.nom} {...i} />
          ))}
        </Liste>
        <Renvoi>
          Trente-deux thés et tisanes, choisis avec Un Amour des Thés. Ils sont
          tous <Link href="/boutique">disponibles en vrac</Link>, au poids.
        </Renvoi>

        <Famille>{bc.extras.titre}</Famille>
        <Liste>
          {bc.extras.items.map((i) => (
            <Item key={i.nom} {...i} />
          ))}
        </Liste>

        </Carte>

        <Carte $couleur="#3c7824">
        <Entete>
          <Partie>{MENU_SALE.titre}</Partie>
          <Taxes>Taxes<br />incluses</Taxes>
        </Entete>
        <Note>{MENU_SALE.chapeau}</Note>

        <Famille>{platsDuJour.titre}</Famille>
        <Note>{platsDuJour.note}</Note>
        <Note>{platsDuJour.accompagnement}</Note>
        <Liste>
          {platsDuJour.jours.map((j) => (
            <Jour key={j.jour}>
              <NomJour>{j.jour}</NomJour>
              <Rangee texte={j.viande} />
              {j.vege ? <Rangee texte={j.vege} tag="Végé" /> : null}
            </Jour>
          ))}
        </Liste>

        <Famille>{MENU_SALE.grilledCheese.titre}</Famille>
        <Note>{MENU_SALE.grilledCheese.accompagnement}</Note>
        <Liste>
          {MENU_SALE.grilledCheese.items.map((i) => (
            <Item key={i.nom} {...i} />
          ))}
        </Liste>

        <Famille>
          {MENU_SALE.quiches.titre} — {MENU_SALE.quiches.prix}
        </Famille>
        <Note>{MENU_SALE.quiches.accompagnement}</Note>
        <Liste>
          {MENU_SALE.quiches.items.map((i) => (
            <Item key={i.nom} {...i} />
          ))}
        </Liste>

        <Famille>{MENU_SALE.salades.titre}</Famille>
        <Liste>
          {[...MENU_SALE.salades.repas, ...MENU_SALE.salades.demies].map((i) => (
            <Item key={i.nom} {...i} />
          ))}
        </Liste>

        <Famille>{MENU_SALE.nachos.titre}</Famille>
        <Note>{MENU_SALE.nachos.chapeau}</Note>
        <Liste>
          {MENU_SALE.nachos.items.map((i) => (
            <Item key={i.nom} {...i} />
          ))}
        </Liste>

        </Carte>

        <Carte $couleur="#b43c6c">
        <Entete>
          <Partie>{MENU_SUCRE.titre}</Partie>
          <Taxes>Taxes<br />incluses</Taxes>
        </Entete>
        <Note>{MENU_SUCRE.chapeau}</Note>

        {MENU_SUCRE.familles.map((f) => (
          <React.Fragment key={f.titre}>
            <Famille>{f.titre}</Famille>
            {f.note ? <Note>{f.note}</Note> : null}
            <Liste>
              {f.items.map((i) => (
                <Item key={i.nom} {...i} />
              ))}
            </Liste>
          </React.Fragment>
        ))}
        <Renvoi>{MENU_SUCRE.legende}</Renvoi>

        </Carte>

        <Carte $couleur="#78489c">
        <Entete>
          <Partie>{MENU_BIERES.titre}</Partie>
        </Entete>
        <Note>{MENU_BIERES.chapeau}</Note>

        {[MENU_BIERES.fut, MENU_BIERES.canette, MENU_BIERES.sansAlcool].map((f) => (
          <React.Fragment key={f.titre}>
            <Famille>{f.titre}</Famille>
            {f.note ? <Note>{f.note}</Note> : null}
            {f === MENU_BIERES.fut && f.items.some((i) => prixBieres[`fut:${i.nom}`]) ? (
              <Note>Verre · pinte. Les prix incluent les taxes.</Note>
            ) : null}
            {f.items.length ? (
              <Liste>
                {f.items.map((i) => (
                  <Item key={i.nom} {...i} prix={prixBieres[`${f === MENU_BIERES.fut ? 'fut' : f === MENU_BIERES.canette ? 'canette' : 'autre'}:${i.nom}`]} />
                ))}
              </Liste>
            ) : null}
          </React.Fragment>
        ))}

        </Carte>

        <Pied>
          Les bières changent plus vite que le papier : leur liste et leurs prix
          sont ceux de la caisse. Pour le reste, le menu papier fait foi. Si
          quelque chose diffère, viens nous le dire, on corrigera.
        </Pied>
        </Colonnes>
      </Repli>
    </Bloc>
  )
}

export default MenuTexte
