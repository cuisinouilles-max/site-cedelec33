# Ced'Elec33 — Site multipage V3

Site statique en français pour une entreprise d’électricité générale à Villenave-d’Ornon. HTML, CSS et JavaScript natif, sans installation ni compilation.

## Prévisualiser sur votre ordinateur

1. Récupérez la branche de validation dans GitHub en la sélectionnant dans le menu des branches, puis cliquez sur **Code → Download ZIP**. Si les changements sont livrés en archive, utilisez directement cette archive.
2. Décompressez le fichier ZIP.
3. Dans le dossier extrait, ouvrez `index.html` avec un double-clic. Les liens et la vérification du formulaire fonctionnent aussi depuis le fichier local.

Si Python est installé, vous pouvez également ouvrir un terminal dans ce dossier et lancer `python3 -m http.server 3000 --bind 127.0.0.1` (sur Windows, essayez `py -m http.server 3000 --bind 127.0.0.1`). Ouvrez ensuite `http://127.0.0.1:3000`. Arrêtez le serveur avec **Ctrl+C**.

## Modifier le site

- `domestique.html`, `tertiaire.html` et `industrie.html` détaillent les prestations de chaque secteur. Leur navigation et leur pied de page sont écrits dans chaque fichier pour fonctionner sans JavaScript. Répercutez les changements communs dans les quatre pages principales.
- `index.html` contient les sections, les textes, les liens et les données structurées pour le référencement local.
- `style.css` contient la palette, la typographie et les règles de mise en page.
- `script.js` gère la navigation, les animations au défilement et la vérification locale du formulaire. Les liens `index.html?secteur=domestique#devis` (ou `tertiaire`, `industrie`) ouvrent le formulaire avec le secteur correspondant.
- `assets/` contient le logo provisoire, le favicon et les illustrations WebP créées pour cette version. Les illustrations ne documentent pas les chantiers de l’entreprise.

Pour ajouter un chantier, placez une photo autorisée et optimisée dans `assets/`. Dans la section `realisations` d’`index.html`, remplacez une figure provisoire ou ajoutez une figure sur ce modèle. Adaptez les dimensions au fichier et le texte alternatif à la photo.

```html
<figure>
  <img src="assets/chantier-01.webp" width="1200" height="800"
       loading="lazy" alt="Description factuelle de la photo">
  <figcaption>Intitulé du chantier validé</figcaption>
</figure>
```

## Informations à compléter avant publication

- Valider les prestations, les engagements proposés et le logo. Fournir des photographies de chantiers avec autorisation de publication.
- Confirmer les coordonnées professionnelles et compléter les mentions légales avec les informations de l’entreprise et de son hébergeur.
- Choisir un service de réception des devis et compléter la politique de confidentialité. La V1 vérifie les champs localement. La politique de sécurité de la page bloque les soumissions HTML. Lors du raccordement, prévoir la validation côté serveur, l’anti-spam et des retours fondés sur la réponse réelle du service. Ne placez aucune clé secrète dans le JavaScript public.
- Après confirmation du domaine, ajouter une URL canonique absolue par page et l’URL de l’entreprise aux données structurées. Créer un `sitemap.xml` avec les URL définitives des quatre pages publiques et le déclarer dans `robots.txt` avec une directive `Sitemap:` suivie de son URL absolue. Placer ces fichiers à la racine du domaine. Retirer le `noindex` des pages juridiques après validation si leur indexation est souhaitée.
