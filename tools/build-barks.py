"""Deterministic, original short dog sound effects, no external source or paid API."""
import math, random, struct, wave, subprocess, tempfile
from pathlib import Path
RATE=24000
def render(name, base, durations, gaps):
    rnd=random.Random(name)
    samples=[]
    for k,duration in enumerate(durations):
        phase=0.; previous=0.; history=[0.,0.,0.]
        for i in range(round(duration*RATE)):
            t=i/RATE; frac=t/duration
            envelope=min(1,t/.016)*math.exp(-3.2*frac)*min(1,(duration-t)/.028)
            pitch=base*(1.18-.42*frac)*(1+.025*math.sin(2*math.pi*29*t))
            phase+=2*math.pi*pitch/RATE
            harmonics=sum(math.sin(h*phase)*math.exp(-((h*pitch-1200)/950)**2)/h**.72 for h in range(1,15))
            noise=rnd.uniform(-1,1); high=noise-previous;previous=noise
            # Cascaded band-passed noise gives the voicing a raspy bark transient.
            for j,alpha in enumerate((.12,.28,.48)):
                history[j]+=alpha*(high-history[j])
            growl=(history[2]-history[0])*2.6
            x=envelope*(.85*harmonics+.65*growl+.10*noise)*(.8+.2*math.cos(2*math.pi*48*t))
            samples.append(math.tanh(x*1.55))
        samples.extend([0.]*round(gaps[k]*RATE))
    with tempfile.TemporaryDirectory() as temp:
        wav=Path(temp)/"bark.wav"
        with wave.open(str(wav),"wb") as f:
            f.setnchannels(1);f.setsampwidth(2);f.setframerate(RATE)
            f.writeframes(b"".join(struct.pack("<h",round(s*23000)) for s in samples))
        subprocess.run(["ffmpeg","-v","error","-y","-i",str(wav),"-codec:a","libmp3lame","-b:a","48k",str(Path(__file__).resolve().parent.parent/"audio"/(name+"-bark.mp3"))],check=True)
render("chico",175,[.26,.32],[.12,.05])
render("perro",440,[.17,.17,.19],[.08,.09,.04])
