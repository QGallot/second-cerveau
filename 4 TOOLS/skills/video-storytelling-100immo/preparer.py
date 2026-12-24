# Prépare un montage "storytelling 100% Immo" à partir de <dossier_video>/recit.json
# Produit : musique.mp3, derush/reel.mp4 (cuts calés sur la musique, piste muette),
# derush/reel.json (texte narratif minuté), logos-fin.png et plan.json (moteur La Fabrik).
# Usage : ~/Desktop/GÉRARD/venv/bin/python -I preparer.py <dossier_video>
import subprocess, os, sys, json, numpy as np
from PIL import Image

HOME = os.path.expanduser
FF = HOME("~/Desktop/GÉRARD/bin/ffmpeg")
ASSETS = HOME("~/Desktop/GÉRARD/miniature/assets/")
SONS = HOME("~/Documents/Mes vidéos/sons/")

if len(sys.argv) != 2:
    sys.exit("Usage : preparer.py <dossier_video>")
D = os.path.abspath(sys.argv[1]); W = D + "/work"
R = json.load(open(D + "/recit.json"))
os.makedirs(W, exist_ok=True); os.makedirs(D + "/derush", exist_ok=True)

rush = lambda nom: os.path.join(HOME(R["rushs"]), nom)
MUS = HOME(R["musique"]) if "/" in R["musique"] else SONS + R["musique"]
DEPART = R["depart_musique"]
manquants = [f for f in [MUS] + [rush(c[0]) for e in R["ecrans"] for c in e["cuts"]] if not os.path.exists(f)]
if manquants:
    sys.exit("Fichiers introuvables :\n" + "\n".join(sorted(set(manquants))))

# Tempo et phase mesurés sur l'extrait utilisé
y = subprocess.run([FF, "-v", "error", "-ss", str(DEPART), "-t", "30", "-i", MUS, "-ac", "1", "-ar", "22050", "-f", "f32le", "-"],
                   capture_output=True, check=True).stdout
a = np.frombuffer(y, dtype=np.float32); h = 256
e = np.array([np.sqrt((a[i:i+h]**2).mean()) for i in range(0, len(a)-h, h)])
d = np.maximum(0, np.diff(e)); t = np.arange(len(d)) * h / 22050
score = lambda b, p: d[np.abs(((t-p)/b+0.5) % 1-0.5)*b < 0.025].mean()
tmin, tmax = R.get("temps_recherche", [0.40, 0.60])
_, B, PH = max((score(b, p), b, p) for b in np.arange(tmin, tmax, 0.0002) for p in np.arange(0, b, 0.008))
print(f"temps {B:.4f} s ({60/B:.0f} BPM), phase {PH:.3f} s")
subprocess.run([FF, "-v", "error", "-y", "-ss", f"{DEPART+PH:.3f}", "-t", "45", "-i", MUS, "-c:a", "libmp3lame", "-q:a", "2", D + "/musique.mp3"], check=True)

# Texte narratif minuté et mots géants (tout le texte est en mot géant : aucun sous-titre)
cuts = []; mots = []; forts = []; roulettes = []; T = 0

def ajoute(txt, debut, pas):
    i = len(mots)
    for k, w in enumerate(txt.split()):
        mots.append({"w": w, "t0": round(debut+k*pas, 3), "t1": round(debut+k*pas+pas*.8, 3)})
    return [i, len(mots)-1]

for ec in R["ecrans"]:
    haut, gros, bas, coul = ec.get("haut"), ec["gros"], ec.get("bas"), ec["couleur"]
    t0 = T
    for c in ec["cuts"]:
        f, s, nb = c[:3]; cadre = c[3] if len(c) > 3 else None
        cuts.append((f, s, T, T+nb*B, cadre)); T += nb*B
    ft = {"couleur": coul, "devant": True, "y": ec.get("y", 1290), "taille": 230, "garde": 6, "entree": ec.get("entree", "zoom" if coul == "accent" else "bas")}
    nh = len(haut.split()) if haut else 0
    if haut:
        ft["haut"] = ajoute(haut, t0+0.02, 0.07); ft["haut_affiche"] = haut
    tg = t0+0.08+nh*0.07
    ft["gros"] = ajoute(gros, tg, 0.1); ft["affiche"] = gros
    if bas:
        ft["bas"] = ajoute(bas, tg+0.55, 0.09); ft["bas_affiche"] = bas
    forts.append(ft)
    # Roulette de cartes facultative : "cartes": [{"titre":..., "sous":..., "icone":...}] réparties sur la durée de l'écran
    if ec.get("cartes"):
        n = len(ec["cartes"]); pas = (T - t0 - 1.0) / n; items = []
        for k, cd in enumerate(ec["cartes"]):
            idx = ajoute(cd["titre"].split()[0], t0 + 0.5 + k*pas, 0.05)[0]
            items.append({"a": idx, "titre": cd["titre"], "sous": cd.get("sous", ""), "icone": cd.get("icone", "")})
        roulettes.append({"y": ec.get("roulette_y", 1080), "tient": ec.get("tient", 1.0), "items": items})

# Découpe des rushs (4K vertical ramené en 1080x1920, 30 i/s)
vf = "fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,format=yuv420p"
files = []
for i, (f, s, a0, a1, cadre) in enumerate(cuts):
    nf = round(a1*30)-round(a0*30); out = f"{W}/c{i:02d}.mp4"; files.append(out)
    sig = f"{rush(f)}-{s}-{nf}-{cadre}"
    # Cadrage facultatif : {"zoom": 2, "x": 1, "y": 0.5} (x, y de 0 = gauche/haut à 1 = droite/bas)
    pre = ""
    if cadre:
        z = cadre.get("zoom", 1); cx = cadre.get("x", 0.5); cy = cadre.get("y", 0.5)
        pre = f"crop=iw/{z}:ih/{z}:(iw-iw/{z})*{cx}:(ih-ih/{z})*{cy},"
    if os.path.exists(out) and os.path.exists(out+".sig") and open(out+".sig").read() == sig:
        continue
    subprocess.run([FF, "-v", "error", "-y", "-ss", str(s), "-i", rush(f), "-an", "-vf", pre+vf+",tpad=stop_mode=clone:stop_duration=1",
                    "-frames:v", str(nf), "-c:v", "libx264", "-preset", "fast", "-crf", "15", out], check=True)
    open(out+".sig", "w").write(sig)
open(W+"/list.txt", "w").write("".join("file '%s'\n" % x.replace("'", "'\\''") for x in files))
DUREE = round(T*30)/30
subprocess.run([FF, "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", W+"/list.txt", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
                "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-t", f"{DUREE:.4f}", D+"/derush/reel.mp4"], check=True)
json.dump({"titre": R["titre"], "vitesse": 1, "fps": 30, "duree": DUREE,
           "segments": [{"rush": f, "src0": s, "src1": round(s+a1-a0, 3), "t0": round(a0, 3), "t1": round(a1, 3)} for f, s, a0, a1, _ in cuts],
           "mots": mots}, open(D+"/derush/reel.json", "w"), ensure_ascii=False, indent=1)

# Logos de la carte de fin (100% Immo + M6), sauf fin personnalisée (R["fin"]["logo"], ex. vidéo de location)
if "logo" not in R["fin"]:
  l1 = Image.open(ASSETS+"logos-haut-blancs.png").convert("RGBA")
  l1 = l1.crop(l1.getbbox())
  l2 = Image.open(ASSETS+"bandeau-m6.png").convert("RGBA"); l2 = l2.crop(l2.getbbox())
  l1 = l1.resize((900, round(l1.height*900/l1.width))); l2 = l2.resize((640, round(l2.height*640/l2.width)))
  c = Image.new("RGBA", (900, l1.height+60+l2.height), (0, 0, 0, 0))
  c.alpha_composite(l1, (0, 0)); c.alpha_composite(l2, (130, l1.height+60)); c.save(D+"/logos-fin.png")

# Mention contractuelle M6, "100% Immo" insécable
CTA = R["fin"].get("cta", "Retrouvez Quentin dans l'émission *100% Immo*")
json.dump({"titre": R["titre"], "style_montage": "edito-quentin", "style": {"punch": R.get("punch", 1.1)}, "forts": forts, "roulettes": roulettes,
           "fin": {"duree": 3.8, "logo": R["fin"].get("logo", "logos-fin.png"), "question": R["fin"]["question"], "cta": CTA, "commentaire": R["fin"]["commentaire"]},
           "son": {"musique": "musique.mp3", "gain_musique": 1.0}}, open(D+"/plan.json", "w"), ensure_ascii=False, indent=1)
temps = [round(f["gros"] and mots[f["gros"][0]]["t0"] + 0.8, 1) for f in forts]
print(f"{len(cuts)} plans, durée {DUREE} s + 3.8 s de fin")
print("stills :", ",".join(map(str, [0.1] + temps + [round(DUREE+2.5, 1)])))
