// Материалы IELTS: тексты, аудио (озвучивает телефон), письмо, речь, лексика. Всё авторское, в формате экзамена.
// Вопросы: ['tf',утверждение,'TRUE|FALSE|NOT GIVEN',разбор] ['gap','… ___ …','ответ|вариант',разбор]
//          ['mc',вопрос,[варианты],номер верного,разбор] ['para',описание,'буква абзаца',разбор] ['head','буква абзаца',номер заголовка из h,разбор]
'use strict';
const IE_READ=[
{id:'r1',t:'A Short History of the Pencil',p:[
"The pencil is so ordinary that few people stop to ask where it came from. Its story begins in the sixteenth century in Borrowdale, a valley in the north of England, where a large deposit of unusually pure graphite was discovered. Local farmers are said to have used the dark, greasy substance to mark their sheep. Because it looked like lead, people assumed that it was a form of that metal, and the mistake survives in the English expression 'pencil lead', although pencils have never contained any.",
"Borrowdale graphite could be sawn directly into thin sticks, which were wrapped in string or pushed into wooden holders. The material quickly became valuable, and not only to artists: it was also used to line the moulds in which cannonballs were made. The mine was therefore guarded, and was sometimes flooded on purpose to prevent theft when enough graphite had been taken out.",
"Other countries had graphite too, but it was full of impurities and had to be crushed into powder before it could be cleaned. The difficulty was turning that powder back into something solid. Manufacturers in Germany tried mixing it with sulphur, but the results were poor. The breakthrough came in France in the 1790s, when war had cut off the supply of English graphite. Nicolas-Jacques Conté, an officer in the French army, mixed powdered graphite with clay and baked the mixture in a kiln.",
"Conté's method did more than replace a missing import. By changing the proportion of clay, he could control how hard or soft the pencil was: the more clay, the harder the point and the paler the line. This is still the basis of the grading system printed on pencils today, where H stands for hard and B for black.",
"In the nineteenth century the centre of production shifted to the United States, where red cedar, a soft wood that does not splinter, was plentiful. Machines replaced hand work, and the price fell so far that a pencil became something to be used and thrown away. Attaching a rubber to the end was an American idea as well, patented in 1858, though European teachers disliked it, believing that children who could easily correct mistakes would make more of them."],
q:[
['tf','Pencils used to be made with lead.','FALSE',"В A: pencils have never contained any (lead) — свинца в них не было никогда."],
['tf','Graphite from Borrowdale had a military use.','TRUE',"В B: им покрывали формы для пушечных ядер (cannonballs) — это военное применение."],
['tf','The Borrowdale mine was the largest in Europe.','NOT GIVEN',"Сказано, что месторождение большое (large), но сравнения с Европой нет."],
['tf','German manufacturers were the first to mix graphite with clay.','FALSE',"В C: немцы смешивали с серой (sulphur), а с глиной — Конте во Франции."],
['tf','Conté became rich as a result of his invention.','NOT GIVEN',"О доходах Конте в тексте ничего нет."],
['gap','Local farmers used graphite to mark their ___.','sheep',"A: to mark their sheep."],
['gap','The mine was sometimes ___ to stop people stealing graphite.','flooded',"B: flooded on purpose to prevent theft. Stop stealing = prevent theft."],
['gap','A pencil that contains more clay has a ___ point.','harder',"D: the more clay, the harder the point."],
['gap','American makers used red ___, a wood that does not break into sharp pieces.','cedar',"E: red cedar… does not splinter. Splinter = break into sharp pieces."],
['mc','Why did European teachers object to pencils with rubbers?',['They were too expensive for pupils.','They thought pupils would become less careful.','They believed the rubbers damaged paper.','They preferred products made in Europe.'],1,"E: дети, которым легко исправлять, будут ошибаться чаще — то есть станут менее внимательными."]]},
{id:'r2',t:'What Sleep Does for Memory',h:['Why the brain cannot learn all day','A useful but limited short rest','Two jobs for two kinds of sleep','An old view of sleep overturned','How to study more effectively','The dangers of sleeping too long','Why dreams are hard to remember'],p:[
"For centuries sleep was regarded as a kind of absence, a time when the brain simply switched off. That view began to change in the 1950s, when researchers recording electrical activity in sleeping volunteers noticed that at certain points in the night the brain was almost as active as when awake. Sleep, it turned out, was not a single state but a sequence of stages that repeats roughly every ninety minutes.",
"These stages appear to do different work. During deep, slow-wave sleep, which dominates the first half of the night, the brain seems to replay recent experiences and move them from temporary storage into more permanent networks. This is especially important for facts and events. Rapid eye movement, or REM, sleep is concentrated towards morning and has been linked with emotional memories and with connecting new ideas to old ones. Someone who sets an early alarm may therefore lose mostly REM sleep.",
"Sleep matters before learning as well as after it. The structure that holds new memories for a short time, the hippocampus, has a limited capacity. After a long day awake, its ability to take in fresh information falls, rather like an inbox that is too full to accept new messages. People who miss a night of sleep perform noticeably worse when asked to memorise lists the following day, even if they insist that they feel fine.",
"Can a nap help? Studies suggest that it can. A nap of about twenty minutes improves alertness, while a longer one that includes deep sleep may strengthen what has just been learned. However, long naps often leave people feeling confused for a while after waking, and those taken late in the afternoon can make it difficult to fall asleep at night. A nap is a supplement to a good night, not a replacement.",
"For students the practical message is clear, if unwelcome. Staying up all night before an examination may feel productive, but it damages both the storage of what was studied and the ability to think the next day. Dividing the same number of hours over several days, with a night of sleep between sessions, produces far better results, and costs nothing."],
q:[
['head','A',3,"A: раньше считали, что мозг просто выключается, — старый взгляд опровергнут."],
['head','B',2,"B: глубокий сон и REM выполняют разную работу (different work)."],
['head','C',0,"C: у гиппокампа ограниченная ёмкость, к вечеру он «полон»."],
['head','D',1,"D: дневной сон полезен, но не заменяет ночной."],
['head','E',4,"E: совет студентам — делить занятия на несколько дней."],
['tf','Each cycle of sleep stages lasts about an hour and a half.','TRUE',"A: repeats roughly every ninety minutes."],
['tf','People always notice when lack of sleep affects their memory.','FALSE',"C: результаты хуже, even if they insist that they feel fine."],
['tf','Older people need fewer REM periods than younger people.','NOT GIVEN',"Про возраст в тексте ничего нет."],
['gap','Waking up early mainly reduces the amount of ___ sleep a person gets.','REM',"B: an early alarm… lose mostly REM sleep."],
['gap','The writer compares a tired hippocampus to a full ___.','inbox',"C: like an inbox that is too full."]]},
{id:'r3',mock:1,t:'Trees in the City',p:[
"On a summer afternoon, the centre of a large city can be several degrees warmer than the countryside around it. Dark roofs and asphalt absorb sunlight during the day and release it slowly at night, while engines and air conditioners add heat of their own. This effect, known as the urban heat island, is more than a matter of comfort: during heatwaves it raises the number of deaths, particularly among the elderly.",
"Trees are among the simplest answers. They cool the air in two ways. Their shade prevents surfaces from heating up in the first place, and water evaporating from their leaves takes heat out of the surrounding air, much as sweat cools the skin. Streets with a dense canopy can feel dramatically cooler than bare streets nearby. Trees also catch rain, which reduces the pressure on drains in a storm, and trap some of the dust produced by traffic.",
"Yet city life is hard on trees. Their roots need air and water, but the soil beneath pavements is pressed so tightly that neither can get through. Salt spread on icy roads, careless drivers and underground cables all take their toll. Many newly planted street trees die within their first few years, long before they are large enough to provide real benefits. Planting programmes that announce impressive totals but set aside nothing for watering are therefore largely a waste of money.",
"The choice of species matters as well. In the past, planners often filled whole districts with a single attractive tree. When Dutch elm disease spread through Europe and North America in the twentieth century, streets lined with elms lost almost all their shade within a few years. Most experts now recommend a mixture, so that no single disease can destroy everything. They also advise choosing trees suited to the climate expected in fifty years rather than that of today.",
"There is finally the question of who benefits. In many cities wealthy neighbourhoods have far more trees than poor ones, where housing is dense and there is little public land. Some councils have begun to use satellite images to identify the hottest streets and plant there first. Residents are not always grateful: some worry about fallen leaves, blocked light or rising rents. Projects tend to succeed when local people help to choose the trees and agree to look after them."],
q:[
['para','an example of a disease that affected many city trees','D',"D: Dutch elm disease."],
['para','a comparison between a tree and the human body','B',"B: much as sweat cools the skin."],
['para','a reference to unequal distribution of trees','E',"E: в богатых районах деревьев намного больше."],
['para','reasons why cities are hotter than rural areas','A',"A: крыши, асфальт, двигатели, кондиционеры."],
['para','a criticism of some tree-planting schemes','C',"C: largely a waste of money."],
['gap','Cities release heat slowly at ___.','night',"A: release it slowly at night."],
['gap','Trees reduce the load on ___ when it rains heavily.','drains',"B: reduces the pressure on drains in a storm."],
['gap','Street trees can be harmed by ___ used on roads in winter.','salt',"C: Salt spread on icy roads."],
['gap','Some councils find the hottest streets with the help of ___ images.','satellite',"E: use satellite images."],
['mc','What do experts advise when choosing species?',['planting the most attractive tree everywhere','using only trees that are native to the area','thinking about future weather conditions','copying what was done in the twentieth century'],2,"D: climate expected in fifty years. Про native в тексте не сказано — ловушка."]]},
{id:'r4',mock:1,t:'The Return of the Sail',p:[
"Around four fifths of the goods traded between countries travel by sea, and almost all of the ships that carry them burn oil. Shipping is efficient for the weight it moves, but its total emissions are roughly comparable with those of a large industrial nation. As rules on pollution tighten and fuel prices remain unpredictable, engineers are returning to a source of power that the industry abandoned more than a century ago: the wind.",
"The new sails look little like the old ones. Some are rigid wings made of steel and glass fibre that stand on the deck and turn automatically to the best angle. Others are giant kites that fly ahead of the ship, where the wind is stronger and steadier. A third design, the rotor, is a tall spinning cylinder. Air moves faster on one side of it than on the other, and the difference in pressure pushes the vessel forward. The principle was demonstrated in the 1920s by the German engineer Anton Flettner, but cheap oil made his ships uneconomic.",
"None of these devices is expected to replace engines altogether. Companies that have fitted them generally report fuel savings of between five and twenty per cent, depending on the route and the season. The figure may sound modest, but fuel is often the largest single cost of running a ship, and equipment of this kind can be added to existing vessels. That is important, because a cargo ship normally remains in service for twenty-five years or more.",
"There are obstacles. Sails take up space on deck and may get in the way of cranes, which makes them more suitable for tankers than for ships carrying containers. Tall structures cannot pass under certain bridges unless they fold. Crews need training, and ports are not always prepared. Perhaps the greatest difficulty is financial. The owner of a ship usually pays for new equipment, while the company that hires it pays for the fuel, so the one who invests is not the one who saves.",
"Weather forecasting may prove as important as the sails themselves. Modern software can compare thousands of possible routes and recommend a slightly longer one with more favourable winds. For the sailors of the nineteenth century this was a matter of experience and luck. For their successors it is a calculation, and one that could make the oldest form of ocean transport an essential part of the newest."],
q:[
['tf','The emissions from shipping are similar to those of a big industrial country.','TRUE',"A: roughly comparable with those of a large industrial nation."],
['tf','Kites make use of stronger winds than those near the deck.','TRUE',"B: where the wind is stronger and steadier."],
['tf','Flettner lost all his money because of his rotor ships.','NOT GIVEN',"Сказано, что корабли были невыгодны, но о его состоянии — ничего."],
['tf','Wind devices can be installed on ships that are already in use.','TRUE',"C: can be added to existing vessels."],
['tf','Most shipping companies plan to stop using engines within 25 years.','FALSE',"C: None… expected to replace engines altogether. 25 лет — срок службы судна."],
['gap','A rotor works because of a difference in air ___.','pressure',"B: the difference in pressure pushes the vessel."],
['gap','Sails can interfere with the ___ used for loading.','cranes',"D: may get in the way of cranes."],
['gap','Some sails have to ___ so that ships can go under bridges.','fold',"D: cannot pass under certain bridges unless they fold."],
['mc','What is the main financial problem described?',['Fuel has become too cheap to save.','The person who pays for sails does not get the savings.','Banks refuse to lend money for old ships.','Training crews costs more than the equipment.'],1,"D: the one who invests is not the one who saves."],
['mc','What does the writer say about modern route software?',['It always chooses the shortest route.','It has made sailors unnecessary.','It may suggest a longer journey.','It was invented in the nineteenth century.'],2,"E: recommend a slightly longer one with more favourable winds."]]},
{id:'r5',mock:1,t:'The Secret of Roman Concrete',h:['A material that repairs itself','The environmental cost of a modern product','Ancient buildings that still stand','Why the Romans stopped building','An ingredient from volcanoes','Reasons for caution','The high price of Roman labour'],p:[
"The dome of the Pantheon in Rome, completed in the second century, is still the largest in the world made of concrete without steel supports. Roman harbours have spent two thousand years in salt water and remain solid. Modern marine concrete, by contrast, often begins to crumble within decades. Engineers have long wondered how a civilisation without chemistry laboratories managed to produce something so durable.",
"Part of the answer lies in the ground around the Bay of Naples. Roman builders mixed lime with volcanic ash, which reacts with water to form a strong, stable material. The writer Vitruvius praised the ash for its remarkable ability to harden even under the sea, and it was shipped to building sites all around the Mediterranean. When seawater passed through the finished concrete, it helped new minerals to grow in the gaps, so that harbour walls actually became stronger with age.",
"A more recent discovery concerns the small white lumps found throughout Roman concrete. These were once dismissed as a sign of careless mixing. It now seems likely that they were the result of adding lime in a very hot, reactive form. When a crack appears and water enters, the lumps dissolve and the calcium they contain hardens again, filling the crack before it can spread. In laboratory tests, samples made in this way closed small cracks within a few weeks.",
"The subject is of more than historical interest. The production of cement, the key ingredient of modern concrete, is responsible for around eight per cent of the carbon dioxide released by human activity. Much of this comes not from burning fuel but from the chemical process itself, so it cannot be removed simply by switching to clean energy. A concrete that lasted several times longer would need to be replaced less often.",
"It would be a mistake, however, to imagine that Roman recipes could simply be copied. Their concrete gained strength slowly, whereas modern builders expect to remove supports after a few days. It was also weak when pulled or bent, which is why the Romans relied on arches and domes, and it would not suit a skyscraper. We should remember, too, that we see only the Roman structures that survived; the badly built ones disappeared long ago."],
q:[
['head','A',2,"A: Пантеон и гавани стоят две тысячи лет."],
['head','B',4,"B: вулканический пепел из-под Неаполя."],
['head','C',0,"C: белые включения закрывают трещины — материал чинит себя сам."],
['head','D',1,"D: цемент даёт около 8% CO2."],
['head','E',5,"E: It would be a mistake to imagine… — причины для осторожности."],
['tf','Seawater weakened the walls of Roman harbours over time.','FALSE',"B: стены, наоборот, became stronger with age."],
['tf','The white lumps were once thought to show poor workmanship.','TRUE',"C: dismissed as a sign of careless mixing."],
['tf','Using clean energy would remove all emissions from cement production.','FALSE',"D: большая часть выбросов — от самой химической реакции."],
['gap','Vitruvius admired the ash because it could ___ under water.','harden',"B: ability to harden even under the sea."],
['gap','Roman concrete gained its strength too ___ for modern building methods.','slowly',"E: gained strength slowly, whereas modern builders expect…"]]},
{id:'r6',mock:1,t:'When a Language Falls Silent',p:[
"About seven thousand languages are spoken in the world today, but they are very unevenly shared. A few dozen are used by more than half of humanity, while thousands have fewer than ten thousand speakers each. Linguists fear that a large proportion of these smaller languages, perhaps as many as half, will no longer be spoken by the end of the century.",
"Languages have always disappeared, sometimes because a whole community was destroyed by war or disease. Today the process is usually quieter. Parents who speak a local language decide to raise their children in a national one because it promises better schools and jobs. The grandparents still speak the old language, the parents understand it, and the children know only a few words. In this way a language can be lost in three generations without anyone having chosen to abandon it.",
"Does it matter? Some argue that fewer languages would make communication easier and that people should be free to choose. Few linguists would deny the second point. They reply, however, that the choice is rarely a free one when a language is absent from schools, courts and television. They also point out that languages hold knowledge which may not be written down anywhere else, such as the names and uses of local plants. Besides, speaking a national language does not require giving up another: most people in the world manage with two or more.",
"Decline can sometimes be reversed. Hebrew, for centuries used mainly in religion and writing, became the everyday language of millions. In New Zealand, where the number of children speaking Māori had fallen sharply, 'language nests' were set up in the 1980s: pre-schools in which older speakers looked after small children entirely in Māori. The idea was later adopted in Hawaii and elsewhere. Wales has shown what can be done by making a language a normal part of schooling and public life.",
"Technology cuts both ways. Films and games in a handful of major languages reach every village that has a telephone signal. Yet the same telephone can record the last fluent speakers, and allows scattered families to practise together. Recordings alone, though, do not keep a language alive. As one saying among teachers goes, a language is not saved in an archive but in a kitchen: it survives where children hear it every day and have a reason to answer."],
q:[
['para','a method of teaching that was copied in other places','D',"D: language nests → adopted in Hawaii and elsewhere."],
['para','a description of how a language is lost within a family','B',"B: бабушки говорят, родители понимают, дети знают пару слов."],
['para','an argument in favour of having fewer languages','C',"C: Some argue that fewer languages would make communication easier."],
['para','a prediction about the future','A',"A: will no longer be spoken by the end of the century."],
['tf','Today most languages disappear because of war.','FALSE',"B: война и болезни — в прошлом, today the process is usually quieter."],
['tf','Parents usually stop using a local language for practical reasons.','TRUE',"B: better schools and jobs."],
['tf','Māori is now spoken by more people than Welsh.','NOT GIVEN',"Сравнения числа говорящих нет."],
['gap','Languages may contain unique information about local ___.','plants',"C: names and uses of local plants."],
['gap','In language nests, children were cared for by ___ speakers.','older',"D: older speakers looked after small children."],
['mc',"What does the writer mean by 'not in an archive but in a kitchen'?",['Recordings of languages are often lost.','Languages survive through daily use at home.','Teachers should give lessons about food.','Old speakers dislike being recorded.'],1,"E: язык живёт там, где дети слышат его каждый день."]]}
];
// Аудирование: [голос, реплика]. f/m — женский и мужской голос, f2/m2 — второй
const IE_LIST=[
{id:'l1',mock:1,part:1,t:'Renting a Flat',d:'разговор по телефону, заполняешь анкету',s:[
['f','Good morning, Parkside Lettings. How can I help you?'],
['m',"Hello. I'm looking for a flat to rent, and I saw one on your website, the one on Mill Road."],
['f','Yes, that one is still available. Let me take some details first. What is your name?'],
['m',"It's Daniel Hartley. That's H, A, R, T, L, E, Y."],
['f','Thank you. And a phone number?'],
['m',"It's 0 7 7 0 0, 9 4 2, 1 6 5. Sorry, I mean 1 5 6 at the end."],
['f','So that ends in 1 5 6. Fine. And what do you do, Daniel?'],
['m',"I was a student until last month. Now I'm working as a nurse at the city hospital."],
['f','Lovely. When would you like to move in?'],
['m','I was hoping for the first of September, but my contract here ends later, so it has to be the fourteenth of September.'],
['f','The fourteenth. That should be possible. Now, about the flat. It has one bedroom, and the rent is seven hundred and fifty pounds a month.'],
['m','Does that include the bills?'],
['f',"It includes water, but not electricity. And you'd pay for the internet yourself."],
['m','I see. Is there any furniture?'],
['f',"There's a bed, a sofa and a cooker. The only thing missing is a desk, so you'd need to bring your own."],
['m',"That's fine. I've got a car. Is there anywhere to park?"],
['f',"There isn't a garage, I'm afraid, but you can park behind the building. You need a permit, which costs forty pounds a year."],
['m','Good. And could I come and see the flat this week?'],
['f',"We're busy on Wednesday. How about Thursday at half past five?"],
['m','Thursday is perfect. Where shall we meet?'],
['f',"Outside the building. It's opposite the library, so you can't miss it."],
['m','Great. Thank you very much.']],
q:[
['gap','Surname: ___','Hartley',"По буквам: H-A-R-T-L-E-Y."],
['gap','Phone: 07700 942 ___','156',"Сначала 165, потом исправился: 156. Классическая ловушка Part 1."],
['gap','Job: ___','nurse',"Был студентом, теперь nurse."],
['gap','Moving date: ___ September','14|14th|fourteenth|the 14th',"Хотел 1-го, но it has to be the fourteenth."],
['gap','Rent per month: £ ___','750|seven hundred and fifty',"seven hundred and fifty pounds."],
['gap','Bill included in the rent: ___','water',"It includes water, but not electricity."],
['gap','Furniture the tenant must bring: a ___','desk',"The only thing missing is a desk."],
['gap','Cost of parking permit: £ ___ a year','40|forty',"forty pounds a year."],
['gap','Viewing day: ___','Thursday',"Среда занята, договорились на Thursday."],
['gap','Meeting place: opposite the ___','library',"It's opposite the library."]]},
{id:'l2',mock:1,part:2,t:'A New Community Centre',d:'монолог: экскурсия по центру',s:[
['f',"Hello everyone, and welcome to the new Riverside Community Centre. My name is Helen, and I'm the manager. Before you look around, I'd like to tell you a little about the building and what you can do here."],
['f',"Some of you may remember this place as a factory. It closed in 1998, and for years people talked about turning it into flats. In the end the council bought it, and most of the money for the repairs came from a lottery grant, not from local taxes, as some newspapers wrote."],
['f',"Now, where is everything? We are standing in the entrance hall. The café is straight ahead of you, and it's open to everyone, not only to members. On your left is the sports hall. The art studio is upstairs, because the light is better there. And if you go through the café you will come to our garden, which was designed by pupils from the local school."],
['f',"We run more than thirty classes a week. The most popular at the moment is not yoga, as we expected, but cooking. There is already a waiting list, so please sign up early. If you have small children, you might like our music group on Tuesday mornings. Parents have to stay with their children during that class."],
['f',"Let me say something about prices. An adult membership costs twenty-five pounds a month. Students pay half of that, and for people over sixty-five it's free. You can pay online or at reception, but please note that we don't accept cash."],
['f',"Finally, we need volunteers. We have plenty of people to help in the garden, but we are short of drivers, who bring older visitors to the centre on Friday afternoons. If you can spare two hours a month, please speak to me. No experience is necessary, but you do need to attend a short training session."],
['f',"That's all from me. Enjoy your visit, and don't forget to try the cakes!"]],
q:[
['mc','What was the building in the past?',['a block of flats','a factory','a school'],1,"remember this place as a factory. Квартиры только обсуждали."],
['mc','Most of the money for repairs came from',['local taxes','a newspaper','a lottery grant'],2,"came from a lottery grant, not from local taxes."],
['mc','Where is the art studio?',['upstairs','next to the sports hall','behind the café'],0,"The art studio is upstairs. За кафе — сад."],
['mc','The garden was designed by',['professional gardeners','school pupils','volunteers'],1,"designed by pupils from the local school."],
['mc','Which class is the most popular now?',['yoga','music','cooking'],2,"not yoga, as we expected, but cooking."],
['gap','The music group meets on ___ mornings.','Tuesday|Tuesdays',"our music group on Tuesday mornings."],
['gap','Adult membership: £ ___ a month','25|twenty-five|twenty five',"twenty-five pounds a month."],
['gap','Membership is ___ for people over 65.','free',"for people over sixty-five it's free."],
['gap','The centre does not accept ___.','cash',"we don't accept cash."],
['gap','The centre needs more ___ to help on Fridays.','drivers',"we are short of drivers. Short of = need more."]]},
{id:'l3',mock:1,part:3,t:'Planning a Research Project',d:'студенты и преподаватель обсуждают проект',s:[
['m2','Come in, Anna, Tom. So, how is your project on food waste going?'],
['f',"Quite well, Doctor Reed. We've chosen our topic. We want to find out how much food is thrown away in the university canteen."],
['m2','Good. Why the canteen, and not student homes?'],
['m',"At first we thought about homes, because that's where most waste happens. But people aren't always honest about what they throw away. In the canteen we can actually measure it."],
['m2',"That's a sensible reason. And how will you collect the data?"],
['f','We planned to use a questionnaire, but Tom thinks we should weigh the waste.'],
['m',"Yes. We'll weigh what is left on the plates every day for two weeks."],
['m2','I agree with Tom. But two weeks may not be enough, because the menu changes. I would suggest four.'],
['f',"Four weeks? That's a lot of work, but all right. We can divide the days between us."],
['m2',"Have you read the article by Morris that I recommended?"],
['f','I have. I found it useful, although it was rather old. The figures were from 2009.'],
['m','I thought the biggest problem was that he only studied one school. You can\'t say much about the whole country from that.'],
['f',"That's true. I hadn't thought of that."],
['m2','Good, put that in your literature review. Now, what do you expect to find?'],
['m','I think the main reason for waste will be the size of the portions. People simply get too much.'],
['f',"I'm not so sure. I think it's the price. When food is cheap, people don't value it."],
['m2',"Well, your results will show who is right. What about problems? Is there anything you're worried about?"],
['f',"The kitchen staff. They're very busy, and they may not want us there."],
['m2',"Then speak to the manager before you begin, and explain that you won't slow them down. Write an email first, and then visit in person."],
['m',"We'll do that this week. And when do you need our first draft?"],
['m2',"The final report is due on the twentieth of May, but I'd like to see a draft by the end of April. And please include some photographs. Last year's reports had too many tables, and nobody enjoyed reading them."],
['f','Photographs. Good idea. Thank you, Doctor Reed.']],
q:[
['mc','Why did the students choose the canteen?',['Most food is wasted there.','They can measure the waste there.','It is close to their homes.'],1,"In the canteen we can actually measure it. Больше всего отходов как раз дома."],
['mc','How will they collect data?',['by using a questionnaire','by interviewing staff','by weighing leftover food'],2,"We'll weigh what is left on the plates. Анкету отклонили."],
['mc','What does Tom criticise about the article by Morris?',['It is too old.','It is based on one school only.','It is difficult to read.'],1,"Это говорит Том. Что статья старая — сказала Анна."],
['mc','What does Anna think is the main cause of waste?',['large portions','low prices','poor quality'],1,"Анна: I think it's the price… cheap. Порции — мнение Тома."],
['mc','What is Anna worried about?',['the reaction of the kitchen staff','the length of the report','the cost of the equipment'],0,"The kitchen staff… may not want us there."],
['gap','The study will last ___ weeks.','4|four',"Хотели две, преподаватель предложил four, Анна согласилась."],
['gap','Before starting, the students should speak to the ___.','manager',"speak to the manager before you begin."],
['gap','They should first contact this person by ___.','email|e-mail',"Write an email first."],
['gap','A draft is needed by the end of ___.','April',"Итоговый отчёт — 20 мая, а черновик — by the end of April."],
['gap','The report should contain some ___.','photographs|photos|pictures',"please include some photographs."]]},
{id:'l4',mock:1,part:4,t:'Birds and City Noise',d:'лекция',s:[
['m',"Good afternoon. Today I'm going to talk about how birds have adapted to life in noisy cities. Birds sing for two main reasons: to attract a partner, and to defend their territory. If other birds can't hear the song, it's useless. So traffic noise is a serious problem for them."],
['m',"What can a bird do about it? The first solution is to change the sound itself. Traffic produces mostly low sounds. Studies in several European cities have found that great tits living near busy roads sing at a higher pitch than those living in forests. Their songs are also shorter and faster."],
['m',"The second solution is to sing more loudly. Nightingales in Berlin have been found to sing louder on weekdays than at weekends, when there are fewer cars. This takes energy, of course, and a loud bird may also be noticed by cats."],
['m',"The third solution is to change the time. In some cities, robins sing at night. For many years people believed that street lights were the cause. However, researchers in the English city of Sheffield showed that noise during the day was a better explanation. The robins sang at night in places that were noisy during the day, because night was the only quiet time."],
['m',"Now, not every species can adapt in these ways. Birds with naturally low voices, such as cuckoos, find it difficult to change. These species tend to leave the city. As a result, cities around the world are beginning to have the same small group of birds, and we are losing variety."],
['m',"There was an interesting natural experiment in the spring of 2020, when the streets of many cities suddenly became quiet. In San Francisco, scientists compared recordings of sparrows with older ones. The birds had begun to sing more softly, and yet their songs travelled further. In other words, they recovered quickly once the noise had gone."],
['m',"So what can we do? Building walls beside roads is expensive, and it only helps in a small area. Planting thick hedges is cheaper and provides food as well. But the most effective step is simply to reduce speed limits, because slower traffic is quieter. And that, I should add, is good for people too. Next week we'll look at the effects of artificial light."]],
q:[
['gap','Birds sing to find a partner and to defend their ___.','territory',"to defend their territory."],
['gap','Birds near busy roads sing at a higher ___.','pitch',"sing at a higher pitch."],
['gap','In Berlin, nightingales are quieter at ___.','weekends|the weekend|the weekends|weekend',"louder on weekdays than at weekends."],
['gap','A loud bird may attract the attention of ___.','cats',"may also be noticed by cats."],
['gap','People used to think that robins sang at night because of street ___.','lights|lighting',"street lights were the cause."],
['gap','Birds with ___ voices often leave the city.','low',"Birds with naturally low voices… leave the city."],
['gap','Cities are losing their ___ of birds.','variety',"we are losing variety."],
['gap','In 2020, sparrows in San Francisco sang more ___.','softly|quietly',"had begun to sing more softly."],
['gap','Planting hedges is cheaper than walls and gives birds ___.','food',"provides food as well."],
['gap','The best solution is to reduce ___ limits.','speed',"reduce speed limits."]]},
{id:'l5',part:1,t:'Booking a Language Course',d:'разговор на ресепшене школы',s:[
['f','Hello, City Language School. Can I help you?'],
['m',"Yes, please. I'd like to book an evening course in Spanish."],
['f','Certainly. Have you studied Spanish before?'],
['m','A little, at school, but that was fifteen years ago. I think I should start with the beginners.'],
['f','No problem. The beginners\' class is on Mondays and Wednesdays.'],
['m',"Oh, I can't do Mondays. Is there anything else?"],
['f','There is another group on Tuesdays and Thursdays, from half past six to eight.'],
['m','Half past six is fine. I finish work at five.'],
['f','Good. The course lasts ten weeks and starts on the third of October.'],
['m','And how much is it?'],
['f',"It's normally two hundred and twenty pounds, but if you book before the end of this month, it's one hundred and ninety."],
['m',"Then I'll book now. Is the book included?"],
['f',"The textbook is included, but you'll need to buy a dictionary."],
['m','All right. How many students are there in a group?'],
['f',"The maximum is twelve, but usually there are about nine. Could I have your name, please?"],
['m',"Yes, it's Peter Whelan. W, H, E, L, A, N."],
['f','Thank you. And your email address?'],
['m',"It's peter dot w at fastmail dot com."],
['f','Lovely. And how did you hear about us?'],
['m','From a colleague. She did an Italian course here last year.'],
['f',"That's nice to hear. Your classes will be in room fourteen, on the second floor. Please bring some photo identification on the first day, a passport, for example."],
['m','I will. Thank you very much.']],
q:[
['gap','Language: ___','Spanish',"an evening course in Spanish. Итальянский учила коллега."],
['gap','Days: ___ and Thursday','Tuesday|Tuesdays',"Понедельник не подошёл → Tuesdays and Thursdays."],
['gap','Start time: ___ p.m.','6.30|6:30|half past six|630|18:30|six thirty',"half past six."],
['gap','Length of course: ___ weeks','10|ten',"The course lasts ten weeks."],
['gap','Start date: 3rd ___','October',"the third of October."],
['gap','Price he will pay: £ ___','190|one hundred and ninety',"Обычно 220, но при брони сейчас — 190."],
['gap','He needs to buy a ___.','dictionary',"Учебник входит, а dictionary — нет."],
['gap','Surname: ___','Whelan',"W-H-E-L-A-N."],
['gap','He heard about the school from a ___.','colleague',"From a colleague."],
['gap','Room number: ___','14|fourteen',"room fourteen, on the second floor."]]},
{id:'l6',part:4,t:'How the Bicycle Changed Society',d:'лекция',s:[
['f',"Today's lecture is about an invention that changed society far more than people expected: the bicycle. Its ancestor appeared in Germany in 1817. It had two wheels but no pedals, so riders had to push themselves along with their feet. It was an expensive toy for rich young men."],
['f',"In the 1870s came the famous machine with a huge front wheel. A bigger wheel meant a higher speed, but the rider sat very high, and falls were common and often serious. It's no surprise that the next design, in which both wheels were the same size, was called the safety bicycle. It was driven by a chain, and it looked very much like the bicycles we ride today."],
['f',"The last step came from Scotland. In 1888 John Dunlop, who was a vet by profession, made an air-filled tyre for his son's tricycle. Suddenly riding became comfortable, and by the middle of the 1890s there was a real bicycle boom."],
['f',"What were the effects on society? First, the bicycle gave ordinary workers mobility. They could live further from the factory, where rents were lower. Researchers have also noticed that people began to marry partners from more distant villages."],
['f',"Second, it was important for women. The bicycle allowed them to travel alone, and it changed their clothes, because long, heavy skirts were dangerous on a bicycle. Some doctors warned that cycling would damage women's health, but these warnings were largely ignored."],
['f',"Third, and this is often forgotten, cyclists were the first to demand better roads. They formed clubs and wrote to politicians long before there were many cars. When cars arrived, the good roads were ready for them."],
['f',"And the bicycle prepared the way for other machines. The Wright brothers, who built the first successful aeroplane, owned a bicycle shop, and they used its tools and its profits for their experiments."],
['f',"In the twentieth century the car pushed the bicycle aside in many countries. But in the Netherlands, protests in the 1970s about the number of children killed in accidents led to separate paths for cyclists. Today many other cities are copying the Dutch model, mainly in order to improve the quality of the air."]],
q:[
['gap','The first machine, from 1817, had no ___.','pedals',"two wheels but no pedals."],
['gap','A larger front wheel allowed a higher ___.','speed',"A bigger wheel meant a higher speed."],
['gap','The safety bicycle was driven by a ___.','chain',"It was driven by a chain."],
['gap','Dunlop worked as a ___.','vet',"a vet by profession."],
['gap','Workers could live where ___ were lower.','rents',"where rents were lower."],
['gap','Women could not safely cycle in long ___.','skirts',"long, heavy skirts were dangerous."],
['gap','Cyclists were the first to ask for better ___.','roads',"the first to demand better roads."],
['gap','The Wright brothers owned a bicycle ___.','shop',"owned a bicycle shop."],
['gap','Dutch protests were about ___ who died in accidents.','children',"the number of children killed in accidents."],
['gap','Cities now build cycle paths mainly to improve ___ quality.','air',"to improve the quality of the air."]]}
];
// Письмо. Task 1 Academic: график; Task 1 General: письмо; Task 2: эссе
const IE_W1=[
{id:'a1',t:'Интернет по возрастам',ch:{y:'bar',u:'%',x:['16–24','25–44','45–64','65+'],s:[['2010',[88,82,61,24]],['2020',[99,98,91,67]]]},
q:'The bar chart below shows the percentage of people in four age groups who used the internet every day in one country in 2010 and 2020.',
m:"The bar chart compares the proportion of people in four age groups who went online daily in one country in 2010 and 2020.\n\nOverall, daily internet use rose in every age group over the period. Younger people were the most frequent users in both years, but the gap between the generations became much smaller.\n\nIn 2010, 88% of people aged 16–24 and 82% of those aged 25–44 used the internet every day. The figure for the 45–64 group was considerably lower, at 61%, while only about a quarter of people over 65 did so.\n\nBy 2020, daily use was almost universal among the two younger groups, at 99% and 98% respectively. The proportion of 45–64-year-olds climbed by 30 percentage points to 91%. The most dramatic change, however, was seen among the oldest group, whose figure nearly tripled, from 24% to 67%. Despite this growth, they remained the least likely to be online every day."},
{id:'a2',t:'Как ездят на работу',ch:{y:'line',u:'%',x:['1990','2000','2010','2020'],s:[['Car',[42,55,58,47]],['Bus',[38,27,20,18]],['Bicycle',[6,5,9,21]]]},
q:'The line graph below shows the percentage of workers in one city who travelled to work by car, bus and bicycle between 1990 and 2020.',
m:"The line graph illustrates how the share of commuters using three forms of transport changed in one city between 1990 and 2020.\n\nOverall, the car was the most popular choice throughout the period, although its share began to fall after 2010. Bus travel declined steadily, whereas cycling became far more common in the final decade.\n\nIn 1990, 42% of workers drove to work, only slightly more than the 38% who took the bus. Over the next twenty years car use increased to a peak of 58%, before dropping to 47% in 2020. The proportion of bus passengers, by contrast, fell in every decade and stood at just 18% at the end of the period, less than half the original figure.\n\nCycling followed a different pattern. It remained below 10% until 2010, but then more than doubled to 21%, overtaking the bus for the first time and becoming the second most common way to travel."},
{id:'a3',t:'На что уходят деньги',ch:{y:'table',u:'%',x:['Food','Housing','Transport','Leisure'],s:[['Norway',[12,31,15,12]],['Spain',[16,27,12,7]],['Turkey',[26,24,17,3]]]},
q:'The table below shows the percentage of household income spent on four categories in three countries in 2019. The figures are invented for practice.'},
{id:'a4',t:'Посетители музеев',ch:{y:'line',u:'тыс.',x:['Jan','Mar','May','Jul','Sep','Nov'],s:[['History Museum',[20,28,45,70,40,22]],['Science Museum',[50,52,48,30,55,58]]]},
q:'The line graph below shows the number of visitors (in thousands) to two museums over one year.'}
];
const IE_WG=[
{id:'g1',t:'Жалоба: сломанный товар',q:'You bought a piece of equipment online, but it stopped working after a week. Write a letter to the company. In your letter: describe the equipment and the problem; explain how you have been affected; say what you would like the company to do.',
m:"Dear Sir or Madam,\n\nI am writing to complain about a coffee machine which I bought from your website on 3 May. The order number is 44718.\n\nThe machine worked well for the first few days. However, last Friday it began to leak, and since then it has not switched on at all. I have followed the instructions in the manual carefully, but without success.\n\nThis has been extremely inconvenient, as I run a small office and bought the machine for our visitors. We have had to buy drinks from a café every day, which has cost us almost £40 so far.\n\nI would be grateful if you could send a replacement within the next week and arrange for the faulty machine to be collected at your expense. If this is not possible, I would like a full refund. I have attached a copy of the receipt and two photographs.\n\nI look forward to hearing from you.\n\nYours faithfully,\nAlex Morgan"},
{id:'g2',t:'Другу: приглашение',q:'A friend from another country is planning to visit your town. Write a letter to your friend. In your letter: say how you feel about the visit; suggest the best time to come and explain why; describe some things you could do together.'},
{id:'g3',t:'Начальнику: отпуск',q:'You want to take a month off work to do a course. Write a letter to your manager. In your letter: describe the course; explain how it will help you in your job; suggest how your work could be done while you are away.'},
{id:'g4',t:'В совет: шумная улица',q:'The street where you live has become very noisy at night. Write a letter to the local council. In your letter: describe the situation; explain how it affects residents; suggest what could be done.'}
];
const IE_W2=[
{id:'e1',y:'Мнение',q:'Some people believe that university education should be free for everyone. To what extent do you agree or disagree?',p:'За: таланты не теряются, выигрывает вся экономика. Против: платят и те, кто не учился; меньше денег на школы. Позиция: бесплатно для тех, кто не может заплатить.',
m:"In many countries a degree costs a great deal of money, and there are growing calls to abolish university fees altogether. While I agree that nobody should be prevented from studying by a lack of money, I do not believe that higher education needs to be free for everyone.\n\nThe main argument for free university is that it allows talented people from poor families to develop their abilities. When fees are high, some capable students decide not to apply because they are afraid of debt. Society then loses future doctors, teachers and engineers. Countries with low fees, such as Germany, show that a strong economy and affordable education can exist together.\n\nHowever, making university free for all has serious drawbacks. The money has to come from taxes, which are also paid by people who left school at eighteen and often earn less than graduates. It is hard to justify asking a shop assistant to pay for the education of a future lawyer. In addition, public budgets are limited, so funding every student might mean spending less on primary schools, where it arguably has a greater effect on children's lives.\n\nFor these reasons, I think support should be directed at those who need it. Students from low-income families could study without paying, while others could borrow the money and repay it only when their salary reaches a certain level. This would remove the barrier for poorer students without placing an unfair burden on taxpayers.\n\nIn conclusion, access to university should depend on ability rather than wealth, but this can be achieved through targeted help instead of free education for everyone."},
{id:'e2',y:'Две точки зрения',q:'Some people think that children should start learning a foreign language at primary school. Others believe it is better to wait until secondary school. Discuss both these views and give your own opinion.',p:'Рано: произношение, нет страха, больше лет. Позже: сначала родной язык, нехватка учителей. Мнение: рано, но через игру.'},
{id:'e3',y:'Проблема и решение',q:'In many cities traffic is becoming a serious problem. What are the causes of this problem, and what measures could be taken to solve it?',p:'Причины: дешёвые машины, слабый транспорт, жильё далеко от работы. Меры: платный въезд, автобусные полосы, удалённая работа.',
m:"Traffic jams have become a part of daily life in large cities, wasting people's time and polluting the air. This essay will examine the main causes of the problem and suggest some realistic solutions.\n\nThere are two principal reasons why roads are so crowded. The first is that many residents have no good alternative to the car. Where buses are slow, full or irregular, people naturally prefer to drive. The second is the way cities have grown. Because housing in the centre is expensive, families move to distant suburbs, while most offices remain in the middle. As a result, hundreds of thousands of people travel in the same direction at the same time.\n\nThe most important step is therefore to improve public transport. Separate bus lanes are relatively cheap, and they allow a single bus to carry as many passengers as dozens of cars. Once a reliable alternative exists, cities can charge drivers for entering the centre, as London and Stockholm do, and invest the income in trains and cycle paths. Employers also have a role to play. If staff could work from home two days a week or start at different times, the pressure at rush hour would fall without any new construction.\n\nBuilding more roads, on the other hand, rarely helps for long, since extra space tends to attract extra cars.\n\nIn conclusion, congestion is mainly the result of poor public transport and badly planned growth. Cities can reduce it by offering people a better way to travel and, only then, by making driving more expensive."},
{id:'e4',y:'Плюсы и минусы',q:'More and more people work from home instead of going to an office. Do the advantages of this development outweigh the disadvantages?',p:'Плюсы: время, деньги, семья. Минусы: одиночество, трудно отключиться, новички хуже учатся. Вывод: плюсы больше, если есть дни в офисе.'},
{id:'e5',y:'Мнение',q:'Social media has done more harm than good to the way people communicate. To what extent do you agree or disagree?',p:'Вред: поверхностно, сравнение с другими, фейки. Польза: связь с далёкими, сообщества. Важна не сеть, а привычки.'},
{id:'e6',y:'Два вопроса',q:'In some countries young people are leaving small towns and moving to large cities. Why is this happening? Is it a positive or negative development?',p:'Причины: работа, учёба, жизнь интереснее. Минус: города дорожают, в посёлках остаются старики. Плюс: возможности.'},
{id:'e7',y:'Две точки зрения',q:'Some people say that the best way to improve public health is to build more sports facilities. Others say that this would have little effect. Discuss both views and give your own opinion.',p:'За: доступность спорта. Против: ходят те, кто и так активен; важнее еда и врачи. Мнение: нужны обе меры.'},
{id:'e8',y:'Мнение',q:'Governments should spend money on protecting the environment rather than on exploring space. To what extent do you agree or disagree?',p:'За: климат — срочно. Против: спутники помогают следить за климатом. Позиция: приоритет Земле, но не ноль на космос.'},
{id:'e9',y:'Проблема и решение',q:'Many people today eat too much unhealthy food. Why is this the case, and what can be done about it?',p:'Причины: дёшево, быстро, реклама. Меры: налог на сахар, уроки кулинарии, понятные этикетки.'},
{id:'e10',y:'Плюсы и минусы',q:'Artificial intelligence is increasingly used in education. Do the advantages outweigh the disadvantages?',p:'Плюсы: личный темп, помощь в любое время. Минусы: списывание, меньше общения, ошибки ИИ.'}
];
// Речь: Part 1 — темы; Part 2 — карточка + вопросы Part 3
const IE_S1=[['Home town',['Where do you come from?','What do you like most about your home town?','Has it changed much since you were a child?','Would you like to live there in the future?']],
['Work or studies',['Do you work or are you a student?','Why did you choose this job or subject?','What do you find difficult about it?','What would you like to do in five years?']],
['Free time',['What do you usually do at weekends?','Do you prefer to spend your free time alone or with others?','Did you have a hobby as a child?','Is there a new activity you would like to try?']],
['Food',['What kind of food do you like?','Do you often cook at home?','Is there any food you disliked as a child?','Do people in your country eat out a lot?']],
['Phones and the internet',['How often do you use your phone?','What do you use it for most?','Have you ever tried to use it less?','Do you prefer calling or sending messages?']],
['Weather',['What is the weather like in your country?','Which season do you like best?','Does the weather affect your mood?','Would you like to live in a hotter place?']],
['Reading',['Do you like reading?','What did you read as a child?','Do you prefer paper books or electronic books?','Do you often read in English?']],
['Transport',['How do you usually travel around your town?','Do you enjoy long journeys?','Can you drive?','How could transport in your town be improved?']]];
const IE_S2=[
{id:'c1',t:'Describe a person who has helped you.',b:['who this person is','how you know this person','how he or she helped you'],e:'and explain why this help was important to you.',p3:['Why do some people find it difficult to ask for help?','Do you think people help each other less today than in the past?','Should schools teach children to help others? How?','Is it better to get help from family or from professionals?'],
m:"I'd like to talk about my former teacher, Mrs Novak, who taught me maths when I was about fourteen. At that time I was really struggling with the subject, and to be honest, I was close to giving up. One day she noticed that I hadn't finished a test, and instead of being angry, she asked me to stay behind for ten minutes. She explained the topic again in a completely different way, using football scores, because she knew I loved football. After that, we met once a week for about three months, and she never asked for any money. Gradually my marks improved, but what mattered more was that I stopped being afraid of making mistakes. Looking back, I think her help was important for two reasons. Firstly, without it I wouldn't have passed my exams. And secondly, she showed me that being patient with people can change their lives. I still send her a message every New Year."},
{id:'c2',t:'Describe a place you enjoyed visiting.',b:['where the place is','when you went there','what you did there'],e:'and explain why you enjoyed visiting it.',p3:['Why do people like to travel to other countries?','What problems can tourism cause?','How has the internet changed the way people travel?','Will people travel more or less in the future?']},
{id:'c3',t:'Describe something you have learned recently.',b:['what you learned','how you learned it','how difficult it was'],e:'and explain how it has been useful to you.',p3:['Is it easier to learn new things when you are young?','Can people learn everything they need online?','What skills will be important in the future?','Should employers pay for the training of their staff?']},
{id:'c4',t:'Describe a piece of technology that you find useful.',b:['what it is','when you got it','how often you use it'],e:'and explain why it is useful to you.',p3:['How has technology changed the way people work?','Do old people find technology more difficult? Why?','Are we too dependent on our phones?','Should children have limits on screen time?']},
{id:'c5',t:'Describe a difficult decision you made.',b:['what the decision was','when you made it','what options you had'],e:'and explain why it was difficult.',p3:['What decisions do young people have to make today?','Is it better to decide quickly or to think for a long time?','Should parents make decisions for their children?','How do leaders make good decisions?']},
{id:'c6',t:'Describe a film or a book that made an impression on you.',b:['what it was about','when you saw or read it','who you would recommend it to'],e:'and explain why it made an impression on you.',p3:['Why do people enjoy stories?','Are films better at teaching history than books?','Do you think cinemas will disappear?','Should governments support the film industry?']},
{id:'c7',t:'Describe a goal you would like to achieve.',b:['what the goal is','how long you have had it','what you need to do to achieve it'],e:'and explain why it is important to you.',p3:['Why do many people fail to achieve their goals?','Are personal goals more important than money?','How can schools help students to set goals?','Is competition good for people?']},
{id:'c8',t:'Describe a time when you were very busy.',b:['when it was','what you had to do','how you managed your time'],e:'and explain how you felt about it.',p3:['Why are people busier now than in the past?','How can employers reduce stress at work?','Is doing nothing sometimes useful?','Do people in cities live faster than people in villages?']}
];
// Лексика по темам: слово|перевод|пример
const IE_VOC=[
['env','Окружающая среда',`emissions|выбросы|Cars are responsible for a large share of emissions.
renewable|возобновляемый|The country gets most of its power from renewable sources.
sustainable|устойчивый, экологичный|We need a more sustainable way of farming.
habitat|среда обитания|Many animals are losing their natural habitat.
biodiversity|биоразнообразие|Rainforests are known for their biodiversity.
deforestation|вырубка лесов|Deforestation makes floods more likely.
dispose of|избавляться от|It is difficult to dispose of old batteries safely.
shortage|нехватка|The region suffers from a shortage of water.
threat|угроза|Plastic is a serious threat to sea life.
preserve|сохранять|We must preserve these forests for future generations.`],
['edu','Образование',`compulsory|обязательный|School is compulsory until the age of sixteen.
curriculum|учебная программа|Music should be part of the school curriculum.
tuition fees|плата за обучение|Many students cannot afford tuition fees.
acquire|приобретать (навык)|Children acquire languages more easily than adults.
literacy|грамотность|Computer literacy is essential in most jobs.
vocational|профессиональный (о курсах)|He chose a vocational course in cooking.
dropout rate|доля бросивших учёбу|The dropout rate is higher in poor areas.
assess|оценивать|Teachers assess students in different ways.
theoretical|теоретический|The course is too theoretical for beginners.
academic performance|успеваемость|Sleep affects academic performance.`],
['work','Работа и деньги',`employee|сотрудник|Every employee receives free training.
redundant|уволенный по сокращению|Two hundred workers were made redundant last year.
flexible|гибкий|She has flexible working hours.
income|доход|Families on a low income pay less tax.
workload|рабочая нагрузка|His workload has doubled since January.
promotion|повышение|She got a promotion after two years.
self-employed|работающий на себя|More young people are becoming self-employed.
job satisfaction|удовлетворённость работой|Job satisfaction matters more than money.
expenditure|расходы|Government expenditure on health has increased.
afford|позволить себе|Many people cannot afford a house in the city.`],
['health','Здоровье',`obesity|ожирение|Obesity is a growing problem among children.
sedentary|сидячий|A sedentary lifestyle leads to many diseases.
prevent|предотвращать|Regular exercise can prevent heart disease.
treatment|лечение|The treatment was successful.
nutritious|питательный|Beans are cheap and nutritious.
life expectancy|продолжительность жизни|Life expectancy has risen by ten years.
mental health|психическое здоровье|Long hours can damage your mental health.
balanced diet|сбалансированное питание|A balanced diet includes plenty of vegetables.
side effect|побочный эффект|Tiredness is a common side effect of this drug.
recover|выздоравливать|It took him a month to recover.`],
['tech','Технологии',`device|устройство|This device can measure your heart rate.
breakthrough|прорыв|The discovery was a major breakthrough.
obsolete|устаревший|Many phones become obsolete within three years.
access|доступ|Some villages still have no access to the internet.
privacy|частная жизнь|Social networks raise questions about privacy.
automation|автоматизация|Automation may replace some jobs in factories.
reliable|надёжный|We need a more reliable source of data.
innovation|инновация|The company invests heavily in innovation.
rely on|полагаться на|People rely on their phones for everything.
artificial|искусственный|Artificial light can affect our sleep.`],
['city','Город и транспорт',`infrastructure|инфраструктура|The city needs to improve its infrastructure.
congestion|пробки|The new bridge has reduced congestion.
commute|ездить на работу|Thousands of people commute to the capital every day.
suburb|пригород|They moved to a quiet suburb near the river.
overcrowded|переполненный|Trains are often overcrowded in the morning.
affordable|доступный по цене|There is not enough affordable housing.
pedestrian|пешеход|A pedestrian was injured in the accident.
rush hour|час пик|Avoid driving during the rush hour.
facilities|удобства, объекты|The town has excellent sports facilities.
urban|городской|Urban areas are growing quickly.`],
['soc','Общество и преступность',`inequality|неравенство|Inequality has grown in many countries.
ageing population|стареющее население|An ageing population needs more doctors.
poverty|бедность|Millions of people have escaped poverty.
crime rate|уровень преступности|The crime rate has fallen since 2010.
offender|правонарушитель|A young offender needs support, not only prison.
deter|удерживать, отпугивать|Cameras may deter people from stealing.
community|сообщество, община|The whole community helped to clean the beach.
tradition|традиция|This tradition is hundreds of years old.
discrimination|дискриминация|The law protects workers from discrimination.
volunteer|волонтёр|She works as a volunteer at the hospital.`],
['graph','Task 1: графики',`increase sharply|резко вырасти|Prices began to increase sharply in 2015.
decline steadily|стабильно снижаться|Sales continued to decline steadily until 2020.
remain stable|оставаться стабильным|The figure will remain stable next year.
reach a peak|достичь пика|Visitor numbers reach a peak in July.
fluctuate|колебаться|Oil prices fluctuate from month to month.
proportion|доля|The proportion of elderly people rose to 20%.
respectively|соответственно|The figures were 10% and 15% respectively.
approximately|приблизительно|Approximately half of the workers travel by bus.
account for|составлять (долю)|Cars account for 60% of all journeys.
twofold|двукратный|There was a twofold increase in exports.`],
['link','Связки для эссе',`however|однако|The plan is cheap. However, it has some risks.
therefore|поэтому|Rents are high. Therefore, many people live outside the city.
furthermore|более того|Furthermore, public transport is better for the environment.
whereas|тогда как|Adults read newspapers, whereas teenagers prefer videos.
despite|несмотря на|Despite the rain, the event was a success.
for instance|например|Some sports, for instance tennis, are expensive.
as a result|в результате|The factory closed and, as a result, many people lost their jobs.
on the other hand|с другой стороны|On the other hand, flying saves a lot of time.
outweigh|перевешивать|The benefits outweigh the drawbacks.
to some extent|в некоторой степени|I agree with this view to some extent.`]
];
// Перефразирование: фраза, верный перифраз, ловушки — главный навык Reading и Listening
const IE_PAR=[
['The number of visitors doubled.','There were twice as many visitors.','There were two more visitors.|Half of the visitors left.'],
['Few people knew about the plan.','Most people were unaware of the plan.','Some people knew about the plan well.|Nobody knew about the plan.'],
['The museum is free for children.','Children do not have to pay to enter the museum.','Children are not allowed in the museum.|The museum is only for children.'],
['She can hardly drive.','She is not good at driving.','She drives hard.|She cannot stop driving.'],
['The method is no longer used.','People have stopped using the method.','The method is used for a short time.|The method has never been used.'],
['He failed to finish the report.','He did not finish the report.','He finished the report badly.|He refused to write the report.'],
['The price remained unchanged.','The cost stayed the same.','The cost was changed again.|The price was not mentioned.'],
['Not all scientists agree.','Some scientists disagree.','No scientists agree.|All scientists disagree.'],
['The river is prone to flooding.','The river often floods.','The river has never flooded.|The river is protected from floods.'],
['They had to cancel the trip because of the storm.','Bad weather prevented the trip.','They travelled during the storm.|The trip caused problems in bad weather.'],
['The drug may cause headaches.','Headaches are a possible side effect.','The drug cures headaches.|The drug always causes headaches.'],
['Only a minority of staff work full-time.','Fewer than half of the staff work full-time.','Most staff work full-time.|None of the staff work full-time.'],
['The book was well received.','People liked the book.','The book arrived on time.|The book sold few copies.'],
['He was reluctant to speak.','He did not really want to speak.','He was happy to speak.|He was unable to speak.'],
['The land is suitable for farming.','Crops can be grown there.','Farming is forbidden there.|The land belongs to farmers.'],
['The factory is due to close.','The factory is going to close.','The factory closed last year.|The factory should not close.'],
['The theory has been widely criticised.','Many people have found fault with the theory.','The theory is popular.|Few people have heard of the theory.'],
['Salaries vary according to experience.','Pay depends on how long you have worked.','Everyone earns the same.|Experience is not important for pay.'],
['The village is remote.','The village is far from other places.','The village is crowded.|The village is new.'],
['Demand exceeds supply.','People want more than is available.','There is more than people want.|Supply and demand are equal.']];
const IE_LANG=[
['The number of tourists ___ increased.','has','have|are'],
['A number of problems ___ caused by noise.','are','is|has'],
['There was a sharp ___ in prices.','rise','rose|raise'],
['Prices rose ___ 10% to 15%.','from','between|of'],
['Sales fell ___ 20%, from 100 to 80.','by','to|at'],
['The figure peaked ___ 70,000 in July.','at','on|by'],
['The amount of ___ has fallen.','waste','wastes|cars'],
['In 2020, the figure ___ at 18%.','stood','was standing|has stood'],
['___ the high cost, the plan is popular.','Despite','Although|However'],
['Cars are fast. ___, they cause pollution.','However','Although|Despite'],
['This ___ to higher prices.','led','lead|caused'],
['Pollution has a negative effect ___ health.','on','to|for'],
['There are several reasons ___ this trend.','for','of|to'],
['Governments should invest ___ public transport.','in','to|on'],
['In ___, I believe that the benefits are greater.','conclusion','the conclusion|conclude'],
['People who live in ___ cities often feel stressed.','large','the large|larges'],
['It is often argued ___ exams are unfair.','that','what|about'],
['Children should be encouraged ___ more.','to read','reading|read'],
['The ___ of people who cycle is small.','proportion','amount|percent'],
['Women earned ___ than men in both years.','less','fewer|least']];
const IE_TIPS={
L:['Аудирование',['4 части, 40 вопросов, около 30 минут. Запись звучит один раз.','До записи прочитай вопросы и подчеркни ключевые слова: что нужно — число, имя, место?','Жди перифраза: в вопросе cheap, в записи low price.','Ловушка — исправление: «165… sorry, 156». Пиши последний вариант.','Следи за лимитом слов: ONE WORD значит ровно одно слово. Ошибка в написании — минус балл.','Пропустил ответ — сразу к следующему вопросу. Пустых ответов не оставляй: за ошибки не штрафуют.']],
R:['Чтение',['40 вопросов за 60 минут, отдельного времени на перенос ответов нет.','Сначала пробеги текст за 2–3 минуты: о чём каждый абзац. Потом вопросы.','TRUE — сказано то же самое. FALSE — сказано обратное. NOT GIVEN — об этом нет ни слова.','Не отвечай из своих знаний, только из текста.','В заданиях на пропуск слово берётся из текста без изменений.','Заголовок описывает весь абзац, а не одну деталь из него.','Застрял дольше минуты — отметь вариант наугад и иди дальше.']],
W:['Письмо',['60 минут: 20 на Task 1 (минимум 150 слов), 40 на Task 2 (минимум 250). Task 2 весит вдвое больше.','5 минут на план: позиция и две идеи. Без плана эссе расползается.','Абзац = одна мысль + объяснение + пример.','Task 1 Academic: обязательно overview — 1–2 главные тенденции без цифр. Своё мнение не пиши.','Task 1 General: раскрой все три пункта задания и держи один тон — формальный или дружеский.','Отвечай точно на вопрос. Заученное эссе на похожую тему экзаменатор заметит.','Оставь 3 минуты на проверку: артикли, окончания -s, времена.']],
S:['Говорение',['11–14 минут с экзаменатором: знакомство, карточка на 2 минуты, обсуждение.','Part 1: 2–3 предложения на вопрос — ответ, причина, пример.','Part 2: минута на подготовку, пиши слова, не фразы. Говори, пока не остановят.','Part 3: мнение, причина, пример, другая сторона.','Не учи ответы наизусть — за это снижают балл. Паузы заполняй: Let me think… / That’s an interesting question.','Акцент не снижает балл, если тебя легко понять.','Не расслышал — переспроси: Could you repeat that, please?']]};
// критерии: пересказ официальных дескрипторов своими словами
const IE_CRIT={
W:[['Ответ на задание',['почти не по теме','отвечаю частично, идеи не раскрыты','отвечаю на всё, но примеры слабые','ясная позиция, идеи раскрыты с примерами','полный, глубокий ответ']],
['Логика и связки',['мысли вперемешку','есть порядок, связки однообразны','понятные абзацы, связки местами механические','каждый абзац об одном, связки естественные','читается без усилий']],
['Словарь',['самые простые слова, много ошибок','хватает с трудом, повторяюсь','хватает на тему, есть неточности','есть редкие слова и точные сочетания','широкий и точный']],
['Грамматика',['ошибки мешают понять','ошибок много, предложения простые','простые и сложные, ошибки не мешают','много предложений без ошибок','почти нет ошибок']]],
S:[['Беглость',['длинные паузы в каждой фразе','говорю, но часто останавливаюсь','могу говорить долго, иногда сбиваюсь','говорю долго без видимых усилий','свободно, паузы только на мысль']],
['Словарь',['только простые слова','хватает на знакомые темы','могу обсудить любую тему, бывает неточно','есть идиомы и перифраз','широкий и точный']],
['Грамматика',['короткие фразы с ошибками','простые верно, сложные с ошибками','сложные есть, ошибки не мешают','много фраз без ошибок','почти нет ошибок']],
['Произношение',['часто не понимают','понимают с усилием','в целом понимают','понимают легко, есть интонация','понимают без усилий']]]};
