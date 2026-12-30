"""karuzela-1..8.png -> karuzela-linkedin.pdf"""
import os
from PIL import Image
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../social')
k = [Image.open(f'{S}/karuzela-{i}.png').convert('RGB') for i in range(1, 9)]
k[0].save(f'{S}/karuzela-linkedin.pdf', save_all=True, append_images=k[1:], resolution=144, quality=92)
