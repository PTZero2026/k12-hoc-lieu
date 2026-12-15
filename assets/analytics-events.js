"use strict";

// The browser and the relay accept the same closed vocabulary. Never forward a
// learner record, arbitrary properties, browser context, text or a URL.
const K12EventSchema = (() => {
  const oneOf = (...items) => value => items.includes(value);
  const int = (min,max) => value => Number.isInteger(value) && value>=min && value<=max;
  const bool = value => typeof value==="boolean";
  const flows = {
    studio:["listen","pick","speak"],
    daily:["listen","voice","talk","use"],
    quick:["talk","use"],
    role:["ask","verify"],
    voice:["voice"],
    listening:["listen"],
    review:["recall"],
    extra:["extra"],
    coach:["coach"],
    transfer:["transfer"],
    dialogue:["route","dialogue","question"],
    mission:["mission"],
    diagnostic:["listen","words","listen","words","talk"],
  };
  const method=oneOf("hearing","words","grammar","fluency","reason","hint","opener","model","probe","clue");
  const score={
    outcome:oneOf("independent","guided","needs_help","unheard","skipped","completed"),
    source:oneOf("choice","self","adult","ai","local","recording","none"),
  };
  const exposure={
    exposure:oneOf("first","second","practice","prior"),
    cohort:int(0,10000), within_week:bool,
  };
  const details={
    lesson_started:{resumed:bool},
    step_started:{},
    step_completed:{...score,seen:bool},
    lesson_completed:{},
    dialogue_completed:{},
    mission_completed:{seen:bool},
    help_menu_opened:{},
    help_requested:{method},
    help_checked:{method,passed:bool},
    help_resolved:{method},
    audio_played:{speed:oneOf("slow","normal"),play:int(1,3)},
    answer_retried:{},
    microphone_started:{},
    device_error:{component:oneOf("audio","microphone","silence","recognition","feedback","reported")},
    transfer_scheduled:{cohort:int(1,10000)},
    transfer_started:exposure,
    transfer_checked:{...score,...exposure},
  };
  const common={
    run:value=>typeof value==="string" && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(value),
    seq:int(1,1000),grade:int(0,9),lesson:int(1,24),turn:int(1,7),
    flow:v=>typeof v==="string" && Object.hasOwn(flows,v),
  };
  function valid(row) {
    if (!row || typeof row!=="object" || Array.isArray(row) ||
        !Object.hasOwn(row,"event") || !Object.hasOwn(row,"step") ||
        typeof row.event!=="string" || !Object.hasOwn(details,row.event)) return false;
    const {event,flow,step,grade,turn}=row;
    const fields=details[event];
    if (Object.keys(row).length!==Object.keys(common).length+Object.keys(fields).length+2 ||
        !Object.entries(common).every(([k,test])=>Object.hasOwn(row,k) && test(row[k])) ||
        !Object.entries(fields).every(([k,test])=>Object.hasOwn(row,k) && test(row[k])) ||
        !flows[flow].includes(step)) return false;
    if (flow==="mission" && (turn>5 || (row.lesson-1)%4!==Math.min(3,turn-1))) return false;
    if (flow==="dialogue" && ((turn===1)!==(step==="route") || turn>(grade<3 ? 5 : grade<6 ? 6 : 7))) return false;
    if (flow!=="dialogue" && flow!=="mission" && flows[flow][turn-1]!==step) return false;
    if (event==="dialogue_completed" && (flow!=="dialogue" || turn!==(grade<3 ? 5 : grade<6 ? 6 : 7))) return false;
    if (event==="mission_completed" && (flow!=="mission" || turn!==5)) return false;
    if (event==="transfer_scheduled" && !["use","verify"].includes(step)) return false;
    if (fields.exposure && (flow!=="transfer" || (row.exposure==="first")!==(row.cohort>0))) return false;
    return true;
  }
  return {valid,maxBatch:20};
})();
if (typeof module !== "undefined" && module.exports) module.exports=K12EventSchema;
