"""tools/update_release.py : release.js reflète exactement dist/SHA256SUMS."""
import importlib.util
import json
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("update_release", ROOT / "tools" / "update_release.py")
ur = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ur)


def make_dist(tmp_path, names):
    for n in names:
        (tmp_path / n).write_bytes(b"x" * 10)
    (tmp_path / "SHA256SUMS").write_text("".join(f"{'a' * 64}  {n}\n" for n in names), encoding="ascii")
    return tmp_path


def test_reads_every_package_with_its_size_and_digest(tmp_path):
    d = make_dist(tmp_path, ["syntraf-server-0.45.3-linux-x86_64.tar.gz", "syntraf-probe-0.45.3-windows-x86_64.zip",
                             "syntraf-probe-0.45.3-linux-musl-x86_64.tar.gz"])
    r = ur.read(d)
    assert r["version"] == "0.45.3" and r["tag"] == "v0.45.3"
    assert r["base"] == "https://github.com/lbsou/syntraf/releases/download/v0.45.3/"  # publiés avec le code
    assert set(r["files"]) == {"server/linux-x86_64", "probe/windows-x86_64", "probe/linux-musl-x86_64"}
    assert r["files"]["probe/windows-x86_64"] == {"name": "syntraf-probe-0.45.3-windows-x86_64.zip", "size": 10,
                                                   "sha256": "a" * 64}
    json.dumps(r)


def test_refuses_a_mix_of_versions(tmp_path):
    d = make_dist(tmp_path, ["syntraf-server-0.45-linux-x86_64.tar.gz", "syntraf-probe-0.46-linux-x86_64.tar.gz"])
    with pytest.raises(SystemExit):
        ur.read(d)


def test_every_platform_offered_by_the_page_is_known():
    js = (ROOT / "assets" / "app.js").read_text(encoding="utf-8")
    for target in ("linux-x86_64", "linux-musl-x86_64", "windows-x86_64", "macos-arm64"):
        assert f'"{target}"' in js


def test_the_publication_date_comes_from_the_github_release():
    seen = []

    def fetch(url):
        seen.append(url)
        return {"published_at": "2026-11-30T22:09:23Z"}
    assert ur.github_published("v0.45.116", fetch) == "2026-11-30"
    assert seen == ["https://api.github.com/repos/lbsou/syntraf/releases/tags/v0.45.116"]


def test_an_unreachable_github_asks_for_the_date_instead_of_guessing():
    def fetch(url):
        raise OSError("réseau coupé")
    with pytest.raises(SystemExit, match="--date"):
        ur.github_published("v0.45.116", fetch)


def test_a_given_date_must_be_a_real_date():
    assert ur.checked_date("2026-11-30") == "2026-11-30"
    for bad in ("30/11/2026", "2026-13-01", ""):
        with pytest.raises(SystemExit):
            ur.checked_date(bad)


def test_the_page_shows_the_publication_date_in_both_languages():
    js = (ROOT / "assets" / "app.js").read_text(encoding="utf-8")
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert 'id="published"' in html and "R.published" in js
    assert "publiée le {d}" in js and "published on {d}" in js
