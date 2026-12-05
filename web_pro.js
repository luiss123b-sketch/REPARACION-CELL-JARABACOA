const SB_URL = "https://neggjzosecrdveuqrqnc.supabase.co";
const SB_KEY = "cat << EOF > ~/Desktop/"REPARACION-CELL-JARABACOA-main 2"/web_pro.js
const SB_URL = "https://neggjzosecrdveuqrqnc.supabase.co";
const SB_KEY = "$(pbpaste)";
EOF
cat << 'EOF' >> ~/Desktop/"REPARACION-CELL-JARABACOA-main 2"/web_pro.js
async function sbFetch(path, opt = {}) {
  const res = await fetch(SB_URL + "/rest/v1/" + path, {
    ...opt,
    headers: {
      "apikey": SB_KEY,
      "Authorization": "Bearer " + SB_KEY,
      "Content-Type": "application/json",
      "Prefer": "resolution=merge-duplicates,return=representation",
      ...(opt.headers || {})
    }
  });
  return res.ok ? res.json() : null;
}

window.sincronizarCatalogoSupabase = async function(subir) {
  try {
    if (subir) {
      const lista = JSON.parse(localStorage.getItem("rc_cat_v2") || "[]");
      if (!lista.length) return;
      await sbFetch("catalogo_web?id=eq.1", {
        method: "POST",
        body: JSON.stringify({ id: 1, items: lista, updated_at: new Date().toISOString() })
      });
    } else {
      const data = await sbFetch("catalogo_web?id=eq.1&select=items");
      if (data && data[0] && Array.isArray(data[0].items) && data[0].items.length > 0) {
        localStorage.setItem("rc_cat_v2", JSON.stringify(data[0].items));
        if (Array.isArray(window.DEF)) {
          window.DEF.length = 0;
          data[0].items.forEach(x => window.DEF.push(x));
        }
        if (typeof window.drawExcel === "function") window.drawExcel();
      }
    }
  } catch (e) {}
};
EOF";
async function sbFetch(path, opt = {}) {
  const res = await fetch(SB_URL + "/rest/v1/" + path, {
    ...opt,
    headers: {
      "apikey": SB_KEY,
      "Authorization": "Bearer " + SB_KEY,
      "Content-Type": "application/json",
      "Prefer": "resolution=merge-duplicates,return=representation",
      ...(opt.headers || {})
    }
  });
  return res.ok ? res.json() : null;
}

window.sincronizarCatalogoSupabase = async function(subir) {
  try {
    if (subir) {
      const lista = JSON.parse(localStorage.getItem("rc_cat_v2") || "[]");
      if (!lista.length) return;
      await sbFetch("catalogo_web?id=eq.1", {
        method: "POST",
        body: JSON.stringify({ id: 1, items: lista, updated_at: new Date().toISOString() })
      });
    } else {
      const data = await sbFetch("catalogo_web?id=eq.1&select=items");
      if (data && data[0] && Array.isArray(data[0].items) && data[0].items.length > 0) {
        localStorage.setItem("rc_cat_v2", JSON.stringify(data[0].items));
        if (Array.isArray(window.DEF)) {
          window.DEF.length = 0;
          data[0].items.forEach(x => window.DEF.push(x));
        }
        if (typeof window.drawExcel === "function") window.drawExcel();
      }
    }
  } catch (e) {}
};
window.consultarEstadoOrdenWeb = async function() {
  const num = (document.getElementById("rcOrdenNum")?.value || "").replace(/\D/g, "");
  const suc = document.getElementById("rcOrdenSuc")?.value || "Medina";
  const box = document.getElementById("rcOrdenRes");
  if (!num) { box.innerHTML = '<span style="color:#f87171;">⚠️ Escribe tu número de orden.</span>'; return; }
  box.innerHTML = '<span style="color:#f5b915;">🔍 Buscando orden #' + num + ' en ' + suc + '...</span>';
  try {
    let data = await sbFetch("tickets?select=numero_orden,orden_sucursal,sucursal,dispositivo,fallo,estado,fecha,fecha_salida&sucursal=eq." + encodeURIComponent(suc) + "&orden_sucursal=eq." + num);
    if (!data || !data.length) {
      data = await sbFetch("tickets?select=numero_orden,orden_sucursal,sucursal,dispositivo,fallo,estado,fecha,fecha_salida&numero_orden=eq." + num);
    }
    if (!data || !data.length) {
      box.innerHTML = '<span style="color:#f87171;">❌ No encontramos la orden #' + num + ' en ' + suc + '. Verifica el número o la sucursal.</span>';
      return;
    }
    const t = data[0];
    const est = String(t.estado || "EN REVISIÓN").toUpperCase();
    const color = est === "ENTREGADO" ? "#38bdf8" : (est === "LISTO" ? "#4ade80" : "#f5b915");
    const icono = est === "ENTREGADO" ? "✅" : (est === "LISTO" ? "🎉" : "🛠️");
    box.innerHTML = `<div style="background:#0b0e14;border:1px solid ${color};border-radius:12px;padding:12px;text-align:left;margin-top:8px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="color:#fff;">Orden #${t.orden_sucursal || t.numero_orden} • ${t.sucursal}</strong>
        <span style="background:${color}22;color:${color};border:1px solid ${color};padding:2px 8px;border-radius:99px;font-size:0.75rem;font-weight:800;">${icono} ${est}</span>
      </div>
      <div style="color:#cbd5e1;font-size:0.84rem;margin-top:6px;">📱 <b>Equipo:</b> ${t.dispositivo || "Dispositivo"}</div>
      <div style="color:#94a3b2;font-size:0.8rem;">🔧 <b>Servicio:</b> ${t.fallo || "Revisión técnica"}</div>
      <div style="color:#94a3b2;font-size:0.76rem;margin-top:4px;">📅 Ingreso: ${String(t.fecha || "").slice(0, 10)}</div>
    </div>`;
  } catch (e) {
    box.innerHTML = '<span style="color:#f87171;">Error al consultar. Intenta por WhatsApp.</span>';
  }
};
window.addEventListener("DOMContentLoaded", () => {
  window.sincronizarCatalogoSupabase(false);
  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "rcExBSave" || b.classList.contains("b-s1") || b.id === "rcExBAddOk" || b.classList.contains("b-d1")) {
      setTimeout(() => window.sincronizarCatalogoSupabase(true), 250);
    }
  });
  const heroBtns = document.querySelector(".hero-content div");
  if (heroBtns && !document.getElementById("btnConsultaOrdenHero")) {
    const btn = document.createElement("button");
    btn.id = "btnConsultaOrdenHero";
    btn.className = "btn-outline";
    btn.style.cssText = "border-color:#38bdf8;color:#38bdf8;";
    btn.innerHTML = "📋 Estado de mi Reparación";
    btn.onclick = () => document.getElementById("modalConsultaOrden").style.display = "grid";
    heroBtns.appendChild(btn);
  }
  const mod = document.createElement("div");
  mod.id = "modalConsultaOrden";
  mod.style.cssText = "display:none;position:fixed;inset:0;background:rgba(0,0,0,0.86);z-index:99999;place-items:center;padding:16px;";
  mod.onclick = e => { if (e.target === mod) mod.style.display = "none"; };
  mod.innerHTML = `<div style="background:#12151e;border:1.5px solid #38bdf8;border-radius:20px;max-width:420px;width:100%;padding:22px;position:relative;color:#fff;">
    <button onclick="document.getElementById('modalConsultaOrden').style.display='none'" style="position:absolute;top:12px;right:14px;background:none;border:none;color:#94a3b8;font-size:1.4rem;cursor:pointer;">✕</button>
    <h3 style="margin:0 0 6px;color:#38bdf8;">📋 Consulta tu Reparación</h3>
    <p style="font-size:0.82rem;color:#94a3b8;margin-bottom:12px;">Ingresa el número de orden de tu recibo y elige la sucursal.</p>
    <div style="display:flex;gap:8px;margin-bottom:10px;">
      <select id="rcOrdenSuc" class="adm-input" style="margin:0;width:48%;"><option value="Medina">📍 Medina</option><option value="Pinar Quemado">📍 Pinar Quemado</option></select>
      <input type="number" id="rcOrdenNum" class="adm-input" placeholder="N° Orden (Ej: 105)" style="margin:0;width:52%;">
    </div>
    <button onclick="window.consultarEstadoOrdenWeb()" class="btn-gold" style="width:100%;background:#38bdf8;color:#05101e;">🔍 Consultar Ahora</button>
    <div id="rcOrdenRes" style="margin-top:10px;font-size:0.84rem;text-align:center;"></div>
  </div>`;
  document.body.appendChild(mod);
});

(function(){
  const st = document.createElement("style");
  st.id = "hide-add-public";
  st.textContent = "button[onclick*='openAddModal'], button[onclick*='rcAdd'], #btnAddPub, .btn-add-pub { display: none !important; }";
  document.head.appendChild(st);
  setInterval(() => {
    const adm = document.getElementById("rcExcelAdm");
    const abierto = adm && adm.offsetParent !== null;
    st.disabled = !!abierto;
    document.querySelectorAll("button").forEach(b => {
      if ((b.innerText || "").includes("Agregar Dispositivo")) {
        b.style.setProperty("display", abierto ? "inline-flex" : "none", "important");
      }
    });
  }, 200);
})();
