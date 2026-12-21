# Documents du projet Dia

Le dépôt GitHub est la référence. Tout document du projet se range ici, pas seulement sur un ordinateur.

## Quel document fait foi

Les documents ont été écrits à des moments différents et ne décrivent pas tous les mêmes agents. En cas de contradiction, c'est cette liste qui tranche.

| Sujet                                    | Référence                                                                           |
| ---------------------------------------- | ----------------------------------------------------------------------------------- |
| Nom, numéro, strate et axe d'un agent    | `client/src/features/agents/agent.data.ts`, puis `agents/presentation-12-agents.md` |
| Couleurs d'un agent                      | `agents/presentation-12-agents.md`, reprises dans les thèmes de `agent.data.ts`     |
| Voix et personnalité d'un agent          | `design/systeme-dia/concept-narratif.md`                                            |
| Écran du Conseil Dia (MINOS / NOESIS)    | `design/direction-la-faille.md`                                                     |
| Polices du reste du site                 | Orbitron, Space Mono et Noto Sans (`client/src/index.css`)                          |
| Ce qui est construit, et dans quel ordre | `tasks/todo.md`                                                                     |

Écarts connus :

- `concept-narratif.md` utilise une ancienne numérotation : EROS 008, MÉTIS 009, ANIMA 010, NOESIS 011. Les bons numéros sont MÉTIS 008, ANIMA 009, NOESIS 010, EROS 011.
- `systeme-visuel.md`, `variables-visuelles.css` et `tailwind.config.dia.js` décrivent douze autres agents (Architecte, Oracle, Forge, Nyx, Zeus…). À lire pour les effets et l'ambiance, pas pour les noms ni les couleurs.
- `experience-ux.md`, `wireframes-concepts.md`, `design-sonore.md` et `animations-interactions.md` mettent en scène les dieux de l'Olympe (Zeus, Athéna, Apollon…), avec une liste qui varie d'un document à l'autre. Les parcours et les idées restent utilisables ; les personnages sont à remplacer par les douze agents.
- `experience-ux.md` propose d'autres polices (Cinzel Decorative, Inter, GFS Neohellenic, JetBrains Mono). Elles n'ont pas été retenues.

## agents/

| Fichier                     | Contenu                                                                                         |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| `presentation-12-agents.md` | Fiche de chaque agent : identité visuelle, rôle, compétences, axes, prompts d'image Leonardo.ai |

## design/

| Fichier                  | Contenu                                                                 |
| ------------------------ | ----------------------------------------------------------------------- |
| `direction-la-faille.md` | Direction visuelle validée pour l'écran du Conseil Dia (MINOS / NOESIS) |
| `ideas.md`               | Premières pistes de design du site                                      |

### design/systeme-dia/

Le design system « cyberpunk néo-grec » d'origine (février 2026).

| Fichier                      | Contenu                                                    |
| ---------------------------- | ---------------------------------------------------------- |
| `concept-narratif.md`        | Le récit : mythe fondateur, panthéon, voix de chaque agent |
| `systeme-visuel.md`          | Couleurs, typographies, formes, composants                 |
| `variables-visuelles.css`    | Les variables CSS du design system                         |
| `tailwind.config.dia.js`     | La configuration Tailwind correspondante                   |
| `experience-ux.md`           | Parcours utilisateur, onboarding initiatique               |
| `synthese-ux.md`             | Résumé des 7 piliers UX                                    |
| `wireframes-concepts.md`     | Maquettes filaires des écrans                              |
| `animations-interactions.md` | Spécifications des animations et interactions              |
| `design-sonore.md`           | Design sonore                                              |

Ces documents décrivent la vision. Ce qui est réellement construit, et dans quel ordre, est dans `tasks/todo.md`.

## business/

Résumé exécutif, budget prévisionnel, étude de marché, business plan (Markdown et PDF).

Documents de février 2026, gardés pour mémoire. Ils décrivent un abonnement SaaS, une levée de 250 000 € et le modèle Kimi k2.5 ; le plan actuel (`tasks/todo.md`) a changé de cap depuis.

## archive/

Anciens documents gardés pour mémoire.
