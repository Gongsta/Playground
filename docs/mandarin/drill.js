const phrases=[
 [
  "Tease someone: you can’t resist when they act cute.",
  "招架不住",
  "zhāojià bu zhù",
  "Can’t handle it; can’t resist.",
  "你一撒娇，我就招架不住。",
  "Nǐ yì sājiāo, wǒ jiù zhāojià bu zhù.",
  "When you act cute, I can’t resist."
 ],
 [
  "Say you realized only later that you’d already fallen for someone.",
  "后知后觉",
  "hòuzhī hòujué",
  "To realize something only after the fact.",
  "我有点后知后觉，后来才发现我那时候就喜欢上你了。",
  "Wǒ yǒudiǎn hòuzhī hòujué, hòulái cái fāxiàn wǒ nà shíhou jiù xǐhuan shàng nǐ le.",
  "It took me a while to realize I already liked you back then."
 ],
 [
  "Admit that you can’t help smiling when you think of the first date.",
  "情不自禁",
  "qíng bù zì jīn",
  "Unable to hold back a feeling or reaction.",
  "一想到我们第一次约会，我就情不自禁地笑了。",
  "Yì xiǎngdào wǒmen dì yī cì yuēhuì, wǒ jiù qíng bù zì jīn de xiào le.",
  "Thinking about our first date makes me smile without even trying."
 ],
 [
  "Say, playfully and affectionately, that their smile gets you every time.",
  "拿你没办法",
  "ná nǐ méi bànfǎ",
  "What am I going to do with you?",
  "你一笑，我就拿你没办法。",
  "Nǐ yí xiào, wǒ jiù ná nǐ méi bànfǎ.",
  "When you smile, what am I supposed to do with you?"
 ],
 [
  "Describe a remark that stuck with you after you thought it over.",
  "耐人寻味",
  "nài rén xún wèi",
  "Worth mulling over; intriguing.",
  "她说的那句话乍一听很普通，仔细想想还挺耐人寻味的。",
  "Tā shuō de nà jù huà zhà yì tīng hěn pǔtōng, zǐxì xiǎngxiang hái tǐng nài rén xún wèi de.",
  "What she said sounded ordinary at first, but it was pretty thought-provoking."
 ],
 [
  "Say someone quietly did something thoughtful without making a fuss.",
  "不声不响",
  "bù shēng bù xiǎng",
  "Quietly, without drawing attention.",
  "她不声不响地把我随口提过的东西买好了。",
  "Tā bù shēng bù xiǎng de bǎ wǒ suíkǒu tíguo de dōngxi mǎihǎo le.",
  "She quietly bought the thing I’d mentioned in passing."
 ],
 [
  "Tell someone their small gesture made your whole day feel brighter.",
  "心头一暖",
  "xīn tóu yì nuǎn",
  "Feel a sudden warmth in your heart.",
  "你记得我随口说过的那件事，我当时心头一暖。",
  "Nǐ jìde wǒ suíkǒu shuōguo de nà jiàn shì, wǒ dāngshí xīn tóu yì nuǎn.",
  "It warmed my heart that you remembered that thing I said in passing."
 ],
 [
  "Describe a conversation that started awkwardly and gradually found its rhythm.",
  "渐入佳境",
  "jiàn rù jiā jìng",
  "Gradually find one’s stride or get better.",
  "刚开始还有点放不开，聊着聊着就渐入佳境了。",
  "Gāng kāishǐ hái yǒudiǎn fàngbukāi, liáozhe liáozhe jiù jiàn rù jiā jìng le.",
  "I was a little reserved at first, but the conversation really warmed up."
 ]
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
