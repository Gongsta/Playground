const pairs = [
 ["Convince a friend to try a new hobby.","worthwhile","worth the time or effort","A short walk is worthwhile even on a busy day."],
 ["Explain a small decision that made a big difference.","turning point","a moment that changes what follows","Asking for help was the turning point."],
 ["Describe two reasonable ways to solve the same problem.","trade-off","something you give up to gain something else","The trade-off is a longer walk for a quieter street."],
 ["Explain why you changed your mind about something.","on reflection","after thinking again","On reflection, I would start with a smaller group."],
 ["Describe a habit you would recommend to a beginner.","manageable","small enough to handle","Ten minutes makes the habit manageable."],
 ["Make a case for leaving a free afternoon unplanned.","breathing room","time or space to recover or decide","An empty afternoon gives us breathing room."]
];
let promptIndex=Math.floor(Math.random()*pairs.length), timer;
function ready(){
 const [prompt,word,meaning,example]=pairs[promptIndex];
 stage.innerHTML='<h2>'+prompt+'</h2><p><b>'+word+'</b> · '+meaning+'<br><i>'+example+'</i></p><label>Speaking time <select id="duration"><option value="30">30 seconds</option><option value="60">60 seconds</option><option value="120">2 minutes</option></select></label><button id="start">Start speaking</button><button id="change">Change prompt</button>';
 $("change").onclick=()=>{promptIndex=(promptIndex+1)%pairs.length; ready()};
 $("start").onclick=()=>{
  const limit=Number($("duration").value), start=performance.now();
  stage.innerHTML='<h2>'+prompt+'</h2><p>Try using <b>'+word+'</b>.</p><strong id="clock"></strong><br><button id="finish">Finish speaking</button>';
  const review=()=>{clearInterval(timer);const used=Math.min(limit,seconds(start));
   stage.innerHTML='<h2>Review your response</h2><p>Did you state your point and support it with a specific example?</p><label>Next time, focus on <select id="focus"><option>A clearer opening</option><option>A concrete example</option><option>A concise ending</option></select></label><label>Practice note <textarea id="note" rows="2"></textarea></label><button id="save">Save review</button>';
   $("save").onclick=()=>{save(prompt+" · "+used.toFixed(1)+"s · "+$("focus").value+" "+$("note").value);promptIndex=(promptIndex+1)%pairs.length;ready()};
  };
  const tick=()=>{const left=Math.ceil(limit-seconds(start));if(left<=0)review();else $("clock").textContent=left+" seconds remaining"};
  $("finish").onclick=review;timer=setInterval(tick,150);tick();
 };
}
ready();
