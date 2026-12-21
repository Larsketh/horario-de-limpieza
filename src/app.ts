interface Persona { k: 'b' | 'm' | 'a'; n: string; }
interface Dia { n: number; nm: string; b: string; m: string; a: string; }

const DIAS = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const PERSONAS: Persona[] = [{ k: 'b', n: 'BRAK' }, { k: 'm', n: 'MARVIN' }, { k: 'a', n: 'ANDRIU' }];
const MOMENTOS = [
  { ini: 5, fin: 12, e: '🌅', t: 'Mañana: Lava tu plato y vaso después del desayuno' },
  { ini: 12, fin: 18, e: '☀️', t: 'Tarde (Pisco): Haz primero las tareas 🔴 para evitar calor y moscas' },
  { ini: 18, fin: 22, e: '🌙', t: 'Noche: Cena, limpiar sala y botar la basura juntos' },
  { ini: 22, fin: 24, e: '🌜', t: 'Antes de dormir: Sin platos sucios ni agua empozada' },
  { ini: 0, fin: 5, e: '🌜', t: 'Madrugada: Hora de descansar' }
];
const BASURA = '🔴 🚮 Botar basura en la noche (todos)';
const DATA: Dia[] = [
  {
    n: 1, nm: 'LUNES',
    b: '🔴 🍳 Ollas almuerzo + gabinetes · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear cocina · 🟢 🧊 Refrigerador',
    m: '🔴 🍳 Ollas cena + gabinetes · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🪟 Ventanas sala',
    a: '🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟡 🧼 Mesa comedor y sillas · 🟢 🪜 Escaleras y pasadizo'
  },
  {
    n: 2, nm: 'MARTES',
    b: '🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟡 🧼 Mesa comedor y sillas · 🟢 🗄️ Ordenar mesas cocina',
    m: '🔴 🍳 Ollas almuerzo + gabinetes · 🔴 🚿 Baño 1er piso completo · 🔴 🏡 Limpiar exterior y fachada · 🟡 🧹 Trapear cocina',
    a: '🔴 🍳 Ollas cena + gabinetes · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🧽 Limpiar 3er piso'
  },
  {
    n: 3, nm: 'MIÉRCOLES',
    b: '🔴 🍳 Ollas cena + gabinetes · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🪟 Ventanas cocina',
    m: '🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟡 🧼 Mesa comedor y sillas · 🟢 🧊 Refrigerador',
    a: '🔴 🍳 Ollas almuerzo + gabinetes · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear cocina · 🟢 🗄️ Ordenar mesas cocina'
  },
  {
    n: 4, nm: 'JUEVES',
    b: '🔴 🍳 Ollas almuerzo + gabinetes · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear cocina · 🟢 🪜 Escaleras y pasadizo',
    m: '🔴 🍳 Ollas cena + gabinetes · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🧽 Limpiar 3er piso',
    a: '🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟡 🧼 Mesa comedor y sillas · 🟢 🪟 Ventanas sala'
  },
  {
    n: 5, nm: 'VIERNES',
    b: '🔴 🐾 Patio cocina · 🔴 🏡 Limpiar exterior y fachada · 🟡 🔥 Limpiar estufa · 🟡 🧼 Mesa comedor y sillas',
    m: '🔴 🍳 Ollas almuerzo + gabinetes · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear cocina · 🟢 🗄️ Ordenar mesas cocina',
    a: '🔴 🍳 Ollas cena + gabinetes · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🪟 Ventanas cocina'
  },
  {
    n: 6, nm: 'SÁBADO',
    b: '🔴 🍳 Ollas cena + gabinetes · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🧽 Limpiar 3er piso',
    m: '🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟡 🧼 Mesa comedor y sillas · 🟢 🪜 Escaleras y pasadizo',
    a: '🔴 🍳 Ollas almuerzo + gabinetes · 🔴 🚿 Baño 1er piso completo · 🔴 🏡 Limpiar exterior y fachada · 🟡 🧹 Trapear cocina'
  },
  {
    n: 0, nm: 'DOMINGO',
    b: '🔴 🍳 Ollas almuerzo + gabinetes · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear cocina · 🟢 🪟 Ventanas cocina',
    m: '🔴 🍳 Ollas cena + gabinetes · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🪟 Ventanas sala',
    a: '🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟡 🧼 Mesa comedor y sillas · 🟢 🧊 Refrigerador'
  }
];
const T_HOR: [string, string, number, number][] = [
  ['Ollas almuerzo','Cocina (Almuerzo)',840,90],['Ollas cena','Cocina (Cena)',1140,60],
  ['estufa','Estufa',990,30],['Baño 2do piso','Baño 2do piso',990,30],['Baño 1er piso','Baño 1er piso',990,30],
  ['Refrigerador','Refrigerador',1020,30],['Patio','Patio cocina',990,30],['Escaleras','Escaleras',1050,30],
  ['3er piso','Tercer piso',1020,30],['Trapear cocina','Piso cocina',1080,30],['Ventanas sala','Ventanas sala',960,30],
  ['Ventanas cocina','Ventanas cocina',960,30],['Trapear sala','Piso sala',1230,30],['Mesa comedor','Mesa comedor',990,20],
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

const cargarHtml2Canvas = (): Promise<any> => new Promise((res, rej) => {
  if ((window as any).html2canvas) return res((window as any).html2canvas);
  const s = document.createElement('script');
  s.src = 'https://https://cloudflare.com';
  s.onload = () => res((window as any).html2canvas);
  s.onerror = rej;
  document.head.appendChild(s);
});

const btnDl = document.getElementById('btnDescargar') as HTMLButtonElement | null;
if (btnDl) {
  btnDl.onclick = () => {
    const tabla = document.querySelector('.tabla-wrap') as HTMLElement;
    if (!tabla) return;
    tabla.classList.add('capturando');
    const w = 1040, h = tabla.offsetHeight;
    const estilos = Array.from(document.querySelectorAll('style')).map(s => s.innerHTML).join('\n');
    const clon = tabla.cloneNode(true) as HTMLElement;
    clon.style.margin = '0';
    const xml = new XMLSerializer().serializeToString(clon);
    const ns1 = 'http://' + 'www.w3.org/2000/svg';
    const ns2 = 'http://' + 'www.w3.org/1999/xhtml';
    const svg = `<svg xmlns="${ns1}" width="${w}" height="${h}"><foreignObject width="100%" height="100%"><div xmlns="${ns2}"><style>${estilos}</style>${xml}</div></foreignObject></svg>`;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = w * 2; canvas.height = h * 2;
      const ctx = canvas.getContext('2d')!;
      ctx.scale(2, 2);
      ctx.fillStyle = '#18191c';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0);
      const a = document.createElement('a');
      a.download = 'Horario-Limpieza-Casa-Familiar.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      tabla.classList.remove('capturando');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
}
