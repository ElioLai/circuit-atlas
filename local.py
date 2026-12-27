"""Optional loopback-only preview for the installable variant. No uploads or writes."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

FILES={
    '/index.html':'text/html; charset=utf-8',
    '/manifest.webmanifest':'application/manifest+json',
    '/sw.js':'text/javascript; charset=utf-8',
    '/icon-192.png':'image/png',
    '/icon-512.png':'image/png'
}
class Preview(BaseHTTPRequestHandler):
    root=Path(__file__).resolve().parent/'pwa'
    def do_GET(self):
        route='/index.html' if self.path=='/' else self.path
        if route not in FILES:
            return self.send_error(404)
        data=(self.root/route[1:]).read_bytes()
        self.send_response(200)
        self.send_header('Content-Type',FILES[route])
        self.send_header('Content-Length',str(len(data)))
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Cache-Control','no-cache')
        self.end_headers()
        self.wfile.write(data)
    def log_message(self,*a):
        pass

if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',18404),Preview) as server:
        print('Circuit Atlas http://127.0.0.1:18404/   Ctrl+C to stop',flush=True)
        try:server.serve_forever()
        except KeyboardInterrupt:pass
