# Reprendre avec un autre outil

Objectif : changer d'assistant IA sans rien perdre.

## Ce qui suit tel quel
- Les notes en Markdown (ce vault)
- Les consignes : `AGENTS.md` à la racine du vault (le `AGENTS.md` de la racine du workspace est un lien vers lui)
- Les skills : `4 TOOLS/skills/`, format `SKILL.md` standard

## Ce qui vit seulement sur le Mac (à copier à la main)
- Le compartiment privé du vault (voir `.gitignore`)
- Les moteurs et outils du workspace : `monteur-immo/`, `monteur-motion/`, `miniature/`, `carrousel/`, `bin/`, `venv/`
- Les productions : `Vidéos finies/`, `videos/`, `Documents créés/`, `Factures/`
- Les configurations de connecteurs : `.mcp.json` et `opencode.json`
- Les secrets : `~/.secrets/` (jamais dans le vault)
- La liste `.mots-prives` du verrou

## Synchro automatique (Mac)
Script `bin/synchro-cerveau.py`, lancé chaque jour par `~/Library/LaunchAgents/immo.gerard.synchro-cerveau.plist` via `~/Applications/Synchro Cerveau.app`. Sur un nouveau Mac : recréer ces deux éléments, puis lancer `bin/connecter-github.command`. Indépendant de tout assistant IA.

## Connecteurs à rebrancher
- Configurés sur le Mac : Firecrawl, Google Workspace, LeedFlow, La Loupe Immo, Meta Ads (et GitHub côté OpenCode)
- Liés au compte Claude : Gmail, Agenda, Drive, Docs, Sheets, Slides, Canva

## Pour redémarrer
1. Copier tout le dossier GÉRARD
2. Ouvrir ce dossier dans le nouvel outil
3. Lui demander de lire `AGENTS.md`
4. Indiquer le dossier des skills, rebrancher les connecteurs
5. Tester un skill simple

Les conversations restent chez l'éditeur de l'outil : seul ce qui est écrit dans le vault survit (skill `done`).
