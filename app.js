const $ = (s, r = document) => r.querySelector(s);
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const svg = (d, t = 22, w = 2.2, cor = 'currentColor') => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const I = { menu: 'M4 7h16M4 12h16M4 17h16', perfil: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.5 20.5c.8-3.8 3.8-5.7 7.5-5.7s6.7 1.9 7.5 5.7', foto: 'M4 8h3.5L9 5.5h6L16.5 8H20v11H4zM12 16.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4', copia: 'M8 8h11v11H8zM5 16V5h11', halter: 'M2 12h3M19 12h3M9.5 12h5M5 8v8M9.5 5v14M14.5 5v14M19 8v8', lista: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01', sobe: 'M4 18l5.5-6 4 3.5L20 7M15 7h5v5', seta: 'M9 5l7 7-7 7', volta: 'M15 5l-7 7 7 7', mais: 'M12 5v14M5 12h14', menos: 'M5 12h14', ok: 'M5 12.5l4.5 4.5L19 7', ajustes: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5', x: 'M7 7l10 10M17 7L7 17', cima: 'M6 15l6-6 6 6', baixo: 'M6 9l6 6 6-6', vai: 'M5 12h13M13 6l6 6-6 6',
  Barra: 'M1.5 12h21M6 6v12M18 6v12M3.5 9v6M20.5 9v6', Halter: 'M9 12h6M9 6.5v11M15 6.5v11M5.5 9v6M18.5 9v6', Máquina: 'M5 21V3h14v18M8.5 11h7M8.5 14.5h7M8.5 18h7M12 3v8', Corpo: 'M12 6.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M5 10h14M12 10v6M12 16l-3.5 5.5M12 16l3.5 5.5' };

// ---------- navegação ----------
let tela = { n: 'hoje' }, pilha = [], rasc = null, rascEx = null, evo = null;
function ir(n, p = {}) { pilha.push(tela); tela = { n, ...p }; desenhar('vai'); }
function raiz(n) { pilha = []; tela = { n }; desenhar('raiz'); }
function voltar() { tela = pilha.pop() || { n: 'hoje' }; desenhar('volta'); }
function desenhar(nova) {
  const app = $('#app'), antes = $('.tela', app), y = antes ? antes.scrollTop : 0;
  document.documentElement.dataset.tema = D.ajustes.tema;
  app.dataset.anim = nova || ''; // vai, volta ou raiz: o sentido da animação da tela (app.css)
  app.innerHTML = TELAS[tela.n](tela);
  const t = $('.tela', app);
  if (t) { if (!nova) t.scrollTop = y; }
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
function confirmar(titulo, texto, sim, fn, perigo = true) {
  aoConfirmar = fn;
  folha(`<h2>${h(titulo)}</h2><p class="sub">${h(texto)}</p><button class="botao ${perigo ? 'vazado perigo' : 'amarelo'}" data-a="confirma">${h(sim)}</button><button class="botao texto" data-a="fecha">Cancelar</button>`);
}

// ---------- pedaços ----------
// Telas do menu lateral. Função nova: criar a tela em TELAS e colocar uma linha aqui.
const MENU = [['hoje', 'Hoje', 'halter'], ['treinos', 'Treinos', 'lista'], ['evolucao', 'Evolução', 'sobe'], ['ajustes', 'Ajustes', 'ajustes']];
const barra = (t, sub) => `<div class="topo raiz"><button class="icone" data-a="menu" aria-label="Menu">${svg(I.menu, 26, 2.4)}</button>${sub ? `<span class="sub">${sub}</span>` : `<h1>${h(t)}</h1>`}</div>`;
const rosto = () => { const q = quadros(D.perfil.foto); return `<span class="rosto">${q.length ? `<img src="${q[0]}" alt="">` : svg(I.perfil, 30, 1.9)}</span>`; };
const resumoPerfil = () => { const p = D.perfil, i = idade(p.nasc); return [i === null ? '' : plural(i, 'ano', 'anos'), p.peso ? num(p.peso) + ' kg' : '', p.altura ? metros(p.altura) + ' m' : ''].filter(Boolean).join(', '); };
const metros = (cm) => (cm / 100).toFixed(2).replace('.', ',');
const interruptor = (a, on, t, sub) => `<button class="linha" role="switch" aria-checked="${on}" data-a="${a}"><span>${t}<small>${sub}</small></span><span class="chave"><i></i></span></button>`;
const topo = (t, dir = '') => `<div class="topo"><button class="volta" data-a="voltar">${svg(I.volta)}<span>${h(t)}</span></button>${dir}</div>`;
const linha = (a, t, sub, dir = svg(I.seta)) => `<button class="linha" data-a="${a}"><span>${h(t)}${sub ? `<small>${h(sub)}</small>` : ''}</span>${dir}</button>`;
// Descanso livre no cadastro. Ligado em Ajustes, vale para todos: aqui aparece marcado e travado.
const descDe = (v) => (D.ajustes.descLivre ? null : v);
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
const plano = (e, m = meta) => m(e) + (cargaDe(e) ? `, ${num(cargaDe(e))} kg` : '');
// Descanso livre: depois da série, os tempos ficam à mão; o relógio mostra quanto já passou para quem prefere só olhar
const TEMPOS = [30, 60, 90, 120, 150, 180];
const descansoHtml = () => D.atual && !D.atual.descFim && D.atual.descEsc ? `<div class="descanso escolhe" id="escolhe"><div><span>Descanso<b>${mmss(Math.max(0, Math.floor((Date.now() - D.atual.descEsc) / 1000)))}</b></span><span><button data-a="outroTempo" aria-label="Outro tempo">Outro<em> tempo</em></button><button data-a="pular">Pular</button></span></div><div class="tempos">${TEMPOS.map((s) => `<button data-a="descansar:${s}" aria-label="Descansar ${mmss(s)}"${s === D.atual.descUlt ? ' class="ult"' : ''}>${mmss(s)}</button>`).join('')}</div></div>` : D.atual && D.atual.descFim ? '<div class="descanso" id="desc"><span>Descanso<b></b></span><span><button data-a="mais30">+30 s</button><button data-a="pular">Pular</button></span><i style="width:' + Math.max(0, Math.min(100, (D.atual.descFim - Date.now()) / 10 / D.atual.descTot)) + '%"></i></div>' : '';

// ---------- fotos ----------
// g:nome = foto pronta (dois quadros que se alternam); m:id = foto da pessoa, guardada no aparelho (IndexedDB)
let FOTOS = {};
const quadros = (f) => (!f ? [] : f[0] === 'g' ? [0, 1].map((k) => `fotos/${f.slice(2)}-${k}.webp`) : FOTOS[f.slice(2)] ? [FOTOS[f.slice(2)]] : []);
const mini = (f, mexe) => { const q = quadros(f); return q.length ? `<span class="mini${mexe && q[1] ? ' mexe' : ''}">${(mexe ? q : q.slice(0, 1)).map((u) => `<img src="${u}" alt="" decoding="async"${mexe ? '' : ' loading="lazy"'}>`).join('')}</span>` : ''; };
document.addEventListener('error', (ev) => { const m = ev.target.closest && ev.target.closest('.mini'); if (m) m.classList.add('sem'); }, true);
const banco = () => new Promise((ok, no) => { const r = indexedDB.open('anilha-fotos', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function noBanco(fn) { const b = await banco(); try { return await new Promise((ok, no) => { const t = b.transaction('f', 'readwrite'), r = fn(t.objectStore('f')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }); } finally { b.close(); } }
const usadas = () => [D.perfil, ...Object.values(D.exercicios)].filter((e) => (e.foto || '')[0] === 'm').map((e) => e.foto.slice(2));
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
    let prox = null; for (let k = 1; k <= 7 && !prox; k++) { const p = previsto((dow + k) % 7); if (p >= 0) prox = { t: D.treinos[p], k }; }
    const semana = DIAS.map((d, i) => {
      const s = doDia(i), p = previsto(i), l = s.length ? s[s.length - 1].letra || '✓' : p >= 0 ? h(letras()[D.treinos[p].id]) : '–';
      const c = s.length ? 'feito' : i === dow && p >= 0 ? 'hoje' : p >= 0 && i > dow ? 'falta' : '';
      return `<div>${d}<span class="bola c ${c}" aria-label="${s.length ? 'treinou' : p >= 0 ? 'treino ' + l : 'sem treino'}">${h(l)}</span></div>`;
    }).join('');
    const desenho = `<div class="pecas" style="height:56px;gap:3px" aria-hidden="true"><i style="width:22px;height:8px;background:#8C95A1"></i><i style="width:5px;height:20px;background:#8C95A1"></i><i style="width:13px;height:56px;background:#2F78D0"></i><i style="width:10px;height:42px;background:#24A35A"></i><i style="width:7px;height:28px;background:#F4F5F7"></i><i style="width:16px;height:8px;background:#8C95A1"></i></div>`;
    let titulo, miolo;
    if (A) {
      const f = A.ex.reduce((x, e) => x + e.feitas.length, 0);
      titulo = A.nome;
      miolo = `<div class="forte bloco"><div class="cabeca"><div><h2 class="c" style="font-size:30px;line-height:1">Treino ${h(A.letra)} em andamento</h2><span class="sub">${plural(f, 'série feita', 'séries feitas')}, começou ${horaDe(A.ini)}</span></div>${desenho}</div><button class="botao amarelo" data-a="continuar">Continuar treino</button></div>`;
    } else if (hj) {
      const ex = hj.ex.map((i) => D.exercicios[i]), dur = duracao(hj, ex);
      titulo = hj.nome;
      miolo = `<div class="forte bloco"><div class="cabeca"><div><h2 class="c" style="font-size:30px;line-height:1">Treino ${h(letras()[hj.id])}</h2><span class="sub">${plural(ex.length, 'exercício', 'exercícios')}, cerca de ${dur} min</span></div>${desenho}</div><div>${ex.map((e) => `<div class="linha" style="border-top:1px solid var(--forte-linha)"><span>${h(e.nome)}</span><b>${plano(e, metaCurta)}</b></div>`).join('')}</div><button class="botao amarelo" data-a="comecar:${hj.id}">Começar treino</button></div>`;
    } else if (!D.treinos.some((t) => t.ex.length)) {
      titulo = 'Bora treinar';
      miolo = `<div class="vazio"><h2>Monte seu primeiro treino</h2><p class="sub">Dê um nome, escolha os dias e coloque os exercícios. Depois é só abrir o app no dia e começar.</p><button class="botao amarelo" data-a="${D.treinos.length ? 'raiz:treinos' : 'novoTreino'}">Montar treino</button></div>`;
    } else {
      titulo = feitosHoje.length ? 'Treino feito' : 'Dia de descanso';
      miolo = `<div class="vazio"><h2>${feitosHoje.length ? 'Bom trabalho hoje' : 'Hoje não tem treino marcado'}</h2><p class="sub">${prox ? `Próximo: ${h(prox.t.nome)}, ${prox.k === 1 ? 'amanhã' : prox.k === 7 ? 'daqui a uma semana' : DIAS_L[(dow + prox.k) % 7]}.` : 'Escolha os dias de cada treino para o app avisar aqui.'}</p></div>`;
    }
    const lembra = D.sessoes.length >= 3 && Date.now() - (D.ajustes.backup || D.sessoes[0].ini) > 14 * 864e5;
    return `${barra('', longa(agora))}<div class="tela"><h1>${h(titulo)}</h1>
      ${novaVersao ? '<div class="novidade"><span>Tem uma versão nova do Anilha</span><button data-a="atualizar">Atualizar</button></div>' : ''}
      ${dadosRuins ? '<div class="novidade"><span>Não consegui ler os treinos salvos. Se tiver um backup, restaure em Ajustes.</span></div>' : ''}
      <div class="semana">${semana}</div>${miolo}
      ${!A && D.treinos.some((t) => t.ex.length) ? `<div class="cartao">${linha('ir:escolher', hj ? 'Fazer outro treino' : 'Treinar mesmo assim')}</div>` : ''}
      ${lembra ? '<div class="novidade"><span>Faz tempo que você não salva um backup</span><button data-a="backup">Salvar</button></div>' : ''}</div>`;
  },
  escolher() {
    return topo('Hoje') + `<div class="tela"><h1>Qual treino?</h1>${D.treinos.map((t, i) => t.ex.length ? cartaoTreino(t, i, 'comecar') : '').join('')}</div>`;
  },
  treino() {
    const A = D.atual, tot = A.ex.reduce((x, e) => x + D.exercicios[e.exId].series, 0), f = A.ex.reduce((x, e) => x + e.feitas.length, 0), tudo = A.ex.every(pronto);
    return topo('Hoje', '<span class="relogio" id="relogio" aria-label="Tempo de treino"></span>') + `<div class="tela" style="gap:14px"><div class="bloco" style="gap:4px"><h1>${h(A.nome)}</h1><span class="sub">${f} de ${Math.max(tot, f)} séries feitas. ${tudo ? 'Tudo pronto.' : 'Escolha o exercício.'}</span></div>
      <div class="bloco" style="gap:8px">${A.ex.map((x, i) => { const e = D.exercicios[x.exId], ok = pronto(x), n = x.feitas.length, m = mini(e.foto); return `<button class="item${m ? ' comfoto' : ''}" data-a="exercicio:${i}"><span class="conta ${ok ? 'ok' : n ? 'meio' : ''}">${ok ? svg(I.ok, 24, 3) : n + '/' + e.series}</span><span><strong>${h(e.nome)}</strong><span class="sub">${ok ? 'Feito: ' + h(textoSeries(x.feitas, e.equip)) : meta(e) + (x.kg ? `, ${num(x.kg)} kg` : '')}</span></span>${m || svg(I.seta)}</button>`; }).join('')}</div></div>
      <div class="pe">${descansoHtml()}<button class="botao ${tudo ? 'amarelo' : 'vazado'}" data-a="terminar">Terminar treino</button></div>`;
  },
  exec() {
    const A = D.atual, x = A.ex[A.i], e = D.exercicios[x.exId], f = x.feitas.length, ok = pronto(x), u = ultima(e.id), tot = Math.max(e.series, f + (tela.extra && ok ? 1 : 0)), faz = !ok || tela.extra, pl = seriesDe(e), ag = pl[f], mi = mini(e.foto, true);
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
    let l = '';
    for (let k = 0; k < tot; k++) {
      const s = x.feitas[k], q = pl[k], nome = `<span>Série ${k + 1}${e.lista ? `<small>${q ? TIPOS[q.tipo] : 'Extra'}</small>` : ''}</span>`;
      l += s ? `<button class="serie" data-a="editarSerie:${k}" aria-label="Série ${k + 1} feita, tocar para corrigir">${nome}<b>${valor(s, e)}</b><span class="tique">${svg(I.ok, 16, 3.2, '#fff')}</span></button>`
        : `<div class="serie ${k === f && faz ? '' : 'depois'}">${nome}<b${k === f ? ' id="agora"' : ''}>${k === f && faz ? valor(x, e, 'livre') : repsTxt(q) + (q.reps ? ' reps' : '')}</b></div>`;
    }
    const campo = (k, v, un, n) => `<div class="passo"><button data-r="${k}:-1" aria-label="Diminuir ${n}">${svg(I.menos, 24, 2.6)}</button><label><input data-c="${k}" inputmode="${k === 'kg' ? 'decimal' : 'numeric'}" autocomplete="off" aria-label="${n}" placeholder="${k === 'kg' ? '0' : '–'}" value="${v}">${un}</label><button data-r="${k}:1" aria-label="Aumentar ${n}">${svg(I.mais, 24, 2.6)}</button></div>`;
    const todos = A.ex.every(pronto);
    return topo('Exercícios', '<span class="relogio" id="relogio" aria-label="Tempo de treino"></span>') + `<div class="tela" style="gap:14px"><div class="barras" aria-hidden="true">${A.ex.map((y, k) => `<i class="${pronto(y) ? 'ok' : k === A.i ? 'eu' : ''}"></i>`).join('')}</div>
      <div class="bloco" style="gap:4px"><h1 style="font-size:${e.nome.length > 60 ? 24 : e.nome.length > 32 ? 30 : 38}px">${h(e.nome)}</h1><div class="info"><div><span class="sub">${!e.lista ? 'Meta: ' + meta(e) : ag ? `Agora: ${TIPOS[ag.tipo].toLowerCase()}, ${ag.reps ? repsTxt(ag) + ' reps' : repsTxt(ag) === 'livre' ? 'reps livres' : 'máx. de reps'}` : 'Séries do plano feitas'}</span><span class="sub">${u ? 'Última vez: ' + h(textoSeries(u, e.equip)) : 'Primeira vez neste exercício'}</span>${e.obs ? `<span class="sub">${h(e.obs)}</span>` : ''}</div>${mi ? `<button data-a="verFoto" aria-label="Ver a imagem do exercício">${mi}</button>` : ''}</div></div>
      <div class="forte visual"><div><span class="sub">${dica}</span><div class="c">${aj}</div></div><div aria-hidden="true">${vis}</div></div>
      <div class="dois">${campo('kg', x.kg || e.equip === 'Corpo' ? num(x.kg) : '', e.equip === 'Halter' ? 'kg cada' : e.equip === 'Barra' ? 'kg anilhas' : 'kg', 'carga')}${campo('reps', x.reps || '', 'reps', 'repetições')}</div>
      <div class="cartao${e.lista ? ' tipos' : ''}">${l}</div></div>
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
    return `${barra('Meus treinos')}<div class="tela" style="gap:14px">${D.treinos.map((t, i) => cartaoTreino(t, i, 'editar')).join('') || '<p class="sub">Você ainda não montou nenhum treino.</p>'}
      <button class="botao vazado" data-a="novoTreino">${svg(I.mais, 22, 2.6)}Novo treino</button><div class="cartao">${linha('ir:exercicios', 'Meus exercícios', plural(Object.keys(D.exercicios).length, 'cadastrado', 'cadastrados'))}${linha('treinoPronto', 'Adicionar treino pronto', 'Por código ou arquivo')}</div></div>`;
  },
  editar() {
    const r = rasc;
    return topo('Meus treinos') + `<div class="tela" style="gap:16px"><label class="campo">Nome do treino<textarea class="grande" data-c="nomeTreino" rows="1" placeholder="Ex.: Costas e bíceps" autocomplete="off" enterkeyhint="done">${h(r.nome)}</textarea></label>
      <label class="letra"><span>Letra do treino<small>Em branco, o app escolhe pela ordem da semana</small></span><input data-c="letraTreino" value="${h(r.letra || '')}" placeholder="${h(letraLivre())}" maxlength="2" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></label>
      <div class="bloco" style="gap:8px"><b style="font-weight:600">Dias da semana</b>${opcoes(7, DIAS, (_, i) => r.dias.includes(i), 'dia')}</div>
      ${r.ex.length ? `<div class="cartao">${r.ex.map((id, i) => { const e = D.exercicios[id]; return `<div class="ordem"><button data-a="editarEx:${id}">${h(e.nome)}<small style="display:block;font-weight:500;font-size:14px;color:var(--cinza)">${meta(e)}${e.lista ? '' : ', descanso ' + (descDe(e.descanso) === null ? 'livre' : mmss(e.descanso))}</small></button><button data-a="mover:${i}:-1" aria-label="Subir ${h(e.nome)}"${i ? '' : ' disabled'}>${svg(I.cima)}</button><button data-a="mover:${i}:1" aria-label="Descer ${h(e.nome)}"${i < r.ex.length - 1 ? '' : ' disabled'}>${svg(I.baixo)}</button><button class="perigo" data-a="tirar:${i}" aria-label="Tirar ${h(e.nome)}">${svg(I.x)}</button></div>`; }).join('')}</div>` : '<p class="sub">Nenhum exercício ainda.</p>'}
      <button class="botao texto" data-a="addEx">${svg(I.mais, 22, 2.6)}Adicionar exercício</button>${r.novo ? '' : '<button class="botao texto perigo" data-a="excluirTreino">Excluir treino</button>'}</div>
      <div class="pe"><button class="botao acao" data-a="salvarEdicao">Salvar</button></div>`;
  },
  exercicios(t) {
    const l = Object.values(D.exercicios).filter((e) => !t.pegar || !rasc.ex.includes(e.id)).sort((a, b) => MUSCULOS.indexOf(a.musculo) - MUSCULOS.indexOf(b.musculo) || a.nome.localeCompare(b.nome, 'pt'));
    return topo(t.pegar ? 'Montar treino' : 'Meus treinos') + `<div class="tela" style="gap:14px"><h1>${t.pegar ? 'Adicionar exercício' : 'Meus exercícios'}</h1><button class="botao vazado" data-a="novoEx">${svg(I.mais, 22, 2.6)}Novo exercício</button>
      ${MUSCULOS.map((m) => { const g = l.filter((e) => e.musculo === m); return g.length ? `<div class="bloco" style="gap:8px"><h2>${m}</h2><div class="cartao">${g.map((e) => `<button class="linha fotoex" data-a="${t.pegar ? 'pegar' : 'editarEx'}:${e.id}">${mini(e.foto) || `<span class="mini semfoto">${svg(I[e.equip], 28, 1.8)}</span>`}<span>${h(e.nome)}<small>${plano(e)}</small></span>${svg(t.pegar ? I.mais : I.seta)}</button>`).join('')}</div></div>` : ''; }).join('')}</div>`;
  },
  exercicio() {
    const r = rascEx;
    return topo('Voltar') + `<div class="tela" style="gap:14px"><div class="bloco" style="gap:8px"><label class="campo">Exercício<textarea class="grande" data-c="nomeEx" rows="1" placeholder="Ex.: Remada curvada" autocomplete="off" enterkeyhint="done">${h(r.nome)}</textarea></label><div id="sug"></div></div>
      <div class="cartao" id="fotoex">${blocoFoto()}</div>
      <div class="bloco" style="gap:8px"><b style="font-weight:600">Músculo</b>${opcoes(4, MUSCULOS, (t) => t === r.musculo, 'musculo')}</div>
      <div class="bloco" style="gap:8px"><b style="font-weight:600">Equipamento</b>${opcoes(4, EQUIP, (t) => t === r.equip, 'equip', true)}</div>
      <div class="bloco" style="gap:8px"><b style="font-weight:600">Séries</b>${opcoes(2, ['Todas iguais', 'Cada uma diferente'], (_, i) => !!i === !!r.lista, 'modoSeries')}
      ${r.lista ? `<div class="cartao">${r.lista.map((s, i) => `<button class="linha sr" data-a="folhaSr:${i}"><i class="c">${i + 1}</i><span>${TIPOS[s.tipo]}<small>${descDe(s.descanso) === null ? 'Descanso livre' : s.descanso ? 'Descanso ' + mmss(s.descanso) : 'Sem descanso'}</small></span><b class="c">${repsTxt(s)}${s.reps ? ' reps' : ''}</b>${svg(I.seta)}</button>`).join('')}</div>${r.lista.length < 20 ? `<button class="botao texto" data-a="maisSr">${svg(I.mais, 22, 2.6)}Adicionar série</button>` : ''}` : `<div class="cartao">${conta2('Séries', 'fs', r.series)}${interruptor('livre', !r.reps && !r.repsMax, 'Repetições livres', 'Sem meta, no feeling')}${!r.reps && !r.repsMax ? '' : `<div class="linha"><span>Repetições<small>Ex.: 8-12 ou só 10</small></span><span class="faixa"><input data-c="repsDe" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="Repetições, de" value="${r.reps ?? ''}"><b>-</b><input data-c="repsAte" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="Repetições, até" value="${r.repsMax ?? ''}"></span></div>`}${chaveDescanso('livreDesc', r.descanso)}${descDe(r.descanso) === null ? '' : conta2('Descanso', 'fd', mmss(r.descanso))}</div>`}</div>
      <label class="campo">Observação<textarea data-c="obs" rows="1" placeholder="Ex.: banco na altura 4" enterkeyhint="done">${h(r.obs)}</textarea></label>${r.id ? '<button class="botao texto perigo" data-a="excluirEx">Excluir exercício</button>' : ''}</div>
      <div class="pe"><button class="botao acao" data-a="salvarEx">Salvar exercício</button></div>`;
  },
  galeria(t) {
    return topo('Voltar') + `<div class="tela" style="gap:14px"><h1>Escolher imagem</h1><label class="campo"><input data-c="busca" type="search" value="${h(t.q || '')}" placeholder="Buscar, ex.: remada" aria-label="Buscar exercício" autocomplete="off" enterkeyhint="search"></label>
      <div class="fichas">${MUSCULOS.map((m, i) => `<button data-a="musculoFoto:${i}" aria-pressed="${!t.q && m === t.m}">${m}</button>`).join('')}</div><div class="galeria" id="gal">${galeriaHtml()}</div></div>`;
  },
  evolucao() {
    const vistos = new Map(); for (let i = D.sessoes.length - 1; i >= 0; i--) for (const e of D.sessoes[i].ex) if (!vistos.has(e.exId)) vistos.set(e.exId, D.exercicios[e.exId]?.nome || e.nome);
    if (!vistos.size) return `${barra('Evolução')}<div class="tela"><div class="vazio"><h2>Ainda não tem treino salvo</h2><p class="sub">Depois do primeiro treino, aqui aparecem a carga de cada exercício, as séries da semana e o histórico.</p></div></div>`;
    if (!vistos.has(evo)) evo = [...vistos.keys()][0];
    const seg = inicioSemana(Date.now()), cont = {}; let temLeve = false;
    D.sessoes.filter((s) => s.ini >= seg).forEach((s) => s.ex.forEach((e) => { cont[e.musculo] = (cont[e.musculo] || 0) + e.series.filter((q) => !leve(q)).length; if (e.series.some(leve)) temLeve = true; }));
    D.treinos.forEach((t) => t.ex.forEach((i) => { cont[D.exercicios[i].musculo] ||= 0; }));
    const mus = MUSCULOS.filter((m) => m in cont), max = Math.max(1, ...mus.map((m) => cont[m]));
    return `${barra('Evolução')}<div class="tela" style="gap:14px"><div class="fichas">${[...vistos].map(([id, n]) => `<button data-a="evo:${h(id)}" aria-pressed="${id === evo}">${h(n)}</button>`).join('')}</div>${grafico(evo)}
      <div class="cartao bloco" style="padding:14px 16px 16px"><div><h2>Séries nesta semana</h2>${temLeve ? '<span class="sub">Sem contar aquecimento, reconhecimento e feeder</span>' : ''}</div>${mus.map((m) => `<div class="musc"><span>${m}</span><span><i style="width:${cont[m] / max * 100}%"></i></span><b>${cont[m]}</b></div>`).join('')}</div>
      <div class="bloco" style="gap:8px"><h2>Histórico</h2><div class="cartao">${D.sessoes.slice(-(tela.tudo ? 9999 : 10)).reverse().map((s) => linha('ir:sessao:' + s.id, s.nome, `${curta(s.ini)}, ${Math.max(1, Math.round((s.fim - s.ini) / 6e4))} min, ${plural(s.ex.reduce((x, e) => x + e.series.length, 0), 'série', 'séries')}`)).join('')}</div>${D.sessoes.length > 10 && !tela.tudo ? '<button class="botao texto" data-a="tudo">Ver todos</button>' : ''}</div></div>`;
  },
  sessao(t) {
    const s = D.sessoes.find((x) => x.id === t.id);
    return topo('Evolução') + `<div class="tela" style="gap:14px"><div class="bloco" style="gap:4px"><h1>${h(s.nome)}</h1><span class="sub">${longa(s.ini)}, ${Math.max(1, Math.round((s.fim - s.ini) / 6e4))} min${s.sens ? ', ' + s.sens.toLowerCase() : ''}</span></div>${s.nota ? `<div class="cartao" style="padding:14px 16px">${h(s.nota)}</div>` : ''}
      <div class="cartao">${s.ex.map((e) => `<div class="linha"><span>${h(e.nome)}<small>${h(textoSeries(e.series, e.equip))}</small></span></div>`).join('')}</div><button class="botao texto perigo" data-a="excluirSessao:${s.id}">Excluir do histórico</button></div>`;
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
      <div class="bloco"><h2>Aparência</h2>${opcoes(2, ['Escuro', 'Claro'], (t) => t.toLowerCase() === a.tema, 'tema')}</div>
      <div class="bloco"><h2>Treino</h2><div class="cartao">${ch('descLivre', 'Descanso livre em tudo', 'Escolho o tempo após cada série')}${ch('som', 'Som do descanso', 'Toca quando o tempo acaba')}${ch('tela', 'Tela acesa', 'Não apaga durante o treino')}</div></div>
      <div class="bloco"><h2>Backup</h2><div class="cartao">${linha('backup', 'Salvar backup', a.backup ? 'Último em ' + curta(a.backup) : 'Guarda seus treinos em um arquivo')}${linha('restaurar', 'Restaurar backup', 'Traz os treinos de um arquivo')}</div></div>
      <div class="bloco"><h2>Versão</h2><div class="cartao">${novaVersao ? linha('atualizar', 'Atualizar agora', 'Tem uma versão nova') : linha('procurar', 'Procurar atualização', 'Anilha ' + VERSAO)}</div></div></div>`;
  }
};
const DIAS_L = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];
const horaDe = (t) => { const d = new Date(t); return (inicioDia(t) < inicioDia(Date.now()) ? curta(t) + ' ' : '') + 'às ' + d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
const pronto = (x) => x.feitas.length >= D.exercicios[x.exId].series;
const valor = (s, e, vazio = 'feita') => (e.equip === 'Corpo' && !s.kg ? (s.reps ? s.reps + ' reps' : vazio) : num(s.kg) + ' kg' + (s.reps ? ' × ' + s.reps : ''));
// Conta o treino até a última série se a pessoa esqueceu de terminar
function fimDe(A) { const t = Math.max(0, ...A.ex.flatMap((e) => e.feitas.map((s) => s.t || 0))); return t && Date.now() - t > 30 * 6e4 ? t : Date.now(); }
function duracao(t, ex) {
  const p = D.sessoes.filter((s) => s.treinoId === t.id).slice(-3); if (p.length) return Math.max(1, Math.round(p.reduce((x, s) => x + s.fim - s.ini, 0) / p.length / 6e4));
  return Math.max(5, Math.round(ex.reduce((x, e) => x + seriesDe(e).reduce((y, s) => y + 45 + (s.descanso ?? 60), 0) + 60, 0) / 300) * 5);
}
function cartaoTreino(t, i, a) {
  const u = D.sessoes.filter((s) => s.treinoId === t.id).pop();
  return `<button class="treino" data-a="${a}:${t.id}"><span class="r">${h(letras()[t.id])}</span><span><strong>${h(t.nome)}</strong><span class="sub">${nomesDias(t.dias)}<br>${plural(t.ex.length, 'exercício', 'exercícios')}${u ? ', último ' + curta(u.ini) : ''}</span></span>${svg(I.seta)}</button>`;
}
function grafico(id) {
  let p = D.sessoes.map((s) => { const e = s.ex.find((x) => x.exId === id && x.series.length); if (!e) return null; const l = e.series.some((q) => !leve(q)) ? e.series.filter((q) => !leve(q)) : e.series; return { t: s.ini, kg: maior(l), reps: Math.max(...l.map((q) => q.reps)), n: l.length }; }).filter(Boolean);
  const semKg = p.every((q) => !q.kg), semReps = semKg && p.every((q) => !q.reps), v = (q) => (semReps ? q.n : semKg ? q.reps : q.kg), un = semReps ? 'séries' : semKg ? 'reps' : 'kg', rec = Math.max(...p.map(v)); p = p.slice(-10);
  const dif = v(p[p.length - 1]) - v(p[0]);
  const a0 = Math.min(...p.map(v)), b0 = Math.max(...p.map(v)), passo = [1, 2, 5, 10, 20, 50, 100].find((k) => (b0 - a0) / k <= 3) || 200;
  const a = Math.max(0, Math.floor(a0 / passo) * passo - (a0 === b0 ? passo : 0)), b = Math.max(a + passo * 2, Math.ceil(b0 / passo) * passo);
  const y = (k) => 136 - (k - a) / (b - a) * 122, x = (i) => p.length === 1 ? 172 : 46 + i * 256 / (p.length - 1); let g = '';
  for (let k = a; k <= b; k += passo) g += `<line x1="34" x2="312" y1="${y(k)}" y2="${y(k)}" stroke="var(--forte-linha)"/><text x="0" y="${y(k) + 4.5}" fill="#B9C0CA" font-size="13">${num(k)}</text>`;
  const cada = Math.ceil(p.length / 4);
  return `<div class="forte bloco" style="padding:18px 16px 14px"><div class="cabeca" style="align-items:flex-end"><div style="gap:2px"><span class="sub">${semReps ? 'Mais séries' : semKg ? 'Mais repetições' : 'Maior carga'}</span><span class="c" style="font-weight:800;font-size:46px;line-height:1">${num(rec)} ${un}</span></div><span style="font-size:15px;font-weight:600;color:#FFC61A;padding-bottom:5px;text-align:right">${p.length > 1 && dif ? `${dif > 0 ? '+' : '−'}${num(Math.abs(dif))} ${un} em ${p.length} treinos` : p.length > 1 ? 'Estável' : 'Primeiro treino'}</span></div>
    <svg width="100%" viewBox="0 0 318 172" role="img" aria-label="Evolução em ${p.length} treinos: de ${num(v(p[0]))} a ${num(v(p[p.length - 1]))} ${un}">${g}<path d="${p.map((q, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v(q))).join(' ')}" fill="none" stroke="#FFC61A" stroke-width="3.5" class="traco" pathLength="1" stroke-linejoin="round" stroke-linecap="round"/>${p.map((q, i) => `<circle cx="${x(i)}" cy="${y(v(q))}" r="4.5" fill="var(--forte)" stroke="#FFC61A" stroke-width="3"/>${(p.length - 1 - i) % cada === 0 ? `<text x="${x(i)}" y="168" fill="#B9C0CA" font-size="13" text-anchor="middle">${new Date(q.t).getDate()}/${new Date(q.t).getMonth() + 1}</text>` : ''}`).join('')}</svg></div>`;
}

// Com séries diferentes, deixa prontas as repetições da próxima e, se o tipo mudou, a carga usada nesse tipo na última vez
function preparar(x) {
  const e = D.exercicios[x.exId], k = x.feitas.length, p = e.lista && e.lista[k]; if (!p) { if (!e.lista && !e.reps) x.reps = 0; return; }
  x.reps = p.repsMax || p.reps || 0; // livre começa em branco: conta quem quiser
  if (k && e.lista[k - 1].tipo === p.tipo) return;
  const u = (ultima(e.id) || []).filter((s) => (s.tipo || 'normal') === p.tipo);
  if (u.length) x.kg = maior(u); else if (!k && leve(p)) x.kg = 0;
}
// A série de agora não tem meta de repetições?
function livreAgora(x) { const l = seriesDe(D.exercicios[x.exId]), s = l[Math.min(x.feitas.length, l.length - 1)]; return !s.reps; }
const repsAntes = (x) => { const u = [...x.feitas].reverse().find((s) => s.reps) || (ultima(x.exId) || []).find((s) => s.reps); return u ? u.reps : 10; };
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
  const t = treino(id);
  D.atual = { treinoId: id, letra: letras()[id], nome: t.nome, ini: Date.now(), i: 0, descFim: 0, descTot: 0, descEsc: 0, descUlt: 0, sens: '', nota: '', ex: t.ex.map((i) => { const e = D.exercicios[i]; return { exId: i, kg: cargaDe(e), reps: e.repsMax || e.reps || 0, feitas: [] }; }) };
  D.atual.ex.forEach(preparar);
  salvar(); pilha = [{ n: 'hoje' }]; tela = { n: 'treino' }; desenhar('vai');
}
const ACOES = {
  raiz: (n) => raiz(n), ir: (n, id) => ir(n, { id }), voltar, fecha: fechar, sumirAviso, confirma() { const f = aoConfirmar; fechar(); f && f(); },
  continuar: () => ir('treino'),
  comecar(id) { if (D.atual) return ir('treino'); comecar(id); },
  exercicio(i) { D.atual.i = +i; salvar(); ir('exec'); },
  extra() { tela.extra = true; desenhar(); },
  concluir(sem) {
    const A = D.atual, x = A.ex[A.i], e = D.exercicios[x.exId];
    if (!x.kg && e.equip !== 'Corpo' && !sem) return confirmar(e.equip === 'Barra' ? 'Só com a barra?' : 'Concluir sem carga?', e.equip === 'Barra' ? 'Você não colocou anilhas nesta série.' : 'Você ainda não colocou o peso desta série.', e.equip === 'Barra' ? 'Concluir só com a barra' : 'Concluir sem carga', () => ACOES.concluir(true), false);
    const pl = seriesDe(e), s = pl[x.feitas.length], desc = (s || pl[pl.length - 1]).descanso;
    x.feitas.push({ kg: x.kg, reps: x.reps, t: Date.now(), ...(s && s.tipo !== 'normal' ? { tipo: s.tipo } : {}) }); tela.extra = false; preparar(x);
    const acabou = A.ex.every(pronto);
    const livre = descDe(desc) === null; A.descEsc = livre && !acabou ? Date.now() : 0; A.descTot = acabou || livre ? 0 : desc; A.descFim = A.descTot ? Date.now() + desc * 1000 : 0; tocou = false; gravar();
    const tq = document.querySelectorAll('#app .tique'); if (tq.length) tq[tq.length - 1].classList.add('surge'); const ds = $('.descanso'); if (ds) ds.classList.add('surge');
  },
  mais30() { const A = D.atual; A.descFim = Math.max(Date.now(), A.descFim) + 30000; A.descTot = Math.max(A.descTot, (A.descFim - Date.now()) / 1000); tocou = false; gravar(); },
  pular() { D.atual.descFim = D.atual.descEsc = 0; gravar(); },
  descTravado() { avisar('Está ligado em Ajustes, Descanso livre em tudo'); },
  outroTempo() {
    const s = D.ajustes.descOutro || D.atual.descUlt || 60, campo = (id, n, v) => `<label><input id="${id}" data-c="tempo" inputmode="numeric" autocomplete="off" maxlength="2" value="${v}">${n}</label>`;
    folha(`<h2>Quanto tempo de descanso?</h2><div class="cartao tempo">${campo('tMin', 'min', Math.floor(s / 60))}<b>:</b>${campo('tSeg', 'seg', String(s % 60).padStart(2, '0'))}</div><button class="botao amarelo" data-a="comecarDescanso">Começar descanso</button><button class="botao texto" data-a="fecha">Cancelar</button>`);
  },
  comecarDescanso() { const v = (id) => Math.max(0, parseInt($(id).value, 10) || 0), s = v('#tMin') * 60 + v('#tSeg'); if (!s) return avisar('Coloque o tempo de descanso'); D.ajustes.descOutro = s; fechar(); ACOES.descansar(s); },
  descansar(s) { const A = D.atual; A.descEsc = 0; A.descTot = A.descUlt = +s; A.descFim = Date.now() + s * 1000; tocou = false; gravar(); $('.descanso').classList.add('surge'); },
  editarSerie(k) {
    const x = D.atual.ex[D.atual.i], s = x.feitas[k], e = D.exercicios[x.exId]; serieEd = { k: +k, kg: s.kg, reps: s.reps, equip: e.equip }; folhaSerie();
  },
  salvarSerie() { const x = D.atual.ex[D.atual.i]; Object.assign(x.feitas[serieEd.k], { kg: serieEd.kg, reps: serieEd.reps }); fechar(); gravar(); },
  tirarSerie() { D.atual.ex[D.atual.i].feitas.splice(serieEd.k, 1); preparar(D.atual.ex[D.atual.i]); fechar(); gravar(); },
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
    D.sessoes.push({ id: novoId(), treinoId: A.treinoId, letra: A.letra, nome: A.nome, ini: A.ini, fim: fimDe(A), sens: A.sens, nota: A.nota.trim(), ex: A.ex.filter((x) => x.feitas.length).map((x) => { const e = D.exercicios[x.exId]; return { exId: x.exId, nome: e.nome, musculo: e.musculo, equip: e.equip, series: x.feitas }; }) });
    const guarda = D.atual; D.atual = null;
    if (!salvar()) { D.atual = guarda; D.sessoes.pop(); return avisar('Não consegui salvar. Faça um backup em Ajustes.'); }
    raiz('hoje'); avisar('Treino salvo');
  },
  novoTreino() { rasc = { id: novoId(), novo: true, nome: '', dias: [], ex: [] }; ir('editar'); },
  editar(id) { rasc = structuredClone(treino(id)); ir('editar'); },
  dia(i) { i = +i; rasc.dias = rasc.dias.includes(i) ? rasc.dias.filter((d) => d !== i) : [...rasc.dias, i]; desenhar(); },
  mover(i, d) { i = +i; const j = i + +d, l = rasc.ex; if (j >= 0 && j < l.length) { [l[i], l[j]] = [l[j], l[i]]; desenhar(); } },
  tirar(i) { rasc.ex.splice(+i, 1); desenhar(); },
  addEx() { if (Object.values(D.exercicios).some((e) => !rasc.ex.includes(e.id))) ir('exercicios', { pegar: true }); else { novoEx(); tela.pegar = true; } },
  pegar(id) { rasc.ex.push(id); voltar(); },
  salvarEdicao() {
    const r = rasc; r.nome = r.nome.trim(); if (!r.nome) { avisar('Dê um nome ao treino'); return $('[data-c=nomeTreino]').focus(); }
    const t = { id: r.id, nome: r.nome, dias: [...r.dias].sort((a, b) => a - b), ex: r.ex, ...(limpaLetra(r.letra || '') ? { letra: limpaLetra(r.letra) } : {}) }, i = D.treinos.findIndex((x) => x.id === r.id);
    if (i < 0) D.treinos.push(t); else D.treinos[i] = t;
    D.treinos = porDia(D.treinos); const igual = t.letra && D.treinos.find((x) => x.id !== t.id && x.letra === t.letra);
    gravar(false); voltar(); avisar(igual ? `Salvo. ${igual.nome} também usa a letra ${t.letra}` : t.ex.length ? 'Treino salvo' : 'Salvo, mas ainda sem exercícios');
  },
  excluirTreino() { confirmar('Excluir treino?', 'O histórico dos treinos já feitos continua.', 'Excluir', () => { D.treinos = D.treinos.filter((t) => t.id !== rasc.id); gravar(false); voltar(); }); },
  novoEx: () => { const pegar = tela.pegar; novoEx(); tela.pegar = pegar; },
  editarEx(id) { rascEx = structuredClone(D.exercicios[id]); ir('exercicio'); },
  musculo(i) { rascEx.musculo = MUSCULOS[i]; desenhar(); }, equip(i) { rascEx.equip = EQUIP[i]; desenhar(); },
  modoSeries(i) { const r = rascEx; if (+i && !r.lista) { Object.assign(r, faixa(r.reps, r.repsMax)); r.lista = r.guardada || seriesDe(r); r.series = r.lista.length; } else if (!+i && r.lista) { r.guardada = r.lista; delete r.lista; } desenhar(); },
  livre() { const r = rascEx, l = !r.reps && !r.repsMax; Object.assign(r, l ? r.antes || { reps: 10, repsMax: null } : { antes: { reps: r.reps, repsMax: r.repsMax }, reps: null, repsMax: null }); desenhar(); },
  livreDesc() { const r = rascEx; if (r.descanso === null) r.descanso = r.descAntes ?? 60; else { r.descAntes = r.descanso; r.descanso = null; } desenhar(); },
  livreDescSr() { const s = rascEx.lista[srEd]; s.descanso = s.descanso === null ? 60 : null; folhaSr(); },
  livreSr() { const s = rascEx.lista[srEd]; Object.assign(s, !s.reps && !s.repsMax ? { reps: 10, repsMax: null } : { reps: null, repsMax: null }); folhaSr(); },
  menu() {
    const p = D.perfil, item = (n, t, i) => `<button data-a="vai:${n}"${tela.n === n ? ' aria-current="page"' : ''}>${svg(I[i], 26, 2.1)}<span>${t}</span></button>`;
    folha(`<button class="icone" data-a="fecha" aria-label="Fechar menu">${svg(I.x, 26, 2.4)}</button><button class="quem" data-a="vai:perfil"${tela.n === 'perfil' ? ' aria-current="page"' : ''}>${rosto()}<span><strong>${h(p.nome.trim() || 'Meu perfil')}</strong><span class="sub">${resumoPerfil() || 'Toque para preencher'}</span></span></button><div class="itens">${MENU.map((m) => item(...m)).join('')}</div>`, 'lado');
    const pn = $('#folha>div'); pn.tabIndex = -1; pn.focus({ preventScroll: true });
  },
  vai(n) { fechar(); raiz(n); },
  fotoPerfil() { if (!D.perfil.foto) return ACOES.fotoMinha(); folha(`<h2>Foto do perfil</h2><button class="botao acao" data-a="fotoMinha">Trocar foto</button><button class="botao texto perigo" data-a="semRosto">Tirar a foto</button><button class="botao texto" data-a="fecha">Cancelar</button>`); },
  fotoMinha() { fechar(); alvoFoto = 'perfil'; $('#camera').value = ''; $('#camera').click(); }, semRosto() { D.perfil.foto = ''; fechar(); gravar(); },
  folhaSr(i) { srEd = +i; folhaSr(); }, tipoSr(k) { rascEx.lista[srEd].tipo = Object.keys(TIPOS)[k]; folhaSr(); },
  maisSr() { const l = rascEx.lista; l.push({ ...l[l.length - 1] }); rascEx.series = l.length; desenhar(); },
  copiarSr() { const l = rascEx.lista; l.splice(srEd + 1, 0, { ...l[srEd] }); fechar(); avisar('Série duplicada'); },
  moverSr(d) { const l = rascEx.lista, i = srEd, j = i + +d; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; srEd = j; folhaSr(); },
  tirarSr() { rascEx.lista.splice(srEd, 1); fechar(); },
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
    if (novo && pegar) { rasc.ex.push(r.id); while (pilha.length && tela.n !== 'editar') tela = pilha.pop(); desenhar('volta'); } else voltar();
    avisar('Exercício salvo');
  },
  excluirEx() {
    if (D.atual && D.atual.ex.some((x) => x.exId === rascEx.id)) return avisar('Termine o treino de agora antes de excluir');
    confirmar('Excluir exercício?', 'Ele sai de todos os treinos. O histórico continua.', 'Excluir', () => { const id = rascEx.id; delete D.exercicios[id]; D.treinos.forEach((t) => { t.ex = t.ex.filter((i) => i !== id); }); if (rasc) rasc.ex = rasc.ex.filter((i) => i !== id); gravar(false); voltar(); });
  },
  evo(id) { evo = id; const s = $('.fichas').scrollLeft; desenhar(); $('.fichas').scrollLeft = s; $('#app').dataset.anim = 'grafico'; }, tudo() { tela.tudo = true; desenhar(); },
  excluirSessao(id) { confirmar('Excluir do histórico?', 'Este treino deixa de contar na evolução.', 'Excluir', () => { D.sessoes = D.sessoes.filter((s) => s.id !== id); gravar(false); voltar(); }); },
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
function descartar() { D.atual = null; salvar(); raiz('hoje'); }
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
    case 'reps': x.reps = x.reps ? red(x.reps + d, livreAgora(x) ? 0 : 1) : d > 0 ? repsAntes(x) : 0; return gravar();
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
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !$('#folha').hidden) fechar(); if (ev.key === 'Enter' && ev.target.matches('input,textarea')) { ev.preventDefault(); ev.target.blur(); } });
document.addEventListener('focusin', (ev) => { if (ev.target.matches('.passo input,.faixa input,.tempo input')) ev.target.select(); });
document.addEventListener('input', (ev) => {
  const c = ev.target.dataset.c, v = ev.target.value; if (!c) return;
  if (ev.target.matches('textarea')) crescer();
  if (c === 'codigo' || c === 'tempo') return;
  if (c === 'nota') { D.atual.nota = v; salvar(); } else if (c === 'nomeTreino') rasc.nome = v; else if (c === 'letraTreino') rasc.letra = v; else if (c === 'obs') rascEx.obs = v;
  else if (c === 'nomeEx') { rascEx.nome = v; crescer(); sugerir(v); if (rascEx.foto === undefined) { const n = blocoFoto(), q = $('#fotoex'); if (q.dataset.f !== fotoAtual()) { q.dataset.f = fotoAtual(); q.innerHTML = n; } } }
  else if (c === 'repsDe') rascEx.reps = v; else if (c === 'repsAte') rascEx.repsMax = v;
  else if (c === 'srDe') rascEx.lista[srEd].reps = v; else if (c === 'srAte') rascEx.lista[srEd].repsMax = v;
  else if (c === 'busca') { tela.q = v; $('#gal').innerHTML = galeriaHtml(); document.querySelectorAll('.fichas button').forEach((b, i) => b.setAttribute('aria-pressed', !v && MUSCULOS[i] === tela.m)); }
  else if (c[0] === 'p' && c in PERFIL) { PERFIL[c](D.perfil, v); salvar(); }
  else if (c === 'reps' && !v.trim() && livreAgora(D.atual.ex[D.atual.i])) { const x = D.atual.ex[D.atual.i]; x.reps = 0; salvar(); const g = $('#agora'); if (g && !g.parentElement.matches('.depois')) g.textContent = valor(x, D.exercicios[x.exId], 'livre'); }
  else { const n = parseFloat(v.replace(',', '.')), x = D.atual.ex[D.atual.i]; if (Number.isFinite(n) && n >= 0 && n < 2000) { if (c === 'kg') x.kg = red(n); else x.reps = Math.max(1, Math.round(n)); salvar(); const g = $('#agora'); if (g && !g.parentElement.matches('.depois')) g.textContent = valor(x, D.exercicios[x.exId], 'livre'); } }
});
document.addEventListener('change', (ev) => { if (tela.n === 'perfil' && ev.target.matches('#app input')) setTimeout(() => { if (tela.n === 'perfil' && !document.activeElement.matches('#app input:not([type=date])')) desenhar(); }, 120); if (ev.target.matches('.passo input')) setTimeout(() => { if (tela.n === 'exec' && !document.activeElement.matches('.passo input')) desenhar(); }, 120); });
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
  const A = D.atual; if (!A) return;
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
  if (n && !temPerfil) { n.perfil = D.perfil; const f = D.perfil.foto.slice(2); if (FOTOS[f]) fts[f] = FOTOS[f]; }
  if (alvoArquivo === 'treino') return avisar(n ? 'Esse arquivo é um backup. Use Ajustes, Restaurar backup' : 'Esse arquivo não é um treino do Anilha');
  if (!n) return avisar('Esse arquivo não é um backup do Anilha');
  confirmar('Restaurar este backup?', `Ele tem ${plural(n.treinos.length, 'treino montado', 'treinos montados')} e ${plural(n.sessoes.length, 'treino feito', 'treinos feitos')}. O que está no app agora será trocado por ele.`, 'Restaurar', () => {
    D = n; FOTOS = fts; dadosRuins = false; gravar(false); raiz('hoje'); avisar('Backup restaurado'); guardarFotos();
    noBanco((s) => { for (const k in fts) s.put(fts[k], k); }).catch(() => avisar('Não consegui guardar as fotos do backup'));
  }, false);
});
// Foto da pessoa: diminui antes de guardar, para não pesar no aparelho nem no backup
$('#camera').addEventListener('change', (ev) => {
  const f = ev.target.files[0]; if (!f) return; const u = URL.createObjectURL(f), im = new Image();
  im.onload = () => {
    const eu = alvoFoto === 'perfil', L = im.naturalWidth, H = im.naturalHeight, m = Math.min(L, H), c = document.createElement('canvas');
    if (eu) {
      c.width = c.height = 480; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 480, 480); g.drawImage(im, (L - m) / 2, (H - m) / 2, m, m, 0, 0, 480, 480); URL.revokeObjectURL(u);
      const id = novoId(); FOTOS[id] = c.toDataURL('image/jpeg', .82); D.perfil.foto = 'm:' + id; gravar(); noBanco((s) => s.put(FOTOS[id], id)).catch(() => avisar('Não consegui guardar a foto')); return;
    }
    const k = Math.min(1, 900 / Math.max(L, H)); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); if (!rascEx) return;
    const id = novoId(); FOTOS[id] = c.toDataURL('image/jpeg', .78); rascEx.foto = 'm:' + id; desenhar();
  };
  im.onerror = () => { URL.revokeObjectURL(u); avisar('Não consegui abrir essa foto'); }; im.src = u;
});

// ---------- atualização ----------
let registro = null, novaVersao = false, recarregar = false;
if ('serviceWorker' in navigator) {
  const temNova = () => { if (registro.waiting && navigator.serviceWorker.controller) { novaVersao = true; if (['hoje', 'ajustes'].includes(tela.n)) desenhar(); } };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (recarregar) location.reload(); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => {
    registro = r; temNova();
    r.addEventListener('updatefound', () => { const w = r.installing; w && w.addEventListener('statechange', () => { if (w.state === 'installed') temNova(); }); });
  }).catch(() => {});
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
desenhar();
abrirFotos(); setTimeout(guardarFotos, 1500);
