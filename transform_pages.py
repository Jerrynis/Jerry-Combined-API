from pathlib import Path
import re

p = Path(__file__).parent / "src" / "pages.ts"
s = p.read_text(encoding="utf-8")
start_marker = "// ─── Shared CSS ───"
end_marker = "// ─── Helpers ───"
assert s.count(start_marker) == 1 and s.count(end_marker) == 1
start = s.index(start_marker)
end = s.index(end_marker)
s = s[:start] + s[end:]
old_import = "import { routes } from './music/routes'"
new_import = old_import + "\nimport { GLASS_CSS, SHARED_JS, BRAND_MARK, uiIcon } from './theme'"
assert s.count(old_import) == 1
s = s.replace(old_import, new_import)
pattern = re.compile(r"\$\{codeBlock\('GET ([^']+)', '([^']+)'\)\}")
s, count = pattern.subn(lambda m: "${endpointBlock(origin, '" + m.group(1) + "', '" + m.group(2) + "')}", s)
p.write_text(s, encoding="utf-8", newline="\n")
print("replaced GET codeBlock calls:", count)
print("lines:", len(s.splitlines()))
