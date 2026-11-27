"""Genera docs/index.html (un solo archivo autocontenido) a partir de src/."""
from pathlib import Path
root = Path(__file__).parent
src = root / "src"
html = (src / "index.html").read_text(encoding="utf-8")
css = (src / "styles.css").read_text(encoding="utf-8")
js = (src / "data.js").read_text(encoding="utf-8") + "\n" + (src / "app.js").read_text(encoding="utf-8")
html = html.replace('<link rel="stylesheet" href="styles.css">', f"<style>\n{css}\n</style>")
html = html.replace('<script src="data.js"></script>\n<script src="app.js"></script>', f"<script>\n{js}\n</script>")
out = root / "docs"; out.mkdir(exist_ok=True)
(out / "index.html").write_text(html, encoding="utf-8")
(out / ".nojekyll").write_text("", encoding="utf-8")
print("OK", len(html), "bytes")
