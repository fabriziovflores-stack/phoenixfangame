"""Fondos del Caso 3 (teatro), dibujos del dueño en arte-original/caso3/fondos/ (1448×1086, 4:3).
Escribe assets/fondos/<lugar>.png (256×192, color de 15 bits) y assets/hd/fondos/<lugar>.png (512×384).
Uso: python3 herramientas/fondos_caso3.py"""
import numpy as np
from PIL import Image
L = {"01_escenario_sepulcro": "escenario", "02_platea": "platea", "04_camarin_fausto": "camarinfausto", "03_concha_apuntador": "concha", "05_camarin_actriz": "camarinrosa",
     "06_sala_verde": "salaverde", "07_archivo_director": "archivo", "08_hall_entrada": "hall", "09_foso_escenario": "foso"}
for src, dst in L.items():
    im = Image.open(f"arte-original/caso3/fondos/{src}.png").convert("RGB")
    a = np.array(im.resize((256, 192), Image.LANCZOS)) & 0xF8
    Image.fromarray(a).save(f"assets/fondos/{dst}.png", optimize=True)
    im.resize((512, 384), Image.LANCZOS).save(f"assets/hd/fondos/{dst}.png", optimize=True)
    print(dst)
