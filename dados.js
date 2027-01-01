// Dados do Anilha: tudo fica só no aparelho (localStorage).
const VERSAO = '1.15.0';
const CHAVE = 'anilha';
const VAZIO = () => ({ v: 1, ajustes: { tema: 'escuro', som: true, tela: true, backup: null }, perfil: { nome: '', nasc: '', peso: null, altura: null, foto: '' }, exercicios: {}, pesos: [], treinos: [], sessoes: [], atual: null });
const MUSCULOS = ['Peito', 'Costas', 'Ombros', 'Bíceps', 'Tríceps', 'Pernas', 'Glúteos', 'Abdome'];
const EQUIP = ['Barra', 'Halter', 'Máquina', 'Corpo'];
const PASSO = { Barra: 2.5, Halter: 1, Máquina: 5, Corpo: 1 };
// Catálogo: nome, músculo, equipamento. A foto de cada um é fotos/<nome sem acento>-0.webp e -1.webp (começo e fim do movimento): não renomear.
const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const CATALOGO = `Supino reto|Peito|Barra;Supino reto com halteres|Peito|Halter;Supino inclinado|Peito|Barra;Supino inclinado com halteres|Peito|Halter;Supino declinado|Peito|Barra;Supino declinado com halteres|Peito|Halter;Supino máquina|Peito|Máquina;Supino inclinado máquina|Peito|Máquina;Supino no Smith|Peito|Barra;Supino inclinado no Smith|Peito|Barra;Supino pegada neutra|Peito|Halter;Crucifixo|Peito|Halter;Crucifixo inclinado|Peito|Halter;Crucifixo declinado|Peito|Halter;Crucifixo na polia|Peito|Máquina;Peck deck|Peito|Máquina;Crossover|Peito|Máquina;Crossover polia baixa|Peito|Máquina;Pullover com halter|Peito|Halter;Flexão de braço|Peito|Corpo;Flexão inclinada|Peito|Corpo;Flexão declinada|Peito|Corpo;Paralelas|Peito|Corpo;Puxada na polia|Costas|Máquina;Puxada com triângulo|Costas|Máquina;Puxada supinada|Costas|Máquina;Puxada atrás|Costas|Máquina;Puxada unilateral|Costas|Máquina;Pulldown|Costas|Máquina;Pulldown com corda|Costas|Máquina;Remada curvada|Costas|Barra;Remada curvada supinada|Costas|Barra;Remada curvada com halteres|Costas|Halter;Remada no banco inclinado|Costas|Halter;Remada baixa|Costas|Máquina;Remada baixa unilateral|Costas|Máquina;Remada unilateral|Costas|Halter;Remada cavalinho|Costas|Máquina;Remada máquina|Costas|Máquina;Remada alta máquina|Costas|Máquina;Remada no Smith|Costas|Barra;Remada invertida|Costas|Corpo;Barra fixa|Costas|Corpo;Barra fixa supinada|Costas|Corpo;Barra fixa com triângulo|Costas|Corpo;Levantamento terra|Costas|Barra;Hiperextensão lombar|Costas|Corpo;Bom dia|Costas|Barra;Desenvolvimento com halteres|Ombros|Halter;Desenvolvimento com barra|Ombros|Barra;Desenvolvimento militar em pé|Ombros|Barra;Desenvolvimento máquina|Ombros|Máquina;Desenvolvimento no Smith|Ombros|Barra;Desenvolvimento Arnold|Ombros|Halter;Elevação lateral|Ombros|Halter;Elevação lateral sentado|Ombros|Halter;Elevação lateral na polia|Ombros|Máquina;Elevação frontal|Ombros|Halter;Elevação frontal na polia|Ombros|Máquina;Elevação frontal com anilha|Ombros|Barra;Crucifixo inverso|Ombros|Máquina;Crucifixo inverso com halteres|Ombros|Halter;Crucifixo inverso na polia|Ombros|Máquina;Face pull|Ombros|Máquina;Encolhimento|Ombros|Halter;Encolhimento com barra|Ombros|Barra;Remada alta|Ombros|Barra;Remada alta na polia|Ombros|Máquina;Remada alta com halteres|Ombros|Halter;Rotação externa na polia|Ombros|Máquina;Rosca direta|Bíceps|Barra;Rosca direta barra W|Bíceps|Barra;Rosca direta com halteres|Bíceps|Halter;Rosca alternada|Bíceps|Halter;Rosca martelo|Bíceps|Halter;Rosca martelo na corda|Bíceps|Máquina;Rosca scott|Bíceps|Barra;Rosca scott com halter|Bíceps|Halter;Rosca scott máquina|Bíceps|Máquina;Rosca concentrada|Bíceps|Halter;Rosca inclinada|Bíceps|Halter;Rosca spider|Bíceps|Barra;Rosca na polia|Bíceps|Máquina;Rosca na polia alta|Bíceps|Máquina;Rosca inversa|Bíceps|Barra;Rosca punho|Bíceps|Barra;Tríceps na polia|Tríceps|Máquina;Tríceps corda|Tríceps|Máquina;Tríceps barra V|Tríceps|Máquina;Tríceps inverso na polia|Tríceps|Máquina;Tríceps unilateral na polia|Tríceps|Máquina;Tríceps testa|Tríceps|Barra;Tríceps testa com halteres|Tríceps|Halter;Tríceps francês|Tríceps|Halter;Tríceps francês unilateral|Tríceps|Halter;Tríceps francês na corda|Tríceps|Máquina;Tríceps coice|Tríceps|Halter;Tríceps banco|Tríceps|Corpo;Tríceps máquina|Tríceps|Máquina;Tríceps paralelas|Tríceps|Corpo;Paralelas na máquina|Tríceps|Máquina;Supino fechado|Tríceps|Barra;Flexão fechada|Tríceps|Corpo;Agachamento livre|Pernas|Barra;Agachamento frontal|Pernas|Barra;Agachamento no Smith|Pernas|Barra;Agachamento hack|Pernas|Máquina;Agachamento búlgaro|Pernas|Halter;Agachamento goblet|Pernas|Halter;Agachamento sumô|Pernas|Halter;Agachamento com halteres|Pernas|Halter;Agachamento sem peso|Pernas|Corpo;Leg press|Pernas|Máquina;Leg press pés juntos|Pernas|Máquina;Cadeira extensora|Pernas|Máquina;Cadeira extensora unilateral|Pernas|Máquina;Cadeira flexora|Pernas|Máquina;Mesa flexora|Pernas|Máquina;Flexora em pé|Pernas|Máquina;Stiff|Pernas|Barra;Stiff com halteres|Pernas|Halter;Terra romeno|Pernas|Barra;Terra sumô|Pernas|Barra;Avanço|Pernas|Halter;Avanço com barra|Pernas|Barra;Recuo|Pernas|Halter;Passada|Pernas|Halter;Passada com barra|Pernas|Barra;Subida no banco|Pernas|Halter;Cadeira adutora|Pernas|Máquina;Panturrilha em pé|Pernas|Máquina;Panturrilha sentado|Pernas|Máquina;Panturrilha no leg press|Pernas|Máquina;Panturrilha no Smith|Pernas|Barra;Panturrilha com halteres|Pernas|Halter;Elevação pélvica|Glúteos|Barra;Ponte com barra|Glúteos|Barra;Ponte|Glúteos|Corpo;Ponte unilateral|Glúteos|Corpo;Cadeira abdutora|Glúteos|Máquina;Glúteo na polia|Glúteos|Máquina;Glúteo quatro apoios|Glúteos|Corpo;Puxada entre as pernas|Glúteos|Máquina;Abdominal supra|Abdome|Corpo;Abdominal completo|Abdome|Corpo;Abdominal infra|Abdome|Corpo;Abdominal bicicleta|Abdome|Corpo;Abdominal oblíquo|Abdome|Corpo;Abdominal declinado|Abdome|Corpo;Abdominal na bola|Abdome|Corpo;Abdominal na polia|Abdome|Máquina;Abdominal máquina|Abdome|Máquina;Abdominal canivete|Abdome|Corpo;Elevação de pernas|Abdome|Corpo;Elevação de pernas na barra|Abdome|Corpo;Elevação de joelhos na paralela|Abdome|Corpo;Roda abdominal|Abdome|Corpo;Rotação russa|Abdome|Corpo;Prancha|Abdome|Corpo;Prancha lateral|Abdome|Corpo;Inclinação lateral com halter|Abdome|Halter`
  .split(';').map((l) => { const [nome, musculo, equip] = l.split('|'); return { nome, musculo, equip, foto: 'g:' + semAcento(nome).replace(/[^a-z0-9]+/g, '-') }; });
const palavras = (s) => semAcento(s).split(/[^a-z0-9]+/).filter((p) => p && !/^(de|do|da|com|na|no|em|a|o|e|as|os|para)$/.test(p)).map((p) => (p === 'halteres' ? 'halter' : p));
// Foto pronta que combina com o nome digitado. Com palavras a mais no nome, só vale se o músculo e o equipamento forem os mesmos.
function acharFoto(nome, musculo, equip) {
  const p = palavras(nome); let m = null, t = 0;
  for (const c of CATALOGO) { const q = palavras(c.nome); if (q.length > t && q.every((x) => p.includes(x)) && (q.length === p.length || (c.musculo === musculo && c.equip === equip))) { m = c; t = q.length; } }
  return m ? m.foto : '';
}
// Treinos na ordem da semana (segunda primeiro); sem dia fixo ficam no fim. No empate vale a ordem de cadastro.
function porDia(l) { const c = (t) => (t.dias.length ? [...t.dias].sort((a, b) => a - b).join('') : '9'); return [...l].sort((a, b) => (c(a) < c(b) ? -1 : c(a) > c(b) ? 1 : 0)); }
const limpaLetra = (s) => [...s.toUpperCase().replace(/[^\p{L}\p{N}]/gu, '')].slice(0, 2).join('');
// Letra de cada treino: a escolhida por ele ou, em branco, a próxima livre na ordem da semana
function letras(l = D.treinos) { const usadas = new Set(l.map((t) => t.letra).filter(Boolean)), m = {}; let i = 0; for (const t of l) { if (t.letra) { m[t.id] = t.letra; continue; } while (usadas.has(LETRA(i))) i++; m[t.id] = LETRA(i++); } return m; }
const LETRA = (i) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i] || String(i + 1);

// Tipos de série. As leves não contam nas séries da semana.
const TIPOS = { aquec: 'Aquecimento', recon: 'Reconhecimento', feeder: 'Feeder', normal: 'Normal', top: 'Top set', back: 'Back-off', falha: 'Até a falha', drop: 'Drop-set', pausa: 'Rest-pause' };
const LEVES = ['aquec', 'recon', 'feeder'], MAXIMO = ['falha', 'drop', 'pausa'];
const leve = (s) => LEVES.includes(s.tipo);

// Repetições: um número (10), uma faixa (8-12) ou livre (reps null: no feeling). Sem faixa, repsMax é null.
function faixa(a, b) {
  const i = (v) => { const x = Math.round(+v); return Number.isFinite(x) && x >= 1 ? Math.min(x, 999) : null; };
  a = i(a); b = i(b); if (!a && !b) return { reps: null, repsMax: null }; if (!a || !b || a === b) return { reps: a || b, repsMax: null };
  return { reps: Math.min(a, b), repsMax: Math.max(a, b) };
}
const repsTxt = (s) => (s.reps ? s.reps + (s.repsMax ? '-' + s.repsMax : '') : MAXIMO.includes(s.tipo) ? 'máx.' : 'livre');
// Séries de um exercício. "lista" existe quando cada série é diferente; sem ela, todas são iguais.
const seriesDe = (e) => e.lista || Array.from({ length: e.series }, () => ({ tipo: 'normal', reps: e.reps, repsMax: e.repsMax, descanso: e.descanso }));
const metaCurta = (e) => (e.lista || !e.reps ? e.series + (e.series === 1 ? ' série' : ' séries') : e.series + ' × ' + repsTxt(e));
const meta = (e) => metaCurta(e) + (seriesDe(e).every((s) => repsTxt(s) === 'livre') ? ', reps livres' : e.lista ? ': ' + e.lista.map(repsTxt).join(', ') : '');
// As séries, repetições e descanso são de cada TREINO: treino.plano = { idDoExercício: plano }. O exercício só tem nome, músculo, equipamento, imagem e observação.
// O exercício ainda leva por dentro o último plano usado, só para sugerir quando ele entra em outro treino.
const soPlano = (o) => ({ series: o.series, reps: o.reps, repsMax: o.repsMax, descanso: o.descanso, ...(o.lista ? { lista: o.lista.map((s) => ({ ...s })) } : {}) });
const comPlano = (e, p) => { const { lista, ...b } = e; return { ...b, ...p }; };
const planoEm = (t, id) => (t && t.plano && t.plano[id]) || soPlano(D.exercicios[id]);
// Exercício com as séries de um treino, e com as do treino de agora
const exT = (t, id) => comPlano(D.exercicios[id], planoEm(t, id));
const exA = (x) => exT(D.atual, x.exId);
// Idade a partir do nascimento (AAAA-MM-DD); null se a data não serve. A idade se atualiza sozinha.
function idade(s) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); if (!m) return null;
  const h = new Date(), n = new Date(+m[1], m[2] - 1, +m[3]); if (n.getMonth() !== m[2] - 1 || n > h) return null;
  const a = h.getFullYear() - n.getFullYear() - (h.getMonth() < n.getMonth() || (h.getMonth() === n.getMonth() && h.getDate() < n.getDate()) ? 1 : 0); return a <= 120 ? a : null;
}
// Dias até o próximo aniversário (0 = hoje)
function faltaAniversario(s) {
  const h = new Date(), [, m, d] = s.split('-').map(Number), z = (a) => Date.UTC(a, m - 1, d), hj = Date.UTC(h.getFullYear(), h.getMonth(), h.getDate());
  return Math.round(((z(h.getFullYear()) >= hj ? z(h.getFullYear()) : z(h.getFullYear() + 1)) - hj) / 864e5);
}
// Histórico do peso corporal: um registro por dia, só quando o peso muda
function anotarPeso(d) {
  const kg = d.perfil.peso, h = new Date(); h.setHours(0, 0, 0, 0); const u = d.pesos[d.pesos.length - 1]; if (!kg || (u && u.kg === kg)) return;
  if (u && u.t === h.getTime()) u.kg = kg; else d.pesos.push({ t: h.getTime(), kg });
}
// Confere e arruma dados vindos do aparelho ou de um backup. Devolve null se não for do Anilha.
function arrumar(x) {
  if (!x || typeof x !== 'object' || x.v !== 1 || !Array.isArray(x.treinos) || !Array.isArray(x.sessoes) || !x.exercicios || typeof x.exercicios !== 'object') return null;
  const n = (v, p, min = 0) => (Number.isFinite(+v) && v !== null && v !== '' ? Math.max(min, +v) : p), t = (v) => String(v ?? '');
  const d = VAZIO(), a = x.ajustes || {};
  d.ajustes = { tema: a.tema === 'claro' ? 'claro' : 'escuro', som: a.som !== false, tela: a.tela !== false, backup: a.backup ? n(a.backup, null) : null, ...(a.descLivre === true ? { descLivre: true } : {}), ...(+a.descOutro > 0 && +a.descOutro < 6000 ? { descOutro: Math.round(+a.descOutro) } : {}), ...(a.semAbertura === true ? { semAbertura: true } : {}) };
  const p = x.perfil || {}, medida = (v, a, b) => (+v >= a && +v <= b ? +v : null);
  d.perfil = { nome: t(p.nome), nasc: idade(p.nasc) === null ? '' : p.nasc, peso: medida(p.peso, 20, 400), altura: medida(p.altura, 80, 250), foto: /^m:\w+$/.test(p.foto) ? p.foto : '', ...(Array.isArray(p.corte) && p.corte.length === 3 && p.corte.every((v) => Number.isFinite(v)) ? { corte: p.corte } : {}) };
  const desc = (v) => (v === null ? null : n(v, 60)); // null = descanso livre, escolhido na hora
  const cada = (l) => (Array.isArray(l) ? l.filter(Boolean).slice(0, 20).map((s) => { return { tipo: Object.hasOwn(TIPOS, s.tipo) ? s.tipo : 'normal', ...faixa(s.reps, s.repsMax), descanso: desc(s.descanso) }; }) : []);
  for (const [id, e] of Object.entries(x.exercicios)) {
    if (!e || !e.nome || !/^\w+$/.test(id)) continue;
    d.exercicios[id] = { id, nome: t(e.nome), musculo: MUSCULOS.includes(e.musculo) ? e.musculo : 'Peito', equip: EQUIP.includes(e.equip) ? e.equip : 'Máquina', series: n(e.series, 3, 1), ...faixa(e.reps, e.repsMax), descanso: desc(e.descanso), obs: t(e.obs) };
    const o = d.exercicios[id], l = cada(e.lista); if (l.length) { o.lista = l; o.series = l.length; }
    o.foto = e.foto === undefined ? acharFoto(o.nome, o.musculo, o.equip) : /^m:\w+$/.test(e.foto) || CATALOGO.some((c) => c.foto === e.foto) ? e.foto : '';
  }
  d.treinos = porDia(x.treinos.filter((k) => k && /^\w+$/.test(k.id)).map((k) => ({ id: k.id, nome: t(k.nome) || 'Treino', dias: (k.dias || []).filter((q) => q >= 0 && q <= 6), ex: [...new Set(k.ex || [])].filter((q) => d.exercicios[q]), ...(limpaLetra(t(k.letra)) ? { letra: limpaLetra(t(k.letra)) } : {}) })));
  // Até a 1.13.1 as séries ficavam no exercício: cada treino começa com as que ele já tinha
  const umPlano = (p, id) => { if (!p || typeof p !== 'object') return soPlano(d.exercicios[id]); const l = cada(p.lista); return { series: l.length || n(p.series, 3, 1), ...faixa(p.reps, p.repsMax), descanso: desc(p.descanso), ...(l.length ? { lista: l } : {}) }; };
  const planos = (de, ids) => Object.fromEntries(ids.map((id) => [id, umPlano((de || {})[id], id)]));
  d.treinos.forEach((q) => { q.plano = planos((x.treinos.find((k) => k && k.id === q.id) || {}).plano, q.ex); });
  const notaDe = (e) => (t(e.nota).trim() ? { nota: t(e.nota).trim() } : {}); // observação do dia naquele exercício
  const series = (l) => (l || []).filter(Boolean).map((s) => ({ kg: n(s.kg, 0), reps: n(s.reps, 0), t: n(s.t, 0), ...(s.tipo !== 'normal' && Object.hasOwn(TIPOS, s.tipo) ? { tipo: s.tipo } : {}) }));
  d.sessoes = x.sessoes.filter((s) => s && /^\w+$/.test(s.id) && +s.ini).map((s) => ({ id: s.id, treinoId: t(s.treinoId), letra: t(s.letra).slice(0, 2), nome: t(s.nome), ini: +s.ini, fim: n(s.fim, +s.ini), sens: t(s.sens), nota: t(s.nota),
    ex: (s.ex || []).filter(Boolean).map((e) => ({ exId: t(e.exId), nome: t(e.nome), musculo: t(e.musculo), equip: t(e.equip), series: series(e.series), ...notaDe(e) })) })).sort((p, q) => p.ini - q.ini);
  d.pesos = (Array.isArray(x.pesos) ? x.pesos : []).filter((q) => q && +q.t && medida(q.kg, 20, 400)).map((q) => ({ t: +q.t, kg: +q.kg })).sort((a, b) => a.t - b.t); anotarPeso(d);
  const u = x.atual;
  if (u && +u.ini && Array.isArray(u.ex)) {
    const ex = u.ex.filter((e) => e && d.exercicios[e.exId]).map((e) => ({ exId: e.exId, kg: n(e.kg, 0), reps: n(e.reps, 0), feitas: series(e.feitas), ...notaDe(e) }));
    if (ex.length) d.atual = { treinoId: t(u.treinoId), plano: planos(u.plano || (d.treinos.find((q) => q.id === t(u.treinoId)) || {}).plano, ex.map((e) => e.exId)), letra: t(u.letra).slice(0, 2), nome: t(u.nome), ini: +u.ini, i: Math.min(n(u.i, 0), ex.length - 1), ex, descFim: n(u.descFim, 0), descTot: n(u.descTot, 0), descEsc: n(u.descEsc, 0), descUlt: n(u.descUlt, 0), ...(u.descMini === true ? { descMini: true } : {}), sens: t(u.sens), nota: t(u.nota) };
  }
  return d;
}
let D = VAZIO(), dadosRuins = false;
try {
  const cru = localStorage.getItem(CHAVE);
  if (cru) {
    let lido = null; try { lido = arrumar(JSON.parse(cru)); } catch (e) { /* arquivo quebrado */ }
    if (lido) D = lido; else { localStorage.setItem(CHAVE + '-quebrado', cru); dadosRuins = true; }
  }
} catch (e) { /* sem acesso à memória do navegador */ }
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(D)); return true; } catch (e) { return false; }
}
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const DIAS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
const diaSemana = (d) => (d.getDay() + 6) % 7;
const inicioDia = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d; };
const inicioSemana = (t) => { const d = inicioDia(t); d.setDate(d.getDate() - diaSemana(d)); return d; };
const num = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
const mmss = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600); return (h ? h + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') : Math.floor(s / 60)) + ':' + String(s % 60).padStart(2, '0'); };
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const curta = (t) => { const d = new Date(t); return d.getDate() + ' ' + MESES[d.getMonth()]; };
const longa = (t) => { const s = new Date(t).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).replace('-feira', ''); return s[0].toUpperCase() + s.slice(1); };
const maior = (l) => l.reduce((m, s) => Math.max(m, s.kg), 0);
// Última sessão em que o exercício foi feito: { s: sessão, e: exercício dentro dela }
function ultimaVez(exId, treinoId) {
  for (let i = D.sessoes.length - 1; i >= 0; i--) { if (treinoId && D.sessoes[i].treinoId !== treinoId) continue; const e = D.sessoes[i].ex.find((x) => x.exId === exId && x.series.length); if (e) return { s: D.sessoes[i], e }; }
  return null;
}
// Põe cada série de outro dia ao lado da série de hoje que combina com ela, mesmo com quantidades diferentes:
// as leves (aquecimento, feeder) ao lado das leves e as de trabalho ao lado das de trabalho, na ordem em que foram feitas.
// Devolve { par: [série ou undefined para cada uma de hoje], sobra: [as que não têm lugar hoje] }
function casar(pl, tot, l) {
  if (!l) return { par: [], sobra: [] };
  if (pl.some(leve) && !l.some(leve) && l.length === pl.length) return { par: l.slice(), sobra: [] }; // dia registrado sem os tipos: vale a posição
  const a = l.filter(leve), b = l.filter((s) => !leve(s)), par = Array.from({ length: tot }, (_, k) => (pl[k] && leve(pl[k]) ? a : b).shift());
  return { par, sobra: l.filter((s) => a.includes(s) || b.includes(s)) };
}
const ultima = (exId) => { const u = ultimaVez(exId); return u ? u.e.series : null; };
// Posição da série que bateu o recorde de carga, ou -1. Só vale se o exercício já tinha carga registrada antes.
function recorde(l, exId, ini) {
  let antes = 0; for (const s of D.sessoes) if (s.ini < ini) for (const e of s.ex) if (e.exId === exId) antes = Math.max(antes, maior(e.series));
  const m = l.length ? maior(l) : 0; return antes && m > antes ? l.findIndex((s) => s.kg === m) : -1;
}
// reps 0 = série feita sem contar as repetições
function textoSeries(l, equip) {
  if (!l || !l.length) return '';
  const corpo = equip === 'Corpo' && !l[0].kg, sem = l.every((s) => !s.reps), ns = l.length + (l.length === 1 ? ' série' : ' séries');
  if (l.every((s) => s.kg === l[0].kg)) return (corpo ? '' : num(l[0].kg) + ' kg' + (sem ? ', ' : ' × ')) + (sem ? ns : l.map((s) => s.reps || '–').join(', ') + (corpo ? ' repetições' : ''));
  return l.map((s) => num(s.kg) + (s.reps ? ' × ' + s.reps : ' kg')).join(', ');
}
// Treino pronto que chega por código ou arquivo: { app: 'Anilha', adicionar: [{ nome, dias, letra, ex: [exercício, ...] }] }.
// Não tem o formato de um backup de propósito: assim nunca troca os dados de quem abre no lugar errado.
function lerTreinos(txt) {
  try {
    const x = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)), ex = {}; if (x.app !== 'Anilha' || !Array.isArray(x.adicionar)) return null;
    const treinos = x.adicionar.filter(Boolean).slice(0, 30).map((t, i) => ({ id: 't' + i, nome: t.nome, letra: t.letra, dias: Array.isArray(t.dias) ? t.dias : [], ex: (Array.isArray(t.ex) ? t.ex : []).filter((e) => e && e.nome).map((e, j) => { const id = 'e' + i + '_' + j; ex[id] = { ...e, id, foto: /^m:/.test(e.foto) ? '' : e.foto }; return id; }) }));
    const r = arrumar({ v: 1, treinos, exercicios: ex, sessoes: [] }); if (r) r.treinos = r.treinos.filter((t) => t.ex.length); return r && r.treinos.length ? r : null;
  } catch (e) { return null; }
}
// Só acrescenta. Exercício que já existe (mesmo nome, músculo e equipamento) é aproveitado com o histórico; as séries vão para o treino novo. Devolve quantos treinos entraram.
function juntarTreinos(r) {
  const chave = (e) => JSON.stringify([palavras(e.nome).join(' '), e.musculo, e.equip]); let n = 0;
  for (const t of r.treinos) {
    const ids = [], pl = {};
    for (const k of t.ex) { const e = r.exercicios[k], ja = Object.values(D.exercicios).find((q) => !ids.includes(q.id) && chave(q) === chave(e)), id = ja ? ja.id : novoId(); if (!ja) D.exercicios[id] = { ...e, id }; ids.push(id); pl[id] = soPlano(t.plano[k]); }
    if (D.treinos.some((q) => q.nome === t.nome && q.ex.join() === ids.join() && ids.every((id) => JSON.stringify(seriesDe(planoEm(q, id))) === JSON.stringify(seriesDe(pl[id]))))) continue;
    D.treinos.push({ ...t, id: novoId(), ex: ids, plano: pl }); n++;
  }
  D.treinos = porDia(D.treinos); return n;
}
// Dois cadastros do mesmo exercício viram um: o histórico e os treinos de "de" passam para "para"
function juntarExercicios(de, para) {
  const e = D.exercicios[para];
  for (const s of D.sessoes) {
    const a = s.ex.find((x) => x.exId === de); if (!a) continue; const b = s.ex.find((x) => x.exId === para);
    if (b) { b.series = [...b.series, ...a.series].sort((x, y) => x.t - y.t); const nota = [b.nota, a.nota].filter(Boolean).join('. '); if (nota) b.nota = nota; s.ex = s.ex.filter((x) => x !== a); }
    else Object.assign(a, { exId: para, nome: e.nome, musculo: e.musculo, equip: e.equip });
  }
  for (const t of D.treinos) { if (!t.ex.includes(de)) continue; const p = planoEm(t, de); if (t.ex.includes(para)) t.ex = t.ex.filter((i) => i !== de); else { t.ex = t.ex.map((i) => (i === de ? para : i)); t.plano[para] = p; } delete t.plano[de]; }
  delete D.exercicios[de];
}
// O contrário de lerTreinos: só o treino, sem carga, histórico, observação nem foto da pessoa
function codigoTreinos(l) {
  return JSON.stringify({ app: 'Anilha', adicionar: l.filter((t) => t.ex.length).map((t) => ({ nome: t.nome, ...(t.letra ? { letra: t.letra } : {}), dias: t.dias, ex: t.ex.map((id) => {
    const e = exT(t, id); return { nome: e.nome, musculo: e.musculo, equip: e.equip, ...(e.lista ? { lista: e.lista } : { series: e.series, ...(e.reps ? { reps: e.reps } : {}), ...(e.repsMax ? { repsMax: e.repsMax } : {}) }), descanso: e.descanso, ...((e.foto || '')[0] === 'g' ? { foto: e.foto } : {}) };
  }) })) });
}
