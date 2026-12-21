interface Persona { k: 'b' | 'm' | 'a'; bg: string; hoyBg: string; n: string; }
interface Dia { n: number; nm: string; b: string; m: string; a: string; }

const DIAS = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const PERSONAS: Persona[] = [
  { k: 'b', bg: 'brak-bg', hoyBg: 'hoy-brak', n: '🧑‍🔧 Brak' },
  { k: 'm', bg: 'marvin-bg', hoyBg: 'hoy-marvin', n: '👦 Marvin' },
  { k: 'a', bg: 'andriu-bg', hoyBg: 'hoy-andriu', n: '👨‍🦱 Andriu' }
];
const MOMENTOS = [
  { ini: 5, fin: 12, e: '🌅', t: 'Por la mañana: cada quien lava su plato, vaso y cubiertos del desayuno antes de salir.' },
  { ini: 12, fin: 18, e: '☀️', t: 'Por la tarde: empiezan a llegar y toca cocina, baños y suelos. La persona de cocina lava lo que quede olvidado.' },
  { ini: 18, fin: 22, e: '🌙', t: 'Por la noche: cena, suelo de sala y todos botan la basura juntos antes de dormir.' },
  { ini: 22, fin: 24, e: '🌜', t: 'Última hora: revisar que la cocina esté limpia y no queden platos tirados. Todo listo para mañana.' },
  { ini: 0, fin: 5, e: '🌜', t: 'Madrugada: descanso. Mañana empieza un nuevo día de tareas.' }
];
const BASURA = '🚮 Botar la basura de hoy en la noche (todos juntos)';
const DATA: Dia[] = [
  { n:1, nm:'LUNES', b:'🍳 Lavar ollas y utensilios del almuerzo y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 1er piso con las paredes y afuera también · 🧹 Barrer y trapear la cocina · 🧊 Refrigerador', m:'🍳 Lavar ollas y utensilios de la cena y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 2do piso con las paredes y afuera también · 🧹 Barrer y trapear la sala con clorox · 🪟 Ventanas sala', a:'🔥 Limpiar la estufa de la cocina · 🐾 Patio cocina · 🧼 Limpiar mesa del comedor y sillas después del almuerzo y cena · 🪜 Barrer y trapear escaleras con el pasadizo' },
  { n:2, nm:'MARTES', b:'🔥 Limpiar la estufa de la cocina · 🐾 Patio cocina · 🧼 Limpiar mesa del comedor y sillas después del almuerzo y cena · 🗄️ Organizar objetos de la cocina sobre la estufa y mesas de los lados y limpiar con paño desinfectado', m:'🍳 Lavar ollas y utensilios del almuerzo y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 1er piso con las paredes y afuera también · 🧹 Barrer y trapear la cocina · 🏡 Exterior', a:'🍳 Lavar ollas y utensilios de la cena y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 2do piso con las paredes y afuera también · 🧹 Barrer y trapear la sala con clorox · 🧽 Tercer piso' },
  { n:3, nm:'MIÉRCOLES', b:'🍳 Lavar ollas y utensilios de la cena y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 2do piso con las paredes y afuera también · 🧹 Barrer y trapear la sala con clorox · 🪟 Ventanas sala', m:'🔥 Limpiar la estufa de la cocina · 🐾 Patio cocina · 🧼 Limpiar mesa del comedor y sillas después del almuerzo y cena · 🧊 Refrigerador', a:'🍳 Lavar ollas y utensilios del almuerzo y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 1er piso con las paredes y afuera también · 🧹 Barrer y trapear la cocina · 🗄️ Organizar objetos de la cocina sobre la estufa y mesas de los lados y limpiar con paño desinfectado' },
  { n:4, nm:'JUEVES', b:'🍳 Lavar ollas y utensilios del almuerzo y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 1er piso con las paredes y afuera también · 🧹 Barrer y trapear la cocina · 🪜 Barrer y trapear escaleras con el pasadizo', m:'🍳 Lavar ollas y utensilios de la cena y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 2do piso con las paredes y afuera también · 🧹 Barrer y trapear la sala con clorox · 🧽 Tercer piso', a:'🔥 Limpiar la estufa de la cocina · 🐾 Patio cocina · 🧼 Limpiar mesa del comedor y sillas después del almuerzo y cena · 🧊 Refrigerador' },
  { n:5, nm:'VIERNES', b:'🔥 Limpiar la estufa de la cocina · 🐾 Patio cocina · 🧼 Limpiar mesa del comedor y sillas después del almuerzo y cena · 🏡 Exterior', m:'🍳 Lavar ollas y utensilios del almuerzo y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 1er piso con las paredes y afuera también · 🧹 Barrer y trapear la cocina · 🗄️ Organizar objetos de la cocina sobre la estufa y mesas de los lados y limpiar con paño desinfectado', a:'🍳 Lavar ollas y utensilios de la cena y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 2do piso con las paredes y afuera también · 🧹 Barrer y trapear la sala con clorox · 🪟 Ventanas sala' },
  { n:6, nm:'SÁBADO', b:'🍳 Lavar ollas y utensilios de la cena y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 2do piso con las paredes y afuera también · 🧹 Barrer y trapear la sala con clorox · 🧽 Tercer piso', m:'🔥 Limpiar la estufa de la cocina · 🐾 Patio cocina · 🧼 Limpiar mesa del comedor y sillas después del almuerzo y cena · 🪜 Barrer y trapear escaleras con el pasadizo', a:'🍳 Lavar ollas y utensilios del almuerzo y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 1er piso con las paredes y afuera también · 🧹 Barrer y trapear la cocina · 🏡 Exterior' },
  { n:0, nm:'DOMINGO', b:'🍳 Lavar ollas y utensilios del almuerzo y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 1er piso con las paredes y afuera también · 🧹 Barrer y trapear la cocina · 🗄️ Organizar objetos de la cocina sobre la estufa y mesas de los lados y limpiar con paño desinfectado', m:'🍳 Lavar ollas y utensilios de la cena y los platos, vasos y cubiertos que queden olvidados con limpiar las puertas de los gabinetes y lados · 🚿 Barrer y trapear suelo y ducha del baño 2do piso con las paredes y afuera también · 🧹 Barrer y trapear la sala con clorox · 🪟 Ventanas sala', a:'🔥 Limpiar la estufa de la cocina · 🐾 Patio cocina · 🧼 Limpiar mesa del comedor y sillas después del almuerzo y cena · 🧊 Refrigerador' }
];
const T_HOR: [string, string, string, number, number][] = [
  ['Lavar ollas y utensilios del almuerzo','Cocina almuerzo','🍳',840,90],['Lavar ollas y utensilios de la cena','Cocina cena','🍳',1140,60],
  ['Limpiar la estufa','Estufa','🔥',990,30],['baño 2do piso','Baño 2do piso','🚿',990,30],['baño 1er piso','Baño 1er piso','🚿',990,30],
  ['🧊 Refrigerador','Refrigerador','🧊',1020,30],['🐾 Patio cocina','Patio cocina','🐾',990,30],['Barrer y trapear escaleras','Escaleras','🪜',1050,30],
  ['🧽 Tercer piso','Tercer piso','🧽',1020,30],['Barrer y trapear la cocina','Suelo cocina','🧹',1080,30],['Ventanas sala','Ventanas sala','🪟',960,30],
  ['Barrer y trapear la sala','Suelo sala','🧹',1230,30],['Limpiar mesa del comedor','Mesa comedor','🧼',990,20],
  ['Botar la basura','Botar basura (todos)','🚮',1260,15],['🏡 Exterior','Exterior','🏡',990,45],['Organizar objetos','Organizar objetos cocina','🗄️',1020,30]
];

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const fmtHora = (h: number, m: number) => `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
const getTxt = (d: Dia, k: Persona['k']) => `${d[k].replace(/🚮.*$/, '').replace(/·\s*$/, '').trim()} · ${BASURA}`;

const claseTarea = (t: string) => {
  const map: [string, string][] = [['🍳 Lavar ollas y utensilios de la cena','t-cena'],['🍳','t-cocina'],['🔥','t-estufa'],['🚿','t-bano'],['🧊','t-refri'],['🐾','t-patio'],['🪜','t-escaleras'],['🧽','t-tercer'],['🧹','t-suelo'],['🪟','t-ventanas'],['🧼','t-mesa'],['🚮','t-basura'],['🏡','t-exterior'],['🗄','t-objetos']];
  return map.find(([pref]) => t.trim().startsWith(pref))?.[1] || 't-sala';
};

const formatTareas = (txt: string) => txt.split(' · ').map(t => t.trim() ? `<span class="tarea-linea ${claseTarea(t)}">${t}</span>` : '').join('');

const build = () => {
  let tHtml = '', cHtml = '';
  DATA.forEach(d => {
    tHtml += `<tr data-dia="${d.n}"><td class="dia"><span class="dia-letras">${d.nm.split('').map(c => `<span>${c}</span>`).join('')}</span></td>`;
    cHtml += `<div class="card" data-dia="${d.n}"><div class="card-head"><span>📅 ${d.nm}</span><span class="badge-hoy" style="display:none">HOY</span></div>`;
    PERSONAS.forEach(p => {
      const h = formatTareas(getTxt(d, p.k));
      tHtml += `<td class="${p.k}" data-original="${h.replace(/"/g, '&quot;')}">${h}</td>`;
      cHtml += `<div class="persona ${p.bg}" data-key="${p.k}" data-original="${h.replace(/"/g, '&quot;')}"><span class="nombre">${p.n}</span>${h}</div>`;
    });
    tHtml += `</tr>`; cHtml += `</div>`;
  });
  $('tbody').innerHTML = tHtml; $('cards').innerHTML = cHtml;
};

const actualizar = () => {
  const ahora = new Date(), h = ahora.getHours(), minA = h * 60 + ahora.getMinutes(), hoy = ahora.getDay();
  $('pillHora').textContent = `⏰ ${fmtHora(h, ahora.getMinutes())}`;
  $('pillDia').textContent = `📅 Hoy es ${DIAS[hoy]}`;
  const m = MOMENTOS.find(x => h >= x.ini && h < x.fin) || MOMENTOS[0];
  $('tipIcon').textContent = m.e; $('tipText').textContent = m.t;

  const dd = DATA.find(d => d.n === hoy)!;
  $('hoyTag').textContent = dd.nm;
  $('hoyList').innerHTML = PERSONAS.map(p => `<div class="hoy-item ${p.hoyBg}"><div style="flex:1"><span class="hoy-name">${p.n}</span><span class="hoy-tasks">${getTxt(dd, p.k)}</span></div></div>`).join('');

  const act = PERSONAS.flatMap(p => T_HOR.filter(([k, , , ini, dur]) => getTxt(dd, p.k).includes(k) && minA >= ini && minA < ini + dur).map(([, label, emoji, ini, dur]) => ({ label, emoji, persona: p.n, key: p.k, fin: ini + dur, rest: ini + dur - minA })));
  const keys = new Set(act.map(a => a.key));

  $('alertBox').classList.toggle('vacio', !act.length);
  $('alertTitle').textContent = act.length ? 'Zonas en uso ahora' : 'Sin zonas en uso ahora';
  $('alertTip').style.display = act.length ? 'block' : 'none';
  $('alertList').innerHTML = act.length
    ? act.map(a => `<div class="alert-item"><span>${a.emoji}</span><span class="alert-zona">${a.label}</span><span class="alert-quien">→ ${a.persona}</span><span class="alert-time">⏳ ${a.rest} min · hasta ${fmtHora(Math.floor(a.fin / 60), a.fin % 60)}</span></div>`).join('')
    : `<div class="alert-vacio-msg">✅ Ninguna zona en uso en este momento</div>`;

  document.querySelectorAll('tbody tr').forEach(tr => {
    const esHoy = +(tr as HTMLElement).dataset.dia! === hoy;
    tr.classList.toggle('hoy', esHoy);
    PERSONAS.forEach((p, i) => {
      const td = tr.children[i + 1] as HTMLElement, es = esHoy && keys.has(p.k);
      td.classList.toggle('activa', es);
      td.innerHTML = (es ? `<span class="badge-uso">🟢 EN USO</span>` : '') + td.dataset.original!;
    });
  });

  Array.from($('cards').children).forEach(c => {
    const el = c as HTMLElement, esHoy = +el.dataset.dia! === hoy;
    el.classList.toggle('hoy', esHoy);
    (el.querySelector('.badge-hoy') as HTMLElement).style.display = esHoy ? 'inline-block' : 'none';
    el.querySelectorAll('.persona').forEach(p => {
      const pe = p as HTMLElement, es = esHoy && keys.has(pe.dataset.key as Persona['k']);
      pe.classList.toggle('activa', es);
      pe.innerHTML = `<span class="nombre">${PERSONAS.find(x => x.k === pe.dataset.key)!.n}</span>` + (es ? `<span class="badge-uso">🟢 EN USO</span>` : '') + pe.dataset.original!;
    });
  });
};

build(); actualizar(); setInterval(actualizar, 30000);

// TS build
