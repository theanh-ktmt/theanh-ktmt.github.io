import { buildExtraPractice } from "./extra-practice.mjs";
import { questionText, gapVariants } from "./practice-text.mjs";
// Original closed-answer exercises. Format: prompt | answer(s) | distractors | explanation.
// ~ separates accepted alternatives or distractors. G:/M: force a question type.
const sets = {
  "a-and-an": `Use a or an: ___ book|a|an|Book bắt đầu bằng âm phụ âm /b/, dùng a.
Use a or an: ___ apple|an|a|Apple bắt đầu bằng âm nguyên âm, dùng an.
Use a or an: ___ orange|an|a|Orange bắt đầu bằng âm nguyên âm.
Use a or an: ___ hour|an|a|Chữ h trong hour không được đọc. Âm đầu là nguyên âm.
Use a or an: ___ old book|an|a|Nghe từ old. Từ này bắt đầu bằng âm nguyên âm.
Use a or an: ___ university|a|an|University bắt đầu bằng âm /j/ như trong yes.
Use a or an: ___ umbrella|an|a|Umbrella bắt đầu bằng âm nguyên âm.
Use a or an: ___ red bag|a|an|Nghe từ red. Từ này bắt đầu bằng âm /r/.`,
  "am-is-are": `Use be: I ___ a student.|am|is~are|I đi với am.
G:Use am, is or are. Use be: You ___ ready.|are|is~am|You đi với are, kể cả khi chỉ một người.
Use be: It ___ blue.|is|am~are|It là số ít, đi với is.
G:Use am, is or are. Use be: We ___ at home.|are|is~am|We là chủ ngữ số nhiều.
Use be: She ___ not tired.|is|are~am|Phủ định giữ is sau she rồi thêm not.
G:Use am, is or are. Use be: ___ it a cat?|Is|Are~Am|Câu hỏi với it đưa is lên trước chủ ngữ.
Use be: Are you ready? Yes, I ___.|am|is~are|Trả lời về bản thân bằng I am, không lặp you are.
G:Use am, is or are. Use be: They ___ not late.|are|is~am|They đi với are trong cả khẳng định và phủ định.`,
  "what-is-it": `What ___ it? It is a pen.|is|are~am|Hỏi một vật bằng What is it?
Use am, is or are: It ___ a pencil.|is|are~am|Chủ ngữ it cần động từ is.
Use a or an: It is ___ orange.|an|a~are|Orange bắt đầu bằng âm nguyên âm.
Use am, is or are: Is it a cat? Yes, it ___.|is|are~am|Trả lời ngắn giữ đúng is.
What ___ this? It is a ruler.|is|are~am|This chỉ một vật nên dùng is.
Complete with It or They: What is it? ___ is a ball.|It|They~We|Câu trả lời nói về một vật dùng it.
Use a or an: It is ___ toy.|a|an~are|Toy bắt đầu bằng phụ âm /t/.
Complete with is or are: ___ it a book?|Is|Are~Am|Đặt is trước it để tạo câu hỏi.`,
  "singular-and-plural-nouns": `Use the plural of cat: two ___|cats|cat~cates|Cat là danh từ số nhiều thường, thêm s.
Use the plural of box: three ___|boxes|boxs~box|Sau x thường thêm es.
Use the plural of child: two ___|children|childs~childes|Child có số nhiều bất quy tắc là children.
Use the plural of foot: two ___|feet|foots~feets|Foot đổi thành feet, không thêm s.
Use the plural of city: two ___|cities|citys~cityes|Phụ âm + y đổi thành ies.
Use the plural of toy: four ___|toys|toies~toyes|Trước y là nguyên âm, chỉ thêm s.
Choose the usual plural of person: two ___|people|person~peoples|Trong ngữ cảnh đếm người thông thường, dùng people.
Use is or are: The children ___ happy.|are|is~am|Children là số nhiều dù không có đuôi s.`,
  "how-many-and-there-is": `How many ___ are there? (cat)|cats|cat~a cat|Sau How many cần danh từ số nhiều.
Use be: There ___ one dog.|is|are~am|One dog là số ít.
Use be: There ___ three books.|are|is~am|Three books là số nhiều.
Use be: How many boxes ___ there?|are|is~am|Câu hỏi số nhiều dùng are there.
Complete with is or are: ___ there a park nearby?|Is|Are~Am|A park là một nơi, hỏi Is there…?
Use is or are: Are there two eggs? Yes, there ___.|are|is~am|Câu trả lời ngắn lặp there are.
Choose the correct question.|How many books are there?|How many book are there?~How many books is there?|How many cần danh từ số nhiều và are there.
Use a singular or plural form of window: There is one ___.|window|windows~windowes|One đi với danh từ số ít.`,
  "in-on-under": `The ball is inside the box. It is ___ the box.|in|on~under|Inside tương ứng với in.
The book rests on the table’s top. It is ___ the table.|on|in~under|Vật tiếp xúc mặt trên, dùng on.
The shoes are below the chair. They are ___ the chair.|under|in~on|Vị trí ở dưới là under.
Use be: Where ___ the pen?|is|are~am|The pen là một vật.
Use be: Where ___ the books?|are|is~am|The books là số nhiều.
Complete with it or they: Where are my keys? ___ are in the bag.|They|It~He|Keys là nhiều vật nên dùng they.
Choose the complete phrase: The cat is ___.|under the table|under table~under a tables|Một chiếc bàn cụ thể cần the; không dùng a với số nhiều.
Use be: The ruler ___ in the bag.|is|are~am|Chủ ngữ ruler là số ít.`,
  "have-has-can": `Use have or has: She ___ a new bike.|has|have~having|She đi với has.
Use have or has: They ___ two dogs.|have|has~having|They đi với have.
Use have or has: He ___ a pet.|has|have~having|He đi với has.
G:Use can or can’t: She knows how to swim. She ___ swim.|can|can’t~to can|Cô ấy biết bơi, vì vậy dùng can.
Choose the base verb: She can ___ well. (sing)|sing|sings~to sing|Sau can dùng nguyên mẫu không to.
G:Ask about ability with can: ___ you swim?|Can|Do can~Are|Đưa Can lên trước chủ ngữ để hỏi khả năng.
Use have or has: I ___ a red bag.|have|has~having|I đi với have.
Use can or can’t: Can he drive? No, he ___.|can’t~can't~cannot|can~doesn’t|Trả lời phủ định cho câu hỏi can bằng can’t.`,
  "possessive-adjectives": `Use a possessive adjective: I have a book. This is ___ book.|my|mine~me|Trước danh từ book dùng my; mine đứng độc lập.
Use a possessive adjective: She has a bag. It is ___ bag.|her|hers~she|Chủ sở hữu là she nên dùng her.
Nam (he) has a sister. ___ sister is six.|His|Her~He|Nhìn Nam là người sở hữu, không nhìn sister.
G:Use the possessive adjective for we: We like ___ classroom.|our|ours~us|Trước classroom dùng our.
The dog is eating ___ food. (its/it’s)|its|it’s~it|Its chỉ sở hữu, không có dấu nháy.
Use a possessive adjective: They have a car. ___ car is blue.|Their|Theirs~Them|Their đứng trước danh từ car.
Choose the complete phrase: This is ___.|my pen|mine pen~me pen|Tính từ sở hữu my phải đi trước danh từ.
Use your or yours: Is this ___ bag?|your|yours~you|Trước danh từ dùng your, không dùng yours.`,
  "this-that-these-those": `One book is near me. ___ is my book. (this/these)|This|These~Those|Một vật ở gần dùng this.
Several books are near me. ___ are my books. (this/these)|These|This~That|Nhiều vật ở gần dùng these.
One tree is far away. ___ is tall. (that/those)|That|Those~These|Một vật ở xa hơn dùng that.
Several trees are far away. ___ are tall. (that/those)|Those|That~This|Nhiều vật ở xa hơn dùng those.
Use be: These ___ my shoes.|are|is~am|These là số nhiều.
Use the plural of pencil: Those are my ___.|pencils|pencil~a pencil|Those are đi với danh từ số nhiều.
What ___ this? (be)|is|are~am|This là số ít.
Complete with it or they: What are those? ___ are keys.|They|It~He|Những vật số nhiều được thay bằng they.`,
  "present-simple": `She ___ to school every day. (walk)|walks|walk~walking|Thói quen với she: walk thêm s.
G:Use the present simple. Does he ___ coffee? (like)|like|likes~liking|Sau does dùng động từ nguyên mẫu.
They ___ not live here. (do)|do|does~are|They dùng do để tạo phủ định với live.
G:Use the present simple. My father ___ at a school. (teach)|teaches|teachs~teach|Teach thêm es sau ch.
The train ___ at six tomorrow. (leave)|leaves|leave~leaving|Lịch trình cố định có thể dùng hiện tại đơn.
G:Use the present simple. She ___ English every evening. (study)|studies|studys~study|Phụ âm + y đổi thành ies với she.
___ your brother work here? (do)|Does|Do~Is|Chủ ngữ số ít your brother cần does.
G:Use the present simple. He ___ two cats. (have)|has|have~having|Have có dạng ngôi ba bất quy tắc has.`,
  "present-continuous": `Listen! Someone ___ at the door. (knock)|is knocking|knocks~are knocking|Hành động đang diễn ra; someone đi với is.
G:Use the present continuous. I ___ a book right now. (read)|am reading|is reading~reading|I cần am trước reading.
They ___ football at the moment. (play)|are playing|is playing~play|They dùng are + V-ing.
G:Use the present continuous. ___ she working now? (be)|Is|Are~Am|Đảo is lên trước she trong câu hỏi.
I ___ the answer. (know: a state)|know|am knowing~knowing|Know mang nghĩa biết thường không dùng tiếp diễn.
G:Use the present continuous. We ___ with our aunt this week. (stay: temporary)|are staying|is staying~staying|Tình huống tạm thời; cần đủ are + staying.
She is ___ dinner now. (make)|making|makeing~makes|Bỏ e cuối của make trước khi thêm ing.
G:Use the present continuous. He is ___ in the park. (run)|running|runing~runs|Run gấp đôi n trước ing.`,
  "in-on-at-time": `We meet ___ Monday. (in/on/at)|on|in~at|Thứ trong tuần dùng on.
The lesson starts ___ seven. (in/on/at)|at|in~on|Giờ cụ thể dùng at.
My birthday is ___ July. (in/on/at)|in|on~at|Tháng dùng in.
I read ___ the morning. (in/on/at)|in|on~at|Cụm quen thuộc là in the morning.
We do not travel late ___ night. (in/on/at)|at|in~on|At night là cụm cần ghi nhớ.
The meeting is ___ Friday morning. (in/on/at)|on|in~at|Có ngày cụ thể Friday thì dùng on.
Choose the natural time phrase: Our class is ___.|next week|in next week~on next week|Trước next week thường không có giới từ.
Use in, on or at: Her birthday is ___ July.|in|on~at|Tháng dùng in.`,
  "wh-questions": `___ do you live? In Hanoi.|Where|Why~Who|Hỏi nơi ở dùng Where.
What time ___ school start? (do)|does|do~is|School là số ít; câu hỏi với start cần does.
Why ___ she upset? (be)|is|does~are|Upset là tính từ; dùng be, không thêm does.
Use the present simple of open: Who ___ the window every morning?|opens|do open~opens up it|Who làm chủ ngữ nên động từ đứng ngay sau who.
Who does Lan ___ after class? (call)|call|called~calls|Sau does, call trở về nguyên mẫu.
G:Use When or Where: ___ do they study? In the evening.|When|Where~Who|Câu trả lời cho biết thời gian nên hỏi When.
What ___ she want? (do)|does|do~is|She cần does; want không thêm s.
Where ___ your keys? (be)|are|is~do|Keys là số nhiều và hỏi vị trí bằng be.`,
  "likes-and-would-like": `Use the -ing form of read: I like ___ comics.|reading|read~to read|Bài này yêu cầu V-ing: reading. Like + to read cũng có thể đúng, nhưng không phải dạng đang được hỏi.
She would like ___ Hue. (visit)|to visit|visiting~visit|Would like đi với to-V khi nói muốn làm gì.
Choose the usual word in an offer: Would you like ___ tea?|some|many~a|Lời mời thông thường ưu tiên some; tea là không đếm được trong nghĩa này.
He loves ___ badminton. (use the -ing form of play)|playing|play~to playing|Yêu cầu dạng ing nên dùng playing.
Choose the polite invitation.|Would you like to join us?|Would you like joining to us?~Would you likes to join us?|Would you like to + V là mẫu mời lịch sự.
I would ___ some water. (like)|like|likes~liking|Sau would dùng like nguyên mẫu.
Use the -ing form of swim: We like ___.|swimming|swiming~swim|Swim gấp đôi m trước ing.
Complete the invitation: Would you like ___ come? (to/for)|to|for~at|Mẫu là would like to come.`,
  "past-simple": `We ___ the museum yesterday. (visit)|visited|visit~have visit|Yesterday là mốc quá khứ đã kết thúc.
G:Use the base form of go after did: Did you ___ there?|go|went~gone|Sau did dùng go nguyên mẫu.
They ___ home late last night. (come)|came|come~coming|V2 của come là came.
G:Use the base form of know after did not: She did not ___ the answer.|know|knew~known|Sau did not dùng nguyên mẫu.
I ___ tired yesterday. (be)|was|were~am|I ở quá khứ dùng was.
G:Use the past simple. ___ they at school yesterday? (be)|Were|Was~Did|They dùng were; be không cần did.
He ___ a new bag last week. (buy)|bought|buyed~buy|Buy có V2 bất quy tắc bought.
G:Use the past simple. She ___ the room and sat down. (enter)|entered|enters~enter|Chuỗi sự kiện quá khứ dùng V2.`,
  "future-simple": `The phone is ringing. I ___ answer it. (will/be)|will|am~was|Will phù hợp với quyết định ngay lúc nói.
G:She will ___ you tomorrow. (call)|call|calls~calling|Sau will dùng động từ nguyên mẫu.
___ you help me, please? (will)|Will|Do will~Are|Đảo will để tạo câu hỏi.
G:Complete with the short form of will not: He ___ be late.|won’t~won't|willn’t~doesn’t|Will not rút gọn là won’t.
I think they ___ enjoy the trip. (will/are)|will|are~was|Will có thể diễn đạt dự đoán hoặc niềm tin.
G:We will ___ at six. (leave)|leave|leaves~leaving|Will giữ nguyên và đi với nguyên mẫu.
Choose the promise.|I will keep your secret.|I will keeping your secret.~I will keeps your secret.|Lời hứa dùng will + V.
G:She ___ not forget. (will)|will|does~is|Phủ định tương lai đơn dùng will not + V.`,
  "frequency-adverbs": `Choose the usual order.|She often walks to school.|She walks often to school always.~Often she does walks to school.|Often thường đứng trước động từ chính walks.
Put usually in the gap: He is ___ on time.|usually|usual~usually to|Trạng từ tần suất thường đứng sau be.
Choose the natural negative meaning.|I never drink coffee.|I don’t never drink coffee.~I never drinks coffee.|Never đã mang nghĩa phủ định, không thêm don’t.
Ask about frequency: How ___ do you exercise? Three times a week.|often|many~much|How often hỏi tần suất.
Choose the usual order with never.|She is never late.|She never is late always.~She is late never always.|Với be, trạng từ never thường đứng sau is.
Use the frequency word meaning every time: She ___ checks her work.|always|never~rarely|Always nghĩa là lần nào cũng vậy.
Which phrase means two times a week?|twice a week|once a week~every two weeks|Twice nghĩa là hai lần.
Use the word meaning not at any time: He ___ smokes.|never|always~often|Never diễn đạt không bao giờ.`,
  "short-adjective-comparisons": `This bag is ___ than mine. (small)|smaller|smallest~more smaller|So sánh hai vật dùng smaller + than.
Mai is the ___ student here. (tall)|tallest|taller~more tall|Có the và so với cả nhóm, dùng tallest.
This box is ___ than that one. (big)|bigger|biger~biggest|Big gấp đôi g rồi thêm er.
It is the ___ day this week. (hot)|hottest|hotest~hotter|Hot gấp đôi t ở dạng cao nhất.
Her bag is ___ than mine. (heavy)|heavier|heavyer~heaviest|Phụ âm + y đổi y thành i trước er.
This answer is ___ than the first. (good)|better|gooder~best|Good có dạng so sánh hơn bất quy tắc better.
Choose the correct form.|taller than|more taller than~the taller than|Không dùng more cùng với taller.
This is the ___ box here. (large)|largest|larger~largeest|Large đã có e, chỉ thêm st.`,
  "possessive-s": `Choose the form for a book belonging to Nam.|Nam’s book|Nams book~Nams’ book|Một người sở hữu: thêm ’s sau Nam.
Complete with the possessive of children: the ___ toys.|children’s~children's|childrens’~childrens|Children là số nhiều không tận cùng bằng s nên thêm ’s.
Several students share a classroom. Choose the possessive.|the students’ classroom|the students’s classroom~the student classroom|Students đã có s, chỉ thêm dấu nháy.
One teacher owns the desk. Complete: the ___ desk. (teacher)|teacher’s~teacher's|teachers’~teachers|Một giáo viên: teacher’s.
Which phrase normally means one shared room?|Lan and Mai’s room|Lan’s and Mai’s rooms~Lans and Mais room|Một dấu sở hữu cuối nhóm thường chỉ thứ dùng chung.
Complete with the possessive of parents: my ___ car.|parents’~parents'|parents’s~parent|Parents là số nhiều có s nên thêm dấu nháy sau s.
Choose the correct question.|Whose book is this?|Who’s book is this?~Whom book is this?|Whose hỏi sở hữu; who’s thường là who is/has.
Complete with Nam’s or Nam: This book is ___.|Nam’s~Nam's|Nam~Nams|Có thể dùng sở hữu cách đứng độc lập khi vật đã rõ.`,
  "some-any-many-much": `How ___ books do you have? (many/much)|many|much~little|Books đếm được và là số nhiều.
How ___ drinking water is left? (many/much)|much|many~few|Water là danh từ không đếm được.
We have ___ apples. (some/any: ordinary positive statement)|some|any~much|Câu khẳng định thông thường dùng some.
We do not have ___ milk. (some/any)|any|some~many|Câu phủ định thường dùng any.
Would you like ___ tea?|some|many~a few|Lời mời thường dùng some dù là câu hỏi.
We have ___ minutes, so we can check. (a few/a little)|a few|a little~much|Minutes là số nhiều đếm được; a few cho biết vẫn có một ít.
We have ___ time, so we can check. (a little/a few)|a little|a few~many|Time không đếm được nên dùng a little.
There are ___ people here; the room is almost empty. (few/little)|few|little~much|People đếm được; few nhấn mạnh rất ít.`,
  "must-should-might": `This is a rule: You ___ wear a seat belt. (must/might)|must|might~may|Must nêu điều bắt buộc.
Give advice: You ___ get some rest. (should/might)|should|might~must to|Should diễn đạt lời khuyên.
I am not sure. She ___ come later.|might|must to~should to|Might nêu một khả năng chưa chắc.
Use the base form of rest: She should ___.|rest|rests~to rest|Sau should không có to hoặc s.
Which sentence makes printing optional?|You don’t have to print it.|You mustn’t print it.~You must print it.|Don’t have to là không bắt buộc; mustn’t là bị cấm.
This is a no-entry area. You ___ enter. (must not/might)|must not~mustn’t~mustn't|might~should to|Must not diễn đạt điều không được phép làm.
Choose the correct question with should.|Should I call her?|Do should I call her?~Should I calls her?|Đảo should và giữ call nguyên mẫu.
Complete with might or mights: He ___ not be at home.|might|mights~might to|Modal không thêm s cho he.`,
  "first-conditional": `If it ___ tomorrow, we will stay home. (rain)|rains|will rain~rained|Vế if của điều kiện loại 1 thường dùng hiện tại đơn.
If she practises, she ___ improve. (will/would have)|will|would have~is|Kết quả có thể xảy ra ở tương lai dùng will + V.
If you finish early, you ___ leave. (permission)|can|must to~will to|Can cho phép thay vì khẳng định một kết quả chắc chắn.
If you need help, ___ me. (ask)|ask|asking~to ask|Kết quả có thể là một câu mệnh lệnh.
Choose the equivalent sentence: If it rains, we will stay home.|We will stay home if it rains.|We stay home if it will rain.~We would stay if it has rain.|Đổi thứ tự hai vế vẫn giữ thì và quan hệ ý nghĩa.
Use the present simple of get in the if-clause: If she ___ home early, she will call.|gets|will get~getting|Trong mẫu điều kiện loại 1, vế if dùng hiện tại đơn.
Which is the usual first-conditional pattern?|If + present, will + V|If + will, will + V~If + past perfect, will have V3|Loại 1 thường nêu khả năng thực tế ở tương lai.
If he ___ time, he will help. (have)|has|have~will has|He đi với has trong vế if hiện tại đơn.`,
  "going-to": `She ___ going to visit her aunt. (be)|is|are~am|She cần is trước going to.
We are going to ___ tonight. (study)|study|studying~studies|Sau going to dùng động từ nguyên mẫu.
Look at those clouds. It ___ rain.|is going to|going to~are going to|Dự đoán theo dấu hiệu hiện tại; it cần is.
___ they going to travel? (be)|Are|Is~Do|Đảo are lên trước they để hỏi.
Choose the negative sentence.|We aren’t going to move.|We don’t going to move.~We aren’t go to moving.|Phủ định bằng not sau be, không thêm do.
I ___ going to cook tonight. (be)|am|is~are|I dùng am.
Which commonly describes an existing plan?|I am going to study tonight.|I am study tonight.~I going study tonight.|Going to có thể nêu ý định đã có trước lúc nói.
He is not going to ___ the car. (sell)|sell|sells~selling|Phủ định không thay đổi dạng nguyên mẫu sau to.`,
  "used-to": `I ___ walk to school, but now I take the bus.|used to|am used to~use to was|Used to + V nêu thói quen quá khứ nay khác.
Did you ___ to live here? (use)|use|used~using|Sau did dùng use trong mẫu chuẩn.
She didn’t ___ to like coffee. (use)|use|used~using|Didn’t đã đánh dấu quá khứ nên dùng use.
I am used to ___ early. (get up)|getting up|get up~got up|Be used to + V-ing nghĩa là đã quen.
Which sentence describes becoming familiar?|I am getting used to the noise.|I used to the noise.~I get used make noise.|Get used to là quá trình trở nên quen thuộc.
This building used to ___ a cinema. (be)|be|was~being|Sau used to dùng nguyên mẫu be.
Which sentence describes a past habit?|I used to work at night.|I am used to working at night.~I get used to working at night.|Used to work khác be/get used to working.
She is used to ___ alone. (travel)|travelling~traveling|travel~travelled|Sau be used to là V-ing; cả chính tả Anh/ Mỹ đều được chấp nhận.`,
  "as-as-and-the-same-as": `My bag is as ___ as yours. (heavy)|heavy|heavier~heaviest|Giữa as…as dùng tính từ gốc.
She runs as ___ as her brother. (fast)|fast|faster~fastest|Trạng từ giữa as…as cũng giữ dạng gốc.
This road is not as wide ___ that one.|as|than~to|Mẫu là as…as, không dùng than.
Complete the comparison with the same: My bag is the same colour ___ yours.|as|than~with|The same…as là cặp cần nhớ.
Choose the correct phrase.|as tall as|as taller as~as tallest as|Không đưa so sánh hơn vào giữa as…as.
Complete: We have the ___ teacher. (same)|same|same as~as same|The same đứng trước danh từ khi nói có cùng giáo viên.
Box A is not as wide as Box B. Which is wider?|Box B|Box A~They are equal.|Not as wide as nghĩa A hẹp hơn B.
This answer is the same ___ mine. (as/than)|as|than~to|The same có thể đứng độc lập và vẫn đi với as.`,
  "although-and-despite": `___ it rained, we went out.|Although|Despite~In spite of|Phía sau là mệnh đề it rained nên dùng although.
We went out despite the ___. (rain)|rain|rained~it rained|Sau despite có thể là danh từ rain.
M:___ the heavy rain, she kept walking.|Despite|Although~Though|Sau chỗ trống là cụm danh từ the heavy rain, nên dùng despite. Although/though không đứng trực tiếp trước cụm danh từ này.
In spite ___ the noise, I slept well.|of|to~with|Cụm đầy đủ là in spite of.
Choose the standard sentence.|Although it rained, we went out.|Although it rained, but we went out.~Despite it rained, we went out.|Không kết hợp although với but cho cùng hai vế.
Despite the fact ___ it was late, we continued.|that|what~of|The fact that cho phép đưa mệnh đề đầy đủ sau despite.
Choose a noun phrase after because of.|the heavy rain|it rained heavily~it was rain|Because of cần danh từ/cụm danh từ, không phải mệnh đề trần.
Though she ___ tired, she continued. (be: past)|was|were~is being|Sau though vẫn là mệnh đề có chủ ngữ và động từ chia thì.`,
  "question-tags": `She is ready, ___?|isn’t she|doesn’t she~is she not ready|Câu chính khẳng định có is, đuôi thường là isn’t she.
Add a positive question tag: They can’t swim, ___?|can they|can’t they~do they|Câu chính phủ định với can’t, đuôi khẳng định can they.
Lan likes tea, ___?|doesn’t she|isn’t she~don’t she|Likes dùng does ở câu hỏi đuôi; Lan thay bằng she.
Add a negative question tag: They left early, ___?|didn’t they|don’t they~weren’t they|Left là quá khứ đơn của động từ thường, dùng didn’t.
I’m next, ___?|aren’t I|amn’t I~don’t I|Với I am, câu hỏi đuôi phủ định thường dùng aren’t I: I’m next, aren’t I?
Add the usual question tag for a suggestion with Let’s: Let’s go, ___?|shall we|will they~do we|Lời rủ Let’s thường dùng shall we.
She never complains, ___?|does she|doesn’t she~is she|Never đã mang nghĩa phủ định nên đuôi khẳng định.
Add the negative tag with will: You will come, ___?|won’t you|don’t you~aren’t you|Vế chính dùng will, nên đuôi phủ định là won’t you.`,
};
export const exerciseSets = sets;
Object.assign(sets, {
  "perfect-modals": `His car is outside and the lights are on. He must ___ home. (be)|be|been~to be|Suy luận hiện tại dùng must + V, chưa phải modal hoàn thành.
He must ___ forgotten the meeting. (have/be)|have|be~has|Suy luận về việc đã xảy ra dùng must have + V3.
She might have ___ the train. (miss)|missed|miss~missing|Sau modal + have cần V3.
I should ___ checked the address. (have/had)|have|had~has|Should have + V3 diễn đạt việc đáng ra nên làm.
Which sentence expresses a strong negative deduction about the past?|He can’t have finished already.|He can’t finished already.~He mustn’t finished already.|Can’t have + V3 diễn đạt suy luận rằng việc đó không thể đã xảy ra.
You needn’t have ___ bread; we had some. (buy)|bought|buy~buyed|Needn’t have cho biết đã mua nhưng không cần; buy có V3 bought.
We shouldn’t have left so late. What does the speaker suggest?|Leaving that late was a mistake.|They did not leave late.~They must leave later next time.|Shouldn’t have thường đánh giá một việc đã làm là không nên.
He could have ___ us, but he chose not to. (help)|helped|help~helping|Modal hoàn thành dùng have + V3 để nhìn về khả năng quá khứ.`,
  "perfect-gerunds": `Use the perfect -ing form: He admitted ___ the answer. (copy)|having copied|to have copied~have copying|Sau admitted có thể dùng having + V3 để nhấn mạnh việc xảy ra trước.
Use the perfect -ing form: She was proud of ___ the course. (finish)|having finished|have finished~to have finish|Sau giới từ of, dùng dạng ing; dạng hoàn thành là having finished.
Choose the negative perfect -ing form.|not having asked|having not ask~not have asked|Not đứng trước having + V3.
Use the perfect passive -ing form: He denied ___ about the change. (tell)|having been told|having told~to be told|Chủ thể nhận thông tin: having been + V3 told.
M:In “She admitted having made a mistake”, what is having made?|A perfect gerund used as an object.|A finite question.~A future-time clause.|Having made là danh động từ hoàn thành làm tân ngữ sau admitted, tức là điều cô ấy thừa nhận.
Complete the perfect -ing form: She regretted not ___ asked for help.|having|have~to have|Cấu trúc not having + V3 diễn đạt hành động trước đó.
Choose a participle clause, not an -ing object after a verb.|Having finished her work, she went home.|She admitted having made a mistake.~He denied having copied it.|Cụm đầu câu bổ sung hoàn cảnh cho she went home là mệnh đề phân từ.
Use the perfect -ing form of see: He denied ___ the message.|having seen|having saw~to having see|See có V3 seen; deny đi với V-ing.`,
  "cleft-sentences": `It was Lan ___ called me. (who/which)|who|which~where|Nhấn mạnh người làm chủ thể có thể dùng who hoặc that.
It was yesterday ___ Lan called me. (that/who)|that|who~which person|Nhấn mạnh cụm thời gian trong it-cleft dùng that trong mẫu này.
Choose the cleft sentence focusing on the book.|It was this book that I wanted.|It was this book that I wanted it.~This book wanted it was.|Không lặp it vì this book đã là thành phần được nhấn mạnh.
It ___ Lan who called yesterday. (be: past)|was|were~did|Sự việc quá khứ dùng It was trong mẫu đang luyện.
What I need ___ a short break. (be: singular focus)|is|are~do|What-cleft nối mệnh đề chủ ngữ với một cụm số ít bằng is.
It was in the library ___ we met. (that/who)|that|who~whose|Địa điểm là thành phần nhấn mạnh, theo sau bằng that.
Which sentence focuses on the person?|It was Lan who called me yesterday.|It was yesterday that Lan called me.~It was in Hanoi that Lan called me.|Lan là phần ngay sau It was, nên đó là trọng tâm.
What surprised me ___ her answer. (be: past)|was|were~did|Dùng be để nối What surprised me với phần nhấn mạnh.`,
  "participle-clauses": `___ home, I met an old friend. (walk: active)|Walking|Walked~To walked|I là người đi bộ; dùng V-ing cho hoạt động đi kèm.
___ in simple English, the guide is easy to follow. (write: passive)|Written|Writing~Wrote|Guide nhận hành động viết nên dùng V3 written.
Having ___ the address, we set off. (check)|checked|checking~check|Having + V3 nhấn mạnh kiểm tra xong trước khi đi.
Having been ___, they were more careful. (warn)|warned|warning~warn|Dạng hoàn thành bị động là having been + V3.
Which sentence clearly makes the person the door-opener?|Opening the door, I saw a cat.|Opening the door, a cat ran out.~Opening the door, the weather changed.|Chủ ngữ câu chính I phải là người thực hiện opening.
___ the answer, she raised her hand. (know: active)|Knowing|Known~Knew|She biết đáp án nên dùng cụm chủ động Knowing.
Choose the form showing a completed earlier action.|Having finished, she went home.|Finishing to have, she went home.~Had finishing, she went home.|Having finished làm rõ việc hoàn thành trước việc về nhà.
___ by the news, he said nothing. (surprise: passive)|Surprised|Surprising~Surprise|He nhận tác động gây ngạc nhiên, dùng V3.`,
  "subject-verb-agreement": `The box of pencils ___ on the desk. (be)|is|are~am|Danh từ chính box là số ít; of pencils không đổi số của chủ ngữ.
The students in this room ___ ready. (be)|are|is~am|Danh từ chính students là số nhiều.
Each of the students ___ a book. (have)|has|have~having|Each là chủ thể số ít trong mẫu chuẩn.
The number of students ___ increasing. (be)|is|are~am|The number of nói một con số, dùng số ít.
A number of students ___ absent. (be)|are|is~am|A number of nghĩa là một số hoặc nhiều, và đi với động từ số nhiều.
Neither the teacher nor the students ___ late. (be)|are|is~am|Theo quy tắc gần nhất đang luyện, students ở gần động từ nên dùng are.
Either the students or the teacher ___ coming. (be)|is|are~am|Teacher ở gần động từ và là số ít nên dùng is.
Ten minutes ___ enough. (be: one amount of time)|is|are~am|Cả khoảng mười phút được xem là một lượng thời gian.
Half of the water ___ gone. (be)|is|are~am|Với phân lượng, water không đếm được nên dùng is.
Half of the students ___ waiting. (be)|are|is~am|Students đếm được số nhiều nên dùng are.`,
  "third-conditional": `If I had left earlier, I ___ have caught the bus.|would|will~had|Kết quả giả định quá khứ dùng would have + V3.
If she ___ checked, she would have found the error. (have)|had|has~would have|Vế if loại 3 dùng had + V3.
If you had called, I could have ___ you. (help)|helped|help~helping|Could have + V3 nhìn lại khả năng đã có.
If I had saved the file, I would not have ___ my work. (lose)|lost|lose~losing|V3 của lose là lost.
What does “If I had left earlier, I would have caught the bus” normally imply?|I did not leave early enough and missed the bus.|I certainly caught the bus.~I will catch the next bus.|Điều kiện loại 3 thường tưởng tượng lại điều trái với quá khứ thực tế.
If we had taken a taxi, we might have ___ on time. (arrive)|arrived|arrive~arriving|Might have + V3 nêu kết quả quá khứ có thể đã khác.
Choose the third-conditional pattern.|If + had + V3, would have + V3|If + would have + V3, will + V~If + present, had + V3|Không dùng would have trong vế if của mẫu chuẩn này.
She would have come if she ___ known. (have)|had|has~would have|Known cần had ở vế điều kiện quá khứ.`,
  "mixed-conditionals": `If I had slept earlier, I ___ not be tired now.|would|will~had|Điều kiện quá khứ, kết quả hiện tại: would + V.
If I ___ French, I would have understood yesterday’s talk. (speak: present ability)|spoke|had speak~will speak|Dạng quá khứ spoke giả định khả năng hiện tại, kết quả thuộc hôm qua.
If she had taken the job, she ___ live abroad now.|would|would have~had|Live now là kết quả hiện tại, không dùng would have live.
If he were more careful, he would not have ___ that mistake. (make)|made|make~making|Kết quả quá khứ cần have + V3 made.
Which sentence links a past condition to a present result?|If I had studied medicine, I would be a doctor now.|If I study, I will pass.~If I had left, I would have arrived.|Had studied thuộc quá khứ; would be now thuộc hiện tại.
If I had accepted the offer, I ___ be working there now. (would/will)|would|will~had|Kết quả hiện tại giả định có thể dùng would be + V-ing.
Which part describes the past in “If I spoke French, I would have understood yesterday’s talk”?|I would have understood yesterday’s talk.|If I spoke French.~Both parts must describe yesterday.|V2 trong if-part giả định trạng thái hiện tại; would have + V3 là kết quả quá khứ.
If I had slept well, I would not ___ tired now. (be)|be|been~being have|Sau would not dùng nguyên mẫu be.`,
  "special-passives": `I had my bike ___. (repair)|repaired|repair~repairing|Have + vật + V3: sắp xếp cho người khác làm.
She is getting her hair ___. (cut)|cut|cutting~to cut|V3 của cut giữ nguyên; get + vật + V3.
It is ___ that the bridge is safe. (say)|said|say~saying|Mẫu bị động tường thuật là It is said that…
The bridge is said ___ safe. (be)|to be|being~be|Đưa bridge lên đầu thì theo sau said bằng to-infinitive.
He is believed ___ yesterday.|to have left|to leave yesterday~having leave|Hành động rời đi có trước thời điểm tin tưởng: to have + V3.
Use the perfect infinitive of finish: She is said ___ already.|to have finished|to have finish~having finished|Dạng hoàn thành to have + V3 thể hiện việc đã xong trước.
Who normally repairs the bike in “I had my bike repaired”?|Someone else.|I certainly repaired it myself.~Nobody repaired it.|Causative thường nói ta nhờ hoặc thuê người làm.
It was ___ that the road was closed. (report)|reported|reporting~report|Sau was ở mẫu tường thuật bị động dùng V3 reported.`,
  "double-comparatives": `The more you practise, the ___ it gets. (easy)|easier|more easier~easiest|Hai vế dùng so sánh hơn; easy → easier.
The earlier we leave, the ___ we arrive. (soon)|sooner|soonest~more soonest|Dùng sooner để nối hai thay đổi tương ứng.
The ___ carefully you read, the fewer mistakes you make.|more|most~much|Trạng từ dài carefully dùng more carefully.
The less you sleep, the ___ you feel. (tired)|more tired|tiredest~most tired|So sánh hơn của tired trong mẫu này dùng more tired.
Which describes one continuing change, not two connected changes?|It is getting colder and colder.|The more I read, the more I learn.~The earlier we leave, the sooner we arrive.|Comparative + and + comparative diễn tả một xu hướng tiếp diễn.
The more books I read, the more I ___. (learn)|learn|learning~to learn|Sau cụm so sánh vẫn cần một mệnh đề có động từ chia phù hợp.
Choose the correct pattern.|The more you read, the more you learn.|More you read, more you learn.~The most you read, the most you learn.|Cả hai vế của mẫu tương quan đều có the + so sánh hơn.
It is becoming more and more ___. (useful)|useful|usefuller~most useful|More and more đã mang ý so sánh, không thêm dấu hiệu khác vào useful.`,
  inversion: `Never ___ I seen such a view. (have)|have|do~am|Có present perfect nên đảo have lên trước I.
Rarely ___ she arrive late. (do)|does|do~is|Hiện tại đơn ngôi ba cần does; arrive giữ nguyên mẫu.
Seldom did we ___ in those days. (meet)|meet|met~meeting|Sau did không giữ V2.
Hardly had we sat down ___ the phone rang.|when~before|than~that|Hardly…when và hardly…before đều có thể nói hai việc xảy ra sát nhau. No sooner mới đi với than.
No sooner had I arrived ___ it started raining.|than|when~that|No sooner đi với than, không phải when.
Not only ___ she help, but she also stayed late. (do: past)|did|does~had to|Sự việc quá khứ với động từ thường cần did để đảo.
Choose the correct inversion.|Only when I read the email did I understand.|Only when did I read the email I understood.~Only when I read the email I did understood.|Only when + mệnh đề không tự đảo bên trong; đảo ở mệnh đề chính.
___ I known, I would have helped. (if-less past condition)|Had|Have~Did|Had I known tương đương If I had known.
Choose the ordinary order when the negative word is the subject.|Nobody came.|Nobody did came.~Nobody came did.|Nobody là chủ ngữ nên không gây kiểu đảo trợ động từ đang học.
Not until everyone left ___ he speak. (do: past)|did|had~does|Đảo ở mệnh đề chính did he speak, không đảo trong until-clause.`,
  instructions: `Choose the instruction.|Open your book.|Opens your book.~To opening your book.|Mệnh lệnh bắt đầu bằng động từ nguyên mẫu.
Complete the negative instruction: ___ run here. (do not: short form)|Don’t~Don't|Not~Doesn’t|Phủ định mệnh lệnh dùng Don’t + V.
Choose the polite request.|Please sit down.|Please sitting down.~Please to sit down.|Please không đổi dạng động từ sau nó.
First, ___ the question. (read)|read|reads~reading|Trong bước hướng dẫn, dùng nguyên mẫu đầu câu.
Choose the correct negative instruction.|Do not touch the screen.|Not touch the screen.~Does not touch the screen.|Mệnh lệnh phủ định cần do not, không phải chỉ not.
Please don’t ___ your ticket. (forget)|forget|forgets~to forget|Sau don’t là nguyên mẫu không to.
Which word usually introduces the last step?|Finally|First~Before first|Finally báo bước cuối trong một chuỗi.
Then, ___ an answer. (choose)|choose|chooses~choosing|Mỗi bước chỉ dẫn có thể là câu mệnh lệnh.`,
  "what-and-how-exclamations": `___ a lovely day!|What|How~Which|What đứng trước cụm danh từ a lovely day.
Use What or How: ___ kind you are!|How|What~Which|How nhấn mạnh tính từ kind, sau đó giữ trật tự you are.
What ___ interesting story! (a/an)|an|a~the a|Story số ít cần a/an; interesting mở đầu bằng âm nguyên âm.
What beautiful ___! (flower: plural)|flowers|flower~a flower|What + tính từ + danh từ số nhiều không thêm a.
Choose the correct exclamation.|How quickly she runs!|How quickly does she runs!~What quickly she runs!|How nhấn mạnh trạng từ, không đảo như câu hỏi.
What useful ___! (advice/advices)|advice|advices~an advice|Advice không đếm được nên không có a hoặc s.
Choose the complete pattern.|What a beautiful picture it is!|What beautiful a picture is it!~How a beautiful picture it is!|What đi với cụm danh từ; phần it is giữ trật tự câu kể.
___ interesting the story is! (What/How)|How|What~Which|How + tính từ + S + V là mẫu cảm thán.`,
  "advanced-reporting": `She advised me ___ a break. (take)|to take|taking~take|Advise + người + to-V.
He admitted ___ a mistake. (make)|making~having made|to make~make|Admit đi với V-ing. Cả making và having made đều đúng ở đây; having made nhấn mạnh lỗi đã xảy ra trước lúc thừa nhận.
They accused him ___ lying.|of|for~to|Học cả cụm accuse someone of + V-ing.
She apologised for ___ late. (arrive)|arriving~having arrived|to arrive~arrive|Sau for dùng dạng -ing. Arriving và having arrived đều đúng; dạng hoàn thành nhấn mạnh việc đến muộn xảy ra trước lúc xin lỗi.
He promised ___ me.|to call|calling~call|Promise thường dùng to-V.
She suggested ___ the bus. (take)|taking|to take~take|Suggest + V-ing; không dùng suggest to take trong mẫu này.
They warned us ___ the wire.|not to touch|to not touching~not touch|Warn + người + not to-V để báo không nên làm.
He insisted ___ paying. (on/of)|on|of~to|Insist on + V-ing.`,
  "linking-clauses": `We stayed inside ___ it rained.|because|because of~due to|Sau chỗ trống là mệnh đề it rained nên dùng because.
Complete the cause phrase: We stayed inside because ___ the rain.|of|that~to|Because of đi với cụm danh từ the rain.
___ she was tired, she continued.|Although|Despite~In spite of|Có chủ ngữ và động từ sau chỗ trống nên dùng although.
Despite ___ tired, she continued. (be)|being|was~to was|Sau despite có thể dùng V-ing.
I left early ___ catch the bus.|to|for~so|To + V diễn đạt mục đích khi cùng người thực hiện.
Use the two-word connector for purpose: I spoke slowly so ___ everyone could follow.|that|to~as|So that + mệnh đề có thể nêu rõ người nhận kết quả mong muốn.
It was ___ cold that we stayed inside.|so|such~so that|So + tính từ + that; such cần cụm danh từ.
It was such ___ useful guide that I read it twice. (a/an)|a|an~the a|Useful có âm đầu /j/ nên dùng a trong such a useful guide.`,
});
Object.assign(sets, {
  "past-continuous": `At eight last night, I ___ dinner. (cook)|was cooking|am cooking~were cooking|Mốc quá khứ và hành động đang diễn ra: was + cooking.
G:Use the past continuous. They ___ when I arrived. (read: in progress)|were reading|was reading~are reading|They dùng were; hành động đã diễn ra khi tôi đến.
I was walking when the phone ___. (ring)|rang|was ring~ring|Sự kiện ngắn xen vào dùng quá khứ đơn rang.
G:Use the past continuous. ___ she sleeping at midnight? (be)|Was|Were~Did|Câu hỏi tiếp diễn quá khứ đảo was trước she.
While I was cooking, she ___ the table. (set: in progress)|was setting|is setting~were setting|Hai hành động cùng đang diễn ra có thể đều dùng quá khứ tiếp diễn.
G:Use the past continuous. We ___ not listening at that moment. (be)|were|was~did|We đi với were; phủ định bằng were not.
Choose the meaning: When I arrived, they were eating.|The meal was already in progress.|They started eating only after I arrived.~They never ate.|Were eating đặt ta giữa hoạt động lúc tôi đến.
G:Use the past continuous. He was ___ home when it began to rain. (run)|running|runing~ran|Sau was cần V-ing; run gấp đôi n.`,
  "present-perfect": `She ___ her homework already. (finish)|has finished|have finished~has finish|She cần has; sau has dùng V3 finished.
G:Use the present perfect. I ___ three chapters so far. (read)|have read|has read~have reading|I dùng have; so far nối kết quả với hiện tại.
Have you ___ visited Hue? (ever/never: a neutral experience question)|ever|never already~yesterday|Câu hỏi kinh nghiệm trung tính thường dùng ever.
G:We have lived here ___ 2020. (since/for)|since|for~during|2020 là mốc bắt đầu, dùng since.
She has waited ___ an hour. (since/for)|for|since~ago|An hour là độ dài thời gian, dùng for.
G:I have not finished ___. (yet/already: ordinary negative)|yet|already ever~yesterday|Yet thường đặt cuối câu phủ định.
She has gone to the library. Where is she likely to be?|Away; she has not returned yet.|She has already returned home.~She has never visited a library.|Has gone nói đã đi và chưa về; has been thường là đã đi rồi về.
Use the past simple with yesterday: I ___ her yesterday. (meet)|met|have met~have meet|Yesterday chỉ thời gian đã kết thúc nên dùng past simple.`,
  "passive-voice": `They clean the room daily. The room ___ daily.|is cleaned|is clean~are cleaned|Room là số ít; bị động hiện tại đơn dùng is + V3.
The letter was ___ yesterday. (send)|sent|send~sending|Sau was ở bị động cần V3 sent.
The files ___ checked every morning. (be)|are|is~am|Files là số nhiều; hiện tại đơn dùng are.
The bridge ___ last year. (repair: passive)|was repaired|is repaired~was repair|Last year cần quá khứ; bị động là was repaired.
They are checking the form. The form ___.|is being checked|is checked being~is checking|Giữ tiếp diễn hiện tại bằng is being + V3.
The work has been ___. (finish)|finished|finishing~finish|Bị động hoàn thành dùng has been + V3.
Choose the correct passive.|It was written by her.|It was wrote by she.~It written by her.|Write → written; sau by dùng her.
The door ___ open yesterday. (leave: past passive)|was left|is leaving~was leave|Leave có V3 left; quá khứ bị động cần was left.`,
  "reported-speech": `Lan said, “I am tired.” Lan said that she ___ tired.|was|were~be|Kể lại từ mốc quá khứ thông thường: am → was, I → she.
He ___ me that he was busy. (say/tell: past)|told|said~telled|Có người nghe me thì dùng told me.
Report with backshift: “I am ready.” She said she ___ ready.|was|is~were|Am trong lời của người nói lùi về was khi kể lại về she.
“Are you ready?” He asked ___ I was ready. (if/that)|if|that~what|Câu hỏi Yes/No được tường thuật bằng if/whether.
Choose the correct report of “Where do you live?”|She asked where I lived.|She asked where did I live.~She asked where I did lived.|Câu hỏi gián tiếp dùng trật tự câu kể, không giữ đảo did.
Report the request: “Please wait.” She asked me ___ wait.|to|for~that|Yêu cầu: ask + người + to-V.
The fact remains true. Which report can keep the present?|She said that water boils at 100°C at standard pressure.|She said that water boil at 100°C.~She said that water boiling at 100°C.|Thông tin còn đúng có thể giữ hiện tại; không bắt buộc lùi mọi thì.
Report Monday’s words on Wednesday: “I will come tomorrow.” She said she would come the ___ day.|next~following|last~same|The next day và the following day đều chỉ thứ Ba, tính từ lúc cô ấy nói vào thứ Hai.`,
  "gerunds-and-infinitives": `I enjoy ___ in the evening. (read)|reading|to read~read|Enjoy đi với V-ing.
She decided ___ early. (leave)|to leave|leaving~leave|Decide đi với to-V.
Would you mind ___ here? (wait)|waiting|to wait~wait|Mind + V-ing.
They asked us ___ quietly. (work)|to work|working~work|Ask + người + to-V.
Let me ___ it. (explain)|explain|to explain~explaining|Let + người + nguyên mẫu không to.
I look forward to ___ from you. (hear)|hearing|hear~to hear|To trong look forward to là giới từ, sau nó dùng V-ing.
He stopped to drink water. What did he do?|He paused another activity to get a drink.|He gave up drinking water.~He refused to drink water.|Stop to do là dừng việc khác để làm việc này.
Please remember ___ the door before leaving. (lock)|to lock|locking~lock|Đây là lời nhắc việc cần làm sau đó: remember to lock.`,
  "past-perfect": `The bus ___ before we reached the stop. (leave)|had left|has left~had leave|Bus rời đi trước mốc quá khứ reached, dùng had left.
G:Use the past perfect. She could not enter because she ___ her key. (forget)|had forgotten|has forget~had forgot|Quên chìa khóa xảy ra trước kết quả không vào được; V3 forgotten.
___ he finished before you arrived? (have: past perfect)|Had|Has~Did|Câu hỏi quá khứ hoàn thành đưa had lên đầu.
G:Use the past perfect. I had never ___ before that trip. (fly)|flown|flew~flying|Sau had dùng V3 flown.
Choose the earlier event: When we arrived, the film had started.|The film started.|We arrived.~Both must have happened at exactly the same moment.|Had started đánh dấu sự kiện có trước arrived.
G:Use the past perfect. By the time I called, they ___ home. (go)|had gone|have went~had went|Sau had dùng V3 gone; mốc gọi điện cũng ở quá khứ.
Choose the negative form.|She had not finished.|She did not had finished.~She had not finish.|Phủ định had + not + V3.
G:Use the past perfect. We ___ already eaten when she came. (have: past perfect)|had|have~has|Mốc nhìn quá khứ came yêu cầu had already eaten.`,
  "second-conditional": `If I had more time, I ___ learn the piano.|would|will~have|Giả định khác hiện tại dùng would + V ở kết quả.
If I ___ you, I would ask the teacher. (be: formal advice)|were|am~will be|If I were you là mẫu khuyên nhủ giả định quen thuộc.
If she ___ nearer, we could meet often. (live)|lived|lives~will live|Vế if loại 2 dùng dạng quá khứ để tạo giả định.
If he had a car, he could ___ to work. (drive)|drive|drives~drove|Sau could dùng nguyên mẫu.
Which sentence imagines a different present?|If I had more money, I would travel.|If I have time, I will call.~I travelled yesterday.|Had + would ở đây không kể quá khứ mà nêu giả định hiện tại.
If it ___ cheaper, I would buy it. (be: formal hypothetical)|were|is~will be|Were dùng trong giả định trang trọng với it.
Choose the usual pattern.|If + past, would + V|If + would, will + V~If + present, had + V3|Vế if loại 2 dùng quá khứ; kết quả dùng would/could + V.
If I knew the answer, I ___ tell you. (would/will)|would|will~had|Kết quả của giả định loại 2 thường dùng would.`,
  "wish-present": `I wish I ___ more time now. (have)|had|have~will have|Wish + dạng quá khứ diễn đạt hiện tại không như mong muốn.
She wishes she ___ nearer school. (live)|lived|lives~will live|Lived ở đây là giả định hiện tại, không kể nơi ở trước đây.
I wish I ___ taller. (be: formal)|were|am~will be|Dạng giả định trang trọng dùng were.
I wish I ___ swim. (can)|could|can~will can|Ước khả năng hiện tại dùng could.
Which sentence asks for a change in someone’s behaviour?|I wish they would be quieter.|I wish they are quieter.~I wish they will been quieter.|Wish + would có thể mong người khác thay đổi hành vi.
We wish we ___ stay longer. (can)|could|can~are can|Could diễn đạt khả năng mong muốn còn thiếu.
Choose the meaning of “I wish I had a car.”|I do not have a car, and I want one.|I owned a car last year.~I will certainly buy a car tomorrow.|Wish + had đang nói mong ước ở hiện tại.
He wishes he ___ the answer. (know)|knew|knows~will know|Wish về hiện tại dùng dạng quá khứ knew.`,
  "relative-clauses": `The woman ___ teaches us is kind. (who/which)|who|which~where|Chủ thể là người, dùng who.
This is the book ___ I borrowed. (which/who)|which|who~where|Book là vật và là tân ngữ của borrowed.
I know a girl ___ father is a doctor.|whose|who~which|Whose đứng trước danh từ father để chỉ sở hữu.
This is the town ___ I grew up. (where/which)|where|which~who|Khoảng trống thay cụm nơi chốn: grew up in that town.
This is the town ___ I visited. (which/where)|which|where~when|Visited cần tân ngữ trực tiếp; không chọn where chỉ vì town là nơi chốn.
I remember the day ___ we met. (when/who)|when|who~whose|When bổ nghĩa cho thời gian day.
Choose the correct extra-information clause.|Lan, who lives next door, is a doctor.|Lan, that lives next door, is a doctor.~Lan, who lives next door is a doctor.|Mệnh đề bổ sung dùng who và hai dấu phẩy, không dùng that.
Use who or that: The boy ___ sits here is my friend.|who~that|where~whose|Mệnh đề xác định chỉ người có thể dùng who hoặc that.`,
  "phrasal-verbs": `Please look ___ this word in a dictionary.|up|after~off|Look up là tra cứu.
G:Complete the phrase meaning take care of: She looks ___ her younger brother.|after|up~off|Look after là chăm sóc; cụm này không tách như look up.
We need to ___ the meeting until Friday.|put off|put on~give back|Put off diễn đạt hoãn.
G:Complete the phrase meaning lower the volume: Please turn ___ the music; it is too loud.|down|up~over|Turn down là giảm âm lượng nhưng vẫn để nhạc phát. Turn off là tắt hẳn nên không đúng nghĩa được yêu cầu.
Choose the correct pronoun position.|Look it up.|Look up it.~Look after it up.|Với nghĩa tra cứu, look up tách được và đại từ phải đứng giữa.
Please give the book ___ when you finish. (back/up)|back|up~off|Give back là trả lại.
She ___ swimming last year as a new hobby.|took up|took off~turned off|Take up có thể là bắt đầu một hoạt động/sở thích.
G:Complete the phrase meaning stop trying: Do not give ___ after one mistake.|up|back~on|Give up là từ bỏ.`,
  "tenses-and-time-clauses": `She ___ to work every day. (walk)|walks|is walk~walking|Thói quen với she dùng hiện tại đơn và thêm s.
Look! It ___ outside. (rain)|is raining|rains yesterday~are raining|Việc đang diễn ra dùng is raining.
I ___ three pages so far. (read)|have read|had reading~has read|Kết quả tính đến hiện tại dùng have + V3.
G:Use the present perfect continuous of study. She ___ for an hour and is still studying. (study: focus on duration)|has been studying|has studying~have been study|Hoạt động kéo dài đến hiện tại dùng has been + V-ing.
We ___ the science museum yesterday. (visit)|visited|have visited yesterday~visit|Mốc yesterday đã xong nên dùng quá khứ đơn.
G:Use the past continuous of cook. I ___ when the phone rang. (cook: in progress)|was cooking|am cooking~were cook|Quá khứ tiếp diễn làm nền cho rang.
The bus ___ before we arrived. (leave)|had left|has left~had leave|Rời đi trước một mốc quá khứ dùng had + V3.
G:Use the past perfect continuous of run. He was tired because he ___ all morning. (run: focus on process)|had been running|has been run~had running|Nhấn mạnh quá trình trước tình trạng quá khứ bằng had been + V-ing.
I think she ___ enjoy it. (will/be)|will|is~was|Một dự đoán có thể dùng will.
G:Use the future continuous of take. At ten tomorrow, I ___ an exam. (take: in progress)|will be taking|will taking~will be take|Đang diễn ra tại mốc tương lai dùng will be + V-ing.
By Friday, we ___ the report. (finish)|will have finished|will have finish~will finished|Hoàn tất trước hạn tương lai dùng will have + V3.
G:Use the future perfect continuous of learn. By June, I ___ English for two years. (learn: focus on duration)|will have been learning|will have learning~will been learning|Thời lượng đến mốc tương lai dùng will have been + V-ing.`,
  "long-adjective-comparisons": `This guide is ___ than the old one. (useful)|more useful|usefuller~most useful|Useful thường dùng more, không thêm er.
It is the ___ chapter. (interesting)|most interesting|more interesting~interestingest|So sánh cao nhất của tính từ dài dùng most sau the.
The new route is ___ shorter.|much|very~many|Much có thể tăng cường dạng so sánh hơn; very thường không dùng trực tiếp như vậy.
This option is ___ expensive than that one. (less/least)|less|least~little|Less là mức thấp hơn khi so sánh hai thứ.
This answer is ___ than mine. (good)|better|more better~best|Good → better; không dùng more better.
She explains more ___ than I do. (clear)|clearly|clearer~clearness|Đang mô tả explains nên dùng trạng từ clearly sau more.
Choose the correct superlative of useful.|the most useful|the more usefulest~the most usefullest|Không chồng most với đuôi est.
Today’s result is ___ than yesterday’s. (bad)|worse|badder~worst|Bad có dạng so sánh hơn worse.`,
  "modal-passives": `The files must ___ before noon. (check: passive)|be checked|checked~be check|Bị động sau modal cần be + V3.
This problem can be ___. (solve)|solved|solve~solving|Sau be ở bị động dùng V3 solved.
___ the date be changed? (can)|Can|Does~Is can|Đảo modal can để hỏi.
The door must not be ___ open. (leave)|left|leave~leaving|Leave có V3 left; giữ modal + not + be + V3.
Choose the passive of “They should send the email.”|The email should be sent.|The email should sent.~The email should be send.|Giữ should và đổi send sang be sent.
The form may ___ signed later. (be)|be|been~being to|Sau may dùng be nguyên mẫu.
Which sentence gives advice, not a requirement?|The work should be checked.|The work must be checked.~The work has to be checked.|Should thường là nên làm; must/have to là yêu cầu.
The report cannot be ___. (publish)|published|publish~publishing|Cannot + be + V3 là phủ định khả năng bị động.`,
  "reduced-relative-clauses": `The woman ___ outside is my aunt. (wait: active)|waiting|waited~to waited|Người phụ nữ đang thực hiện hành động, dùng V-ing.
The letter ___ yesterday has arrived. (send: passive)|sent|sending~send|Lá thư nhận hành động gửi, dùng V3 sent.
She was the first student ___ the task.|to finish|finishing to~finished to|Sau the first student thường dùng to-V trong nghĩa người đầu tiên hoàn thành.
The books ___ by this author are popular. (write: passive)|written|writing~wrote|Books nhận hành động viết nên dùng V3 written.
Choose a reduced form of “students who wish to join”.|students wishing to join|students wished to join~students who wishing join|Danh từ students là chủ thể wish; mẫu V-ing giữ quan hệ chủ động.
This is the next task ___ completed. (to be/to)|to be|to~being to|Công việc nhận hành động hoàn tất: to be completed.
Which sentence uses an active reduced relative clause?|The man standing there is my uncle.|The letter sent yesterday arrived.~The first person to arrive wins.|Standing là V-ing chủ động bổ nghĩa man.
The files ___ here are important. (store: passive)|stored|storing~store|Files được lưu, nên dùng V3 stored.`,
});
export function buildPractice(lesson) {
  const source = sets[lesson.slug];
  if (!source) throw Error("Missing exercises: " + lesson.slug);
  return source
    .split("\n")
    .filter(Boolean)
    .map((line, i) => {
      let [prompt, answers, distractors, why] = line.split("|");
      const forceChoice = prompt.startsWith("M:");
      const forceGap = prompt.startsWith("G:");
      prompt = prompt.replace(/^[MG]:/, "");
      const accepted = answers.split("~"),
        answer = accepted[0];
      const gap =
        !forceChoice &&
        (forceGap ||
          (i % 2 === 1 &&
            answer.split(/\s+/).length <= 4 &&
            !prompt.startsWith("Choose") &&
            !prompt.startsWith("Which")));
      return {
        id: `g${lesson.grade}-${lesson.slug}-${i + 1}`,
        kind: gap ? "gap" : "choice",
        ...questionText(prompt),
        answer,
        accepted: gap ? gapVariants(accepted) : undefined,
        options: gap ? undefined : [answer, ...distractors.split("~")],
        why,
      };
    })
    .concat(buildExtraPractice(lesson));
}

sets["wish-present"] += `
I wish I ___ the address yesterday. (check: past regret)|had checked|checked now~will check|Tiếc một việc trong quá khứ dùng wish + had + V3.
If only we had not ___ the bus. (miss)|missed|miss~missing|Sau had not dùng V3 missed.`;
