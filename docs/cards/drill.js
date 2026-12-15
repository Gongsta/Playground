const ranks="A 2 3 4 5 6 7 8 9 10 J Q K".split(" "), suits=["♣","♦","♥","♠"];
const cards=suits.flatMap(s=>ranks.map(r=>r+s));
let deck, guesses, pos, start, studyTime, timer;
function ready(){
 stage.innerHTML='<h2>Memorize the deck</h2><p>Study one card at a time. Then rebuild the sequence from memory. Each card counts only in its original position.</p><button id="shuffle">Shuffle and start</button>';
 $("shuffle").onclick=()=>{deck=[...cards];for(let i=51;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}pos=0;guesses=[];start=performance.now();study();timer=setInterval(clock,100)};
}
function clock(){$("clock").textContent=seconds(start).toFixed(1)+"s"}
function study(){
 const card=deck[pos];
 stage.innerHTML='<b id="clock"></b><p>Card '+(pos+1)+' of 52</p><div class="face" style="color:'+(/[♦♥]/.test(card)?'#a52d36':'#182c24')+'">'+card+'</div><button id="prev">Previous</button><button id="next">Next card</button><button id="recall">Begin recall</button>';
 clock();$("prev").disabled=pos===0;$("next").disabled=pos===51;
 $("prev").onclick=()=>{pos--;study()};$("next").onclick=()=>{pos++;study()};
 $("recall").onclick=()=>{studyTime=seconds(start);start=performance.now();recall()};
}
function recall(){
 stage.innerHTML='<b id="clock"></b><h2>Recall position '+(guesses.length+1)+'</h2><label>Card <select id="card"></select></label><button id="add">Place card</button><button id="undo">Undo last</button><p id="recent"></p><button id="score">Finish and score</button>';
 for(const c of cards.filter(c=>!guesses.includes(c)))$("card").add(new Option(c,c));
 $("recent").textContent="Last cards placed: "+(guesses.slice(-5).join(" · ")||"None");clock();
 $("undo").disabled=!guesses.length;$("undo").onclick=()=>{guesses.pop();recall()};
 $("add").onclick=()=>{guesses.push($("card").value);if(guesses.length===52)score();else recall()};$("score").onclick=score;
}
function score(){
 clearInterval(timer);const recallTime=seconds(start), matches=guesses.filter((c,i)=>deck[i]===c).length;
 const summary=matches+"/52 correct ("+Math.round(matches/52*100)+"%) · Study "+studyTime.toFixed(1)+"s · Recall "+recallTime.toFixed(1)+"s";
 save(summary);stage.innerHTML='<h2>'+matches+' of 52 correct</h2><p>'+summary+'</p><details><summary>Compare positions</summary><ol>'+deck.map((c,i)=>'<li>'+c+' · '+(guesses[i]||'Skipped')+'</li>').join('')+'</ol></details><button id="again">New deck</button>';$("again").onclick=ready;
}
ready();
