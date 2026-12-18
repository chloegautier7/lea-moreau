(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const BASE=location.href.split("#")[0];
/* Pour recevoir les inscriptions : collez ici l'adresse de votre formulaire Formspree (https://formspree.io/f/xxxx). Vide = mode démonstration. */
const FORM_ENDPOINT="";
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* Titre d'accueil : mots qui montent un par un */
$$("#accueil h1>span>span").forEach((w,i)=>w.style.animationDelay=(0.08*i+0.1)+"s");

/* Menu mobile */
const mb=$('button[aria-label="Ouvrir le menu"]');
if(mb){const d=document.createElement("dialog");d.className="menu-m";d.setAttribute("aria-label","Menu");
 d.innerHTML='<button class="lm-x" aria-label="Fermer le menu">×</button><nav style="margin-top:48px">'+$$("header nav a").map(a=>`<a href="${a.getAttribute("href")}">${a.textContent}</a>`).join("")+'<a href="#agir" style="color:#E8641A">Rejoindre</a></nav>';
 document.body.appendChild(d);mb.addEventListener("click",()=>{d.showModal();mb.setAttribute("aria-expanded","true")});
 d.addEventListener("click",e=>{if(e.target===d||e.target.closest("a")||e.target.closest(".lm-x")){d.close();mb.setAttribute("aria-expanded","false")}});}

/* Programme : détail des mesures */
const DETAILS=[
 ["Un prix minimum par filière, fixé chaque année avec les producteurs et révisé selon le coût réel de production.","Interdiction d'acheter en dessous de ce prix, contrôlée par un médiateur public doté de sanctions.","Un guichet unique territorial pour les démarches : plus besoin d'un avocat pour toucher une aide."],
 ["Circuits courts pour les écoles, collèges, lycées, CROUS, hôpitaux et EHPAD publics, d'ici 2029.","Des plateformes de producteurs par département pour répondre aux commandes des cantines.","Une formation des cuisinières et cuisiniers pour cuisiner les produits frais de saison."],
 ["Encadrement des marges de la grande distribution sur les produits alimentaires essentiels.","Des aides à l'achat de produits bio et locaux pour les foyers modestes.","Objectif : −15 % sur le prix de l'assiette, sans le faire payer aux producteurs."],
 ["Un fonds d'État reprend les terres en friche et les confie à celles et ceux qui s'installent.","Formation et accompagnement pendant trois ans, pour les jeunes comme pour les personnes en reconversion.","Une aide à la transmission pour les agriculteurs qui partent à la retraite sans repreneur."],
 ["Publication obligatoire de la répartition du prix, du champ au rayon, pour les produits essentiels.","Un affichage simple en magasin : la part du producteur, de la transformation et du distributeur.","Un observatoire public des prix et des marges, ouvert à tous."],
 ["Des lois agricoles écrites avec celles et ceux qui les vivent, et chaque engagement suivi publiquement, village par village.","Capteurs d'humidité, gestion de l'eau par satellite, robotique légère : moins de pénibilité, sans chimie ni endettement.","Jamais les villes contre les campagnes, ni le bio contre les autres agriculteurs."]];
const dm=document.createElement("dialog");dm.className="lm";dm.setAttribute("aria-labelledby","lm-t");
dm.innerHTML='<div class="lm-head"><div class="n" id="lm-n"></div><h3 id="lm-t"></h3></div><div class="lm-body" id="lm-b"></div><button class="lm-x" aria-label="Fermer">×</button>';
document.body.appendChild(dm);dm.addEventListener("click",e=>{if(e.target===dm||e.target.closest(".lm-x")||e.target.closest("a"))dm.close()});
$$("#programme article").forEach((art,i)=>{const b=art.querySelector("button");if(!b)return;b.addEventListener("click",()=>{
 const sp=art.querySelectorAll("div:first-child>span");$("#lm-n").textContent=sp[0]?sp[0].textContent+(sp[1]?" "+sp[1].textContent:""):"";
 $("#lm-t").textContent=art.querySelector("h3").textContent;
 $("#lm-b").innerHTML=`<p style="margin-top:0">${art.querySelector("p").textContent}</p><ul>${(DETAILS[i]||[]).map(d=>`<li>${d}</li>`).join("")}</ul><a class="lm-btn" href="#agir">Je soutiens cette mesure</a>`;dm.showModal();});});

/* Carte et agenda */
const REG={
 "Île-de-France":"Les cantines des lycées et des hôpitaux franciliens se fournissent auprès des fermes de la ceinture maraîchère. Les marges des grossistes deviennent publiques.",
 "Hauts-de-France":"Fin de la vente à perte pour la pomme de terre, la betterave et le lait. Les écoles du Nord servent les légumes des maraîchers de la région.",
 "Centre-Val de Loire":"Les terres en friche ouvrent la voie à de nouvelles installations, et le Chèque Transition aide les céréaliers à diversifier vers le maraîchage.",
 "Nouvelle-Aquitaine":"Prix plancher pour la viande limousine et le lait. Les cantines de Gironde et de Haute-Vienne passent au local.",
 "Occitanie":"Face aux sécheresses, l'eau est gérée au plus près grâce aux capteurs et aux satellites. Les maraîchers sont protégés de la vente à perte.",
 "Provence-Alpes-Côte d'Azur":"L'eau de la Durance est partagée entre tous. Les marchés paysans sont soutenus, et les victimes d'une eau polluée enfin protégées.",
 "Auvergne-Rhône-Alpes":"Le lait de montagne est payé au juste prix. Les cantines lyonnaises s'approvisionnent dans les Monts du Lyonnais.",
 "Bretagne":"Prix plancher du lait pour les éleveurs, et un plan pour la qualité de l'eau des rivières, construit avec ceux qui cultivent.",
 "Grand Est":"Les fermes de montagne sans repreneur trouvent une nouvelle génération grâce au Chèque Transition.",
 "Normandie":"Le lait et les pommes ne se vendent plus à perte. Des circuits courts relient les fermes aux cantines de Rouen et de Caen.",
 "Pays de la Loire":"Les maraîchers nantais et les éleveurs de Vendée fournissent les cantines de la région.",
 "Bourgogne-Franche-Comté":"Comté, céréales et vignes : un prix juste pour chaque filière, et des terres en friche rendues aux jeunes.",
 "Corse":"Les produits de l'île entrent dans les cantines insulaires, et le transport des producteurs vers le continent coûte moins cher.",
"Guadeloupe":"Les cantines de l'archipel se fournissent auprès des producteurs locaux, et les marges des importateurs deviennent publiques pour faire baisser le prix de l'assiette.",
"Martinique":"Les produits de l'île entrent dans les cantines et les hôpitaux, et le prix des denrées de première nécessité est surveillé pour que l'assiette reste abordable.",
"Guyane":"Des producteurs soutenus pour nourrir la Guyane avec des produits guyanais, et des transports moins chers entre le littoral et l'intérieur.",
"La Réunion":"Les cantines de l'île servent des produits réunionnais, et le prix plancher protège les producteurs de canne, de fruits et de légumes.",
"Mayotte":"Des cantines approvisionnées par les agriculteurs de l'île et un accompagnement pour que les jeunes puissent s'installer."};
const panel=$$("#carte-agenda h3").find(h=>h.textContent.trim()==="Toute la France");
const pBox=panel&&panel.parentElement,pText=pBox&&pBox.querySelectorAll("p")[0],pCount=pBox&&pBox.querySelectorAll("p")[1];
const initial=pText&&pText.textContent;
const arts=$$("#carte-agenda article[id^=etape-]");
const regOf=a=>a.querySelector("p").textContent.trim();
const regBtns=$$('#carte-agenda [aria-label="Choisir une région"] button');regBtns.forEach(b=>b.classList.add("reg-btn"));
function showRegion(name){const already=regBtns.find(b=>b.textContent===name&&b.getAttribute("aria-pressed")==="true");
 if(already)name=null;
 regBtns.forEach(b=>b.setAttribute("aria-pressed",b.textContent===name));$$(".topomap .reg").forEach(p=>p.classList.toggle("on",p.dataset.reg===name));
 if(!pBox)return;const ev=name?arts.filter(a=>regOf(a)===name):arts;
 panel.textContent=name||"Toute la France";pText.textContent=name?REG[name]:initial;
 pCount.innerHTML="";ev.forEach((a,i)=>{const l=document.createElement("a");l.href="#"+a.id;l.textContent=a.querySelector("h4").textContent;l.style.cssText="color:#A6D308;text-decoration:underline;margin-right:12px";if(name)pCount.appendChild(l)});
 if(!name||!ev.length){pCount.textContent=name?"Pas d'étape ici : suivez les meetings en direct sur Twitch et Instagram.":ev.length+" étapes dans l'agenda"}}
regBtns.forEach(b=>b.addEventListener("click",()=>showRegion(b.textContent)));
$$(".topomap .reg").forEach(p=>{p.addEventListener("click",()=>showRegion(p.dataset.reg));p.addEventListener("keydown",k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();showRegion(p.dataset.reg)}})});
function selectEtape(id,scroll){const a=$("#etape-"+id);if(!a)return;arts.forEach(x=>x.classList.toggle("on",x===a));$$(".pin").forEach(p=>p.classList.toggle("on",p.dataset.id===id));
 if(scroll)a.scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"});}
$$(".topomap .pin").forEach(p=>{const go=()=>{history.replaceState(null,"","#etape-"+p.dataset.id);selectEtape(p.dataset.id,true)};p.addEventListener("click",go);p.addEventListener("keydown",k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();go()}})});
arts.forEach(a=>{const id=a.id.slice(6);const sb=[...a.querySelectorAll("button")].find(b=>/Partager/.test(b.textContent));
 if(sb)sb.addEventListener("click",async()=>{const url=BASE+"#"+a.id;let m=a.querySelector(".share-ok");if(!m){m=document.createElement("p");m.className="share-ok";m.setAttribute("role","status");sb.parentElement.appendChild(m)}
  try{await navigator.clipboard.writeText(`${a.querySelector("h4").textContent}, ${a.querySelector("p.font-heading,div+p")?.textContent||""} : Léa Moreau est là. ${url} #UneFranceQuiSeNourrit`);m.textContent="Lien copié : collez-le dans votre publication ou votre story."}catch(_){m.textContent="Lien à copier : "+url}});
 a.addEventListener("mouseenter",()=>selectEtape(id,false));});
pCount&&pCount.addEventListener("click",e=>{const l=e.target.closest("a");if(!l)return;e.preventDefault();history.replaceState(null,"",l.getAttribute("href"));selectEtape(l.getAttribute("href").slice(7),true)});
function fromHash(){const h=location.hash.slice(1);if(h.startsWith("etape-"))selectEtape(h.slice(6),true)}
addEventListener("hashchange",fromHash);

/* Formulaires : enregistrement dans la base de l'artefact */
let DB=null,UID=null;
const ready=(async()=>{try{if(!window.claude)return;DB=await claude.use("db");const u=await claude.use("user");if(u&&u.id)UID=await u.id()}catch(_){DB=null}})();
async function save(col,data){await ready;if(!DB||!UID){if(!FORM_ENDPOINT)return false;try{const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({formulaire:col,...data})});return r.ok}catch(_){return false}}try{await DB.doc(col+"/"+UID).set({...data,date:new Date().toISOString()});return true}catch(_){return false}}
const okEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function msgFor(form){let m=form.querySelector(".msgf");if(!m){m=document.createElement("p");m.className="msgf";m.setAttribute("role","status");form.appendChild(m)}return m}
function say(m,t,err){m.textContent=t;m.classList.toggle("err",!!err)}
$("#f-news")?.addEventListener("submit",async e=>{e.preventDefault();const m=msgFor(e.target),em=$("#news-email").value.trim();
 if(!okEmail(em))return say(m,"Entrez une adresse e-mail valide, par exemple prenom@exemple.fr.",1);
 if(!$("#news-ok").checked)return say(m,"Cochez la case pour accepter de recevoir la lettre.",1);
 say(m,"Envoi…");const ok=await save("newsletter",{email:em});say(m,ok?"C'est noté ! Première lettre dimanche.":"Merci ! (Démonstration : l'inscription n'a pas été enregistrée ici.)");if(ok)e.target.reset()});
$("#f-benev")?.addEventListener("submit",async e=>{e.preventDefault();const m=msgFor(e.target),nom=$("#b-nom").value.trim(),em=$("#b-email").value.trim(),ville=$("#b-ville").value.trim();
 if(!nom)return say(m,"Indiquez votre nom et prénom.",1);if(!okEmail(em))return say(m,"Entrez une adresse e-mail valide.",1);if(!ville)return say(m,"Indiquez votre ville.",1);
 if(!$("#b-ok").checked)return say(m,"Cochez la case pour que la campagne puisse vous recontacter.",1);
 const dispo=$$("#f-benev fieldset input:checked").map(i=>i.parentElement.textContent.trim()).join(", ");
 say(m,"Envoi…");const ok=await save("benevoles",{nom,email:em,ville,dispo});say(m,ok?"Bienvenue dans l'équipe ! On vous écrit cette semaine.":"Merci ! (Démonstration : l'inscription n'a pas été enregistrée ici.)");if(ok)e.target.reset()});
let montant=25;const donBtns=$$("#f-don fieldset button"),donGo=[...$$("#f-don > button")].pop();
donBtns.forEach(b=>b.addEventListener("click",()=>{donBtns.forEach(x=>x.setAttribute("aria-pressed",x===b));montant=parseInt(b.textContent);
 donBtns.forEach(x=>{x.className=b===x?x.dataset.on||x.className:x.className});if(donGo)donGo.textContent="Donner "+montant+" €"}));
donBtns.forEach(b=>{if(b.getAttribute("aria-pressed")==="true")b.dataset.cls=b.className});
const onCls=donBtns.find(b=>b.getAttribute("aria-pressed")==="true")?.className,offCls=donBtns.find(b=>b.getAttribute("aria-pressed")==="false")?.className;
donBtns.forEach(b=>b.addEventListener("click",()=>donBtns.forEach(x=>x.className=x===b?onCls:offCls)));
$("#f-don")?.addEventListener("submit",e=>{e.preventDefault();say(msgFor(e.target),`Merci ! Don fictif de ${montant} € : aucun paiement n'a été effectué.`)});

/* Téléchargements : visuels, logos, motifs, photos */
const FILES={"Le juste prix pour ceux qui produisent":"visuels/partage-1.png","Je nourris des gens, pas des actionnaires.":"visuels/partage-2.png","Des cantines 100 % locales d'ici 2029":"visuels/partage-3.png","Rejoignez le mouvement":"visuels/partage-4.png"};
$$("#partager [role=img]").forEach(card=>{const b=card.parentElement.querySelector("button");const t=card.getAttribute("aria-label").replace("Visuel : ","");if(b&&FILES[t]){b.dataset.file=FILES[t];b.dataset.name="lea-moreau-"+FILES[t].split("/")[1]}});
$$("#presse button").forEach(b=>{if(/vert/.test(b.textContent)){b.dataset.file="logo/horizontal-sillon.svg";b.dataset.name="lea-moreau-logo-vert.svg"}if(/crème/.test(b.textContent)){b.dataset.file="logo/horizontal-creme.svg";b.dataset.name="lea-moreau-logo-creme.svg"}});
$$("#presse a[download]").forEach(a=>{const h=a.getAttribute("href");if(!/^https?:/.test(h)){a.dataset.file=h;a.dataset.name=a.getAttribute("download")||h.split("/").pop()}a.removeAttribute("download")});
document.addEventListener("click",async e=>{const el=e.target.closest("[data-file]");if(!el)return;e.preventDefault();
 try{const dl=window.claude&&await claude.use("downloads");if(!dl)throw 0;const blob=await (await fetch(el.dataset.file)).blob();await dl.save({filename:el.dataset.name,data:blob})}catch(_){const x=document.createElement("a");x.href=el.dataset.file;x.download=el.dataset.name||"";document.body.appendChild(x);x.click();x.remove()}});

/* Espace administrateur */
const fmt=d=>d?new Date(d).toLocaleDateString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):"";
const ROWS={newsletter:[],benevoles:[]};
function fill(key,rows,cols){const tb=$("#t-"+key);tb.replaceChildren(...rows.map(r=>{const tr=document.createElement("tr");cols(r).forEach(v=>{const td=document.createElement("td");td.textContent=v??"";tr.appendChild(td)});return tr}));$("#n-"+key).textContent=rows.length}
(async()=>{await ready;if(!DB)return;
 const w=(col,key,cols)=>{try{DB.collection(col).onSnapshot(s=>{$("#admin").hidden=false;ROWS[col]=s.docs.map(d=>d.data()).sort((a,b)=>(b.date||"").localeCompare(a.date||""));fill(key,ROWS[col],cols)},()=>{})}catch(_){}};
 w("newsletter","news",r=>[r.email,fmt(r.date)]);w("benevoles","benev",r=>[r.nom,r.email,r.ville,r.dispo,fmt(r.date)]);})();
$("#lien-admin")?.addEventListener("click",e=>{if($("#admin").hidden){e.preventDefault();e.currentTarget.textContent="Espace administrateur (réservé à l'équipe)"}});
const csv=(rows,keys)=>[keys.join(";"),...rows.map(r=>keys.map(k=>`"${String(r[k]??"").replace(/"/g,'""')}"`).join(";"))].join("\n");
$("#export")?.addEventListener("click",async()=>{const m=$("#export-msg");try{const dl=await claude.use("downloads");if(!dl)return m.textContent="Export indisponible ici.";
 await dl.save({filename:"inscriptions-lea-moreau.csv",data:"\ufeffLETTRE\n"+csv(ROWS.newsletter,["email","date"])+"\n\nBENEVOLES\n"+csv(ROWS.benevoles,["nom","email","ville","dispo","date"])});m.textContent="Fichier enregistré."}catch(_){m.textContent="Export annulé."}});

/* Apparition douce au défilement (le contenu reste visible sans script) */
if(!reduce&&"IntersectionObserver" in window){
 const els=$$("main section>div>div, main article, main figure").filter(el=>el.getBoundingClientRect().top>innerHeight&&!el.closest("#admin"));
 els.forEach(el=>el.classList.add("pre"));
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");x.target.classList.remove("pre");io.unobserve(x.target)}}),{rootMargin:"0px 0px -6% 0px"});
 els.forEach(el=>io.observe(el));setTimeout(()=>els.forEach(el=>el.classList.remove("pre")),5000);}

/* Programme : titres d'une même rangée à la même hauteur, pour que les textes commencent au même niveau */
function alignProg(){const hs=$$("#programme article h3");hs.forEach(h=>h.style.minHeight="");const rows={};hs.forEach(h=>{const k=h.closest("article").offsetTop;(rows[k]=rows[k]||[]).push(h)});
 Object.values(rows).forEach(r=>{if(r.length<2)return;const m=Math.max(...r.map(h=>h.offsetHeight));r.forEach(h=>h.style.minHeight=m+"px")})}
alignProg();addEventListener("resize",()=>{clearTimeout(alignProg.t);alignProg.t=setTimeout(alignProg,150)});document.fonts&&document.fonts.ready.then(alignProg);
fromHash();
})();
