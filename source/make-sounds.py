#!/usr/bin/env python3
"""Makes the portfolio's sounds with ElevenLabs and saves them in PORTFOLIO/sounds.

The API key is read from ELEVENLABS_API_KEY, or from the private .env file in
PORTFOLIO (which is never uploaded). Sounds that already exist are skipped, so running it again
doesn't spend credits twice. To redo one sound, delete its file and run again.
"""
import json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'sounds')
URL = 'https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128'

# file name: (seconds, loops?, how closely to follow the text, description)
SOUNDS = {
    'room':    (22, True,  .4, 'Calm late-night retro room ambience, warm soft analog synth pad, faint CRT television hum, cozy and unobtrusive, no melody, no drums, no voices, seamless loop'),
    'hover':   (.5, False, .7, 'Single very soft short retro interface tick, subtle, clean, dry'),
    'click':   (.5, False, .7, 'Single chunky plastic push button press on a vintage television, short, dry, close'),
    'channel': (1,  False, .6, 'Burst of loud white noise static from an old television switching channels, starts immediately, full volume'),
    'lamp':    (.5, False, .6, 'Loud crisp light switch click, very close microphone, starts immediately, full volume'),
    'lock':    (.8, False, .7, 'Small metal padlock snapping open, single satisfying click, close, dry'),
    'card':    (.6, False, .6, 'Plastic ID card quickly flipping, soft light whoosh, close'),
    'mug':     (.6, False, .7, 'Ceramic coffee mug gently tapped once and set on a wooden desk, close, dry'),
    'motor':   (4,  True,  .5, 'Small hobby robot DC motors running steadily, light electric whir, quiet, seamless loop'),
    'salt':    (.8, False, .6, 'Loud crunch of coarse salt crystals being swept, very close microphone, starts immediately, full volume'),
    'lid':     (.8, False, .6, 'Small lightweight box lid opening on a hinge, soft click, close, dry'),
    'win':     (2,  False, .5, 'Short cheerful retro game success chime, warm synth, gentle, not loud'),
}


def load_key():
    key = os.environ.get('ELEVENLABS_API_KEY', '')
    env = os.path.join(ROOT, '.env')
    if not key and os.path.exists(env):
        for line in open(env):
            name, _, value = line.strip().removeprefix('export ').partition('=')
            if name.strip() == 'ELEVENLABS_API_KEY':
                key = value.strip().strip('"\'')
    if not key or any(c in key for c in '"\\\r\n'):
        sys.exit('No ElevenLabs key found. Run: npx -y @elevenlabs/cli@latest onboard init')
    return key


def make(key, name):
    secs, loop, follow, text = SOUNDS[name]
    body = json.dumps({'text': text, 'duration_seconds': secs, 'loop': loop, 'prompt_influence': follow,
                       'model_id': 'eleven_text_to_sound_v3'})
    fd, tmp = tempfile.mkstemp(suffix='.mp3')
    os.close(fd)
    try:
        # the key goes in through stdin, so it never shows up in the process list
        r = subprocess.run(['curl', '-sS', '--max-time', '100', '-K', '-', '-o', tmp, '-w', '%{http_code}',
                            '-H', 'Content-Type: application/json', '--data-raw', body, URL],
                           input=f'header = "xi-api-key: {key}"\n', capture_output=True, text=True)
        if r.stdout != '200':
            return f'{name}: refused (code {r.stdout}) {open(tmp, errors="replace").read()[:300] or r.stderr}'
        os.chmod(tmp, 0o644)
        os.replace(tmp, os.path.join(OUT, name + '.mp3'))
        return f'{name}: made'
    finally:
        if os.path.exists(tmp):
            os.remove(tmp)


def main():
    todo = [n for n in SOUNDS if not os.path.exists(os.path.join(OUT, n + '.mp3'))]
    if not todo:
        return print('All sounds are already made.')
    key = load_key()
    os.makedirs(OUT, exist_ok=True)
    with ThreadPoolExecutor(2) as pool:
        results = list(pool.map(lambda n: make(key, n), todo))
    print('\n'.join(results))
    if any(': made' not in r for r in results):
        sys.exit('Some sounds failed. Finished ones are kept; run this again to continue.')


if __name__ == '__main__':
    main()
