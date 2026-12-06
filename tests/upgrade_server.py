"""Local-only fixture. Serve real v11, then switch to the current working tree."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import subprocess
import tempfile

repo = Path(__file__).resolve().parents[1]
base_release = "0b32a99b7ba780980826e631ed71cd045ef2a6a4"

with tempfile.TemporaryDirectory() as work:
    root = Path(work)
    site = root / "toca-y-aprende"
    site.mkdir()
    with tempfile.TemporaryFile() as archive:
        subprocess.run(["git", "archive", base_release], cwd=repo, stdout=archive, check=True)
        archive.seek(0)
        subprocess.run(["tar", "-xf", "-", "-C", site], stdin=archive, check=True)

    class Handler(SimpleHTTPRequestHandler):
        def do_POST(self):
            if self.path != "/switch-candidate":
                return self.send_error(404)
            shutil.copytree(repo, site, dirs_exist_ok=True, ignore=shutil.ignore_patterns(".git"))
            self.send_response(204)
            self.end_headers()

    with ThreadingHTTPServer(("127.0.0.1", 8750), partial(Handler, directory=root)) as http:
        http.serve_forever()
