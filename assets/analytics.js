"use strict";

// A profile ID is only a local key. Consent is separate from the learner record
// and never included in a family backup. No persistent queue or PostHog SDK.
window.K12Analytics = (() => {
  const prefix="k12.analytics.english.v1.";
  const options={credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",cache:"no-store",mode:"same-origin"};
  const blocked=()=>navigator.globalPrivacyControl===true || navigator.doNotTrack==="1";
  let owner, generation=0, timer, config, fetching, retryAfter=0, panel;
  const pending=[], sending=new Set(), revoked=new Set();

  function consent(id) {
    if (!id || revoked.has(id)) return;
    try {
      const value=JSON.parse(localStorage.getItem(prefix+id));
      if (typeof value?.policy==="string" && Number.isSafeInteger(value.at) &&
          value.at>0 && value.at<=Date.now()) return value;
    } catch { /* No storage means no permission. */ }
  }
  function reset() {
    generation++;
    clearTimeout(timer);
    pending.length=0;
    for (const controller of sending) controller.abort();
    sending.clear();
  }
  function stop(id) {
    if (owner===id) reset();
    revoked.add(id);
    try {
      localStorage.removeItem(prefix+id);
      revoked.delete(id);
      return true;
    } catch { return false; }
  }
  function select(id) {
    if (owner!==id) {
      reset();
      owner=id;
      panel=null;
    }
  }
  async function settings(refresh=false) {
    if (blocked() || typeof fetch!=="function" || typeof AbortController==="undefined") return;
    if (fetching) return fetching;
    if (!refresh && config && Date.now()<config.until) return config;
    if (!refresh && Date.now()<retryAfter) return;
    fetching=(async()=>{
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),3000);
      try {
        const r=await fetch("/assets/analytics-config.json",{...options,signal:controller.signal});
        if (!r.ok) return;
        const value=await r.json();
        if (value?.enabled===false) return {enabled:false};
        if (value?.enabled===true && ["US","EU","CUSTOM"].includes(value.region) &&
            (value.retentionDays===null || (Number.isInteger(value.retentionDays) && value.retentionDays>0 && value.retentionDays<=3650)) &&
            typeof value.policy==="string" && /^[1-9]\d{0,4}\.(EU|US|CUSTOM)\.\d+\.[0-9a-f]{16}$/.test(value.policy) &&
            value.policy.includes("."+value.region+"."+(value.retentionDays ?? 0)+".")) return value;
      } catch { /* The app works without the relay. */ }
      finally { clearTimeout(timeout); }
    })().then(value=>{
      fetching=null;
      config=value ? {...value,until:Date.now()+300000} : null;
      if (!value) retryAfter=Date.now()+30000;
      return config;
    });
    return fetching;
  }

  function permitted(g,choice) {
    if (g!==generation || blocked()) return false;
    const stored=consent(owner);
    return stored && stored.policy===choice.policy && stored.at===choice.at;
  }
  async function flush() {
    clearTimeout(timer);
    if (!pending.length) return;
    const {g,choice}=pending[0];
    const events=pending.splice(0).map(item=>item.row);
    if (!permitted(g,choice) || sending.size>=4 || Date.now()<retryAfter) return;
    const current=await settings();
    if (!current?.enabled || current.policy!==choice.policy || !permitted(g,choice) || sending.size>=4) return;
    const controller=new AbortController();
    sending.add(controller);
    const timeout=setTimeout(()=>controller.abort(),6000);
    try {
      const response=await fetch("/api/english-events",{
        ...options,method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({policy:current.policy,events}),keepalive:true,signal:controller.signal,
      });
      if (!response.ok) {
        config=null;
        retryAfter=Date.now()+30000;
      }
    } catch {
      if (generation===g) retryAfter=Date.now()+30000;
    } finally {
      clearTimeout(timeout);
      sending.delete(controller);
    }
  }
  function start(id) {
    try {
      const choice=consent(id);
      if (!choice || owner!==id || blocked() || typeof K12EventSchema==="undefined" ||
          !crypto.randomUUID || (config && Date.now()<config.until && config.policy!==choice.policy)) return;
      const run=crypto.randomUUID(),g=generation;
      let seq=0,last=Date.now();
      // Load only the same-site switch and policy. Never hold a lesson open.
      void settings();
      return {since:choice.at,emit(fields) {
        if (!permitted(g,choice) || Date.now()-last>1800000 || seq>=1000) return;
        const row={...fields,run,seq:seq+1};
        if (!K12EventSchema.valid(row)) return;
        seq++;
        last=Date.now();
        if (!pending.length) timer=setTimeout(flush,600);
        pending.push({row,g,choice});
        if (pending.length>=K12EventSchema.maxBatch) void flush();
      }};
    } catch { /* Older browsers simply skip analytics. */ }
  }
  window.addEventListener("pagehide",flush);
  document.addEventListener("visibilitychange",()=>{if (document.hidden) void flush();});
  window.addEventListener("storage",e=>{
    if (e.key===null || e.key===prefix+owner) {
      reset();
      panel?.refresh();
    }
  });

  // Both adult views mount this control. Changing profile replaces the whole
  // panel, including any unchecked/checked confirmation for the previous one.
  function mount(host,id) {
    select(id);
    if (!host || !id) return;
    const box=document.createElement("details");
    box.className="en-sharing";
    const heading=document.createElement("summary"), content=document.createElement("div");
    box.append(heading,content);
    host.replaceChildren(box);
    let version=0;
    const current=()=>box.isConnected && owner===id;
    const title=()=>heading.textContent="Chia sẻ số liệu Tiếng Anh · "+(consent(id) ? "Đã đồng ý" : "Đang tắt");
    function add(tag,label) {
      const el=document.createElement(tag);
      el.textContent=label;
      if (tag==="button") el.type="button";
      content.append(el);
      return el;
    }
    async function refresh() {
      title();
      const n=++version;
      content.replaceChildren();
      if (!box.open || !current()) return;
      const saved=consent(id);
      add("p","Tùy chọn của gia đình cho hồ sơ này trên trình duyệt này. Dù chọn cách nào, con vẫn học được đầy đủ.");
      const status=add("p","");
      status.setAttribute("role","status");
      if (saved) {
        const off=add("button","Dừng chia sẻ");
        off.onclick=()=>{
          if (!current()) return;
          if (!stop(id)) {
            status.textContent="Không xóa được lựa chọn. Hãy kiểm tra quyền lưu của trình duyệt.";
            return;
          }
          void refresh();
          heading.focus();
        };
      }
      if (blocked()) {
        status.textContent="Trình duyệt yêu cầu không theo dõi. Ứng dụng không gửi số liệu.";
        return;
      }
      status.textContent="Đang kiểm tra cài đặt…";
      const c=await settings(true);
      if (n!==version || !current()) return;
      if (!c?.enabled) {
        status.textContent=c ? "Dịch vụ chưa bật. Ứng dụng không gửi số liệu." :
          "Chưa kết nối được dịch vụ. Việc học vẫn tiếp tục.";
        return;
      }
      const active=saved?.policy===c.policy;
      status.textContent=active ? "Đang chia sẻ. Có thể dừng bất cứ lúc nào." :
        saved ? "Điều kiện đã thay đổi. Đã dừng gửi cho đến khi gia đình đồng ý lại." :
        "Đang tắt. Chỉ bật khi phụ huynh và con cùng đồng ý.";
      const location={EU:"Liên minh châu Âu",US:"Hoa Kỳ",CUSTOM:"máy chủ do đơn vị vận hành chọn"}[c.region];
      add("p","Để tìm chỗ khó và cải thiện bài học, VNEST gửi tới PostHog ("+location+
        ") khối, số bài, bước học, mức hỗ trợ, kết quả, tuần đến hẹn ôn, lỗi thiết bị và mã ngẫu nhiên riêng cho mỗi lượt học.");
      add("p","Không gửi tên, mã hồ sơ, đường dẫn, bài viết, ảnh, giọng nói hoặc bản chép. Không ghi màn hình.");
      const retention=c.retentionDays ? "Đơn vị vận hành công bố thời hạn lưu là "+c.retentionDays+" ngày." :
        "Đơn vị vận hành chưa công bố thời hạn lưu tại đây. Gia đình nên hỏi rõ trước khi bật.";
      add("p",retention+" Dừng chia sẻ sẽ ngừng gửi mới, không xóa số liệu đã gửi.");
      if (active) return;
      const label=add("label","Tôi là phụ huynh hoặc người giám hộ. Tôi đã giải thích cho con và cả hai đồng ý chia sẻ.");
      const check=document.createElement("input");
      check.type="checkbox";
      check.autocomplete="off";
      label.prepend(check);
      const enable=add("button","Bật chia sẻ cho hồ sơ này");
      enable.disabled=true;
      check.onchange=()=>enable.disabled=!check.checked;
      enable.onclick=()=>{
        if (!current() || !check.checked || blocked() || version!==n) return;
        if (Date.now()>=c.until) return void refresh();
        try {
          reset();
          localStorage.setItem(prefix+id,JSON.stringify({policy:c.policy,at:Date.now()}));
          revoked.delete(id);
          void refresh();
          heading.focus();
        } catch { status.textContent="Chưa lưu được lựa chọn nên chưa bật chia sẻ."; }
      };
    }
    title();
    panel={refresh};
    box.ontoggle=refresh;
  }
  return {select,mount,start,stop};
})();
