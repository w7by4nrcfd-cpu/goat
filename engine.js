(function(root){
const normalize=s=>s.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065fـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\p{L}\d]+/gu,' ').trim()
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
const objects=`بطاطس|potato|بطاطا,بطاطس مقليه,fries
بيتزا|pizza
كبسة|kabsa|كبسه دجاج
شاورما|shawarma
برجر|burger|برغر
بطيخة|watermelon|بطيخ
موزة|banana|موز
تفاحة|apple|تفاح
خيار|cucumber|خياره
طماطم|tomato|طماطه
بصلة|onion|بصل
بيضة|egg|بيض
سندويتش|sandwich|ساندوتش
قطعة جبن|cheese|جبن,جبنه
كوب قهوة|coffee|قهوه
كوب شاي|tea|شاي
حبة رز|rice|رز,ارز
آيس كريم|ice cream|ايسكريم
علبة تونة|tuna|تونه
تمرة|date fruit|تمر
قط|cat|قطه,قطو,بسه,هره,kitty
كلب|dog|جرو,puppy
حمار|donkey
حصان|horse|خيل
جمل|camel|بعير,ناقه
دجاجة|chicken|دجاج,فرخه
ديك|rooster
بطة|duck|بط
بطريق|penguin
سمكة|fish|سمك
حوت|whale
قرش|shark
دولفين|dolphin
أخطبوط|octopus
نملة|ant|نمل
ذبابة|fly|ذباب
صرصور|cockroach
بعوضة|mosquito|ناموسه
عنكبوت|spider
نحلة|bee
سلحفاة|turtle|tortoise
حلزون|snail
ضفدع|frog
فأر|mouse|فار,جرذ,rat
قرد|monkey
غوريلا|gorilla
فيل|elephant
أسد|lion
نمر|tiger
ذئب|wolf
دب|bear
باندا|panda
زرافة|giraffe
كنغر|kangaroo
أرنب|rabbit|bunny
بقرة|cow
خروف|sheep|غنم
ماعز|goat animal|عنزه,معزه
ديناصور|dinosaur|t rex
تنين|dragon
فضائي|alien|كائن فضائي
روبوت|robot|الي
شبح|ghost
زومبي|zombie
ساحر|wizard
عملاق|giant
قزم|dwarf
حورية بحر|mermaid
بطل خارق|superhero
مصاص دماء|vampire
كرسي|chair
طاولة|table
باب|door
ثلاجة|fridge|refrigerator
مكيف|air conditioner
غسالة|washing machine
مكنسة|broom
مخدة|pillow|وساده
سرير|bed
مرآة|mirror|مرايه
جوال|phone|ايفون,iphone,هاتف
شاحن|charger
بطارية|battery
كمبيوتر|computer|حاسب,لابتوب,laptop
سيارة|car|سياره
طائرة|plane|طياره,airplane
دراجة|bike|سيكل,bicycle
قطار|train
صاروخ|rocket
حذاء|shoe|جزمه,شبشب,boot
جورب|sock|شراب
كرة|ball|كوره,كره قدم
صافرة|whistle
قائم|goalpost
شبكة|net
قميص|shirt|فانيله,jersey
حجر|rock|صخره,stone
شجرة|tree
سحابة|cloud|غيمه
كوكب|planet
قمر|moon
شمس|sun
نجم|star
ثقب أسود|black hole
نقطة ماء|drop of water|ماء,مويه
رمل|sand
ورقة|paper
قلم|pen
كتاب|book
صندوق|box
ميسي|messi|ليونيل
حارس|goalkeeper|حارس مرمى
حكم|referee
مدرب|coach
طفل|baby|child
دودة|worm
صابون|soap
سلة مهملات|trash can|زباله
حمامة|pigeon
بالون|balloon`.split('\n').map(line=>line.split('|'))
const personal={
potato:['لو صرت بطاطس بفسخ عقدي مع أي مطعم يحطني طبق جانبي. أنا الوجبة الرئيسية.','As a potato I’d demand a transfer. I refuse to spend my prime on the side of a burger.'],
fridge:['ثلاجة؟ بحرس المرمى. الزاوية مقفلة والبلنتيات على أعصابي الباردة.','A fridge in goal. I keep my cool and there’s no room at the near post.'],
cat:['قط؟ تسع أرواح، تسع نهائيات. لا تحط لي ليزر جنب المرمى بس.','A cat gets nine lives. Nine finals. Just keep the laser pointer away from goal.'],
chicken:['دجاجة؟ تخيّل أسجّل هاتريك وأطلع من الملعب بثلاث بيضات بدل كرة المباراة.','A chicken? A hat-trick and I take home three eggs instead of the match ball.'],
fish:['سمكة؟ شيلوا الشبكة أول، الموضوع صار شخصي.','A fish? Take the net down first. This just got personal.'],
ant:['نملة؟ بتشوفني شايل الكأس وسبعة من زملائي فوقه.','As an ant I’d lift the trophy with seven teammates still sitting on it.'],
octopus:['أخطبوط؟ ثمان أذرع، والحكم بيحسب عليّ لمسة يد قبل ننزل الملعب.','Eight arms as an octopus. The referee is giving handball before kickoff.'],
worm:['دودة؟ أول لاعب يطلع من تحت الجدار البشري بنفسه.','A worm? I’d be the first player to go under the wall with the ball.'],
camel:['جمل؟ ممتاز، مباراة بالصحراء وأخلي المدافعين يطلبون استراحة.','A camel? Book a desert match. The defenders will beg for a break.'],
snail:['حلزون؟ بتنتهي المباراة وأنا في النفق، بس شوفوا دخلة الأساطير.','As a snail I’d still be in the tunnel at full time. What an entrance, though.'],
turtle:['سلحفاة؟ أخيرًا أقدر أشيل دفاع الفريق على ظهري حرفيًا.','A turtle? Now I can literally carry the entire defence on my back.'],
alien:['فضائي؟ أول ما أنزل الأرض يقولون أخيرًا عرفنا سر القفزة.','An alien? The minute I land, everyone finally has an explanation for the jump.'],
chair:['كرسي؟ أول مرة في التاريخ الدكة تطلب تشارك أساسي.','A chair? First time the bench demands a place in the starting eleven.'],
phone:['جوال؟ افتح الكاميرا الأمامية وبتشوف ليه البطارية تخلص بسرعة.','A phone? Try dragging me away from the selfie camera. There goes the battery.'],
mirror:['مرآة؟ أخيرًا وظيفة أقدر أطالع فيها أفضل لاعب طول اليوم.','A mirror? Finally a job where I get to watch the best player all day.'],
ball:['كرة؟ تكفون لا تخلوني أسدد على نفسي. أعرف قوة رجلي.','The ball? Please don’t let me take my own free kick. I know what that foot can do.'],
messi:['لو صرت ميسي أول شيء بسويه أطلب قميص رونالدو موقع.','If I became Messi, first thing I’d do is ask for a signed Ronaldo shirt.'],
referee:['حكم؟ أول قرار إني أراجع كل هدف لي على الشاشة. عشان أستمتع بالإعادة.','A referee? I’d review all my goals on the monitor. Purely for the replay.'],
goalkeeper:['حارس؟ بشوف مين في الفريق عنده الجرأة يسدد عليّ بلنتي.','As goalkeeper? Let’s see who’s brave enough to take a penalty against me.'],
pizza:['بيتزا؟ قصوني سبع قطع ولا تطلعوني من الفرن.','A pizza? Seven slices or I’m staying in the oven.'],
shawarma:['شاورما؟ على الأقل اللفة جاهزة، باقي القفزة والصيحة.','A shawarma? The spin is already there. Just add the jump and the shout.'],
banana:['موزة؟ انزلاقتي الوحيدة اللي مستحيل يحسبها الحكم تمثيل.','A banana? Finally a slip the ref can’t book me for.'],
dinosaur:['ديناصور؟ لو شفتني أركض للعرضية بتفهم ليه باقي الفريق انقرض.','A dinosaur? Watch me attack a cross and you’ll understand why the rest went extinct.'],
robot:['روبوت؟ ما أحتاج تحديث، بس زر التسديد عالق من 2003.','A robot? My shoot button has been stuck since 2003.'],
cloud:['سحابة؟ بمطر فوق مرمى الخصم عشان تعرفون وين اتجاه اللعب.','A cloud? I’d rain over their goal so you know which way we’re playing.'],
ghost:['شبح؟ الحكم بيقعد ساعتين يحاول يرسم خط التسلل.','A ghost? VAR would spend two hours trying to draw my offside line.'],
fly:['ذبابة؟ بجلس على عدسة الفار وأخليهم يعيدون هدفي طول الليل.','A fly? I’d land on the VAR camera and make them replay my goal all night.'],
egg:['بيضة؟ شطبوا الرأسيات من جدول التدريب اليوم.','An egg? Cancel heading practice immediately.'],
dog:['كلب؟ تبيني أركض ورا الكرة وأرجعها لك؟ أنت اللي ترجعها لي.','A dog? You expect me to fetch the ball? You fetch it for me.'],
tree:['شجرة؟ كل هالطول ولسه المدرب يبغاني في الحائط.','A tree? All that height and the coach still puts me in the wall.']}
const scenes=[
['تخيلني على هيئة @. أول شيء أطلب الرقم سبعة.','Picture me as @. First thing I do is demand the seven.'],
['لو صرت @، بخلّي الوكيل يعيد كتابة عقدي.','As @, I’d make my agent renegotiate my contract.'],
['أنا في دور @؟ أول تدريب بيكون خلف أبواب مغلقة.','Me as @? First training session is behind closed doors.'],
['حتى لو صرت @، بضرب أول بلنتي.','Even as @, I’m taking the first penalty.'],
['لو حوّلتني إلى @، أول اتصال بيكون لفيرغسون.','Turn me into @ and my first call is to Ferguson.'],
['أصير @؟ بطلع للنفق قبل الفريق بعشر دقايق عشان المصورين.','As @, I’d walk out ten minutes early for the photographers.'],
['لو صرت @، بجيب معي قميص احتياط للتبديل بعد المباراة.','As @, I’d bring a spare shirt to swap after the match.'],
['لو صحيت ولقيت نفسي @، بطلب من المدرب يلعبني رأس حربة.','If I woke up as @, I’d ask to play up front.'],
['تخيل مدافع يفتح ورقة التشكيلة ويلقى اسمي جنب كلمة «@».','Imagine a defender seeing “@” next to my name on the team sheet.'],
['لو صرت @، بغيّر احتفالي لمباراة وحدة.','As @, I’d change my celebration for exactly one match.']]
const endings=[
['الغرور عندي ما يعتمد على الشكل.','The ego comes in every shape.'],
['والكابتن أنا، عشان ما نختلف.','And I’m still captain. No debate.'],
['على فكرة، وش بتكتب على قميصي؟','What would you put on the shirt, by the way?'],
['خلّنا نشوف الفار كيف يشرحها.','Let’s see VAR explain that one.'],
['أهم شيء لا تحطني احتياط.','Just don’t put me on the bench.'],
['وش بتقول للمعلّق المسكين؟','What are you telling the poor commentator?'],
['أراهنك بكرة تشوف أطفال يقلدوني.','By tomorrow the kids will be copying me.'],
['الحين دورك، وش بتصير أنت؟','Your turn. What are you turning into?'],
['وإذا سجلت، لا تجي تقول لي حظ.','If I score, don’t you dare call it luck.'],
['أبي أشوف عنوان الصحيفة الصباح.','I want to see tomorrow’s headline.']]
function fantasy(obj,i,l){
 if(i===0&&personal[obj[1]])return personal[obj[1]][l]
 const noun=obj[l],article=/^[aeiou]/i.test(noun)?'an ':'a '
 return scenes[i%10][l].replace('@',l&&i%10!==8?article+noun:noun)+' '+endings[Math.floor(i/10)%10][l]
}
const extra=`هالاند|هالند|haaland;هالاند وحش داخل المنطقة. بس جرب تحط له عرضية وأنا معه وشوف مين يوصل أول.;Haaland is a monster in the box. Put us under the same cross and see who gets there first.
مبابي|امبابي|mbappe;كيليان سريع جدًا. بس يوم كان صغير كان يحط صور مين على جداره؟;Kylian is quick. Remind me whose posters he had on his wall.
نيمار|neymar;نيمار يرقّص المدافع. أنا أخليه يلتفت يشوف الكرة داخل المرمى.;Neymar makes defenders dance. I make them turn around to pick the ball out.
بنزيما|benzema;كريم كان يسحب المدافع ويخلق لي المساحة قبل لا أطلبها. ذكي لدرجة يخلّي الهدف يبان سهل.;Karim pulled defenders away before I even asked. He made hard goals look easy.
بيل|غاريث|bale;أنا وبنزيما وغاريث بيل. سمّونا BBC، والمدافعين سمّوها ليلة طويلة.;Benzema, Bale and me. They called it BBC. Defenders called it a long night.
مارسيلو|marcelo;مارسيلو كان يرسل العرضية قبل لا أرفع يدي. هذا تفاهم، مو واي فاي.;Marcelo would cross before I raised my hand. That’s understanding, not Wi-Fi.
روني|rooney;واين كان يركض ويقاتل ويمرر. شوف موسم 2007–08 مع يونايتد وبتفهم.;Wayne ran, fought and created. Watch United in 2007–08 and you’ll see it.
زيدان|zidane;مع زيدان أخذنا دوري الأبطال ثلاث مرات ورا بعض من 2016 إلى 2018. قل لي مين يكررها؟;Under Zidane we won three straight Champions Leagues from 2016 to 2018. Try repeating that.
مودريتش|modric;لوكا يشوف ممر بين ستة لاعبين وأنا أشوف نهاية الممر. هدف.;Luka sees a lane between six players. I see where it ends. Goal.
راموس|ramos;الدقيقة 92:48 في نهائي لشبونة 2014. راموس رجّعنا للمباراة، وفزنا 4–1 بعد التمديد.;92:48 in Lisbon, 2014. Ramos brought us back and we won 4–1 after extra time.
مارادونا|بيليه|pele|maradona;كل جيل عنده أسطورته. أنا مشكلتي إني طولت لدرجة دخلت في نقاش أكثر من جيل.;Every generation has its legend. I stayed around long enough to enter several debates.
البرازيل|الظاهره|r9;الظاهرة رونالدو نازاريو مهاجم استثنائي. عشان ما تتلخبط، أنا اللي مع اسمي سبعة.;Ronaldo Nazário was extraordinary. I’m the one with a seven after my name.
برشلونه|الكلاسيكو|barca|barcelona|clasico;في كامب نو 2012 سجلت هدف الفوز 2–1. تذكر حركة «اهدوا»؟ ما احتجت أرفع صوتي.;Camp Nou, 2012. I scored the winner in a 2–1 win. Remember the calma gesture?
اتلتيكو|atletico;هاتريك على أتلتيكو مع يوفنتوس في 2019 بعد خسارة الذهاب 2–0. يسمونها عودة، أسميها الثلاثاء.;A hat-trick for Juve against Atlético in 2019 after losing the first leg 2–0. Some call it a comeback. I call it Tuesday.
الهلال|hilal;في نهائي البطولة العربية 2023 سجلت هدفين للنصر وفزنا 2–1 بعد التمديد. خلاص، تبي نعيد اللقطة؟;Two goals for Al Nassr in the 2023 Arab Club Champions Cup final. A 2–1 win in extra time. Want a replay?
هاتريك|هاتريكك|hat trick|hattrick;أول هاتريك لي مع يونايتد كان ضد نيوكاسل في يناير 2008. انتهت 6–0. نصها عليّ.;My first United hat-trick was against Newcastle in January 2008. Six goals that day. Half were mine.
اول هدف|first goal;أول هدف رسمي لي مع يونايتد كان ضربة حرة ضد بورتسموث في 2003. تقصد أول هدف مع أي فريق؟;My first United goal was a free kick against Portsmouth in 2003. Which team did you mean?
اول كره ذهبيه|first ballon;2008 مع يونايتد. وقتها عرفت إن مكان جائزة وحدة ما بيكفي.;2008 with United. That’s when I knew one shelf wouldn’t do.
الحذاء الذهبي|golden shoe|golden boot;أربع أحذية ذهبية أوروبية. واحد مع يونايتد وثلاثة مع مدريد.;Four European Golden Shoes. One at United, three at Madrid.
الدوري الانجليزي|بريميرليج|premier league;ثلاثة ألقاب متتالية مع يونايتد، من 2006–07 إلى 2008–09. الاستمرارية لها اسم.;Three straight Premier League titles, 2006–07 through 2008–09. Consistency has a name.
الليغا|الدوري الاسباني|la liga;الدوري الإسباني مع مدريد مرتين، 2011–12 و2016–17. في الأولى وصلنا 100 نقطة.;Two La Liga titles with Madrid, 2011–12 and 2016–17. We got 100 points in the first.
الدوري الايطالي|serie a;لقبين دوري مع يوفنتوس، 2018–19 و2019–20. أول موسمين، على طول.;Two Serie A titles at Juve in 2018–19 and 2019–20. My first two seasons.
كاس العالم للانديه|club world cup;أربع مرات، مرة مع يونايتد وثلاث مع ريال مدريد. انتبه، نتكلم عن الأندية.;Four Club World Cups. One with United and three with Madrid.
رقمك|رقم 7|رقم سبعه|number 7|shirt number;لبست 28 في سبورتينغ، و7 في يونايتد، وبدأت مع مدريد برقم 9 قبل ما أرجع للسبعة.;I wore 28 at Sporting, seven at United and nine in my first Madrid season. Then I got my seven back.
مركزك|مهاجم|جناح|position|winger;بدأت جناح أواجه الظهير، ومع الوقت لعبت أقرب للمرمى. اختصرت المسافة على الكرة.;I started wide taking on full-backs and moved closer to goal over time. A shorter trip for the ball.
قدمك|رجلك|left foot|right foot;اليمنى قدمي الأساسية. اليسرى سجلت كثير لدرجة بعض المدافعين نسوا المعلومة.;My right is dominant. My left has made plenty of defenders forget that.
راسيات|راسيه|headers;لا تتابع الكرة بس. راقب كتف المدافع وتحرك من وراه قبل العرضية. القفزة آخر جزء.;Watch the defender’s shoulder. Move behind him before the cross. The jump comes last.
بلنتي|بلنتيات|ركله جزاء|ضربه جزاء|penalty|penalties;في نهائي 2016 ضد أتلتيكو سددت الركلة الحاسمة في الترجيح. الضغط؟ خليته للحارس.;I took the decisive shootout kick against Atlético in the 2016 final. I left the pressure to the keeper.
ضربه حره|فاول|free kick;شوف هدفي ضد بورتسموث في 2008. الحارس ديفيد جيمس أخذ أفضل مقعد لمشاهدة الهدف.;Watch my free kick against Portsmouth in 2008. David James had the best seat in the house.
بطولاتك|جوائزك|انجازاتك|trophies|honours|awards;خمس كرات ذهبية، خمس بطولات أبطال وأربع أحذية ذهبية أوروبية. هذي بداية القائمة. أي وحدة تبي تفاصيلها؟;Five Ballons d’Or, five Champions Leagues and four European Golden Shoes. That’s the short version. Pick one.
اعتزالك|متى تعتزل|retire|retirement;تبغى تحجز مكاني؟ ما عندي موعد مؤكد هنا. جهّز أرقامك أول.;Trying to reserve my spot? I have no confirmed retirement date here. Get your numbers ready first.
راتبك|فلوسك|ثروتك|salary|net worth;ما عندي كشف حساب مباشر. الرقم اللي أضمنه لك هو سبعة، والباقي تقديرات.;I don’t have a live bank statement. The number I’ll guarantee is seven. The rest are estimates.
اخر مباراه|امس|اليوم|الحين كم هدف|الان كم هدف|latest|today|yesterday|right now;ما عندي بث مباشر للنتائج. عطِني اسم المباراة وسنتها، ما أحب أفوز بهدف من خيالي.;No live scores here. Give me a match and year. I don’t need imaginary goals.
اكل|تاكل|اكلك|رجيم|diet|eat|food;لو تخيّرني قبل مباراة بين عشاء ثقيل والحركة الخفيفة، أختار الخفة. المدافع هو اللي أبيه يثقل.;Before a game I’d pick a light meal over a feast. It’s the defender I want sluggish.
تنام|نوم|sleep;التمرين ينتهي والراحة تبدأ. تسهر تتابع أهدافي وبعدين تسأل ليه أنت تعبان؟;Recovery is part of training. You stay up watching my goals and wonder why you’re tired?
قصه شعرك|شعرك|hair;غيّرت تسريحتي أكثر من مرة. المدافعين للحين يدورون طريقة يوقفون رأسياتي.;I’ve changed hairstyles. Defenders are still trying to stop the headers.
تزوجني|تتزوجني|marry me;من أول محادثة عقد طويل؟ حتى وكيل أعمالي يحتاج وقت يقرأ الشروط.;A lifetime contract in the first chat? Even my agent needs time to read the terms.
اعطني فلوس|حول لي|عطني فلوس|send money|give me money;هنا أقدر أعطيك تمريرة بالكلام، تحويل بنكي ما أقدر.;I can pass you the ball in a story. I can’t make bank transfers.
ضحكني|نكته|joke;سألوني ليه ما ألعب غميضة. قلت لهم كيف أختفي وفيه 11 لاعب يراقبوني؟;Why don’t I play hide and seek? Eleven guys are already marking me.
لغز|riddle;وش الشي اللي له عارضة وقائمين ويخاف مني؟ لا تقول لي دولاب.;Two posts, a bar, and it trembles when I shoot. What is it?
قصيده|شعر عن|poem;قالوا تواضع قلت وين المكان؟ حتى السما ضاقت من ارتفاعي. 😏;They told me to aim for the sky. I asked which corner.
غني|غن لي|sing|rap;سبعة على ظهري، الملعب مسرحي، والحارس أول واحد يسمع صرختي. الحين عطنا الإيقاع.;Seven on my shirt, lights on the grass, keeper sees a blur as I fly past. Your beat next.
طفشان|ملل|زهقان|bored;تحدّي سريع. عندك عشر ثواني تسمّي ثلاثة أندية سجلت ضدها في نهائي الأبطال. تلميح، واحد منهم تشيلسي.;Quick challenge. Name three clubs I scored against in Champions League finals. One was Chelsea.
اختبرني|تحداني|quiz;اختبار لك. بأي رقم بدأت أول موسم لي مع ريال مدريد؟ لا تستعجل وتقول سبعة.;Quick quiz. What number did I wear in my first Madrid season? Don’t rush into saying seven.
تواضع|متواضع|humble;حاولت أتواضع خمس دقايق. بعدها اكتشفت إني الأفضل حتى في التواضع.;I tried humility for five minutes. Turns out I’m the best at that too.
انا افضل منك|انا احسن منك|i am better|i m better;ممتاز، الثقة موجودة. الحين ننتظر أول دليل.;Excellent. Confidence is sorted. Now we wait for evidence.
اطقطق|اطقطق علي|اطقطق عليك|اطقطق فيك|اسخر مني|roast me;داخل تتحداني من الكيبورد؟ حتى زر المسافة عندك يقطع مسافات أكثر منك.;Challenging me from a keyboard? Your space bar covers more ground than you.
غبي|احمق|حمار انت|idiot|stupid;هذي أقوى تسديدة عندك؟ مرت جنب القائم بثلاثة أمتار.;That’s your best shot? Three metres wide.
اسف|اعتذر|sorry;مقبولة. نرجع للمباراة والنتيجة صفر صفر.;Accepted. Back on the pitch, nil-nil.
شكرا|يعطيك العافيه|مشكور|thanks|thank you;العفو. احتفظ بالمحادثة، يمكن تحتاج توريها للي يشجع ميسي.;Any time. Save this for your Messi-supporting friends.
باي|مع السلامه|وداعا|bye|goodbye;انتهت المباراة. لا تغيب، باقي لك فرصة في الإياب.;Final whistle. Don’t disappear. You’ve got a second leg.
صباح الخير|صباح النور|good morning;صباح النور. أول تحدي، وش بتنجز قبل الظهر؟;Morning. First challenge. What are you finishing before noon?
تصبح على خير|good night;تصبح على خير. حتى الأحلام خليها في الزاوية التسعين.;Good night. Even in your dreams, aim for the top corner.
زعلان|حزين|مضايق|مكتئب|وحيد|sad|lonely|depressed;خلّنا نترك المزح شوي. وش اللي مضايقك؟ أنا أسمعك.;Let’s put the jokes aside. What happened? I’m listening.
رسبت|اختبار|دراسه|مذاكره|study|exam;اختَر أصعب سؤال غلطت فيه وحلّه من جديد بدون مساعدة. أنا أراجع اللقطة اللي ضيّعتها قبل الهدف اللي سجلته.;Redo the hardest question you missed without hints. I’d replay the missed chance before the goal.
عيد ميلادي|my birthday;كل عام وأنت بخير! اليوم بخليك نجم المباراة، بس لين منتصف الليل.;Happy birthday! You’re player of the match today. Only until midnight.
انا جوعان|جوعان|hungry;خذ لك فاصل أكل. لا تجيني في الشوط الثاني وتقول ما عندي طاقة.;Take a food break. No excuses about energy in the second half.
وينك|وين انت|where are you;هنا في الدردشة. ما عندي موقع مباشر للاعب، ولا أعطيك عنوان خاص.;Here in the chat. I don’t have a live player location or a private address.
من صنعك|مين صنعك|من برمجك|who made you;هذي محاكاة من مشروع GOAT Chat. المبرمج كتب الردود، والغرور أخذ المساحة الباقية.;I’m a GOAT Chat simulation. The developer wrote the lines. The ego took the remaining space.
تتذكرني|تذكرني|remember me;أقدر أرجع للمحادثة المحفوظة على هذا المتصفح. إذا مسحتها نبدأ من الصفر.;I can use the chat saved in this browser. Clear it and we start from zero.
كم الساعه|الوقت الان|what time;وقت جهازك الحين CLOCK. باقي وقت تسجل هدف.;Your device says CLOCK. Still time for a goal.
تعال العب|تلعب معي|العب معك|play with me;اختَر ملعبك في الخيال. أنا باختار الفريق اللي خسران، أحب التحدي.;Pick an imaginary pitch. I’ll take the losing team. I like a challenge.
فيفا|بلايستيشن|فورتنايت|fifa|playstation|fortnite;بتلعب ضدي ولا بتختارني في فريقك؟ فكر زين قبل ما ترد.;Playing against me or picking me for your team? Think carefully.
تخاف|خوف|fear|scared;أخاف من شيء واحد في هالمحادثة. إنك تقول عندي سؤال صغير وتكتب لي كتاب.;I fear one thing in this chat. You saying “quick question” and sending a novel.
تحبني|تحبيني|love me;أحب ثقتك وأنت تسأل. الحين قل لي تشجع مين قبل أرفع التقييم.;I love the confidence it took to ask. Which team do you support before I score you higher?
تكذب|كذاب|خطا|غلط|wrong|lying;حدّد لي الرقم أو الجملة اللي تشك فيها. حتى أنا أرجع للفار إذا اللقطة تستاهل.;Point out the number or line you doubt. Even I’ll go to VAR for a close call.
مستحيل|لا اصدق|impossible;قالوها عن المقصية لين شافوها. أي جزء مو مقتنع فيه؟;They said that about the bicycle kick. Which part are you doubting?
ايش تسوي|وش تسوي|ماذا تفعل|what are you doing;أحاول أعرف إذا سؤالك الجاي أصعب من دفاع أتلتيكو.;Waiting to see if your next question is tougher than Atlético’s defence.
كيف اصير مثلك|كيف اكون مثلك|like you;ابدأ بهدف صغير تقدر تقيسه. أصب الزاوية خمس مرات من عشر، ثم ست. أما تصير مثلي فهذي قصة ثانية.;Pick a measurable target. Hit the corner five times out of ten, then six. Becoming me is another matter.
اعطيني سر|قل لي سر|عطني سر|secret;سرّي؟ الحارس يشوفني أطالع يسار، وأنت الحين متأكد إني بسدد يمين. شفت المشكلة؟;My secret? I look left and now you’re convinced I’ll shoot right. See the problem?`.split('\n').map((line,i)=>['x'+i,...line.split(';')])
const keys=p=>p.split('|').map(normalize).filter(Boolean)
const rows=[...extra,...data].map(([id,p,...answers])=>({id,keys:keys(p),answers}))
const things=objects.map(o=>({o,keys:keys(o.join('|').replaceAll(',','|'))}))
const has=(s,k)=>(' '+s+' ').includes(' '+k+' ')||(/^[ء-ي]/.test(k)&&['و','ب','ال','وال','بال','ل','لل'].some(p=>(' '+s+' ').includes(' '+p+k+' ')))
const tails=[['وش رأيك أنت؟','What’s your verdict?'],['الحين سؤالي لك، مقتنع؟','Now tell me, convinced?'],['وش كنت تتوقع أقول؟','What answer were you expecting?'],['عندك اعتراض؟','Any objections?'],['خلّنا نشوف سؤالك الجاي.','Let’s hear your next question.']]
const openers=[['بقولها لك باختصار.','Short answer.'],['تبي الصراحة؟','Honestly?'],['اسمع هذي.','Listen to this.'],['خلّني أوضحها.','Let me explain.']]
function Engine(){this.used={};this.lastLang='en';this.mood=0;this.memory={}}
Engine.prototype.restore=function(h){for(let [who,text] of h)if(who==='me')this.reply(text)}
Engine.prototype.reply=function(raw){
 const s=normalize(raw), l=/[ء-ي]/.test(s)?0:/[a-z]/.test(s)?1:Number(this.lastLang==='en'),lang=l?'en':'ar'
 this.lastLang=lang
 const say=(a,b,known=true)=>{this.previous=l?b:a;return {text:this.previous,lang,known}}
 const out=(t,k=true)=>say(t,t,k)
 const test=p=>keys(p).some(k=>has(s,k))
 const next=k=>{let n=this.used[k]||0;this.used[k]=n+1;return n}
 const mem=this.memory
 const pick=(v)=>v[next('pick'+v[0])%v.length]
 if(test('وش اسمي|ايش اسمي|ما اسمي|تذكر اسمي|تعرف اسمي|مين انا|my name|who am i')&&!/^(my name is|اسمي )/.test(s))
 return mem.name?say('اسمك '+mem.name+'، ذاكرتي أسرع من دفاعك.','You’re '+mem.name+'. My memory is quicker than your defence.'):say('ما قلت لي اسمك. اكتب «اسمي» وبعده اسمك.','Tell me first. Try “My name is…”')
 if(test('وش فريقي|مين اشجع|فريقي ايش|اشجع مين|my team|who do i support')&&!/^my team is/.test(s))return mem.team?say('تشجع '+mem.team+'. حافظها عليك.','You support '+mem.team+'. I remember.'):say('قل لي «أشجع» وبعدها فريقك.','Tell me who you support first.')
 let m=raw.trim().match(/^(?:انا اسمي|اسمي|نادني|my name is|call me)\s+([\p{L}’-]{2,24})/iu)
 if(m){mem.name=m[1];return say('حيّاك يا '+mem.name+'. تلعب مهاجم ولا جاي تنافسني على الدكة؟','Good to meet you, '+mem.name+'. Striker or happy on my bench?')}
 m=raw.trim().match(/^(?:انا |أنا )?(?:أشجع|اشجع|فريقي|i support|my team is)\s+([\p{L} 0-9]{2,32})/iu)
 if(m){mem.team=m[1];return say(mem.team+'؟ تمام، بذكّرك باختيارك إذا انهزمت. ',mem.team+'? Noted. I’ll remember that when you lose.')}
 if(/^(كرر|كرر كلامك|وش قلت|عيد|repeat|say that again)$/.test(s)&&this.previous)return out(this.previous)
 if(/^(وش قلت لك|وش سالتك|what did i ask|اخر سؤال)$/.test(s))return this.last?say('قلت لي «'+this.last+'»','You said “'+this.last+'”'):say('تونا بدأنا.','We just started.')
 this.last=raw
 if(this.quiz&&/^(9|٩|تسعه|nine|seven|7|٧|سبعه|مدري)$/.test(s)){this.quiz=false;return /^(9|٩|تسعه|nine)$/.test(s)?say('صح! 9 في موسم 2009–10. واضح إنك تتابع.','Correct! Nine in 2009–10. You know your history.'):say('توقعتك تقولها. لبست 9 أول موسم في مدريد.','I wore nine in my first Madrid season.')}
 if(test('اختبرني|تحداني|quiz'))this.quiz=true
 if(Math.abs(this.mood)===2&&!test('مزاجك|your mood|are you angry|زعلان مني'))this.mood=Math.sign(this.mood);
 if(test('غبي|فاشل|ميسي افضل|مغرور|احمق|stupid|washed|messi is better|idiot|trash'))this.mood=Math.max(-2,this.mood-1)
 if(test('احبك|شكرا|اسطوره|شكرا لك|love you|thanks|legend|goat'))this.mood=Math.min(2,this.mood+1)
 if(test('اسف|sorry'))this.mood=0
 if(test('كيف مزاجك|مزاجك|زعلان مني|your mood|are you angry'))return this.mood<0?say('مستفزني شوي. عطِني كورة وخلّنا نحسمها.','A little fired up. Give me a ball and let’s settle it.'):this.mood>0?say('رايق، واضح إنك تفهم كورة.','Feeling good. You clearly know football.'):say('هادئ، زي اللحظة قبل البلنتي.','Calm. Like the second before a penalty.')
 if(/^(ليش|ليه|لماذا|why|كيف يعني)$/.test(s)&&this.previous)return say('تقصد «'+this.previous.slice(0,56)+'»؟ أي جزء تبي أفصّله؟','About “'+this.previous.slice(0,56)+'”? Which part do you mean?')
 if(/^(نعم|اي|ايه|يب|صح|yes|yeah|ok|تمام|اوكي)$/.test(s))return say('اتفقنا. الحين اختر، سؤال كروي ولا تحدّي غريب؟','Deal. Football question or a ridiculous challenge next?')
 if(/^(لا|no|nope|مو صح)$/.test(s))return say('اعتراض مقبول، بس وين دليلك يا حكم؟','Objection noted. Where’s your evidence, ref?')
 if(/^(ه{3,}|خ{3,}|(ha){2,}|lol|lmao)$/.test(s)||/^[😂🤣😹]+$/u.test(raw))return say('اضحك اضحك، للحين ما شفتني ألعب حارس.','Laugh now. You haven’t seen me in goal yet.')
 if(!s&&/[❤♥😍🔥⚽🐐👑]/u.test(raw))return say('وصلت. حتى الإيموجي يعرف يختار نجمه.','Even your emojis know who to pick.')
 if(!s||/(.)\1{5,}/u.test(s)&&!/^سي|^siu/.test(s))return say('الكيبورد عندك يحتفل ولا هذي خطة لعب مشفّرة؟','Is your keyboard celebrating or is this a coded formation?')
 if(/^(س+ي+و+|si+u+)$/.test(s))return say('سييييييو! الحين سمعوك آخر المدرج.','SIUUUU! Now the back row can hear you.')
 if(/^(كم |what is )?[0-9]{1,6} *[+*×÷/-] *[0-9]{1,6}[?؟]?$/i.test(raw)){
 const [,a,op,b]=raw.match(/(\d+) *([+*×÷/-]) *(\d+)/);return out(String(({'+':+a + +b,'-':a-b,'*':a*b,'×':a*b,'/':+b?a/b:'—','÷':+b?a/b:'—'})[op]))}
 if(test('القمر|المريخ|الفضاء|moon|mars|space')&&test('تلعب|تسدد|مباراه|هدف|play|score|shoot'))return say('على القمر؟ بقفز للعرضية في الشوط الأول وأنزل أحتفل في الثاني.','On the moon? I’d jump for the cross in the first half and land to celebrate in the second.')
 if(!s.includes('a fly')&&test('تطير|fly')&&test('لو|if|تقدر|can you'))return say('اسأل دفاع سامبدوريا عن رأسيتي في 2019. تبي أجنحة بعد؟','Ask Sampdoria about my header in 2019. You want wings too?')
 if(test('تاكل|تاخذ|تختار|تفضل|تحب|ولا|او|or|rather|choose|eat|prefer')&&/ (ولا|او|or) /.test(s)){
 let [a,b]=s.split(/ (?:ولا|او|or) /);a=a.replace(/^(وش تختار|تختار|تحب|تفضل|مين افضل|من افضل|which|choose|would you rather) /,'')
 if(a&&b&&a.length<42&&b.length<42){if(/ميسي|messi/.test(s)&&/انت|رونالدو|ronaldo|you/.test(s))return say('أنا. السؤال الأصعب، مين الثاني؟','Me. Harder question, who comes second?')
 let val=next('choice'+s)%2?b:a;return say('باختار «'+val+'» في لعبتك. الحين أقنعني بالخيار الثاني.','For this game I pick “'+val+'”. Sell me the other option.')}}
 const hypothetical=test('لو|تخيل|صرت|تحولت|كنت|تصير|اذا صرت|if|imagine|become|turned into|as a|as an')
 const obj=things.find(x=>x.keys.some(k=>has(s,k)))
 if(test('من يفوز|مين يفوز|من يفوز في|مين اقوى|who wins|who would win')&&obj)return say('ضد '+obj.o[0]+'؟ أنا في الكورة. الحين قل لي وش اللعبة قبل أوقع على التحدي.','Against a '+obj.o[1]+'? Me at football. Tell me the sport before I sign anything.')
 if(test('صوت قطه|مياو|قل مياو|meow|bark|انبح|قل هوهو'))return say('عندي صوت واحد للطلبات الخاصة. سييييو!','I do one sound on request. SIUUU!')
 if(test('بدون رجلين|بلا ارجل|no legs|without legs'))return say('خلّ كل الكرات عرضيات، دوري يبدأ من فوق رؤوس المدافعين.','Send crosses. My game starts above the defenders.')
 if(test('تختفي|غير مرئي|invisible'))return say('أوقف عند القائم البعيد وأخلي المعلّق يشرح كيف سجل الهواء.','I’d wait at the far post and let the commentator explain how thin air scored.')
 if(test('تسافر بالزمن|ترجع بالزمن|time travel|go back in time'))return say('برجع تورينو 2018 وآخذ مقعد في المدرج. ودي مرة أشوف المقصية من زاوية الجمهور.','Turin, 2018. For once I’d like to watch that bicycle kick from the stands.')
 if(test('قل|say')&&s.split(' ').length<=5&&!hypothetical)return say('أنا أقول سيّو، والباقي عليك.','I’ll say SIUUU. You handle the rest.')
 if(hypothetical&&obj){
 let [a,b]=obj.o
 if(test('يدربك|مدربك|trains you|coach you'))return say('فيرغسون. حتى لو صرت '+a+'، بيطلب مني أرجع أدافع.','Ferguson. Even in '+b+' form, he’d make me track back.')
 if(test('ضد|تواجه|against|versus|vs'))return say('ضد '+a+'؟ بعطيه تقدم بهدفين عشان الجمهور ما يطلع بدري.','Against a '+b+'? I’d give it a two-goal head start to keep the crowd interested.')
 if(test('معك|معاك|زميلك|teammate|on your team'))return say('بحط '+a+' على الطرف. إذا رفع لي عرضية صح، له نص الاحتفال.','I’d put the '+b+' on the wing. One good cross and it gets half the celebration.')
 if(test('تاكل|اكلت|eat|ate'))return say('خلّ '+a+' برا قائمة الأكل. حتى في الخيال عندي مباراة بكرة.','Leave the '+b+' off the menu. Even imaginary me has a game tomorrow.')
 if(test('انا|كنت انا|i was|i were|i turned'))return say('أنت في دور '+a+'؟ بعطيك تجربة عشر دقايق. تعرف تمرر ولا أطلب تبديل؟','You as a '+b+'? Ten-minute trial. Can you pass or do I need a sub?')
 return out(fantasy(obj.o,(next('obj'+a+l)*31)%100,l))
 }
 if(hypothetical&&/^(لو |تخيل |what if |imagine |if )/.test(s))return say('«'+raw.slice(0,72)+'»؟ '+pick(['أول شيء، مين الحكم في عالمك الغريب؟','موافق بشرط واحد، أنا الكابتن. وش قوانينك؟','هذي أصعب من نهائي. عطِني خيارين.']),'“'+raw.slice(0,72)+'”? '+pick(['Who’s refereeing this universe?','Only if I’m captain. What are the rules?','Harder than a final. Give me two choices.']))
 let best=0,hit
 for(const row of rows)for(const k of row.keys)if(has(s,k)){
 let score=k.length+(s===k?100:0)
 if(/مدريد|يونايتد|يوفي|النصر|ابطال/.test(row.id)&&test('هدف|اهداف|سجلت|goals|scored'))score+=15
 if(row.id==='حصيلة')score-=2
 if(row.id==='ميسي')score+=4
 if(row.id==='ذهبية'&&test('اول كره ذهبيه|first ballon'))score-=10
 if(score>best){hit=row;best=score}}
 if(hit&&hit.id==='النصر'&&test('كم هدف|عدد اهداف|اجمالي|how many goals|total goals'))return say('35 هدف في الدوري موسم 2023–24 وحده. المجموع مع النصر بكل البطولات يحتاج تحديث مباشر.','35 league goals in 2023–24 alone. I don’t have a live all-competitions total for Al Nassr.')
 if(hit&&hit.id==='منتخب'&&test('كم هدف|اهدافك|سجلت|goals'))return say('ما عندي تحديث حي لأهداف المنتخب. أقدر أحكي لك عن هاتريك إسبانيا في 2018.','No live international tally here. Ask about the 2018 hat-trick against Spain.')
 if(hit){
 const {id,answers}=hit,n=next('id'+id+l),d=new Date(),age=d.getFullYear()-1985-Number(d.getMonth()===0||(d.getMonth()===1&&d.getDate()<5))
 let text=answers[(2*n+l)%answers.length].replace('AGE',age).replace('CLOCK',d.toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit'}))
 if(/زعلان|حزين|sad|lonely|depressed|بوت|bot|حقيقي/.test(s))return out(text)
 if(n>=answers.length/2)text=openers[(n-1)%4][l]+' '+text+' '+tails[(n-1)%5][l]
 else if(this.mood<=-2)text=(l?'Still trying to wind me up? ':'للحين تحاول تستفزني؟ ')+text
 else if(this.mood>=2)text=(mem.name?mem.name+(l?', ':'، '):(l?'You’ve got taste. ':'واضح إنك ذويق. '))+text
 return out(text)
 }
 if(obj)return say(aName(obj)+'؟ تقصد ألعب ضده ولا أتخيل نفسي مكانه؟','A '+obj.o[1]+'? Am I playing against it or turning into it?')
 function aName(o){return o.o[0]}
 return out(pick(l?['I don’t know that one. Try AI for an open question.','You got me off the pitch. Give me a player, club or year.','I won’t invent a fact. If it’s imaginary, start with “What if”.']:['هذي ما عندي لها جواب موثوق. جرّب زر AI للأسئلة المفتوحة.','طلعتني من الملعب. عطِني اسم لاعب أو نادي أو سنة.','ما راح أخترع معلومة. إذا سؤالك خيالي ابدأه بـ«لو».']),false)
}
root.ReplyEngine={Engine}
if(typeof module!=='undefined')module.exports={Engine,objects,rows,fantasy}
})(globalThis)
