#!/usr/bin/env python3
"""Prépare l'aperçu d'un contenu pour le Calendrier Communication.

Usage : python3 -I preparer_medias.py <id de publication> "<dossier du contenu>" <dossier de travail>

Dossier vidéo : un .mp4, miniature.jpg, descriptions.md.
Dossier carrousel : slide-XX.png et legende.md.
Écrit dans le dossier de travail les fichiers allégés à envoyer comme assets
(<id>.mp4, <id>-mini.jpg, <id>-sXX.jpg) et <id>.json (textes, à valider, source).
L'original n'est jamais modifié.
"""
import json, os, re, subprocess, sys, unicodedata

FF = os.path.expanduser("~/Desktop/GÉRARD/bin/ffmpeg")


def parse(md):
    secs, cur = [], None
    for l in md.splitlines():
        if l.startswith("## "):
            cur = [l[3:].strip(), []]; secs.append(cur); continue
        if cur: cur[1].append(l)
    out, notes = [], []
    for name, lines in secs:
        if name.lower().startswith(("à valider", "à savoir")):
            notes += [l.strip()[1:].strip() for l in lines if l.strip().startswith("-")]; continue
        body = "\n".join(l for l in lines if l.strip() != "---")
        if "```" in body:
            sub, buf = "", None
            for l in lines:
                if buf is not None:
                    if l.startswith("```"):
                        out.append({"reseau": name + (" · " + sub if sub else ""), "texte": "\n".join(buf).strip()}); buf = None; sub = ""
                    else: buf.append(l)
                    continue
                if l.startswith("```"): buf = []; continue
                m = re.match(r"^\**(Titre|Description)\s*:", l)
                if m: sub = m.group(1)
            continue
        parts = re.split(r"^\*\*(Titre|Description)\s*:\*\*\s*", body, flags=re.M)
        if len(parts) > 1:
            for k in range(1, len(parts), 2): out.append({"reseau": name + " · " + parts[k], "texte": parts[k + 1].strip()})
        elif body.strip(): out.append({"reseau": name, "texte": body.strip()})
    return out, notes


def ff(*a): subprocess.run([FF, "-y", "-loglevel", "error", *a], check=True)


def main(pid, d, out):
    os.makedirs(out, exist_ok=True)
    files = {unicodedata.normalize("NFC", f): f for f in os.listdir(d)}
    res = {"source": d.split("GÉRARD/", 1)[-1]}
    mp4 = [f for f in files.values() if f.lower().endswith(".mp4")]
    slides = sorted(f for f in files.values() if f.startswith("slide-"))
    if mp4:
        ff("-i", os.path.join(d, mp4[0]), "-vf", "scale=720:-2", "-c:v", "libx264", "-preset", "medium", "-crf", "27",
           "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", f"{out}/{pid}.mp4")
        if "miniature.jpg" in files:
            ff("-i", os.path.join(d, files["miniature.jpg"]), "-vf", "scale=540:-2", "-q:v", "4", f"{out}/{pid}-mini.jpg")
    for k, f in enumerate(slides, 1):
        ff("-i", os.path.join(d, f), "-vf", "scale=720:-2", "-q:v", "3", f"{out}/{pid}-s{k:02d}.jpg")
    txt = files.get("descriptions.md") or files.get("legende.md")
    if txt:
        res["textes"], res["avalider"] = parse(open(os.path.join(d, txt), encoding="utf-8").read())
    json.dump(res, open(f"{out}/{pid}.json", "w"), ensure_ascii=False, indent=1)
    print(f"{pid} : vidéo {bool(mp4)}, slides {len(slides)}, textes {len(res.get('textes', []))}")


if __name__ == "__main__":
    if len(sys.argv) != 4: sys.exit(__doc__)
    main(*sys.argv[1:])
