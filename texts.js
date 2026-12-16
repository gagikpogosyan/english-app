/* =====================================================================
   ТЕКСТЫ ДЛЯ ЧТЕНИЯ И АУДИРОВАНИЯ — по одному на юнит (ключ = id юнита)

   Как добавить текст:  u17:{t:'Название', ...}  — в конец объекта.
   s — предложения, по одному на строку:  English | перевод
   q — вопросы:
       ['Утверждение.', 'T']           → правда / неправда (T = правда, F = неправда)
       ['Вопрос?', 'ответ', 'неверный1|неверный2']   → выбор ответа
   Тексты оригинальные, построены на словах и грамматике своего юнита.
   ===================================================================== */
const TEXTS={
u1:{t:'Hello, I am Mark',
s:`Hello! My name is Mark. | Привет! Меня зовут Марк.
I am twenty-five years old. | Мне двадцать пять лет.
I am from Canada, but now I am in London. | Я из Канады, но сейчас я в Лондоне.
This is my friend Lisa. | Это моя подруга Лиза.
She is from Spain. | Она из Испании.
We are students. | Мы студенты.
Our school is big and our teacher is very nice. | Наша школа большая, а наш учитель очень милый.
We are happy here! | Мы здесь счастливы!`,
q:[['Mark is from London.','F'],
['How old is Mark?','25','15|35'],
['Where is Lisa from?','Spain','Canada|England'],
['Mark and Lisa are students.','T'],
['The teacher is…','nice','bad|old']]},

u2:{t:'At the office',
s:`My name is Anna and I am a doctor. | Меня зовут Анна, и я врач.
My husband is not a doctor. | Мой муж не врач.
He is an engineer. | Он инженер.
Our friend Tom is a teacher. | Наш друг Том — учитель.
Is his sister a teacher too? | Его сестра тоже учитель?
No, she isn't. She is an artist. | Нет. Она художница.
Her pictures are beautiful. | Её картины красивые.
Are you a student or a worker? | А ты студент или работаешь?`,
q:[['Anna is a doctor.','T'],
['What is Anna\'s husband?','an engineer','a doctor|a teacher'],
['Tom is…','a teacher','an artist|a driver'],
['Tom\'s sister is a teacher.','F'],
['Her pictures are…','beautiful','small|old']]},

u3:{t:'My family photo',
s:`This is a photo of my family. | Это фото моей семьи.
This is my mother. Her name is Olga. | Это моя мама. Её зовут Ольга.
My father's name is Ivan. | Моего папу зовут Иван.
He is tall and his hair is black. | Он высокий, и у него чёрные волосы.
I have a brother and a sister. | У меня есть брат и сестра.
My brother's name is Max. He is ten. | Моего брата зовут Макс. Ему десять.
My sister is older. She is a student. | Моя сестра старше. Она студентка.
Our dog's name is Rex. | Нашу собаку зовут Рекс.`,
q:[['What is the mother\'s name?','Olga','Lisa|Anna'],
['The father has black hair.','T'],
['How old is Max?','10','12|20'],
['The sister is younger than the writer.','F'],
['Rex is…','a dog','a brother|a cat']]},

u4:{t:'In my bag',
s:`This is my bag. It is not new, but I like it. | Это моя сумка. Она не новая, но мне нравится.
What is in my bag? | Что в моей сумке?
These are my books and this is my phone. | Это мои книги, а это мой телефон.
I have two pens and a small notebook. | У меня две ручки и маленький блокнот.
Those keys on the table are not mine. | Те ключи на столе не мои.
They are my brother's keys. | Это ключи моего брата.
Where are my glasses? | Где мои очки?
Oh, they are in my bag too! | О, они тоже в сумке!`,
q:[['The bag is new.','F'],
['How many pens are in the bag?','two','one|three'],
['Whose keys are on the table?','the brother\'s','the writer\'s|the mother\'s'],
['The notebook is small.','T'],
['Where are the glasses?','in the bag','on the table|at home']]},

u5:{t:'A busy week',
s:`My English lesson is on Monday at six o'clock. | Мой урок английского — в понедельник в шесть часов.
On Tuesday I go to the gym at seven. | Во вторник я иду в спортзал в семь.
Wednesday is a quiet day. | Среда — спокойный день.
On Thursday my friend has a birthday. | В четверг у моего друга день рождения.
The party is at eight in the evening. | Вечеринка в восемь вечера.
On Friday I work until five. | В пятницу я работаю до пяти.
At the weekend I sleep until ten! | На выходных я сплю до десяти!`,
q:[['When is the English lesson?','on Monday','on Tuesday|on Friday'],
['What time is the party?','at eight','at six|at seven'],
['Wednesday is a busy day.','F'],
['On Friday the writer works until five.','T'],
['At the weekend the writer sleeps until…','ten','eight|twelve']]},

u6:{t:'My morning',
s:`I get up at seven o'clock every day. | Я встаю в семь часов каждый день.
I have a shower and I make coffee. | Я принимаю душ и делаю кофе.
I don't eat breakfast at home. | Я не завтракаю дома.
I go to work by bus. | Я езжу на работу на автобусе.
My friends and I start work at nine. | Мы с друзьями начинаем работу в девять.
We have lunch together at one. | Мы обедаем вместе в час.
In the evening I read or watch films. | Вечером я читаю или смотрю фильмы.
I go to bed at eleven. | Я ложусь спать в одиннадцать.`,
q:[['The writer gets up at seven.','T'],
['How does the writer go to work?','by bus','by car|on foot'],
['The writer eats breakfast at home.','F'],
['When do they have lunch?','at one','at nine|at twelve'],
['What time does the writer go to bed?','at eleven','at ten|at twelve']]},

u7:{t:'My sister Kate',
s:`My sister Kate lives in Moscow. | Моя сестра Кейт живёт в Москве.
She works in a hospital. | Она работает в больнице.
She gets up very early, at six. | Она встаёт очень рано, в шесть.
She doesn't drive. She goes to work by metro. | Она не водит машину. Она ездит на работу на метро.
Kate likes music and she plays the guitar. | Кейт любит музыку и играет на гитаре.
Her husband cooks dinner every evening. | Её муж готовит ужин каждый вечер.
Does Kate watch TV? No, she doesn't. | Кейт смотрит телевизор? Нет.
She reads books before bed. | Перед сном она читает книги.`,
q:[['Where does Kate work?','in a hospital','in a school|in a shop'],
['Kate drives to work.','F'],
['What time does Kate get up?','at six','at seven|at eight'],
['Who cooks dinner?','her husband','Kate|her sister'],
['Kate watches TV in the evening.','F']]},

u8:{t:'Shopping list',
s:`We have a party tomorrow, so I need some food. | Завтра у нас вечеринка, поэтому мне нужна еда.
There is some cheese in the fridge, but we don't have any bread. | В холодильнике есть немного сыра, но хлеба нет.
I need some apples and some bananas. | Мне нужны яблоки и бананы.
How much juice do we have? Not much. | Сколько у нас сока? Немного.
I buy three bottles of orange juice. | Я покупаю три бутылки апельсинового сока.
How many eggs do we need? Twelve. | Сколько нам нужно яиц? Двенадцать.
My friends don't eat meat, so I make a vegetable pizza. | Мои друзья не едят мясо, поэтому я делаю овощную пиццу.`,
q:[['There is some cheese in the fridge.','T'],
['What is missing at home?','bread','cheese|eggs'],
['How many eggs do they need?','twelve','six|three'],
['The friends love meat.','F'],
['What does the writer make?','a vegetable pizza','a cake|a meat pizza']]},

u9:{t:'My new flat',
s:`I live in a small flat in the city centre. | Я живу в маленькой квартире в центре города.
There are two rooms and a kitchen. | Там две комнаты и кухня.
There is a big window in the living room. | В гостиной большое окно.
My sofa is next to the window. | Мой диван стоит рядом с окном.
There is a lamp on the table and a rug on the floor. | На столе лампа, а на полу ковёр.
There isn't a bath, but there is a shower. | Ванны нет, но есть душ.
My cat sleeps under the bed. | Мой кот спит под кроватью.
I love my flat! | Я люблю свою квартиру!`,
q:[['The flat is big.','F'],
['How many rooms are there?','two','three|one'],
['Where is the sofa?','next to the window','under the window|in the kitchen'],
['There is a bath in the flat.','F'],
['Where does the cat sleep?','under the bed','on the sofa|on the rug']]},

u10:{t:'What can you do?',
s:`My name is Leo. I am nine. | Меня зовут Лео. Мне девять.
I can swim and I can ride a bike. | Я умею плавать и кататься на велосипеде.
I can't cook, but my dad can. | Я не умею готовить, но папа умеет.
My mum can speak three languages. | Мама говорит на трёх языках.
She can speak English, French and Russian. | Она говорит по-английски, по-французски и по-русски.
My little sister can't read yet. | Моя младшая сестра ещё не умеет читать.
But she can sing very well! | Но она очень хорошо поёт!`,
q:[['Leo can swim.','T'],
['Who can cook?','Leo\'s dad','Leo|Leo\'s sister'],
['How many languages can Leo\'s mum speak?','three','two|four'],
['Leo\'s sister can read.','F'],
['What can Leo\'s sister do well?','sing','swim|cook']]},

u11:{t:'A text message',
s:`Hi Sam! I'm on the train now. | Привет, Сэм! Я сейчас в поезде.
It's raining outside, so I'm not looking out of the window. | На улице идёт дождь, поэтому я не смотрю в окно.
I'm listening to music and reading a book. | Я слушаю музыку и читаю книгу.
The man next to me is sleeping. | Мужчина рядом со мной спит.
Two children are playing a game on a phone. | Двое детей играют в игру на телефоне.
What are you doing? | А ты что делаешь?
Are you cooking dinner? See you at seven! | Ты готовишь ужин? Увидимся в семь!`,
q:[['Where is the writer now?','on a train','at home|on a bus'],
['It is sunny outside.','F'],
['What is the man next to the writer doing?','sleeping','reading|eating'],
['The children are playing a game.','T'],
['When do they meet?','at seven','at six|at eight']]},

u12:{t:'Yesterday',
s:`Yesterday was Sunday. | Вчера было воскресенье.
The weather was terrible. It was cold and windy. | Погода была ужасная. Было холодно и ветрено.
I was at home all day. | Я весь день был дома.
My parents were at the theatre in the evening. | Вечером родители были в театре.
The play was long, but it wasn't boring. | Спектакль был длинным, но не скучным.
Where were you yesterday? | Где ты был вчера?
Were you at the party? | Ты был на вечеринке?`,
q:[['Yesterday was Saturday.','F'],
['What was the weather like?','cold and windy','hot and sunny|warm'],
['Where was the writer?','at home','at the theatre|at a party'],
['Where were the parents?','at the theatre','at home|at the cinema'],
['The play was boring.','F']]},

u13:{t:'A great weekend',
s:`Last weekend I visited my grandparents in a village. | В прошлые выходные я навестил бабушку с дедушкой в деревне.
On Saturday we walked in the forest. | В субботу мы гуляли в лесу.
We found a lot of mushrooms. | Мы нашли много грибов.
In the evening my grandmother cooked a big dinner. | Вечером бабушка приготовила большой ужин.
On Sunday my grandfather and I went fishing. | В воскресенье мы с дедушкой ходили на рыбалку.
I didn't catch any fish, but he caught three! | Я не поймал ни одной рыбы, а он поймал три!
I came home on Sunday evening. | Я вернулся домой в воскресенье вечером.`,
q:[['Who did the writer visit?','grandparents','friends|cousins'],
['What did they find in the forest?','mushrooms','fish|flowers'],
['The grandfather cooked dinner.','F'],
['How many fish did the grandfather catch?','three','one|none'],
['The writer caught a lot of fish.','F']]},

u14:{t:'Summer plans',
s:`This summer I'm going to travel to Italy. | Этим летом я собираюсь поехать в Италию.
I'm going to stay in Rome for a week. | Я собираюсь провести неделю в Риме.
I'm going to visit museums and eat a lot of pizza. | Я собираюсь ходить по музеям и есть много пиццы.
My friend isn't going to come with me. | Мой друг не собирается ехать со мной.
He's going to work all summer. | Он собирается работать всё лето.
I think the weather will be hot. | Думаю, погода будет жаркой.
I'll send you a lot of photos! | Я пришлю тебе много фотографий!`,
q:[['Where is the writer going to travel?','Italy','Spain|France'],
['How long is the writer going to stay in Rome?','a week','a month|two days'],
['The friend is going to come too.','F'],
['What is the friend going to do?','work','travel|study'],
['The writer thinks the weather will be cold.','F']]},

u15:{t:'Two cities',
s:`I lived in two cities: Saint Petersburg and Sochi. | Я жил в двух городах: Санкт-Петербурге и Сочи.
Saint Petersburg is bigger than Sochi. | Санкт-Петербург больше Сочи.
Sochi is warmer and sunnier. | Сочи теплее и солнечнее.
Life in Saint Petersburg is more interesting for me. | Жизнь в Санкт-Петербурге для меня интереснее.
It has the best museums in the country. | В нём лучшие музеи страны.
But the weather is worse. | Но погода хуже.
Sochi is the most beautiful place in summer. | Сочи — самое красивое место летом.`,
q:[['Which city is bigger?','Saint Petersburg','Sochi|they are the same'],
['Sochi is colder than Saint Petersburg.','F'],
['Which city is more interesting for the writer?','Saint Petersburg','Sochi|neither'],
['Saint Petersburg has the best museums.','T'],
['When is Sochi the most beautiful?','in summer','in winter|in autumn']]},

u16:{t:'Have you ever…?',
s:`I have visited ten countries. | Я побывал в десяти странах.
I have seen the Eiffel Tower and I have swum in the Red Sea. | Я видел Эйфелеву башню и плавал в Красном море.
But I have never been to Asia. | Но я никогда не был в Азии.
I have never tried Japanese food in Japan. | Я никогда не пробовал японскую еду в Японии.
My sister has been to China twice. | Моя сестра была в Китае дважды.
She has just bought tickets to Japan. | Она только что купила билеты в Японию.
Have you ever been there? | Ты когда-нибудь там был?`,
q:[['How many countries has the writer visited?','ten','five|twenty'],
['The writer has been to Asia.','F'],
['The writer has swum in the Red Sea.','T'],
['How many times has the sister been to China?','twice','once|never'],
['What has the sister just bought?','tickets to Japan','a book|tickets to China']]},
};
