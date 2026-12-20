from pathlib import Path
import re

root = Path(__file__).parent
pages = (root / "src" / "pages.ts").read_text(encoding="utf-8")
css = (root / "editorial.css").read_text(encoding="utf-8")
classes = set()
for m in re.finditer(r'class="([^"]+)"', pages):
    raw = m.group(1)
    raw = re.sub(r"\$\{[^}]*\}", " ", raw)
    for token in raw.split():
        if re.fullmatch(r"[A-Za-z_][A-Za-z0-9_-]*", token):
            classes.add(token)
# Classes created dynamically by page scripts.
for m in re.finditer(r"(?:className|classList\.(?:add|remove|toggle))\s*[=(]\s*'([^']+)'", pages):
    for token in m.group(1).split():
        if re.fullmatch(r"[A-Za-z_][A-Za-z0-9_-]*", token):
            classes.add(token)
css_classes = set(re.findall(r"\.([A-Za-z_][A-Za-z0-9_-]*)", css))
missing = sorted(c for c in classes if c not in css_classes and c not in {"is-active", "is-loading", "is-ready", "copied"})
print("classes referenced in pages.ts:", len(classes))
print("missing from CSS:", missing)
