from pathlib import Path

root = Path(__file__).parent
theme = root / "src" / "theme.ts"
runtime = (root / "client-runtime.js").read_text(encoding="utf-8").rstrip() + "\n"
assert "`" not in runtime, "client runtime must not contain backticks"
assert "${" not in runtime, "client runtime must not contain template placeholders"
text = theme.read_text(encoding="utf-8")
marker = "export const SHARED_JS = "
idx = text.index(marker)
text = text[:idx] + "export const SHARED_JS = String.raw`\n" + runtime + "`\n"
theme.write_text(text, encoding="utf-8", newline="\n")
print("SHARED_JS replaced; theme lines:", len(text.splitlines()))
