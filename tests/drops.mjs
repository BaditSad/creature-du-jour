import fs from "fs";process.env.TZ="Europe/Paris";const N="VStack HStack ZStack Text Icon Path Circle Capsule RoundedRectangle Rectangle Spacer Button Dots Progress".split(" ");
const {w,V,X}=new Function(...N,"let widget;"+fs.readFileSync(new URL("../src/ship.js", import.meta.url),"utf8")+";return {w:widget,V:view,X:nextDrop}")(...N.map(()=>(...a)=>a));
const H=3600e3;let t=new Date("2026-12-21T00:00").getTime();const f=x=>new Date(x).toLocaleString("fr",{weekday:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"});
// heures réelles des tirages sur un an
const hs=[],days={};let x=t;while(x<t+365*24*H){const raw=X(x);hs.push(raw);x=raw}const hr=hs.map(v=>new Date(v).getHours());hs.forEach(v=>{const k=new Date(v).toDateString();days[k]=(days[k]||0)+1});
console.log(hs.slice(0,10).map(f).join(" | "));console.log("tirages",hs.length,"heures",[...new Set(hr)].sort((a,b)=>a-b).join(),"par jour",[...new Set(Object.values(days))].join());
const c={timeZone:"Europe/Paris",family:"extraLarge",width:342,height:554,state:{got:[],won:0}};const open=s=>{c.now=new Date(s).getTime();const b=V(c);const was=b.a.closed;if(was)w.actions.open(c);console.log(s,was?"OUVERT":"pas de coffre","prochain",f(c.state.due),"vues",c.state.got.length,"série",V(c).run)};
open("2026-12-20T15:30");open("2026-12-20T15:40");open("2026-12-20T23:00");open("2026-12-21T15:00");open("2026-12-21T22:30");open("2026-12-22T07:00");open("2026-12-23T09:00");
// rythme réel : on regarde à 8 h, 13 h, 19 h et 22 h
for(const L of [[8,13,19,22],[22]]){c.state={got:[]};let d=0;for(;c.state.got.length<200;d++)for(const h of L){c.now=new Date(2026,11,21+d,h,5).getTime();if(V(c).a.closed)w.actions.open(c)}console.log("collection finie en",d,"jours en regardant à",L.join())}
