// Chargement des données du back-office pour les pages serveur.
import { cache } from 'react'
import { applyOverlay } from './apply'
import { readCms } from './store'
import { EMPTY_CMS, type CmsData, type PublicOverlay } from './types'

function apply(data: CmsData) {
  applyOverlay(toPublicOverlay(data), data.private)
  return data
}

/** Pour les écrans de modification : échoue si la lecture est impossible, plutôt que
 *  de préremplir un formulaire avec les données d'origine. */
export const loadCmsForEdit = cache(async (): Promise<CmsData> => apply(await readCms()))

/** Lit les modifications et les applique aux données du site (une fois par requête).
 *  Si la lecture échoue, le site s'affiche avec ses données d'origine. */
export const loadCms = cache(async (): Promise<CmsData> => {
  try {
    return await loadCmsForEdit()
  } catch (e) {
    console.error('[cms] lecture impossible', e)
    return apply(structuredClone(EMPTY_CMS))
  }
})

export function toPublicOverlay(data: CmsData): PublicOverlay {
  return { version: data.version, collections: data.collections, sheets: data.sheets, settings: data.settings }
}
