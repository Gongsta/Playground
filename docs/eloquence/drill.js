const topics=[
 [
  "Make a case",
  "Make a case for protecting one evening a week from plans.",
  [
   [
    "worthwhile",
    "Worth the time or effort.",
    "An hour without notifications is worthwhile even if you don’t finish everything."
   ],
   [
    "trade-off",
    "What you give up to get something else.",
    "The trade-off is one less night out, but I get a night to reset."
   ],
   [
    "compelling",
    "Convincing or hard to ignore.",
    "The most compelling reason is that I actually look forward to the rest of the week."
   ],
   [
    "practical",
    "Likely to work in real life.",
    "A more practical version is to block the evening but leave the activity open."
   ],
   [
    "manageable",
    "Small enough to handle.",
    "One evening feels manageable. Three would be a stretch."
   ],
   [
    "sustainable",
    "Something you can keep doing.",
    "I’d rather have a sustainable routine than a perfect week I can’t repeat."
   ],
   [
    "payoff",
    "The benefit you get for the effort.",
    "The payoff is that I stop treating every free hour like an obligation."
   ],
   [
    "overlooked",
    "Not given enough attention.",
    "An overlooked benefit is having time to call a friend without rushing."
   ],
   [
    "room to",
    "Enough time or flexibility to do something.",
    "It gives me room to be spontaneous."
   ],
   [
    "what tips it for me",
    "The detail that decides it for you.",
    "What tips it for me is how much more rested I feel the next morning."
   ],
   [
    "I’d make the case for",
    "A conversational way to recommend something.",
    "I’d make the case for starting with Wednesdays."
   ],
   [
    "the upside is",
    "A natural way to name a benefit.",
    "The upside is that you can always use the night for something fun."
   ]
  ]
 ],
 [
  "Tell a story",
  "Tell a friend about a small setback that turned into a better story.",
  [
   [
    "on a whim",
    "Without planning it in advance.",
    "We ducked into a tiny bookstore on a whim."
   ],
   [
    "caught off guard",
    "Surprised and unprepared.",
    "I was caught off guard when the owner asked us to read aloud."
   ],
   [
    "took a turn",
    "Changed direction unexpectedly.",
    "The night took a turn when it started pouring."
   ],
   [
    "in hindsight",
    "Looking back with more information.",
    "In hindsight, missing the train was the best thing that happened."
   ],
   [
    "anticlimactic",
    "Less exciting than all the buildup suggested.",
    "After all that, the ending was honestly anticlimactic."
   ],
   [
    "serendipitous",
    "A pleasant coincidence.",
    "It was a serendipitous run-in: I hadn’t seen her in years."
   ],
   [
    "a turning point",
    "The moment that changed what followed.",
    "That awkward first conversation was the turning point."
   ],
   [
    "the funny part is",
    "A natural lead-in to an unexpected detail.",
    "The funny part is that we were only there to get out of the rain."
   ],
   [
    "I didn’t think much of it",
    "It didn’t strike you as important then.",
    "I didn’t think much of it until I saw the same guy again."
   ],
   [
    "before I knew it",
    "Something happened quickly or without you noticing.",
    "Before I knew it, we’d been talking for two hours."
   ],
   [
    "it dawned on me",
    "You gradually or suddenly realized something.",
    "It dawned on me that I’d been holding the map upside down."
   ],
   [
    "it stuck with me",
    "You kept thinking about it afterward.",
    "It was such a small gesture, but it stuck with me."
   ]
  ]
 ],
 [
  "Disagree tactfully",
  "A friend wants to pack every hour of a weekend trip. Push back without killing the excitement.",
  [
   [
    "fair point",
    "Acknowledge that part of the other argument makes sense.",
    "Fair point. We don’t get to take trips like this often."
   ],
   [
    "my hesitation is",
    "Introduce a concern without rejecting the idea.",
    "My hesitation is that we’ll spend half the day getting between places."
   ],
   [
    "I see the appeal",
    "Recognize why the other option is tempting.",
    "I see the appeal of doing both museums while we’re nearby."
   ],
   [
    "I’d frame it differently",
    "Offer another way to think about the same issue.",
    "I’d frame it differently: do we want to see more or enjoy more?"
   ],
   [
    "I’m not sold on",
    "Say you aren’t convinced yet.",
    "I’m not sold on booking the early one after a late dinner."
   ],
   [
    "that depends on",
    "Point out what could change your answer.",
    "That depends on whether the second stop is walkable."
   ],
   [
    "a middle ground",
    "A compromise with something for both sides.",
    "A middle ground is one reservation and one optional stop."
   ],
   [
    "I’d distinguish between",
    "Separate two things people are treating as the same.",
    "I’d distinguish between having options and having obligations."
   ],
   [
    "overstated",
    "Made to sound stronger or bigger than it is.",
    "I think the risk of missing out is a little overstated."
   ],
   [
    "I’m open to",
    "Show willingness to consider an alternative.",
    "I’m open to the early train if it buys us an unhurried afternoon."
   ],
   [
    "on balance",
    "After weighing the main pros and cons.",
    "On balance, I’d rather have a slower Saturday and a busy Sunday."
   ],
   [
    "where I land",
    "Your conclusion after weighing it up.",
    "Where I land is: reserve dinner, leave the rest open."
   ]
  ]
 ]
];

let active=0, timer, chosen=new Set();
const bank=$("word-bank"), tabs=$("topic-tabs");
function sync(){
  $("selection").textContent=chosen.size?chosen.size+" selected":"Pick 2–3 to try";
}
function showTopic(){
  clearInterval(timer);chosen=new Set();const [name,prompt,words]=topics[active];
  tabs.replaceChildren();
  topics.forEach(([topic],index)=>{
    const b=document.createElement("button");b.type="button";b.textContent=topic;b.setAttribute("aria-pressed",String(index===active));
    b.onclick=()=>{active=index;showTopic();tabs.children[index].focus();};tabs.append(b);
  });
  $("bank-count").textContent=words.length+" words and phrases";
  bank.replaceChildren();
  words.forEach(([word,meaning,example],i)=>{
    const row=document.createElement("div");row.className="word-row";
    const b=document.createElement("button");b.type="button";b.setAttribute("aria-pressed","false");b.textContent=word;b.className="word-pick";
    b.onclick=()=>{if(chosen.has(i))chosen.delete(i);else chosen.add(i);b.setAttribute("aria-pressed",String(chosen.has(i)));sync();};
    const gloss=document.createElement("span");gloss.className="word-gloss";gloss.textContent=meaning;
    const detail=document.createElement("details");const summary=document.createElement("summary");summary.textContent="Example";
    const copy=document.createElement("p");copy.textContent=example;detail.append(summary,copy);row.append(b,gloss,detail);bank.append(row);
  });
  ready();
}
function ready(){
  const [name,prompt,words]=topics[active];
  stage.innerHTML='<p class="eyebrow">Speaking round</p><h2 id="cue"></h2><label>Round length <select id="duration"><option value="30">30 seconds</option><option value="60" selected>60 seconds</option><option value="120">2 minutes</option></select></label><p id="selection" class="hint"></p><button id="start">Start speaking</button>';
  $("cue").textContent=prompt;sync();
  $("start").onclick=()=>{
    const limit=Number($("duration").value), started=performance.now();
    const selected=[...chosen].map(i=>words[i][0]);const list=selected.length?selected:words.slice(0,2).map(x=>x[0]);
    tabs.querySelectorAll("button").forEach(b=>b.disabled=true);
    stage.innerHTML='<p class="eyebrow">Round in progress</p><h2 id="cue"></h2><p id="targets"></p><strong id="clock" role="timer"></strong><br><button id="finish">Finish speaking</button>';
    $("cue").textContent=prompt;$("targets").textContent="Try weaving in: "+list.join(" · ");$("finish").focus();
    const review=()=>{clearInterval(timer);const used=Math.min(limit,seconds(started));
      stage.innerHTML='<p class="eyebrow">Round complete</p><h2>What sounded natural?</h2><label>Which word landed, or what would you say differently?<textarea id="note" rows="2"></textarea></label><button id="save">Save review</button><button id="retry">Try again</button>';
      tabs.querySelectorAll("button").forEach(b=>b.disabled=false);
      $("save").onclick=()=>{save(name+" · "+used.toFixed(0)+"s · "+list.join(", ")+( $("note").value.trim()?" · "+$("note").value.trim():""));ready();$("start").focus();};$("retry").onclick=()=>{ready();$("start").focus();};$("note").focus();
    };
    const tick=()=>{const left=Math.ceil(limit-seconds(started));if(left<=0)review();else $("clock").textContent=left+"s";};
    $("finish").onclick=review;timer=setInterval(tick,200);tick();
  };
}
showTopic();