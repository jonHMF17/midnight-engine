import sys, base64, subprocess, threading, http.server, socketserver, os, functools, json, shutil
from playwright.sync_api import sync_playwright
names = sys.argv[1].split(',')
FPS = int(os.environ.get('FPS', '24'))
STILLS = os.environ.get('STILLS')  # comma list of times -> only stills
os.makedirs('clips_out', exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=os.getcwd()))
threading.Thread(target=srv.serve_forever, daemon=True).start()
port = srv.server_address[1]
if not os.path.exists('audio/ring.wav'):
    # UK-style double ring: 400+450 Hz, 0.4 on, 0.2 off, 0.4 on, 2.0 off -> two cycles
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', "aevalsrc='0.25*(sin(2*PI*400*t)+sin(2*PI*450*t))*((mod(t,3)<0.4)+(mod(t,3)>0.6)*(mod(t,3)<1.0))':s=44100:d=1.9", 'audio/ring.wav'], check=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.goto(f'http://127.0.0.1:{port}/clips.html')
    pg.wait_for_function('window.ready === true', timeout=60000)
    for name in names:
        info = pg.evaluate(f'window.setup("{name}")')
        d = f'frames_{name}'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
        times = [float(x) for x in STILLS.split(',')] if STILLS else [i / FPS for i in range(int(info['dur'] * FPS))]
        for i, t in enumerate(times):
            u = pg.evaluate(f'window.frame({t})')
            open(f'{d}/f{i:04d}.jpg', 'wb').write(base64.b64decode(u.split(',')[1]))
        if STILLS:
            print(name, 'stills', len(times)); continue
        ins, filt = [], []
        for k, (a, st) in enumerate(info['audio']):
            path = f'audio/{a}.wav' if a == 'ring' else f'audio/{a}.mp3'
            ins += ['-i', path]
            f = f'[{k+1}:a]'
            if a == 'arthur_call': f += 'highpass=f=350,lowpass=f=3200,volume=1.1,'
            else: f += 'anull,'
            filt.append(f + f'adelay={int(st*1000)}:all=1[a{k}]')
        mix = ''.join(f'[a{k}]' for k in range(len(info['audio'])))
        fc = ';'.join(filt) + f';{mix}amix=inputs={len(info["audio"])}:normalize=0,apad=whole_dur={info["dur"]}[aout]'
        cmd = ['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{d}/f%04d.jpg'] + ins + ['-filter_complex', fc + ';[0:v]scale=720:1280[v]', '-map', '[v]', '-map', '[aout]', '-t', str(len(times) / FPS), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', f'clips_out/{name}.mp4']
        subprocess.run(cmd, check=True)
        shutil.rmtree(d)
        print('done', name, info['dur'])
    b.close()
