"use strict";

// Focused practice stays on the device. It never opens a future transfer task.
const TutorCoach = (() => {
  const paths = [
    ["hearing","Nghe không kịp"],
    ["words","Chưa hiểu từ"],
    ["grammar","Chưa biết ghép câu"],
    ["fluency","Hiểu rồi nhưng khó nói"],
    ["reason","Thử cách dễ hơn"],
  ];
  function chunks(text) {
    const parts = [];
    // Keep clock times and decimals together, and avoid cutting a sentence after one word.
    for (const line of text.trim().split(/(?<=[.!?,])\s+/)) {
      const words = line.split(/\s+/);
      const n = Math.ceil(words.length/6);
      for (let k=0;k<n;k++) {
        parts.push(words.slice(Math.round(k*words.length/n),Math.round((k+1)*words.length/n)).join(" "));
      }
    }
    return parts;
  }
  // Each pair demonstrates how changing one feature changes the message.
  const forms = [
    [/\bhow many\b/i,"Hỏi số lượng bằng “How many” rồi gọi tên những thứ cần đếm.","How many books?","Bao nhiêu quyển sách?","How many pens?","Bao nhiêu chiếc bút?"],
    [/\bhow (early|long|often|much|far)\b/i,"Từ sau “How” cho biết em muốn đo điều gì.","How long is it?","Dài bao lâu?","How often is it?","Diễn ra bao lâu một lần?"],
    [/\b(what time|when)\b.*\?/i,"Đặt từ hỏi giờ ở đầu. Sau “does”, động từ trở về dạng gốc.","It starts at two.","Sự việc bắt đầu lúc hai giờ.","When does it start?","Bắt đầu khi nào?"],
    [/^where\b/i,"Dùng “Where” để hỏi nơi chốn. Đưa “is” lên trước vật cần tìm.","The bag is here.","Cặp ở đây.","Where is the bag?","Cặp ở đâu?"],
    [/^(can|could|may|would|shall)\b.*\?/i,"Đặt từ xin phép hoặc đề nghị ở đầu câu, rồi tới người làm và hành động.","Can I help?","Mình giúp nhé?","Can you help?","Bạn giúp được không?"],
    [/^(is|are|do|does|did|has|have|will)\b.*\?/i,"Để hỏi có hay không, đưa trợ động từ ra trước người hoặc vật.","You like apples.","Bạn thích táo.","Do you like apples?","Bạn có thích táo không?"],
    [/\?$/,"Thay phần chưa biết bằng từ hỏi phù hợp rồi nói điều em đã biết.","Who is here?","Hỏi người.","What is here?","Hỏi vật."],
    [/\b(before|after|early|later|earlier)\b/i,"Giữ nguyên mốc. “Before” ở trước mốc, “after” ở sau mốc.","Come before lunch.","Đến trước bữa trưa.","Come after lunch.","Đến sau bữa trưa."],
    [/\b(may|might|could|possibly|probably|perhaps|seems?)\b/i,"Dùng “might” trước động từ gốc khi đó mới là một khả năng.","It is true.","Điều đó đúng.","It might be true.","Điều đó có thể đúng."],
    [/\b(because|so)\b/i,"Sau “because” là lý do. Sau “so” là kết quả.","I ran because I was late.","Mình chạy vì trễ.","I was late, so I ran.","Mình trễ nên chạy."],
    [/\bif\b/i,"Ghép điều kiện với kết quả có thể xảy ra.","If it rains, we’ll stay in.","Nếu mưa thì ở trong nhà.","If it’s dry, we’ll play outside.","Nếu khô ráo thì chơi ngoài trời."],
    [/\b(but|although|however|while)\b/i,"Nối hai ý bằng “but” khi ý sau khác điều người nghe có thể đoán.","It is small and light.","Nó nhỏ và nhẹ.","It is small but heavy.","Nó nhỏ nhưng nặng."],
    [/\b(should|must|need to|have to)\b/i,"Đặt “should” hoặc “must” trước hành động. Một từ để khuyên, một từ diễn tả điều bắt buộc.","We should go.","Chúng ta nên đi.","We must go.","Chúng ta phải đi."],
    [/\b(than|more|less|fewer)\b/i,"Đặt hai bên cần so cạnh nhau. “Than” giới thiệu bên được đem ra so.","A is faster than B.","A nhanh hơn B.","B is slower than A.","B chậm hơn A."],
    [/\b(at|o’clock)\b/i,"Đặt “at” trước mốc giờ khi nói lúc nào làm việc gì.","We meet at six.","Gặp lúc sáu giờ.","We meet at seven.","Gặp lúc bảy giờ."],
    [/\b(on|under|in|next to|behind|above|between)\b/i,"Gọi tên vật, nói vị trí rồi đến mốc để tìm.","It’s on the box.","Ở trên hộp.","It’s in the box.","Ở trong hộp."],
    [/\b(can|can’t|cannot)\b/i,"Con nói ai trước, sau đó nói có làm được việc gì không.","I can swim.","Mình bơi được.","I can’t swim.","Mình chưa bơi được."],
    [/\bplease\b/i,"Con gọi món mình cần rồi thêm “please” cho lịch sự.","Milk, please.","Cho mình sữa nhé.","Water, please.","Cho mình nước nhé."],
    [/\blet[’']s\b/i,"Nói “Let’s” rồi thêm việc con muốn rủ bạn làm.","Let’s run!","Chạy cùng nhé!","Let’s sing!","Cùng hát nhé!"],
    [/\b(he|she|it)\b.*\b(likes|has|plays|wants|eats|lives|goes)\b/i,"Khi kể thói quen của một bạn, nhớ nghe âm cuối động từ.","I like apples.","Mình thích táo.","She likes apples.","Bạn ấy thích táo."],
    [/\b(was|were|did|went|saw|heard|had|found|took)\b/i,"Khi kể lại việc đã xảy ra, dạng động từ có thể thay đổi.","I see a bird.","Mình thấy một con chim.","I saw a bird.","Mình đã thấy một con chim."],
    [/\b(and|then)\b/i,"“And” nối hai ý. “Then” cho biết việc nào diễn ra sau.","I sing and dance.","Mình hát và múa.","I sing, then dance.","Mình hát rồi mới múa."],
    [/\b(i’m|i am|it’s|it is|is|are|you’re)\b/i,"Chọn người hoặc vật trước, rồi nói đặc điểm.","I’m happy.","Mình vui.","You’re happy.","Bạn vui."],
  ];
  function contrast(example,young) {
    const rule = forms.find(([match])=>match.test(example));
    if (rule) return rule.slice(1);
    return young ? ["Gọi tên đồ vật trước. Muốn nói rõ màu, đặt màu ngay trước tên đồ vật.",
      "A ball.","Một quả bóng.","A blue ball.","Một quả bóng xanh."] :
      ["Thử một câu ngắn có người và việc làm. Thêm chi tiết vào cuối để người nghe hiểu hơn.",
        "We play.","Chúng mình chơi.","We play together.","Chúng mình chơi cùng nhau."];
  }
  function check(g,i) {
    const [prompt,right,other,why,art] = tutorChecks[g][i];
    return {prompt,choices:[right,other],why,art};
  }
  function mount({grade,i,kind,turn,history,button,sound,orderChoices,readTask,on,record,passed,close,begin,point}) {
    const panel = document.getElementById("tCoach");
    const young = grade < 3, person = young ? "Con" : "Em";
    const a = activity(grade,i), guide = TutorGuides.get(grade,i);
    const opening = ["listen","talk","voice"].includes(kind);
    const {cue,start,spoken} = TutorGuides.hints(grade,i,kind,turn);
    const extraCue = () => cue===turn.task ? "" : note(cue);
    const row = (...buttons) => '<div class="t-row">'+buttons.join("")+'</div>';
    const en = text => '<strong lang="en">'+esc(text)+'</strong>';
    const note = text => '<p>'+esc(text)+'</p>'+readTask(text);
    const sample = (text,vi,art) => '<div class="tc-line">'+(art ? pictos({art}) : "")+
      '<div>'+en(text)+(vi ? '<br>'+esc(vi) : "")+'</div>'+sound(text,"Nghe",.69)+'</div>';
    const render = html => {
      stopSpeech();
      panel.innerHTML = html;
      panel.hidden = false;
      panel.focus({preventScroll:true});
      panel.scrollIntoView({block:"nearest"});
    };
    const back = begin ? "Về Hôm nay" : "Quay lại bài";
    let focus,method;
    function hide() {
      stopSpeech();
      panel.hidden = true;
      panel.replaceChildren();
      close();
    }
    function choose() {
      const hint = history === "meaning" ? "words" : history;
      const order = paths.slice().sort(([a],[b])=>Number(b===hint)-Number(a===hint));
      const task = young ? "Con muốn Cú giúp thế nào? "+order.map(([,label],n)=>(n+1)+". "+label).join(". ") :
        "Chọn chỗ em thấy khó. Cú sẽ đổi cách giải thích rồi cho em thử câu khác.";
      render('<h2>'+person+' vướng chỗ nào?</h2>'+note(task)+
        '<div class="tc-paths">'+order.map(([key,label],n)=>button("coach-"+key,
          (young ? (n+1)+". " : "")+label+(key===hint ? " · Gợi ý" : ""))).join("")+'</div>'+
        row(button("tcBack",back)));
      for (const [id] of paths) on("coach-"+id,()=>explain(id));
      on("tcBack",hide);
    }
    async function explain(id) {
      focus = id === "words" && history === "meaning" ? "meaning" : id;
      const model = id === "fluency";
      await record(model ? 3 : id === "grammar" ? 2 : 1,focus);
      method=id;
      point?.help(method);
      const words = opening ? a.audio : turn.prompt;
      let html = "";
      if (id === "hearing") {
        const parts = chunks(words);
        html = note("Nghe mỗi phần một lần rồi nhắc lại. Cuối cùng, nghe cả câu.")+
          parts.map(part=>sample(part)).join("")+row(sound(words,"Nghe liền mạch",.83));
      } else if (id === "words") {
        if (opening) {
          html = note(guide.probes[0].why)+sample(a.clue[0],a.clue[1])+
            '<p>Dễ nhầm với</p>'+sample(a.contrast[0],a.contrast[1]);
          const probe = guide.probes[0];
          html += note(probe.question)+sample(guide.clip,probe.choices[0],probe.art?.[0]);
          if (a.audio !== guide.clip) html += sample(a.audio,a.translation);
        } else {
          html = note(turn.task)+sample(words)+extraCue()+
            '<p class="small">Cụm trong bài gốc để so sánh</p>'+sample(a.clue[0],a.clue[1]);
        }
      } else if (id === "grammar") {
        const [rule,first,one,second,two] = contrast(turn.example,young);
        html = spoken ? note(turn.task)+note(spoken)+en(start)+note("Ở lượt này, chỉ cần một từ đúng ý.") :
          note(rule)+sample(first,one)+sample(second,two)+note("Thử ghép câu của mình từ phần này.")+en(start);
      } else if (model) {
        const parts = opening ? a.phrases : chunks(turn.example).map(part=>[part]);
        html = note("Bắt chước một cụm. Nối thêm cụm sau, rồi che mẫu để nói lại.")+
          parts.map(([phrase,vi])=>sample(phrase,vi)).join("")+row(sound(turn.example,"Nghe cả mẫu",.8));
      } else {
        const item = guide.probes[1];
        html = opening ? note(item.question)+sample(a.audio)+note(item.why) :
          note(turn.task)+extraCue()+sample(chunks(words)[0]);
        html += note(young ? "Chỉ vào vật hoặc làm động tác. Nói một từ trước nhé." :
          "Nói một ý bằng tiếng Việt. Tìm một từ tiếng Anh diễn tả ý đó rồi thêm chi tiết.");
      }
      render('<div class="t-kicker">Cú giảng lại</div><h2>'+paths.find(p=>p[0]===id)[1]+'</h2>'+html+
        row(button("tcCheck","Thử câu khác",true),button("tcSwitch","Giảng cách khác"),button("tcBack",begin ? back : "Tự thử lại")));
      on("tcCheck",quiz);
      on("tcSwitch",choose);
      on("tcBack",hide);
    }
    function quiz() {
      const task = check(grade,i);
      render('<div class="t-kicker">Thử một câu khác · Luyện có hỗ trợ</div><h2 lang="en">'+esc(task.prompt)+'</h2>'+
        sound(task.prompt,"Nghe câu mới",young ? .72 : .84)+orderChoices(task.choices,task.art,"en-US")+
        row(button("tcSwitch","Giảng cách khác"),button("tcBack",back)));
      on("tcSwitch",choose);
      on("tcBack",hide);
      for (const b of panel.querySelectorAll("[data-pick]")) b.onclick = () => perform(async()=>{
        const ok = b.dataset.pick === "0";
        if (ok) await passed(focus);
        point?.checked(method,ok);
        if (begin && ok) {
          point?.result("guided","choice");
          point?.finish();
        }
        render('<h2>'+(ok ? "Đúng rồi!" : "Cùng xem lại nhé")+'</h2>'+note(task.why)+
          (ok ? sample(task.choices[0]) : sound(task.prompt,"Nghe lại",.68))+
          row(ok ? "" : button("tcRetry","Chọn lại",true),button("tcBack",back,ok),button("tcSwitch","Giảng cách khác")));
        on("tcBack",hide);
        on("tcRetry",quiz);
        on("tcSwitch",choose);
      },b);
    }
    on("tLost",()=>{point?.helpMenu();choose();});
    if (begin) return explain(history === "meaning" ? "words" : history);
  }
  return {check,chunks,contrast,mount};
})();
