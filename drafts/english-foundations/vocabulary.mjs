// Selected core vocabulary, not an exhaustive grade-by-grade word list.
// Each row: word/phrase | part of speech | contextual Vietnamese meaning | original example.
const groups = [
  [
    "Con người & gia đình",
    `parent|n|bố hoặc mẹ|A parent must sign this form.
sibling|n|anh/chị/em ruột|I have one younger sibling.
relative|n|họ hàng|We visit our relatives in summer.
neighbour|n|hàng xóm|Our neighbour grows vegetables.
child|n|đứa trẻ|Each child receives a book.
adult|n|người trưởng thành|An adult should accompany the children.
friend|n|bạn bè|A friend helped me move.
surname|n|họ|Please write your surname here.
age|n|tuổi|What is the minimum age for this course?
relationship|n|mối quan hệ|They have a close relationship.`,
  ],
  [
    "Nhà cửa & đồ dùng",
    `room|n|căn phòng|My room has a small desk.
kitchen|n|nhà bếp|We eat breakfast in the kitchen.
window|n|cửa sổ|Open the window for some fresh air.
chair|n|ghế|There is a chair beside the door.
table|n|bàn|Put the books on the table.
blanket|n|chăn|Take a blanket; it is cold tonight.
mirror|n|gương|The mirror is above the sink.
shelf|n|kệ|The dictionary is on the top shelf.
rent|v|thuê|We rent a small apartment.
tidy|adj|gọn gàng|Keep your workspace tidy.`,
  ],
  [
    "Trường học & việc học",
    `lesson|n|bài học/buổi học|The next lesson starts at ten.
subject|n|môn học|History is my favourite subject.
homework|n|bài tập về nhà|I do my homework after dinner.
exam|n|kỳ thi|The exam lasts ninety minutes.
revise|v|ôn tập (thường dùng trong Anh-Anh)|I revise vocabulary every evening.
explain|v|giải thích|Could you explain this rule?
example|n|ví dụ|Write an example of your own.
mistake|n|lỗi|Making a mistake is part of learning.
knowledge|n|kiến thức|Reading broadens our knowledge.
skill|n|kỹ năng|Writing is a skill you can practise.`,
  ],
  [
    "Số đếm, màu sắc & thời gian",
    `first|ordinal|thứ nhất|This is my first visit to Hue.
second|ordinal|thứ hai|Read the second sentence again.
twelve|number|mười hai|There are twelve students in the group.
hundred|number|trăm|One hundred people attended the event.
blue|adj|màu xanh dương|She carries a blue backpack.
green|adj|màu xanh lá|The leaves are still green.
Monday|n|thứ Hai|The library closes early on Monday.
month|n|tháng|I read two books last month.
quarter|n|một phần tư|We waited for a quarter of an hour.
deadline|n|hạn chót|The application deadline is Friday.`,
  ],
  [
    "Ăn uống & mua sắm",
    `meal|n|bữa ăn|We cook a simple meal together.
rice|n|gạo/cơm|Would you like some rice?
vegetable|n|rau|Try to eat a variety of vegetables.
fruit|n|trái cây|Fresh fruit makes a good snack.
water|n|nước|Please bring enough water.
hungry|adj|đói|I feel hungry after swimming.
order|v|gọi món|We ordered noodles and tea.
price|n|giá|The price includes delivery.
change|n|tiền thừa|Keep the change.
receipt|n|hóa đơn/biên lai mua hàng|Could I have a receipt, please?`,
  ],
  [
    "Sức khỏe & cơ thể",
    `headache|n|đau đầu|I have a headache today.
fever|n|sốt|The child has a fever.
cough|n|cơn ho|Her cough kept her awake.
medicine|n|thuốc|Keep this medicine away from children.
appointment|n|cuộc hẹn|I have a dental appointment tomorrow.
exercise|n|hoạt động tập thể dục|Walking is a useful form of exercise.
healthy|adj|khỏe mạnh/lành mạnh|Sleep is part of a healthy routine.
rest|v|nghỉ ngơi|You should rest after the journey.
recover|v|hồi phục|He is recovering from an illness.
balanced|adj|cân bằng|A balanced diet includes different foods.`,
  ],
  [
    "Sinh hoạt & sở thích",
    `wake up|phrasal v|thức dậy|I wake up before seven.
brush|v|chải/đánh|Brush your teeth before bed.
routine|n|thói quen sinh hoạt|My morning routine is simple.
spend|v|dành (thời gian)/chi tiêu|I spend an hour reading each day.
hobby|n|sở thích|Photography is an enjoyable hobby.
collect|v|sưu tầm|My cousin collects postcards.
practise|v|luyện tập (chính tả Anh-Anh)|We practise speaking in pairs.
relax|v|thư giãn|Music helps me relax.
prefer|v|thích hơn|I prefer walking to driving.
join|v|tham gia|You can join the club next week.`,
  ],
  [
    "Địa điểm & di chuyển",
    `station|n|nhà ga/trạm|The station is across the road.
library|n|thư viện|I borrowed a novel from the library.
hospital|n|bệnh viện|The hospital is near the river.
airport|n|sân bay|We arrived at the airport early.
journey|n|hành trình|The journey took three hours.
ticket|n|vé|You can buy a ticket online.
direction|n|hướng đi|Could you point me in the right direction?
traffic|n|giao thông/xe cộ|Traffic is heavy this morning.
abroad|adv|ở/ra nước ngoài|She plans to study abroad.
accommodation|n|chỗ ở|We need affordable accommodation.`,
  ],
  [
    "Thiên nhiên & môi trường",
    `animal|n|động vật|This animal is active at night.
forest|n|rừng|The path leads into a forest.
river|n|sông|The river flows through the town.
weather|n|thời tiết|The weather changes quickly here.
climate|n|khí hậu|The region has a dry climate.
pollution|n|ô nhiễm|Air pollution affects many cities.
recycle|v|tái chế|We recycle paper and glass.
reduce|v|giảm|Walking can reduce transport costs.
protect|v|bảo vệ|We should protect local wildlife.
sustainable|adj|bền vững|The town is investing in sustainable transport.`,
  ],
  [
    "Công nghệ & truyền thông",
    `device|n|thiết bị|This device measures temperature.
screen|n|màn hình|The screen is too bright.
password|n|mật khẩu|Never share your password.
download|v|tải xuống|Download the worksheet before class.
upload|v|tải lên|Upload your assignment by Friday.
search|v|tìm kiếm|Search the page for a keyword.
source|n|nguồn|Check the source before sharing a claim.
reliable|adj|đáng tin cậy|Use a reliable source of information.
privacy|n|quyền riêng tư|The app provides privacy controls.
artificial intelligence|n phrase|trí tuệ nhân tạo|Artificial intelligence can assist researchers.`,
  ],
  [
    "Nghề nghiệp & tương lai",
    `career|n|sự nghiệp|She is considering a career in education.
apply|v|ứng tuyển/nộp đơn|You can apply for the position online.
interview|n|buổi phỏng vấn|The interview begins at nine.
experience|n|kinh nghiệm|This role requires teaching experience.
qualification|n|bằng cấp/trình độ chuyên môn|What qualifications does the role require?
responsibility|n|trách nhiệm|Checking the equipment is my responsibility.
opportunity|n|cơ hội|This course offers an opportunity to practise.
achieve|v|đạt được|Small steps help us achieve larger goals.
improve|v|cải thiện|Regular practice can improve accuracy.
goal|n|mục tiêu|Set a goal you can measure.`,
  ],
  [
    "Cộng đồng & văn hóa",
    `community|n|cộng đồng|The whole community supports the library.
volunteer|v|làm tình nguyện|We volunteer at a local shelter.
tradition|n|truyền thống|Sharing a meal is a family tradition.
festival|n|lễ hội|The festival attracts visitors every spring.
culture|n|văn hóa|Language reflects culture.
respect|v|tôn trọng|We should respect different opinions.
charity|n|tổ chức/hoạt động từ thiện|The concert raises money for charity.
local|adj|địa phương|We bought food from local farmers.
heritage|n|di sản|The museum preserves our cultural heritage.
generation|n|thế hệ|Each generation faces new challenges.`,
  ],
  [
    "Cảm xúc & tính cách",
    `happy|adj|vui vẻ|I am happy with my progress.
worried|adj|lo lắng|She is worried about the exam.
excited|adj|hào hứng|We are excited about the trip.
boring|adj|gây chán|The long wait was boring.
bored|adj|cảm thấy chán|I felt bored during the wait.
patient|adj|kiên nhẫn|A patient teacher gives learners time.
confident|adj|tự tin|Practice makes me more confident.
curious|adj|tò mò/ham tìm hiểu|Curious students ask useful questions.
honest|adj|trung thực|Please give me an honest answer.
responsible|adj|có trách nhiệm|She is responsible for the schedule.`,
  ],
  [
    "Xã hội & tư duy học thuật",
    `education|n|giáo dục|Everyone should have access to education.
environment|n|môi trường|A quiet environment helps me concentrate.
population|n|dân số|The population of the city is growing.
development|n|sự phát triển|Education contributes to social development.
equality|n|sự bình đẳng|The policy aims to promote equality.
evidence|n|bằng chứng|The claim needs stronger evidence.
benefit|n|lợi ích|What are the benefits of this approach?
challenge|n|thách thức|Finding reliable data is a challenge.
solution|n|giải pháp|We need a practical solution.
impact|n|tác động|Consider the impact on local residents.`,
  ],
  [
    "Cụm từ thực dụng",
    `make a mistake|phrase|mắc lỗi|It is normal to make a mistake while learning.
do homework|phrase|làm bài tập về nhà|I do homework before dinner.
take a break|phrase|nghỉ giải lao|Let us take a break after this exercise.
pay attention|phrase|chú ý|Please pay attention to the ending of the verb.
catch a bus|phrase|bắt/kịp xe buýt|We left early to catch a bus.
make a decision|phrase|đưa ra quyết định|You do not need to make a decision today.
look up|phrasal v|tra cứu|Look the word up in a dictionary.
find out|phrasal v|tìm ra thông tin|We need to find out what happened.
give up|phrasal v|từ bỏ|Do not give up after one difficult lesson.
look after|phrasal v|chăm sóc|She looks after her younger sister.`,
  ],
  [
    "Từ vựng nối ý & viết bài",
    `however|adv|tuy nhiên|The method is simple. However, it takes time.
therefore|adv|vì vậy|The road is closed; therefore, we must turn back.
although|conj|mặc dù|Although it was cold, we went for a walk.
unless|conj|trừ khi/nếu không|We will walk unless it rains.
instead|adv|thay vào đó|I could not call, so I sent a message instead.
especially|adv|đặc biệt là|I enjoy science, especially biology.
in addition|phrase|ngoài ra|In addition, the course includes practice tasks.
for example|phrase|ví dụ|Some verbs are irregular, for example, go and take.
as a result|phrase|kết quả là|The bus was late. As a result, we missed the start.
in contrast|phrase|trái lại; ngược lại|The first room is quiet. In contrast, the second is noisy.`,
  ],
];
export const vocabulary = groups.flatMap(([topic, text], topicIndex) =>
  text.split("\n").map((row, index) => {
    const [term, pos, meaning, example] = row.split("|");
    return {
      id: `vocab-${topicIndex + 1}-${index + 1}`,
      topic,
      term,
      pos,
      meaning,
      example,
    };
  }),
);
export const vocabularyQuestions = vocabulary.map((v) => ({
  id: v.id,
  article: "12",
  section: "vocabulary",
  type: "Từ vựng",
  level: "Củng cố",
  prompt: `Trong câu sau, “${v.term}” nghĩa là gì?\n${v.example}`,
  answer: `${v.term} (${v.pos}): ${v.meaning}.`,
  why: "Nghĩa này gắn với câu ví dụ. Từ có thể có nghĩa khác trong ngữ cảnh khác.",
}));
