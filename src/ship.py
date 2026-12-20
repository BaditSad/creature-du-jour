# Assemble, compresse et minifie le widget : python3 ship.py -> ../widget/widget.js
import os,subprocess,pack
os.chdir(os.path.dirname(os.path.abspath(__file__)))
exec(open('build200.py').read())
T=open('ship.js').read(); open('ship.js','w').write(pack.pack(T))
subprocess.run(['node','minify.mjs'],check=True)
print(os.path.getsize('../widget/widget.js'),'octets sur 65536')
