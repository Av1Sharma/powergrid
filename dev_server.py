"""Local PowerGrid preview, including direct ZIP links and HEAD requests."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse


class PowerGridHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        route = urlparse(self.path).path
        if route == '/' or (len(route) == 6 and route[1:].isascii() and route[1:].isdigit()):
            self.path = '/index.html'
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=5187)
    args = parser.parse_args()
    handler = partial(PowerGridHandler, directory=str(Path(__file__).resolve().parent / 'dist'))
    with ThreadingHTTPServer(('127.0.0.1', args.port), handler) as server:
        print(f'PowerGrid is running at http://localhost:{args.port}', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
