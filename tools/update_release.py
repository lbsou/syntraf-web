#!/usr/bin/env python3
"""Met le site à jour pour une nouvelle version de SYNTRAF : écrit release.js depuis le dossier dist/ de SYNTRAF.

    python tools/update_release.py ../syntraf/dist [--date AAAA-MM-JJ]

Lit dist/SHA256SUMS et la taille de chaque archive (syntraf-<rôle>-<version>-<plateforme>.<ext>). Les archives sont
les fichiers joints de la release GitHub v<version> du dépôt lbsou/syntraf (voir README.md). La date de publication
affichée par la page est celle de cette release GitHub (lue par l'API publique), ou celle donnée par --date.
"""
import datetime
import json
import re
import sys
import urllib.request
import zipfile
from pathlib import Path

REPO = "lbsou/syntraf"  # les packages sont publiés comme release du dépôt du code
NAME = re.compile(r"^syntraf-(server|probe)-([0-9][0-9.]*)-([a-z0-9_-]+?)\.(tar\.gz|zip)$")
OUT = Path(__file__).resolve().parents[1] / "release.js"
USER_SWITCH = re.compile(r"\[switch\]\$User\b", re.IGNORECASE)


def user_install(dist, files):
    """L'installateur Windows de la sonde accepte -User (installation sans droits admin) : la page propose le choix."""
    f = files.get("probe/windows-x86_64")
    if not f:
        return False
    try:
        with zipfile.ZipFile(Path(dist) / f["name"]) as z:
            scripts = [n for n in z.namelist() if n.count("/") == 1 and n.endswith("/install.ps1")]
            if not scripts:
                return False
            text = z.read(scripts[0]).decode("utf-8-sig", errors="replace")
    except zipfile.BadZipFile:  # archive illisible : pas de choix proposé
        return False
    m = re.search(r"param\((.*?)\n\)", text, re.S) or re.search(r"param\(([^)]*)\)", text, re.S)
    return bool(m and USER_SWITCH.search(m.group(1)))


def read(dist):
    dist = Path(dist)
    files, versions = {}, set()
    for line in (dist / "SHA256SUMS").read_text(encoding="ascii").splitlines():
        if not line.strip():
            continue
        digest, name = line.split(None, 1)
        name = name.strip().lstrip("*")
        m = NAME.match(name)
        if not m:
            continue
        role, version, target, _ = m.groups()
        versions.add(version)
        files[f"{role}/{target}"] = {"name": name, "size": (dist / name).stat().st_size, "sha256": digest}
    if len(versions) != 1:
        raise SystemExit(f"une seule version attendue dans SHA256SUMS, trouvé : {sorted(versions) or 'aucune'}")
    version = versions.pop()
    return {"version": version, "tag": f"v{version}",
            "base": f"https://github.com/{REPO}/releases/download/v{version}/", "files": files,
            "userInstall": user_install(dist, files)}


def github_published(tag, fetch=None):
    """Date (AAAA-MM-JJ) de publication de la release TAG de lbsou/syntraf, lue par l'API publique de GitHub."""
    url = f"https://api.github.com/repos/{REPO}/releases/tags/{tag}"
    if fetch is None:
        def fetch(u):
            req = urllib.request.Request(u, headers={"Accept": "application/vnd.github+json",
                                                     "User-Agent": "syntraf-web-update-release"})
            with urllib.request.urlopen(req, timeout=15) as r:
                return json.load(r)
    try:
        return checked_date(str(fetch(url)["published_at"])[:10])
    except Exception as exc:  # noqa: BLE001 - réseau, release absente, réponse inattendue
        raise SystemExit(f"date de publication de {tag} introuvable sur GitHub ({type(exc).__name__}: {exc}) : "
                         f"la donner avec --date AAAA-MM-JJ")


def checked_date(text):
    try:
        return datetime.date.fromisoformat(text).isoformat()
    except ValueError:
        raise SystemExit(f"date invalide : {text!r} (attendu AAAA-MM-JJ)")


def main():
    args = sys.argv[1:]
    date = None
    if len(args) == 3 and args[1] == "--date":
        date = checked_date(args[2])
        args = args[:1]
    if len(args) != 1:
        raise SystemExit(__doc__)
    release = read(args[0])
    release["published"] = date or github_published(release["tag"])
    OUT.write_text("// Généré par tools/update_release.py : ne pas modifier à la main.\nwindow.SYNTRAF_RELEASE = "
                   + json.dumps(release, indent=2) + ";\n", encoding="utf-8")
    print(f"release.js : SYNTRAF {release['version']} publiée le {release['published']}, "
          f"{len(release['files'])} archives")


if __name__ == "__main__":
    main()
