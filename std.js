/* SAVE THE DATE: lê o CONFIG (config.js) e monta uma página curta e directa. */
(function(){
const C = CONFIG, cap = C.capa;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const e = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T = new Date(C.dataHora), p2 = n => String(n).padStart(2, "0");

/* Textos próprios do save the date. Se quiser mudar, acrescente um bloco "savethedate" no config.js */
const S = Object.assign({ pre: "Guarde a data", msg: "O convite oficial segue em breve." }, C.savethedate);

document.documentElement.dataset.tema = C.tema || "terracota";
document.title = `Save the Date · ${cap.titulo[0]} & ${cap.titulo[1]}`;

/* ---------- CALENDÁRIO: Google Agenda e ficheiro .ics ---------- */
const z = d => d.getUTCFullYear() + p2(d.getUTCMonth() + 1) + p2(d.getUTCDate()) + "T" + p2(d.getUTCHours()) + p2(d.getUTCMinutes()) + "00Z";
const fimEvento = new Date(+T + 6 * 36e5);   // dura 6 horas
const onde = C.local ? [C.local.nome, C.local.morada].filter(Boolean).join(", ") : "";
const gcal = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(C.agenda) + "&dates=" + z(T) + "/" + z(fimEvento) + "&location=" + encodeURIComponent(onde);
const esc = t => String(t).replace(/([,;])/g, "\\$1");
const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Convite//PT", "BEGIN:VEVENT", "UID:" + z(T) + "@convite", "DTSTAMP:" + z(new Date()), "DTSTART:" + z(T), "DTEND:" + z(fimEvento), "SUMMARY:" + esc(C.agenda), "LOCATION:" + esc(onde), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
const botoesCal = `<div class="cal-btns"><a class="mapa" href="${e(gcal)}" target="_blank" rel="noopener">Google Agenda</a><a class="mapa" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}" download="casamento.ics">Outros calendários</a></div>`;

/* ---------- MONTAGEM DA PÁGINA ---------- */
const l = t => `<span class="l"><span>${e(t)}</span></span>`;
const unidades = [["dias", "dias"], ["horas", "horas"], ["min", "minutos"], ["seg", "segundos"]];

$("#app").innerHTML = `<header id="hero">
<div class="hero-bg">${cap.fotos.map((f, i) => `<img src="${e(f)}" alt="" ${i ? 'loading="lazy"' : ""}>`).join("")}</div>
<div class="hero-in">
  <div class="topo"><p class="pre">${e(S.pre)}</p><h1 class="nomes">${l(cap.titulo[0])}<span class="l e"><span>&amp;</span></span>${l(cap.titulo[1])}</h1></div>
  <div class="base">
    <p class="dt">${p2(T.getDate())} · ${p2(T.getMonth() + 1)} · ${T.getFullYear()}</p>
    <p class="cid">${e(cap.cidade)}</p>
    <div class="conta">${unidades.map(u => `<div class="un"><b data-u="${u[0]}">00</b><small>${u[1]}</small></div>`).join("")}</div>
    <p class="msg">${e(S.msg)}</p>
    ${botoesCal}
  </div>
</div></header>`;

/* Sem "segure para revelar": as animações começam logo */
document.body.classList.add("aberto");

/* ---------- FOTOS DA CAPA: passam devagar ---------- */
const imgs = $$(".hero-bg img"); let k = 0; imgs[0].classList.add("on");
if (imgs.length > 1) setInterval(() => { imgs[k].classList.remove("on"); k = (k + 1) % imgs.length; imgs[k].classList.add("on"); }, 6500);

/* ---------- CONTAGEM DECRESCENTE ---------- */
const nums = {}; $$(".conta b").forEach(b => nums[b.dataset.u] = b);
const tic = () => {
  const s = Math.max(0, Math.floor((T - Date.now()) / 1000));
  const v = { dias: Math.floor(s / 86400), horas: Math.floor(s % 86400 / 3600), min: Math.floor(s % 3600 / 60), seg: s % 60 };
  for (const u in v) nums[u].textContent = p2(v[u]);
};
tic(); setInterval(tic, 1000);
})();