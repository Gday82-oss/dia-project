# Dia — Leçons

À relire au début de chaque session. Une ligne par correction.

Format : `[date] | ce qui a mal tourné | règle pour l'éviter`

---

- [2026-11-12] | La CI a échoué deux fois sur `main` parce que des fichiers n'étaient pas formatés | Lancer `pnpm prettier --check .` avant chaque push, y compris pour les fichiers Markdown.
- [2026-11-12] | Le dépôt contenait 54 fichiers de code jamais utilisés, hérités des modèles Manus et shadcn | Avant de supprimer ou d'ajouter un fichier, vérifier qui l'importe. Ne garder un composant que s'il est utilisé ou prévu dans `tasks/todo.md`.
- [2026-11-12] | Neuf documents du design system n'existaient que sur le PC et la présentation des agents que dans le projet Claude ; rien de tout ça n'était sur GitHub | Tout document du projet va dans `docs/` du dépôt. Le PC et le projet Claude n'en gardent qu'une copie.
- [2026-11-12] | `tasks/todo.md` du projet Claude annonçait encore la fusion n° 11 « ouverte » alors qu'elle était fusionnée | À la fin de chaque session, recopier `tasks/todo.md` et `tasks/lessons.md` du dépôt vers le projet Claude.
- [2026-11-12] | La suppression des branches a été cochée dans `tasks/todo.md` avant d'être vérifiée, alors que GitHub l'avait refusée (403 : une session Claude ne peut ni supprimer une branche ni changer les réglages du dépôt) | Ne cocher une action qu'après l'avoir vérifiée (`git ls-remote --heads origin` pour les branches). Suppression de branches et réglages du dépôt se font sur github.com.
- [2026-12-21] | La demande de fusion n° 12 est restée ouverte cinq semaines : `main` n'avait ni les documents ni le plan à jour | Au début de chaque session, regarder les demandes de fusion ouvertes avant de croire `main`.
- [2026-12-21] | Quatre agents portaient le portrait et les couleurs d'un autre, et l'accueil plantait, alors que la CI était verte | Après un changement visible, ouvrir la page et la regarder. La numérotation des agents vient de `agent.data.ts`, jamais de `concept-narratif.md`.
- [2026-12-21] | Les portraits du site dépendaient de liens signés Manus qui expirent le 2027-01-01 | Aucune image du site ne vient d'un lien externe : la mettre dans `client/public/`.
