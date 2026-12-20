# LZMA (lc = lp = pb = 0) : tout en entiers, donc exact et rapide
import re,lzma
Z="!#%&()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~' "[:91]
def lz(d,n): return lzma.compress(d,format=lzma.FORMAT_RAW,filters=[{'id':lzma.FILTER_LZMA1,'lc':0,'lp':0,'pb':0,'dict_size':1<<17,'nice_len':n,'mode':lzma.MODE_NORMAL,'mf':lzma.MF_BT4,'depth':3000}])
H='''// TABLES COMPRIMÉES (LZMA, en entiers). unfold() rend le texte d'origine
const Z91 = "%s", unfold = (chars, size, s) => {
  let i = 0, v = 0, n = 0, range = 2 ** 32 - 1, code = 0, st = 0, a = 0, b = 0, c = 0, e = 0; const P = new Uint16Array(1600).fill(1024), o = [], K = []; for (let j = 91; j--;) K[Z91.charCodeAt(j)] = j;
  const byte = () => { if (n < 8) { v = v << 13 | K[s.charCodeAt(i)] * 91 + K[s.charCodeAt(i + 1)]; i += 2; n += 13; } n -= 8; const r = v >> n; v &= (1 << n) - 1; return r; };
  const norm = () => { if (range < 2 ** 24) { range *= 256; code = code * 256 + byte(); } };
  const bit = k => { norm(); const m = (range >>> 11) * P[k]; if (code < m) { range = m; P[k] += (2048 - P[k]) >> 5; return 0; } range -= m; code -= m; P[k] -= P[k] >> 5; return 1; };
  const tree = (k, bits) => { let m = 1; for (let j = bits; j--;) m = m * 2 + bit(k + m); return m - (1 << bits); };
  const back = (k, bits) => { let m = 1, r = 0; for (let j = 0; j < bits; j++) { const x = bit(k + m); m = m * 2 + x; r |= x << j; } return r; };
  const len = k => (bit(k) ? bit(k + 1) ? 16 + tree(k + 18, 8) : 8 + tree(k + 10, 3) : tree(k + 2, 3));
  for (let j = 5; j--;) code = code * 256 + byte();
  while (o.length < size) {
    if (!bit(st)) { let m = 1, x = st > 6 ? o[o.length - a - 1] : -1; while (m < 256) { if (x < 0) m = m * 2 + bit(800 + m); else { const y = (x >> 7) & 1, z = bit(1056 + y * 256 + m); x = y === z ? (x << 1) & 255 : -1; m = m * 2 + z; } } o.push(m & 255); st = st < 4 ? 0 : st < 10 ? st - 3 : st - 6; continue; }
    let l;
    if (bit(12 + st)) {
      if (bit(24 + st)) { let x = b; if (bit(36 + st)) { x = c; if (bit(48 + st)) { x = e; e = c; } c = b; } b = a; a = x; }
      else if (!bit(60 + st)) { st = st < 7 ? 9 : 11; o.push(o[o.length - a - 1]); continue; }
      l = len(350); st = st < 7 ? 8 : 11;
    } else {
      e = c; c = b; b = a; l = len(76); st = st < 7 ? 7 : 10; const q = tree(Math.min(l, 3) * 64 + 530 - 2 + 2, 6), k = (q >> 1) - 1;
      if (q < 4) a = q; else { a = (2 | (q & 1)) << k; if (q < 14) a += back(1568 + 0 * k + a - q, k); else { let r = 0; for (let j = k - 4; j--;) { norm(); range = Math.floor(range / 2); const x = code >= range ? 1 : 0; if (x) code -= range; r = r * 2 + x; } a += r * 16 + back(1700, 4); } }
    }
    for (l += 2; l--;) o.push(o[o.length - a - 1]);
  }
  return o.map(x => chars[x]).join(""); };
'''%Z
# emplacements des probabilités : long. 76..349 et 350..623, distances 624..879, littéraux 880..1647, fins 1648..1775, alignement 1776..1791
H=H.replace('* 64 + 530 - 2 + 2','* 64 + 624').replace('800 + m','880 + m').replace('1056 + y * 256','1136 + y * 256').replace('1568 + 0 * k + a - q','1648 + a - q').replace('1700, 4','1776, 4').replace('Uint16Array(1600)','Uint16Array(1792)')
def pack(src):
    P=r'"([\d\s.,!~\-]{8,})"'; head,main=src[:src.index('const DRAFTS')],src[src.index('const DRAFTS'):]
    L=re.findall(P,head); k=[0]
    def rep(m): k[0]+=1; return 'Q[%d]'%(k[0]-1)
    head=re.sub(P,rep,head)
    i=main.index('`')+1; j=main.index('`',i); X=main[i:j]; main=main[j:].split('\n',1)[1]
    i=main.index('const BEASTS = `')+len('const BEASTS = `'); j=main.index('`',i); B=main[i:j]
    b='`'+B+'`.split("\\n")'; assert b in main and ';' not in B and '$' not in B+X
    T='$'.join([';'.join(L),X.replace('\n',';'),B.replace('\n',';')])
    chars=sorted(set(T)); d=bytes(chars.index(c) for c in T)
    z=min((lz(d,n) for n in range(8,274,3)),key=len)
    bits=''.join(format(x,'08b') for x in z)+'0'*64; bits=bits[:len(bits)//26*26]
    out=''.join(Z[int(bits[i:i+13],2)//91]+Z[int(bits[i:i+13],2)%91] for i in range(0,len(bits),13))
    e=''.join(chars).replace('\\','\\\\').replace('"','\\"')
    print(len(T),'->',len(z),'octets ->',len(out),'signes')
    return H+'const [Q, DRAFTS, ROWS] = unfold("%s", %d, "%s").split("$").map(s => s.split(";"));\n'%(e,len(T),out)+head+main.replace(b,'ROWS')
