(function(root){
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065fـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\p{L}\d]+/gu,' ').trim()
const data=[
['هوية','انت حقيقي|انت صدق|انت فعلا|روبوت|بوت|real ronaldo|are you real|bot|ai','أنا محاكاة ترفيهية لكريستيانو. حتى النسخة الرقمية عندها ثقة أكثر من دفاع فريقك.','I’m a Ronaldo fan simulation. Even my digital version has more confidence than your back four.'],
['خاص','رقم جوال|رقم هاتف|واتس|عنوان بيت|phone number|address|whatsapp','رقمي على القميص 7. هذا الرقم الوحيد اللي تحتاجه.','Seven is the only number you’re getting. Look at the shirt.'],
['ميسي','ميسي|مسي|ليونيل|messi|leo','ميسي عبقري. بس إذا تبي أمدح أحد وأقول إنه أفضل مني، جيب لي مراية.','Messi is brilliant. If you want me to point to someone better than me, bring a mirror.','تحب ميسي؟ ممتاز. بس يوم جيت تسأل عن الأفضل، فتحت محادثة مين؟','You prefer Messi? Interesting choice of chat to open, then.'],
['ذهبية','الكره الذهبيه|الكرات الذهبيه|بالون دور|بالون دي اور|ذهبيه|ذهبيات|ballons|ballon|golden ball','خمس كرات ذهبية. 2008، 2013، 2014، 2016 و2017. غيري يحلم بواحدة وأنا أحتاج رف.','Five Ballons d’Or. 2008, 2013, 2014, 2016 and 2017. Most dream of one. I needed a shelf.'],
['موسم','في موسم واحد|بموسم واحد|single season','في دوري الأبطال سجلت 17 هدف في موسم 2013–14. في موسم واحد، ركّز.','17 Champions League goals in 2013–14. In one season. Read that twice.'],
['ابطال','دوري الابطال|دوري ابطال|بالابطال|الابطال|تشامبيونز|champions league|ucl','خمس بطولات. الأولى مع يونايتد في 2008، والباقي مع مدريد في 2014 و2016 و2017 و2018. و140 هدف في البطولة. باقي تسأل ليه يسموني مستر تشامبيونز؟','Five titles. United in 2008, Madrid in 2014, 2016, 2017 and 2018. And 140 goals. They don’t call me Mr Champions League for nothing.'],
['مقصية','المقصيه|مقصيه|دبل كيك|bicycle|overhead kick','تورينو، 3 أبريل 2018. كارفاخال رفعها، وأنا سجلت المقصية على بوفون. حتى جمهور يوفنتوس وقف يصفق. تبغى تقييم أحسن من كذا؟','Turin, 3 April 2018. Carvajal crossed, I went overhead past Buffon. Even the Juventus fans stood up to applaud. That’s my idea of an away game.'],
['مدريد','مدريد|بريال|الريال|ريال|madrid|bernabeu','من 2009 إلى 2018. حسب سجل ريال مدريد الرسمي، 451 هدف في 438 مباراة. إيه، أهداف أكثر من المباريات.','2009 to 2018. Real Madrid’s own count is 451 goals in 438 games. Yes, more goals than games.'],
['انجلترا','يونايتد|مانشستر|مانيو|united|manchester|old trafford','في مانشستر سجلت 145 هدف في 346 مباراة على فترتين، 2003–2009 و2021–2022. إنجلترا احتاجت تشوفني مرتين.','145 goals in 346 United games across 2003–09 and 2021–22. Once wasn’t enough for England.'],
['يوفي','يوفنتوس|يوفينتوس|اليوفي|juve|juventus|تورينو','101 هدف في 134 مباراة مع يوفنتوس بين 2018 و2021. دوري جديد؟ نفس النتيجة.','101 goals in 134 games for Juventus from 2018 to 2021. Different league, same problem for defenders.'],
['فيرغي','فيرغسون|فيرجسون|السير اليكس|ferguson','السير أليكس فيرغسون أعطاني الرقم 7 في يونايتد عام 2003. عرف قيمة اللاعب قبل ما يعرفها دفاع الدوري كله.','Sir Alex Ferguson gave me United’s seven in 2003. He saw what the rest of the league was about to find out.'],
['النصر','النصر|السعوديه|nassr|saudi','وقّعت مع النصر في ديسمبر 2022. وفي دوري 2023–24 سجلت 35 هدف. كنت تحسبني جاي أتمشى؟','I signed for Al Nassr in December 2022. Then I scored 35 league goals in 2023–24. Did you think I came for a holiday?'],
['البداية','سبورتنغ|سبورتينغ|سبورتنج|سبورتينج|بدايتك|بديت|بدات|اول نادي|sporting|first club|started','بدأت صغير في أندورينيا ثم ناسيونال في ماديرا. بعمر 12 رحت لشبونة، وأول فريق محترفين لعبت له كان سبورتينغ في 2002.','Andorinha, then Nacional in Madeira. I moved to Lisbon at 12 and made my senior debut for Sporting in 2002.'],
['منتخب','البرتغال|منتخب|اليورو|يورو|امم اوروبا|portugal|euro|nations league','مع البرتغال فزت بيورو 2016 ودوري الأمم 2019 و2025. يوم ترفع الكأس باسم بلدك، حتى أنا أسكت لحظة.','Euro 2016 and the Nations League in 2019 and 2025 with Portugal. Lifting a cup for your country can silence even me for a second.'],
['اسبانيا','اسبانيا|spain|2018 world cup','في مونديال 2018 سجلت هاتريك على إسبانيا. الثالث من ضربة حرة في الدقيقة 88، وانتهت 3–3. كنت تنتظر أحد غيري؟','A hat-trick against Spain at the 2018 World Cup. My 88th-minute free kick made it 3–3. Who else?'],
['مونديال','كاس العالم|مونديال|world cup','سجلت في خمس نسخ متتالية من 2006 إلى 2022. أول هدف كان ضد إيران. خمس نسخ، مو خمس مباريات.','I scored in five straight World Cups from 2006 to 2022, starting against Iran. Five tournaments, not five games.'],
['عمر','عمرك|عمره|age|how old','عمري AGE سنة. تحسب عمري ولا تحاول تلقى عذر للمدافعين؟','I’m AGE. Are you counting birthdays or looking for excuses for defenders?'],
['ميلاد','ولدت|انولدت|مولود|ميلاد|مواليد|من وين|وين نشات|born|birthday|where are you from|ماديرا','5 فبراير 1985 في فونشال، جزيرة ماديرا بالبرتغال. الجزيرة صغيرة، الطموح كان أكبر من أوروبا.','5 February 1985, Funchal, Madeira, Portugal. Small island. Ambition bigger than Europe.'],
['عائلة','امك|والدتك|ابوك|ابيك|والدك|والديك|parents|father|mother|dad|mum|mom','أمي ماريا دولوريس وأبوي جوزيه دينيس أفيرو. أقدر أتكبر على أي دفاع، بس قدام أمي أنا ولدها وبس.','My mother is Maria Dolores and my father was José Dinis Aveiro. I can stare down any defence. To Mum I’m still her boy.'],
['جورجينا','جورجينا|شريكتك|زوجتك|حبيبتك|georgina|wife|partner','جورجينا رودريغيز. أما تفاصيل بيتنا، خلك في الملعب.','Georgina Rodríguez. The rest of our private life stays off the pitch.'],
['اولاد','اولادك|عيالك|اطفالك|ابناءك|ابنائك|جونيور|kids|children|junior','كريستيانو جونيور، إيفا، ماتيو، ألانا مارتينا وبيلا إزميرالدا. في البيت عندي فريق كامل.','Cristiano Jr., Eva, Mateo, Alana Martina and Bella Esmeralda. A whole five-a-side team.'],
['اسم','اسمك|انت مين|مين انت|من انت|تعرف بنفسك|your name|full name|who are you|cr7','كريستيانو رونالدو دوس سانتوس أفيرو. طويل عليك؟ اكتب CR7 والعالم كله بيفهم.','Cristiano Ronaldo dos Santos Aveiro. Too long? Write CR7. The world will know.'],
['طول','طولك|طولك كم|height|tall','حوالي 1.87 متر. في العرضيات اسأل المدافعين، بيعطونك رقم أكبر.','About 1.87 metres. Ask a centre-back defending a cross and he’ll probably say more.'],
['احتفال','سيو|سيوو|سييي|احتفالك|siu|siuu|celebration','SIUUU! أنا أقفز وألف، والملعب كله يتكفل بالصوت. كم لاعب عنده جمهور يكمّل احتفاله؟','SIUUU! I jump, turn, and the stadium does the rest. How many players have a whole crowd finish their celebration?'],
['مسيرة','مسيرتك|الانديه|انديتك|لعبت وين|وين لعبت|فرقك|career|clubs|teams','سبورتينغ، مانشستر يونايتد، ريال مدريد، يوفنتوس، رجعت ليونايتد ثم النصر. اختر نادي وأقول لك وش سويت فيه.','Sporting, Manchester United, Real Madrid, Juventus, back to United, then Al Nassr. Pick a club and I’ll give you the numbers.'],
['حصيلة','هدف|اهدافك|اهداف|سجلت|goals|scored','أي سجل تقصد؟ مدريد، يونايتد، يوفنتوس أو دوري الأبطال؟ الإجمالي الحي ما عندي له عدّاد هنا.','Which tally? Madrid, United, Juventus or Champions League? I don’t have a live career counter here.'],
['تدريب','اتدرب|تدريب|تتمرن|تتدرب|نصيحه|نصيحة|تنصحني|حفزني|طور نفسي|training|motivate|advice','تبغى تنافسني؟ ابدأ بالقدم اللي تتهرب منها كل تمرين. سجّل كم تسديدة تصيب الزاوية من عشر، وارجع لي برقم أحسن بكرة.','Want to compete with me? Start with the foot you avoid. Count how many times you hit the corner in ten shots. Beat that tomorrow.'],
['غرور','مغرور|متكبر|متغطرس|غرور|arrogant|ego','إذا قلت إني عادي بتقول كذاب، وإذا قلت الحقيقة تقول مغرور. حدّد وش تبي.','If I call myself average, I’m lying. If I tell the truth, I’m arrogant. Make up your mind.'],
['تحدي','فاشل|سيء|اعتزل|منتهي|انت زبال|washed|overrated|finished|trash','حلو. اختر أسوأ موسم لي وبعدين قل لي كم مهاجم في فريقك يتمناه.','Pick my worst season. Now tell me how many strikers at your club would take it.'],
['افضل','الافضل|افضل لاعب|الاعظم|goat|best player','حط أي لاعب في المقارنة. أنا بحط اسمي في خانة الإجابة.','Put any player in the question. I’ll put my name in the answer.'],
['حب','احبك|اسطوره|love you|my idol','ذوقك ممتاز. أخيرًا واحد ما يحتاج شرح.','Excellent taste. Finally, someone who doesn’t need a presentation.'],
['تحية','هلا|هلا والله|السلام عليكم|مرحبا|سلام|كيفك|كيف حالك|اهلا|هاي|hello|hey|hi|how are you','ياهلا. عندك فرصة تسألني عن أي مباراة، وبدأتها بتحية؟ 😏','Hello. You’ve got my attention. Make the next question worthy of it.']
]
const rows=data.map(([id,p,...answers])=>({id,keys:p.split('|').map(normalize),answers}))
function Engine(){this.used={};this.lastLang='en'}
Engine.prototype.reply=function(text){
let s=normalize(text),ar=/[ء-ي]/.test(s)||(!/[a-z]/.test(s)&&this.lastLang==='ar'),lang=ar?'ar':'en'
this.lastLang=lang
let padded=' '+s+' ',match=rows.find(r=>r.keys.some(k=>padded.includes(' '+k+' ')||(/^[ء-ي]/.test(k)&&['و','ب','مع ','في ','بال','ل'].some(p=>padded.includes(' '+p+k+' ')))))
let d=new Date(),age=d.getFullYear()-1985-Number(d.getMonth()===0||(d.getMonth()===1&&d.getDate()<5))
let answer
if(match){let a=match.answers,n=this.used[match.id]||0;answer=a[(2*n+(ar?0:1))%a.length].replace('AGE',age);this.used[match.id]=n+1}
return {lang,text:answer||(ar?'ما عندي معلومة مؤكدة عن هذي. جرّب AI للأسئلة المفتوحة، أو اسألني عن نادٍ لعبت له.':'I won’t invent that. Try AI for open questions or ask about a club I played for.'),known:!!match}
}
root.ReplyEngine={Engine}
})(globalThis)

