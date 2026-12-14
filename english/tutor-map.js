"use strict";

// Both the family desk and English Studio use the same evidence and wording.
// One recent observation per lesson, never a time or pronunciation score.
const TutorMap = (() => {
  const skills = [
    ["listen","Nghe hiểu","Chọn thông tin sau khi nghe"],
    ["words","Từ vựng","Tự nhớ nghĩa trước khi mở thẻ"],
    ["talk","Phản xạ giao tiếp","Đáp lại trong hội thoại"],
    ["ask","Đặt câu hỏi","Hỏi để tìm hoặc kiểm tra thông tin"],
    ["transfer","Vận dụng vào tình huống mới","Đề hẹn hoặc thử thách cuối nhiệm vụ ở lần gặp đầu"],
  ];
  const names = ["Cần hỗ trợ","Cần gợi ý","Tự làm"];
  const sources = {listen:"Chọn đáp án",adult:"Người lớn xác nhận",ai:"AI nhận xét chữ",
    local:"Khớp mẫu trên máy",self:"Tự đánh giá"};
  function category(e) {
    if (e.repeat || e.seen || e.unheard || e.mark==null) return;
    if (e.kind==="listen") return "listen";
    if (e.kind==="recall") return "words";
    if (["talk","dialogue","extra"].includes(e.kind)) return "talk";
    if (["ask","question"].includes(e.kind)) return "ask";
    if (e.kind==="transfer" || (e.kind==="mission" && e.part===4)) return "transfer";
  }
  function source(e) {
    return e.kind==="listen" ? "listen" : e.adult ? "adult" : e.ai ? "ai" : e.local ? "local" : "self";
  }
  function status(rows) {
    if (rows.length<2) return "Chưa đủ dữ liệu";
    if (rows.every(e=>e.mark===2)) return names[2];
    if (rows.filter(e=>e.mark===0).length*2>=rows.length) return names[0];
    return names[1];
  }
  function action(key,rows,state,next,now) {
    const weak=rows.find(e=>e.mark<2);
    const i=weak?.i ?? (rows.length ? (rows[0].i+1)%24 : next);
    if (key==="transfer") {
      const checks=TutorPlan.checks(state);
      const due=TutorPlan.pending(state,now).find(j=>checks[j].round<2 && !checks[j].opened);
      if (due!=null) return {key,i:due,title:"Thử bài đến hẹn",due:true};
      const order=Array.from({length:6},(_,j)=>(Math.floor(i/4)+j)%6);
      const id=order.find(j=>state.missions?.[j]?.marks.length && !state.missions[j].done) ??
        order.find(j=>!state.missions?.[j]?.done) ?? order[0];
      return {key,i:4*id,id,title:state.missions?.[id]?.done ? "Luyện lại nhiệm vụ "+(id+1) : "Làm nhiệm vụ "+(id+1)};
    }
    if (key==="words") {
      const other=TutorPlan.due(state,TutorPlan.day(new Date(now))).find(j=>!rows.some(e=>e.i===j));
      const card=weak || Object.hasOwn(state.cards,i) ? i : other ?? i;
      return {key,i:card,title:Object.hasOwn(state.cards,card) ? "Ôn thẻ từ" : "Thêm và ôn thẻ từ"};
    }
    return {key,i,title:{listen:"Nghe và chọn",talk:"Trò chuyện cùng Cú",ask:"Đổi vai để hỏi"}[key]};
  }
  function advice(key,g) {
    const junior=g<3;
    return ({
      listen:junior ? "Cho con nghe một lần rồi chỉ vào tranh. Đổi vị trí hai đồ vật và mời con tìm lại." :
        "Cho con nghe mà chưa mở lời. Hỏi con nghe thấy chi tiết nào giúp chọn đáp án, rồi mới nghe chậm.",
      words:junior ? "Nói một cụm, để con chỉ đồ vật hoặc làm động tác. Đổi vai để con gọi tên, người lớn làm theo." :
        "Che nghĩa của cụm từ. Mời con giải thích rồi dùng cụm đó trong một câu mới trước khi lật thẻ.",
      talk:junior ? "Đóng vai bạn rối. Chờ con tự đáp bằng một từ hoặc một cụm, rồi cùng nói câu dài hơn." :
        "Đóng vai bạn học. Hỏi một câu trong chủ đề, chờ con đáp rồi thay một chi tiết để con phản hồi bằng lời của mình.",
      ask:junior ? "Giấu một đồ vật. Chờ con hỏi đồ ở đâu, rồi chỉ cho con và đổi vai." :
        g>=8 ? "Đưa ra một nhận định còn thiếu căn cứ. Mời con hỏi về nguồn, thời điểm hoặc cách đo rồi nghe câu trả lời." :
        "Kể một kế hoạch nhưng bỏ giờ hoặc địa điểm. Đợi con tự đặt câu hỏi tìm phần còn thiếu, rồi mời con xác nhận lại.",
      transfer:junior ? "Đổi người nhận hoặc màu đồ chơi. Mời con làm lại việc quen thuộc và nói đúng điều vừa thay đổi." :
        g>=8 ? "Thay một số liệu hoặc điều kiện. Mời con nêu điều thay đổi, giữ lại bằng chứng còn đúng và bảo vệ kết luận mới." :
        "Thay một điều kiện như giờ hẹn, món còn bán hoặc số người. Mời con sửa lời nhắn mà giữ các chi tiết còn đúng.",
    })[key];
  }
  function model(g,state,next=0,now=Date.now()) {
    const today=TutorPlan.day(new Date(now));
    const grouped=new Map(skills.map(([k])=>[k,new Map()]));
    for (let j=state.log.length-1;j>=0;j--) {
      const e=state.log[j], subset=grouped.get(category(e));
      if (!subset || subset.size>=5 || subset.has(e.i) || e.day>today || e.day<=today-28) continue;
      subset.set(e.i,{i:e.i,day:e.day,mark:e.mark,source:source(e),kind:e.kind,issue:e.issue});
    }
    const rows=skills.map(([key,title,meaning])=>{
      const evidence=[...grouped.get(key).values()];
      const counts=names.map((_,n)=>evidence.filter(e=>e.mark===n).length);
      return {key,title,meaning,evidence,counts,status:status(evidence),advice:advice(key,g),
        action:action(key,evidence,state,next,now)};
    });
    const priority=rows.find(r=>r.status===names[0]) || rows.find(r=>r.status===names[1]) ||
      rows.find(r=>r.counts[0] || r.counts[1]) || rows.find(r=>r.evidence.length<2) || rows[4];
    return {rows,priority};
  }
  function date(day) {
    return new Date(day*86400000).toLocaleDateString("vi-VN",{day:"numeric",month:"numeric",timeZone:"UTC"});
  }
  const lesson=(g,i)=>"Bài "+(i+1)+" · "+lessons[g][i][0];
  function render(host,g,state,{next=0,open,practice,href}={}) {
    const {rows,priority}=model(g,state,next);
    function add(parent,tag,value,cls) {
      const el=document.createElement(tag);
      if (cls) el.className=cls;
      if (value!=null) el.textContent=value;
      parent.append(el);
      return el;
    }
    host.replaceChildren();
    host.classList.add("t-map");
    if (practice) {
      const print=add(host,"p",null,"tm-print");
      add(print,"strong","Bản đồ 28 ngày · ");
      print.append(rows.map(r=>r.title+" — "+r.status.toLowerCase()).join(" · ")+".");
    }
    const intro=add(host,"div",null,"tm-advice");
    add(intro,"strong","Gợi ý buổi tới · "+priority.title);
    add(intro,"p",priority.advice);
    add(host,"p","Trong 28 ngày · Tối đa 5 bài mỗi kỹ năng. Mở từng dòng để xem bằng chứng và cách luyện.","tm-muted");
    for (const row of rows) {
      const details=add(host,"details",null,"tm-skill");
      details.dataset.skill=row.key;
      details.open=open===row.key;
      const summary=add(details,"summary");
      const label=add(summary,"span",null,"tm-label");
      add(label,"strong",row.title);
      add(label,"span",row.status,"tm-status");
      const meter=add(summary,"span",null,"tm-dots");
      meter.setAttribute("aria-hidden","true");
      for (let j=0;j<5;j++) {
        const mark=row.evidence[j]?.mark;
        add(meter,"span",mark==null ? "" : ["↻","?","✓"][mark],"tm-dot tm-m"+(mark ?? "x"));
      }
      const {evidence,counts,action:a}=row;
      add(summary,"span",evidence.length ? counts[2]+"/"+evidence.length+" tự làm" : "Chưa có lượt","tm-ratio");
      const content=add(details,"div",null,"tm-detail");
      add(content,"p",row.meaning+". "+(evidence.length ?
        "Tự làm "+counts[2]+" · Có gợi ý "+counts[1]+" · Cần hỗ trợ "+counts[0]+"." :
        "Chưa có bài phù hợp trong khoảng này."));
      if (evidence.length) {
        const ul=add(content,"ul");
        for (const e of evidence) {
          const item=add(ul,"li");
          const title=e.kind==="mission" ? "Thử thách cuối nhiệm vụ "+(Math.floor(e.i/4)+1) : lesson(g,e.i);
          add(item,"span",date(e.day)+" · "+title);
          add(item,"div",names[e.mark]+" · "+sources[e.source]+
            (e.issue && e.mark<2 ? " · "+TutorPlan.difficulties[e.issue] : ""),"tm-muted");
        }
      }
      add(content,"p",row.advice);
      add(content,"strong",a.id!=null ? "Cụm bài "+(a.i+1)+"–"+(a.i+4) : lesson(g,a.i));
      const link=add(content,practice ? "button" : "a",practice ? a.title+" →" : "Luyện trong gia sư →","tm-practice");
      if (practice) {
        link.type="button";
        link.onclick=()=>practice(a,link);
      } else link.href=href(row.key);
    }
    const info=add(host,"details",null,"tm-how");
    add(info,"summary","Cách đọc bản đồ");
    add(info,"p","✓ tự làm · ? có gợi ý · ↻ cần hỗ trợ · Vòng trống là chưa có lượt. Dấu bên trái là lượt gần nhất. Mỗi bài chỉ lấy lượt cuối cùng hợp lệ cho từng kỹ năng. Bỏ qua lỗi thiết bị, lượt chưa phát tiếng, bài hẹn làm lại và thử thách cuối đã xem.");
    add(info,"p","Cần ít nhất 2 bài khác nhau. Nếu tất cả đều tự làm thì hiện Tự làm. Nếu ít nhất một nửa cần hỗ trợ thì hiện Cần hỗ trợ. Các trường hợp còn lại hiện Cần gợi ý.");
    add(info,"p","Nguồn được ghi từng lượt. Máy chỉ so khớp từ, AI chỉ nhận xét chữ. Phản xạ ở đây là khả năng tự đáp, chưa đo tốc độ hoặc phát âm.");
  }
  return {model,render,skills};
})();
