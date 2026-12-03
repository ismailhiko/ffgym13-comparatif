# Comparateur de thèmes FFGym 13

GitHub Pages publie les fichiers statiques de la branche `main` à la racine du dépôt. Le point d’entrée est `comparer/index.html`. Les liens et les ressources utilisent des chemins relatifs pour fonctionner sous `/ffgym13-comparatif/`.

## Mettre à jour ou ajouter une maquette

1. Exporter sa page WordPress et ses ressources locales. Placer la page dans `nom-du-theme/index.html`, les ressources partagées dans `ressources/` et une capture WebP dans `comparer/assets/`.
2. Ajouter une carte dans `comparer/index.html`. Les deux liens de la carte pointent vers `../nom-du-theme/index.html`. Le bouton radio utilise le même identifiant stable dans `value` et le nom affiché dans `data-theme-label`. Laisser `form="choix"` et `name="theme"`.
3. Ajouter ce même identifiant à la liste des thèmes acceptés par le service de vote et à la contrainte de la base via une migration avant de publier la carte. Conserver les anciens identifiants si des réponses ont été enregistrées.
4. Vérifier la navigation depuis le comparateur et le formulaire sur ordinateur et mobile. Pousser la mise à jour sur `main`, puis attendre la fin du déploiement Pages.

Les trois palettes et les trois mises en page de chaque maquette sont définies dans `poc/preview-kit/variants.json`. Le sélecteur conserve les préférences par thème dans ce navigateur et le lien « Choisir cette version » préremplit le formulaire. Reporter tout changement d’identifiant dans la configuration du formulaire et dans la liste des variantes acceptées par le service de vote.

## Service de vote

L’attribut `data-vote-endpoint` du formulaire indique l’URL publique de dépôt. La page envoie un POST JSON avec `theme`, `palette`, `layout`, `voterId`, `givenName`, `familyName` et une `note` facultative de 750 caractères maximum. Elle confirme le vote après une réponse 2xx contenant `{"ok":true}`.

Le navigateur conserve un identifiant aléatoire pour que le même profil puisse remplacer son vote. L’API doit permettre l’origine `https://ismailhiko.github.io` pour la requête CORS `OPTIONS` et le POST JSON, puis imposer une réponse par prénom et nom normalisés. Le même navigateur peut modifier son choix. Un autre navigateur reçoit un conflit HTTP 409 pour le même nom. Les résultats se consultent dans les paramètres de **FFGym 13 · Collecte des votes**, base privée **DB**, table **votes**.

Le dépôt contient les maquettes, les polices et leurs licences. Le service de vote conserve les réponses séparément. Préserver le balisage du formulaire et la logique de transmission lors d’un nouvel export des maquettes.
