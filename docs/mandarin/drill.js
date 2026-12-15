const phrases=[
 ["Tell a friend there’s no need to hurry.","慢慢来","màn man lái","Take your time.","别着急，慢慢来。","Bié zháojí, màn man lái.","No rush. Take your time."],
 ["Tell someone that either choice works for you.","都行","dōu xíng","Either works.","喝茶还是喝咖啡？我都行。","Hē chá háishi hē kāfēi? Wǒ dōu xíng.","Tea or coffee? Either works for me."],
 ["Ask for a moment to think before answering.","让我想想","ràng wǒ xiǎng xiang","Let me think.","周末去哪儿？让我想想。","Zhōumò qù nǎr? Ràng wǒ xiǎng xiang.","Where should we go this weekend? Let me think."],
 ["Say you’re almost at the meeting place.","快到了","kuài dào le","Almost there.","我快到了，你在哪儿？","Wǒ kuài dào le, nǐ zài nǎr?","I’m almost there. Where are you?"],
 ["Catch up with someone after a long time apart.","好久不见","hǎo jiǔ bú jiàn","Long time no see.","好久不见，最近怎么样？","Hǎo jiǔ bú jiàn, zuìjìn zěnmeyàng?","Long time no see. How have you been?"],
 ["Tell a friend to take care of their plans first.","你先忙","nǐ xiān máng","Go ahead and do what you need to do.","你先忙，我们晚点聊。","Nǐ xiān máng, wǒmen wǎndiǎn liáo.","Go ahead. We can talk later."],
 ["Mention that you’re going the same way.","顺路","shùnlù","On the way.","我正好顺路，一起走吧。","Wǒ zhènghǎo shùnlù, yìqǐ zǒu ba.","I’m going that way too. Let’s walk together."],
 ["Respond kindly when someone apologizes.","没事儿","méi shìr","It’s okay.","没事儿，我也刚到。","Méi shìr, wǒ yě gāng dào.","It’s okay. I just got here too."]
];
let idx=((records.at(-1)?.index??-1)+1)%phrases.length;
function practice(){
 const [cue,phrase,pinyin,gloss,ex,pron,translation]=phrases[idx];
 stage.innerHTML='<p>Situation '+(idx+1)+' of '+phrases.length+'</p><h2>'+cue+'</h2><p>Say your answer aloud.</p><button id="reveal">Reveal expression</button>';
 $("reveal").onclick=()=>{
  $("reveal").remove();stage.insertAdjacentHTML("beforeend",'<h2 lang="zh-Hans">'+phrase+'</h2><p>'+pinyin+' · '+gloss+'</p><p><strong lang="zh-Hans">'+ex+'</strong><br>'+pron+'<br>'+translation+'</p><button id="got">Recalled it</button><button id="learn">Still learning</button>');
  for(const [id,rating] of [["got","Recalled"],["learn","Learning"]])$(id).onclick=()=>{save(phrase+" · "+rating,{index:idx});idx=(idx+1)%phrases.length;practice()};
 };
}
practice();
