"""Werbel narasta do odsłonięcia (4,0 s), potem cisza i jeden trójkąt. Dźwięk w całości z syntezy, bez licencji."""
import sys, wave
import numpy as np
R = 44100; T = 16.5; a = np.zeros(int(R * T)); rng = np.random.default_rng(3)
def dodaj(t, s, g):
    i = int(t * R); s = s[:len(a) - i]; a[i:i + len(s)] += s * g
def werbel(d=.09):
    n = int(R * d); x = np.arange(n) / R; s = np.diff(rng.normal(size=n + 1)); return (s * .5 + np.sin(2 * np.pi * 185 * x) * .7) * np.exp(-x * 45)
def talerz():
    n = int(R * 1.3); x = np.arange(n) / R; return np.diff(rng.normal(size=n + 1)) * np.exp(-x * 4.2)
def trojkat(f=2100, d=1.6):
    x = np.arange(int(R * d)) / R; return sum(np.sin(2 * np.pi * f * k * x) * np.exp(-x * (3 + i * 2)) / (i + 1) for i, k in enumerate([1, 2.76, 5.4]))
t = .15
while t < 4: dodaj(t + rng.normal() * .003, werbel(), .08 + .34 * (t / 4) ** 2); t += .052
dodaj(4, talerz(), .4); dodaj(4, werbel(.3), .7)
dodaj(5.45, trojkat(), .2); dodaj(7, trojkat(1700), .16)
for k in (9.2, 10.7, 12.2): dodaj(k, werbel(.2), .55); dodaj(k + .7, werbel(.12), .3)
dodaj(13.7, werbel(.3), .6); dodaj(13.7, talerz(), .25); dodaj(14.6, trojkat(), .16)
a = np.tanh(a * 1.1); a = (a / np.abs(a).max() * .8 * 32767).astype('<i2')
with wave.open(sys.argv[1], 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes(a.tobytes())
