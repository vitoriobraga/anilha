// Dados do Anilha: tudo fica só no aparelho (localStorage).
const VERSAO = '1.1.1';
const BARRA = 20; // peso da barra, em kg, usado no desenho das anilhas
const CHAVE = 'anilha';
const VAZIO = () => ({ v: 1, ajustes: { tema: 'escuro', som: true, tela: true, backup: null }, exercicios: {}, treinos: [], sessoes: [], atual: null });
const MUSCULOS = ['Peito', 'Costas', 'Ombros', 'Bíceps', 'Tríceps', 'Pernas', 'Glúteos', 'Abdome'];
const EQUIP = ['Barra', 'Halter', 'Máquina', 'Corpo'];
const PASSO = { Barra: 2.5, Halter: 1, Máquina: 5, Corpo: 1 };
// Sugestões ao digitar o nome: nome, músculo, equipamento
const SUGESTOES = `Supino reto|Peito|Barra;Supino reto com halteres|Peito|Halter;Supino inclinado|Peito|Barra;Supino inclinado com halteres|Peito|Halter;Supino declinado|Peito|Barra;Supino máquina|Peito|Máquina;Crucifixo|Peito|Halter;Crucifixo inclinado|Peito|Halter;Peck deck|Peito|Máquina;Crossover|Peito|Máquina;Flexão de braço|Peito|Corpo;Paralelas|Peito|Corpo;Puxada na polia|Costas|Máquina;Puxada com triângulo|Costas|Máquina;Remada curvada|Costas|Barra;Remada baixa|Costas|Máquina;Remada unilateral|Costas|Halter;Remada cavalinho|Costas|Máquina;Remada máquina|Costas|Máquina;Pulldown|Costas|Máquina;Barra fixa|Costas|Corpo;Levantamento terra|Costas|Barra;Hiperextensão lombar|Costas|Corpo;Desenvolvimento com halteres|Ombros|Halter;Desenvolvimento com barra|Ombros|Barra;Desenvolvimento máquina|Ombros|Máquina;Elevação lateral|Ombros|Halter;Elevação lateral na polia|Ombros|Máquina;Elevação frontal|Ombros|Halter;Crucifixo inverso|Ombros|Máquina;Face pull|Ombros|Máquina;Encolhimento|Ombros|Halter;Remada alta|Ombros|Barra;Rosca direta|Bíceps|Barra;Rosca alternada|Bíceps|Halter;Rosca martelo|Bíceps|Halter;Rosca scott|Bíceps|Barra;Rosca concentrada|Bíceps|Halter;Rosca na polia|Bíceps|Máquina;Rosca inversa|Bíceps|Barra;Tríceps na polia|Tríceps|Máquina;Tríceps corda|Tríceps|Máquina;Tríceps testa|Tríceps|Barra;Tríceps francês|Tríceps|Halter;Tríceps coice|Tríceps|Halter;Tríceps banco|Tríceps|Corpo;Supino fechado|Tríceps|Barra;Agachamento livre|Pernas|Barra;Agachamento no Smith|Pernas|Barra;Agachamento hack|Pernas|Máquina;Agachamento búlgaro|Pernas|Halter;Leg press|Pernas|Máquina;Cadeira extensora|Pernas|Máquina;Cadeira flexora|Pernas|Máquina;Mesa flexora|Pernas|Máquina;Stiff|Pernas|Barra;Stiff com halteres|Pernas|Halter;Avanço|Pernas|Halter;Passada|Pernas|Halter;Cadeira adutora|Pernas|Máquina;Panturrilha em pé|Pernas|Máquina;Panturrilha sentado|Pernas|Máquina;Panturrilha no leg press|Pernas|Máquina;Elevação pélvica|Glúteos|Barra;Cadeira abdutora|Glúteos|Máquina;Glúteo na polia|Glúteos|Máquina;Glúteo quatro apoios|Glúteos|Corpo;Abdominal supra|Abdome|Corpo;Abdominal infra|Abdome|Corpo;Abdominal na polia|Abdome|Máquina;Abdominal máquina|Abdome|Máquina;Elevação de pernas|Abdome|Corpo;Prancha|Abdome|Corpo`
  .split(';').map((l) => { const [nome, musculo, equip] = l.split('|'); return { nome, musculo, equip }; });

// Repetições: um número (10) ou uma faixa (8-12). Sem faixa, repsMax é null.
function faixa(a, b) {
  const i = (v) => { const x = Math.round(+v); return Number.isFinite(x) && x >= 1 ? Math.min(x, 999) : null; };
  a = i(a); b = i(b); if (!a && !b) return { reps: 10, repsMax: null }; if (!a || !b || a === b) return { reps: a || b, repsMax: null };
  return { reps: Math.min(a, b), repsMax: Math.max(a, b) };
}
const meta = (e) => e.series + ' × ' + e.reps + (e.repsMax ? '-' + e.repsMax : '');
// Confere e arruma dados vindos do aparelho ou de um backup. Devolve null se não for do Anilha.
function arrumar(x) {
  if (!x || typeof x !== 'object' || x.v !== 1 || !Array.isArray(x.treinos) || !Array.isArray(x.sessoes) || !x.exercicios || typeof x.exercicios !== 'object') return null;
  const n = (v, p, min = 0) => (Number.isFinite(+v) && v !== null && v !== '' ? Math.max(min, +v) : p), t = (v) => String(v ?? '');
  const d = VAZIO(), a = x.ajustes || {};
  d.ajustes = { tema: a.tema === 'claro' ? 'claro' : 'escuro', som: a.som !== false, tela: a.tela !== false, backup: a.backup ? n(a.backup, null) : null };
  for (const [id, e] of Object.entries(x.exercicios)) {
    if (!e || !e.nome || !/^\w+$/.test(id)) continue;
    d.exercicios[id] = { id, nome: t(e.nome), musculo: MUSCULOS.includes(e.musculo) ? e.musculo : 'Peito', equip: EQUIP.includes(e.equip) ? e.equip : 'Máquina', series: n(e.series, 3, 1), ...faixa(e.reps, e.repsMax), descanso: n(e.descanso, 60), obs: t(e.obs) };
  }
  d.treinos = x.treinos.filter((k) => k && /^\w+$/.test(k.id)).map((k) => ({ id: k.id, nome: t(k.nome) || 'Treino', dias: (k.dias || []).filter((q) => q >= 0 && q <= 6), ex: (k.ex || []).filter((q) => d.exercicios[q]) }));
  const series = (l) => (l || []).filter(Boolean).map((s) => ({ kg: n(s.kg, 0), reps: n(s.reps, 0), t: n(s.t, 0) }));
  d.sessoes = x.sessoes.filter((s) => s && /^\w+$/.test(s.id) && +s.ini).map((s) => ({ id: s.id, treinoId: t(s.treinoId), letra: t(s.letra).slice(0, 2), nome: t(s.nome), ini: +s.ini, fim: n(s.fim, +s.ini), sens: t(s.sens), nota: t(s.nota),
    ex: (s.ex || []).filter(Boolean).map((e) => ({ exId: t(e.exId), nome: t(e.nome), musculo: t(e.musculo), equip: t(e.equip), series: series(e.series) })) })).sort((p, q) => p.ini - q.ini);
  const u = x.atual;
  if (u && +u.ini && Array.isArray(u.ex)) {
    const ex = u.ex.filter((e) => e && d.exercicios[e.exId]).map((e) => ({ exId: e.exId, kg: n(e.kg, 0), reps: n(e.reps, 10, 1), feitas: series(e.feitas) }));
    if (ex.length) d.atual = { treinoId: t(u.treinoId), letra: t(u.letra).slice(0, 2), nome: t(u.nome), ini: +u.ini, i: Math.min(n(u.i, 0), ex.length - 1), ex, descFim: n(u.descFim, 0), descTot: n(u.descTot, 0), sens: t(u.sens), nota: t(u.nota) };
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
const LETRA = (i) => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i] || String(i + 1);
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
// Última sessão em que o exercício foi feito
function ultima(exId) {
  for (let i = D.sessoes.length - 1; i >= 0; i--) { const e = D.sessoes[i].ex.find((x) => x.exId === exId && x.series.length); if (e) return e.series; }
  return null;
}
function textoSeries(l, equip) {
  if (!l || !l.length) return '';
  if (l.every((s) => s.kg === l[0].kg)) return (equip === 'Corpo' && !l[0].kg ? '' : num(l[0].kg) + ' kg × ') + l.map((s) => s.reps).join(', ') + (equip === 'Corpo' && !l[0].kg ? ' repetições' : '');
  return l.map((s) => num(s.kg) + ' × ' + s.reps).join(', ');
}
// Anilhas de cada lado, da maior para a menor
function anilhas(kg, barra) {
  let r = (kg - barra) / 2; const l = [];
  for (const p of [25, 20, 15, 10, 5, 2.5, 1.25]) while (r >= p - 0.001) { l.push(p); r -= p; }
  return { l, sobra: Math.max(0, Math.round(r * 100) / 100) };
}
