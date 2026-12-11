#!/usr/bin/env python3
"""Sequential storefront language smoke. Usage: smoke-market-lang.py <fi|se|dk|de|fr|at|nl>"""
from __future__ import annotations

import json
import re
import sys
import urllib.error
import urllib.request
from html import unescape

CONFIG = {
    "fi": {
        "port": 3003,
        "lang": "fi",
        "pages": {
            "home": "/",
            "products": "/tuotteet",
            "product": "/tuotteet/keskikokoiset-nyoripussit",
            "kb": "/tietopankki",
            "kbArticle": "/tietopankki/puuvilla-ja-canvas",
            "about": "/meista",
            "contact": "/yhteystiedot",
            "privacy": "/tietosuoja",
            "terms": "/myyntiehdot",
        },
        "must": {
            "home": ["Tuotteet", "Yhteystiedot", "Tietopankki", "Pyydä tarjous", "Kangaskassit", "Paperikassit"],
            "products": ["Ympäristöystävälliset tuotteet"],
            "product": ["Keskikokoiset nyöripussit", "Miten voin tehdä tilauksen"],
            "kb": ["Tietopankki"],
            "kbArticle": ["Tietopankki"],
            "about": ["Meistä"],
            "contact": ["Yhteystiedot"],
            "privacy": ["Tietosuoja"],
            "terms": ["myyntiehdot"],
        },
        "forbid": [
            "Teadmistebaas",
            "Küsi pakkumist",
            "Öko toode",
            "Begär offert",
            "Bed om tilbud",
            "Angebot anfordern",
            "Kunskapsbank",
            "Vidensbank",
            "Wissensdatenbank",
            "Paberkotid ja riidest",
            "Kuidas tellida",
        ],
        "redirects": [("/tooted", "/tuotteet"), ("/teadmistebaas", "/tietopankki"), ("/privaatsus", "/tietosuoja")],
    },
    "se": {
        "port": 3004,
        "lang": "sv",
        "pages": {
            "home": "/",
            "products": "/produkter",
            "product": "/produkter/medelstora-snorpasar",
            "kb": "/kunskapsbank",
            "kbArticle": "/kunskapsbank/bomull-eller-canvas",
            "about": "/om-oss",
            "contact": "/kontakt",
            "privacy": "/integritet",
            "terms": "/kopvillkor",
        },
        "must": {
            "home": ["Produkter", "Kontakt", "Kunskapsbank", "Begär offert", "Tygpåsar", "Papperspåsar"],
            "products": ["Miljövänliga produkter"],
            "product": ["Medelstora snörpåsar", "Hur gör jag en beställning"],
            "kb": ["Kunskapsbank"],
            "kbArticle": ["Kunskapsbank"],
            "about": ["Om oss"],
            "contact": ["Kontakt"],
            "privacy": ["Integritet"],
            "terms": ["köpvillkor"],
        },
        "forbid": [
            "Teadmistebaas",
            "Tietopankki",
            "Küsi pakkumist",
            "Öko toode",
            "Pyydä tarjous",
            "Tuotteet",
            "Yhteystiedot",
            "Bed om tilbud",
            "Angebot anfordern",
            "Vidensbank",
            "Wissensdatenbank",
            "Ilmainen toimitus",
            "Meistä",
        ],
        "redirects": [("/tooted", "/produkter"), ("/teadmistebaas", "/kunskapsbank"), ("/privaatsus", "/integritet")],
    },
    "dk": {
        "port": 3005,
        "lang": "da",
        "pages": {
            "home": "/",
            "products": "/produkter",
            "product": "/produkter/mellemstore-snoreposer",
            "kb": "/vidensbank",
            "kbArticle": "/vidensbank/bomuld-eller-canvas",
            "about": "/om-os",
            "contact": "/kontakt",
            "privacy": "/privatliv",
            "terms": "/salgsbetingelser",
        },
        "must": {
            "home": ["Produkter", "Kontakt", "Vidensbank", "Bed om tilbud", "Stofposer", "Papirsposer"],
            "products": ["Miljøvenlige produkter"],
            "product": ["Mellemstore snoreposer", "Hvordan afgiver jeg en bestilling"],
            "kb": ["Vidensbank"],
            "kbArticle": ["Vidensbank"],
            "about": ["Om os"],
            "contact": ["Kontakt"],
            "privacy": ["Privatliv"],
            "terms": ["Salgsbetingelser"],
        },
        "forbid": [
            "Teadmistebaas",
            "Tietopankki",
            "Kunskapsbank",
            "Küsi pakkumist",
            "Öko toode",
            "Pyydä tarjous",
            "Tuotteet",
            "Yhteystiedot",
            "Begär offert",
            "Angebot anfordern",
            "Wissensdatenbank",
            "Ilmainen toimitus",
            "Meistä",
            "Tygpåsar",
        ],
        "redirects": [("/tooted", "/produkter"), ("/teadmistebaas", "/vidensbank"), ("/privaatsus", "/privatliv")],
    },
    "de": {
        "port": 3006,
        "lang": "de",
        "pages": {
            "home": "/",
            "products": "/produkte",
            "product": "/produkte/mittelgrosse-kordelzugbeutel",
            "kb": "/wissensdatenbank",
            "kbArticle": "/wissensdatenbank/baumwolle-oder-canvas",
            "about": "/ueber-uns",
            "contact": "/kontakt",
            "privacy": "/datenschutz",
            "terms": "/agb",
        },
        "must": {
            "home": ["Produkte", "Kontakt", "Wissensdatenbank", "Angebot anfordern", "Stofftaschen", "Papiertaschen"],
            "products": ["Umweltfreundliche Produkte"],
            "product": ["Mittelgroße Kordelzugbeutel", "Wie kann ich eine Bestellung aufgeben"],
            "kb": ["Wissensdatenbank"],
            "kbArticle": ["Wissensdatenbank"],
            "about": ["Über uns"],
            "contact": ["Kontakt"],
            "privacy": ["Datenschutz"],
            "terms": ["Verkaufsbedingungen"],
        },
        "forbid": [
            "Teadmistebaas",
            "Tietopankki",
            "Kunskapsbank",
            "Vidensbank",
            "Küsi pakkumist",
            "Öko toode",
            "Pyydä tarjous",
            "Tuotteet",
            "Yhteystiedot",
            "Begär offert",
            "Bed om tilbud",
            "Ilmainen toimitus",
            "Meistä",
            "Tygpåsar",
            "Stofposer",
        ],
        "redirects": [("/tooted", "/produkte"), ("/teadmistebaas", "/wissensdatenbank"), ("/privaatsus", "/datenschutz")],
    },
    "fr": {
        "port": 3007,
        "lang": "fr",
        "pages": {
            "home": "/",
            "products": "/produits",
            "product": "/produits/sacs-a-cordon-moyens",
            "kb": "/base-de-connaissances",
            "kbArticle": "/base-de-connaissances/coton-ou-canvas",
            "about": "/a-propos",
            "contact": "/contact",
            "privacy": "/confidentialite",
            "terms": "/cgv",
        },
        "must": {
            "home": [
                "Produits",
                "Contact",
                "Base de connaissances",
                "Demander un devis",
                "Sacs en tissu",
                "Sacs en papier",
            ],
            "products": ["Produits écologiques"],
            "product": ["Sacs à cordon moyens", "Comment passer commande"],
            "kb": ["Base de connaissances"],
            "kbArticle": ["Base de connaissances"],
            "about": ["À propos"],
            "contact": ["Contact"],
            "privacy": ["confidentialité"],
            "terms": ["CGV"],
        },
        "forbid": [
            "Teadmistebaas",
            "Tietopankki",
            "Kunskapsbank",
            "Vidensbank",
            "Wissensdatenbank",
            "Küsi pakkumist",
            "Öko toode",
            "Pyydä tarjous",
            "Tuotteet",
            "Yhteystiedot",
            "Begär offert",
            "Bed om tilbud",
            "Angebot anfordern",
            "Ilmainen toimitus",
            "Meistä",
            "Tygpåsar",
            "Stofposer",
            "Stofftaschen",
        ],
        "redirects": [
            ("/tooted", "/produits"),
            ("/teadmistebaas", "/base-de-connaissances"),
            ("/privaatsus", "/confidentialite"),
        ],
    },
    "at": {
        "port": 3008,
        "lang": "de",
        "pages": {
            "home": "/",
            "products": "/produkte",
            "product": "/produkte/mittelgrosse-kordelzugbeutel",
            "kb": "/wissensdatenbank",
            "kbArticle": "/wissensdatenbank/baumwolle-oder-canvas",
            "about": "/ueber-uns",
            "contact": "/kontakt",
            "privacy": "/datenschutz",
            "terms": "/agb",
        },
        "must": {
            "home": [
                "Produkte",
                "Kontakt",
                "Wissensdatenbank",
                "Angebot anfordern",
                "Stofftaschen",
                "Papiertaschen",
            ],
            "products": ["Umweltfreundliche Produkte"],
            "product": ["Mittelgroße Kordelzugbeutel", "Wie kann ich eine Bestellung aufgeben"],
            "kb": ["Wissensdatenbank"],
            "kbArticle": ["Wissensdatenbank"],
            "about": ["Über uns"],
            "contact": ["Kontakt"],
            "privacy": ["Datenschutz"],
            "terms": ["Verkaufsbedingungen"],
        },
        "forbid": [
            "Teadmistebaas",
            "Tietopankki",
            "Kunskapsbank",
            "Vidensbank",
            "Base de connaissances",
            "Küsi pakkumist",
            "Öko toode",
            "Pyydä tarjous",
            "Tuotteet",
            "Yhteystiedot",
            "Begär offert",
            "Bed om tilbud",
            "Demander un devis",
            "Ilmainen toimitus",
            "Meistä",
            "Tygpåsar",
            "Stofposer",
            "Deutschland",
        ],
        "redirects": [
            ("/tooted", "/produkte"),
            ("/teadmistebaas", "/wissensdatenbank"),
            ("/privaatsus", "/datenschutz"),
        ],
    },
    "nl": {
        "port": 3009,
        "lang": "nl",
        "pages": {
            "home": "/",
            "products": "/producten",
            "product": "/producten/middelgrote-trekkoordtassen",
            "kb": "/kennisbank",
            "kbArticle": "/kennisbank/katoen-of-canvas",
            "about": "/over-ons",
            "contact": "/contact",
            "privacy": "/privacy",
            "terms": "/algemene-voorwaarden",
        },
        "must": {
            "home": [
                "Producten",
                "Contact",
                "Kennisbank",
                "Offerte aanvragen",
                "Stoffen tassen",
                "Papieren tassen",
            ],
            "products": ["Ecologische tassen", "Producten"],
            "product": ["Middelgrote trekkoordtassen", "Hoe kan ik een bestelling plaatsen"],
            "kb": ["Kennisbank"],
            "kbArticle": ["Kennisbank"],
            "about": ["Over ons"],
            "contact": ["Contact"],
            "privacy": ["Privacy"],
            "terms": ["Algemene voorwaarden"],
        },
        "forbid": [
            "Teadmistebaas",
            "Tietopankki",
            "Kunskapsbank",
            "Vidensbank",
            "Wissensdatenbank",
            "Base de connaissances",
            "Küsi pakkumist",
            "Öko toode",
            "Pyydä tarjous",
            "Tuotteet",
            "Yhteystiedot",
            "Begär offert",
            "Bed om tilbud",
            "Angebot anfordern",
            "Demander un devis",
            "Ilmainen toimitus",
            "Meistä",
            "Tygpåsar",
            "Stofposer",
            "Stofftaschen",
            "Sacs en tissu",
        ],
        "redirects": [
            ("/tooted", "/producten"),
            ("/teadmistebaas", "/kennisbank"),
            ("/privaatsus", "/privacy"),
        ],
    },
}


def fetch(url: str) -> tuple[int, str]:
    req = urllib.request.Request(url, headers={"User-Agent": "smoke-market-lang"})
    with urllib.request.urlopen(req, timeout=60) as res:
        return res.status, res.read().decode("utf-8", "replace")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):  # noqa: ANN001
        return None


def check_redirects(port: int, pairs: list[tuple[str, str]]) -> list[str]:
    opener = urllib.request.build_opener(NoRedirect)
    issues: list[str] = []
    for et, local in pairs:
        url = f"http://127.0.0.1:{port}{et}"
        try:
            opener.open(url, timeout=20)
            issues.append(f"redirect {et}: expected 301, got 200")
        except urllib.error.HTTPError as e:
            loc = e.headers.get("Location", "")
            ok = e.code in (301, 308) and local in loc
            print(("PASS" if ok else "FAIL"), "redirect", et, "->", loc, e.code)
            if not ok:
                issues.append(f"redirect {et} -> {loc} ({e.code})")
        except Exception as e:  # noqa: BLE001
            issues.append(f"redirect {et}: {e}")
            print("FAIL redirect", et, e)
    return issues


def run(market: str) -> int:
    cfg = CONFIG[market]
    port = cfg["port"]
    issues: list[str] = []
    for name, path in cfg["pages"].items():
        url = f"http://127.0.0.1:{port}{path}"
        try:
            status, html = fetch(url)
        except Exception as e:  # noqa: BLE001
            print("FAIL", name, "ERR", e)
            issues.append(f"{name}: {e}")
            continue
        title_m = re.search(r"<title>([^<]+)", html)
        title = unescape(title_m.group(1)) if title_m else "?"
        soft404 = "could not be found" in html and "404:" in (title or "")
        lang_ok = f'lang="{cfg["lang"]}"' in html
        missing = [n for n in cfg["must"][name] if n.lower() not in html.lower()]
        leaks = [f for f in cfg["forbid"] if f in html]
        ok = status == 200 and not soft404 and lang_ok and not missing and not leaks
        print(("PASS" if ok else "FAIL"), name, status, f"soft404={soft404}", "title=", title[:80])
        if not lang_ok:
            issues.append(f"{name}: bad lang")
        if soft404:
            issues.append(f"{name}: soft404")
        if status != 200:
            issues.append(f"{name}: status {status}")
        if missing:
            print("  missing", missing)
            issues.append(f"{name}: missing {missing}")
        if leaks:
            print("  leaks", leaks)
            issues.append(f"{name}: leaks {leaks}")

    issues.extend(check_redirects(port, cfg["redirects"]))
    print(f"\n{market.upper()} SUMMARY", "PASS" if not issues else "FAIL", f"({len(issues)} issues)")
    for i in issues:
        print(" -", i)
    return 0 if not issues else 1


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in CONFIG:
        print("usage: smoke-market-lang.py <fi|se|dk|de|fr|at|nl>", file=sys.stderr)
        sys.exit(2)
    sys.exit(run(sys.argv[1]))
