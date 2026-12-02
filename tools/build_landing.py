# Generuje public/ebook/index.html (EN, domyślna) i public/pl/ebook/index.html (PL).
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

T = {
 "pl": dict(lang="pl", title="Droga Karlita — darmowy e-book z treningami z kettlebell",
  desc="20 treningów z odważnikiem w 20 minut. Bonus: 12 tygodni do pierwszego pięcioboju. Za darmo, PDF po polsku.",
  switch='<a href="/ebook?lang=en" onclick="try{localStorage.setItem(\'ks_lang\',\'en\')}catch(e){}">English</a>', kicker="Darmowy e-book · PDF",
  h1='Droga<br><span>Karlita</span>', sub="Kettlowe treningi w 20 minut",
  lead="20 treningów z odważnikiem dla zajętych — 20 minut, jeden kettlebell, dom albo ogród. Bonus: 12 tygodni do pierwszego pięcioboju.",
  name="Imię i nazwisko", email="Twój e-mail", consent="Tak, wyślij mi też 4 krótkie maile: jak zaczynałem, 2 najczęstsze błędy, wskazówki na start i jak możemy trenować razem. Wypiszesz się jednym kliknięciem.",
  btn="Wyślij mi PDF", sending="Wysyłam…", ok_h="Gotowe — sprawdź skrzynkę.", ok_p="PDF jest już w drodze. Nie widzisz maila? Zajrzyj do folderu Oferty albo Spam.",
  err="Coś poszło nie tak. Sprawdź imię i adres e-mail i spróbuj jeszcze raz.", ig="Twój Instagram (opcjonalnie), np. @twojprofil", privacy="Twoje imię i e-mail służą tylko do wysłania PDF-a i, jeśli zaznaczysz, serii maili. Instagram podajesz, jeśli chcesz, żebym wiedział, komu podziękować. Nie sprzedaję i nie udostępniam danych.",
  what_h="Co dostajesz", what=["20 treningów po 15–30 minut — trzy poziomy, od początkującego do zaawansowanego",
   "Wideo do każdego treningu — kliknij kod QR i zobacz, jak to wygląda",
   "Bonus: 12-tygodniowy program pod pierwszy pięciobój, z moimi nagraniami z Mistrzostw Świata",
   "Jeden odważnik i metr kwadratowy — trenujesz w domu, w ogrodzie albo na siłowni"],
  who_h="Kim jestem", who=["Cześć, jestem Karol — entuzjasta kettli i trener personalny w Londynie.",
   "Z kettlami zaczynałem od metody hardstyle, później ukończyłem kettlebellowe wyzwanie Top Team Polska. Mój pierwszy trener z Kielc zaraził mnie pięciobojem. Dziś trenuję ludzi na żywo w Strength Society w South Wimbledonie i online.",
   "Kiedyś ktoś pokazał mi ten rodzaj treningu i mnie nim zaraził. Teraz chcę podać to dalej."],
  peek_h="Zajrzyj do środka", img="PL", cta2="Pobierz e-book",
  foot="© Karlito Strength · Londyn"),
 "en": dict(lang="en", title="Karlito's Way — free kettlebell workouts e-book",
  desc="20 kettlebell workouts in 20 minutes. Bonus: 12 weeks to your first pentathlon. Free PDF.",
  switch='<a href="/pl/ebook" onclick="try{localStorage.setItem(\'ks_lang\',\'pl\')}catch(e){}">Polski</a>', kicker="Free e-book · PDF",
  h1="Karlito's<br><span>Way</span>", sub="Kettlebell workouts in 20 minutes",
  lead="20 kettlebell workouts for busy people — 20 minutes, one kettlebell, at home or in the garden. Bonus: 12 weeks to your first pentathlon.",
  name="Full name", email="Your email", consent="Yes, send me 4 short emails too: how I started, the 2 most common mistakes, tips to get going and how we could train together. Unsubscribe in one click.",
  btn="Send me the PDF", sending="Sending…", ok_h="Done — check your inbox.", ok_p="Your PDF is on its way. Can't see it? Check your Promotions or Spam folder.",
  err="Something went wrong. Check your name and email address and try again.", ig="Your Instagram (optional), e.g. @yourprofile", privacy="Your name and email are only used to send the PDF and, if you tick the box, the email series. Add your Instagram if you'd like me to know who to thank. I never sell or share your details.",
  what_h="What you get", what=["20 workouts of 15–30 minutes — three levels, from beginner to advanced",
   "A video for every workout — tap the QR code and see how it's done",
   "Bonus: a 12-week programme for your first pentathlon, with my lifts from the World Championships",
   "One kettlebell and one square metre — train at home, in the garden or at the gym"],
  who_h="Who I am", who=["Hi, I'm Karol — a kettlebell enthusiast and a personal trainer in London.",
   "I started with the hardstyle method, then completed the Top Team Polska kettlebell challenge. My first coach from Kielce got me hooked on the pentathlon. Today I coach people in person at Strength Society in South Wimbledon and online.",
   "Someone once showed me this kind of training and got me hooked. Now I want to pass it on."],
  peek_h="Take a look inside", img="EN", cta2="Get the e-book",
  foot="© Karlito Strength · London"),
}

HTML = """<!doctype html><html lang="{lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">{detect}
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="https://www.karlitostrength.com/ebook/img/{img}_p1.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{{--ink:#141414;--paper:#F5F2EC;--red:#C8102E;--mute:#6b6660;--line:#d9d3c9}}
*{{box-sizing:border-box}} body{{margin:0;font-family:Inter,Arial,sans-serif;color:var(--ink);background:var(--paper);line-height:1.55}}
a{{color:inherit}} .wrap{{max-width:980px;margin:0 auto;padding:0 20px}}
.hero{{position:relative;min-height:100svh;background:#000 url(/ebook/img/hero.jpg) 47% 30%/cover no-repeat;color:#fff;display:flex;align-items:flex-end}}
.hero:before{{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.88) 70%);filter:grayscale(1)}}
.hero .wrap{{position:relative;width:100%;padding-bottom:48px;display:grid;grid-template-columns:1.1fr .9fr;gap:36px;align-items:end}}
.top{{position:absolute;top:18px;left:20px;right:20px;display:flex;justify-content:space-between;font-size:12px;letter-spacing:3px;text-transform:uppercase;z-index:2}}
.top a{{text-decoration:none;border:1px solid rgba(255,255,255,.5);padding:4px 10px;border-radius:3px;letter-spacing:1px}}
.kicker{{color:var(--red);font-family:Anton;letter-spacing:2px;text-transform:uppercase;font-size:15px}}
h1{{font-family:Anton;font-weight:400;font-size:clamp(56px,11vw,112px);line-height:.92;margin:6px 0 10px;text-transform:uppercase}}
h1 span{{color:var(--red)}} .sub{{font-family:Anton;font-size:24px;text-transform:uppercase;letter-spacing:.5px}}
.lead{{color:#ddd6cb;border-left:4px solid var(--red);padding-left:12px;margin-top:14px;max-width:520px}}
form{{background:#fff;color:var(--ink);border-radius:10px;padding:22px}}
input[type=email],input[name=ig],input[name=name]{{width:100%;font:inherit;padding:14px;border:1.5px solid var(--line);border-radius:6px;margin-bottom:12px}}
label.c{{display:flex;gap:10px;font-size:13px;color:#444;margin-bottom:14px;align-items:flex-start}} label.c input{{margin-top:3px;width:18px;height:18px;flex:none}}
button{{width:100%;font-family:Anton;font-size:20px;letter-spacing:1px;text-transform:uppercase;background:var(--red);color:#fff;border:0;border-radius:6px;padding:14px;cursor:pointer}}
button[disabled]{{opacity:.6}} .priv{{font-size:11.5px;color:var(--mute);margin:10px 0 0}}
.ok h3{{font-family:Anton;font-weight:400;font-size:26px;margin:0 0 6px;text-transform:uppercase;color:var(--red)}} .err{{color:var(--red);font-size:13px;margin-top:8px;display:none}}
.hp{{position:absolute;left:-9999px}}
section{{padding:56px 0}} h2{{font-family:Anton;font-weight:400;text-transform:uppercase;font-size:34px;margin:0 0 18px}}
.what{{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:14px}}
.what li{{background:#fff;border-left:4px solid var(--red);padding:14px 16px;border-radius:6px}}
.who{{display:grid;grid-template-columns:260px 1fr;gap:28px;align-items:center}} .who img{{width:100%;border-radius:8px;filter:grayscale(.15)}}
.peek{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}} .peek img{{width:100%;border-radius:6px;box-shadow:0 6px 22px rgba(0,0,0,.18)}}
.cta2{{text-align:center}} .cta2 a{{display:inline-block;font-family:Anton;font-size:22px;text-transform:uppercase;background:var(--ink);color:#fff;text-decoration:none;padding:14px 30px;border-radius:6px}}
footer{{padding:26px 0;font-size:12px;color:var(--mute);text-align:center}}
@media(max-width:760px){{.hero .wrap{{grid-template-columns:1fr;padding-top:90px}} .what{{grid-template-columns:1fr}} .who{{grid-template-columns:1fr}} .who img{{max-width:220px}} .peek{{grid-template-columns:1fr 1fr}} .peek img:last-child{{display:none}}}}
</style></head><body>
<header class="hero"><div class="top"><span>Karlito Strength</span>{switch}</div>
<div class="wrap"><div><div class="kicker">{kicker}</div><h1>{h1}</h1><div class="sub">{sub}</div><p class="lead">{lead}</p></div>
<div id="f"><form id="form" novalidate>
<input type="text" name="name" placeholder="{name}" required autocomplete="name" maxlength="80">
<input type="email" name="email" placeholder="{email}" required autocomplete="email">
<input type="text" name="ig" placeholder="{ig}" autocomplete="off" autocapitalize="off" maxlength="60">
<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off">
<label class="c"><input type="checkbox" name="consent"><span>{consent}</span></label>
<button type="submit">{btn}</button><div class="err" id="err">{err}</div>
<p class="priv">{privacy}</p></form></div></div></header>
<section><div class="wrap"><h2>{what_h}</h2><ul class="what">{what_li}</ul></div></section>
<section style="background:#fff"><div class="wrap who"><img src="/ebook/img/portret.jpg" alt="Karol Przybycień"><div><h2>{who_h}</h2>{who_p}</div></div></section>
<section><div class="wrap"><h2>{peek_h}</h2><div class="peek"><img src="/ebook/img/{img}_p1.jpg" alt=""><img src="/ebook/img/{img}_p12.jpg" alt=""><img src="/ebook/img/{img}_p34.jpg" alt=""></div>
<p class="cta2" style="margin-top:30px"><a href="#f">{cta2}</a></p></div></section>
<footer>{foot}</footer>
<script>
const f=document.getElementById('form'),err=document.getElementById('err');
const src=new URLSearchParams(location.search).get('src')||new URLSearchParams(location.search).get('utm_source')||'';
f.addEventListener('submit',async e=>{{e.preventDefault();err.style.display='none';
 const b=f.querySelector('button');const email=f.email.value.trim();const nm=f.name.value.trim();
 if(nm.length<2||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{{2,}}$/.test(email)){{err.style.display='block';return}}
 b.disabled=true;b.textContent='{sending}';
 try{{const r=await fetch('/api/ebook',{{method:'POST',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{name:nm,email,lang:'{lang}',consent:f.consent.checked,ig:f.ig.value.trim(),source:src,website:f.website.value}})}});
  if(!r.ok)throw 0;
  document.getElementById('f').innerHTML='<div style="background:#fff;color:#141414;border-radius:10px;padding:22px" class="ok"><h3>{ok_h}</h3><p>{ok_p}</p></div>';
 }}catch(_){{b.disabled=false;b.textContent='{btn}';err.style.display='block'}}
}});
</script></body></html>"""

DETECT = ('<script>(function(){{try{{var q=new URLSearchParams(location.search);'
 'if(q.get("lang")==="en")return;var c=localStorage.getItem("ks_lang");if(c==="en")return;'
 'if(c==="pl"||(navigator.language||"").toLowerCase().indexOf("pl")===0)location.replace("/pl/ebook"+location.search)}}catch(e){{}}}})()</script>')
for lang, d in T.items():
    d = dict(d)
    d["detect"] = DETECT.replace("{{","{").replace("}}","}") if lang == "en" else ""
    d["what_li"] = "".join(f"<li>{x}</li>" for x in d.pop("what"))
    d["who_p"] = "".join(f"<p>{x}</p>" for x in d.pop("who"))
    path = os.path.join(ROOT, "public", "pl/ebook" if lang == "pl" else "ebook", "index.html")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w", encoding="utf-8").write(HTML.format(**d))
    print(path)
