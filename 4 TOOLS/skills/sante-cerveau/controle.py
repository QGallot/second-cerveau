#!/usr/bin/env python3
"""Contrôle en lecture seule du vault : liens cassés, orphelines, dossiers sans note de contexte."""
import os
import re
import sys
import unicodedata

VAULT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
IGNORES = {'node_modules', '.git', '.obsidian', '.trash', '.claude', '__pycache__'}
LIEN = re.compile(r'\[\[([^\]\n]+?)\]\]')
CODE = re.compile(r'```.*?```|`[^`\n]*`', re.S)


def norme(texte):
    return unicodedata.normalize('NFC', texte).strip().lower()


def main():
    limite = int(sys.argv[1]) if len(sys.argv) > 1 else 30
    notes, fichiers, chemins = {}, set(), set()
    for racine, dossiers, noms in os.walk(VAULT):
        dossiers[:] = [d for d in dossiers if d not in IGNORES]
        for nom in noms:
            rel = os.path.relpath(os.path.join(racine, nom), VAULT)
            fichiers.add(norme(nom))
            chemins.add(norme(rel))
            if nom.endswith('.md'):
                notes[rel] = norme(nom[:-3])
                chemins.add(norme(rel[:-3]))
    connus = set(notes.values())
    cites, casses = set(), []
    for rel in notes:
        if rel.startswith(('4 TOOLS' + os.sep + 'skills', '4 TOOLS' + os.sep + 'Templates')):
            continue
        with open(os.path.join(VAULT, rel), encoding='utf-8', errors='replace') as f:
            texte = CODE.sub('', f.read())
        for brut in LIEN.findall(texte):
            cible = norme(re.split(r'\\?\||#|\^', brut)[0])
            if not cible:
                continue
            court = cible.split('/')[-1]
            if court.endswith('.md'):
                court = court[:-3]
            if court in connus or court in fichiers or cible in chemins:
                cites.add(court)
            else:
                casses.append((rel, brut))

    # Orphelines : hors journal, inbox, archives, imports et skills
    hors = ('0 INBOX', '4 TOOLS', '5 ARCHIVE', '_Import')
    orphelines = sorted(
        rel for rel, nom in notes.items()
        if nom not in cites
        and not rel.startswith(hors)
        and 'Life Phases' not in rel
        and 'Interview' not in rel
        and os.sep in rel
    )
    sans_contexte = []
    for base in ('1 PROJETS', '2 CASQUETTES'):
        chemin = os.path.join(VAULT, base)
        if not os.path.isdir(chemin):
            continue
        for d in sorted(os.listdir(chemin)):
            if d.startswith('.') or not os.path.isdir(os.path.join(chemin, d)):
                continue
            if norme(os.path.join(base, d, d)) not in chemins:
                sans_contexte.append(os.path.join(base, d))
    inbox = sorted(r for r in notes if r.startswith('0 INBOX'))

    print(f'{len(notes)} notes analysées')
    for titre, liste in (
        ('Liens cassés', [f'{r} -> [[{c}]]' for r, c in casses]),
        ('Notes orphelines', orphelines),
        ('Sans note de contexte', sans_contexte),
        ('En attente dans l\'inbox', inbox),
    ):
        print(f'\n## {titre} : {len(liste)}')
        for ligne in liste[:limite]:
            print(f'- {ligne}')
        if len(liste) > limite:
            print(f'- ... {len(liste) - limite} de plus')


if __name__ == '__main__':
    main()
