# Assemble les formes, les données et le rendu en un seul fichier : ship.js
import json,re
FIX=json.load(open('fix.json'))
MAIN=open('main.js').read()
ND=0
conv=json.load(open('conv.json'))
sh=open('shapes.js').read(); mo=open('more.js').read(); se=open('sea.js').read()
# eyes.json : position des yeux et animaux vus de face
T=json.load(open('eyes.json'))
n=lambda v:re.sub(r'^(-?)0\.',r'\1.',('%g'%round(v,2)))
def srcs(text):   # entrées "  nom: ..." -> source
    d={};cur=None
    for l in text.split('\n'):
        m=re.match(r'^  (\w+): ',l)
        if m: cur=m.group(1); d[cur]=l
    return d
S={**srcs(sh),**srcs(mo[mo.index('const MORE'):]),**srcs(se)}
use={};keep=[]
for k in T['ids'][:111]:
    s=conv.get(k)
    if k=='anneaux': keep.append(k); s=None
    elif s and len(s)>1.15*len(S[k]): keep.append(k); s=None
    elif not s: keep.append(k)
    base=s or '!'
    e=[] if base.startswith(('s&',)) or not base.startswith(('g&','!','=')) else T['EYES'].get(k,[])
    use[k]=base+''.join('&i'+','.join(n(v) for v in q) for q in e)+('&w' if k in T['FACE'] else '')
print('gardés en code',keep)
drop=set(use)-set(keep)|{'discus','combattant','piranha','axolotl'}
def strip(t):
    out=[]
    for l in t.split('\n'):
        m=re.match(r'^  (\w+): ',l)
        if m and m.group(1) in drop: continue
        out.append(l)
    return '\n'.join(out)
sh=strip(sh); i=mo.index('const MORE'); mo=mo[:i]+strip(mo[i:]); se=strip(se)
mo='\n'.join('const EYES = {}, FACE = new Set();' if l.startswith('const EYES') else '' if l.startswith('const FACE') else l for l in mo.split('\n'))
se='\n'.join(l for l in se.split('\n') if not l.startswith(('Object.assign(EYES','["anemone"','SHAPES.man','SHAPES.hand')))
sp=open('spec.js').read()
D=open('data.js').read()
i=D.index('const BEASTS = `')+16; j=D.index('`',i); rows=[]
draw=[]
def c3(h):
    return h if not h else ''.join('%X'%round(int(h[k:k+2],16)/17) for k in(0,2,4))
PARTK=set(re.findall(r'(\w+): i =>',mo+se)); SPECS=D[i:j]
for r in D[i:j].split('\n'):
    f=r.split('|'); 
    spec=use[f[0]] if f[0] else f[13]
    spec='&'.join(tk if tk[:1] not in 'XTOQUGqKJWIoDeV' else tk[0]+re.sub(r'-?\d*\.\d+',lambda m:(re.sub(r'^(-?)0\.',r'\1.','%g'%round(float(m.group()),ND if abs(float(m.group()))>3 else 1))),tk[1:]) for tk in spec.split('&'))
    f=f[:13]
    for k in(3,4,5): f[k]=c3(f[k])
    need=f[0] in keep or f[0] in PARTK or re.search(r"=%s\b"%f[0],SPECS) if f[0] else False
    rows.append('|'.join([f[0] if need else '',f[1],f[7],f[11],f[12]])); draw.append('|'.join([f[2],f[3],f[4],f[5],f[6],f[8],str(FIX['status'][len(draw)]),f[10],str(FIX['rank'][len(draw)]),spec]))
D=D[:i]+'\n'.join(rows)+D[j:]
for q,nm in enumerate(('lid','chest','box')):
    mm=re.search(r'draft\("%s", "([^"]+)"\)'%nm,MAIN); draw.append(mm.group(1)); MAIN=MAIN.replace(mm.group(0),'draft("%s", DRAFTS[%d])'%(nm,200+q))
sq=D[D.index('const SEA ='):]; draw.append(''.join(re.findall(r'#(\w{6})',sq[:sq.index('\n];')]))); assert len(draw)==204 and len(draw[-1])==192
D=D.replace('return { tale,','return { tale, rank: +rank,')
D=D.replace('const [tag0, name, depth, body, fin, mark, tilt, latin, size, status, life, diet, tale, spec] = row.split("|")','const [tag0, name, latin, diet, tale] = row.split("|"), [depth, body, fin, mark, tilt, size, status, life, rank, spec] = DRAFTS[k].split("|")').replace('if (spec) draft(id, spec);','draft(id, spec);')
for c in('body','fin','mark'): D=D.replace('%s: "#" + %s'%(c,c),'%s: hex(%s)'%(c,c))
D='const hex = s => "#" + [...s].map(c => c + c).join("");\nconst DRAFTS = `'+'\n'.join(draw)+'`.split("\\n");\n'+D
# draft : signes ajoutés
a='const o = {}, parts = [], eyes = [],'; assert a in sp
sp=sp.replace(a,'const o = {}, parts = [], eyes = [], fresh = /^n\\d/.test(id), hollow = p => loop(p, true);')if False else sp.replace(a,'const fresh = /^n[0-9]/.test(id) || id === "lid" || id === "chest", hollow = p => loop(p, true); let mid = 50; const o = {}, parts = [], eyes = [],')
sp=sp.replace('if (k === "s" && !v) base = "s";','if (tok === "!") base = tok; else if (k === "i") (EYES[id] = EYES[id] ?? []).push(n); else if (k === "w") FACE.add(id); else if (k === "c" && v) mid = n[0]; else if (k === "s" && !v) base = "s";')
sp=sp.replace('"habu".includes(k)','"habuy".includes(k)').replace('{ u: "x0" }','{ u: "x0", y: "belly" }')
sp=sp.replace('put(half(v))','put(half(v, mid))').replace('put(pair(loop, v))','put(pair(loop, v, mid))').replace('put(pair(tube, v));','put(pair(tube, v, mid)); else if (k === "q") put(pair(hollow, v, mid)); else if (k === "e") put(disc(...n)); else if (k === "o") add("holes", v); else if (k === "d") add("dots", n);')
sp=sp.replace('const from = SHAPES[base]','if (base === "!") return; const from = SHAPES[base]')
sp=sp.replace('if (from || base === "g")','if (fresh && (from || eyes.length && base === "g"))').replace('if (face || FACE.has(base))','if (fresh && (face || FACE.has(base)))')
M=MAIN
M=M.replace('fin: "#8A5226", mark: "#F2C94C"','fin: "#8A5226", mark: "#F2C94C"')
i=D.index('const FMT ='); j=D.index('const mod =')
D=D[:i]+'const dayOf = now => { const d = new Date(now); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY; };\n'+D[j:]
D=re.sub(r', START = Date[^;]*','',D)
mo,c=re.subn(r', veil: \[.*?\]\] \}\[tail\]',' }[tail]',mo); assert c==1
i=D.index('const SEA ='); j=D.index('\n];',i)+3; D=D[:i]+'const SEA = DRAFTS[203];'+D[j:]
D=D.replace('"#" + [1, 3, 5].map(','"#" + [0, 2, 4].map(').replace('blend(SEA[k][p][i], SEA[k + 1][p][i], u - k)','(h => blend(h(k), h(k + 1), u - k))(z => SEA.slice(z * 48 + p * 12 + i * 6))')
assert 'SEA.slice' in D
open('ship.js','w').write(sh+mo+se+sp+D+M)
