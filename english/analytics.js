"use strict";

// A run is one opening of a learning activity. Only project an explicit set of
// values from a newly committed result. No profile, prompt or answer is sent.
window.EnglishAnalytics = (() => {
  const day=86400000, week=7*day;
  // Week of the deadline, starting Monday UTC. No individual due time leaves the device.
  const cohort=due=>Math.floor((due+3*day)/week);
  const outcomes=["needs_help","guided","independent"];

  function begin(id,grade,i,flow,resumed=false) {
    const run=window.K12Analytics?.start(id);
    if (!run) return;
    let active,closed=false,played=false,helped=false;

    function step(name,turn=1,lesson=i,level=grade) {
      if (closed) return;
      if (active?.matches(name,turn,lesson,level)) return active;
      const context={flow,grade:level,lesson:lesson+1,step:name,turn};
      const emit=(event,props)=> {
        if (!closed) run.emit({event,...context,...props});
      };
      if (!active) emit("lesson_started",{resumed:!!resumed});
      emit("step_started");
      let submitted=false,method,plays=0,exposure,seen=false;
      const errors=new Set();

      function result(outcome,source="none",repeated=false) {
        if (submitted || point!==active || closed) return;
        submitted=true;
        seen=repeated;
        emit("step_completed",{outcome,source,seen});
        // Standalone checks and "I still need the model" are not solutions
        // to an original task. Do not attribute these to a teaching method.
        if (method && flow!=="coach" && flow!=="diagnostic" && name!=="voice" &&
            !seen && ["guided","independent"].includes(outcome))
          emit("help_resolved",{method});
        if (exposure) emit("transfer_checked",{...exposure,outcome,source});
      }

      const point={
        matches:(s,n,j,g)=>name===s && turn===n && lesson===j && level===g,
        helpMenu:()=>emit("help_menu_opened"),
        help(value) {
          helped=true;
          method=value;
          emit("help_requested",{method});
        },
        checked(value,passed) {
          emit("help_checked",{method:value,passed});
        },
        audio(rate) {
          played=true;
          if (plays<3) emit("audio_played",{speed:rate<=.7 ? "slow" : "normal",play:++plays});
        },
        mic:()=>emit("microphone_started"),
        error(component) {
          if (errors.has(component) || (component==="reported" && errors.has("audio"))) return;
          errors.add(component);
          emit("device_error",{component});
        },
        retry:()=>emit("answer_retried"),
        result,
        mark:(mark,source)=>result(outcomes[mark],source),
        // In Studio, selecting an option does not require playing the audio.
        choice(retried) {
          const outcome=!played ? "unheard" : retried ? "needs_help" :
            helped ? "guided" : resumed ? "completed" : "independent";
          result(outcome,"choice");
        },
        record(row) {
          if (row.i!==lesson) return;
          if (row.kind==="device") return point.error("reported");
          if (row.kind!==name) return;
          const source=row.ai ? "ai" : row.adult ? "adult" : row.local ? "local" :
            name==="listen" ? "choice" : "self";
          result(row.unheard ? "unheard" : outcomes[row.mark],source,!!(row.seen || row.repeat));
        },
        scheduled(due) {
          emit("transfer_scheduled",{cohort:cohort(due)});
        },
        transfer(due,{round,reopened}) {
          const type=reopened || round>=2 ? "practice" : due-2*day<run.since ? "prior" :
            round===0 ? "first" : "second";
          exposure={exposure:type,cohort:type==="first" ? cohort(due) : 0,
            within_week:Date.now()>=due && Date.now()<due+week};
          emit("transfer_started",exposure);
        },
        finish() {
          if (point!==active || !submitted || closed) return;
          if (flow==="dialogue") emit("dialogue_completed");
          if (flow==="mission") emit("mission_completed",{seen});
          emit("lesson_completed");
          closed=true;
        },
      };
      active=point;
      return point;
    }
    return {step,get current(){return closed ? undefined : active;},close(){closed=true;}};
  }
  return {begin};
})();
