/* Банк теста на уровень: задания на английском, без перевода. Верный ответ всегда первый, варианты перемешиваются при показе.
   v — слово в контексте, r — короткий текст и вопрос, l — услышать и понять, d — подходящая реплика, e — найти правильное предложение.
   v, d: вопрос|верно|3 неверных; r, l: текст|вопрос|верно|3 неверных; e: верно|3 неверных. */
'use strict';
const PLB={A1:{
v:`I'm thirsty. Can I have some ___?|water|bread|shoes|rain
My mother's brother is my ___.|uncle|cousin|son|aunt
We sleep in the ___.|bedroom|kitchen|garden|bathroom
It's raining. Take your ___.|umbrella|sunglasses|ticket|phone
She works in a hospital. She is a ___.|nurse|waiter|driver|farmer
Breakfast is in the ___.|morning|evening|night|afternoon
Monday, Tuesday, ___, Thursday.|Wednesday|Friday|Sunday|Saturday
The opposite of "cheap" is ___.|expensive|small|old|cold
You can buy bread at the ___.|baker's|library|bank|station
I can't open the door. Where is my ___?|key|cup|chair|coat
He has short brown ___.|hair|eyes|hands|legs
I go to work ___ bus.|by|on the|in|with`,
r:`Anna is from Spain, but she lives in London. She works in a small café near her house.|Where does Anna live?|in London|in Spain|in a café|near a school
The shop opens at nine and closes at six. On Sunday it is closed.|When can you NOT go to the shop?|on Sunday|at ten on Monday|at five on Friday|on Saturday morning
Tom has two sisters and no brothers. Lucy is twelve and Emma is six.|How many children are there in the family?|three|two|four|six
Hi Ben! I'm at the station. My train is late. Please start dinner without me. Kate|Where is Kate?|at the station|at home|on the train|in a restaurant
My room is small, but I like it. There is a bed, a desk and a big window. There isn't a TV.|What is NOT in the room?|a TV|a desk|a bed|a window
Sam gets up at six because he works far from home. He drinks coffee, but he doesn't eat breakfast.|Why does Sam get up early?|His work is far away|He makes breakfast|He likes mornings|He goes running`,
l:`Hello, my name is Peter and I'm from Canada.|Where is Peter from?|Canada|China|Spain|Germany
The bus leaves at quarter past eight.|What time does the bus leave?|8:15|8:45|7:45|8:50
Two coffees and one tea, please.|What does the person want?|two coffees and a tea|one coffee and two teas|two teas|three coffees
My phone number is five five oh, three one nine.|What is the number?|550 319|515 390|505 319|550 390
I don't like fish, but I love chicken.|What does the speaker like?|chicken|fish|both|nothing
The bathroom is upstairs, on the left.|Where is the bathroom?|upstairs, on the left|downstairs, on the left|upstairs, on the right|next to the kitchen
She can't come today. She's ill.|Why can't she come?|She is ill|She is busy|She is late|She is at work`,
d:`How are you?|Fine, thanks.|I'm a teacher.|I'm twenty.|Yes, I am.
What do you do?|I'm a student.|I'm fine.|I'm doing well.|At ten o'clock.
How old is your son?|He's seven.|He has seven.|Seven o'clock.|He's very tall.
Thank you very much!|You're welcome.|Yes, please.|Me too.|Not at all bad.
Would you like some tea?|Yes, please.|Yes, I like.|I'd like to.|It's tea.
Excuse me, where's the bank?|It's next to the hotel.|It's a big bank.|At five o'clock.|I go to the bank.
Whose book is this?|It's mine.|It's me.|It's my.|It's a book.`,
e:`She doesn't like coffee.|She don't like coffee.|She not likes coffee.|She isn't like coffee.
There are two chairs in the room.|There is two chairs in the room.|Are two chairs in the room.|They are two chairs in the room.
What time do you get up?|What time you get up?|What time are you get up?|What time does you get up?
He is my best friend.|He my best friend.|He are my best friend.|He has my best friend.
I have got a new car.|I has got a new car.|I am got a new car.|I have get a new car.
Can you help me?|Do you can help me?|Can you to help me?|Can help you me?`},
A2:{
v:`I was so ___ that I went to bed at nine.|tired|bored of|heavy|noisy
We ___ a great time at the party.|had|made|did|got to
Can I ___ your pen for a minute?|borrow|lend|keep|return
The film was so ___ that I fell asleep.|boring|bored|exciting|funny
She ___ a photo of the old bridge.|took|made|did|put
Turn ___ at the traffic lights.|left|straight|next|ahead
He usually ___ a suit to work.|wears|carries|dresses|puts
My flight was cancelled, so I spent the night at the ___.|airport|platform|beach|bridge
How ___ is it from here to the sea?|far|long time|much|many
I'm looking ___ my glasses. I can't find them.|for|after|at|up
I need a warm ___ because it's snowing.|coat|shirt|belt|swimsuit
He ___ his leg when he was skiing.|broke|lost|cut off|fell`,
r:`Last year Maria moved to a new flat. It is smaller than her old one, but it is much closer to her office, so she can walk to work.|Why does Maria like the new flat?|It is near her office|It is bigger|It is cheaper|It has a garden
Swimming pool: children under 12 must come with an adult. Please take a shower before you swim. No food near the water.|Who can go to the pool alone?|a boy of 14|a girl of 10|a boy of 11|nobody
Dear Mr Lee, I'm afraid I can't come to the meeting tomorrow. My daughter is ill. Could we meet on Friday instead? Jane|What does Jane want to do?|change the day of the meeting|meet Mr Lee's daughter|cancel all her meetings|see a doctor on Friday
Tom wanted to buy a bike, but he didn't have enough money. His grandfather gave him his old one. Tom painted it red, and now everybody thinks it is new.|Where did Tom get his bike?|from his grandfather|from a shop|from a friend|He made it
The museum is free on Mondays. On other days tickets cost £8, and students pay half.|How much does a student pay on Wednesday?|£4|£8|nothing|£2
I used my umbrella twice last week. This week it's hot and dry, so yesterday I went to the beach.|What is the weather like now?|sunny and warm|rainy|cold|windy and wet`,
l:`I'm going to visit my grandparents next weekend, so I can't go to the concert.|What is the speaker going to do?|visit family|go to a concert|stay at home|work
We wanted to eat outside, but it started to rain.|Where did they probably eat?|inside|in the garden|on the beach|They didn't want to eat
The blue jacket is nicer, but the black one is cheaper. I'll take the black one.|Why does the speaker choose the black one?|It costs less|It is nicer|It is warmer|It is bigger
Take the second street on the right, and the post office is opposite the park.|What is opposite the park?|the post office|the second street|the station|the bank
I've never been to Italy, but I've been to Spain three times.|Which country does the speaker know?|Spain|Italy|both|neither
You don't have to bring any food. Just bring something to drink.|What should people bring?|drinks|food|food and drinks|nothing
I lost my wallet yesterday, but a woman found it and brought it to my office.|Where is the wallet now?|The speaker has it|The woman has it|It is lost|It is with the police`,
d:`I passed my driving test!|Congratulations!|Good luck!|Never mind.|I'm sorry to hear that.
Shall we go to the cinema?|That's a good idea.|Yes, we do.|I went there.|No, we don't.
I've got a terrible headache.|You should lie down.|Congratulations!|You're welcome.|So do I have to.
What was the weather like?|It was sunny.|I liked it.|It likes rain.|Yes, it was.
How long did you stay there?|For a week.|A week ago.|In a week.|Last week.
Would you mind opening the window?|Not at all.|Yes, I would like it.|It's a window.|I don't open.
Can I try these shoes on?|Of course. What size are you?|Yes, they are shoes.|I tried it.|They fit on you.`,
e:`I went to the cinema yesterday.|I have gone to the cinema yesterday.|I go to the cinema yesterday.|I was go to the cinema yesterday.
She is taller than her brother.|She is more tall than her brother.|She is taller that her brother.|She is the taller than her brother.
There isn't much milk in the fridge.|There isn't many milk in the fridge.|There aren't much milk in the fridge.|There isn't a few milk in the fridge.
Did you see Tom last night?|Did you saw Tom last night?|Do you saw Tom last night?|Have you see Tom last night?
He drives very carefully.|He drives very careful.|He very carefully drives.|He is drive very carefully.
I want you to help me.|I want that you help me.|I want you help me.|I want you helping me.`},
B1:{
v:`I'm really looking ___ to the holidays.|forward|ahead|after|up
The company ___ him a job, but he said no.|offered|suggested|advised|proposed to
You can ___ a lot of money if you cook at home.|save|spare to|win|earn on
I can't ___ to buy a new car this year.|afford|pay|spend|cost
She apologised ___ being late.|for|about to|on|of
The doctor gave me some useful ___.|advice|advices|suggest|opinion about
He has a lot of ___ in working with children.|experience|experiment|knowledgeable|practice of
We ran out of petrol, ___ we had to walk.|so|because|although|unless
It's a small firm with only ten ___.|employees|employers|unemployed|jobs
Traffic is very heavy during the ___ hour.|rush|busy|quick|work
Can you ___ me to call the dentist tomorrow?|remind|remember|forget|memorise
The story is ___ on real events.|based|made|built|founded of`,
r:`Although the hotel looked wonderful in the photos, we were disappointed. The staff were friendly and the food was excellent, but our room faced a building site, and the noise started at six every morning.|What was the problem with the hotel?|It was noisy|The staff were rude|The food was bad|It was far from the centre
When Daniel lost his job, he thought it was a disaster. With plenty of free time, he started baking bread for his neighbours. Two years later he owns three bakeries.|What is the main idea?|A bad event led to success|Baking is an easy business|Daniel hated his old job|Neighbours can be difficult
To borrow books you need a library card. Cards are free for residents; visitors must leave a deposit of £20, which is returned when the card is handed back.|What is true for visitors?|They get their £20 back later|They cannot borrow books|They get a card for free|They pay £20 for each book
Many people believe that cold weather causes colds. In fact, colds are caused by viruses. In winter we spend more time indoors with other people, so viruses spread more easily.|Why are colds more common in winter?|People stay inside together|Low temperatures cause them|Viruses like the cold|People eat less fruit
Lina hadn't planned to become a guide. She only agreed to show the town to a friend's colleagues, but they enjoyed it so much that they told everyone they knew.|How did Lina become a guide?|by chance|after studying tourism|because she needed money|by answering an advert
The new bus service has been running for a month. So far fewer people than expected have used it, and the council says it will decide in May whether to continue.|What may happen in May?|The service may stop|The service will start|Prices will fall|More buses will be bought`,
l:`I would have called you, but my battery was dead.|Why didn't the speaker call?|The phone had no power|The speaker forgot|The line was busy|The speaker was angry
The train to York has been cancelled. Passengers should take the bus from outside the main entrance.|How should passengers travel?|by bus|by a later train|by taxi|by train from another platform
I used to play tennis every week, but since I hurt my knee I've only been swimming.|What sport does the speaker do now?|swimming|tennis|both|neither
He told me the restaurant was expensive, but it turned out to be quite reasonable.|What was the restaurant like?|not very expensive|too expensive|closed|quite bad
If it doesn't stop raining soon, we'll have to play the match on Thursday instead.|What will happen if the rain continues?|The match will be moved|They will play in the rain|They will never play|The match will start later today
I'd rather stay in tonight, if you don't mind.|What does the speaker want?|to stay at home|to go out|to invite guests|to leave the house early
Make sure you hand in your essays by Friday. I won't accept any late ones.|Who is probably speaking?|a teacher|a doctor|a bus driver|a waiter`,
d:`I didn't get the job.|Oh, what a pity.|Well done!|It serves me.|I'm looking forward to it.
Do you mind if I sit here?|No, go ahead.|Yes, you can sit.|No, you don't.|Yes, I sit.
I haven't seen that film yet.|Neither have I.|So have I.|Neither did I.|Me too not.
Could you tell me where the station is?|I'm afraid I'm not from here.|Yes, I could tell.|It's a nice station.|You could.
You look tired. What have you been doing?|I've been painting the kitchen.|I paint the kitchen.|I was painted.|I'm going to paint.
Sorry I'm late.|Never mind.|You're welcome.|With pleasure.|Not likely.
How about meeting on Thursday?|Thursday suits me fine.|It's about Thursday.|I meet on Thursdays.|We met already then.`,
e:`If it rains, we will stay at home.|If it will rain, we will stay at home.|If it rains, we would stayed at home.|If it rained, we will stay at home.
I have lived here since 2015.|I live here since 2015.|I have lived here for 2015.|I am living here since 2015.
The house was built in 1920.|The house built in 1920.|The house was build in 1920.|The house has built in 1920.
Do you know where he lives?|Do you know where does he live?|Do you know where lives he?|Do you know where is he live?
The woman who lives next door is a doctor.|The woman which lives next door is a doctor.|The woman lives next door is a doctor.|The woman who she lives next door is a doctor.
He stopped smoking two years ago.|He stopped from smoking since two years ago.|He has stopped smoking two years ago.|He stopped smoke two years ago.`},
B2:{
v:`The government has ___ a new law on recycling.|introduced|produced|invented|started up
Her parents had a strong ___ on her choice of career.|influence|affect|result|consequence
Prices have risen ___ over the past year.|considerably|considerately|hugely of|strong
The two reports ___ the same conclusion.|reach|arrive|get to have|make out
I find it hard to ___ between the twins.|distinguish|differ|separate out|contrast
The flight was delayed ___ to bad weather.|due|because|according|thanks
He turned ___ the offer because the salary was low.|down|off|away of|out
She's very ___: she always notices how other people feel.|sensitive|sensible|sensational|senseless
We should take the high cost into ___.|account|mind|thought|attention
The new drug has no serious side ___.|effects|affects|results|causes
They decided to carry ___ a survey of 500 customers.|out|on with|over|through
The town is heavily ___ on tourism.|dependent|reliable|based|relying to`,
r:`Remote work was expected to empty the cities. Yet rents in most capitals have recovered, suggesting that people are drawn to cities by more than their offices.|What does the writer imply?|Cities attract people for many reasons|Remote work has disappeared|Rents will fall soon|People hate working at home
The charity's latest campaign was widely praised for its creativity. Donations, however, barely changed, which raises the question of whether attention and support are the same thing.|What is the writer's point?|Being noticed doesn't always bring money|The campaign was badly designed|The charity raised a record sum|Creative people give more
While it is true that e-books require no paper, producing a single reader consumes far more resources than printing a paperback. Only those who read dozens of books a year can claim to be saving trees.|Who benefits the environment by using an e-reader?|people who read a lot|everyone who owns one|people who rarely read|no one at all
Had the witness not changed her story, the case would probably have ended within a week. Instead, the trial dragged on for months.|Why was the trial so long?|The witness changed her story|The witness disappeared|There was no witness|The judge was ill
The café's success is often put down to its location. Its owner disagrees: three previous cafés on the same corner had all closed within a year.|Why does the owner mention the previous cafés?|to show that location isn't the reason|to prove that the corner is lucky|to criticise his staff|to explain why prices are high
Critics of the four-day week assumed that output would fall. In the trial, not only did it hold steady, but staff also took fewer sick days.|What was the result of the trial?|Productivity did not drop|Staff were ill more often|Output fell slightly|Workers asked to return to five days`,
l:`She can't have got my message, otherwise she would have replied by now.|What does the speaker think?|The message didn't reach her|She replied late|She is ignoring the speaker|She has lost her phone
By the time we got there, they had sold out of everything except a few postcards.|What could they buy?|only postcards|nothing at all|whatever they wanted|everything except postcards
I was about to give up when somebody finally answered the door.|What happened?|The speaker waited and the door opened|The speaker went away|Nobody was at home|The speaker broke the door
It's not that I don't trust him. I'd just rather see the contract first.|What does the speaker want?|to read the contract|to sign immediately|to avoid the man|to change the contract
The lecture wasn't nearly as dull as I'd been led to expect.|How was the lecture?|better than expected|worse than expected|extremely boring|cancelled
You could have warned me that the meeting had been brought forward!|How does the speaker feel?|annoyed|grateful|bored|excited
Unless we hear from you by Monday, we'll assume that you're no longer interested.|What should the listener do to stay in?|reply before Monday|wait until Monday|do nothing|come on Monday`,
d:`I'd rather you didn't tell anyone.|Don't worry, I won't.|I'd rather too.|Yes, I told.|Neither would I.
I can't believe he forgot my birthday again.|He should have written it down.|He must write it down yesterday.|He had better to remember.|Congratulations to him.
Do you think it's worth complaining?|There's no point. They never listen.|It's worth ten pounds.|Yes, it costs a lot.|I complained to it.
How come you're not in Paris?|The trip was called off.|By plane, as usual.|I came two days ago.|Because of I'm here.
I'm thinking of quitting my job.|Are you sure you've thought it through?|You'd better to quit.|I'm used to quit.|It depends of you.
You could have told me earlier!|I know. I should have called.|Yes, I could tell you tomorrow.|I must have to.|No, I couldn't have.
Would you happen to have a charger?|I'm afraid I left mine at home.|It happened yesterday.|Yes, it happens often.|I would happen.`,
e:`I wish I had studied harder at school.|I wish I have studied harder at school.|I wish I would study harder at school.|I wish I had study harder at school.
She suggested going by train.|She suggested to go by train.|She suggested us to go by train.|She suggested go by train.
Despite the rain, we went out.|Despite of the rain, we went out.|Although the rain, we went out.|Despite it rained, we went out.
He asked me where I had been.|He asked me where had I been.|He asked me where I have been been.|He asked to me where had been I.
My car is being repaired at the moment.|My car is repairing at the moment.|My car is been repaired at the moment.|My car has being repaired at the moment.
You needn't have bought any bread. We have plenty.|You needn't have buy any bread. We have plenty.|You mustn't have bought any bread. We have plenty.|You didn't need have bought any bread. We have plenty.`},
C1:{
v:`The results should be ___ with caution, as the sample was small.|interpreted|translated|explained on|read over
His remarks were ___ enough to be understood in two ways.|ambiguous|ambitious|anonymous|abundant
The scandal seriously ___ public trust in the bank.|undermined|underlined|undertook|underwent
She gave a ___ account of the events, leaving nothing out.|comprehensive|comprehensible|compulsive|compatible
The measures were introduced to ___ the effects of the drought.|mitigate|aggravate|litigate|meditate
There is a growing ___ among scientists that action is needed.|consensus|census|consent|consequence
The company was fined for failing to ___ with safety rules.|comply|obey|respect|follow
The plan sounds good in theory, but it isn't ___ in practice.|feasible|fallible|flexible|plausibly
He is ___ to criticism: nothing you say will hurt him.|immune|allergic|prone|vulnerable
The evidence is ___ best: nobody saw what happened.|circumstantial at|substantial at|evident in the|certain at
They managed to ___ a compromise after hours of talks.|strike|hit|beat|knock
Her success is all the more remarkable ___ her age.|given|regarding to|provided|considered`,
r:`It is tempting to read the decline in reading for pleasure as a failure of the young. A less comfortable explanation is that children imitate what they see, and what they see is adults staring at screens.|Whom does the writer mainly hold responsible?|adults|children|schools|technology companies
The minister's statement was a masterclass in saying nothing at length. Every question was welcomed, praised and left unanswered.|What is the tone of the passage?|ironic|admiring|neutral|sympathetic
That the theory is elegant is beyond dispute; that it is true is another matter. Elegance has misled scientists before.|What is the writer's attitude to the theory?|sceptical|enthusiastic|indifferent|hostile to all theories
Far from being a sign of weakness, changing one's mind in the light of new evidence is arguably the hallmark of an educated person.|What does the writer value?|openness to evidence|strong opinions|avoiding arguments|loyalty to one's views
The author's early novels were dismissed as lightweight, a verdict which, with hindsight, says more about the critics than about the books.|What does the writer suggest?|The critics were wrong|The early novels were poor|The author changed her style|Critics never matter
Subsidies intended to help small farms have largely been absorbed by estates large enough to employ people whose job is to apply for them.|What went wrong?|Big farms received most of the money|Small farms wasted the money|Nobody applied for the money|The subsidies were cancelled`,
l:`I wouldn't go so far as to call it a failure, but it certainly left a lot to be desired.|What does the speaker think of it?|It was rather disappointing|It was a complete disaster|It was a success|It was what everyone desired
Not until I got home did it dawn on me that I'd been talking to the director himself.|When did the speaker realise?|after returning home|during the conversation|at dawn|before the meeting
He's hardly what you'd call a team player, is he?|What is the speaker saying about him?|He works badly with others|He plays well in a team|He is a hard worker|He doesn't like sport
Were it up to me, we'd have scrapped the whole thing months ago.|What would the speaker have done?|stopped the project|started it earlier|paid more for it|finished it sooner
She took everything he said with a pinch of salt.|How did she react to his words?|She didn't fully believe him|She was offended|She agreed with everything|She found them funny
The proposal was turned down, not so much for its cost as for its timing.|Why was it rejected?|It came at the wrong moment|It was too expensive|It was too long|It was badly written
I'll believe it when I see it.|What does the speaker mean?|I doubt it will happen|I have already seen it|I completely believe it|I want to see it again`,
d:`I gather you weren't too impressed.|That's putting it mildly.|Yes, I gathered it.|I impressed nobody.|Not too, but so.
Sorry to drag you all the way out here.|Don't mention it. I was glad of the excuse.|I dragged it myself.|It's a drag for you too much.|All the way is right.
He reckons he'll have it done by tomorrow.|I wouldn't hold my breath.|I hold my breath better.|He has reckoned it well done.|Take a deep breath, please.
Shall we call it a day?|Good idea. I'm worn out.|It's Tuesday, I think.|Call it tomorrow, then.|We can call it a night and day.
Are you any closer to a decision?|I'm still in two minds about it.|I have two minds of them.|The decision is quite close by.|I'm closing it now to me.
You don't sound convinced.|Well, I do have my reservations.|I have booked a reservation.|I sound it quite well.|I'm convincing you now.
I hear congratulations are in order.|News travels fast!|They are in the right order.|I ordered them yesterday.|Order is important here.`,
e:`Rarely have I seen such a mess.|Rarely I have seen such a mess.|Rarely have I saw such a mess.|Rarely I had seen so a mess.
Having finished the report, she went home.|Having finish the report, she went home.|Finished the report, she went home.|Having finished the report, it was time she goes home.
Hardly had we sat down when the lights went out.|Hardly we had sat down when the lights went out.|Hardly had we sat down than when the lights went out.|Hardly had we sit down when the lights went out.
The committee recommended that the fee be reduced.|The committee recommended the fee to be reduced.|The committee recommended that the fee is being reduce.|The committee recommended to reduce the fee be.
Had I known, I would have acted differently.|Had I known, I would act differently then yesterday.|If I had knew, I would have acted differently.|Have I known, I would have acted differently.
The more he explained, the less I understood.|More he explained, less I understood.|The more he explained, the less understood I him.|The most he explained, the least I understood.`}};
