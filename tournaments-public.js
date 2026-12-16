(() => {
  const cfg=window.PADEL_PUBLIC_SUPABASE||{};
  if(!window.supabase||!cfg.url||!cfg.publishableKey)return;
  const client=window.supabase.createClient(cfg.url,cfg.publishableKey);
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const labels={registration_url:"Inscrição",keys_url:"Chaves e jogos",participants_url:"Lista de inscritos",whatsapp_url:"Grupo do WhatsApp",replay_url:"TS Replay"};
  const configKeys={registration_url:"registrationUrl",keys_url:"tournamentSheetUrl",participants_url:"registeredListUrl",whatsapp_url:"whatsappGroupUrl",replay_url:"tsReplayUrl"};
  async function init(){
    const {data,error}=await client.from("tournaments").select("id,name,description,date,time,location,status,registration_url,keys_url,participants_url,whatsapp_url,replay_url").in("status",["upcoming","ongoing"]).order("date",{ascending:true,nullsFirst:false});
    if(error||!data?.length)return;
    const area=document.getElementById("live-tournaments"),grid=document.getElementById("live-tournament-grid");
    if(!area||!grid)return;
    area.hidden=false;
    grid.innerHTML=data.map(t=>{const date=t.date?new Date(`${t.date}T12:00:00`).toLocaleDateString("pt-BR"):"Data a definir";const links=Object.keys(labels).filter(k=>t[k]).map(k=>`<a href="${esc(t[k])}" target="_blank" rel="noopener noreferrer">${labels[k]} ↗</a>`).join("");return `<article class="live-tournament-card"><div class="live-tournament-status">${t.status==="ongoing"?"EM ANDAMENTO":"PRÓXIMO TORNEIO"}</div><h3>${esc(t.name)}</h3><p>${esc(t.description||"")}</p><div class="live-tournament-meta">${date}${t.time?` · ${esc(String(t.time).slice(0,5))}`:""}${t.location?` · ${esc(t.location)}`:""}</div><div class="live-tournament-links">${links||"<span>Links serão divulgados em breve.</span>"}</div></article>`}).join("");
    // O torneio mais próximo/ativo controla os botões principais existentes, sem remover os links de reserva, redes ou contato.
    const featured=data.find(t=>t.status==="ongoing")||data[0];
    Object.entries(configKeys).forEach(([column,key])=>{const value=featured[column];if(!value)return;document.querySelectorAll(`[data-tournament-link="${key}"]`).forEach(a=>{a.href=value;a.target="_blank";a.rel="noopener noreferrer";});});
  }
  init();
})();
