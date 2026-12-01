/* MOTOR DO CONVITE: lê o CONFIG (config.js) e monta a página. */
(function(){
const C = CONFIG, cap = C.capa;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const e = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T = new Date(C.dataHora), p2 = n => String(n).padStart(2, "0");
document.documentElement.dataset.tema = C.tema || "terracota";
const sec = (id, corpo, cl = "") => `<section class="sec ${cl}" id="${id}"><div class="wrap" data-r>${corpo}</div></section>`;

let h = "";

/* ---------- PASSO 8: FOTOS EM MOVIMENTO (fundo fixo + faixas em loop) ---------- */
const MV = Object.assign({ fundo: true, faixas: true }, C.movimento);
const faixa = inverso => {
  const n = cap.fotos.length, rep = Math.ceil(10 / n);   // repete as fotos até a faixa ser mais larga que o ecrã
  const grupo = Array.from({ length: rep * n }, (_, i) => `<img src="${e(cap.fotos[i % n])}" alt="" loading="lazy">`).join("");
  return `<div class="faixa${inverso ? " inv" : ""}" aria-hidden="true"><div class="trilho">${grupo}${grupo}</div></div>`;   // o grupo vai duas vezes para o loop não ter salto
};
if (MV.fundo) h += `<div id="fundo" aria-hidden="true">${cap.fotos.map(f => `<img src="${e(f)}" alt="">`).join("")}</div>`;

/* ---------- CALENDÁRIO: Google Agenda e ficheiro .ics ---------- */
const z = d => d.getUTCFullYear() + p2(d.getUTCMonth() + 1) + p2(d.getUTCDate()) + "T" + p2(d.getUTCHours()) + p2(d.getUTCMinutes()) + "00Z";
const fimEvento = new Date(+T + 6 * 36e5);   // dura 6 horas
const onde = C.local ? [C.local.nome, C.local.morada].filter(Boolean).join(", ") : "";
const gcal = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(C.agenda) + "&dates=" + z(T) + "/" + z(fimEvento) + "&location=" + encodeURIComponent(onde);
const esc = t => String(t).replace(/([,;])/g, "\\$1");
const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Convite//PT", "BEGIN:VEVENT", "UID:" + z(T) + "@convite", "DTSTAMP:" + z(new Date()), "DTSTART:" + z(T), "DTEND:" + z(fimEvento), "SUMMARY:" + esc(C.agenda), "LOCATION:" + esc(onde), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
const botoesCal = `<div class="cal-btns"><a class="mapa" href="${e(gcal)}" target="_blank" rel="noopener">Google Agenda</a><a class="mapa" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}" download="casamento.ics">Outros calendários</a></div>`;

/* ---------- ABERTURA: SEGURE PARA REVELAR ---------- */
const conv = new URLSearchParams(location.search).get("convidado");
h += `<div id="abertura"><img src="${e(cap.fotos[0])}" alt="">
<div class="ab-in"><p class="ab-ola">${conv ? "Olá, " + e(conv.slice(0, 40)) : e(C.abertura.ola)}</p>
<button class="anel" aria-label="Segure para abrir o convite"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="fundo" cx="50" cy="50" r="46"/><circle class="barra" cx="50" cy="50" r="46"/></svg><span>${e(C.abertura.monograma)}</span></button>
<p class="ab-txt">${e(C.abertura.texto)}</p><p class="ab-dica">${e(C.abertura.dica)}</p></div></div>`;

/* ---------- CAPA EM ECRÃ INTEIRO ---------- */
const l = t => `<span class="l"><span>${e(t)}</span></span>`;
h += `<header id="hero"><div class="hero-bg">${cap.fotos.map((f, i) => `<img src="${e(f)}" alt="" ${i ? 'loading="lazy"' : ""}>`).join("")}</div>
<div class="hero-in"><div class="topo"><p class="pre">${e(cap.pre)}</p><h1 class="nomes">${l(cap.titulo[0])}<span class="l e"><span>&amp;</span></span>${l(cap.titulo[1])}</h1></div>
<div class="base"><p class="dt">${p2(T.getDate())} · ${p2(T.getMonth() + 1)} · ${T.getFullYear()}</p><p class="cid">${e(cap.cidade)}</p></div></div>
<a class="sobe" href="#boasvindas" aria-label="Continuar"><i></i></a></header>`;

/* ---------- BOAS-VINDAS ---------- */
h += sec("boasvindas", `<div class="orn"><i></i></div><p class="fr">${e(C.boasvindas.frase)}</p><p class="ass">${e(C.boasvindas.assinatura)}</p>`);

/* ---------- PASSO 7A: FAMÍLIAS ---------- */
if (C.familias && C.familias.length) {
  h += sec("familias", `<span class="rot">Famílias</span>
<div class="fams">${C.familias.map(f => `<div><b>${e(f.titulo)}</b><span>${e(f.pais)}</span></div>`).join("")}</div>`);
}

if (MV.faixas) h += faixa(false);

/* ---------- PASSO 4: A HISTÓRIA EM CAPÍTULOS ---------- */
const H = C.historia, rom = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
if (H && H.capitulos && H.capitulos.length) {
h += `<section class="sec hist" id="historia"><div class="wrap" data-r><div class="orn"><i></i></div><h2>${e(H.titulo)}</h2><p class="sub">${H.capitulos.length} capítulos de amor</p></div>
${H.capitulos.map((c, i) => `<article class="cap" data-r><div class="foto"><img src="${e(c.foto)}" alt="${e(c.titulo)}" loading="lazy"><span class="num">${rom[i] || i + 1}</span></div>
<div class="txt"><span class="ano">${e(c.quando)}</span><h3>${e(c.titulo)}</h3><p>${e(c.texto)}</p></div></article>`).join("")}</section>`;
}

/* ---------- PASSO 5: CONTAGEM DECRESCENTE ---------- */
const unidades = [["dias", "dias"], ["horas", "horas"], ["min", "minutos"], ["seg", "segundos"]];
h += sec("contagem", `<div class="orn"><i></i></div><h2 class="tit">Faltam</h2>
<div class="conta">${unidades.map(u => `<div class="un"><b data-u="${u[0]}">00</b><small>${u[1]}</small></div>`).join("")}</div>${botoesCal}`);

/* ---------- PASSO 5: PROGRAMA DO DIA ---------- */
const P = C.programa;
h += sec("programa", `<div class="orn"><i></i></div><h2 class="tit">${e(P.titulo)}</h2>
<ol class="prog">${P.itens.map(i => `<li><span class="hora">${e(i.hora)}</span><div class="det"><h3>${e(i.titulo)}</h3>${i.local ? `<p>${e(i.local)}${i.morada ? `<br><small>${e(i.morada)}</small>` : ""}</p>` : ""}${i.mapa ? `<a class="mapa" href="${e(i.mapa)}" target="_blank" rel="noopener">Ver no mapa</a>` : ""}</div></li>`).join("")}</ol>`);

/* ---------- PASSO 7A: LOCAL E DRESS CODE ---------- */
const L = C.local;
if (L) {
  h += sec("local", `<div class="orn"><i></i></div><span class="rot">Local</span><h2 class="tit">${e(L.nome)}</h2>
${L.morada ? `<p>${e(L.morada)}</p>` : ""}${L.mapa ? `<a class="mapa" href="${e(L.mapa)}" target="_blank" rel="noopener">Ver no mapa</a>` : ""}
${L.dresscode ? `<p class="dress"><span class="rot">Dress code</span>${e(L.dresscode)}</p>` : ""}`);
}

if (MV.faixas) h += faixa(true);

/* ---------- PASSO 7B: PRESENTES (o convidado diz o que vai oferecer) ---------- */
const G = C.presentes, sug = G.sugestoes || [];
h += sec("presentes", `<div class="orn"><i></i></div><h2 class="tit">${e(G.titulo)}</h2><p class="rsvp-txt">${e(G.texto)}</p>
${G.itens.map(i => `<div class="pres"><span class="rot">${e(i.metodo)}</span><b class="pnum">${e(i.numero)}</b>${i.nome ? `<small>${e(i.nome)}</small>` : ""}<button type="button" class="copia" data-num="${e(i.numero)}">Copiar número</button></div>`).join("")}
<div class="fm gform"><span class="rot">Diga-nos o que vai oferecer</span>
<div class="esc"><label><input type="radio" name="gk" value="item" checked><span>Vou trazer um presente</span></label><label><input type="radio" name="gk" value="din"><span>Vou enviar dinheiro</span></label></div>
<div id="gp-item" class="gp">${sug.length ? `<div class="sugs">${sug.map(x => `<button type="button" class="sug" data-s="${e(x)}">${e(x)}</button>`).join("")}</div>` : ""}
<label>O que vai trazer<input id="g-item" placeholder="Ex.: jogo de panelas, 2 toalhas…"></label></div>
<div id="gp-din" class="gp" hidden><label>Enviar por<select id="g-via">${G.itens.map(i => `<option>${e(i.metodo)}</option>`).join("")}</select></label>
<label>Valor em MT (opcional)<input id="g-valor" inputmode="numeric" placeholder="Ex.: 2000"></label></div>
<p class="aviso">O seu presente segue na mensagem de confirmação, mais abaixo.</p></div>`);

/* ---------- PASSO 7B: CONFIRMAÇÃO DE PRESENÇA (WHATSAPP) ---------- */
const R = C.rsvp, zaps = [[C.whatsapp, C.whatsappNome], [C.whatsapp2, C.whatsapp2Nome]].filter(z => z[0]);
const opcoes = Array.from({ length: R.maxPessoas || 5 }, (_, i) => `<option>${i + 1}</option>`).join("");
const botoes = zaps.map((z, i) => `<button type="button" class="wa" data-num="${e(String(z[0]).replace(/\D/g, ""))}">${z[1] ? "Confirmar para " + e(z[1]) : zaps.length > 1 ? "Confirmar pelo WhatsApp " + (i + 1) : "Confirmar pelo WhatsApp"}</button>`).join("");
h += sec("rsvp", `<div class="orn"><i></i></div><h2 class="tit">${e(R.titulo)}</h2><p class="rsvp-txt">${e(R.texto)}</p>
<form id="rsvp-form" class="fm" autocomplete="off" novalidate>
<label>O seu nome<input id="r-nome" placeholder="Nome completo" value="${e((conv || "").slice(0, 40))}"></label>
<div class="esc"><label><input type="radio" name="att" value="sim" checked><span>Vou com alegria</span></label><label><input type="radio" name="att" value="nao"><span>Não poderei ir</span></label></div>
<label id="r-pes">Número de pessoas<select id="r-n">${opcoes}</select></label>
<label>Mensagem aos noivos (opcional)<textarea id="r-msg" rows="3"></textarea></label>
<div class="envia">${botoes}</div><p class="aviso" id="r-aviso" role="status"></p></form>`);

/* ---------- PASSO 7B: MENSAGEM FINAL ---------- */
const F = C.final;
h += `<footer class="fim" data-r><p class="fr">${e(F.mensagem)}</p><p class="ass">${e(F.assinatura)}</p><p class="rod">${e(C.rodape)}</p></footer>`;

h += `<button id="musica" aria-label="Ligar ou desligar a música">♪</button>`;
$("#app").innerHTML = h;

/* ---------- MÚSICA: ficheiro .mp3 ("musica.mp3") ou melodia criada no navegador ("gerada") ---------- */
const au = $("#audio"), bm = $("#musica"), gerada = C.musica === "gerada";
let AC, mg, tm, pm = 0, tocando = false;
const CH = [[62,66,69,74],[57,61,64,69],[59,62,66,71],[54,57,61,66],[55,59,62,67],[62,66,69,74],[55,59,62,67],[57,61,64,69]], PT = [0,1,2,3,2,1,2,3];
const fr = m => 440 * Math.pow(2, (m - 69) / 12);
const nota = (m, v, d) => {
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime;
  o.type = "triangle"; o.frequency.value = fr(m);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0005, t + d);
  o.connect(g); g.connect(mg); o.start(t); o.stop(t + d + .05);
};
const proxima = () => { const c = CH[Math.floor(pm / 8) % 8], i = pm % 8; if (i === 0) nota(c[0] - 12, .09, 3.2); nota(c[PT[i]], .07, 1.8); pm++; };
const liga = async () => {
  if (gerada) {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)(); mg = AC.createGain(); mg.gain.value = .9;
      const dl = AC.createDelay(), fb = AC.createGain(); dl.delayTime.value = .32; fb.gain.value = .35;
      mg.connect(AC.destination); mg.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(AC.destination);
    }
    await AC.resume(); clearInterval(tm); tm = setInterval(proxima, 430);
  } else await au.play();
  tocando = true; bm.style.opacity = 1;
};
const desliga = () => { if (gerada) clearInterval(tm); else au.pause(); tocando = false; bm.style.opacity = .5; };
/* Se o navegador bloquear o arranque automático, a música começa no primeiro toque do convidado */
const espera = () => {
  const f = () => { liga().then(() => ["pointerup", "click", "keydown"].forEach(t => removeEventListener(t, f))).catch(() => {}); };
  ["pointerup", "click", "keydown"].forEach(t => addEventListener(t, f));
};
if (C.musica) { if (!gerada) au.src = C.musica; bm.classList.add("on"); bm.style.opacity = .5; }
bm.onclick = () => { tocando ? desliga() : liga().catch(() => {}); };

/* ---------- ABERTURA: a foto fica nítida enquanto o convidado segura ---------- */
const ab = $("#abertura"), barra = $(".barra", ab), DUR = (C.abertura.duracao || 1.8) * 1000;
let p = 0, segura = false, feito = false, roda = false, ult = 0;
const aplica = () => { ab.style.setProperty("--p", p); barra.style.strokeDashoffset = 289 * (1 - p); };
const abre = () => {
  feito = true; if (navigator.vibrate) navigator.vibrate(40);
  if (C.musica) liga().catch(espera);
  ab.classList.add("sai"); document.body.classList.remove("bloqueado"); document.body.classList.add("aberto");
  setTimeout(() => ab.remove(), 1300);
};
const passo = ts => {
  if (feito) return;
  const dt = ts - (ult || ts); ult = ts;
  p = segura ? Math.min(1, p + dt / DUR) : Math.max(0, p - dt / 700);
  aplica();
  if (p >= 1) { abre(); return; }
  if (segura || p > 0) requestAnimationFrame(passo); else roda = false;
};
const comeca = () => { if (feito) return; segura = true; if (navigator.vibrate) navigator.vibrate(15); if (!roda) { roda = true; ult = 0; requestAnimationFrame(passo); } };
const larga = () => { segura = false; };
ab.addEventListener("pointerdown", comeca);
addEventListener("pointerup", larga); addEventListener("pointercancel", larga);
ab.addEventListener("contextmenu", ev => ev.preventDefault());
ab.addEventListener("dblclick", () => { if (!feito) { p = 1; aplica(); abre(); } });
let ultToque = 0;   // dois toques rápidos também abrem (para quem não percebe que tem de segurar)
ab.addEventListener("pointerup", () => { const n = Date.now(); if (!feito && n - ultToque < 400) { p = 1; aplica(); abre(); } ultToque = n; });
addEventListener("keydown", ev => { if ((ev.key === " " || ev.key === "Enter") && !ev.repeat && !feito) { ev.preventDefault(); comeca(); } });
addEventListener("keyup", ev => { if (ev.key === " " || ev.key === "Enter") larga(); });
setTimeout(() => $(".ab-dica", ab) && $(".ab-dica", ab).classList.add("vis"), 2500);

/* ---------- FOTOS DA CAPA: passam devagar + efeito de profundidade ao rolar ---------- */
const imgs = $$(".hero-bg img"); let k = 0; imgs[0].classList.add("on");
if (imgs.length > 1) setInterval(() => { imgs[k].classList.remove("on"); k = (k + 1) % imgs.length; imgs[k].classList.add("on"); }, 6500);
const bg = $(".hero-bg");
addEventListener("scroll", () => { if (scrollY < innerHeight) bg.style.transform = `translateY(${scrollY * .28}px)`; }, { passive: true });

/* ---------- FOTOS DE FUNDO: trocam devagar durante todo o convite ---------- */
const fund = $$("#fundo img"); let q = 0;
if (fund.length) { fund[0].classList.add("on"); if (fund.length > 1) setInterval(() => { fund[q].classList.remove("on"); q = (q + 1) % fund.length; fund[q].classList.add("on"); }, 7000); }

/* ---------- SECÇÕES APARECEM AO ROLAR ---------- */
const io = new IntersectionObserver(a => a.forEach(x => { if (x.isIntersecting) { x.target.classList.add("vis"); io.unobserve(x.target); } }), { threshold: .15 });
$$("[data-r]").forEach(x => io.observe(x));

/* ---------- PASSO 4: as fotos da história mexem ao rolar ---------- */
const fotosH = $$(".cap .foto"); let aguarda = false;
const mexe = () => { aguarda = false; fotosH.forEach(f => { const r = f.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  const max = r.height * .08, d = (r.top + r.height / 2 - innerHeight / 2) * -.1; f.firstElementChild.style.transform = `translateY(${Math.max(-max, Math.min(max, d))}px)`; }); };
addEventListener("scroll", () => { if (!aguarda) { aguarda = true; requestAnimationFrame(mexe); } }, { passive: true });
mexe();

/* ---------- PASSO 5: a contagem decrescente anda a cada segundo ---------- */
const nums = {}; $$(".conta b").forEach(b => nums[b.dataset.u] = b);
const tic = () => {
  const s = Math.max(0, Math.floor((T - Date.now()) / 1000));
  const v = { dias: Math.floor(s / 86400), horas: Math.floor(s % 86400 / 3600), min: Math.floor(s % 3600 / 60), seg: s % 60 };
  for (const u in v) nums[u].textContent = p2(v[u]);
};
tic(); setInterval(tic, 1000);

/* ---------- PASSO 7B: o que o convidado vai oferecer ---------- */
const tipo = () => document.querySelector("input[name=gk]:checked").value;
$$("input[name=gk]").forEach(r => r.addEventListener("change", () => { $("#gp-item").hidden = tipo() !== "item"; $("#gp-din").hidden = tipo() !== "din"; }));
$$(".sug").forEach(b => b.onclick = () => { $("#g-item").value = b.dataset.s; });
const linhaPresente = () => {
  if (tipo() === "item") { const v = $("#g-item").value.trim(); return v ? "\nPresente: " + v : ""; }
  const a = $("#g-valor").value.trim();
  return "\nPresente: dinheiro por " + $("#g-via").value + (a ? " · " + a + " MT" : "");
};

/* ---------- PASSO 7B: RSVP envia a mensagem pelo WhatsApp ---------- */
const form = $("#rsvp-form"), vai = () => form.elements.att.value === "sim";
$$("input[name=att]", form).forEach(r => r.addEventListener("change", () => { $("#r-pes").hidden = !vai(); }));
$$(".wa", form).forEach(b => b.onclick = () => {
  const nome = $("#r-nome").value.trim(), aviso = $("#r-aviso");
  if (!nome) { aviso.textContent = "Escreva primeiro o seu nome."; $("#r-nome").focus(); return; }
  aviso.textContent = "";
  const sim = vai(), msg = $("#r-msg").value.trim();
  const t = `Olá ${cap.titulo[0]} e ${cap.titulo[1]}! ${sim ? "Confirmo a minha presença" : "Infelizmente não poderei comparecer"} no ${C.rsvp.evento}.\n\nNome: ${nome}` + (sim ? `\nPessoas: ${$("#r-n").value}` : "") + (msg ? `\nMensagem: ${msg}` : "") + (sim ? linhaPresente() : "");
  window.open("https://wa.me/" + b.dataset.num + "?text=" + encodeURIComponent(t), "_blank", "noopener");
  aviso.textContent = `Toque em «Enviar» no WhatsApp para concluir. Obrigado, ${nome.split(" ")[0]}!`;
});

/* ---------- PASSO 7B: copiar o número do M-Pesa ---------- */
$$(".copia").forEach(b => b.onclick = async () => {
  const n = b.dataset.num.replace(/\s/g, "");
  try { await navigator.clipboard.writeText(n); b.textContent = "Copiado ✓"; } catch (err) { b.textContent = n; }
  setTimeout(() => { b.textContent = "Copiar número"; }, 2500);
});
})();