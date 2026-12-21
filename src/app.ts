interface Persona { k: 'b' | 'm' | 'a'; n: string; }
interface Dia { n: number; nm: string; b: string; m: string; a: string; }

const DIAS = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const PERSONAS: Persona[] = [{ k: 'b', n: 'BRAK' }, { k: 'm', n: 'MARVIN' }, { k: 'a', n: 'ANDRIU' }];
const MOMENTOS = [
  { ini: 5, fin: 12, e: '🌅', t: 'Mañana: Lava tu plato después del desayuno' },
  { ini: 12, fin: 18, e: '☀️', t: 'Tarde: Toca cocina, baños y pisos' },
  { ini: 18, fin: 22, e: '🌙', t: 'Noche: Cena, sala y botar basura juntos' },
  { ini: 22, fin: 24, e: '🌜', t: 'Noche: Revisar que no queden platos sucios' },
  { ini: 0, fin: 5, e: '🌜', t: 'Madrugada: Hora de descansar' }
];
const BASURA = '🚮 Botar basura en la noche (todos)';
const DATA: Dia[] = [
  { n:1, nm:'LUNES', b:'🍳 Lavar ollas del almuerzo · 🚿 Limpiar baño 1er piso · 🧹 Barrer y trapear cocina · 🧊 Limpiar refrigerador', m:'🍳 Lavar ollas de la cena · 🚿 Limpiar baño 2do piso · 🧹 Barrer y trapear sala · 🪟 Limpiar ventanas sala', a:'🔥 Limpiar estufa · 🐾 Limpiar patio cocina · 🧼 Limpiar mesa y sillas · 🪜 Barrer y trapear escaleras' },
  { n:2, nm:'MARTES', b:'🔥 Limpiar estufa · 🐾 Limpiar patio cocina · 🧼 Limpiar mesa y sillas · 🗄️ Ordenar mesas de cocina', m:'🍳 Lavar ollas del almuerzo · 🚿 Limpiar baño 1er piso · 🧹 Barrer y trapear cocina · 🏡 Limpiar exterior', a:'🍳 Lavar ollas de la cena · 🚿 Limpiar baño 2do piso · 🧹 Barrer y trapear sala · 🧽 Limpiar 3er piso' },
  { n:3, nm:'MIÉRCOLES', b:'🍳 Lavar ollas de la cena · 🚿 Limpiar baño 2do piso · 🧹 Barrer y trapear sala · 🪟 Limpiar ventanas sala', m:'🔥 Limpiar estufa · 🐾 Limpiar patio cocina · 🧼 Limpiar mesa y sillas · 🧊 Limpiar refrigerador', a:'🍳 Lavar ollas del almuerzo · 🚿 Limpiar baño 1er piso · 🧹 Barrer y trapear cocina · 🗄️ Ordenar mesas de cocina' },
  { n:4, nm:'JUEVES', b:'🍳 Lavar ollas del almuerzo · 🚿 Limpiar baño 1er piso · 🧹 Barrer y trapear cocina · 🪜 Barrer y trapear escaleras', m:'🍳 Lavar ollas de la cena · 🚿 Limpiar baño 2do piso · 🧹 Barrer y trapear sala · 🧽 Limpiar 3er piso', a:'🔥 Limpiar estufa · 🐾 Limpiar patio cocina · 🧼 Limpiar mesa y sillas · 🧊 Limpiar refrigerador' },
  { n:5, nm:'VIERNES', b:'🔥 Limpiar estufa · 🐾 Limpiar patio cocina · 🧼 Limpiar mesa y sillas · 🏡 Limpiar exterior', m:'🍳 Lavar ollas del almuerzo · 🚿 Limpiar baño 1er piso · 🧹 Barrer y trapear cocina · 🗄️ Ordenar mesas de cocina', a:'🍳 Lavar ollas de la cena · 🚿 Limpiar baño 2do piso · 🧹 Barrer y trapear sala · 🪟 Limpiar ventanas sala' },
  { n:6, nm:'SÁBADO', b:'🍳 Lavar ollas de la cena · 🚿 Limpiar baño 2do piso · 🧹 Barrer y trapear sala · 🧽 Limpiar 3er piso', m:'🔥 Limpiar estufa · 🐾 Limpiar patio cocina · 🧼 Limpiar mesa y sillas · 🪜 Barrer y trapear escaleras', a:'🍳 Lavar ollas del almuerzo · 🚿 Limpiar baño 1er piso · 🧹 Barrer y trapear cocina · 🏡 Limpiar exterior' },
  { n:0, nm:'DOMINGO', b:'🍳 Lavar ollas del almuerzo · 🚿 Limpiar baño 1er piso · 🧹 Barrer y trapear cocina · 🗄️ Ordenar mesas de cocina', m:'🍳 Lavar ollas de la cena · 🚿 Limpiar baño 2do piso · 🧹 Barrer y trapear sala · 🪟 Limpiar ventanas sala', a:'🔥 Limpiar estufa · 🐾 Limpiar patio cocina · 🧼 Limpiar mesa y sillas · 🧊 Limpiar refrigerador' }
];
const T_HOR: [string, string, number, number][] = [
  ['ollas del almuerzo','Cocina (Almuerzo)',840,90],['ollas de la cena','Cocina (Cena)',1140,60],
  ['estufa','Estufa',990,30],['baño 2do piso','Baño 2do piso',990,30],['baño 1er piso','Baño 1er piso',990,30],
  ['refrigerador','Refrigerador',1020,30],['patio','Patio cocina',990,30],['escaleras','Escaleras',1050,30],
  ['3er piso','Tercer piso',1020,30],['trapear cocina','Piso cocina',1080,30],['ventanas','Ventanas sala',960,30],
  ['trapear sala','Piso sala',1230,30],['mesa y sillas','Mesa comedor',990,20],
  ['basura','Botar basura',1260,15],['exterior','Exterior',990,45],['Ordenar mesas','Mesas cocina',1020,30]
];

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const fmtHora = (h: number, m: number) => `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
const getTareasDia = (d: Dia, k: Persona['k']) => d[k].split(' · ').map(x => x.trim()).filter(Boolean);
const getListaHoy = (d: Dia, k: Persona['k']) => [...getTareasDia(d, k), BASURA];

const tagColor = (t: string) => {
  if (/🍳|🔥|🧊|🧼/.test(t)) return 'tag-cocina';
  if (/🚿|🪟/.test(t)) return 'tag-bano';
  if (/🧹|🐾|🪜|🏡|🧽/.test(t)) return 'tag-pisos';
  if (/🚮/.test(t)) return 'tag-basura';
  return 'tag-orden';
};

const build = () => {
  let tHtml = '', cHtml = '';
  DATA.forEach(d => {
    const corto = d.nm.slice(0, 3);
    tHtml += `<tr data-dia="${d.n}"><td class="dia" title="${d.nm}"><span class="dia-badge">${corto}</span></td>`;
    cHtml += `<div class="card" data-dia="${d.n}"><div class="card-head"><span>${d.nm}</span><span class="badge-hoy" style="display:none">HOY</span></div>`;
    PERSONAS.forEach(p => {
      const h = getTareasDia(d, p.k).map(t => `<span class="tarea-linea ${tagColor(t)}">${t}</span>`).join('');
      tHtml += `<td class="${p.k}" data-original="${h.replace(/"/g, '&quot;')}">${h}</td>`;
      cHtml += `<div class="persona" data-key="${p.k}" data-original="${h.replace(/"/g, '&quot;')}"><span class="nombre">${p.n}</span>${h}</div>`;
    });
    tHtml += `</tr>`; cHtml += `</div>`;
  });
  $('tbody').innerHTML = tHtml; $('cards').innerHTML = cHtml;
};

const actualizar = () => {
  const ahora = new Date(), h = ahora.getHours(), minA = h * 60 + ahora.getMinutes(), hoy = ahora.getDay();
  $('pillHora').textContent = fmtHora(h, ahora.getMinutes());
  $('pillDia').textContent = `Hoy es ${DIAS[hoy]}`;
  const m = MOMENTOS.find(x => h >= x.ini && h < x.fin) || MOMENTOS[0];
  $('tipIcon').textContent = m.e; $('tipText').textContent = m.t;

  const dd = DATA.find(d => d.n === hoy)!;
  $('hoyTag').textContent = dd.nm;
  $('hoyList').innerHTML = PERSONAS.map(p => {
    const lista = getListaHoy(dd, p.k);
    const items = lista.map(t => `<div class="mini-tarea ${tagColor(t)}">${t}</div>`).join('');
    return `<div class="hoy-item"><div class="hoy-person-head"><span class="hoy-name">${p.n}</span><span class="hoy-count">${lista.length} tareas</span></div><div class="hoy-tasks">${items}</div></div>`;
  }).join('');

  const act = PERSONAS.flatMap(p => T_HOR.filter(([k, , ini, dur]) => getListaHoy(dd, p.k).join(' ').includes(k) && minA >= ini && minA < ini + dur).map(([, label, ini, dur]) => ({ label, persona: p.n, key: p.k, fin: ini + dur, rest: ini + dur - minA })));
  const keys = new Set(act.map(a => a.key));

  $('alertBox').classList.toggle('vacio', !act.length);
  $('alertTitle').textContent = act.length ? 'Ocupado ahora' : 'Todo libre ahora';
  $('alertTip').style.display = act.length ? 'block' : 'none';
  $('alertList').innerHTML = act.length
    ? act.map(a => `<span class="alert-item"><strong>${a.label}</strong> (${a.persona}) <span class="alert-time">${a.rest}m</span></span>`).join('')
    : `Nadie está limpiando ninguna zona ahorita`;

  document.querySelectorAll('tbody tr').forEach(tr => {
    const esHoy = +(tr as HTMLElement).dataset.dia! === hoy;
    tr.classList.toggle('hoy', esHoy);
    PERSONAS.forEach((p, i) => {
      const td = tr.children[i + 1] as HTMLElement, es = esHoy && keys.has(p.k);
      td.classList.toggle('activa', es);
      td.innerHTML = (es ? `<span class="badge-uso">OCUPADO</span>` : '') + td.dataset.original!;
    });
  });

  Array.from($('cards').children).forEach(c => {
    const el = c as HTMLElement, esHoy = +el.dataset.dia! === hoy;
    el.classList.toggle('hoy', esHoy);
    (el.querySelector('.badge-hoy') as HTMLElement).style.display = esHoy ? 'inline-block' : 'none';
    el.querySelectorAll('.persona').forEach(p => {
      const pe = p as HTMLElement, es = esHoy && keys.has(pe.dataset.key as Persona['k']);
      pe.classList.toggle('activa', es);
      pe.innerHTML = `<span class="nombre">${PERSONAS.find(x => x.k === pe.dataset.key)!.n}</span>` + (es ? `<span class="badge-uso">OCUPADO</span>` : '') + pe.dataset.original!;
    });
  });
};

build(); actualizar(); setInterval(actualizar, 30000);
