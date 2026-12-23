import json, os, wave, io, subprocess, sys
sys.path.insert(0,'/tmp/piper-venv/lib/python3.12/site-packages')
from piper_tts import PiperVoice

def cyrb53(s, seed=0):
    h1 = 0xdeadbeef ^ seed; h2 = 0x41c6ce57 ^ seed
    for ch in s:
        c = ord(ch)
        h1 = ((h1 ^ c) * 2654435761) & 0xFFFFFFFF
        h2 = ((h2 ^ c) * 1597334677) & 0xFFFFFFFF
    h1 = (((h1 ^ (h1 >> 16)) * 2246822507) & 0xFFFFFFFF) ^ (((h2 ^ (h2 >> 13)) * 3266489909) & 0xFFFFFFFF)
    h2 = (((h2 ^ (h2 >> 16)) * 2246822507) & 0xFFFFFFFF) ^ (((h1 ^ (h1 >> 13)) * 3266489909) & 0xFFFFFFFF)
    return format((h2 & 0x1FFFFF) * 4294967296 + h1, 'x').rjust(14,'0')

# sanity vs JS later
print('hash Dzień dobry', cyrb53('Dzień dobry'))
d=json.load(open('/tmp/vozes/texts.json'))
manifest={}
for access in ('free','premium'):
    for t in d[access]:
        h=cyrb53(t)
        assert h not in manifest, (h,t,manifest.get(h))
        manifest[h]={'text':t,'access':access}
json.dump(manifest, open('/tmp/vozes/manifest.json','w'), ensure_ascii=False, indent=0)
voices={'f':'/tmp/piper-voices/pl_PL-gosia-medium.onnx','m':'/tmp/piper-voices/pl_PL-darkman-medium.onnx'}
def clean(t):
    return t.replace('...','').replace(' / ',', ').strip()
for v,model in voices.items():
    voice=PiperVoice.load(model)
    n=0
    for h,info in manifest.items():
        out=f"/tmp/vozes/audio/{info['access']}/{v}/{h}.mp3"
        os.makedirs(os.path.dirname(out),exist_ok=True)
        if os.path.exists(out) and os.path.getsize(out)>1000: continue
        buf=io.BytesIO()
        with wave.open(buf,'wb') as wf:
            voice.synthesize_wav(clean(info['text']), wf)
        p=subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-codec:a','libmp3lame','-b:a','64k','-ar','22050','-ac','1','-f','mp3',out],input=buf.getvalue(),capture_output=True)
        assert p.returncode==0, p.stderr
        n+=1
        if n%50==0: print(v,n,flush=True)
    print(v,'done generated',n,flush=True)
