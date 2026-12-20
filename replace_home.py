from pathlib import Path

root = Path(__file__).parent
pages = root / "src" / "pages.ts"
home = (root / "home-page.txt").read_text(encoding="utf-8")
text = pages.read_text(encoding="utf-8")
start_marker = "export function navPage("
end_marker = "// ─── 随机图片文档（BA / 二次元）───"
assert text.count(start_marker) == 1 and text.count(end_marker) == 1
start = text.index(start_marker)
end = text.index(end_marker)
text = text[:start] + home + text[end:]
pages.write_text(text, encoding="utf-8", newline="\n")
print("homepage replaced; pages lines:", len(text.splitlines()))
