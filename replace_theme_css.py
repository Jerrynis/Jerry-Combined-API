from pathlib import Path

root = Path(__file__).parent
theme = root / "src" / "theme.ts"
css = (root / "editorial.css").read_text(encoding="utf-8").rstrip() + "\n"
assert "`" not in css, "CSS must not contain backticks"
assert "${" not in css, "CSS must not contain template placeholders"
text = theme.read_text(encoding="utf-8")
start_marker = "export const GLASS_CSS = `"
end_marker = "// ── Shared browser helpers"
start = text.index(start_marker)
end = text.index(end_marker)
text = text[:start] + "export const GLASS_CSS = `\n" + css + "`\n\n" + text[end:]
icon_line = "export const SITE_ICON_URL = 'https://www.jerrynis.com/favicon/icon.png'"
if "export const API_ORIGIN" not in text:
    assert icon_line in text
    text = text.replace(icon_line, "export const API_ORIGIN = 'https://api.jerrynis.com'\n" + icon_line)
theme.write_text(text, encoding="utf-8", newline="\n")
print("GLASS_CSS replaced; theme lines:", len(text.splitlines()))
