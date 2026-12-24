#!/usr/bin/env python3
"""Écrit la sauvegarde de Pilotage QGI dans le vault (dossier privé).

Usage : sauvegarde_pilotage.py --journal       (Claude Code : relit les lectures de la base
                                                faites il y a moins de 30 minutes, sans recopie)
        sauvegarde_pilotage.py export.json     (autres outils)
export.json : {"reglages": [{"id": ..., "data": {...}}], "semaines": [...], ...}
Produit une copie complète (.json) et une note lisible (.md), sans rien écraser.
"""
import datetime
import json
import pathlib
import subprocess
import sys

COLLECTIONS = ["reglages", "semaines", "taches", "candidats", "mandats", "estimations"]
VAULT = pathlib.Path(__file__).resolve().parents[2]
DEST = VAULT / "2 CASQUETTES" / "Chef d'entreprise & Management" / "Sauvegardes Pilotage QGI"
# Module Communication du hub (ex Calendrier Communication), sauvegardé à part depuis le 05/12/2026.
COM = ["com_publications", "com_reglages", "com_medias", "com_commentaires"]
DEST_COM = VAULT / "1 PROJETS" / "Système Communication" / "Sauvegardes Calendrier"
# Arbres (Feuille de route, Arbre Communication), bilans et statistiques, ajoutés le 13/12/2026.
AUTRES = [f"{a}_{c}" for a in ("fdr", "fdrc") for c in ("etat", "idees", "commentaires", "propositions")] + ["com_bilans", "com_stats", "projets", "projets_fil"]
DEST_AUTRES = VAULT / "1 PROJETS" / "Mon Bureau" / "Sauvegardes Arbres et bilans"


SLUG = "6c231331-91f5-45d9-84df-7aad12e969e1"  # Mon Bureau depuis le 05/12/2026 (avant : Pilotage QGI 15b6cac3-...)


def depuis_journal():
    """Reprend à l'identique les résultats de lecture inscrits dans le journal de session."""
    limite = datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(minutes=30)
    candidats = []
    for f in (pathlib.Path.home() / ".claude" / "projects").rglob("*.jsonl"):
        if f.stat().st_mtime < limite.timestamp():
            continue
        appels, pages, dernier = {}, {}, limite
        for ligne in f.open(encoding="utf-8", errors="replace"):
            try:
                e = json.loads(ligne)
                blocs = e["message"]["content"]
            except (ValueError, KeyError, TypeError):
                continue
            if not isinstance(blocs, list):
                continue
            for b in blocs:
                if not isinstance(b, dict):
                    continue
                if (b.get("type") == "tool_use" and b.get("name", "").endswith("db_list")
                        and b.get("input", {}).get("slug") == SLUG):
                    appels[b["id"]] = b["input"]
                elif b.get("type") == "tool_result" and b.get("tool_use_id") in appels:
                    if "timestamp" not in e:
                        continue
                    quand = datetime.datetime.fromisoformat(e["timestamp"].replace("Z", "+00:00"))
                    if quand < limite:
                        continue
                    appel = appels[b["tool_use_id"]]
                    nom = appel["collection"]
                    r = b.get("content")
                    texte = r if isinstance(r, str) else "\n".join(
                        x.get("text", "") for x in r if isinstance(x, dict))
                    docs, resume = [], None
                    for l in texte.split("\n"):
                        if not l.startswith("{"):
                            continue
                        try:
                            o = json.loads(l)
                        except ValueError:
                            continue
                        if "id" in o:
                            docs.append(o)
                        elif "nextCursor" in o:
                            resume = o
                    complet = (not b.get("is_error") and resume is not None
                               and resume.get("count", 0) == len(docs)
                               and all("data" in d for d in docs))
                    if not appel.get("cursor"):
                        pages[nom] = {"docs": [], "ok": True, "suite": ""}
                    elif nom not in pages or appel["cursor"] != pages[nom]["suite"]:
                        pages[nom] = {"docs": [], "ok": False, "suite": ""}
                    pages[nom]["docs"] += docs
                    pages[nom]["ok"] = pages[nom]["ok"] and complet
                    pages[nom]["suite"] = (resume or {}).get("nextCursor", "")
                    dernier = max(dernier, quand)
        if pages:
            candidats.append((dernier, pages))
    if not candidats:
        sys.exit("Aucune lecture récente de la base trouvée, rien n'est écrit.")
    pages = max(candidats, key=lambda c: c[0])[1]
    mauvaises = [n for n, p in pages.items() if not p["ok"] or p["suite"]]
    if mauvaises:
        sys.exit(f"Lecture incomplète, rien n'est écrit : {', '.join(mauvaises)}")
    return {n: p["docs"] for n, p in pages.items()}


def cellule(v):
    if v is None or v == "":
        return ""
    if v is True:
        return "oui"
    if v is False:
        return "non"
    if isinstance(v, dict):
        return ", ".join(f"{k} : {cellule(x)}" for k, x in v.items())
    if isinstance(v, list):
        return ", ".join(cellule(x) for x in v)
    return str(v).replace("|", "/").replace("\n", " ")


def tableau(titre, docs, colonnes):
    lignes = [f"## {titre} ({len(docs)})", ""]
    if not docs:
        return lignes + ["Aucune saisie.", ""]
    lignes.append("| " + " | ".join(n for n, _ in colonnes) + " |")
    lignes.append("|" + "---|" * len(colonnes))
    for d in docs:
        x = dict(d["data"], id=d["id"])
        lignes.append("| " + " | ".join(cellule(x.get(k)) for _, k in colonnes) + " |")
    return lignes + [""]


def sauver_com(base):
    """Copie complète du module Communication, sans rien écraser."""
    lues = [c for c in COM if c in base]
    if not lues:
        print("ATTENTION : module Communication non lu, pas de sauvegarde du Calendrier")
        return
    if len(lues) < len(COM):
        print(f"ATTENTION : Communication incomplète, pas de sauvegarde du Calendrier ({', '.join(c for c in COM if c not in base)} manquantes)")
        return
    com = {c: base.pop(c) for c in COM}
    maintenant = datetime.datetime.now()
    f = DEST_COM / f"{maintenant:%Y-%m-%d} Calendrier Communication.json"
    if f.exists():
        f = DEST_COM / f"{maintenant:%Y-%m-%d} Calendrier Communication {maintenant:%Hh%M%S}.json"
    if subprocess.run(["git", "-C", str(VAULT), "check-ignore", "-q", str(f)]).returncode != 0:
        print(f"ATTENTION : emplacement non privé, Calendrier non sauvegardé : {f}")
        return
    DEST_COM.mkdir(exist_ok=True)
    anciennes = sorted(DEST_COM.glob("*.json"), key=lambda x: x.stat().st_mtime)
    if anciennes:
        avant_ = json.loads(anciennes[-1].read_text(encoding="utf-8"))
        n_avant = len(avant_.get("com_publications", avant_.get("publications", [])))
        if len(com["com_publications"]) < n_avant:
            print(f"ATTENTION : publications en baisse ({n_avant} puis {len(com['com_publications'])})")
    f.write_text(json.dumps(com, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f.relative_to(VAULT))
    print({c: len(com[c]) for c in COM})


def sauver_autres(base):
    """Copie des arbres, bilans et statistiques, sans rien écraser."""
    manquantes = [c for c in AUTRES if c not in base]
    autres = {c: base.pop(c) for c in AUTRES if c in base}
    if manquantes:
        print(f"ATTENTION : arbres et bilans non sauvegardés ({', '.join(manquantes)} manquantes)")
        return
    maintenant = datetime.datetime.now()
    f = DEST_AUTRES / f"{maintenant:%Y-%m-%d} Arbres et bilans.json"
    if f.exists():
        f = DEST_AUTRES / f"{maintenant:%Y-%m-%d} Arbres et bilans {maintenant:%Hh%M%S}.json"
    if subprocess.run(["git", "-C", str(VAULT), "check-ignore", "-q", str(f)]).returncode != 0:
        print(f"ATTENTION : emplacement non privé, arbres et bilans non sauvegardés : {f}")
        return
    DEST_AUTRES.mkdir(exist_ok=True)
    f.write_text(json.dumps(autres, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f.relative_to(VAULT))
    print({c: len(autres[c]) for c in AUTRES})


def main():
    if sys.argv[1:] == ["--journal"]:
        base = depuis_journal()
    else:
        base = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
    sauver_com(base)
    sauver_autres(base)
    manquantes = [c for c in COLLECTIONS if c not in base]
    if manquantes:
        sys.exit(f"Collections manquantes, rien n'est écrit : {', '.join(manquantes)}")

    maintenant = datetime.datetime.now()
    nom = f"{maintenant:%Y-%m-%d} Sauvegarde Pilotage QGI"
    if (DEST / f"{nom}.json").exists() or (DEST / f"{nom}.md").exists():
        nom += f" {maintenant:%Hh%M%S}"
    fichiers = [DEST / f"{nom}.json", DEST / f"{nom}.md"]

    # Les données ne doivent jamais partir sur GitHub.
    for f in fichiers:
        r = subprocess.run(["git", "-C", str(VAULT), "check-ignore", "-q", str(f)])
        if r.returncode != 0:
            sys.exit(f"Emplacement non privé, rien n'est écrit : {f}")

    DEST.mkdir(exist_ok=True)
    anciennes = sorted(DEST.glob("*.json"), key=lambda f: f.stat().st_mtime)
    if anciennes:
        avant_ = json.loads(anciennes[-1].read_text(encoding="utf-8"))
        for c in COLLECTIONS:
            if len(base[c]) < len(avant_.get(c, [])):
                print(f"ATTENTION : {c} en baisse ({len(avant_[c])} puis {len(base[c])})")
    fichiers[0].write_text(json.dumps(base, ensure_ascii=False, indent=1), encoding="utf-8")

    saisies = [d for d in base["semaines"] if any(d["data"].values())]
    md = [
        f"# {nom}",
        "",
        f"Copie des saisies en ligne au {maintenant:%d/%m/%Y à %H:%M}. Outil : [[Cockpit Actions & Pilotage Duo]].",
        f"Copie complète pour restauration : `{fichiers[0].name}`.",
        "",
    ]
    md += tableau("Semaines saisies", saisies,
                  [("Semaine du", "id"), ("Actions", "c"), ("Routine", "routine")])
    # Même règle que l'outil : case cochée ou date antérieure au 30/11/2026.
    def avant(docs):
        return [{"id": d["id"], "data": dict(d["data"], avant=bool(
            d["data"].get("avant") or (d["data"].get("date") or "9999") < "2026-11-30"))} for d in docs]

    md += tableau("Mandats", avant(base["mandats"]),
                  [("Bien", "nom"), ("Date", "date"), ("Provenance", "prov"), ("Avant décembre", "avant"),
                   ("État", "etat"), ("Compromis", "dComp"), ("Acte", "dActe"), ("Honoraires HT", "ca")])
    md += tableau("Estimations", sorted(avant(base["estimations"]), key=lambda d: d["data"].get("date") or ""),
                  [("Bien", "nom"), ("Ville", "ville"), ("Date", "date"), ("Provenance", "prov"),
                   ("Vraie", "vraie"), ("Avant décembre", "avant")])
    md += tableau("Candidats", base["candidats"],
                  [("Nom", "n"), ("Étape", "e"), ("Prochaine action", "a"), ("Date", "d")])
    md += tableau("Tâches", base["taches"],
                  [("Tâche", "t"), ("Domaine", "d"), ("Semaine", "s"), ("Faite le", "fait")])
    md += ["## Réglages modifiés", ""]
    md += [f"- `{d['id']}` : {cellule(d['data'])}" for d in base["reglages"]] or ["Aucun."]
    fichiers[1].write_text("\n".join(md) + "\n", encoding="utf-8")

    for f in fichiers:
        print(f.relative_to(VAULT))
    print({c: len(base[c]) for c in COLLECTIONS}, "semaines saisies :", len(saisies))


if __name__ == "__main__":
    main()
