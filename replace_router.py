from pathlib import Path

root = Path(__file__).parent
theme = root / "src" / "theme.ts"
router = (root / "router-new.txt").read_text(encoding="utf-8").rstrip() + "\n"
assert "`" not in router, "router JS must not contain backticks"
assert "${" not in router, "router JS must not contain template placeholders"
text = theme.read_text(encoding="utf-8")
start_marker = "// 无刷新前端路由："
end_marker = "\n`\n\nfunction fnv1a(text: string): string {"
start = text.index(start_marker)
end = text.index(end_marker, start)
text = text[:start] + router + "`\n\nfunction fnv1a(text: string): string {" + text[end + len(end_marker):]
theme.write_text(text, encoding="utf-8", newline="\n")
print("router replaced; theme lines:", len(text.splitlines()))
