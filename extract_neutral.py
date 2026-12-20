from pathlib import Path
import json

root = Path(__file__).parent
map_path = root.parent / ".artifacts" / "target-dry-run" / "index.js.map"
data = json.loads(map_path.read_text(encoding="utf-8"))
out = root / "neutral-src"
out.mkdir(exist_ok=True)
wanted = {"theme.ts", "pages.ts", "index.ts"}
found = set()
for name, content in zip(data["sources"], data["sourcesContent"]):
    base = name.replace("\\", "/").split("/")[-1]
    if base in wanted and content is not None:
        (out / base).write_text(content, encoding="utf-8", newline="\n")
        found.add(base)
        print("extracted", base, "chars", len(content), "lines", len(content.splitlines()))
assert found == wanted, found
assert "card--ba" in (out / "theme.ts").read_text(encoding="utf-8")
assert "hero-console" in (out / "pages.ts").read_text(encoding="utf-8")
