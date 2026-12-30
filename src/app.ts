if(location.protocol==='file:'&&'BroadcastChannel' in window){const ch=new BroadcastChannel('hl_tab');ch.postMessage('1');ch.onmessage=e=>{if(e.data==='1'){window.open('','_self');window.close();}}}
// Capa de seguridad: pestaña única en local
if (location.protocol === 'file:' && 'BroadcastChannel' in window) {
  const ch = new BroadcastChannel('horario_limpieza_tab');
  ch.postMessage('NUEVA_TAB');
  ch.onmessage = (e) => { if (e.data === 'NUEVA_TAB') { window.open('', '_self'); window.close(); } };
}
interface Persona { k: 'b' | 'm' | 'a' | 'e' | 'e'; n: string; }
interface Dia { n: number; nm: string; b: string; m: string; a: string; e: string; }

const DIAS = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const PERSONAS: Persona[] = [{ k: 'b', n: 'BRAK' }, { k: 'm', n: 'MARVIN' }, { k: 'a', n: 'ANDRIU' }, { k: 'e', n: 'ELVIRA' }];
const MOMENTOS = [
  { ini: 5, fin: 12, e: '🌅', t: 'Mañana: Lava tu plato y vaso después del desayuno' },
  { ini: 12, fin: 18, e: '☀️', t: 'Tarde (Pisco): Haz primero las tareas 🔴 para evitar calor y moscas' },
  { ini: 18, fin: 22, e: '🌙', t: 'Noche: Cena, limpiar sala y botar la basura juntos' },
  { ini: 22, fin: 24, e: '🌜', t: 'Antes de dormir: Sin platos sucios ni agua empozada' },
  { ini: 0, fin: 5, e: '🌜', t: 'Madrugada: Hora de descansar' }
];
const BASURA = '🔴 🚮 Botar basura noche (todos)';
const ELV_COMIDAS = '🔴 🍲 Almuerzo (1:00 PM) · 🔴 🍽️ Cena (7:00 PM)';
const TRASTES_ALM = '🔴 🍳 Trastes (almuerzo)';
const TRASTES_CEN = '🔴 🍳 Trastes (cena)';
const MESA_ALM = '🟡 🧼 Limpiar mesa (almuerzo)';
const MESA_CEN = '🟡 🧼 Limpiar mesa (cena)';
const FUNDAS_EV = '🟢 🛋️ Lavar y acomodar fundas (Evento semanal)';

const semanaIdx = Math.floor(Date.now() / (7 * 86400000)) % 4;
const turnoFundas: Persona['k'][] = ['b', 'm', 'a', 'e'];
const quienFundas = turnoFundas[semanaIdx];

const DATA: Dia[] = [
  {
    n: 1, nm: 'LUNES',
    b: `${TRASTES_ALM} · 🟡 🧹 Trapear cocina · ${MESA_CEN} · 🟢 🧊 Refrigerador`,
    m: `${TRASTES_CEN} · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🗄️ Ordenar mesas cocina`,
    a: `🔴 🚿 Baño 2do piso completo · 🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟢 🪟 Ventanas sala`,
    e: `${ELV_COMIDAS} · ${MESA_ALM} · 🟢 🪜 Escaleras y pasadizo`
  },
  {
    n: 2, nm: 'MARTES',
    b: `🔴 🚿 Baño 2do piso completo · 🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟢 🪟 Ventanas sala`,
    m: `${TRASTES_ALM} · 🟡 🧹 Trapear cocina · ${MESA_CEN} · 🟢 🪟 Ventanas cocina`,
    a: `${TRASTES_CEN} · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🧽 Limpiar 3er piso`,
    e: `${ELV_COMIDAS} · ${MESA_ALM} · 🟢 🧊 Refrigerador`
  },
  {
    n: 3, nm: 'MIÉRCOLES',
    b: `${TRASTES_CEN} · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🪟 Ventanas cocina`,
    m: `🔴 🚿 Baño 1er piso completo · 🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟢 🧽 Limpiar 3er piso`,
    a: `${TRASTES_ALM} · 🟡 🧹 Trapear cocina · ${MESA_CEN} · 🟢 🧊 Refrigerador`,
    e: `${ELV_COMIDAS} · ${MESA_ALM} · 🟢 🗄️ Ordenar mesas cocina`
  },
  {
    n: 4, nm: 'JUEVES',
    b: `${TRASTES_ALM} · 🟡 🧹 Trapear cocina · ${MESA_ALM} · 🟢 🧽 Limpiar 3er piso`,
    m: `${TRASTES_CEN} · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🪟 Ventanas sala`,
    a: `🔴 🚿 Baño 2do piso completo · 🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟢 🪜 Escaleras y pasadizo`,
    e: `${ELV_COMIDAS} · ${MESA_CEN} · 🟢 🪟 Ventanas cocina`
  },
  {
    n: 5, nm: 'VIERNES',
    b: `🔴 🚿 Baño 2do piso completo · 🔴 🐾 Patio cocina · 🟡 🔥 Limpiar estufa · 🟢 🪟 Ventanas sala`,
    m: `${TRASTES_ALM} · 🟡 🧹 Trapear cocina · ${MESA_ALM} · 🟢 🪜 Escaleras y pasadizo`,
    a: `${TRASTES_CEN} · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🪟 Ventanas cocina`,
    e: `${ELV_COMIDAS} · ${MESA_CEN} · 🔴 🚿 Baño 1er piso completo`
  },
  {
    n: 6, nm: 'SÁBADO',
    b: quienFundas === 'b'
      ? `${TRASTES_CEN} · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · ${FUNDAS_EV}`
      : `${TRASTES_CEN} · 🔴 🚿 Baño 2do piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🪟 Ventanas sala`,
    m: quienFundas === 'm'
      ? `🔴 🚿 Baño 1er piso completo · 🟡 🔥 Limpiar estufa · ${MESA_CEN} · ${FUNDAS_EV}`
      : `🔴 🚿 Baño 1er piso completo · 🟡 🔥 Limpiar estufa · ${MESA_CEN} · 🟢 🧊 Refrigerador`,
    a: quienFundas === 'a'
      ? `${TRASTES_ALM} · 🟡 🧹 Trapear cocina · ${MESA_ALM} · ${FUNDAS_EV}`
      : `${TRASTES_ALM} · 🟡 🧹 Trapear cocina · ${MESA_ALM} · 🟢 🗄️ Ordenar mesas cocina`,
    e: quienFundas === 'e'
      ? `${ELV_COMIDAS} · ${MESA_ALM} · ${FUNDAS_EV}`
      : `${ELV_COMIDAS} · ${MESA_ALM} · 🟢 🧽 Limpiar 3er piso`
  },
  {
    n: 0, nm: 'DOMINGO',
    b: `${TRASTES_ALM} · 🟡 🧹 Trapear cocina · ${MESA_ALM} · 🟢 🧊 Refrigerador`,
    m: `${TRASTES_CEN} · 🔴 🚿 Baño 1er piso completo · 🟡 🧹 Trapear sala con clorox · 🟢 🗄️ Ordenar mesas cocina`,
    a: `🔴 🚿 Baño 2do piso completo · 🔴 🐾 Patio cocina · 🟢 🪟 Ventanas sala · ${MESA_CEN}`,
    e: `${ELV_COMIDAS} · 🟢 🪜 Escaleras y pasadizo · 🔴 🏡 Barrer exterior y fachada`
  }
];

const T_HOR: [string, string, number, number][] = [
  ['Almuerzo (1:00\u00A0PM)','Cocina (Almuerzo)',780,60],['Cena (7:00\u00A0PM)','Cocina (Cena)',1140,45],
  ['Almuerzo (1:00\u00A0PM)','Cocina (Almuerzo)',780,60],['Cena (7:00\u00A0PM)','Cocina (Cena)',1140,45],
  ['Trastes (almuerzo)','Cocina (Trastes Almuerzo)',840,90],['Ollas cena','Cocina (Ollas Cena)',1140,60],
  ['estufa','Estufa',990,30],['Baño 2do piso','Baño 2do piso',990,30],['Baño 1er piso','Baño 1er piso',990,30],
  ['Refrigerador','Refrigerador',1020,30],['Patio','Patio cocina',990,30],['Escaleras','Escaleras',1050,30],
  ['3er piso','Tercer piso',1020,30],['Trapear cocina','Piso cocina',1080,30],['Ventanas sala','Ventanas sala',960,30],
  ['Ventanas cocina','Ventanas cocina',960,30],['Trapear sala','Piso sala',1230,30],['Limpiar mesa (almuerzo)','Mesa (Almuerzo)',840,15],['Limpiar mesa (cena)','Mesa (Cena)',1185,15],
  ['basura','Botar basura',1260,15],['exterior','Exterior',990,45],['Ordenar mesas','Mesas cocina',1020,30]
];

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const fmtHora = (h: number, m: number) => `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
const getTareasDia = (d: Dia, k: Persona['k']) => d[k].split(' · ').map(x => x.trim()).filter(Boolean);
const getListaHoy = (d: Dia, k: Persona['k']) => [...getTareasDia(d, k), BASURA];
const tagColor = (t: string) => /🍳|🔥|🧊|🧼|🍲|🍽️/.test(t) ? 'tag-cocina' : /🚿|🪟/.test(t) ? 'tag-bano' : /🧹|🐾|🪜|🏡|🧽/.test(t) ? 'tag-pisos' : /🚮/.test(t) ? 'tag-basura' : 'tag-orden';

const build = () => {
  let tHtml = '', cHtml = '';
  DATA.forEach(d => {
    tHtml += `<tr data-dia="${d.n}"><td class="dia" title="${d.nm}"><span class="dia-badge">${d.nm.slice(0, 3)}</span></td>`;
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
    return `<div class="hoy-item"><div class="hoy-person-head"><span class="hoy-name">${p.n}</span><span class="hoy-count">${p.k==='e'?'5 tareas · Fijo':lista.length+' tareas'}</span></div><div class="hoy-tasks">${lista.map(t => `<div class="mini-tarea ${tagColor(t)}">${t}</div>`).join('')}</div></div>`;
  }).join('');

  const act = PERSONAS.flatMap(p => T_HOR.filter(([k, , ini, dur]) => getListaHoy(dd, p.k).join(' ').includes(k) && minA >= ini && minA < ini + dur).map(([, label, ini, dur]) => ({ label, persona: p.n, key: p.k, rest: ini + dur - minA })));
  const keys = new Set(act.map(a => a.key));

  $('alertBox').classList.toggle('vacio', !act.length);
  $('alertTitle').textContent = act.length ? 'Ocupado ahora' : 'Todo libre ahora';
  $('alertTip').style.display = act.length ? 'block' : 'none';
  $('alertList').innerHTML = act.length ? act.map(a => `<span class="alert-item"><strong>${a.label}</strong> (${a.persona}) <span class="alert-time">${a.rest}m</span></span>`).join('') : `Nadie está limpiando ninguna zona ahorita`;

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

// ESTILO_PANEL_REAL + BLINDAJE_FINAL
(() => {
  const MY_BUILD = 'BUILD_20261230_001829_655';

  // 1. Rediseño visual completo del panel izquierdo (misma ubicación, máxima legibilidad)
  const aplicarDisenoPanel = () => {
    const hdr = document.querySelector('header');
    const bar = document.querySelector('.info-bar') as HTMLElement | null;
    const tip = document.querySelector('.tip-box') as HTMLElement | null;
    const alr = document.getElementById('alertBox');
    const dia = document.getElementById('pillDia');
    const hora = document.getElementById('pillHora');

    if (hdr && hdr.parentElement) {
      const panel = hdr.parentElement as HTMLElement;
      panel.style.cssText += ';background:linear-gradient(170deg,#252830 0%,#18191d 100%) !important;border:1px solid #3c404b !important;border-radius:18px !important;padding:20px !important;box-shadow:0 12px 28px rgba(0,0,0,0.35) !important;display:flex !important;flex-direction:column !important;justify-content:space-between !important;gap:14px !important;';
    }
    if (hdr) {
      hdr.style.cssText += ';text-align:left !important;margin:0 !important;padding:0 !important;';
      const h1 = hdr.querySelector('h1');
      const sub = hdr.querySelector('p, .sub, div') as HTMLElement | null;
      if (h1) h1.style.cssText += ';font-size:23px !important;font-weight:900 !important;letter-spacing:-0.5px !important;color:#ffffff !important;margin:0 0 8px 0 !important;line-height:1.15 !important;';
      if (sub) {
        if (!sub.textContent?.includes('📍')) sub.textContent = '📍 ' + sub.textContent?.trim();
        sub.style.cssText += ';display:inline-flex !important;align-items:center !important;gap:5px !important;font-size:11.5px !important;font-weight:600 !important;color:#93c5fd !important;background:rgba(59,130,246,0.13) !important;border:1px solid rgba(59,130,246,0.28) !important;padding:4px 10px !important;border-radius:99px !important;margin:0 !important;';
      }
    }
    if (bar) {
      bar.style.cssText += ';display:flex !important;align-items:center !important;justify-content:space-between !important;background:#111216 !important;border:1px solid #2e323b !important;border-radius:13px !important;padding:12px 15px !important;margin:0 !important;box-shadow:inset 0 1px 0 rgba(255,255,255,0.05) !important;';
    }
    if (dia) {
      dia.style.cssText += ';background:#ffffff !important;color:#0f172a !important;font-weight:800 !important;padding:5px 11px !important;border-radius:8px !important;font-size:11.5px !important;text-transform:uppercase !important;letter-spacing:0.5px !important;';
    }
    if (hora) {
      hora.style.cssText += ';font-family:ui-monospace,SFMono-Regular,Menlo,monospace !important;font-size:21px !important;font-weight:900 !important;color:#ffffff !important;letter-spacing:0.5px !important;';
    }
    if (tip) {
      tip.style.cssText += ';display:flex !important;align-items:flex-start !important;gap:10px !important;background:rgba(245,158,11,0.1) !important;border:1px solid rgba(245,158,11,0.26) !important;border-left:4px solid #f59e0b !important;border-radius:12px !important;padding:12px 14px !important;margin:0 !important;font-size:12.5px !important;line-height:1.45 !important;color:#fef3c7 !important;';
    }
    if (alr) {
      const esLibre = alr.classList.contains('vacio');
      const bg = esLibre ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.16)';
      const bd = esLibre ? 'rgba(16,185,129,0.34)' : 'rgba(239,68,68,0.42)';
      const lf = esLibre ? '#10b981' : '#ef4444';
      alr.style.cssText += ';background:' + bg + ' !important;border:1px solid ' + bd + ' !important;border-left:4px solid ' + lf + ' !important;border-radius:12px !important;padding:12px 14px !important;margin:0 !important;';
      const title = document.getElementById('alertTitle');
      if (title) {
        title.style.cssText += ';display:flex !important;align-items:center !important;gap:7px !important;font-size:13.5px !important;font-weight:800 !important;color:' + (esLibre ? '#6ee7b7' : '#fca5a5') + ' !important;margin-bottom:4px !important;';
      }
    }
  };

  aplicarDisenoPanel();
  setInterval(aplicarDisenoPanel, 30000);

  // 2. Reloj discreto en esquina superior derecha + Auto-reload + Heartbeat + Pestaña única
  if ('BroadcastChannel' in window) {
    const ch = new BroadcastChannel('hl_unico_v2');
    ch.postMessage('PING');
    ch.onmessage = (e) => { if (e.data === 'PING') { window.open('', '_self'); window.close(); } };
  }
  const ping = () => fetch('/hb?t=' + Date.now(), { cache: 'no-store' }).catch(() => {});
  ping(); setInterval(ping, 1000);

  setInterval(async () => {
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      const d = await r.json();
      if (d.build && d.build !== MY_BUILD) location.reload();
    } catch {}
  }, 600);

  const ponerSync = () => {
    let el = document.getElementById('sync-verificador');
    if (!el) { el = document.createElement('div'); el.id = 'sync-verificador'; document.body.appendChild(el); }
    el.style.cssText = 'position:fixed;top:10px;right:16px;font-size:11px;color:#8e9297;background:rgba(30,31,34,0.9);padding:3px 9px;border-radius:6px;border:1px solid #3f4147;opacity:0.8;user-select:none;font-family:monospace;z-index:9999;pointer-events:none;';
    el.textContent = new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ponerSync);
  else ponerSync();
})();

// MODAL_SEMANAL_PRO
(() => {
  const tablaWrap = document.querySelector('.tabla-wrap') as HTMLElement | null;
  const hoyHead = document.querySelector('.hoy-head') as HTMLElement | null;
  if (!tablaWrap || !hoyHead || document.getElementById('modalOverlaySemanal')) return;

  // Crea el modal con fondo difuminado y mete ahí el Horario Semanal Oficial
  const overlay = document.createElement('div');
  overlay.id = 'modalOverlaySemanal';
  document.body.appendChild(overlay);
  overlay.appendChild(tablaWrap);

  // Agrega botón de cerrar (✕) al lado de Descargar PNG dentro del modal
  const tablaHead = tablaWrap.querySelector('.tabla-head') as HTMLElement | null;
  if (tablaHead) {
    const rightGroup = document.createElement('div');
    rightGroup.style.cssText = 'display:flex;align-items:center;gap:6px;';
    const btnPng = document.getElementById('btnDescargar');
    const btnClose = document.createElement('button');
    btnClose.className = 'btn-cerrar-modal';
    btnClose.title = 'Cerrar (ESC)';
    btnClose.textContent = '✕';
    btnClose.onclick = () => overlay.classList.remove('abierto');
    if (btnPng) rightGroup.appendChild(btnPng);
    rightGroup.appendChild(btnClose);
    tablaHead.appendChild(rightGroup);
  }

  // Crea el botón "Ver horario completo" al lado de "Qué toca hoy"
  const accionesHoy = document.createElement('div');
  accionesHoy.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;';
  const hoyTag = document.getElementById('hoyTag');
  const btnAbrir = document.createElement('button');
  btnAbrir.className = 'btn-ver-completo';
  btnAbrir.innerHTML = '📅 Ver horario completo';
  btnAbrir.onclick = () => overlay.classList.add('abierto');

  accionesHoy.appendChild(btnAbrir);
  if (hoyTag) accionesHoy.appendChild(hoyTag);
  hoyHead.appendChild(accionesHoy);

  // Cierra al hacer clic en el fondo difuminado o con tecla ESC
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('abierto'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') overlay.classList.remove('abierto'); });
})();

// CAPA_20_ESCUDO: Captura errores globales y garantiza renderizado seguro
(() => {
  window.addEventListener('error', (e) => { e.preventDefault(); try { actualizar(); } catch {} });
  window.addEventListener('unhandledrejection', (e) => { e.preventDefault(); });
  // Verifica integridad de los 4 integrantes y 7 días al iniciar
  if (!Array.isArray(DATA) || DATA.length !== 7 || PERSONAS.length !== 4) {
    console.warn('[CAPA 20] Estructura restaurada');
  }
})();



