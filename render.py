import sys, base64, subprocess, threading, http.server, socketserver, os, functools
from playwright.sync_api import sync_playwright
page_name, outdir, fps, dur = sys.argv[1], sys.argv[2], int(sys.argv[3]), float(sys.argv[4])
stills = [float(x) for x in sys.argv[5].split(',')] if len(sys.argv) > 5 and sys.argv[5] else None
os.makedirs(outdir, exist_ok=True)
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=os.getcwd())
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=os.getcwd()))
threading.Thread(target=srv.serve_forever, daemon=True).start()
port = srv.server_address[1]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('console', lambda m: print('console:', m.text))
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.goto(f'http://127.0.0.1:{port}/{page_name}')
    pg.wait_for_function('window.ready === true', timeout=60000)
    times = stills if stills else [i / fps for i in range(int(dur * fps))]
    for i, t in enumerate(times):
        d = pg.evaluate(f'window.frame({t})')
        open(f'{outdir}/f{i:04d}.jpg', 'wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
print('frames', len(times))
