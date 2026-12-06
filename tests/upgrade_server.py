"""Local-only fixture. Serve real v1, then switch to the current working tree."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
import subprocess
import tempfile

repo = Path(__file__).resolve().parents[1]
v1 = "1f51fa5959bfd90a5d58cb637b7d5d3ddf6869b4"

with tempfile.TemporaryDirectory() as work:
    root = Path(work)
    site = root / "toca-y-aprende"
    site.mkdir()
    with tempfile.TemporaryFile() as archive:
        subprocess.run(["git", "archive", v1], cwd=repo, stdout=archive, check=True)
        archive.seek(0)
        subprocess.run(["tar", "-xf", "-", "-C", site], stdin=archive, check=True)

    class Handler(SimpleHTTPRequestHandler):
        def do_POST(self):
            if self.path != "/switch-v2":
                return self.send_error(404)
            shutil.copytree(repo, site, dirs_exist_ok=True, ignore=shutil.ignore_patterns(".git"))
            self.send_response(204)
            self.end_headers()

    with ThreadingHTTPServer(("127.0.0.1", 8750), partial(Handler, directory=root)) as http:
        http.serve_forever()
