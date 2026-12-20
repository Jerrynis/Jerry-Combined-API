from pathlib import Path
import json

root = Path(__file__).parent
map_path = root.parent / ".artifacts" / "target-dry-run-restored" / "index.js.map"
data = json.loads(map_path.read_text(encoding="utf-8"))
by_name = {}
for name, content in zip(data["sources"], data["sourcesContent"]):
    if content is None:
        continue
    key = name.replace("\\", "/").split("src/", 1)[-1]
    by_name[key] = content

required = {
    "index.ts": [("ASSET_VERSION", False), ("buildPageBundle", False), ("handleBa", True)],
    "pages.ts": [("data-wallpaper-refresh", True), ("prefetchRoute", False), ("X-Jerry-Route", False), ("imagePreviewScript(defaultEndpoint: string, caption: string)", True)],
    "theme.ts": [("wallpaper-refresh", True), ("ASSET_VERSION", False), ("function fetchRoute", False), ("orientation=auto&t=", False), (".hero-console {", True), (".card {", True)],
    "shared.ts": [("newImageSeed", False), ("RANDOM_IMAGE_CACHE", False)],
    "picstore.ts": [("cacheControl", False)],
    "ba/handler.ts": [("newImageSeed", False), ("seedUrl", False), ("servePic(getRandomImagePic(seed || undefined), ctx)", True)],
    "anime/handler.ts": [("newImageSeed", False), ("seedUrl", False), ("servePic(pickFromPool(pool, seed || undefined), ctx)", True)],
}
for name, rules in required.items():
    assert name in by_name, f"missing {name}"
    for needle, expected in rules:
        assert (needle in by_name[name]) == expected, f"{name}: {needle} expected {expected}"

out = root / "restored-src"
out.mkdir(exist_ok=True)
for name in required:
    p = out / name
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(by_name[name], encoding="utf-8", newline="\n")
    print("extracted", name, len(by_name[name]), "chars", len(by_name[name].splitlines()), "lines")
print("RESTORE_POINT_OK")
