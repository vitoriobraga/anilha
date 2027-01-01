const $ = (s, r = document) => r.querySelector(s);
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const svg = (d, t = 22, w = 2.2, cor = 'currentColor') => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const I = { recebe: 'M12 3.5V15M8 11.5l4 4 4-4M6 11H5v9.5h14V11h-1', peso: 'M8.2 10L7.4 5.9a2 2 0 0 1 2-2.4h5.2a2 2 0 0 1 2 2.4L15.8 10M12 20.7a6.1 6.1 0 1 0 0-12.2 6.1 6.1 0 0 0 0 12.2', lixo: 'M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.9 12.5h9.2L17.5 7M10.2 10.8v5M13.8 10.8v5', cresce: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7', lapis: 'M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.6zM14.5 6l3 3', envia: 'M12 15V3.5M8 7l4-4 4 4M6 11H5v9.5h14V11h-1', nota: 'M5 4h14v11l-5 5H5zM14 20v-5h5M8.5 8.5h7M8.5 12h4', engrenagem: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6', menu: 'M4 7h16M4 12h16M4 17h16', perfil: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.5 20.5c.8-3.8 3.8-5.7 7.5-5.7s6.7 1.9 7.5 5.7', foto: 'M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4', copia: 'M8 8h11v11H8zM5 16V5h11', halter: 'M2 12h3M19 12h3M9.5 12h5M5 8v8M9.5 5v14M14.5 5v14M19 8v8', lista: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01', sobe: 'M4 18l5.5-6 4 3.5L20 7M15 7h5v5', seta: 'M9 5l7 7-7 7', volta: 'M15 5l-7 7 7 7', mais: 'M12 5v14M5 12h14', menos: 'M5 12h14', ok: 'M5 12.5l4.5 4.5L19 7', ajustes: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5', x: 'M7 7l10 10M17 7L7 17', cima: 'M6 15l6-6 6 6', baixo: 'M6 9l6 6 6-6', vai: 'M5 12h13M13 6l6 6-6 6',
  Barra: 'M1.5 12h21M6 6v12M18 6v12M3.5 9v6M20.5 9v6', Halter: 'M9 12h6M9 6.5v11M15 6.5v11M5.5 9v6M18.5 9v6', Máquina: 'M5 21V3h14v18M8.5 11h7M8.5 14.5h7M8.5 18h7M12 3v8', Corpo: 'M12 6.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M5 10h14M12 10v6M12 16l-3.5 5.5M12 16l3.5 5.5' };

// ---------- navegação ----------
let tela = { n: 'hoje' }, pilha = [], rasc = null, rascEx = null, medidaSem = 'Séries', mesCal = 0;
function ir(n, p = {}) { const t = $('#app .tela'); if (t) tela.y = t.scrollTop; pilha.push(tela); tela = { n, ...p }; desenhar('vai'); }
function raiz(n) { pilha = []; tela = { n }; desenhar('raiz'); }
function voltar() { tela = pilha.pop() || { n: 'hoje' }; desenhar('volta'); }
function desenhar(nova) {
  const app = $('#app'), antes = $('.tela', app), y = antes ? antes.scrollTop : 0;
  document.documentElement.dataset.tema = D.ajustes.tema;
  app.dataset.anim = nova || ''; // vai, volta ou raiz: o sentido da animação da tela (app.css)
  app.innerHTML = TELAS[tela.n](tela);
  const t = $('.tela', app);
  if (t) { if (!nova) t.scrollTop = y; else if (nova === 'volta') t.scrollTop = tela.y || 0; }
  crescer(); tique(); telaAcesa(); lugarAviso();
}
// O campo do nome cresce para mostrar o nome inteiro
function crescer() { document.querySelectorAll('textarea').forEach((t) => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; }); }
function gravar(d) { if (!salvar()) avisar('Não consegui salvar. Faça um backup em Ajustes.'); if (d !== false) desenhar(); }
let tAviso; function avisar(t) { const a = $('#aviso'); a.firstElementChild.textContent = t; a.classList.add('on'); lugarAviso(); clearTimeout(tAviso); tAviso = setTimeout(sumirAviso, t.length > 45 ? 4600 : 3000); }
function sumirAviso() { clearTimeout(tAviso); $('#aviso').classList.remove('on'); }
// Embaixo, mas sempre acima dos botões da tela ou da folha aberta, para não cobrir nada que se toca
function lugarAviso() {
  const a = $('#aviso'), f = $('#folha'), p = (!f.hidden && !f.classList.contains('lado') && f.firstElementChild) || $('#app .pe'); if (!a.classList.contains('on')) return;
  a.style.bottom = p ? Math.min(p.offsetHeight + 8, innerHeight - 120) + 'px' : '';
}
let focoAntes = null;
const semAnim = matchMedia('(prefers-reduced-motion:reduce)');
function folha(html, lado = '') { focoAntes = document.activeElement; const f = $('#folha'); f.className = 'folha ' + lado; f.removeAttribute('style'); f.innerHTML = `<div role="dialog" aria-modal="true">${html}</div>`; f.hidden = false; lugarAviso(); }
// Fecha na hora; quem sai deslizando é uma cópia que não recebe toques
function fechar() {
  const f = $('#folha'), p = f.firstElementChild;
  if (p && !f.hidden && !semAnim.matches) {
    const lado = f.classList.contains('lado'), de = getComputedStyle(p).transform, fundo = getComputedStyle(f).backgroundColor, y = p.scrollTop, g = document.createElement('div');
    g.className = f.className + ' sai'; g.setAttribute('aria-hidden', 'true'); g.append(p); document.body.append(g); p.scrollTop = y;
    const o = { duration: lado ? 260 : 230, easing: 'cubic-bezier(.32,0,.4,1)', fill: 'forwards' };
    p.animate([{ transform: de === 'none' ? 'translate(0)' : de }, { transform: lado ? 'translateX(-105%)' : 'translateY(100%)' }], o);
    g.animate([{ backgroundColor: fundo }, { backgroundColor: 'rgba(0,0,0,0)' }], o); setTimeout(() => g.remove(), o.duration + 20);
  }
  f.hidden = true; f.innerHTML = ''; f.removeAttribute('style');
  if (srEd !== null) { srEd = null; arrumarLista(); desenhar(); } if (focoAntes && focoAntes.isConnected) focoAntes.focus({ preventScroll: true });
}
let aoConfirmar = null, srEd = null;
function confirmar(titulo, texto, sim, fn, perigo = true, nao = 'Cancelar') {
  aoConfirmar = fn;
  folha(`<h2>${h(titulo)}</h2><p class="sub">${h(texto)}</p><button class="botao ${perigo ? 'vazado perigo' : 'amarelo'}" data-a="confirma">${h(sim)}</button><button class="botao texto" data-a="fecha">${nao}</button>`);
}

// ---------- pedaços ----------
// Telas do menu lateral. Função nova: criar a tela em TELAS e colocar uma linha aqui.
const MENU = [['hoje', 'Hoje', 'halter'], ['evolucao', 'Evolução', 'sobe'], ['treinos', 'Treinos', 'lista'], ['exercicios', 'Exercícios', 'peso']]; // Ajustes fica na engrenagem, embaixo
const barra = (t, sub, dir = '') => `<div class="topo raiz"><button class="icone${novaVersao ? ' ponto' : ''}" data-a="menu" aria-label="Menu">${svg(I.menu, 26, 2.4)}</button>${sub ? `<span class="sub">${sub}</span>` : `<h1>${h(t)}</h1>`}${dir}</div>`;
const rosto = () => { const q = quadros(D.perfil.foto); return `<span class="rosto">${q.length ? `<img src="${q[0]}" alt="">` : svg(I.perfil, 30, 1.9)}</span>`; };
const resumoPerfil = () => { const p = D.perfil, i = idade(p.nasc); return [i === null ? '' : plural(i, 'ano', 'anos'), p.peso ? num(p.peso) + ' kg' : '', p.altura ? metros(p.altura) + ' m' : ''].filter(Boolean).join(', '); };
// Título da lista de exercícios de um treino, com o total ao lado
const titExs = (n, mudou) => `<div class="comTotal"><h2>Exercícios</h2><span class="total${mudou ? ' pula' : ''}" aria-label="${plural(n, 'exercício', 'exercícios')} no total">${n}</span></div>`;
const metros = (cm) => (cm / 100).toFixed(2).replace('.', ',');
const interruptor = (a, on, t, sub) => `<button class="linha" role="switch" aria-checked="${on}" data-a="${a}"><span>${t}<small>${sub}</small></span><span class="chave"><i></i></span></button>`;
const topo = (t, dir = '') => `<div class="topo"><button class="volta" data-a="voltar">${svg(I.volta)}<span>${h(t)}</span></button>${dir}</div>`;
const lapis = (a) => `<button class="icone lapis" data-a="${a}" aria-label="Editar">${svg(I.lapis, 22, 2)}</button>`;
const minutos = (s) => Math.max(1, Math.round((s.fim - s.ini) / 6e4));
const totSeries = (s) => s.ex.reduce((x, e) => x + e.series.length, 0);
const nRecordes = (s) => s.ex.filter((e) => recorde(e.series, e.exId, s.ini) >= 0).length;
const SELO = '<em class="selo">Recorde</em>';
// Treino feito, na lista: letra, nome, quando e quanto
function cartaoFeito(s) {
  const n = nRecordes(s), dt = new Date(s.ini);
  return `<button class="treino" data-a="ir:sessao:${s.id}"><span class="r">${h(s.letra || '✓')}</span><span><strong>${h(s.nome)}</strong><span class="sub">${DIAS_L[diaSemana(dt)]}, ${curta(s.ini)}, ${minutos(s)} min<br>${plural(s.ex.length, 'exercício', 'exercícios')}, ${plural(totSeries(s), 'série', 'séries')}${n ? `, <b class="ouro">${plural(n, 'recorde', 'recordes')}</b>` : ''}</span></span>${svg(I.seta)}</button>`;
}
const notaHtml = (txt, a) => (txt ? `<button class="nota" data-a="${a}">${svg(I.nota, 18, 2)}<span>${h(txt)}</span></button>` : `<button class="nota vazia" data-a="${a}">${svg(I.nota, 18, 2)}<span>Adicionar observação</span></button>`);
const linha = (a, t, sub, dir = svg(I.seta)) => `<button class="linha" data-a="${a}"><span>${h(t)}${sub ? `<small>${h(sub)}</small>` : ''}</span>${dir}</button>`;
// Descanso livre no cadastro. Ligado em Ajustes, vale para todos: aqui aparece marcado e travado.
const descDe = (v) => (D.ajustes.descLivre ? null : v);
const textoDesc = (v, so) => (descDe(v) === null ? (so ? 'descanso livre' : 'livre') : v ? (so ? 'descanso ' : '') + mmss(v) : so ? 'sem descanso' : mmss(v));
const frase = (s) => s[0].toUpperCase() + s.slice(1);
const chaveDescanso = (acao, v) => (D.ajustes.descLivre
  ? interruptor('descTravado', true, 'Descanso livre', 'Está ligado em Ajustes para todos os exercícios. Para colocar um tempo fixo, desligue lá.').replace('class="linha"', 'class="linha travada" aria-disabled="true"')
  : interruptor(acao, v === null, 'Descanso livre', 'Escolho o tempo durante o treino'));
const conta2 = (t, k, v) => `<div class="linha"><span>${t}</span><span class="conta2"><button data-r="${k}:-1" aria-label="Diminuir ${t.toLowerCase()}">${svg(I.menos, 22, 2.6)}</button><b>${v}</b><button data-r="${k}:1" aria-label="Aumentar ${t.toLowerCase()}">${svg(I.mais, 22, 2.6)}</button></span></div>`;
const opcoes = (cols, l, sel, a, ic) => `<div class="opcoes" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${l.map((t, i) => `<button data-a="${a}:${i}" aria-pressed="${sel(t, i)}">${ic ? svg(I[t], 26) : ''}${t}</button>`).join('')}</div>`;
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const nomesDias = (l) => { const N = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']; const o = [...l].sort((a, b) => a - b); return o.length === 1 ? N[o[0]] : o.length ? o.map((d) => DIAS[d]).join(', ') : 'Sem dia fixo'; };
const treino = (id) => D.treinos.find((t) => t.id === id);
// A carga só existe depois que a pessoa faz o exercício: vem do último treino
function cargaDe(e) { const u = ultima(e.id); return u ? maior(u) : 0; }
const metaDesc = (e) => meta(e) + (e.lista ? '' : ', descanso ' + textoDesc(e.descanso));
// Descanso livre: depois da série, os tempos ficam à mão; o relógio mostra quanto já passou para quem prefere só olhar
const TEMPOS = [30, 60, 90, 120, 150, 180];
const descansoHtml = () => D.atual && !D.atual.descFim && D.atual.descEsc ? `<div class="descanso escolhe" id="escolhe"><div><button class="abre" data-a="ampliar" aria-label="Ver o descanso em tamanho grande"><em>Descanso</em><b>${mmss(Math.max(0, Math.floor((Date.now() - D.atual.descEsc) / 1000)))}</b>${svg(I.cresce, 18, 2.2)}</button><span><button data-a="outroTempo" aria-label="Outro tempo">Outro<em> tempo</em></button><button data-a="pular">Pular</button></span></div><div class="tempos">${TEMPOS.map((s) => `<button data-a="descansar:${s}" aria-label="Descansar ${mmss(s)}"${s === D.atual.descUlt ? ' class="ult"' : ''}>${mmss(s)}</button>`).join('')}</div></div>` : D.atual && D.atual.descFim ? '<div class="descanso" id="desc"><button class="abre" data-a="ampliar" aria-label="Ver o descanso em tamanho grande"><em>Descanso</em><b></b>' + svg(I.cresce, 18, 2.2) + '</button><span><button data-a="mais30">+30 s</button><button data-a="pular">Pular</button></span><i style="width:' + Math.max(0, Math.min(100, (D.atual.descFim - Date.now()) / 10 / D.atual.descTot)) + '%"></i></div>' : '';

// Descanso grande, para ver de longe: aparece ao concluir a série. Minimizar vale para o resto do treino, até abrir de novo pela barra.
let gModo = '', gDaBarra = false;
// Quanto o círculo precisa andar e encolher para virar o tempo da barra: minimizar e abrir são o mesmo movimento, ida e volta
function ateBarra(disco) {
  const b = $('#app .descanso .abre b'); if (!b || !disco) return null; const r = b.getBoundingClientRect(), d = disco.getBoundingClientRect();
  return `translate(${r.left + r.width / 2 - d.left - d.width / 2}px,${r.top + r.height / 2 - d.top - d.height / 2}px) scale(${Math.max(.12, r.width / d.width)})`;
}
// Com o que comparar o exercício de agora: o último dia em que ele foi feito, em qualquer treino, ou a última vez neste treino, se a pessoa escolher
let refAqui = false;
function referencia(x) {
  const A = D.atual, e = exA(x), ult = ultimaVez(e.id), aqui = ult && ult.s.treinoId !== A.treinoId ? ultimaVez(e.id, A.treinoId) : null, uv = refAqui && aqui ? aqui : ult;
  return { ult, aqui, uv, outro: !!uv && uv.s.treinoId !== A.treinoId, ...casar(seriesDe(e), Math.max(e.series, x.feitas.length + (tela.extra ? 1 : 0)), uv && uv.e.series) };
}
function proximaSerie() {
  const A = D.atual, x = A.ex[A.i], f = x.feitas.length;
  if (pronto(x)) { const o = [...A.ex.slice(A.i + 1), ...A.ex.slice(0, A.i)].find((q) => !pronto(q)); return o ? ['Próximo exercício', D.exercicios[o.exId].nome] : ['', '']; }
  const e = exA(x), q = seriesDe(e)[f], u = referencia(x).par[f], v = u ? 'Última vez: ' + valor(u, e) : q && q.reps ? 'Meta: ' + repsTxt(q) + ' reps' : '';
  return [`Próxima: série ${f + 1}${e.lista && q ? ', ' + TIPOS[q.tipo].toLowerCase() : ''}`, v];
}
function grande() {
  const A = D.atual, g = $('#grande'), falta = A && A.descFim ? (A.descFim - Date.now()) / 1000 : 0;
  const m = !A || A.descMini || !['exec', 'treino'].includes(tela.n) ? '' : A.descFim ? (falta > -4 ? 'desc' : '') : A.descEsc ? 'esc' : '';
  if (m !== gModo) {
    if (!m) {
      if (!semAnim.matches && g.firstElementChild) {
        const alvo = A && A.descMini ? ateBarra($('.disco', g)) : null, c = g.cloneNode(true); c.id = ''; c.className = 'relgrande sai' + (alvo ? ' barra' : '') + (g.classList.contains('fim') ? ' fim' : ''); c.setAttribute('aria-hidden', 'true'); document.body.append(c);
        if (alvo) $('.disco', c).animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .6 }, { transform: alvo, opacity: 0 }], { duration: 360, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
        setTimeout(() => c.remove(), 380);
      }
      g.hidden = true; g.innerHTML = '';
    } else {
      const [a, b] = proximaSerie(), entra = !gModo;
      g.className = 'relgrande' + (!entra ? ' troca' : gDaBarra ? ' entra barra' : ' entra'); g.hidden = false;
      g.innerHTML = `<div class="gfundo" data-a="minimizar"></div><div class="gcentro" role="dialog" aria-label="Descanso"><div class="disco"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47"/><circle class="anel" cx="50" cy="50" r="47" pathLength="1"/></svg><span>Descanso</span><b></b></div>
        ${a ? `<p><span>${a}</span>${b ? `<strong>${h(b)}</strong>` : ''}</p>` : ''}
        ${m === 'esc' ? `<div class="gtempos">${TEMPOS.map((s) => `<button data-a="descansar:${s}" aria-label="Descansar ${mmss(s)}"${s === A.descUlt ? ' class="ult"' : ''}>${mmss(s)}</button>`).join('')}</div>` : ''}
        <div class="gbotoes">${m === 'esc' ? '<button data-a="outroTempo">Outro tempo</button>' : '<button data-a="mais30">+30 s</button>'}<button data-a="pular">Pular</button></div>
        <button class="gmini" data-a="minimizar">${svg(I.baixo, 20, 2.4)}Minimizar</button></div>`;
    }
    if (m && gDaBarra && !semAnim.matches) { const de = ateBarra($('.disco', g)); if (de) $('.disco', g).animate([{ transform: de, opacity: 0 }, { opacity: 1, offset: .3 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
    gModo = m;
  }
  gDaBarra = false;
  if (!m) return;
  const fim = m === 'desc' && falta <= 0, t = m === 'esc' ? mmss(Math.max(0, Math.floor((Date.now() - A.descEsc) / 1000))) : fim ? 'Acabou' : mmss(Math.ceil(falta));
  g.classList.toggle('fim', fim); g.classList.toggle('livre', m === 'esc'); const n = $('.disco b', g); n.textContent = t; n.className = t.length > 4 ? 'longo' : '';
  $('.anel', g).style.strokeDashoffset = fim || m === 'esc' ? 0 : 1 - Math.max(0, Math.min(1, falta / A.descTot));
}

// Arrastar para mudar a ordem: a linha segue o dedo, as outras abrem espaço, e perto das bordas a tela rola sozinha
let arrasto = null;
document.addEventListener('pointerdown', (ev) => {
  const a = ev.target.closest('.alca'); if (!a || arrasto || (ev.button || 0) > 0) return; ev.preventDefault();
  const ls = [...$('#ordem').children], i = +a.dataset.i, t = $('.tela'); try { a.setPointerCapture(ev.pointerId); } catch (e) { /* segue sem captura */ }
  arrasto = { ls, i, j: i, t, y0: ev.clientY, y: ev.clientY, s0: t.scrollTop, tops: ls.map((l) => l.offsetTop), hs: ls.map((l) => l.offsetHeight) };
  $('#ordem').classList.add('mexendo'); ls[i].classList.add('solta'); vibrar(); requestAnimationFrame(rolarArrasto);
});
const vibrar = () => { try { navigator.vibrate && navigator.vibrate(8); } catch (e) { /* sem vibração */ } };
function moverArrasto() {
  const { ls, i, t, tops, hs } = arrasto, n = ls.length - 1;
  const d = Math.max(tops[0] - tops[i], Math.min(tops[n] + hs[n] - tops[i] - hs[i], arrasto.y - arrasto.y0 + t.scrollTop - arrasto.s0)), topo1 = tops[i] + d, base = topo1 + hs[i]; // troca quando a borda da linha passa do meio da vizinha
  let j = i; ls.forEach((_, k) => { const c = tops[k] + hs[k] / 2; if (k < i && topo1 < c) j = Math.min(j, k); if (k > i && base > c) j = Math.max(j, k); });
  if (j !== arrasto.j) { arrasto.j = j; vibrar(); }
  ls.forEach((l, k) => { l.style.transform = k === i ? `translateY(${d}px) scale(1.02)` : k > i && k <= j ? `translateY(${-hs[i]}px)` : k < i && k >= j ? `translateY(${hs[i]}px)` : ''; });
}
function rolarArrasto() {
  if (!arrasto || arrasto.fim) return; const { t, y } = arrasto, r = t.getBoundingClientRect(), v = y < r.top + 70 ? y - r.top - 70 : y > r.bottom - 70 ? y - r.bottom + 70 : 0;
  if (v) { t.scrollTop += Math.max(-12, Math.min(12, v / 5)); moverArrasto(); } requestAnimationFrame(rolarArrasto);
}
document.addEventListener('pointermove', (ev) => { if (arrasto && !arrasto.fim) { arrasto.y = ev.clientY; moverArrasto(); } });
function largarLinha(vale) {
  if (!arrasto || arrasto.fim) return; const { ls, i, j, tops, hs } = arrasto, l = ls[i], ex = rasc.ex, k = vale ? j : i; arrasto.fim = true;
  const acaba = () => { arrasto = null; if (tela.n !== 'editar' || rasc.ex !== ex || !l.isConnected) return; if (k !== i) ex.splice(k, 0, ...ex.splice(i, 1)); desenhar(); };
  l.classList.add('pousa'); l.style.transform = `translateY(${k > i ? tops[k] + hs[k] - hs[i] - tops[i] : tops[k] - tops[i]}px)`; if (!vale) ls.forEach((x) => { if (x !== l) x.style.transform = ''; });
  semAnim.matches ? acaba() : setTimeout(acaba, 210);
}
document.addEventListener('pointerup', () => largarLinha(true)); document.addEventListener('pointercancel', () => largarLinha(false));
// Linha que sai da lista encolhendo
async function encolher(l) {
  if (semAnim.matches) return; l.parentElement.style.pointerEvents = 'none'; l.style.overflow = 'hidden'; l.style.minHeight = 0;
  await l.animate([{ height: l.offsetHeight + 'px', opacity: 1, transform: 'none' }, { opacity: 0, offset: .5 }, { height: 0, opacity: 0, transform: 'translateX(-40px)' }], { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished;
}

// ---------- fotos ----------
// g:nome = foto pronta (dois quadros que se alternam); m:id = foto da pessoa, guardada no aparelho (IndexedDB)
let FOTOS = {};
const quadros = (f) => (!f ? [] : f[0] === 'g' ? [0, 1].map((k) => `fotos/${f.slice(2)}-${k}.webp`) : FOTOS[f.slice(2)] ? [FOTOS[f.slice(2)]] : []);
const mini = (f, mexe) => { const q = quadros(f); return q.length ? `<span class="mini${mexe && q[1] ? ' mexe' : ''}">${(mexe ? q : q.slice(0, 1)).map((u) => `<img src="${u}" alt="" decoding="async"${mexe ? '' : ' loading="lazy"'}>`).join('')}</span>` : ''; };
document.addEventListener('error', (ev) => { const m = ev.target.closest && ev.target.closest('.mini'); if (m) m.classList.add('sem'); }, true);
const banco = () => new Promise((ok, no) => { const r = indexedDB.open('anilha-fotos', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function noBanco(fn) { const b = await banco(); try { return await new Promise((ok, no) => { const t = b.transaction('f', 'readwrite'), r = fn(t.objectStore('f')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }); } finally { b.close(); } }
// A foto do perfil guarda também a imagem inteira (mesmo id com _i), para reajustar o enquadramento depois
const inteira = () => (D.perfil.foto ? D.perfil.foto.slice(2) + '_i' : '');
const usadas = () => [D.perfil, ...Object.values(D.exercicios)].filter((e) => (e.foto || '')[0] === 'm').map((e) => e.foto.slice(2)).concat(inteira() || []);
async function abrirFotos() {
  try {
    const ks = await noBanco((s) => s.getAllKeys()), vs = await noBanco((s) => s.getAll()), u = usadas();
    ks.forEach((k, i) => { if (u.includes(k)) FOTOS[k] = vs[i]; });
    const sobra = ks.filter((k) => !u.includes(k)); if (sobra.length && !dadosRuins && Object.keys(D.exercicios).length) await noBanco((s) => { sobra.forEach((k) => s.delete(k)); });
    if (Object.keys(FOTOS).length && !['exercicio', 'galeria'].includes(tela.n) && !document.activeElement.matches('input,textarea')) desenhar();
  } catch (e) { /* sem banco: o app segue sem as fotos da pessoa */ }
}
// Baixa as fotos prontas dos exercícios cadastrados, para funcionarem sem internet
async function guardarFotos() {
  try { const c = await caches.open('fotos-anilha'); for (const u of new Set(Object.values(D.exercicios).filter((e) => (e.foto || '')[0] === 'g').flatMap((e) => quadros(e.foto)))) if (!(await c.match(u))) await c.add(u); } catch (e) { /* tenta de novo na próxima vez */ }
}
const fotoAtual = () => (rascEx.foto === undefined ? acharFoto(rascEx.nome, rascEx.musculo, rascEx.equip) : rascEx.foto);
const blocoFoto = () => { const f = fotoAtual(), m = mini(f, true); return `<button class="linha fotoex" data-a="folhaFoto">${m || `<span class="mini semfoto">${svg(I.foto, 28, 1.8)}</span>`}<span>${m ? 'Imagem' : 'Colocar imagem'}<small>${m ? 'Toque para trocar' : 'Foto pronta ou sua'}</small></span>${svg(I.seta)}</button>`; };
// Em quantos treinos o exercício está cadastrado
const treinosDe = (id) => D.treinos.filter((t) => t.ex.includes(id));
const seloTreinos = (id) => { const n = treinosDe(id).length; return `<em class="emTreinos${n ? '' : ' zero'}">${n ? 'Em ' + plural(n, 'treino', 'treinos') : 'Em nenhum treino'}</em>`; };
function listaEx() {
  const p = palavras(tela.q || ''), sel = tela.sel || [], todos = Object.values(D.exercicios).filter((e) => !tela.pegar || !rasc.ex.includes(e.id));
  const l = todos.filter((e) => p.every((w) => palavras(e.nome + ' ' + e.musculo + ' ' + e.equip).some((x) => x.startsWith(w)))).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  if (!l.length) return `<p class="sub">${todos.length ? 'Nenhum exercício cadastrado com esse nome.' : 'Você ainda não cadastrou nenhum exercício.'}</p>${tela.pegar ? `<button class="botao vazado" data-a="novoEx">${svg(I.mais, 22, 2.6)}Cadastrar novo exercício</button>` : ''}`;
  return MUSCULOS.map((m) => {
    const g = l.filter((e) => e.musculo === m); if (!g.length) return '';
    return `<div class="bloco" style="gap:8px"><h2>${m}</h2><div class="cartao">${g.map((e) => {
      const corpo = `${mini(e.foto) || `<span class="mini semfoto">${svg(I[e.equip], 28, 1.8)}</span>`}<span>${h(e.nome)}<small>${e.equip}${cargaDe(e) ? `, último ${num(cargaDe(e))} kg` : ''}</small>${seloTreinos(e.id)}</span>`, on = sel.includes(e.id);
      return tela.pegar ? `<button class="linha fotoex pega" data-a="pegar:${e.id}" aria-pressed="${on}">${corpo}<i class="marca2">${on ? svg(I.ok, 17, 3.2) : ''}</i></button>`
        : `<div class="linha comlixo"><button class="fotoex" data-a="ir:verEx:${e.id}">${corpo}</button><button class="icone lixo" data-a="excluirEx:${e.id}" aria-label="Excluir ${h(e.nome)}">${svg(I.lixo, 21, 1.9)}</button></div>`;
    }).join('')}</div></div>`;
  }).join('');
}
// Área de imagens: as prontas do app e as fotos da pessoa, cada uma com o exercício em que está
const usoDaFoto = (f) => Object.values(D.exercicios).filter((e) => e.foto === f);
const minhasFotos = () => [...new Set(Object.values(D.exercicios).map((e) => e.foto).filter((f) => f && f[0] === 'm' && quadros(f).length))];
function imagensHtml() {
  if (tela.aba) return minhasFotos().map((f) => `<button data-a="verImagem:${f}">${mini(f)}<span>${h(usoDaFoto(f).map((e) => e.nome).join(', '))}</span></button>`).join('') || '<p class="sub">Você ainda não colocou nenhuma foto sua. Para colocar, edite um exercício, toque na imagem e escolha Usar uma foto minha.</p>';
  const p = palavras(tela.q || ''), m = tela.m || MUSCULOS[0], l = CATALOGO.filter((c) => (p.length ? p.every((w) => palavras(c.nome + ' ' + c.musculo).some((x) => x.startsWith(w))) : c.musculo === m));
  return l.map((c) => `<button data-a="verImagem:${c.foto}">${mini(c.foto)}<span>${h(c.nome)}${usoDaFoto(c.foto).length ? '<em class="emTreinos">Em uso</em>' : ''}</span></button>`).join('') || '<p class="sub">Não achei nenhuma imagem com esse nome.</p>';
}
function galeriaHtml() {
  const p = palavras(tela.q || ''), l = CATALOGO.filter((c) => (p.length ? p.every((w) => palavras(c.nome + ' ' + c.musculo).some((x) => x.startsWith(w))) : c.musculo === tela.m));
  return l.length ? l.map((c) => `<button data-a="usarFoto:${CATALOGO.indexOf(c)}"${c.foto === fotoAtual() ? ' aria-pressed="true"' : ''}>${mini(c.foto)}<span>${h(c.nome)}</span></button>`).join('') : '<p class="sub">Não achei esse exercício. Tente outro nome ou use uma foto sua.</p>';
}

// ---------- telas ----------
const TELAS = {
  hoje() {
    const agora = new Date(), dow = diaSemana(agora), seg = inicioSemana(agora), A = D.atual;
    const doDia = (i) => { const a = new Date(seg); a.setDate(a.getDate() + i); const b = new Date(a); b.setDate(b.getDate() + 1); return D.sessoes.filter((s) => s.ini >= a && s.ini < b); };
    const previsto = (i) => D.treinos.findIndex((t) => t.ex.length && t.dias.includes(i));
    const feitosHoje = doDia(dow), hj = D.treinos.filter((t) => t.ex.length && t.dias.includes(dow) && !feitosHoje.some((s) => s.treinoId === t.id))[0];
    // Dia escolhido na faixa da semana (fora desta semana, volta a valer hoje)
    const dataDe = (i) => { const a = new Date(seg); a.setDate(a.getDate() + i); return a; }, achou = DIAS.findIndex((_, i) => +dataDe(i) === tela.dia), sel = achou < 0 ? dow : achou;
    let prox = null; for (let k = 1; k <= 7 && !prox; k++) { const p = previsto((dow + k) % 7); if (p >= 0) prox = { t: D.treinos[p], k }; }
    const semana = DIAS.map((d, i) => {
      const s = doDia(i), p = previsto(i), l = s.length ? s[s.length - 1].letra || '✓' : p >= 0 ? h(letras()[D.treinos[p].id]) : '–';
      const c = i === dow ? 'hoje' : s.length ? 'feito' : p >= 0 && i > dow ? 'falta' : ''; // hoje é sempre amarelo
      return `<button data-a="verDia:${i}" aria-pressed="${i === sel}"${i === dow ? ' class="dia" aria-current="date"' : ''} aria-label="${longa(dataDe(i))}, ${s.length ? 'treinou' : p >= 0 ? 'treino ' + h(l) : 'sem treino'}">${d}<span class="bola c ${c}">${h(l)}</span></button>`;
    }).join('') + `<i class="marcaDia" style="left:${(sel + .5) / 7 * 100}%"></i>`;
    const desenho = `<div class="pecas" style="height:56px;gap:3px" aria-hidden="true"><i style="width:22px;height:8px;background:#8C95A1"></i><i style="width:5px;height:20px;background:#8C95A1"></i><i style="width:13px;height:56px;background:#2F78D0"></i><i style="width:10px;height:42px;background:#24A35A"></i><i style="width:7px;height:28px;background:#F4F5F7"></i><i style="width:16px;height:8px;background:#8C95A1"></i></div>`;
    let titulo, miolo;
    if (A) {
      const f = A.ex.reduce((x, e) => x + e.feitas.length, 0);
      titulo = A.nome;
      miolo = `<div class="forte bloco"><div class="cabeca"><div><h2 class="c" style="font-size:30px;line-height:1">Treino ${h(A.letra)} em andamento</h2><span class="sub">${plural(f, 'série feita', 'séries feitas')}, começou ${horaDe(A.ini)}</span></div>${desenho}</div><button class="botao amarelo" data-a="continuar">Continuar treino</button></div>`;
    } else if (hj) {
      const ex = hj.ex.map((i) => exT(hj, i)), dur = duracao(hj, ex);
      titulo = hj.nome;
      miolo = `<div class="forte bloco"><div class="cabeca"><div><h2 class="c" style="font-size:30px;line-height:1">Treino ${h(letras()[hj.id])}</h2><span class="sub">${plural(ex.length, 'exercício', 'exercícios')}, cerca de ${dur} min</span></div>${desenho}</div><div class="exHoje">${ex.map((e) => `<div><span>${h(e.nome)}</span><b>${metaCurta(e)}${cargaDe(e) ? `<small>${num(cargaDe(e))} kg</small>` : ''}</b></div>`).join('')}</div><button class="botao amarelo" data-a="comecar:${hj.id}">Começar treino</button></div>`;
    } else if (!D.treinos.some((t) => t.ex.length)) {
      titulo = 'Bora treinar';
      miolo = `<div class="vazio"><h2>Monte seu primeiro treino</h2><p class="sub">Dê um nome, escolha os dias e coloque os exercícios. Depois é só abrir o app no dia e começar.</p><button class="botao amarelo" data-a="${D.treinos.length ? 'raiz:treinos' : 'novoTreino'}">Montar treino</button></div>`;
    } else {
      titulo = feitosHoje.length ? 'Treino feito' : 'Dia de descanso';
      miolo = `<div class="vazio"${feitosHoje.length ? ' style="padding:18px 20px"' : ''}>${feitosHoje.length ? '' : '<h2>Hoje não tem treino marcado</h2>'}<p class="sub">${prox ? `Próximo: ${h(prox.t.nome)}, ${prox.k === 1 ? 'amanhã' : prox.k === 7 ? 'daqui a uma semana' : DIAS_L[(dow + prox.k) % 7]}.` : 'Escolha os dias de cada treino para o app avisar aqui.'}</p></div>`;
    }
    // Treinos já feitos hoje: tocar abre os detalhes
    const feitos = feitosHoje.map((s) => `<button class="forte feitoHoje" data-a="ir:sessao:${s.id}"><span class="cabeca"><span><span class="sub">Bom trabalho hoje</span><strong>${h(s.nome)}</strong></span><span class="letrao">${h(s.letra || '✓')}</span></span><span class="tres"><span><b>${minutos(s)}</b>min</span><span><b>${s.ex.length}</b>${s.ex.length === 1 ? 'exercício' : 'exercícios'}</span><span><b>${totSeries(s)}</b>${totSeries(s) === 1 ? 'série' : 'séries'}</span></span><span class="verMais">Ver treino${svg(I.seta, 18, 2.4)}</span></button>`).join('');
    miolo = A || hj ? miolo + feitos : feitos + miolo;
    if (sel !== dow) { const o = outroDia(sel, dow, dataDe(sel), doDia(sel)); titulo = o[0]; miolo = o[1]; }
    const lembra = sel === dow && D.sessoes.length >= 3 && Date.now() - (D.ajustes.backup || D.sessoes[0].ini) > 14 * 864e5;
    return `${barra('', longa(dataDe(sel)))}<div class="tela"><h1>${h(titulo)}</h1>
      ${novaVersao ? '<div class="novidade"><span>Tem uma versão nova do Anilha</span><button data-a="atualizar">Atualizar</button></div>' : ''}
      ${dadosRuins ? '<div class="novidade"><span>Não consegui ler os treinos salvos. Se tiver um backup, restaure em Ajustes.</span></div>' : ''}
      <div class="semana">${semana}</div>${miolo}
      ${sel !== dow ? '<button class="botao texto" data-a="verDia:' + dow + '">Voltar para hoje</button>' : !A && D.treinos.some((t) => t.ex.length) ? `<div class="cartao">${linha('ir:escolher', hj ? 'Fazer outro treino' : 'Treinar mesmo assim')}</div>` : ''}
      ${lembra ? '<div class="novidade"><span>Faz tempo que você não salva um backup</span><button data-a="backup">Salvar</button></div>' : ''}</div>`;
  },
  escolher() {
    return topo('Hoje') + `<div class="tela"><h1>Qual treino?</h1>${D.treinos.map((t, i) => t.ex.length ? cartaoTreino(t, i, 'comecar') : '').join('')}</div>`;
  },
  treino() {
    const A = D.atual, tot = A.ex.reduce((x, e) => x + exA(e).series, 0), f = A.ex.reduce((x, e) => x + e.feitas.length, 0), tudo = A.ex.every(pronto), feitos = A.ex.filter(pronto).length;
    return topo('Hoje', '<span class="relogio" id="relogio" aria-label="Tempo de treino"></span>') + `<div class="tela" style="gap:14px"><div class="bloco" style="gap:4px"><h1>${h(A.nome)}</h1><span class="sub">${feitos} de ${plural(A.ex.length, 'exercício', 'exercícios')}, ${f} de ${Math.max(tot, f)} séries feitas. ${tudo ? 'Tudo pronto.' : 'Escolha o exercício.'}</span></div>
      <div class="bloco" style="gap:8px">${A.ex.map((x, i) => { const e = exA(x), ok = pronto(x), n = x.feitas.length, m = mini(e.foto); return `<button class="item${m ? ' comfoto' : ''}" data-a="exercicio:${i}"><span class="conta ${ok ? 'ok' : n ? 'meio' : ''}">${ok ? svg(I.ok, 24, 3) : n + '/' + e.series}</span><span><strong>${h(e.nome)}</strong><span class="sub">${ok ? 'Feito: ' + h(textoSeries(x.feitas, e.equip)) : meta(e) + (x.kg ? `, ${num(x.kg)} kg` : '')}</span></span>${m || svg(I.seta)}</button>`; }).join('')}</div></div>
      <div class="pe">${descansoHtml()}<button class="botao ${tudo ? 'amarelo' : 'vazado'}" data-a="terminar">Terminar treino</button></div>`;
  },
  exec() {
    const A = D.atual, x = A.ex[A.i], e = exA(x), f = x.feitas.length, ok = pronto(x), R = referencia(x), uv = R.uv, u = uv && R.par, rk = recorde(x.feitas, e.id, A.ini), tot = Math.max(e.series, f + (tela.extra && ok ? 1 : 0)), faz = !ok || tela.extra, pl = seriesDe(e), ag = pl[f], mi = mini(e.foto, true);
    let vis, aj, dica;
    if (e.equip === 'Barra') {
      // Só o total de cada lado, sem separar em anilhas; o desenho é uma peça só, que cresce com a carga
      const lado = x.kg / 2, g = Math.min(1, lado / 100);
      dica = 'De cada lado da barra'; aj = x.kg ? num(lado) + ' kg' : 'Coloque a carga';
      vis = `<div class="pecas"><i style="width:28px;height:8px;background:#8C95A1"></i><i style="width:7px;height:26px;background:#8C95A1"></i>${x.kg ? `<i style="width:${Math.round(10 + 34 * g)}px;height:${Math.round(44 + 60 * Math.sqrt(g))}px;background:#FFC61A"></i>` : ''}<i style="width:20px;height:10px;background:#8C95A1"></i></div>`;
    } else if (e.equip === 'Halter') {
      dica = 'Halteres'; aj = x.kg ? num(x.kg) + ' kg em cada mão' : 'Coloque a carga';
      vis = '<div class="pecas" style="gap:3px"><i style="width:12px;height:44px;background:#B9C0CA"></i><i style="width:18px;height:64px;background:#F4F5F7"></i><i style="width:44px;height:12px;background:#8C95A1"></i><i style="width:18px;height:64px;background:#F4F5F7"></i><i style="width:12px;height:44px;background:#B9C0CA"></i></div>';
    } else if (e.equip === 'Máquina') {
      dica = 'Pino da máquina'; aj = x.kg ? 'No ' + num(x.kg) + ' kg' : 'Coloque a carga'; const n = Math.min(10, Math.ceil(x.kg / 10));
      vis = `<div class="pilha">${Array.from({ length: 10 }, (_, k) => `<i class="${k < n ? 'on' : ''}"></i>`).join('')}</div>`;
    } else { dica = 'Peso do corpo'; aj = x.kg ? 'Mais ' + num(x.kg) + ' kg' : 'Sem carga'; vis = svg(I.Corpo, 92, 1.6, '#FFC61A'); }
    // Série por série: o que fez na última vez, mesmo que tenha sido em outro treino com outra quantidade de séries, ao lado do de hoje, com seta quando a carga muda
    const sobe = (s, k) => (u && u[k] && s.kg !== u[k].kg ? `<i class="${s.kg > u[k].kg ? 'mais' : 'menos'}" aria-label="${s.kg > u[k].kg ? 'mais carga' : 'menos carga'} que no último treino">${svg(s.kg > u[k].kg ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6', 15, 3)}</i>` : '');
    const antes = (k) => (u ? `<span class="antes">${u[k] ? valorCurto(u[k], uv.e) + (tipoDif(u[k], pl[k]) ? `<small>${TIPOS[u[k].tipo || 'normal']}</small>` : '') : '–'}</span>` : ''), mostra = u ? valorCurto : valor;
    const tipoDif = (s, q) => (s.tipo || 'normal') !== (q ? q.tipo : 'normal') && uv.e.series.some((z) => z.tipo);
    let l = u ? `<div class="serie titulos"><span></span><span>Último, <span>${curta(uv.s.ini)}</span></span><span>Hoje</span><span></span></div>` : '';
    for (let k = 0; k < tot; k++) {
      const s = x.feitas[k], q = pl[k], nome = `<span>Série ${k + 1}${e.lista ? `<small>${q ? TIPOS[q.tipo] : 'Extra'}</small>` : ''}</span>`;
      l += s ? `<button class="serie" data-a="editarSerie:${k}" aria-label="Série ${k + 1} feita, tocar para corrigir">${nome}${antes(k)}<b>${mostra(s, e)}${sobe(s, k)}${k === rk ? SELO : ''}</b><span class="tique">${svg(I.ok, 16, 3.2, '#fff')}</span></button>`
        : `<div class="serie ${k === f && faz ? 'agora' : 'depois'}">${nome}${antes(k)}<b${k === f ? ' id="agora"' : ''}>${k === f && faz ? agoraTxt(x) : repsTxt(q) + (q.reps ? ' reps' : '')}</b></div>`;
    }
    if (R.sobra.length) l += `<p class="sub maisAntes">Nesse dia teve mais ${plural(R.sobra.length, 'série', 'séries')}: ${R.sobra.map((s) => (s.tipo ? TIPOS[s.tipo].toLowerCase() + ' ' : '') + valorCurto(s, uv.e)).join(', ')}</p>`;
    if (uv && uv.e.nota) l = `<p class="obsAntes">${svg(I.nota, 17, 2)}<span><small>Observação da última vez</small>${h(uv.e.nota)}</span></p>` + l;
    // Só quando a última vez foi em outro treino: diz qual, e deixa trocar para a última vez neste
    if (R.outro || R.aqui) l = `<div class="deOnde">${R.aqui ? opcoes(2, [`Última vez<small>${curta(R.ult.s.ini)}</small>`, `Neste treino<small>${curta(R.aqui.s.ini)}</small>`], (_, i) => !!i === refAqui, 'verRef') : ''}<span>${R.outro ? `Última vez foi no treino <b>${h(uv.s.nome)}</b>, com ${plural(uv.e.series.length, 'série', 'séries')}` : `A última vez que você fez no treino <b>${h(uv.s.nome)}</b>`}</span></div>` + l;
    const campo = (k, v, un, n) => `<div class="passo"><button data-r="${k}:-1" aria-label="Diminuir ${n}">${svg(I.menos, 24, 2.6)}</button><label><input data-c="${k}" inputmode="${k === 'kg' ? 'decimal' : 'numeric'}" autocomplete="off" aria-label="${n}" placeholder="0" value="${v}">${un}</label><button data-r="${k}:1" aria-label="Aumentar ${n}">${svg(I.mais, 24, 2.6)}</button></div>`;
    const todos = A.ex.every(pronto);
    return topo('Exercícios', '<span class="relogio" id="relogio" aria-label="Tempo de treino"></span>') + `<div class="tela" style="gap:14px"><div class="barras" aria-hidden="true">${A.ex.map((y, k) => `<i class="${pronto(y) ? 'ok' : k === A.i ? 'eu' : ''}"></i>`).join('')}</div>
      <div class="bloco" style="gap:4px"><h1 style="font-size:${e.nome.length > 60 ? 24 : e.nome.length > 32 ? 30 : 38}px">${h(e.nome)}</h1><div class="info"><div><span class="sub">${!e.lista ? 'Meta: ' + meta(e) : ag ? `Agora: ${TIPOS[ag.tipo].toLowerCase()}, ${ag.reps ? repsTxt(ag) + ' reps' : repsTxt(ag) === 'livre' ? 'reps livres' : 'máx. de reps'}` : 'Séries do plano feitas'}</span>${u ? '' : '<span class="sub">Primeira vez neste exercício</span>'}${e.obs ? `<span class="sub">${h(e.obs)}</span>` : ''}</div>${mi ? `<button data-a="verFoto" aria-label="Ver a imagem do exercício">${mi}</button>` : ''}</div></div>
      <div class="forte visual"><div><span class="sub">${dica}</span><div class="c">${aj}</div></div><div aria-hidden="true">${vis}</div></div>
      <div class="dois">${campo('kg', x.kg || e.equip === 'Corpo' ? num(x.kg) : '', e.equip === 'Halter' ? 'kg cada' : e.equip === 'Barra' ? 'kg anilhas' : 'kg', 'carga')}${campo('reps', x.reps || '', 'reps', 'repetições')}</div>
      <div class="cartao${e.lista ? ' tipos' : ''}${u ? ' compara' : ''}">${l}</div>${notaHtml(x.nota, 'notaAgora')}</div>
      <div class="pe">${descansoHtml()}${faz ? `<button class="botao amarelo" data-a="concluir">Concluir série ${f + 1}</button>` : `${todos ? '<button class="botao amarelo" data-a="terminar">Terminar treino</button>' : '<button class="botao acao" data-a="voltar">Escolher próximo exercício</button>'}<button class="botao texto" data-a="extra">Fazer mais uma série</button>`}</div>`;
  },
  resumo() {
    const A = D.atual, ex = A.ex.filter((x) => x.feitas.length), ns = ex.reduce((x, e) => x + e.feitas.length, 0), min = Math.max(1, Math.round((fimDe(A) - A.ini) / 6e4));
    const sub = ex.map((x) => { const u = ultima(x.exId); return { e: D.exercicios[x.exId], de: u ? maior(u) : null, a: maior(x.feitas) }; }).filter((r) => r.de !== null && r.a > r.de);
    return topo('Voltar ao treino') + `<div class="tela"><div class="bloco" style="gap:4px"><h1 style="font-size:44px">Treino ${h(A.letra)} feito</h1><span class="sub">${longa(A.ini)}</span></div>
      <div class="forte numeros"><div><b>${min}</b><span class="sub">${min === 1 ? 'minuto' : 'minutos'}</span></div><div><b>${ex.length}</b><span class="sub">${ex.length === 1 ? 'exercício' : 'exercícios'}</span></div><div><b>${ns}</b><span class="sub">${ns === 1 ? 'série' : 'séries'}</span></div></div>
      ${sub.length ? `<div class="cartao" style="padding-top:16px"><h2>Você subiu a carga</h2>${sub.map((r) => `<div class="linha"><span>${h(r.e.nome)}</span><span class="subiu">${num(r.de)}${svg(I.vai, 18, 2)}<b>${num(r.a)} kg</b></span></div>`).join('')}</div>` : ''}
      <div class="bloco"><h2>Como foi?</h2>${opcoes(3, ['Leve', 'Bom', 'Pesado'], (t) => A.sens === t, 'sens')}</div>
      <label class="campo">Anotação<textarea data-c="nota" rows="1" placeholder="Ex.: ombro direito incomodou" enterkeyhint="done">${h(A.nota)}</textarea></label></div>
      <div class="pe"><button class="botao amarelo" data-a="salvarTreino">Salvar treino</button><button class="botao texto perigo" data-a="descartar">Descartar treino</button></div>`;
  },
  treinos() {
    const tem = D.treinos.some((t) => t.ex.length), menor = (a, ic, t) => `<button class="botao menor" data-a="${a}">${svg(ic, 20, 2.1)}${t}</button>`;
    return `${barra('Meus treinos')}<div class="tela" style="gap:14px"><div class="bloco" style="gap:10px"><button class="botao vazado" data-a="novoTreino">${svg(I.mais, 22, 2.6)}Novo treino</button><div class="doisBotoes">${menor('treinoPronto', I.recebe, 'Treino pronto')}${tem ? menor('compartilhar', I.envia, 'Compartilhar') : ''}</div></div>
      ${D.treinos.map((t, i) => cartaoTreino(t, i, 'ir:ver')).join('') || '<p class="sub">Você ainda não montou nenhum treino.</p>'}</div>`;
  },
  // Só para olhar: nada aqui muda o treino. O lápis abre a edição.
  ver(p) {
    const t = treino(p.id), ex = t.ex.map((i) => exT(t, i));
    return topo('Meus treinos', lapis('editar:' + t.id)) + `<div class="tela" style="gap:16px"><div class="tituloLetra"><span class="r">${h(letras()[t.id])}</span><div><h1>${h(t.nome)}</h1><span class="sub">${nomesDias(t.dias)}${ex.length ? `, cerca de ${duracao(t, ex)} min` : ''}</span></div></div>
      ${ex.length ? `<div class="bloco" style="gap:8px">${titExs(ex.length)}<div class="cartao">${ex.map((e) => `<button class="linha fotoex" data-a="verNoTreino:${t.id}:${e.id}">${mini(e.foto) || `<span class="mini semfoto">${svg(I[e.equip], 28, 1.8)}</span>`}<span>${h(e.nome)}<small>${metaDesc(e)}</small></span>${svg(I.seta)}</button>`).join('')}</div></div><button class="botao texto" data-a="compartilhar:${t.id}">${svg(I.envia, 20, 2.2)}Compartilhar treino</button>` : '<p class="sub">Nenhum exercício ainda. Toque no lápis para adicionar.</p>'}</div>`;
  },
  verEx(p) {
    const e = D.exercicios[p.id], m = mini(e.foto, true), hist = D.sessoes.filter((s) => s.ex.some((x) => x.exId === e.id && x.series.length)).reverse();
    const t = p.t && treino(p.t), et = t && t.ex.includes(e.id) ? exT(t, e.id) : null, outros = treinosDe(e.id).filter((q) => !et || q !== t), nt = treinosDe(e.id).length;
    return topo('Voltar', lapis('editarEx:' + e.id)) + `<div class="tela" style="gap:16px"><div class="bloco" style="gap:4px"><h1 style="font-size:${e.nome.length > 60 ? 24 : e.nome.length > 32 ? 30 : 38}px">${h(e.nome)}</h1><span class="sub">${e.musculo}, ${e.equip.toLowerCase()}</span><span class="sub">${nt ? `Em ${plural(nt, 'treino', 'treinos')}` : 'Em nenhum treino'}</span></div>
      ${m ? `<div class="grande">${m}</div>` : ''}${e.obs ? `<div class="cartao" style="padding:14px 16px">${h(e.obs)}</div>` : ''}
      ${!et ? '' : `<div class="bloco" style="gap:8px"><div class="comAcao"><h2>Séries neste treino</h2><button data-a="mudarSeries:${t.id}:${e.id}">Mudar</button></div><div class="cartao">${seriesDe(et).map((s, i) => `<div class="linha sr parado"><i class="c">${i + 1}</i><span>${et.lista ? TIPOS[s.tipo] : 'Série ' + (i + 1)}<small>${frase(textoDesc(s.descanso, true))}</small></span><b class="c">${repsTxt(s)}${s.reps ? ' reps' : ''}</b></div>`).join('')}</div></div>`}
      ${outros.length ? `<div class="bloco" style="gap:8px"><h2>${et ? 'Nos outros treinos' : 'Séries em cada treino'}</h2><div class="cartao">${outros.map((q) => linha(`mudarSeries:${q.id}:${e.id}`, q.nome, metaDesc(exT(q, e.id)), svg(I.lapis, 20, 2))).join('')}</div></div>` : ''}
      ${hist.length ? `<div class="bloco" style="gap:8px"><h2>Evolução da carga</h2>${grafico(e.id)}</div><div class="bloco" style="gap:8px"><h2>Últimos treinos</h2><div class="cartao">${hist.slice(0, 5).map((s) => { const x = s.ex.find((q) => q.exId === e.id); return linha('ir:sessao:' + s.id, curta(s.ini) + ', ' + s.nome, textoSeries(x.series, x.equip) + (x.nota ? '. ' + x.nota : '')); }).join('')}</div></div>` : ''}<div>${Object.keys(D.exercicios).length > 1 ? `<button class="botao texto" data-a="ir:juntar:${e.id}">Juntar com outro exercício</button>` : ''}<button class="botao texto perigo" data-a="excluirEx:${e.id}">Excluir exercício</button></div></div>`;
  },
  // Mesmo visual da tela de ver, com tudo editável no lugar
  editar() {
    const r = rasc, mudou = tela.qtd !== undefined && tela.qtd !== r.ex.length; tela.qtd = r.ex.length;
    return topo('Voltar') + `<div class="tela" style="gap:16px"><div class="tituloLetra edita"><input class="r" data-c="letraTreino" aria-label="Letra do treino" value="${h(r.letra || '')}" placeholder="${h(letraLivre())}" maxlength="2" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><div><textarea data-c="nomeTreino" aria-label="Nome do treino" rows="1" placeholder="Nome do treino" autocomplete="off" enterkeyhint="done">${h(r.nome)}</textarea></div></div>
      <span class="sub" style="margin-top:-6px">Toque na letra ou no nome para mudar. Sem letra, o app escolhe pela ordem da semana.</span>
      <div class="bloco" style="gap:8px"><h2>Dias da semana</h2>${opcoes(7, DIAS, (_, i) => r.dias.includes(i), 'dia')}</div>
      <div class="bloco" style="gap:8px">${titExs(r.ex.length, mudou)}${r.ex.length ? `<div class="cartao" id="ordem">${r.ex.map((id, i) => { const e = exT(r, id); return `<div class="ordem"><button class="alca" data-i="${i}" aria-label="Mudar a posição de ${h(e.nome)}">${svg('M5 9h14M5 15h14', 22, 2.2)}</button><button class="abreEx" data-a="planoEx:${id}">${mini(e.foto) || `<span class="mini semfoto">${svg(I[e.equip], 26, 1.8)}</span>`}<span>${h(e.nome)}<small>${metaDesc(e)}</small></span></button><button class="tira" data-a="tirar:${i}" aria-label="Tirar ${h(e.nome)}">${svg(I.x, 20, 2.2)}</button></div>`; }).join('')}</div><span class="sub">Toque no exercício para mudar as séries.${r.ex.length > 1 ? ' Segure nas duas linhas e arraste para mudar a ordem.' : ''}</span>` : '<p class="sub">Nenhum exercício ainda.</p>'}
      <button class="botao vazado" data-a="addEx" style="margin-top:4px">${svg(I.mais, 22, 2.6)}Adicionar exercício</button></div>${r.novo ? '' : '<button class="botao texto perigo" data-a="excluirTreino">Excluir treino</button>'}</div>
      <div class="pe"><button class="botao acao" data-a="salvarEdicao">Salvar</button></div>`;
  },
  // Pelo menu: todos os exercícios cadastrados. Com t.pegar: escolher um ou mais para o treino que está sendo montado.
  exercicios(t) {
    const n = Object.keys(D.exercicios).length, sel = (t.sel || []).length;
    const busca = n > 5 ? `<label class="campo"><input data-c="buscaEx" type="search" value="${h(t.q || '')}" placeholder="Buscar, ex.: remada" aria-label="Buscar exercício cadastrado" autocomplete="off" enterkeyhint="search"></label>` : '';
    return t.pegar
      ? topo('Montar treino') + `<div class="tela" style="gap:14px"><div class="bloco" style="gap:4px"><h1>Escolher exercícios</h1><span class="sub">Toque em um ou mais</span></div>${busca}<div class="bloco" id="listaEx">${listaEx()}</div></div>${sel ? `<div class="pe"><button class="botao amarelo" data-a="addSel">Adicionar ${plural(sel, 'exercício', 'exercícios')}</button></div>` : ''}`
      : barra('Exercícios', '', `<button class="noTopo" data-a="ir:imagens">${svg(I.foto, 21, 2)}Imagens</button>`) + `<div class="tela" style="gap:14px"><button class="botao vazado" data-a="novoEx">${svg(I.mais, 22, 2.6)}Cadastrar novo exercício</button>${busca}<div class="bloco" id="listaEx">${listaEx()}</div></div>`;
  },
  exercicio() {
    const r = rascEx;
    return topo('Voltar') + `<div class="tela" style="gap:14px"><div class="bloco" style="gap:8px"><label class="campo">Exercício<textarea class="grande" data-c="nomeEx" rows="1" placeholder="Ex.: Remada curvada" autocomplete="off" enterkeyhint="done">${h(r.nome)}</textarea></label><div id="sug"></div></div>
      <div class="cartao" id="fotoex">${blocoFoto()}</div>
      <div class="bloco" style="gap:8px"><b style="font-weight:600">Músculo</b>${opcoes(4, MUSCULOS, (t) => t === r.musculo, 'musculo')}</div>
      <div class="bloco" style="gap:8px"><b style="font-weight:600">Equipamento</b>${opcoes(4, EQUIP, (t) => t === r.equip, 'equip', true)}</div>
      <span class="sub">As séries, repetições e o descanso você escolhe em cada treino.</span>
      <label class="campo">Observação<textarea data-c="obs" rows="1" placeholder="Ex.: banco na altura 4" enterkeyhint="done">${h(r.obs)}</textarea></label>${r.id ? '<button class="botao texto perigo" data-a="excluirEx">Excluir exercício</button>' : ''}</div>
      <div class="pe"><button class="botao acao" data-a="salvarEx">${tela.pegar && !r.id ? 'Salvar e escolher as séries' : 'Salvar exercício'}</button></div>`;
  },
  // Séries, repetições e descanso de um exercício dentro de um treino
  plano(p) {
    const r = rascEx, m = mini(r.foto), nome = p.t ? treino(p.t).nome : rasc.nome.trim();
    return topo('Voltar') + `<div class="tela" style="gap:16px"><div class="cabPlano">${m || `<span class="mini semfoto">${svg(I[r.equip], 28, 1.8)}</span>`}<div><h1 style="font-size:${r.nome.length > 32 ? 26 : 32}px">${h(r.nome)}</h1><span class="sub">${nome ? 'No treino ' + h(nome) : 'Neste treino'}</span></div></div>
      <div class="bloco" style="gap:8px"><b style="font-weight:600">Séries</b>${opcoes(2, ['Todas iguais', 'Cada uma diferente'], (_, i) => !!i === !!r.lista, 'modoSeries')}
      ${r.lista ? `<div class="cartao">${r.lista.map((s, i) => `<button class="linha sr" data-a="folhaSr:${i}"><i class="c">${i + 1}</i><span>${TIPOS[s.tipo]}<small>${descDe(s.descanso) === null ? 'Descanso livre' : s.descanso ? 'Descanso ' + mmss(s.descanso) : 'Sem descanso'}</small></span><b class="c">${repsTxt(s)}${s.reps ? ' reps' : ''}</b>${svg(I.seta)}</button>`).join('')}</div>${r.lista.length < 20 ? `<button class="botao texto" data-a="maisSr">${svg(I.mais, 22, 2.6)}Adicionar série</button>` : ''}` : `<div class="cartao">${conta2('Séries', 'fs', r.series)}${interruptor('livre', !r.reps && !r.repsMax, 'Repetições livres', 'Sem meta, no feeling')}${!r.reps && !r.repsMax ? '' : `<div class="linha"><span>Repetições<small>Ex.: 8-12 ou só 10</small></span><span class="faixa"><input data-c="repsDe" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="Repetições, de" value="${r.reps ?? ''}"><b>-</b><input data-c="repsAte" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="Repetições, até" value="${r.repsMax ?? ''}"></span></div>`}${chaveDescanso('livreDesc', r.descanso)}${descDe(r.descanso) === null ? '' : conta2('Descanso', 'fd', mmss(r.descanso))}</div>`}</div>
      ${treinosDe(r.id).some((t) => t.id !== (p.t || rasc.id)) ? '<span class="sub">Vale só para este treino. Nos outros, as séries continuam como estão. O histórico do exercício é um só.</span>' : ''}</div>
      <div class="pe"><button class="botao acao" data-a="salvarPlano">${p.t ? 'Salvar séries' : 'Pronto'}</button></div>`;
  },
  juntar(p) {
    const e = D.exercicios[p.id], w = palavras(e.nome), perto = (q) => palavras(q.nome).filter((x) => w.includes(x)).length * 2 + (q.musculo === e.musculo ? 1 : 0) + (q.equip === e.equip ? 1 : 0);
    const l = Object.values(D.exercicios).filter((q) => q.id !== e.id).sort((a, b) => perto(b) - perto(a) || a.nome.localeCompare(b.nome, 'pt'));
    return topo('Voltar') + `<div class="tela" style="gap:16px"><h1 style="font-size:32px">Juntar em qual exercício?</h1><p class="sub">O histórico e os treinos de <b>${h(e.nome)}</b> passam para o exercício que você escolher. Cada treino continua com as suas séries.</p>
      <div class="cartao">${l.map((q) => `<button class="linha fotoex" data-a="juntarEm:${q.id}">${mini(q.foto) || `<span class="mini semfoto">${svg(I[q.equip], 28, 1.8)}</span>`}<span>${h(q.nome)}<small>${q.musculo}, ${q.equip.toLowerCase()}</small></span>${svg(I.seta)}</button>`).join('')}</div></div>`;
  },
  imagens(t) {
    const m = t.m || MUSCULOS[0];
    return topo('Exercícios') + `<div class="tela" style="gap:14px"><h1>Imagens</h1>${opcoes(2, [`Prontas (${CATALOGO.length})`, `Minhas (${minhasFotos().length})`], (_, i) => i === (t.aba || 0), 'abaImagens')}
      ${t.aba ? '' : `<label class="campo"><input data-c="buscaIm" type="search" value="${h(t.q || '')}" placeholder="Buscar, ex.: remada" aria-label="Buscar imagem" autocomplete="off" enterkeyhint="search"></label><div class="fichas">${MUSCULOS.map((x, i) => `<button data-a="musculoIm:${i}" aria-pressed="${!t.q && x === m}">${x}</button>`).join('')}</div>`}<div class="galeria" id="gal">${imagensHtml()}</div></div>`;
  },
  galeria(t) {
    return topo('Voltar') + `<div class="tela" style="gap:14px"><h1>Escolher imagem</h1><label class="campo"><input data-c="busca" type="search" value="${h(t.q || '')}" placeholder="Buscar, ex.: remada" aria-label="Buscar exercício" autocomplete="off" enterkeyhint="search"></label>
      <div class="fichas">${MUSCULOS.map((m, i) => `<button data-a="musculoFoto:${i}" aria-pressed="${!t.q && m === t.m}">${m}</button>`).join('')}</div><div class="galeria" id="gal">${galeriaHtml()}</div></div>`;
  },
  evolucao() {
    if (!D.sessoes.length) return `${barra('Evolução')}<div class="tela"><div class="vazio"><h2>Ainda não tem treino salvo</h2><p class="sub">Depois do primeiro treino, aqui aparecem as suas semanas, o calendário e o histórico.</p></div></div>`;
    const seg = inicioSemana(Date.now()), cont = {}; let temLeve = false;
    D.sessoes.filter((s) => s.ini >= seg).forEach((s) => s.ex.forEach((e) => { cont[e.musculo] = (cont[e.musculo] || 0) + e.series.filter((q) => !leve(q)).length; if (e.series.some(leve)) temLeve = true; }));
    D.treinos.forEach((t) => t.ex.forEach((i) => { cont[D.exercicios[i].musculo] ||= 0; }));
    const mus = MUSCULOS.filter((m) => m in cont), max = Math.max(1, ...mus.map((m) => cont[m])), meses = new Map();
    for (const s of D.sessoes.slice(-(tela.tudo ? 9999 : 8)).reverse()) { const k = nomeMes(s.ini); if (!meses.has(k)) meses.set(k, []); meses.get(k).push(s); }
    return `${barra('Evolução')}<div class="tela">${semanasHtml()}${calendario()}
      <div class="cartao bloco" style="padding:16px"><div><h2>Séries por músculo</h2><span class="sub">Nesta semana${temLeve ? ', sem contar as séries leves' : ''}</span></div>${mus.map((m) => `<div class="musc"><span>${m}</span><span><i style="width:${cont[m] / max * 100}%"></i></span><b>${cont[m]}</b></div>`).join('')}</div>
      ${pesoHtml()}
      <div class="bloco" style="gap:14px"><h2 class="c tituloSec">Histórico</h2>${[...meses].map(([m, l]) => `<div class="bloco" style="gap:8px"><span class="sub">${m}</span>${l.map(cartaoFeito).join('')}</div>`).join('')}${D.sessoes.length > 8 && !tela.tudo ? '<button class="botao texto" data-a="tudo">Ver todos</button>' : ''}</div></div>`;
  },
  // Um treino já feito, com tudo o que foi registrado. Tocar em uma série corrige; a observação também pode ser escrita depois.
  sessao(t) {
    const s = D.sessoes.find((x) => x.id === t.id), de = pilha[pilha.length - 1], hm = (v) => { const q = new Date(v); return q.getHours() + ':' + String(q.getMinutes()).padStart(2, '0'); };
    return topo(de && de.n === 'hoje' ? 'Hoje' : de && de.n === 'evolucao' ? 'Evolução' : 'Voltar') + `<div class="tela" style="gap:16px"><div class="tituloLetra"><span class="r">${h(s.letra || '✓')}</span><div><h1>${h(s.nome)}</h1><span class="sub">${longa(s.ini)}, ${hm(s.ini)} às ${hm(s.fim)}</span></div></div>
      <div class="forte numeros"><div><b>${minutos(s)}</b><span class="sub">${minutos(s) === 1 ? 'minuto' : 'minutos'}</span></div><div><b>${s.ex.length}</b><span class="sub">${s.ex.length === 1 ? 'exercício' : 'exercícios'}</span></div><div><b>${totSeries(s)}</b><span class="sub">${totSeries(s) === 1 ? 'série' : 'séries'}</span></div></div>
      <div class="cartao"><div class="linha"><span>Como foi</span><b style="font-weight:600;color:var(--cinza)">${s.sens || 'Não marcado'}</b></div>${notaHtml(s.nota, 'notaTreino:' + s.id).replace('class="nota', 'class="linhaNota nota')}</div>
      ${s.ex.map((e, i) => { const rk = recorde(e.series, e.exId, s.ini), f = mini((D.exercicios[e.exId] || {}).foto), tp = e.series.some((q) => q.tipo); return `<div class="cartao feito"><div class="cab">${f || `<span class="mini semfoto">${svg(I[e.equip] || I.halter, 26, 1.8)}</span>`}<span><strong>${h(e.nome)}</strong><span class="sub">${h(e.musculo)}, ${plural(e.series.length, 'série', 'séries')}</span></span></div>
        ${e.series.map((q, k) => `<button class="serie" data-a="corrigir:${s.id}:${i}:${k}" aria-label="Série ${k + 1}, tocar para corrigir"><span>Série ${k + 1}${tp ? `<small>${TIPOS[q.tipo || 'normal']}</small>` : ''}</span><b>${valor(q, e)}${k === rk ? SELO : ''}</b><span class="dica">${svg(I.lapis, 16, 2)}</span></button>`).join('')}${notaHtml(e.nota, `notaEx:${s.id}:${i}`).replace('class="nota', 'class="linhaNota nota')}</div>`; }).join('')}
      <button class="botao texto perigo" data-a="excluirSessao:${s.id}">Excluir do histórico</button></div>`;
  },
  perfil() {
    const p = D.perfil, i = idade(p.nasc), f = p.nasc ? faltaAniversario(p.nasc) : 0;
    return `${barra('Perfil')}<div class="tela" style="gap:16px"><button class="eu" data-a="fotoPerfil">${rosto()}<span>${p.foto ? 'Trocar foto' : 'Colocar foto'}</span></button>
      <label class="campo">Nome<input data-c="pNome" value="${h(p.nome)}" placeholder="Seu nome" autocomplete="name" autocapitalize="words" enterkeyhint="done"></label>
      <label class="campo">Data de nascimento<input type="date" data-c="pNasc" value="${h(p.nasc)}" min="1900-01-01" max="${new Date().getFullYear()}-12-31"></label>
      ${i === null ? '' : `<div class="cartao"><div class="linha"><span>Idade<small>${f ? 'Aniversário ' + (f === 1 ? 'amanhã' : 'em ' + f + ' dias') : 'Hoje é seu aniversário. Parabéns!'}</small></span><b class="c" style="font-weight:700;font-size:25px">${plural(i, 'ano', 'anos')}</b></div></div>`}
      <div class="par"><label class="campo">Peso atual (kg)<input data-c="pPeso" inputmode="decimal" autocomplete="off" value="${p.peso ? num(p.peso) : ''}" placeholder="Ex.: 80,5" enterkeyhint="done"></label><label class="campo">Altura (m)<input data-c="pAltura" inputmode="decimal" autocomplete="off" value="${p.altura ? metros(p.altura) : ''}" placeholder="Ex.: 1,75" enterkeyhint="done"></label></div>
      <p class="sub">Salva sozinho e fica só no seu celular.</p></div>`;
  },
  ajustes() {
    const a = D.ajustes, ch = (k, t, sub) => interruptor('chave:' + k, !!a[k], t, sub);
    return `${barra('Ajustes')}<div class="tela">
      <div class="bloco"><h2>Aparência</h2>${opcoes(2, ['Escuro', 'Claro'], (t) => t.toLowerCase() === a.tema, 'tema')}<div class="cartao">${interruptor('abertura', !a.semAbertura, 'Animação ao abrir', 'Aparece só quando o app abre')}</div></div>
      <div class="bloco"><h2>Treino</h2><div class="cartao">${ch('descLivre', 'Descanso livre em tudo', 'Escolho o tempo após cada série')}${ch('som', 'Som do descanso', 'Toca quando o tempo acaba')}${ch('tela', 'Tela acesa', 'Não apaga durante o treino')}</div></div>
      <div class="bloco"><h2>Backup</h2><div class="cartao">${linha('backup', 'Salvar backup', a.backup ? 'Último: ' + curta(a.backup) + ' às ' + new Date(a.backup).getHours() + ':' + String(new Date(a.backup).getMinutes()).padStart(2, '0') : 'Nenhum backup ainda')}${linha('restaurar', 'Restaurar backup', 'Traz os treinos de um arquivo')}</div></div>
      <div class="bloco"><h2>Versão</h2><div class="cartao">${novaVersao ? linha('atualizar', 'Atualizar agora', 'Tem uma versão nova') : linha('procurar', 'Procurar atualização', 'Anilha ' + VERSAO)}</div></div></div>`;
  }
};
const DIAS_L = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];
const horaDe = (t) => { const d = new Date(t); return (inicioDia(t) < inicioDia(Date.now()) ? curta(t) + ' ' : '') + 'às ' + d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
const pronto = (x) => x.feitas.length >= exA(x).series;
const valor = (s, e, vazio = 'feita') => (e.equip === 'Corpo' && !s.kg ? (s.reps ? s.reps + ' reps' : vazio) : num(s.kg) + ' kg' + (s.reps ? ' × ' + s.reps : ''));
// Sem o "kg" quando tem repetições: 60 × 12. Cabe ao lado do último treino.
const valorCurto = (s, e, vazio) => (s.kg && s.reps ? num(s.kg) + ' × ' + s.reps : valor(s, e, vazio));
// Conta o treino até a última série se a pessoa esqueceu de terminar
function fimDe(A) { const t = Math.max(0, ...A.ex.flatMap((e) => e.feitas.map((s) => s.t || 0))); return t && Date.now() - t > 30 * 6e4 ? t : Date.now(); }
function duracao(t, ex) {
  const p = D.sessoes.filter((s) => s.treinoId === t.id).slice(-3); if (p.length) return Math.max(1, Math.round(p.reduce((x, s) => x + s.fim - s.ini, 0) / p.length / 6e4));
  return Math.max(5, Math.round(ex.reduce((x, e) => x + seriesDe(e).reduce((y, s) => y + 45 + (s.descanso ?? 60), 0) + 60, 0) / 300) * 5);
}
// Tela Hoje com outro dia da semana escolhido: o que foi feito nele, ou o que está marcado
function outroDia(i, dow, data, sess) {
  const passou = i < dow, k = Math.abs(i - dow), quando = k === 1 ? (passou ? 'Ontem' : 'Amanhã') : passou ? `Há ${k} dias` : `Daqui a ${k} dias`;
  const marcados = D.treinos.filter((t) => t.ex.length && t.dias.includes(i) && !sess.some((s) => s.treinoId === t.id));
  const cab = (letra, nome, sub) => `<span class="cabeca"><span><span class="sub">${sub}</span><strong>${h(nome)}</strong></span><span class="letrao">${h(letra)}</span></span>`;
  const feitos = sess.map((s) => `<div class="forte feitoHoje">${cab(s.letra || '✓', s.nome, quando + ', treino feito')}<span class="tres"><span><b>${minutos(s)}</b>min</span><span><b>${s.ex.length}</b>${s.ex.length === 1 ? 'exercício' : 'exercícios'}</span><span><b>${totSeries(s)}</b>${totSeries(s) === 1 ? 'série' : 'séries'}</span></span>
    <div class="exHoje">${s.ex.map((e) => `<div><span>${h(e.nome)}</span><b>${plural(e.series.length, 'série', 'séries')}${maior(e.series) ? `<small>até ${num(maior(e.series))} kg</small>` : ''}</b></div>`).join('')}</div><button class="verMais" data-a="ir:sessao:${s.id}">Ver treino completo${svg(I.seta, 18, 2.4)}</button></div>`).join('');
  // Dia que passou e já tem treino feito: não cobra o que ficou marcado
  const plano = passou && sess.length ? '' : marcados.map((t) => { const ex = t.ex.map((q) => exT(t, q)); return `<div class="forte feitoHoje">${cab(letras()[t.id], t.nome, passou ? quando + ', sem registro de treino' : quando)}<span class="sub">${plural(ex.length, 'exercício', 'exercícios')}, cerca de ${duracao(t, ex)} min</span>
    <div class="exHoje">${ex.map((e) => `<div><span>${h(e.nome)}</span><b>${metaCurta(e)}${cargaDe(e) ? `<small>${num(cargaDe(e))} kg</small>` : ''}</b></div>`).join('')}</div>${D.atual ? '' : `<button class="botao claro" data-a="comecar:${t.id}">Fazer este treino hoje</button>`}</div>`; }).join('');
  if (feitos || plano) return [feitos ? 'Treino feito' : passou ? 'Treino não feito' : 'Treino marcado', feitos + plano];
  return [passou ? 'Sem treino' : 'Dia de descanso', `<div class="vazio"><h2>${passou ? 'Nenhum treino nesse dia' : 'Nenhum treino marcado'}</h2><p class="sub">${passou ? `${quando} você não registrou treino, e ${DIAS_L[i]} também não tem treino marcado.` : `${quando} não tem treino. Para marcar, edite um treino e escolha ${DIAS_L[i]}.`}</p></div>`];
}
function cartaoTreino(t, i, a) {
  const u = D.sessoes.filter((s) => s.treinoId === t.id).pop();
  return `<button class="treino" data-a="${a}:${t.id}"><span class="r">${h(letras()[t.id])}</span><span><strong>${h(t.nome)}</strong><span class="sub">${nomesDias(t.dias)}${u ? '<br>Último em ' + curta(u.ini) : ''}</span></span><span class="qtd"><b>${t.ex.length}</b>${t.ex.length === 1 ? 'exercício' : 'exercícios'}</span>${svg(I.seta)}</button>`;
}
function grafico(id) {
  let p = D.sessoes.map((s) => { const e = s.ex.find((x) => x.exId === id && x.series.length); if (!e) return null; const l = e.series.some((q) => !leve(q)) ? e.series.filter((q) => !leve(q)) : e.series; return { t: s.ini, kg: maior(l), reps: Math.max(...l.map((q) => q.reps)), n: l.length }; }).filter(Boolean);
  const semKg = p.every((q) => !q.kg), semReps = semKg && p.every((q) => !q.reps), v = (q) => (semReps ? q.n : semKg ? q.reps : q.kg), un = semReps ? 'séries' : semKg ? 'reps' : 'kg', rec = Math.max(...p.map(v));
  return curva(p, v, un, semReps ? 'Mais séries' : semKg ? 'Mais repetições' : 'Maior carga', rec, 'treino');
}
// Linha com os últimos 10 pontos; serve para a carga de um exercício e para o peso corporal
function curva(p, v, un, titulo, rec, cadaUm) {
  p = p.slice(-10);
  const dif = v(p[p.length - 1]) - v(p[0]);
  const a0 = Math.min(...p.map(v)), b0 = Math.max(...p.map(v)), passo = [1, 2, 5, 10, 20, 50, 100].find((k) => (b0 - a0) / k <= 3) || 200;
  const a = Math.max(0, Math.floor(a0 / passo) * passo - (a0 === b0 ? passo : 0)), b = Math.max(a + passo * 2, Math.ceil(b0 / passo) * passo);
  const y = (k) => 136 - (k - a) / (b - a) * 122, x = (i) => p.length === 1 ? 172 : 46 + i * 256 / (p.length - 1); let g = '';
  for (let k = a; k <= b; k += passo) g += `<line x1="34" x2="312" y1="${y(k)}" y2="${y(k)}" stroke="var(--forte-linha)"/><text x="0" y="${y(k) + 4.5}" fill="#B9C0CA" font-size="13">${num(k)}</text>`;
  const cada = Math.ceil(p.length / 4);
  return `<div class="forte bloco" style="padding:18px 16px 14px"><div class="cabeca" style="align-items:flex-end"><div style="gap:2px"><span class="sub">${titulo}</span><span class="c" style="font-weight:800;font-size:46px;line-height:1;white-space:nowrap">${num(rec)} ${un}</span></div><span style="font-size:15px;font-weight:600;color:#FFC61A;padding-bottom:5px;text-align:right">${p.length > 1 && dif ? `${dif > 0 ? '+' : '−'}${num(Math.abs(dif))} ${un} em ${p.length} ${cadaUm}s` : p.length > 1 ? 'Estável' : 'Primeiro ' + cadaUm}</span></div>
    <svg width="100%" viewBox="0 0 318 172" role="img" aria-label="${titulo}, ${p.length} ${cadaUm}${p.length > 1 ? 's' : ''}: de ${num(v(p[0]))} a ${num(v(p[p.length - 1]))} ${un}">${g}<path d="${p.map((q, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v(q))).join(' ')}" fill="none" stroke="#FFC61A" stroke-width="3.5" class="traco" pathLength="1" stroke-linejoin="round" stroke-linecap="round"/>${p.map((q, i) => `<circle cx="${x(i)}" cy="${y(v(q))}" r="4.5" fill="var(--forte)" stroke="#FFC61A" stroke-width="3"/>${(p.length - 1 - i) % cada === 0 ? `<text x="${x(i)}" y="168" fill="#B9C0CA" font-size="13" text-anchor="middle">${new Date(q.t).getDate()}/${new Date(q.t).getMonth() + 1}</text>` : ''}`).join('')}</svg></div>`;
}

const nomeMes = (t) => frase(new Date(t).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }));
const milhar = (v) => Math.round(v).toLocaleString('pt-BR');
// Halter é marcado por mão, então conta duas vezes na carga total
const cargaTotal = (s) => s.ex.reduce((x, e) => x + e.series.reduce((y, q) => y + q.kg * q.reps * (e.equip === 'Halter' ? 2 : 1), 0), 0);
const MEDIDAS = { Treinos: { v: (l) => l.length, un: (n) => (n === 1 ? 'treino' : 'treinos') }, Séries: { v: (l) => l.reduce((x, s) => x + s.ex.reduce((y, e) => y + e.series.filter((q) => !leve(q)).length, 0), 0), un: (n) => (n === 1 ? 'série' : 'séries') }, Carga: { v: (l) => l.reduce((x, s) => x + cargaTotal(s), 0), un: () => 'kg' } };
function semanasHtml() {
  const M = MEDIDAS[medidaSem], seg = inicioSemana(Date.now()), l = Array.from({ length: 6 }, (_, k) => { const a = new Date(seg); a.setDate(a.getDate() - (5 - k) * 7); const b = new Date(a); b.setDate(b.getDate() + 7); return { a, v: M.v(D.sessoes.filter((s) => s.ini >= a && s.ini < b)) }; });
  const max = Math.max(1, ...l.map((q) => q.v)), hj = l[5].v, ant = l[4].v, curto = (v) => (v >= 10000 ? num(Math.round(v / 100) / 10) + ' mil' : milhar(v));
  return `<div class="forte bloco semanas"><div class="cabeca" style="align-items:flex-end"><div style="gap:2px"><span class="sub">Nesta semana</span><span class="c grandao">${milhar(hj)} ${M.un(hj)}</span></div><span class="ant">Semana passada<b>${milhar(ant)}</b></span></div>
    <div class="colunas" role="img" aria-label="${medidaSem} por semana: ${l.map((q) => curta(q.a) + ', ' + milhar(q.v)).join('; ')}">${l.map((q, k) => `<div${k === 5 ? ' class="atual"' : ''}><b>${q.v ? curto(q.v) : ''}</b><i style="height:${q.v ? Math.max(6, q.v / max * 92) : 3}px"></i><span>${q.a.getDate()}/${q.a.getMonth() + 1}</span></div>`).join('')}</div>
    ${opcoes(3, Object.keys(MEDIDAS), (t) => t === medidaSem, 'medidaSem')}${medidaSem === 'Carga' ? '<span class="sub">Carga × repetições. Séries sem repetições anotadas não entram.</span>' : medidaSem === 'Séries' ? '<span class="sub">Sem contar aquecimento, reconhecimento e feeder.</span>' : ''}</div>`;
}
function calendario() {
  const hj = new Date(), p = new Date(hj.getFullYear(), hj.getMonth() + mesCal, 1), n = new Date(p.getFullYear(), p.getMonth() + 1, 0).getDate(), por = {}; let feitos = 0;
  D.sessoes.forEach((s) => { const q = new Date(s.ini); if (q.getFullYear() === p.getFullYear() && q.getMonth() === p.getMonth()) { (por[q.getDate()] ||= []).push(s); feitos++; } });
  const dias = Array.from({ length: n }, (_, k) => { const s = por[k + 1], eh = !mesCal && hj.getDate() === k + 1; return s ? `<button class="cd feito${eh ? ' eh' : ''}" data-a="diaCal:${k + 1}" aria-label="Dia ${k + 1}, treinou ${h(s.map((q) => q.nome).join(' e '))}"><small>${k + 1}</small><b>${h(s[s.length - 1].letra || '✓')}</b></button>` : `<span class="cd${eh ? ' eh' : ''}"><small>${k + 1}</small><b></b></span>`; }).join('');
  return `<div class="cartao calendario"><div class="cabCal"><button class="icone" data-a="mesCal:-1" aria-label="Mês anterior">${svg(I.volta)}</button><span><strong>${nomeMes(p)}</strong><span class="sub">${feitos ? plural(feitos, 'treino', 'treinos') : 'Nenhum treino'}</span></span><button class="icone" data-a="mesCal:1" aria-label="Próximo mês"${mesCal < 0 ? '' : ' disabled'}>${svg(I.seta)}</button></div>
    <div class="grade">${DIAS.map((q) => `<span class="ds">${q}</span>`).join('')}${'<span></span>'.repeat(diaSemana(p))}${dias}</div></div>`;
}
function pesoHtml() {
  if (!D.pesos.length) return `<div class="cartao">${linha('raiz:perfil', 'Peso corporal', 'Coloque seu peso no Perfil para acompanhar aqui')}</div>`;
  const u = D.pesos[D.pesos.length - 1];
  return `<div class="bloco" style="gap:8px">${D.pesos.length > 1 ? curva(D.pesos, (q) => q.kg, 'kg', 'Peso corporal', u.kg, 'registro') : `<div class="cartao">${linha('raiz:perfil', 'Peso corporal: ' + num(u.kg) + ' kg', 'Mude o peso no Perfil para ver a evolução')}</div>`}</div>`;
}

// Toda série começa zerada: nada é preenchido pelo último treino nem pela meta, para só ficar o que foi feito de verdade
function preparar(x) { x.kg = 0; x.reps = 0; }
// Série de agora na lista: a meta enquanto nada foi preenchido, depois o que está nos campos
function agoraTxt(x) {
  const e = exA(x), q = seriesDe(e)[x.feitas.length];
  return x.kg || x.reps ? (ultima(e.id) ? valorCurto : valor)(x, e, 'livre') : q ? repsTxt(q) + (q.reps ? ' reps' : '') : '–';
}
function arrumarLista() { if (rascEx && rascEx.lista) { rascEx.lista = rascEx.lista.map((s) => ({ ...s, ...faixa(s.reps, s.repsMax) })); rascEx.series = rascEx.lista.length; } }
function folhaSr() {
  const i = srEd, l = rascEx.lista, s = l[i], f = $('#folha>div'), ks = Object.keys(TIPOS);
  const html = `<h2>Série ${i + 1}</h2>${opcoes(2, Object.values(TIPOS), (_, k) => ks[k] === s.tipo, 'tipoSr')}
    <div class="cartao">${interruptor('livreSr', !s.reps && !s.repsMax, MAXIMO.includes(s.tipo) ? 'Máximo de repetições' : 'Repetições livres', MAXIMO.includes(s.tipo) ? 'Vai até onde der' : 'Sem meta, no feeling')}${!s.reps && !s.repsMax ? '' : `<div class="linha"><span>Repetições<small>Ex.: 8-12 ou só 10</small></span><span class="faixa"><input data-c="srDe" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="Repetições, de" value="${h(s.reps ?? '')}"><b>-</b><input data-c="srAte" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="Repetições, até" value="${h(s.repsMax ?? '')}"></span></div>`}${chaveDescanso('livreDescSr', s.descanso)}${descDe(s.descanso) === null ? '' : conta2('Descanso', 'sd', mmss(s.descanso))}</div>
    <div class="opcoes" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button data-a="moverSr:-1"${i ? '' : ' disabled'}>${svg(I.cima)}Subir</button><button data-a="moverSr:1"${i < l.length - 1 ? '' : ' disabled'}>${svg(I.baixo)}Descer</button><button data-a="copiarSr"${l.length < 20 ? '' : ' disabled'}>${svg(I.copia)}Duplicar</button></div>
    <button class="botao acao" data-a="fecha">Pronto</button>${l.length > 1 ? '<button class="botao texto perigo" data-a="tirarSr">Tirar esta série</button>' : ''}`;
  if (f) f.innerHTML = html; else folha(html);
}

const letraLivre = () => letras(porDia([...D.treinos.filter((t) => t.id !== rasc.id), { ...rasc, letra: '' }]))[rasc.id];

// ---------- ações ----------
function comecar(id) {
  const t = treino(id); refAqui = false;
  D.atual = { treinoId: id, plano: Object.fromEntries(t.ex.map((i) => [i, soPlano(planoEm(t, i))])), letra: letras()[id], nome: t.nome, ini: Date.now(), i: 0, descFim: 0, descTot: 0, descEsc: 0, descUlt: 0, sens: '', nota: '', ex: t.ex.map((i) => ({ exId: i, kg: 0, reps: 0, feitas: [] })) };
  salvar(); pilha = [{ n: 'hoje' }]; tela = { n: 'treino' }; desenhar('vai');
}
const ACOES = {
  raiz: (n) => raiz(n), ir: (n, id) => ir(n, { id }), voltar, fecha: fechar, sumirAviso, confirma() { const f = aoConfirmar; fechar(); f && f(); },
  continuar: () => ir('treino'),
  comecar(id) { if (tela.n === 'hoje') delete tela.dia; if (D.atual) return ir('treino'); comecar(id); },
  // Troca o dia na tela Hoje: a marca corre até ele e o conteúdo entra do lado de onde o dia vem
  verDia(i) {
    i = +i; const m = $('.marcaDia'), de = m.offsetLeft, antes = [...document.querySelectorAll('.semana button')].findIndex((b) => b.ariaPressed === 'true' || b.getAttribute('aria-pressed') === 'true'); if (i === antes) return;
    const a = inicioSemana(Date.now()); a.setDate(a.getDate() + i); tela.dia = +a; desenhar(); const foco = document.querySelectorAll('.semana button')[i]; foco.focus({ preventScroll: true }); if (semAnim.matches) return;
    const n = $('.marcaDia'), o = { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' }, lado = i > antes ? 26 : -26; n.animate([{ transform: `translateX(calc(-50% + ${de - n.offsetLeft}px))` }, { transform: 'translateX(-50%)' }], o);
    document.querySelectorAll('.tela>h1,.semana~*').forEach((e, k) => e.animate([{ opacity: 0, transform: `translateX(${lado}px)` }, { opacity: 1, transform: 'none' }], { ...o, delay: Math.min(k, 3) * 35, fill: 'backwards' }));
  },
  exercicio(i) { D.atual.i = +i; salvar(); ir('exec'); },
  verRef(i) { if (refAqui === !!+i) return; refAqui = !!+i; desenhar(); $('.compara').classList.add(refAqui ? 'refAqui' : 'refUlt'); }, verNoTreino(t, id) { ir('verEx', { id, t }); },
  extra() { tela.extra = true; desenhar(); },
  concluir(sem) {
    const A = D.atual, x = A.ex[A.i], e = exA(x);
    // Uma pergunta só, mesmo quando falta mais de uma coisa; sempre dá para concluir zerado
    const semKg = !x.kg && e.equip !== 'Corpo', barra = e.equip === 'Barra';
    if (!sem && (semKg || !x.reps)) return confirmar(
      semKg && !x.reps ? 'Concluir sem preencher?' : semKg ? (barra ? 'Só com a barra?' : 'Concluir sem carga?') : 'Concluir sem repetições?',
      semKg && !x.reps ? 'Você ainda não colocou a carga nem as repetições desta série.' : semKg ? (barra ? 'Você não colocou anilhas nesta série.' : 'Você ainda não colocou o peso desta série.') : 'Você ainda não colocou as repetições desta série.',
      semKg && !x.reps ? 'Concluir zerado' : semKg ? (barra ? 'Concluir só com a barra' : 'Concluir sem carga') : 'Concluir sem repetições', () => ACOES.concluir(true), false, 'Voltar');
    const pl = seriesDe(e), s = pl[x.feitas.length], desc = (s || pl[pl.length - 1]).descanso;
    x.feitas.push({ kg: x.kg, reps: x.reps, t: Date.now(), ...(s && s.tipo !== 'normal' ? { tipo: s.tipo } : {}) }); tela.extra = false; preparar(x);
    const acabou = A.ex.every(pronto);
    const livre = descDe(desc) === null; A.descEsc = livre && !acabou ? Date.now() : 0; A.descTot = acabou || livre ? 0 : desc; A.descFim = A.descTot ? Date.now() + desc * 1000 : 0; tocou = false; gravar();
    const tq = document.querySelectorAll('#app .tique'); if (tq.length) tq[tq.length - 1].classList.add('surge'); const ds = $('.descanso'); if (ds) ds.classList.add('surge');
  },
  mais30() { const A = D.atual; A.descFim = Math.max(Date.now(), A.descFim) + 30000; A.descTot = Math.max(A.descTot, (A.descFim - Date.now()) / 1000); tocou = false; gravar(); },
  pular() { D.atual.descFim = D.atual.descEsc = 0; gravar(); },
  minimizar() { D.atual.descMini = true; gravar(); },
  ampliar() { const A = D.atual; if (A.descFim && A.descFim <= Date.now()) return; delete A.descMini; gDaBarra = true; gravar(); },
  descTravado() { avisar('Está ligado em Ajustes, Descanso livre em tudo'); },
  outroTempo() {
    const s = D.ajustes.descOutro || D.atual.descUlt || 60, campo = (id, n, v) => `<label><input id="${id}" data-c="tempo" inputmode="numeric" autocomplete="off" maxlength="2" value="${v}">${n}</label>`;
    folha(`<h2>Quanto tempo de descanso?</h2><div class="cartao tempo">${campo('tMin', 'min', Math.floor(s / 60))}<b>:</b>${campo('tSeg', 'seg', String(s % 60).padStart(2, '0'))}</div><button class="botao amarelo" data-a="comecarDescanso">Começar descanso</button><button class="botao texto" data-a="fecha">Cancelar</button>`);
  },
  comecarDescanso() { const v = (id) => Math.max(0, parseInt($(id).value, 10) || 0), s = v('#tMin') * 60 + v('#tSeg'); if (!s) return avisar('Coloque o tempo de descanso'); D.ajustes.descOutro = s; fechar(); ACOES.descansar(s); },
  descansar(s) { const A = D.atual; A.descEsc = 0; A.descTot = A.descUlt = +s; A.descFim = Date.now() + s * 1000; tocou = false; gravar(); $('.descanso').classList.add('surge'); },
  editarSerie(k) {
    const x = D.atual.ex[D.atual.i], s = x.feitas[k], e = D.exercicios[x.exId]; serieEd = { l: x.feitas, k: +k, kg: s.kg, reps: s.reps, equip: e.equip }; folhaSerie();
  },
  // Série de um treino já salvo
  corrigir(id, i, k) { const e = D.sessoes.find((s) => s.id === id).ex[i], q = e.series[k]; serieEd = { l: e.series, feito: id, i: +i, k: +k, kg: q.kg, reps: q.reps, equip: e.equip }; folhaSerie(); },
  salvarSerie() { Object.assign(serieEd.l[serieEd.k], { kg: serieEd.kg, reps: serieEd.reps }); fechar(); gravar(); if (serieEd.feito) avisar('Série corrigida'); },
  tirarSerie() {
    const { l, k, feito, i } = serieEd;
    if (feito) { const s = D.sessoes.find((x) => x.id === feito); if (totSeries(s) === 1) return avisar('É a única série. Use Excluir do histórico'); l.splice(k, 1); if (!l.length) s.ex.splice(i, 1); } else { l.splice(k, 1); preparar(D.atual.ex[D.atual.i]); }
    fechar(); gravar();
  },
  notaAgora() { const x = D.atual.ex[D.atual.i]; folhaNota(D.exercicios[x.exId].nome, x.nota, 'Ex.: fiz com halter, não na polia', (v) => { if (v) x.nota = v; else delete x.nota; }); },
  notaEx(id, i) { const e = D.sessoes.find((s) => s.id === id).ex[i]; folhaNota(e.nome, e.nota, 'Ex.: fiz com halter, não na polia', (v) => { if (v) e.nota = v; else delete e.nota; }); },
  notaTreino(id) { const s = D.sessoes.find((x) => x.id === id); folhaNota('Observação do treino', s.nota, 'Ex.: ombro direito incomodou', (v) => { s.nota = v; }); },
  salvarNota() { const f = aoAnotar, v = $('#tNota').value.trim(); fechar(); f(v); gravar(); avisar(v ? 'Observação salva' : 'Sem observação'); },
  medidaSem(i) { medidaSem = Object.keys(MEDIDAS)[i]; desenhar(); $('#app').dataset.anim = 'grafico'; }, mesCal(d) { mesCal = Math.min(0, mesCal + +d); desenhar(); },
  diaCal(d) {
    const hj = new Date(), p = new Date(hj.getFullYear(), hj.getMonth() + mesCal, +d), l = D.sessoes.filter((s) => inicioDia(s.ini).getTime() === p.getTime());
    if (l.length === 1) return ir('sessao', { id: l[0].id });
    folha(`<h2>${longa(p)}</h2><div class="cartao">${l.map((s) => linha('verSessao:' + s.id, s.nome, minutos(s) + ' min, ' + plural(totSeries(s), 'série', 'séries'))).join('')}</div><button class="botao texto" data-a="fecha">Cancelar</button>`);
  },
  verSessao(id) { fechar(); ir('sessao', { id }); },
  compartilhar(id) { compartilhar(id ? [treino(id)] : D.treinos.filter((t) => t.ex.length)); },
  abertura() { const liga = !!D.ajustes.semAbertura; if (liga) delete D.ajustes.semAbertura; else D.ajustes.semAbertura = true; gravar(); if (liga) abertura(); },
  verFoto() { const e = D.exercicios[D.atual.ex[D.atual.i].exId]; folha(`<h2>${h(e.nome)}</h2><div class="grande">${mini(e.foto, true)}</div><button class="botao acao" data-a="fecha">Fechar</button>`); },
  terminar() {
    const A = D.atual;
    if (!A.ex.some((x) => x.feitas.length)) return confirmar('Nenhuma série feita', 'Se você sair agora, este treino não fica no histórico.', 'Descartar treino', descartar);
    A.descFim = A.descEsc = 0; salvar(); ir('resumo');
  },
  sens(i) { const t = ['Leve', 'Bom', 'Pesado'][i]; D.atual.sens = D.atual.sens === t ? '' : t; gravar(); },
  descartar() { confirmar('Descartar treino?', 'As séries que você registrou hoje serão apagadas.', 'Descartar', descartar); },
  salvarTreino() {
    const A = D.atual;
    D.sessoes.push({ id: novoId(), treinoId: A.treinoId, letra: A.letra, nome: A.nome, ini: A.ini, fim: fimDe(A), sens: A.sens, nota: A.nota.trim(), ex: A.ex.filter((x) => x.feitas.length).map((x) => { const e = D.exercicios[x.exId]; return { exId: x.exId, nome: e.nome, musculo: e.musculo, equip: e.equip, series: x.feitas, ...(x.nota ? { nota: x.nota } : {}) }; }) });
    const guarda = D.atual; D.atual = null;
    if (!salvar()) { D.atual = guarda; D.sessoes.pop(); return avisar('Não consegui salvar. Faça um backup em Ajustes.'); }
    raiz('hoje'); avisar('Treino salvo');
  },
  novoTreino() { rasc = { id: novoId(), novo: true, nome: '', dias: [], ex: [], plano: {} }; ir('editar'); },
  editar(id) { rasc = structuredClone(treino(id)); ir('editar'); },
  dia(i) { i = +i; rasc.dias = rasc.dias.includes(i) ? rasc.dias.filter((d) => d !== i) : [...rasc.dias, i]; desenhar(); },
  mover(i, d) { i = +i; const j = i + +d, l = rasc.ex; if (j >= 0 && j < l.length) { [l[i], l[j]] = [l[j], l[i]]; desenhar(); } },
  async tirar(i) { const ex = rasc.ex, id = ex[+i], l = $('#ordem').children[+i]; await encolher(l); if (tela.n !== 'editar' || rasc.ex !== ex) return; ex.splice(ex.indexOf(id), 1); desenhar(); },
  addEx() {
    const n = Object.keys(D.exercicios).filter((id) => !rasc.ex.includes(id)).length; if (!n) return ACOES.cadastrarNoTreino();
    folha(`<h2>Adicionar exercício</h2><div class="cartao">${linha('escolherEx', 'Escolher já cadastrado', plural(n, 'exercício disponível', 'exercícios disponíveis'))}${linha('cadastrarNoTreino', 'Cadastrar um novo', 'Também fica salvo em Exercícios')}</div><button class="botao texto" data-a="fecha">Cancelar</button>`);
  },
  escolherEx() { fechar(); ir('exercicios', { pegar: true, sel: [] }); },
  cadastrarNoTreino() { if (!$('#folha').hidden) fechar(); novoEx(); tela.pegar = true; },
  pegar(id) { const s = tela.sel, n = s.length; tela.sel = s.includes(id) ? s.filter((i) => i !== id) : [...s, id]; desenhar(); if (!n) $('#app .pe').classList.add('surge'); },
  addSel() { const n = tela.sel.length; porNoRasc(tela.sel); voltar(); avisar((n === 1 ? 'Exercício adicionado' : n + ' exercícios adicionados') + '. Toque para ajustar as séries'); },
  // Séries do exercício dentro do treino que está sendo montado, ou direto em um treino salvo
  planoEx(id) { rascEx = { ...exT(rasc, id), id }; if (rascEx.lista) rascEx.lista = structuredClone(rascEx.lista); ir('plano'); },
  mudarSeries(t, id) { rascEx = structuredClone(exT(treino(t), id)); ir('plano', { t }); },
  salvarPlano() {
    const r = rascEx; arrumarLista(); Object.assign(r, faixa(r.reps, r.repsMax)); const p = soPlano(r), t = tela.t && treino(tela.t);
    if (t) { t.plano[r.id] = p; usarPlano(t, r.id); gravar(false); } else { rasc.plano[r.id] = p; }
    voltar(); avisar(t ? 'Séries salvas' : 'Toque em Salvar para guardar o treino');
  },
  juntarEm(para) {
    const de = tela.id, a = D.exercicios[de], b = D.exercicios[para]; if (D.atual && D.atual.ex.some((x) => x.exId === de || x.exId === para)) return avisar('Termine o treino de agora antes de juntar');
    confirmar('Juntar exercícios?', `O histórico e os treinos de ${a.nome} passam para ${b.nome}, e só ${b.nome} continua cadastrado. Não dá para desfazer.`, 'Juntar', () => {
      juntarExercicios(de, para); gravar(false); guardarFotos(); pilha = pilha.filter((t) => !(['verEx', 'juntar', 'plano'].includes(t.n) && t.id === de)); tela = { n: 'verEx', id: para }; desenhar('vai'); avisar('Exercícios juntados');
    }, false, 'Voltar');
  },
  salvarEdicao() {
    const r = rasc; r.nome = r.nome.trim(); if (!r.nome) { avisar('Dê um nome ao treino'); return $('[data-c=nomeTreino]').focus(); }
    const t = { id: r.id, nome: r.nome, dias: [...r.dias].sort((a, b) => a - b), ex: r.ex, plano: Object.fromEntries(r.ex.map((id) => [id, soPlano(planoEm(r, id))])), ...(limpaLetra(r.letra || '') ? { letra: limpaLetra(r.letra) } : {}) }, i = D.treinos.findIndex((x) => x.id === r.id);
    const antes = D.treinos[i]; if (i < 0) D.treinos.push(t); else D.treinos[i] = t;
    t.ex.forEach((id) => { if (!antes || JSON.stringify((antes.plano || {})[id]) !== JSON.stringify(t.plano[id])) usarPlano(t, id); });
    D.treinos = porDia(D.treinos); const igual = t.letra && D.treinos.find((x) => x.id !== t.id && x.letra === t.letra);
    gravar(false); voltar(); avisar(igual ? `Salvo. ${igual.nome} também usa a letra ${t.letra}` : t.ex.length ? 'Treino salvo' : 'Salvo, mas ainda sem exercícios');
  },
  excluirTreino() { confirmar('Excluir treino?', 'O histórico dos treinos já feitos continua.', 'Excluir', () => { D.treinos = D.treinos.filter((t) => t.id !== rasc.id); gravar(false); while (pilha.length && pilha[pilha.length - 1].n === 'ver') pilha.pop(); voltar(); }); },
  novoEx: () => { const pegar = tela.pegar; if (pegar && tela.sel) { porNoRasc(tela.sel); tela.sel = []; } novoEx(); tela.pegar = pegar; },
  editarEx(id) { rascEx = structuredClone(D.exercicios[id]); ir('exercicio'); },
  musculo(i) { rascEx.musculo = MUSCULOS[i]; desenhar(); }, equip(i) { rascEx.equip = EQUIP[i]; desenhar(); },
  modoSeries(i) { const r = rascEx; if (+i && !r.lista) { Object.assign(r, faixa(r.reps, r.repsMax)); r.lista = r.guardada || seriesDe(r); r.series = r.lista.length; } else if (!+i && r.lista) { r.guardada = r.lista; delete r.lista; } desenhar(); },
  livre() { const r = rascEx, l = !r.reps && !r.repsMax; Object.assign(r, l ? r.antes || { reps: 10, repsMax: null } : { antes: { reps: r.reps, repsMax: r.repsMax }, reps: null, repsMax: null }); desenhar(); },
  livreDesc() { const r = rascEx; if (r.descanso === null) r.descanso = r.descAntes ?? 60; else { r.descAntes = r.descanso; r.descanso = null; } desenhar(); },
  livreDescSr() { const s = rascEx.lista[srEd]; s.descanso = s.descanso === null ? 60 : null; folhaSr(); },
  livreSr() { const s = rascEx.lista[srEd]; Object.assign(s, !s.reps && !s.repsMax ? { reps: 10, repsMax: null } : { reps: null, repsMax: null }); folhaSr(); },
  menu() {
    const p = D.perfil, item = (n, t, i) => `<button data-a="vai:${n}"${tela.n === n ? ' aria-current="page"' : ''}>${svg(I[i], 26, 2.1)}<span>${t}</span></button>`;
    folha(`<button class="icone" data-a="fecha" aria-label="Fechar menu">${svg(I.x, 26, 2.4)}</button><button class="quem" data-a="vai:perfil"${tela.n === 'perfil' ? ' aria-current="page"' : ''}>${rosto()}<span><strong>${h(p.nome.trim() || 'Meu perfil')}</strong><span class="sub">${resumoPerfil() || 'Toque para preencher'}</span></span></button><div class="itens">${MENU.map((m) => item(...m)).join('')}</div><button class="icone engrenagem${novaVersao ? ' ponto' : ''}" data-a="vai:ajustes" aria-label="Ajustes"${tela.n === 'ajustes' ? ' aria-current="page"' : ''}>${svg(I.engrenagem, 24, 1.9)}</button>`, 'lado');
    const pn = $('#folha>div'); pn.tabIndex = -1; pn.focus({ preventScroll: true });
  },
  vai(n) { fechar(); raiz(n); },
  fotoPerfil() { if (!D.perfil.foto) return ACOES.fotoMinha(); folha(`<h2>Foto do perfil</h2>${FOTOS[inteira()] ? '<button class="botao acao" data-a="ajustarRosto">Ajustar enquadramento</button><button class="botao vazado" data-a="fotoMinha">Trocar foto</button>' : '<button class="botao acao" data-a="fotoMinha">Trocar foto</button>'}<button class="botao texto perigo" data-a="semRosto">Tirar a foto</button><button class="botao texto" data-a="fecha">Cancelar</button>`); },
  fotoMinha() { fechar(); alvoFoto = 'perfil'; $('#camera').value = ''; $('#camera').click(); }, ajustarRosto() { abrirCorte(FOTOS[inteira()], D.perfil.corte); }, usarCorte() { usarCorte(); },
  semRosto() { D.perfil.foto = ''; delete D.perfil.corte; fechar(); gravar(); },
  folhaSr(i) { srEd = +i; folhaSr(); }, tipoSr(k) { rascEx.lista[srEd].tipo = Object.keys(TIPOS)[k]; folhaSr(); },
  maisSr() { const l = rascEx.lista; l.push({ ...l[l.length - 1] }); rascEx.series = l.length; desenhar(); },
  copiarSr() { const l = rascEx.lista; l.splice(srEd + 1, 0, { ...l[srEd] }); fechar(); avisar('Série duplicada'); },
  moverSr(d) { const l = rascEx.lista, i = srEd, j = i + +d; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; srEd = j; folhaSr(); },
  tirarSr() { rascEx.lista.splice(srEd, 1); fechar(); },
  abaImagens(i) { tela.aba = +i; desenhar(); $('.tela').scrollTop = 0; $('#gal').classList.add('entraGal'); },
  musculoIm(i) { tela.m = MUSCULOS[i]; tela.q = ''; const s = $('.fichas').scrollLeft; desenhar(); $('.fichas').scrollLeft = s; $('#gal').classList.add('entraGal'); },
  verImagem(t, id) {
    const f = t + ':' + id, c = CATALOGO.find((x) => x.foto === f), uso = usoDaFoto(f).map((e) => e.nome), minha = t === 'm';
    folha(`<h2>${h(c ? c.nome : uso.join(', '))}</h2><div class="grande">${mini(f, true)}</div><p class="sub">${uso.length ? 'Está em: ' + h(uso.join(', ')) : 'Nenhum exercício seu usa esta imagem.'}</p>${minha ? `<button class="botao acao" data-a="trocarMinha:${id}">Trocar por outra foto</button><button class="botao texto perigo" data-a="excluirMinha:${id}">Excluir foto</button><button class="botao texto" data-a="fecha">Fechar</button>` : '<button class="botao acao" data-a="fecha">Fechar</button>'}`);
  },
  trocarMinha(id) { fechar(); alvoFoto = 'm:' + id; $('#camera').value = ''; $('#camera').click(); },
  excluirMinha(id) { confirmar('Excluir foto?', `${usoDaFoto('m:' + id).map((e) => e.nome).join(', ')} fica sem imagem. O exercício e o histórico continuam.`, 'Excluir', () => { usoDaFoto('m:' + id).forEach((e) => { e.foto = ''; }); delete FOTOS[id]; gravar(); noBanco((s) => s.delete(id)).catch(() => {}); avisar('Foto excluída'); }); },
  folhaFoto() { folha(`<h2>Imagem do exercício</h2><div class="cartao">${linha('abrirGaleria', 'Escolher uma pronta', CATALOGO.length + ' exercícios')}${linha('minhaFoto', 'Usar uma foto minha', 'Tirar na hora ou pegar do celular')}</div>${fotoAtual() ? '<button class="botao texto perigo" data-a="semFoto">Tirar a imagem</button>' : ''}<button class="botao texto" data-a="fecha">Cancelar</button>`); },
  abrirGaleria() { fechar(); ir('galeria', { m: rascEx.musculo, q: '' }); }, musculoFoto(i) { tela.m = MUSCULOS[i]; tela.q = ''; const s = $('.fichas').scrollLeft; desenhar(); $('.fichas').scrollLeft = s; },
  usarFoto(i) { const c = CATALOGO[i], r = rascEx; r.foto = c.foto; if (!r.nome.trim()) Object.assign(r, { nome: c.nome, musculo: c.musculo, equip: c.equip }); voltar(); },
  minhaFoto() { fechar(); alvoFoto = 'exercicio'; $('#camera').value = ''; $('#camera').click(); }, semFoto() { rascEx.foto = ''; fechar(); desenhar(); },
  sug(i) { const s = CATALOGO[i]; if ((rascEx.foto || '')[0] === 'm') Object.assign(rascEx, s, { foto: rascEx.foto }); else Object.assign(rascEx, s); document.activeElement.blur(); desenhar(); },
  salvarEx() {
    const r = rascEx; r.nome = r.nome.replace(/\s+/g, ' ').trim(); if (!r.nome) { avisar('Dê um nome ao exercício'); return $('[data-c=nomeEx]').focus(); }
    const igual = Object.values(D.exercicios).find((e) => e.id !== r.id && e.nome.toLowerCase() === r.nome.toLowerCase()); if (igual) return avisar('Já existe um exercício com esse nome');
    const novo = !r.id, pegar = tela.pegar; if (novo) r.id = novoId();
    r.foto = fotoAtual(); arrumarLista(); delete r.guardada; delete r.antes; delete r.descAntes; Object.assign(r, faixa(r.reps, r.repsMax)); D.exercicios[r.id] = structuredClone(r); gravar(false);
    const f = r.foto[0] === 'm' && r.foto.slice(2); if (f) noBanco((s) => s.put(FOTOS[f], f)).catch(() => avisar('Não consegui guardar a foto')); guardarFotos();
    // Cadastrado de dentro do treino: entra nele e já abre as séries
    if (novo && pegar) { porNoRasc([r.id]); while (pilha.length && tela.n !== 'editar') tela = pilha.pop(); ACOES.planoEx(r.id); } else { voltar(); avisar('Exercício salvo'); }
  },
  // Pela lista, pelos detalhes ou pela edição do exercício
  excluirEx(id = rascEx.id) {
    if (D.atual && D.atual.ex.some((x) => x.exId === id)) return avisar('Termine o treino de agora antes de excluir');
    const e = D.exercicios[id], em = treinosDe(id).map((t) => t.nome);
    confirmar('Excluir exercício?', `${e.nome}. ${em.length ? `Ele sai ${em.length > 1 ? 'dos treinos' : 'do treino'} ${em.join(', ').replace(/, ([^,]*)$/, ' e $1')}.` : 'Ele não está em nenhum treino.'} O histórico continua.`, 'Excluir', async () => {
      const linha = tela.n === 'exercicios' && $(`[data-a="excluirEx:${id}"]`);
      delete D.exercicios[id]; D.treinos.forEach((t) => { t.ex = t.ex.filter((i) => i !== id); delete t.plano[id]; }); if (rasc) rasc.ex = rasc.ex.filter((i) => i !== id); gravar(false);
      if (linha) {
        await encolher(linha.parentElement);
        if (tela.n === 'exercicios') desenhar();
      } else { pilha = pilha.filter((t) => t.n !== 'verEx' || t.id !== id); if (tela.n === 'exercicio' && tela.pegar === undefined && !pilha.length) raiz('exercicios'); else voltar(); }
      avisar('Exercício excluído');
    });
  },
  tudo() { tela.tudo = true; desenhar(); },
  excluirSessao(id) { confirmar('Excluir do histórico?', 'Este treino deixa de contar na evolução.', 'Excluir', () => { D.sessoes = D.sessoes.filter((s) => s.id !== id); gravar(false); pilha = pilha.filter((t) => t.n !== 'sessao' || t.id !== id); voltar(); }); },
  tema(i) { D.ajustes.tema = ['escuro', 'claro'][i]; gravar(); }, chave(k) { D.ajustes[k] = !D.ajustes[k]; gravar(); if (k === 'som' && D.ajustes.som) apito(); },
  treinoPronto() { folha(`<h2>Adicionar treino pronto</h2><p class="sub">Copie o código do treino e toque em Colar. Seus treinos e o histórico continuam como estão.</p><button class="botao acao" data-a="colarTreino">Colar código</button><button class="botao texto" data-a="arquivoTreino">Escolher arquivo</button><button class="botao texto" data-a="fecha">Cancelar</button>`); },
  // O iPhone pede para confirmar com um balão "Colar". Se ele negar, dá para colar na mão.
  colarTreino() { let p; try { p = navigator.clipboard.readText(); } catch (e) { return colarNaMao(); } p.then((x) => { if (!receberTreino(x)) avisar('O que foi copiado não é um treino do Anilha'); }).catch(colarNaMao); },
  codigoTreino() { if (!receberTreino($('#codigo').value)) avisar('Esse código não é um treino do Anilha'); },
  arquivoTreino() { fechar(); alvoArquivo = 'treino'; $('#arquivo').value = ''; $('#arquivo').click(); },
  backup, restaurar: () => { alvoArquivo = 'backup'; $('#arquivo').value = ''; $('#arquivo').click(); },
  atualizar() { const w = registro && registro.waiting; if (w) { recarregar = true; w.postMessage('atualizar'); } else location.reload(); },
  async procurar() { if (!registro) return avisar('Abra pelo endereço do app para atualizar'); avisar('Procurando...'); try { await registro.update(); setTimeout(() => { if (!registro.installing && !registro.waiting) avisar('Você já está na última versão'); }, 900); } catch (e) { avisar('Sem internet agora'); } }
};
function novoEx() { rascEx = { nome: '', musculo: 'Peito', equip: 'Barra', series: 3, reps: 10, repsMax: null, descanso: 60, obs: '' }; ir('exercicio'); }
// Exercício entra no treino com as últimas séries usadas nele, em qualquer treino
function porNoRasc(ids) { ids.forEach((id) => { rasc.ex.push(id); rasc.plano[id] = soPlano(D.exercicios[id]); }); }
// Séries mudaram em um treino: viram a sugestão do exercício e, se ele está sendo feito agora, já valem
function usarPlano(t, id) {
  const e = D.exercicios[id], A = D.atual; delete e.lista; Object.assign(e, soPlano(t.plano[id]));
  if (A && A.treinoId === t.id && A.plano[id]) A.plano[id] = soPlano(t.plano[id]);
}
function descartar() { D.atual = null; salvar(); raiz('hoje'); }
let aoAnotar = null;
function folhaNota(titulo, txt, exemplo, fn) {
  aoAnotar = fn; folha(`<h2>${h(titulo)}</h2><label class="campo">Observação<textarea id="tNota" data-c="notaLivre" rows="2" placeholder="${h(exemplo)}" enterkeyhint="done">${h(txt || '')}</textarea></label><button class="botao amarelo" data-a="salvarNota">Salvar observação</button><button class="botao texto" data-a="fecha">Cancelar</button>`);
  crescer(); const c = $('#tNota'); c.focus({ preventScroll: true }); c.setSelectionRange(c.value.length, c.value.length);
}
// Manda o treino como mensagem. Quem recebe copia tudo e cola em Adicionar treino pronto.
async function compartilhar(l) {
  const um = l.length === 1, txt = `${um ? 'Treino ' + l[0].nome.replace(/[{}]/g, '') : 'Meus treinos'} para o app Anilha.\n\n1. Se ainda não tem o app, abra https://vitoriobraga.github.io/anilha/ no navegador e adicione à tela de início.\n2. Copie esta mensagem inteira.\n3. No Anilha, abra Treinos, Treino pronto, Colar código.\n\n${codigoTreinos(l)}`;
  try { if (navigator.share) return await navigator.share({ text: txt }); await navigator.clipboard.writeText(txt); avisar(um ? 'Treino copiado. Agora é só colar na conversa' : 'Treinos copiados. Agora é só colar na conversa'); }
  catch (e) { if (e.name !== 'AbortError') avisar('Não consegui compartilhar'); }
}
let serieEd = null, alvoFoto = 'exercicio', alvoArquivo = 'backup';
function colarNaMao() { folha(`<h2>Cole o código</h2><label class="campo">Segure o dedo no campo e toque em Colar<textarea id="codigo" data-c="codigo" rows="4" style="max-height:170px;overflow:auto" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></label><button class="botao acao" data-a="codigoTreino">Continuar</button><button class="botao texto" data-a="fecha">Cancelar</button>`); }
// Mostra o que vai entrar e só junta depois do sim
function receberTreino(txt) {
  const r = lerTreinos(txt || ''); if (!r) return false;
  const l = r.treinos.map((t) => `${t.nome}: ${plural(t.ex.length, 'exercício', 'exercícios')}, ${plural(t.ex.reduce((x, k) => x + r.exercicios[k].series, 0), 'série', 'séries')}.`).join(' '), ja = r.treinos.find((t) => D.treinos.some((q) => q.nome.trim().toLowerCase() === t.nome.trim().toLowerCase()));
  fechar(); confirmar(r.treinos.length === 1 ? 'Adicionar este treino?' : `Adicionar ${r.treinos.length} treinos?`, l + (ja ? ` Você já tem um treino chamado ${ja.nome}; este entra como outro.` : '') + ' Nada do que está no app será apagado.', 'Adicionar', () => {
    const n = juntarTreinos(r); gravar(false); raiz('treinos'); avisar(n ? (n === 1 ? 'Treino adicionado' : n + ' treinos adicionados') : 'Esse treino já está no app'); guardarFotos();
  }, false); return true;
}
// O que é digitado no perfil. Altura aceita 1,75 ou 175.
const numero = (v) => parseFloat(v.replace(',', '.'));
const PERFIL = {
  pNome: (p, v) => { p.nome = v; }, pNasc: (p, v) => { p.nasc = idade(v) === null ? '' : v; },
  pPeso: (p, v) => { const n = numero(v); p.peso = n >= 20 && n <= 400 ? red(n) : null; },
  pAltura: (p, v) => { let n = numero(v); if (n < 3) n *= 100; p.altura = n >= 80 && n <= 250 ? Math.round(n) : null; }
};
function folhaSerie() { const s = serieEd; const f = $('#folha>div'); const html = `<h2>Corrigir série ${s.k + 1}</h2><div class="cartao">${conta2('Carga', 'sk', num(s.kg) + ' kg')}${conta2('Repetições', 'sr', s.reps || '–')}</div><button class="botao amarelo" data-a="salvarSerie">Salvar</button><button class="botao texto perigo" data-a="tirarSerie">Apagar esta série</button><button class="botao texto" data-a="fecha">Cancelar</button>`; if (f) f.innerHTML = html; else folha(html); }

// Botões de + e -: um toque muda um passo; segurando, repete
const red = (v, min = 0) => Math.max(min, Math.round(v * 100) / 100);
function passo(k, d) {
  const A = D.atual, x = A && A.ex[A.i], r = rascEx;
  switch (k) {
    case 'kg': x.kg = red(x.kg + d * PASSO[D.exercicios[x.exId].equip]); return gravar();
    case 'reps': x.reps = red(x.reps + d); return gravar();
    case 'sk': serieEd.kg = red(serieEd.kg + d * PASSO[serieEd.equip]); return folhaSerie();
    case 'sr': serieEd.reps = red(serieEd.reps + d); return folhaSerie();
    case 'fs': r.series = Math.min(20, red(r.series + d, 1)); break;
    case 'fd': r.descanso = red(r.descanso + d * 15); break;
    case 'sd': r.lista[srEd].descanso = red(r.lista[srEd].descanso + d * 15); return folhaSr();
  }
  desenhar();
}
let rep; const parar = () => { clearTimeout(rep); rep = null; };
let segurou = false;
document.addEventListener('pointerdown', (ev) => {
  som(); const b = ev.target.closest('[data-r]'); if (!b) return; parar(); segurou = false; const [k, d] = b.dataset.r.split(':');
  const y0 = ev.clientY; const vai = () => { segurou = true; passo(k, +d); rep = setTimeout(vai, 110); }; rep = setTimeout(vai, 480); parar.y = y0;
});
document.addEventListener('pointermove', (ev) => { if (rep && Math.abs(ev.clientY - parar.y) > 12) parar(); });
for (const e of ['pointerup', 'pointercancel', 'blur']) window.addEventListener(e, parar);
document.addEventListener('contextmenu', (ev) => { if (ev.target.closest('button')) ev.preventDefault(); });
const estado = (b) => b.getAttribute('aria-checked') ?? b.getAttribute('aria-pressed');
document.addEventListener('click', (ev) => {
  if (ev.target.id === 'folha') return fechar();
  const r = ev.target.closest('[data-r]'); if (r) { if (segurou) { segurou = false; return; } const [k, d] = r.dataset.r.split(':'); return passo(k, +d); }
  segurou = false;
  const b = ev.target.closest('[data-a]'); if (!b) return; const [a, ...p] = b.dataset.a.split(':'), antes = estado(b); ACOES[a](...p);
  if (antes !== null) { const n = [...document.querySelectorAll('#folha [data-a],#app [data-a]')].find((x) => x.dataset.a === b.dataset.a); if (n && estado(n) !== antes) n.classList.add('mudou'); }
});
document.addEventListener('keydown', (ev) => { if (ev.target.matches && ev.target.matches('.alca') && /^Arrow(Up|Down)$/.test(ev.key)) { const i = +ev.target.dataset.i, d = ev.key === 'ArrowUp' ? -1 : 1; ev.preventDefault(); ACOES.mover(i, d); const n = document.querySelectorAll('.alca')[Math.max(0, Math.min(rasc.ex.length - 1, i + d))]; if (n) n.focus(); }
  if (ev.key === 'Escape') { if (!$('#folha').hidden) fechar(); else if (gModo) ACOES.minimizar(); } if (ev.key === 'Enter' && ev.target.matches('input,textarea')) { ev.preventDefault(); ev.target.blur(); } });
document.addEventListener('focusin', (ev) => { if (ev.target.matches('.passo input,.faixa input,.tempo input')) ev.target.select(); });
document.addEventListener('input', (ev) => {
  const c = ev.target.dataset.c, v = ev.target.value; if (!c) return;
  if (ev.target.matches('textarea')) crescer();
  if (c === 'codigo' || c === 'tempo' || c === 'notaLivre') return;
  if (c === 'nota') { D.atual.nota = v; salvar(); } else if (c === 'nomeTreino') rasc.nome = v; else if (c === 'letraTreino') rasc.letra = v; else if (c === 'obs') rascEx.obs = v;
  else if (c === 'nomeEx') { rascEx.nome = v; crescer(); sugerir(v); if (rascEx.foto === undefined) { const n = blocoFoto(), q = $('#fotoex'); if (q.dataset.f !== fotoAtual()) { q.dataset.f = fotoAtual(); q.innerHTML = n; } } }
  else if (c === 'repsDe') rascEx.reps = v; else if (c === 'repsAte') rascEx.repsMax = v;
  else if (c === 'srDe') rascEx.lista[srEd].reps = v; else if (c === 'srAte') rascEx.lista[srEd].repsMax = v;
  else if (c === 'buscaEx') { tela.q = v; $('#listaEx').innerHTML = listaEx(); }
  else if (c === 'buscaIm') { tela.q = v; $('#gal').innerHTML = imagensHtml(); document.querySelectorAll('.fichas button').forEach((b, i) => b.setAttribute('aria-pressed', !v && MUSCULOS[i] === (tela.m || MUSCULOS[0]))); }
  else if (c === 'busca') { tela.q = v; $('#gal').innerHTML = galeriaHtml(); document.querySelectorAll('.fichas button').forEach((b, i) => b.setAttribute('aria-pressed', !v && MUSCULOS[i] === tela.m)); }
  else if (c[0] === 'p' && c in PERFIL) { PERFIL[c](D.perfil, v); salvar(); }
  else {
    const n = v.trim() ? parseFloat(v.replace(',', '.')) : 0, x = D.atual.ex[D.atual.i]; if (!(n >= 0 && n < 2000)) return;
    if (c === 'kg') x.kg = red(n); else x.reps = Math.round(n);
    salvar(); const g = $('#agora'); if (g && !g.parentElement.matches('.depois')) g.textContent = agoraTxt(x);
  }
});
document.addEventListener('change', (ev) => { if (ev.target.dataset.c === 'pPeso') { anotarPeso(D); salvar(); } if (tela.n === 'perfil' && ev.target.matches('#app input')) setTimeout(() => { if (tela.n === 'perfil' && !document.activeElement.matches('#app input:not([type=date])')) desenhar(); }, 120); if (ev.target.matches('.passo input')) setTimeout(() => { if (tela.n === 'exec' && !document.activeElement.matches('.passo input')) desenhar(); }, 120); });
function sugerir(v) {
  const q = semAcento(v.trim()), ja = new Set(Object.values(D.exercicios).map((e) => e.nome.toLowerCase())), p = q.split(/\s+/);
  const l = q.length < 2 ? [] : CATALOGO.map((s, i) => ({ s, i })).filter(({ s }) => p.every((w) => semAcento(s.nome).includes(w)) && !ja.has(s.nome.toLowerCase()) && s.nome.toLowerCase() !== v.trim().toLowerCase()).sort((x, y) => x.s.nome.length - y.s.nome.length).slice(0, 5);
  $('#sug').innerHTML = l.length ? `<div class="cartao">${l.map(({ s, i }) => linha('sug:' + i, s.nome, s.musculo + ', ' + s.equip.toLowerCase(), svg(I.mais))).join('')}</div>` : '';
}

// ---------- menu com o dedo: puxar da borda esquerda abre, empurrar fecha ----------
let dedo = null;
document.addEventListener('touchstart', (ev) => {
  dedo = null; if (ev.touches.length !== 1) return; const f = $('#folha'), t = ev.touches[0], aberto = !f.hidden;
  if (aberto ? f.classList.contains('lado') : t.clientX < 26 && $('#app .topo.raiz')) dedo = { x: t.clientX, y: t.clientY, aberto, ux: t.clientX, ut: ev.timeStamp, v: 0, vai: false };
}, { passive: true });
document.addEventListener('touchmove', (ev) => {
  if (!dedo) return; const t = ev.touches[0], dx = t.clientX - dedo.x, dy = t.clientY - dedo.y;
  if (!dedo.vai) {
    if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { dedo = null; return; }
    if (Math.abs(dx) < 8 || (dedo.aberto ? dx > 0 : dx < 0)) return;
    if (!dedo.aberto) ACOES.menu(); dedo.vai = true; dedo.x = t.clientX; dedo.l = $('#folha>div').offsetWidth; $('#folha').style.animation = $('#folha>div').style.animation = 'none';
  }
  dedo.v = (t.clientX - dedo.ux) / Math.max(1, ev.timeStamp - dedo.ut); dedo.ux = t.clientX; dedo.ut = ev.timeStamp;
  puxar(Math.max(-dedo.l, Math.min(0, t.clientX - dedo.x - (dedo.aberto ? 0 : dedo.l))));
}, { passive: true });
function puxar(x) { dedo.px = x; $('#folha>div').style.transform = `translateX(${x}px)`; $('#folha').style.background = `rgba(0,0,0,${.62 * (1 + x / dedo.l)})`; }
function soltar(ev) {
  const d = dedo; dedo = null; if (!d || !d.vai || $('#folha').hidden) return; const v = ev.timeStamp - d.ut > 90 ? 0 : d.v;
  if (v < -.35 || (v < .35 && d.px < -d.l / 2)) return fechar();
  const f = $('#folha'), p = f.firstElementChild, o = { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }, fundo = f.style.background; f.style.background = p.style.transform = '';
  if (!semAnim.matches) { p.animate([{ transform: `translateX(${d.px}px)` }, { transform: 'translateX(0)' }], o); f.animate([{ background: fundo }, { background: 'rgba(0,0,0,.62)' }], o); }
}
document.addEventListener('touchend', soltar); document.addEventListener('touchcancel', soltar);

// ---------- relógio, descanso, som e tela acesa ----------
let tocou = false, audio = null;
function som() { if (!D.ajustes.som || !D.atual) return; try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state !== 'running') audio.resume(); } catch (e) { /* sem som */ } }
function apito() {
  try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
    [0, .22, .44].forEach((t, i) => { const o = audio.createOscillator(), g = audio.createGain(), q = audio.currentTime + t; o.frequency.value = i === 2 ? 1175 : 880; g.gain.setValueAtTime(.0001, q); g.gain.exponentialRampToValueAtTime(.5, q + .015); g.gain.exponentialRampToValueAtTime(.0001, q + (i === 2 ? .5 : .18)); o.connect(g).connect(audio.destination); o.start(q); o.stop(q + .55); });
  } catch (e) { /* sem som */ }
}
function tique() {
  grande(); const A = D.atual; if (!A) return;
  const r = $('#relogio'); if (r) r.textContent = mmss((Date.now() - A.ini) / 1000);
  if (A.descEsc && !A.descFim) { const s = (Date.now() - A.descEsc) / 1000, p = $('#escolhe'); if (s > 900) { A.descEsc = 0; salvar(); if (p) p.remove(); } else if (p) $('b', p).textContent = mmss(Math.max(0, Math.floor(s))); return; }
  if (!A.descFim) return; const falta = (A.descFim - Date.now()) / 1000, d = $('#desc');
  if (falta <= 0 && !tocou) { tocou = true; if (falta > -3 && document.visibilityState === 'visible') { if (D.ajustes.som) apito(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } }
  if (falta < -20) { A.descFim = 0; salvar(); if (d) d.remove(); return; }
  if (!d) return; d.classList.toggle('fim', falta <= 0);
  $('b', d).textContent = falta > 0 ? mmss(Math.ceil(falta)) : 'acabou'; $('i', d).style.width = Math.max(0, Math.min(100, falta / A.descTot * 100)) + '%';
}
setInterval(tique, 250);
let trava = null, pedindo = false;
async function telaAcesa() {
  const quer = !!D.atual && D.ajustes.tela && ['treino', 'exec'].includes(tela.n) && document.visibilityState === 'visible';
  if (!('wakeLock' in navigator) || pedindo) return;
  if (quer && !trava) { pedindo = true; try { trava = await navigator.wakeLock.request('screen'); trava.addEventListener('release', () => { trava = null; }); } catch (e) { trava = null; } pedindo = false; }
  else if (!quer && trava) { const t = trava; trava = null; t.release().catch(() => {}); }
}
let diaAberto = inicioDia(Date.now()).getTime();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  tique(); telaAcesa(); if (registro) registro.update().catch(() => {});
  const d = inicioDia(Date.now()).getTime(); if (d !== diaAberto) { diaAberto = d; if (tela.n === 'hoje') desenhar(); }
});

// ---------- backup ----------
async function backup() {
  const d = new Date(), nome = `anilha-backup-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
  const arq = new File([JSON.stringify({ ...D, app: 'Anilha', versao: VERSAO, fotos: Object.fromEntries(usadas().filter((k) => FOTOS[k]).map((k) => [k, FOTOS[k]])) })], nome, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [arq] })) await navigator.share({ files: [arq] });
    else { const u = URL.createObjectURL(arq), a = document.createElement('a'); a.href = u; a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
    D.ajustes.backup = Date.now(); gravar(); avisar('Backup pronto');
  } catch (e) { if (e.name !== 'AbortError') avisar('Não consegui salvar o backup'); }
}
$('#arquivo').addEventListener('change', async (ev) => {
  const f = ev.target.files[0]; if (!f) return; let n = null, fts = {}, temPerfil = false;
  const txt = await f.text().catch(() => ''); if (receberTreino(txt)) return;
  try { const x = JSON.parse(txt); n = arrumar(x); temPerfil = !!x.perfil; for (const [k, v] of Object.entries(x.fotos || {})) if (/^\w+$/.test(k) && /^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(v)) fts[k] = v; } catch (e) { /* não é um backup */ }
  if (n && !temPerfil) { n.perfil = D.perfil; n.pesos = D.pesos; for (const f of [D.perfil.foto.slice(2), inteira()]) if (FOTOS[f]) fts[f] = FOTOS[f]; }
  if (alvoArquivo === 'treino') return avisar(n ? 'Esse arquivo é um backup. Use Ajustes, Restaurar backup' : 'Esse arquivo não é um treino do Anilha');
  if (!n) return avisar('Esse arquivo não é um backup do Anilha');
  confirmar('Restaurar este backup?', `Ele tem ${plural(n.treinos.length, 'treino montado', 'treinos montados')} e ${plural(n.sessoes.length, 'treino feito', 'treinos feitos')}. O que está no app agora será trocado por ele.`, 'Restaurar', () => {
    D = n; FOTOS = fts; dadosRuins = false; gravar(false); raiz('hoje'); avisar('Backup restaurado'); guardarFotos();
    noBanco((s) => { for (const k in fts) s.put(fts[k], k); }).catch(() => avisar('Não consegui guardar as fotos do backup'));
  }, false);
});
// ---------- enquadrar a foto do perfil ----------
// x e y = ponto da foto que fica no meio do círculo; z = zoom (1 = o lado menor da foto enche o círculo)
let corte = null;
const ZOOM = 5;
function abrirCorte(url, pos) {
  const im = new Image(); im.onerror = () => avisar('Não consegui abrir essa foto');
  im.onload = () => {
    const L = im.naturalWidth, H = im.naturalHeight, [x, y, z] = pos || [.5, .5, 1];
    folha(`<h2>Ajustar a foto</h2><p class="sub">Arraste para posicionar e use dois dedos para aproximar.</p><div class="corte"><img alt="Sua foto" draggable="false"></div>
      <label class="zoom">${svg(I.menos, 22, 2.4)}<input type="range" min="0" max="100" step="any" aria-label="Zoom da foto">${svg(I.mais, 22, 2.4)}</label>
      <button class="botao acao" data-a="usarCorte">Usar esta foto</button><button class="botao texto" data-a="fecha">Cancelar</button>`);
    const el = $('.corte'), i = el.firstElementChild, r = $('.zoom input'); i.src = url; i.style.width = L + 'px'; i.style.height = H + 'px';
    corte = { url, im, L, H, el, i, r, x: x * L, y: y * H, z: Math.max(1, Math.min(ZOOM, z)), d: new Map() }; pintarCorte();
    r.addEventListener('input', () => { corte.z = ZOOM ** (r.value / 100); prenderCorte(); pintarCorte(); });
    el.addEventListener('pointerdown', (ev) => { ev.preventDefault(); if (corte.d.size > 1) return; try { el.setPointerCapture(ev.pointerId); } catch (e) { /* segue sem */ } corte.d.set(ev.pointerId, [ev.clientX, ev.clientY]); el.classList.add('mexendo'); });
    el.addEventListener('pointermove', moverCorte);
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, (ev) => { if (!corte.d.delete(ev.pointerId) || corte.d.size) return; el.classList.remove('mexendo'); corte.z = Math.max(1, Math.min(ZOOM, corte.z)); prenderCorte(); pintarCorte(); });
    el.addEventListener('gesturestart', (ev) => ev.preventDefault());
  };
  im.src = url;
}
const escalaCorte = () => corte.el.clientWidth / Math.min(corte.L, corte.H) * Math.max(.8, corte.z);
// A foto sempre cobre o círculo inteiro
const limite = (v, tam, meio) => (meio * 2 >= tam ? tam / 2 : Math.max(meio, Math.min(tam - meio, v)));
function prenderCorte() { const c = corte, m = c.el.clientWidth / 2 / escalaCorte(); c.x = limite(c.x, c.L, m); c.y = limite(c.y, c.H, m); }
function pintarCorte() {
  const c = corte, S = c.el.clientWidth, e = escalaCorte(), m = S / 2 / e, mola = (v, t) => { const p = limite(v, t, m); return p + (v - p) * .35; }; // passou da borda: resiste e volta ao soltar
  c.i.style.transform = `translate(${S / 2 - mola(c.x, c.L) * e}px,${S / 2 - mola(c.y, c.H) * e}px) scale(${e})`;
  const v = Math.max(0, Math.min(100, Math.log(c.z) / Math.log(ZOOM) * 100)); c.r.value = v; c.r.style.setProperty('--v', v + '%');
}
function moverCorte(ev) {
  const c = corte, a = c.d.get(ev.pointerId); if (!a) return; const o = [...c.d].find(([k]) => k !== ev.pointerId), n = [ev.clientX, ev.clientY], e = escalaCorte();
  if (!o) { c.x -= (n[0] - a[0]) / e; c.y -= (n[1] - a[1]) / e; } else {
    // Dois dedos: o ponto da foto que estava entre eles continua entre eles
    const q = o[1], r = c.el.getBoundingClientRect(), meio = (p) => [(p[0] + q[0]) / 2 - r.left - r.width / 2, (p[1] + q[1]) / 2 - r.top - r.height / 2], dist = (p) => Math.max(20, Math.hypot(p[0] - q[0], p[1] - q[1])), m0 = meio(a), m1 = meio(n);
    const px = c.x + m0[0] / e, py = c.y + m0[1] / e; c.z = Math.max(.85, Math.min(ZOOM, c.z * dist(n) / dist(a))); const e2 = escalaCorte(); c.x = px - m1[0] / e2; c.y = py - m1[1] / e2;
  }
  c.d.set(ev.pointerId, n); pintarCorte();
}
function usarCorte() {
  const c = corte; c.z = Math.max(1, Math.min(ZOOM, c.z)); prenderCorte(); const lado = Math.min(c.L, c.H) / c.z, t = document.createElement('canvas'); t.width = t.height = 480;
  const g = t.getContext('2d'); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, 480, 480); g.drawImage(c.im, c.x - lado / 2, c.y - lado / 2, lado, lado, 0, 0, 480, 480);
  const id = novoId(); FOTOS[id] = t.toDataURL('image/jpeg', .85); FOTOS[id + '_i'] = c.url; D.perfil.foto = 'm:' + id; D.perfil.corte = [c.x / c.L, c.y / c.H, c.z]; fechar(); gravar();
  noBanco((s) => { s.put(FOTOS[id + '_i'], id + '_i'); return s.put(FOTOS[id], id); }).catch(() => avisar('Não consegui guardar a foto'));
  const r = $('.eu .rosto'); if (r && !semAnim.matches) r.animate([{ transform: 'scale(.82)', opacity: .3 }, { transform: 'scale(1.05)', opacity: 1, offset: .65 }, { transform: 'scale(1)' }], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' });
}
// Foto da pessoa: diminui antes de guardar, para não pesar no aparelho nem no backup
$('#camera').addEventListener('change', (ev) => {
  const f = ev.target.files[0]; if (!f) return; const u = URL.createObjectURL(f), im = new Image();
  im.onload = () => {
    const eu = alvoFoto === 'perfil', L = im.naturalWidth, H = im.naturalHeight, c = document.createElement('canvas');
    const k = Math.min(1, (eu ? 1280 : 900) / Math.max(L, H)); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); if (eu) return abrirCorte(c.toDataURL('image/jpeg', .85)); if (!rascEx && alvoFoto[0] !== 'm') return;
    const id = novoId(); FOTOS[id] = c.toDataURL('image/jpeg', .78);
    if (alvoFoto[0] === 'm') { // troca pela área de imagens: vale para todo exercício que usava a antiga
      const velha = alvoFoto.slice(2); usoDaFoto(alvoFoto).forEach((e) => { e.foto = 'm:' + id; }); gravar(); avisar('Foto trocada');
      noBanco((s) => s.put(FOTOS[id], id)).then(() => { delete FOTOS[velha]; return noBanco((s) => s.delete(velha)); }).catch(() => avisar('Não consegui guardar a foto')); return;
    }
    rascEx.foto = 'm:' + id; desenhar();
  };
  im.onerror = () => { URL.revokeObjectURL(u); avisar('Não consegui abrir essa foto'); }; im.src = u;
});

// ---------- atualização ----------
let registro = null, novaVersao = false, recarregar = false;
if ('serviceWorker' in navigator) {
  const temNova = () => { if (registro.waiting && navigator.serviceWorker.controller) { novaVersao = true; document.querySelectorAll('[data-a=menu],.engrenagem').forEach((b) => b.classList.add('ponto')); if (['hoje', 'ajustes'].includes(tela.n)) desenhar(); } };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (recarregar) location.reload(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => {
    registro = r; temNova();
    r.addEventListener('updatefound', () => { const w = r.installing; w && w.addEventListener('statechange', () => { if (w.state === 'installed') temNova(); }); });
  }).catch(() => {});
}
// ---------- animação ao abrir ----------
// Só quando o app abre. O iPhone às vezes descarta o app em segundo plano e recarrega: com treino em andamento ou saída há menos de 3 minutos, entra direto.
function abertura() {
  if (semAnim.matches || $('#abertura')) return;
  const e = document.createElement('div'); e.id = 'abertura'; e.setAttribute('aria-hidden', 'true');
  e.innerHTML = '<div class="cena"><div class="ferro"><i class="haste"></i><i class="p1 e"></i><i class="p2 e"></i><i class="p1 d"></i><i class="p2 d"></i></div><div class="marca"><span>Anilha</span></div></div>';
  const some = () => { if (!e.classList.contains('vai')) { e.classList.add('vai'); setTimeout(() => e.remove(), 560); } };
  e.addEventListener('pointerdown', some); document.body.append(e); setTimeout(some, 2100);
}
const visto = (v) => { try { if (v) localStorage.setItem('anilha-visto', v); return +localStorage.getItem('anilha-visto') || 0; } catch (e) { return 0; } };
if (!D.ajustes.semAbertura && !D.atual && Date.now() - visto() > 18e4) abertura();
visto(Date.now()); window.addEventListener('pagehide', () => visto(Date.now())); document.addEventListener('visibilitychange', () => visto(Date.now()));

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if (!dadosRuins && D.pesos.length) salvar();
desenhar();
abrirFotos(); setTimeout(guardarFotos, 1500);
