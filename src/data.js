const STATUS = ["Hors de danger", "Quasi menacé", "Vulnérable", "En danger", "En danger critique", "Mal connu", "Statut inconnu"];
// LES CRÉATURES, une par jour : dessin|nom|profondeur (ordre de grandeur, en m)|corps|nageoires|motif|inclinaison|nom latin|taille en m|statut UICN|durée de vie|repas
const BEASTS = `tortue|Tortue/verte|10|7DC242|A6D96A|3F8F3A|24|Chelonia mydas|1.2|0|70|Herbiers|La chaleur du nid décide du sexe des petits : plus il fait chaud, plus il y a de femelles.
manta|Raie/manta|40|6F93F5|4A6FD8|E3EBFF|12|Mobula birostris|7|3|40|Plancton|Pour sa taille, elle a l'un des plus gros cerveaux de tous les poissons.
hippocampe|Hippocampe|5|FFB52E|FF8A1F|E5601C||Hippocampus guttulatus|.18|5|5|Crevettes|C'est le mâle qui porte les œufs, dans une poche sur son ventre.
baudroie|Baudroie/abyssale|1500|8E4FC7|C13C8E|5E2E91||Melanocetus johnsonii|.18|0|d4500|Poissons|Sa lampe est vivante : des bactéries brillent dans son leurre.
regalec|Régalec|200|C9DDF2|FF4D5E|6F94BF||Regalecus glesne|8|0|d1000|Krill|C'est le plus long des poissons osseux. Il a pu inspirer des légendes de serpents de mer.
clown|Poisson-/clown|10|FF6B35|FF9A3D|FFF3E6||Amphiprion ocellaris|.11|0|10|Plancton|Tous naissent mâles. Quand la femelle meurt, le mâle dominant devient femelle.
baliste|Baliste|25|FFD23F|FF8A3D|2E5FB8||Rhinecanthus aculeatus|.3|0|13|Crustacés|Il dresse une épine de son dos pour se coincer dans un trou, à l'abri.
orque|Orque|60|7F94C4|6F84B6|FFFFFF||Orcinus orca|8|5|50|Poissons|On la surnomme baleine tueuse, mais c'est le plus grand des dauphins.
blob|Blobfish|900|FFB3B8|F2858F|C75A6E||Psychrolutes marcidus|.3||d1200|Crustacés|Au fond, il ressemble à un poisson normal. C'est la remontée qui le déforme.
criniere|Méduse/crinière|20|FF8A5B|FF5E57|FFC08A||Cyanea capillata|2||1|Plancton|Ses tentacules peuvent dépasser 30 mètres de long.
mandarin|Poisson-/mandarin|15|2C7BE5|FF8A3D|FFA64D||Synchiropus splendidus|.08|0|15|Crustacés|Il n'a pas d'écailles : un mucus épais et mauvais au goût le protège.
espadon|Espadon|300|3D8BE8|2464C2|8CC2FF||Xiphias gladius|4.5|1|9|Poissons|Il réchauffe ses yeux et son cerveau pour mieux chasser en eau froide.
physalie|Physalie|1|B58CFF|FF7FC2|E2D2FF||Physalia physalis|.3|||Poissons|Ce n'est pas une méduse, mais une colonie de petits animaux soudés.
pieuvre|Pieuvre|60|FF6F61|E34D5C|FFB199||Octopus vulgaris|1|0|2|Crabes|Elle a trois cœurs et le sang bleu.
stpierre|Saint-/Pierre|80|E5C35A|C29A35|4A4636||Zeus faber|.9|5|12|Poissons|Selon la légende, la tache de son flanc est l'empreinte du doigt de saint Pierre.
rascasse|Rascasse/volante|30|E8433F|FF8B6B|FFE3D1||Pterois volitans|.38|0|10|Poissons|Ses épines sont venimeuses, et elle a envahi une partie de l'Atlantique.
dragon|Dragon/de mer|15|FFD15C|8CC63F|E08A2B||Phycodurus eques|.35|0|10|Crevettes|Ses fausses feuilles ne l'aident pas à nager : elles servent à se camoufler.
blanc|Requin/blanc|100|8FA9BF|6B879F|DCE8F0||Carcharodon carcharias|6|2|70|Phoques|Il perd et remplace des milliers de dents au cours de sa vie.
morse|Morse|50|C98F72|A56A50|EBC6B0||Odobenus rosmarus|3.5|2|40|Palourdes|Il se sert de ses défenses pour se hisser sur la glace.
nautile|Nautile|300|FFE0BD|FF9E6B|E8703A||Nautilus pompilius|.2||20|Crustacés|Il règle le gaz et le liquide dans sa coquille pour flotter.
mantis|Crevette-/mantis|20|2BB673|FF5B4A|FFD23F||Odontodactylus scyllarus|.18||d100|Crabes|Son coup est si rapide qu'il crée des bulles de vapeur dans l'eau.
narval|Narval|800|9DB7D3|7694B8|4F6E96||Monodon monoceros|5|0|50|Poissons|Sa corne est en fait une dent, qui pousse à travers sa lèvre.
ogre|Poisson-/ogre|1500|8C6A5D|6B4E44|2A1C1C||Anoplogaster cornuta|.15|0|d4992|Poissons|Pour sa taille, il a des dents parmi les plus longues de l'océan.
crabe|Crabe|30|FF5A3C|E03A2E|FFA07A||Cancer pagurus|.25||21|Coquillages|Pour grandir, il quitte sa carapace et en fabrique une plus grande.
caouanne|Tortue/caouanne|30|E8A04C|F3C27A|B8642E|24|Caretta caretta|1.1|2|70|Crabes|Adulte, la femelle revient pondre dans la région où elle est née.
dumbo|Pieuvre/dumbo|3500|FF9BB3|F2708F|FFD0DB||Grimpoteuthis|.3||d6957|Crustacés|Elle nage en battant de ses nageoires, qui ressemblent à des oreilles.
clione|Ange/de mer|200|BFE9FF|8AD3F7|FF7A4D||Clione limacina|.05||d600|Limacines|C'est une limace de mer qui nage. Elle perd sa coquille en grandissant.
idole|Idole/maure|20|FFD93B|FFB81F|2E3B55||Zanclus cornutus|.23|0|d182|Éponges|C'est la seule espèce encore vivante de sa famille.
cardinal|Cardinal/de Banggai|5|DCE6EE|33435F|33435F||Pterapogon kauderni|.08|3|4|Plancton|Le mâle garde les œufs dans sa bouche, puis les petits pendant quelques jours.
dauphin|Dauphin|50|56B4E9|2F8CCB|BFE6FF||Tursiops truncatus|3.8|0|45|Poissons|Il dort avec une seule moitié du cerveau à la fois.
lutin|Requin-/lutin|900|F2A7B5|D67F92|FFD9DF||Mitsukurina owstoni|4|0|d1300|Poissons|Sa mâchoire jaillit en avant pour attraper ses proies.
luth|Tortue/luth|200|6C7BD9|8E9BF0|D3D9FF|18|Dermochelys coriacea|2|2|50|Méduses|C'est la plus grande tortue du monde, et sa carapace ressemble à du cuir.
ermite|Bernard-/l'ermite|20|F6B45A|F0604D|D07F2C||Pagurus bernhardus|.04||10|Débris|Il vit dans une coquille vide et en change quand il grandit.
calmar|Calmar/géant|700|F0527A|C9346A|FF9FB6|-35|Architeuthis dux|12|0|5|Poissons|Ses yeux sont parmi les plus grands du règne animal : plus de 25 cm.
sepiole|Sépiole|1|FFB36B|FF8C5A|D9573B||Euprymna scolopes|.03||10m|Crevettes|Des bactéries lumineuses l'aident à effacer son ombre la nuit.
papillon|Poisson-/papillon|15|FFDD3C|FFB52E|3B4A6B||Chaetodon auriga|.23|0|d60|Vers|Il vit souvent en couple. La tache noire de sa nageoire ressemble à un œil.
tricot|Tricot/rayé|10|5CC8E8|5CC8E8|22334E||Laticauda colubrina|1.4|0||Anguilles|C'est un serpent : il chasse en mer, mais revient à terre pour pondre.
renard|Requin-/renard|150|7E9BE0|5874C2|D5DFFA||Alopias vulpinus|6|2|38|Poissons|Il assomme ses proies avec sa queue, presque aussi longue que son corps.
oeuf|Méduse/œuf au plat|5|FFF3D6|A875E8|FFB72E||Cotylorhiza tuberculata|.35||1|Plancton|Elle abrite des algues qui la nourrissent, et de petits poissons s'y cachent.
etoile|Étoile/de mer|20|FF8C42|FF8C42|FFC58A|10|Asterias rubens|.3||7|Moules|Si elle perd un bras, il repousse.
araignee|Crabe-/araignée|300|FF8552|F0633A|FFC9A6||Macrocheira kaempferi|3.7||100|Carcasses|C'est le crabe le plus large du monde : plus de 3,5 mètres d'une pince à l'autre.
diodon|Diodon|20|FFD166|F29E38|A8672A||Diodon holocanthus|.3|0|d200|Coquillages|En danger, il avale de l'eau, gonfle et dresse ses épines.
gramma|Gramma/royal|20|9B4DE0|FFC928|FFC928||Gramma loreto|.08|0|d60|Plancton|Sous les surplombs, il nage souvent à l'envers, le ventre vers la roche.
bleue|Baleine/bleue|150|63B4FF|3D8FE0|D2EBFF||Balaenoptera musculus|30|3|80|Krill|C'est le plus gros animal de la planète. Son cœur pèse environ 180 kilos.
anemone|Anémone|10|F2648C|FF9EC0|C63E6C||Entacmaea quadricolor|.3||d200|Plancton|Elle ressemble à une fleur, mais c'est un animal qui pique ses proies.
vampire|Vampire/des mers|900|C2375F|8F2352|F08A9C||Vampyroteuthis infernalis|.3||d3000|Neige marine|Malgré son nom, il ne boit pas de sang : il mange des débris qui tombent.
chimere|Chimère|600|A9B9D6|7B8FB8|E6EEFA||Chimaera monstrosa|1.5|2|30|Crabes|Cousine des requins, elle s'en est séparée il y a environ 400 millions d'années.
voilier|Poisson-/voilier|40|3F78E0|7A5CE0|BFD6FF||Istiophorus platypterus|3.4|2|13|Sardines|Il compte parmi les poissons les plus rapides, et sa voile se replie.
maquereau|Maquereau|60|59C1B5|3A9C98|1F5A6B||Scomber scombrus|.5|0|17|Plancton|Il n'a pas de vessie pour flotter : s'il arrête de nager, il coule.
requin|Requin-/marteau|150|BBD8E6|8FB6C9|EAF5FA|30|Sphyrna mokarran|6|4|50|Raies|Sa tête large est pleine de capteurs qui sentent l'électricité des proies.
benitier|Bénitier|10|E9DCC3|24A6D8|C4AE87||Tridacna gigas|1.2|4|100|Plancton|Des algues vivent dans sa chair et lui fabriquent de la nourriture.
ctenophore|Cténophore|30|A48BF0|7FD8E8|E5DBFF||Mnemiopsis leidyi|.1||d200|Plancton|Il avance avec des rangées de cils qui brillent en arc-en-ciel.
torpille|Raie/torpille|40|E0A15E|BD7B3C|7E4A20||Torpedo marmorata|.6|2|20|Poissons|Elle paralyse ses proies avec des décharges électriques.
merou|Mérou|80|C98A4B|A3652F|F2CF9A||Epinephelus marginatus|1.5|2|60|Pieuvres|Il naît femelle et devient souvent mâle en vieillissant.
marsouin|Marsouin|40|8DA6C4|667F9F|E9F1F8||Phocoena phocoena|1.8|0|20|Poissons|Il a le museau rond et des dents plates, en forme de pelle.
aigle|Raie/aigle|30|7A63E0|5E48C4|FFFFFF|14|Aetobatus narinari|2.3|3|25|Coquillages|Elle fouille le sable avec son museau plat pour trouver des coquillages.
glaucus|Dragon/bleu|1|8FD0FF|3F7FF0|FFFFFF||Glaucus atlanticus|.03||d37|Physalies|Il mange des physalies et garde leurs cellules urticantes pour se défendre.
homard|Homard|40|E8443A|C62F3C|FFA38A||Homarus gammarus|.6|0|50|Crabes|Vivant, il est bleu. C'est la cuisson qui le rend rouge.
soldat|Poisson-/soldat|30|F2503F|FF8066|FFC2B0||Myripristis murdjan|.3|0|d50|Plancton|Ses grands yeux lui servent à chasser la nuit. Le jour, il se cache.
lanterne|Poisson-/lanterne|600|5E6FD8|4450AE|8CFFE0||Myctophum punctatum|.11|0|d1000|Plancton|Chaque nuit, il monte vers la surface pour manger, puis redescend.
congre|Anguille/jardinière|25|F5F0DC|E8B968|E88A2D||Heteroconger hassi|.4|0|d50|Plancton|Elle vit en colonie, le corps à moitié enfoui dans le sable.
beluga|Béluga|300|E6EEF5|C3D3E2|9CB4C9||Delphinapterus leucas|5.5|0|50|Poissons|On l'appelle le canari des mers, tant il est bavard.
langouste|Langouste|50|E5603C|C9452B|FFBE94||Palinurus elephas|.5|2|15|Oursins|Elle n'a pas de pinces : elle se défend avec ses longues antennes.
chirurgien|Chirurgien/bleu|15|2F6BF0|FFD93B|1B2E7A||Paracanthurus hepatus|.31|0|10|Plancton|Il porte près de la queue une lame tranchante comme un scalpel.
cube|Cuboméduse|15|A9E4F5|7CC4F0|E9FAFF||Chironex fleckeri|.3|||Crevettes|Elle a 24 yeux, mais pas de vrai cerveau.
limule|Limule|10|C08A52|96653A|E6BE8A||Limulus polyphemus|.6|2|20|Vers|Son sang bleu sert à vérifier que des vaccins ne sont pas contaminés.
turbot|Turbot|60|C9A56B|A88347|7D5E2E||Scophthalmus maximus|1||25|Poissons|Il naît avec un œil de chaque côté, puis l'un rejoint l'autre.
barracuda|Barracuda|30|DCE7EC|A9C1CC|5F8296||Sphyraena barracuda|2|0|14|Poissons|Jeune, il vit souvent en banc. Adulte, il est plutôt solitaire.
mouton|Mouton/de mer|10|E9F5C9|5CC24A|F08FB0||Costasiella kuroshimae|.01|||Algues|Il mange des algues et garde leurs chloroplastes, qui captent le soleil.
meduse|Méduse/lune|20|F58AC0|C86DD8|FFD3EC||Aurelia aurita|.4||1|Plancton|Son corps est composé d'environ 95 % d'eau.
demoiselle|Demoiselle/bleue|10|2E8CF5|FFD23F|1B62C4||Chrysiptera cyanea|.08|0||Plancton|Le mâle garde les œufs et chasse tous ceux qui approchent.
coelacanthe|Cœlacanthe|200|5C7FC0|425F9C|DCE8FF||Latimeria chalumnae|2|4|100|Poissons|On le croyait éteint depuis les dinosaures, jusqu'à sa découverte en 1938.
ophiure|Ophiure|100|E56B9B|F59AC0|FFDCEB||Ophiothrix fragilis|.2||d1244|Plancton|Elle abandonne un bras pour échapper à un prédateur, puis il repousse.
manchot|Manchot/empereur|200|5A6E98|FF9F2E|FFFFFF||Aptenodytes forsteri|1.2|3|20|Poissons|Le mâle couve l'œuf sur ses pattes pendant deux mois, sans manger.
rouget|Rouget|50|FF7F6B|F25F57|FFD56B||Mullus surmuletus|.4|0|10|Crustacés|Ses deux barbillons goûtent le sable pour trouver à manger.
requinbaleine|Requin-/baleine|50|4C86B8|356793|E8F6FF||Rhincodon typus|18|3|100|Plancton|C'est le plus grand poisson du monde, et il mange surtout du plancton.
citron|Requin-/citron|40|E3CF6E|BFA743|FFF3BE||Negaprion brevirostris|3.4|2|30|Poissons|Des femelles reviennent mettre bas là où elles sont nées.
oursin|Oursin|15|8A4FD0|B07BE8|D9BEFA||Paracentrotus lividus|.07||10|Algues|Sa bouche à cinq dents s'appelle la lanterne d'Aristote.
concombre|Concombre/de mer|50|B5577D|E07BA0|F0B3CB||Holothuria tubulosa|.3||d123|Sédiments|Menacé, il peut expulser une partie de ses organes, qui repoussent ensuite.
grandgousier|Grandgousier|2000|A779E0|7E52C0|D9BFFA||Eurypharynx pelecanoides|.75|0|d7625|Crustacés|Sa bouche immense s'ouvre bien plus large que son corps.
cabillaud|Cabillaud|200|B9B27A|93894F|EDE7BE||Gadus morhua|1.5|2|25|Poissons|Salé et séché, il change de nom : c'est la morue.
thon|Thon/rouge|200|3F74C9|FFC53D|A9C9F5||Thunnus thynnus|3|0|40|Poissons|Son corps reste plus chaud que l'eau, ce qui est rare chez un poisson.
dollar|Dollar/des sables|15|D9C2E8|D9C2E8|9A77BD||Echinarachnius parma|.08||8|Algues|C'est un oursin plat. Vivant, il est couvert de tout petits piquants.
seiche|Seiche|50|F2A65A|E07B4C|A8502F||Sepia officinalis|.45|0|2|Crevettes|Elle change de couleur en un instant, mais ne voit sans doute pas les couleurs.
labre|Labre/nettoyeur|15|7FD1FF|4FA9EC|1E2E52||Labroides dimidiatus|.14|0|4|Parasites|Il tient une station de nettoyage où de gros poissons font la queue.
ange|Poisson-/ange|20|FFC928|3C6FE0|2B57C8||Pomacanthus imperator|.4|0|14|Éponges|Jeune, il est bleu avec des cercles blancs. Adulte, il devient rayé de jaune.
loup|Loup/de mer|40|B7CAD6|86A0B1|5F7A8C||Dicentrarchus labrax|1|0|25|Poissons|C'est le même poisson que le bar : son nom change selon la région.
lamantin|Lamantin|3|A8A3B5|857F96|77708A||Trichechus manatus|3.5|2|50|Herbiers|L'un de ses plus proches parents vivants est l'éléphant.
crevette|Crevette|30|FF8E72|F2604F|FFD0BD||Palaemon serratus|.11||d40|Algues|Pour s'enfuir, elle nage à reculons d'un coup de queue.
scie|Poisson-/scie|10|B5B86A|8C9048|E4E6AE||Pristis pristis|6.5|4|30|Poissons|Sa scie sent l'électricité des proies, puis sert à les frapper.
anneaux|Pieuvre/à anneaux|10|FFD23F|F5B021|2468E8||Hapalochlaena lunulata|.1|0|2|Crabes|Son venin peut tuer un humain, et il n'existe pas d'antidote.
hachette|Poisson-/hachette|600|8FB7E8|5F8BC9|8CFFE0||Argyropelecus aculeatus|.08|0|d2056|Plancton|Des lumières sous son ventre effacent son ombre, vue d'en bas.
murene|Murène|30|C6D13C|94A32A|5E6B1A||Muraena helena|1.5|0|38|Poissons|Une seconde mâchoire, au fond de sa gorge, tire la proie vers l'estomac.
baleine|Baleine/à bosse|120|5A8FD6|3E6DB3|C5DDFA||Megaptera novaeangliae|16|0|80|Krill|Les mâles chantent pendant des heures, et leurs chants évoluent avec les années.
coquille|Coquille/St-Jacques|40|FF7F7A|E85A66|FFB7A3||Pecten maximus|.15||20|Plancton|Elle nage en claquant ses valves et possède des dizaines d'yeux.
tigre|Requin-/tigre|100|7FB89C|55927A|37685A||Galeocerdo cuvier|5|1|30|De tout|On a trouvé dans son estomac des pneus et des plaques d'immatriculation.
perroquet|Poisson-/perroquet|12|22C2A0|FF5F8F|FF9FC0||Sparisoma viride|.6|0|9|Algues|Il croque le corail et rejette du sable fin.
isopode|Isopode/géant|900|B79AD8|8C6BB8|D8C5EE||Bathynomus giganteus|.4||d2300|Carcasses|C'est un cousin géant du cloporte. Il peut jeûner pendant des années.
exocet|Poisson/volant|1|4FC0F0|7FD8FA|1F86C4||Exocoetus volitans|.3|0|d20|Plancton|Il peut planer au-dessus de l'eau pendant plus de 40 secondes.
pastenague|Raie/pastenague|20|E8B45A|C98E3A|3E8DE0||Taeniura lymma|.7|0|15|Vers|Sa queue porte un aiguillon venimeux, qui ne lui sert qu'à se défendre.
phoque|Phoque|60|9AAABD|74869C|5C6E86||Phoca vitulina|1.9|0|30|Poissons|Il peut dormir sous l'eau et remonter respirer sans vraiment se réveiller.
vipere|Poisson-/vipère|1500|4E8FB8|37688F|8CFFE0||Chauliodus sloani|.35|0|d4700|Poissons|Ses dents sont si longues qu'elles ne tiennent pas dans sa bouche.
nudibranche|Nudibranche|15|8A5BEA|FF8A3D|FFD23F||Flabellinopsis iodinea|.09||d33|Hydraires|Son nom veut dire branchies nues : on les voit sur son dos.
lune|Poisson-/lune|180|D8E3EC|A9BFCE|7D97A8||Mola mola|3.3|2|20|Méduses|Une femelle peut porter jusqu'à 300 millions d'œufs.
carangue|Carangue|40|F7D038|E0A81E|C08A14||Gnathanodon speciosus|1.2|0|10|Crustacés|Jeune, elle accompagne souvent de gros poissons, comme des requins.
axe|Aiguille/de mer|5|A3CC3F|78A02A|4F7520||Syngnathus acus|.46|0|d110|Crustacés|Elle est cousine de l'hippocampe : là aussi, c'est le mâle qui porte les œufs.
cachalot|Cachalot|1000|7C8FB5|5B6E96|C9D4EA||Physeter macrocephalus|18|2|70|Calmars|Il dort à la verticale, par petites siestes.
coffre|Poisson-/coffre|15|FFD93B|FFB020|33415E||Ostracion cubicum|.45||d280|Algues|Son corps est protégé par une boîte de plaques d'os soudées.
coryphene|Coryphène|30|5FD35A|2F8BE0|2B7BD0||Coryphaena hippurus|2|0|5|Poissons|Ses couleurs vives s'éteignent très vite hors de l'eau.
sardine|Sardine|40|7FB8E0|4F8DC0|2F6699||Sardina pilchardus|.25||15|Plancton|Ses bancs peuvent compter des millions de poissons.
daurade|Daurade|200|FF9FB0|F2708F|FFD6DC||Pagellus bogaraveo|.7|1|15|Crustacés|Beaucoup naissent mâles et deviennent femelles en grandissant.
|Dorade/royale|30|C3D3DE|8FA9BA|F2C230||Sparus aurata|.6|0|11|Moules|Elle naît mâle et devient femelle en grandissant.|h21&a.42&p3&k18&E19,-7,2.3&F24,72,54,-28,1&F54,72,68,21,1&F34,42,50,25&O25,-11 29,-7 29,2 26,-3
|Sole|40|B08A5B|8A683F|6E5030||Solea solea|.4||26|Vers|Ses deux yeux sont du même côté de la tête.|h17&a.4&b.4&u2&v90&tfan&k7&p5&E9,-3,1.6&Y13,4,1.6&F6,88,50,-25,1&F6,88,50,25,1&N&R28,14,4,-7,7,3,1.8
|Flétan|300|8C8A5E|6A6845|C9C58F||Hippoglossus hippoglossus|2.5||50|Poissons|C'est l'un des plus grands poissons plats : il peut dépasser 200 kilos.|h24&a.6&b.6&tlune&k16&p4&E14,-5,2&Y17,4,2&F20,78,46,-36,1&F20,78,46,36,1&N&R32,12,4,-9,9,3,1.6
|Hareng|60|7FA8D6|5B84B5|DCEBFA||Clupea harengus|.3|0|25|Plancton|La nuit, il semble communiquer en lâchant des bulles d'air.|h11&p2&k14&F40,52,50,-18&F60,70,70,13&L24,76,-.3,1.6
|Anchois|30|5FC0C9|3E9AA8|E6FBFF||Engraulis encrasicolus|.15|0|5|Plancton|Il nage la bouche grande ouverte pour filtrer le plancton.|h7&p1.6&k11&E11,-1.5,1.8&F44,54,54,-13&F58,70,70,10&L16,78,0,3
|Saumon/atlantique|20|F29B86|C9705F|7A4048||Salmo salar|1|1|10|Poissons|Il retrouve la rivière où il est né grâce à son odorat.|h12&p3.6&k13&F42,54,54,-20&F66,70,75,-12&F60,70,70,18&R26,9,5,-6,-6,1,1.4&R30,9,4,-2,-2,1,1.1
|Anguille/d'Europe|50|6E8B4E|94B06C|C9D98F||Anguilla anguilla|.8|4|20|Vers|Elle traverse l'Atlantique pour se reproduire en mer des Sargasses.|g&T4,30,4 20,28,4.6 40,38,5 60,46,4.6 80,36,4 100,30,2.6 116,38,.5&T44,34,1.6 62,41,2 82,31,2 102,27,.6&E9,28,1.4
|Congre|80|5E7288|889DB3|B9C9D8||Conger conger|2|0|20|Poissons|Il ne se reproduit qu'une seule fois, puis il meurt.|g&T6,40,7 24,34,8 46,40,8.4 68,50,7 90,44,5 112,30,3 122,20,.6&T40,32,2 66,42,3 90,37,3 114,24,.6&X18,42 30,44 28,54!&E11,37,2
|Rémora|50|6C7F96|4E6078|DCE6F0||Remora remora|.6|0|d200|Parasites|Il se colle aux requins avec une ventouse placée sur sa tête.|h8&a.5&b.5&p2.4&k9&tfan&F50,74,58,-14,1&F50,74,58,14,1&L20,80,.1,2.4&O10,-7 30,-8 30,-5 10,-4&E14,-1,1.5
|Poisson-/pilote|30|DDE9F5|9DB6D1|2C4A78||Naucrates ductor|.4|0|4|Restes|Il escorte les requins et profite de leurs restes.|h12&p2.4&k14&M24,12,5,4.4&F44,70,54,-19,1&F50,70,58,18
|Lompe|50|E8705A|C24F45|FFB199||Cyclopterus lumpus|.4||13|Crustacés|Une ventouse sous son ventre le tient collé aux rochers.|h27&a.5&b.45&tfan&k9&p5&F58,72,72,-29,1&F58,72,72,29,1&R30,11,4,-14,9.5,4,1.8&F26,50,34,-33,1
|Lotte|150|8A6B4E|6B4F38|C8A982||Lophius piscatorius|1.2|0|24|Poissons|Elle agite un leurre au-dessus de sa bouche pour attirer ses proies.|g&G50,8 72,14 84,30 78,50 62,60 57,80 55,98 50,102&Q78,48 94,52 90,66 74,58&X44,100! 40,112! 60,112! 56,100!&T50,12,1.2 42,-4,.8 50,-14,.5&X50,-19 54,-15 50,-11 46,-15&O32,20 50,14 68,20 66,23 50,18 34,23&V64,36,2.4&V58,52,2&E40,28,2.2
|Grondin/perlon|60|F0654C|3F8FE0|FFE0C8||Chelidonichthys lucerna|.5|0|15|Crustacés|Il marche sur le fond avec six rayons libres de ses nageoires.|h12&a.35&p2.6&k12&E15,-5,2.2&F28,38,38,-26&F42,70,60,-16,1&X24,4! 40,10 62,26 54,34 38,28 26,12!&T16,8,1 16,20,.5&T19,9,1 21,21,.5&T22,9,1 26,21,.5&N&D46,22,3
|Poisson-/pierre|15|9A7B62|7A5C48|C9A27E||Synanceia verrucosa|.35|0|d30|Poissons|C'est le poisson le plus venimeux du monde.|h22&a.4&b.6&tfan&k12&p7&E16,-14,1.8&X22,-16! 24,-30! 28,-19! 33,-32! 37,-20! 43,-32! 47,-19! 53,-29! 58,-14!&X24,8 48,14 44,34 30,32 22,20&D30,-4,3&D44,4,3.6&D56,-6,2.6&N&O5,0 14,-4 14,-1 7,4
|Poisson-/grenouille|20|F7B733|E88A1C|B4531A||Antennarius commerson|.3|0|d70|Poissons|Il aspire sa proie en moins d'un centième de seconde.|h25&a.45&b.4&tfan&k12&p7&E20,-9,2&T16,-17,1 12,-30,.7 2,-34,.5&X-2,-38 4,-39 5,-33 -1,-31&F34,72,62,-36,1&X34,18 46,16 46,38 32,36&X58,14 68,12 70,30 58,30&D34,-6,4&D52,4,5&D60,-12,3&N&O3,2 13,-2 14,1 6,5
|Poisson-/trompette|15|D9A05B|B47A3A|FBE3BE||Aulostomus maculatus|.6|0|d25|Poissons|Il chasse en se cachant derrière de gros poissons.|h5&a.2&b.35&u24&v88&p2&tfan&k7&E29,-1,1.4&X0,-3 4,-3 26,-3.4! 26,3! 2,2&F70,80,78,-12&F70,80,78,12&L34,84,-.3,1&L34,84,.3,1
|Napoléon|40|2FA7A0|1E7F8C|8FE3C8||Cheilinus undulatus|1.5|3|30|Coquillages|Il croque des proies coriaces, même des étoiles de mer épineuses.|h23&a.4&b.6&p8&tfan&k15&E20,-5,2.2&J12,-16 18,-27 28,-29 38,-21!&F36,76,74,-27,1&F50,76,72,26,1&R38,11,4,-6,8,3,1.8
|Girelle|20|3FA66B|2B7FC4|FF8A3D||Coris julis|.2|0|7|Crustacés|Souvent née femelle, elle peut devenir un mâle très coloré.|h7.5&a.45&b.5&p3.6&tfan&k8&F24,76,60,-13,1&F44,76,66,12,1&L18,80,0,4&N&E12,-1.5,1.5
|Castagnole|20|7A5A48|4C3A34|A98672||Chromis chromis|.13|0|6|Plancton|Adulte, elle est brune. Bébé, elle est bleu électrique.|h17&p3&k20&F28,68,62,-25&F50,68,62,24&E16,-4,2.6&L28,76,-.4,1.2&L28,76,0,1.2&L28,76,.4,1.2
|Apogon|30|FF5A45|FF7F62|7A1F28||Apogon imberbis|.12|0|5|Crevettes|Le mâle couve les œufs dans sa bouche.|h15&a.45&p4&k14&E17,-4,4&F32,42,42,-27&F50,62,64,-24&F52,64,66,23&O24,-7 30,-7 30,-5 24,-5
|Chapon|80|D9483B|B5332F|F7A98C||Scorpaena scrofa|.4|0|25|Poissons|C'est l'un des poissons de la vraie bouillabaisse.|h17&a.42&tfan&k13&p5&E17,-10,2.4&X24,-13! 26,-29! 31,-17! 35,-31! 40,-18! 45,-30! 50,-17! 55,-26! 60,-12!&X26,6 48,16 44,30 30,26&B40,4,2&B56,4,2&N&F58,70,70,20,1
|Hoplostète/orange|900|FF6A3D|E04A2C|FFB38F||Hoplostethus atlanticus|.5||200|Crevettes|Il peut vivre plus de 200 ans dans le noir des profondeurs.|h20&a.4&b.7&p3&k18&E18,-5,4&F36,58,48,-31&F54,70,66,25&O6,4 14,2 22,8 14,5&L30,76,-.2,1.2
|Poisson-/football|1200|5B4B6E|7F6A96|2B2138||Himantolophus groenlandicus|.45|0|d1830|Poissons|Il est rond comme un ballon, avec une lampe sur la tête.|h30&a.5&b.55&u6&v74&tfan&k13&p7&E24,-10,1.8&T20,-22,2 14,-38,1.4 8,-42,.8&W4,-47 10,-47 11,-41 5,-40&R36,11,3,-12,12,3,2&F58,68,72,-28,1&F58,68,72,28,1&O4,0! 16,2 24,10 14,8!&N&I9,2! 12,2.4! 10,7!&I15,3! 18,4! 16,8!
|Dragon/des abysses|1500|4A4F73|6E74A3|9AA4D8||Malacosteus niger|.2|0|d3886|Crustacés|Il produit une lumière rouge que ses proies ne voient pas.|h9&a.3&b.8&u10&p1.6&k8&E20,-4,2&F70,78,78,-9&F68,78,78,10&O4,1! 20,0 26,7 10,7!&I8,1! 11,1! 9,7!&I14,.6! 17,.6! 15,7!&I12,7! 15,7! 13,2!&R34,8,6,5,5,1,1.1&W27,-3 32,-3 32,0 28,0&N
|Poisson-/tripode|3000|A9B8CC|7C8FAB|E3ECF7||Bathypterois grallator|.4|0|d4720|Crustacés|Il se tient debout sur trois longs rayons, comme sur des échasses.|h8&a.4&p2.6&k12&F36,48,46,-18&T34,5,1.4 26,30,1 20,54,.5&T38,5,1.4 42,30,1 46,54,.5&T90,6,1.4 94,30,1 96,54,.5&T26,-4,1 10,-20,.7 -6,-24,.3&T28,-5,1 18,-26,.7 6,-36,.3
|Poisson-/limace|7500|F6C9D4|E79DB2|FFEAF0||Pseudoliparis swirei|.25||12|Crustacés|Il vit à près de 8 000 m de fond, presque un record.|g&X4,38 8,26 24,20 44,26 70,36 100,44 126,48! 100,52 70,54 40,56 16,52&X26,46 44,50 40,64 26,60&O40,32 70,41 100,47 70,43.4 40,35&E14,32,1.6
|Poisson-/revenant|700|5E7A8C|3F586B|A8F0D8||Macropinna microstoma|.15||d1267|Plancton|Son front est transparent : on voit ses yeux à l'intérieur.|h15&a.35&b.6&p4&tfan&k14&u8&F56,66,68,-22&F34,50,46,27,1&E22,-6,3.4&K11,-4 16,-12 32,-13 37,-5 30,2 19,2
|Tarpon|20|B9CBD6|7F98A8|6C8494||Megalops atlanticus|1.8|2|50|Poissons|Il peut avaler de l'air à la surface pour respirer.|h14&a.5&p2.4&k20&E13,-4,2.6&F44,54,58,-25&T53,-12,1.2 68,-18,.4&F56,70,68,20&R28,8,6,-4,3,2,1.5
|Marlin/bleu|100|2F5FC4|1F3F94|9CC4FF||Makaira nigricans|3.5|2|20|Thons|La femelle devient bien plus lourde que le mâle.|h12&a.45&p1.6&u24&v88&k24&tlune&E32,-2.5,1.6&X0,0! 16,-2 30,-4! 30,3!&X34,-8! 38,-30! 48,-18 74,-9!&F38,46,54,22&F68,76,78,13&M44,8,4,1.4
|Bonite|80|4C6FB5|34528F|C9DCF7||Katsuwonus pelamis|.8|0|12|Poissons|Elle nage sans jamais s'arrêter, sinon elle ne respire plus.|h14&a.6&p1.6&k20&tlune&v86&F34,48,42,-23&F52,60,62,-20&F54,62,64,20&L34,74,.15,1.4&L32,74,.4,1.4&L34,72,.65,1.4
|Wahoo|20|3D9BD1|2A6F9F|1E4670||Acanthocybium solandri|1.7|0|9|Poissons|Il compte parmi les poissons les plus rapides du monde.|h8&a.6&b.5&p1.6&k14&tlune&v88&F28,60,34,-16&F64,72,74,-14&F64,72,74,14&M24,7,8,1.5
|Lieu noir|150|5C7466|40564C|D4E2D6||Pollachius virens|.9||25|Poissons|Sur les étals, on le vend souvent sous le nom de colin.|h12&a.5&p2.4&k14&F24,38,34,-21&F42,56,52,-19&F60,72,70,-15&F40,56,50,19&F59,72,69,15&L24,78,0,1.6
|Ange/royal|20|FFB52E|3C5FCF|2C3F9E||Pygoplites diacanthus|.25|0|14|Éponges|Le jeune a un faux œil sur le dos pour tromper l'ennemi.|h24&a.6&b.55&tfan&k12&p5&F30,78,76,-32,1&F40,78,78,32,1&M27,9,6,2.4&N
|Papillon/à long nez|20|FFD93B|FFC21F|2B2B33||Forcipiger flavissimus|.2|0|18|Vers|Son long nez attrape de petites proies dans les fentes.|h23&a.9&b.6&u14&tfan&k10&p4&E26,-1,2&X0,0 20,-4! 20,4! 0,2&F34,78,72,-33&F44,78,76,31,1&K16,-1! 22,-13 34,-18 36,-6 30,-4!&D70,8,2
|Chirurgien/jaune|15|FFE135|FFC400|FFFFFF||Zebrasoma flavescens|.2|0|41|Algues|La nuit, son jaune pâlit et une bande claire apparaît.|h25&a.8&b.55&u6&tlune&k15&p4&F26,78,72,-35,1&F40,78,72,35,1&O70,-1 80,-1.4 80,1.4 70,1&E18,-6,2.2
|Baliste/clown|25|33405E|F2A93B|FFFFFF||Balistoides conspicillum|.4||d75|Oursins|Ses gros pois blancs brouillent sa silhouette, vue d'en bas.|h24&a.8&b.6&u2&tfan&k12&p4&E27,-12,2&F50,76,72,-33,1&F50,76,72,33,1&F34,44,36,-33&D34,8,4.4&D46,13,4.4&D58,8,4&D69,4,3&D46,2,3&O2,-1 9,-3 10,3 3,2
|Poisson-/lime|10|3FC9A8|2FA58C|FF9A2E||Oxymonacanthus longirostris|.1|2|d35|Coraux|Il prend l'odeur du corail qu'il mange, et passe inaperçu.|h12&a.9&b.6&u4&tfan&k9&p3&E22,-4,1.8&T24,-9,1 24,-24,.4&F50,74,70,-17,1&F50,74,70,17,1&R30,9,5,-6,6,3,1.9
|Fugu|50|8C9C6B|6C7B4F|2E3626||Takifugu rubripes|.5|1|9|Coquillages|Son poison est mortel, et pourtant on le mange au Japon.|h20&a.4&b.7&tfan&k10&p4&E18,-7,2&F60,70,72,-21,1&F60,70,72,19,1&D38,-3,5&R28,10,4,-12,-12,1,1.6&O4,1 10,0 10,2 5,3
|Poisson-/vache|20|F5D547|E0B52A|4C9BD6||Lactoria cornuta|.4||d100|Vers|Il porte deux petites cornes au-dessus des yeux.|h19&a.3&b.3&u12&v74&tfan&k16&p3&E22,-8,2.4&X14,-12! -2,-22! 20,-18!&X60,12! 84,24! 68,10!&R32,10,4,-9,9,3,1.9&N
|Platax|20|C9CED6|8E97A6|4A5260||Platax teira|.5|0|d25|Algues|Jeune, il flotte comme une feuille morte pour se cacher.|h24&a.5&b.5&u10&v74&tfan&k12&p5&E21,-5,2.4&X30,-18! 48,-52 72,-60! 66,-36 72,-14!&X30,18! 48,52 72,60! 66,36 72,14!&B30,3&B46,4&N
|Gobie/de feu|30|FFE9DC|FF7A4D|E8432F||Nemateleotris magnifica|.08|0|d70|Plancton|Il agite sa longue nageoire pour faire signe aux autres.|h8&a.45&b.4&p4&tfan&k9&T24,-6,1.6 20,-24,1 26,-38,.3&F34,74,66,-15,1&F40,74,66,15,1&K50,-7 66,-7 80,-4 80,4 66,7 50,7&N&E12,-2,2
|Blennie|10|B5854F|8F6337|E9C48F||Parablennius gattorugine|.2|0|d32|Crustacés|Elle n'a pas d'écailles et vit cachée dans des trous de roche.|h11&a.3&b.8&p3&tfan&k8&E13,-6,2.2&T14,-10,1 11,-18,.8 14,-22,.4&F20,74,50,-19,1&F40,74,60,16,1&M28,9,6,3
|Périophtalme|1|8D9A63|5FA8C9|D8E0A8||Periophthalmus barbarus|.15|0|2|Insectes|Ce poisson marche et respire hors de l'eau.|h9&a.3&b.7&p3&tfan&k9&E14,-10,3&X24,-7! 28,-25 40,-22 42,-7!&X50,-6! 56,-17 68,-5!&X24,5 36,8 34,20 22,18&R30,9,5,-2,-2,1,1.5&N
|Vive|20|D2B36A|A98B45|6E7FC2||Trachinus draco|.3|0|26|Crevettes|Enfouie dans le sable, elle pique les pieds des baigneurs.|h9&a.35&b.6&p3&k10&E11,-5,1.8&X20,-8! 22,-19! 30,-8!&F36,76,60,-14,1&F30,76,60,14,1&M30,8,6,1.4
|Esturgeon/d'Europe|40|7C8894|5C6772|D6DEE6||Acipenser sturio|2.5|4|60|Vers|La pêche pour ses œufs, le caviar, l'a presque fait disparaître.|h9&a.5&b.7&p2&u14&tshark&k12&E22,-2,1.4&X0,2! 12,-4 22,-6! 22,6!&F62,70,74,-17&F60,68,72,15&T14,5,.7 12,13,.3&T17,6,.7 16,14,.3&R30,9,6,-4,-4,1,2&R32,10,5,3,3,1,1.5
|Orphie|10|4FB79A|328E78|D9FFF2||Belone belone|.7|0|8|Poissons|Ses arêtes sont vertes.|h5&a.4&b.5&u26&p1.4&k10&E31,-1,1.5&X0,-1! 14,-2 30,-3! 30,0!&X2,2! 14,1 30,1! 30,3!&F62,76,66,-12&F60,76,64,12&L36,78,0,1.2
|Mulet|10|9FB0B8|748892|5C707C||Mugil cephalus|.6|0|16|Algues|Il saute souvent hors de l'eau, sans qu'on sache bien pourquoi.|h11&a.4&b.55&p4&k14&F36,44,44,-20&F58,66,67,-18&F58,66,68,17&L24,76,-.5,1&L22,78,-.1,1&L24,76,.3,1
|Requin-/bouledogue|30|8D9BA8|6A7886|C9D4DD||Carcharhinus leucas|2.5|2|32|Poissons|Il peut remonter des fleuves et vivre en eau douce.|s&h17&a.4&E12,-4,1.2
|Requin/pèlerin|100|7A7468|5A554B|E8E2D2||Cetorhinus maximus|8|3|50|Plancton|C'est le deuxième plus grand poisson du monde.|s&h14&a.5&O3,2! 12,-3 19,4 13,11! 6,9!&E16,-7,1&M24,4,3,1.4
|Requin/mako|150|3F7FD0|2A5CA3|D9EAFF||Isurus oxyrinchus|3|3|30|Poissons|C'est le plus rapide des requins.|s&h11&a.65&E13,-2.5,1.8&L26,78,.35,1.4
|Requin du/Groenland|600|8A8578|69655A|B5B0A2||Somniosus microcephalus|4.5|2|270|Poissons|Il peut vivre plus de 270 ans.|s&h14&a.5&b.6&F44,52,54,-19&F64,70,72,-14&F30,38,40,20&D42,-3,1.2&D56,3,1.2
|Requin-/zèbre|30|E8CE93|C9A968|5C4630||Stegostoma tigrinum|2.2|3|25|Coquillages|Petit, il a des rayures. Adulte, il a des taches.|s&h12&a.5&b.9&R30,8,6,-6,6,3,1.4
|Requin/nourrice|15|B88A5E|936A43|E0BE98||Ginglymostoma cirratum|2.5|2|25|Langoustes|Il respire sans nager, couché sur le fond.|s&h13&a.4&F50,60,62,-21,1&F64,72,74,-17,1&F26,38,38,23,1&T7,5,.9 5,13,.4
|Requin/à collerette|1000|7B6A72|5C4D55|B8A3AD||Chlamydoselachus anguineus|1.6|0|d1570|Calmars|Il a environ 300 dents en forme de trident.|g&T8,34,6.4 26,32,6.6 50,38,6 74,46,5 96,42,3.6 118,30,1&X70,40 84,30 96,38!&X66,52 82,58 96,47!&E10,31,2&O22,26 24,26 25,38 23,38&O26,26 28,26 29,38 27,38
|Roussette|80|D8B07C|B58B58|7A5636||Scyliorhinus canicula|.7|0|12|Crustacés|Ses œufs, dans des capsules, s'accrochent aux algues.|s&h9&a.4&F52,60,62,-16&F66,72,74,-13&F26,36,36,18&R26,8,7,-4,3,2,1.1
|Requin/pointes noires|15|B9A58C|99856E|2B2B33||Carcharhinus melanopterus|1.5|2|15|Poissons|Il nage dans si peu d'eau que son aileron dépasse.|s&h12&F42,54,56,-28&K51,-20! 56,-28! 55.6,-19!&F28,40,46,25&K41,20! 46,25! 44,16!
|Requin-/tapis|30|A98A58|84683C|5B4526||Orectolobus maculatus|1.8|0|27|Poissons|Les franges de sa bouche imitent des algues.|g&G50,6 64,10 72,24 66,40 58,58 54,84 50,112&Q64,30 84,40 80,52 62,46&Q59,58 72,66 68,74 57,70&U60,8,1 68,2,.8 72,-4,.3&U55,6,1 58,-4,.4&D50,26,4&V60,22,3&D50,50,4&V56,38,2.4&D50,74,3&E43,14,1.4
|Requin/grande gueule|150|5F6C80|455063|C6D0DD||Megachasma pelagios|5|0|d600|Plancton|On ne l'a découvert qu'en 1976.|s&h17&a.3&b.9&O2,1! 14,-3 22,6 15,13! 5,11!&E20,-9,1.4
|Raie/bouclée|60|C2A06E|9D7D4D|6D5330||Raja clavata|.9|1|15|Crustacés|Son dos porte des épines qui ressemblent à des boucles.|g&G50,10 58,22 80,38 92,50 78,66 62,76 52,78 51.6,104 50,124&V68,46,2.4&V58,38,2&V74,54,2&V60,58,2.4&D50,60,1.8&D50,48,1.8&E42,30,2
|Raie/guitare|40|B79C78|957B59|E6D3B5||Rhinobatos rhinobatos|1|4|5|Crustacés|Elle a l'avant d'une raie et l'arrière d'un requin.|g&G50,4 58,14 68,34 72,48 62,56 57,72 54,96 50,116&Q56,66 66,74 64,80 55,78&X50,84 60,92! 50,96 40,92!&X50,112 58,124! 50,120 42,124!&V60,42,2&V55,60,1.6&E44,28,1.6
|Diable/de mer|50|3E5A78|2B4160|A9C4DE||Mobula mobular|3||20|Krill|Il saute hors de l'eau et retombe à plat, à grand bruit.|=manta&Z1.3,.8
|Rorqual/commun|150|66788C|4E5F73|C8D5E2||Balaenoptera physalus|20|2|90|Krill|Sa mâchoire est blanche à droite et sombre à gauche.|=bleue&Z1.05,.85
|Baleine/grise|60|98A1A8|78828A|DDE3E8||Eschrichtius robustus|13|0|60|Crustacés|Elle parcourt plus de 15 000 km par an.|=bleue&Z.9,1.25&D74,37,2.4&D92,46,2&D54,37,2&D112,41,1.6
|Baleine/boréale|100|3C4658|2C3444|F2F5F8||Balaena mysticetus|16|0|200|Krill|Elle peut vivre plus de 200 ans.|g&X2,44 10,24 34,14 64,20 96,34 120,42 134,30 146,28! 140,42 148,54! 126,50 96,58 60,64 24,60&X46,56 60,58 64,74 50,72&O6,48 18,42 34,50 30,58 14,56&E40,42,1.6
|Globicéphale|300|485063|343B4C|8F9AB0||Globicephala melas|6|0|45|Calmars|Il reste toute sa vie dans le groupe de sa mère.|=beluga&X62,35! 68,16 82,19 88,42!
|Dauphin/commun|50|5D7FA8|46638A|F3CF6B||Delphinus delphis|2|0|35|Poissons|Un sablier jaune et gris décore ses flancs.|=dauphin&K26,53 44,48 60,52 44,57
|Vaquita|30|9AA6B4|78848F|3A4450||Phocoena sinus|1.4|4|20|Poissons|C'est le cétacé le plus rare : il en reste une dizaine.|=marsouin&Z.85,1.2&K12,46 17,41 22,46 17,51&K6,51 13,50 13,53 7,54
|Dugong|10|A8998A|87796B|D6C9BB||Dugong dugon|3|2|70|Herbiers|Il aurait inspiré des légendes de sirènes.|g&X4,56 6,42 20,32 50,28 84,36 112,44 126,32! 124,46 130,60! 110,54 80,64 44,68 16,66&X32,62 42,64 40,80 30,80&O4,58 12,60 12,62 6,62&E19,44,1.6
|Otarie/de Californie|50|A8714B|875636|D9AE8C||Zalophus californianus|2|0|20|Poissons|Elle marche sur ses nageoires, contrairement au phoque.|g&X8,22 14,14 26,14 34,24 40,40 62,50 90,62 112,70! 92,76 58,76 34,70 24,52 18,32&X34,62 46,64 50,84 40,94! 30,90&X98,64 118,72 122,84! 104,78&E19,20,1.7&T10,25,.6 0,28,.2&T10,27,.6 2,33,.2
|Éléphant/de mer|600|9C8574|7C6757|C8B4A5||Mirounga leonina|5|0|20|Calmars|Il peut plonger à plus de 1 500 m de profondeur.|=phoque&J2,48 0,34 6,25 14,28 10,38&Z1,1.2
|Léopard/de mer|50|8B98A6|6A7785|E4EBF2||Hydrurga leptonyx|3|0|25|Manchots|Il chasse des manchots, et même d'autres phoques.|=phoque&Z1.25,.85&K7,40 16,39 22,48 12,42
|Loutre/de mer|20|8A5A3C|6B432B|E9D2B8||Enhydra lutris|1.2|3|15|Oursins|Elle dort sur le dos, parfois en tenant la patte d'une autre.|g&X6,40 8,28 20,24 34,32 60,34 88,40 96,50 84,58 50,60 24,56 10,50&J20,26 20,19 26,20 27,28&X84,44 106,40 126,50! 108,54 88,56&T40,36,3 34,26,2.6&T50,36,3 46,26,2.6&T78,42,3 84,32,3&O8,42 12,37 24,38 24,50 14,50&E15,32,1.7
|Manchot/Adélie|100|2F3A4C|3E4B60|FFFFFF||Pygoscelis adeliae|.7|0|15|Krill|Il fait son nid avec des cailloux, parfois volés au voisin.|=manchot&Z1.2,.9
|Macareux|40|2C3340|3B4454|FFFFFF||Fratercula arctica|.3|2|25|Poissons|Il vole sous l'eau et rapporte une dizaine de poissons à la fois.|g&X40,10 52,12 56,24 66,40 70,60 62,78 46,80 36,64 34,40 34,22&X58,36 76,56 84,74! 66,66&W36,14 24,16 14,28! 26,32 36,29!&X44,78 40,90! 54,90! 52,78!&O36,38 46,36 54,52 52,72 44,76 37,60&O37,24 46,25 50,30 40,32&E44,19,1.8
|Tortue/imbriquée|20|D98C3F|F0C06A|7E4A24|24|Eretmochelys imbricata|.9|4|50|Éponges|Elle mange des éponges toxiques pour d'autres animaux.|=tortue&Z.9,1.1
|Iguane/marin|5|5F6B62|46514A|9C5B4A||Amblyrhynchus cristatus|1|2|12|Algues|C'est le seul lézard qui se nourrit en mer.|g&X4,34 10,24 24,24 36,32 60,34 82,40 104,50 132,62! 100,60 78,56 50,56 28,48 12,42&X20,24! 22,14! 27,25! 31,16! 36,31! 42,21! 47,33! 54,23! 59,34! 67,26! 72,37!&T36,48,3 32,62,2.4 24,68,1&T70,54,3 74,66,2.4 66,72,1&O6,37 16,37 16,38.4 7,38.4&E15,29,1.8
|Calmar/colossal|1000|C4455A|A03048|F09AA5||Mesonychoteuthis hamiltoni|4.2|0|d1981|Poissons|C'est le plus lourd des invertébrés : près de 500 kilos.|=calmar&Z1.4,.85
|Pieuvre/mimétique|10|A67C5B|C9A27E|FFF3E2||Thaumoctopus mimicus|.6|0|d37|Crabes|Elle imite des animaux venimeux, comme la rascasse volante.|=pieuvre&Z1.15,.9&K42,14 58,14 59,18 41,18&K39,25 61,25 61,29 39,29
|Argonaute|50|FFF1DC|F08A9B|D9B98E||Argonauta argo|.3|0|d200|Plancton|La femelle fabrique une fine coquille pour y garder ses œufs.|g&X46,20 66,14 88,26 94,50 82,72 60,78 44,66 40,44&O50,40 84,28 85,31 52,44&O50,50 90,48 90,51 51,53&O52,60 80,70 78,72 53,63&X22,46 32,36 46,42 48,58 36,64 24,60&T26,60,3 16,76,2 22,90,.6&T34,62,3 32,80,2 40,92,.6&T24,50,3 8,58,2 4,74,.6&E32,48,3
|Crabe/royal|150|C8402F|E06A4A|FFB89A||Paralithodes camtschaticus|1.5||20|Coquillages|C'est un cousin du bernard-l'ermite.|=araignee&Z1,.8&V58,50,1.8
|Crabe/yéti|2200|F4EBD8|D9CBB0|B8A888||Kiwa hirsuta|.15||d2228|Bactéries|Des bactéries vivent dans les poils de ses pinces.|=homard&U70,14,1 60,8,.3&U70,20,1 60,18,.3&U78,22,1 90,26,.3&U82,14,1 94,16,.3&U74,26,1 82,34,.3
|Crabe/violoniste|1|E8A24A|F7C87C|8C4A2A||Afruca tangeri|.04|||Algues|Le mâle agite son énorme pince pour séduire.|=crabe&J90,32 80,10 90,-14 102,-22! 102,0 112,-2! 118,-16! 124,12 108,34
|Balane|2|D9DEE5|F0B27A|8894A3||Semibalanus balanoides|.01||d25|Plancton|C'est un crustacé collé au rocher, qui mange avec ses pattes.|g&X20,84 32,44 42,30 58,30 68,44 80,84 50,88&O34,46 37,46 32,80 28,80&O49,40 51,40 52,84 48,84&O63,46 66,46 72,80 68,80&T46,30,1.6 38,12,1 26,4,.4&T49,30,1.6 46,8,1 38,-4,.4&T52,30,1.6 56,8,1 62,-4,.4&T55,30,1.6 64,14,1 76,8,.4
|Krill|100|FF8A70|FFB59E|D9483B||Euphausia superba|.06|0|5|Plancton|Ensemble, ils pèsent des centaines de millions de tonnes.|=crevette&Z1.15,.7
|Crevette/nettoyeuse|20|FF5A45|FFD9C7|FFFFFF||Lysmata amboinensis|.06||d120|Parasites|Elle entre dans la bouche des poissons pour les nettoyer.|=crevette&T20,37,1 8,4,.6 -4,-14,.3&K28,31 48,23 68,34 79,52 70,43 50,28
|Huître/perlière|20|6E7F8E|55646F|B9C8D4||Pinctada margaritifera|.2||15|Plancton|Elle enrobe un intrus de nacre : c'est une perle.|g&G50,10 70,12 88,28 92,54 80,76 60,88 50,90&O30,30 50,22 70,30 70,33 50,26 30,33&O22,48 50,38 78,48 78,52 50,43 22,52&I43,66 50,59 57,66 50,73
|Cône/géographe|10|F2D3B3|C98F6B|A85C3C||Conus geographus|.13|0|d17|Poissons|Cet escargot harponne les poissons avec un dard venimeux.|g&X8,50 22,28 40,24 72,36 110,50 74,62 40,70 22,66&X96,46 120,40 128,50 110,58!&D36,38,4&D50,48,4.4&D66,44,3.4&D36,56,4&D58,57,3&D82,50,3&D22,46,3
|Étoile/épineuse|15|8E5BB5|B98AD9|FF8A7A||Acanthaster planci|.35||17|Coraux|Elle dévore le corail et peut avoir une vingtaine de bras.|g&*16,48,30&D50,50,5&V62,50,2&V57,62,2&V57,38,2&V68,60,2&V68,40,2
|Méduse/immortelle|10|BFE6FF|E6F6FF|F0564A||Turritopsis dohrnii|.01||i|Plancton|Elle peut redevenir polype et recommencer sa vie.|=meduse&Z.85,1.1&K44,20 50,13 56,20 50,30`.split("\n").map((row, k) => { const [tag0, name, depth, body, fin, mark, tilt, latin, size, status, life, diet, tale, spec] = row.split("|"), id = tag0 || "n" + k, lines = name.split("/"), d = +depth; if (spec) draft(id, spec); return { tale, id, lines, name: lines.join(" ").replace("- ", "-"), depth: d, body: "#" + body, fin: "#" + fin, mark: "#" + mark, tilt: +tilt, latin, size: +size, status: STATUS[status || 6], deep: life[0] === "d" ? +life.slice(1) : 0, life: life[0] === "d" ? "" : life === "i" ? "Illimitée ?" : life.endsWith("m") ? life.slice(0, -1) + " mois" : life && life + (+life > 1 ? " ans" : " an"), diet, zone: d <= 50 ? 0 : d <= 200 ? 1 : d <= 1000 ? 2 : 3 }; });
// LE FOND : [haut, bas] par zone de profondeur, puis par moment (aube, jour, crépuscule, nuit). Sous 1 000 m, la lumière du jour n'arrive plus.
const SEA = [   // vers 8, 100, 450 et 1 800 m. Entre deux, la teinte se fond
  [["#3A86C4", "#1A4E94"], ["#1590C8", "#064A8F"], ["#3A62B8", "#1C2F7E"], ["#1B4A8E", "#0B2256"]],
  [["#2F6DB0", "#153F80"], ["#137DBE", "#0A4590"], ["#31509F", "#18276C"], ["#173C7C", "#0A1B48"]],
  [["#234F92", "#0E2A60"], ["#115A9E", "#08316E"], ["#263E86", "#111D55"], ["#12306A", "#08163C"]],
  [["#1A3A7E", "#08163F"], ["#173A86", "#081540"], ["#1B2F78", "#091238"], ["#10265C", "#050D2A"]],
];
const blend = (a, b, u) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - u) + parseInt(b.slice(i, i + 2), 16) * u).toString(16).padStart(2, "0")).join("");
const deep = depth => { const L = [8, 100, 450, 1800].map(Math.log), x = Math.min(L[3], Math.max(L[0], Math.log(depth))), k = x >= L[2] ? 2 : x >= L[1] ? 1 : 0; return k + (x - L[k]) / (L[k + 1] - L[k]); };
const sea = (depth, p) => { const u = deep(depth), k = Math.min(2, Math.floor(u)); return [0, 1].map(i => blend(SEA[k][p][i], SEA[k + 1][p][i], u - k)); };
const RISE = [8.7, 8, 7, 7, 6, 5.6, 5.8, 6.5, 7.3, 8, 7.8, 8.6], SET = [17.2, 18, 18.8, 20.6, 21.4, 22, 21.9, 21, 20, 18.9, 17, 16.8];   // lever et coucher du soleil en France, heure locale, par mois
const edges = d => { const m = d.getMonth(); return [RISE[m] - 1, RISE[m] + 1, SET[m] - 1, SET[m] + 1]; };
const phase = now => { const d = new Date(now), h = d.getHours() + d.getMinutes() / 60, [a, b, c, e] = edges(d); return h < a || h >= e ? 3 : h < b ? 0 : h < c ? 1 : 2; };
const DAY = 86400000, START = Date.UTC(2026, 11, 20) / DAY;   // premier jour de la collection : la rascasse volante
const FMT = new Map(), fmt = zone => FMT.get(zone) ?? FMT.set(zone, new Intl.DateTimeFormat("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" })).get(zone);
const dayOf = (now, zone) => { const p = {}; for (const { type, value } of fmt(zone).formatToParts(new Date(now))) p[type] = +value; return Date.UTC(p.year, p.month - 1, p.day) / DAY; };
const mod = (a, n) => ((a % n) + n) % n;
