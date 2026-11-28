// Authored study notes, not copied dictionary entries. Rows include English context.
const table = (title, columns, rows, note = "") => ({
  title,
  columns,
  rows,
  note,
});
export const topicReference = {
  "some-any-many-much": [
    table(
      "Lượng từ: đếm được hay không đếm được?",
      ["Pattern", "Nghĩa", "Example"],
      [
        [
          "many / a few / few + plural noun",
          "nhiều / một vài / rất ít (không đủ)",
          "I have a few close friends.",
        ],
        [
          "much / a little / little + uncountable noun",
          "nhiều / một ít / rất ít (không đủ)",
          "We have a little time left.",
        ],
        [
          "some / any / a lot of + both types",
          "dùng với cả hai nhóm",
          "There is some milk and there are some apples.",
        ],
        [
          "some in offers / requests",
          "lời mời, đề nghị dù là câu hỏi",
          "Would you like some tea?",
        ],
        [
          "any = no restriction",
          "bất kỳ trong câu khẳng định",
          "You can choose any book.",
        ],
      ],
      "A few/a little mang ý có một ít; few/little thường nhấn mạnh gần như không có. Không áp dụng some = khẳng định, any = nghi vấn một cách tuyệt đối. Much thường tự nhiên hơn trong câu hỏi/phủ định; a lot of phổ biến trong câu khẳng định thông thường.",
    ),
  ],
  "reported-speech": [
    table(
      "Đổi lời nói trực tiếp thành lời kể",
      ["Direct", "Reported", "Điều kiện"],
      [
        [
          "“I am tired.”",
          "She said she was tired.",
          "Lời kể quá khứ, lùi hiện tại đơn về quá khứ đơn.",
        ],
        [
          "“I have finished.”",
          "He said he had finished.",
          "Hiện tại hoàn thành → quá khứ hoàn thành.",
        ],
        [
          "“I will call.”",
          "She said she would call.",
          "Will → would khi lùi thì.",
        ],
        [
          "“Are you ready?”",
          "She asked if I was ready.",
          "If/whether + trật tự câu kể; không đảo was.",
        ],
        [
          "“Where do you live?”",
          "He asked where I lived.",
          "Bỏ do/does; giữ Wh-word.",
        ],
        ["“Please wait.”", "She asked me to wait.", "Ask + người nghe + to-V."],
      ],
      "Không bắt buộc lùi thì nếu nội dung vẫn đúng và người kể muốn nhấn mạnh điều đó. Now/here/today chỉ đổi khi mốc thời gian/nơi chốn thực sự đổi. Say (that)… nhưng tell someone (that)…; không viết tell that hoặc said me.",
    ),
  ],
  "must-should-might": [
    table(
      "Không được làm ≠ không cần làm",
      ["Pattern", "Ý nghĩa", "Example"],
      [
        [
          "must",
          "nghĩa vụ mạnh / suy luận chắc chắn tùy ngữ cảnh",
          "You must wear a helmet.",
        ],
        ["must not / mustn’t", "bị cấm", "You must not park here."],
        ["do not have to", "không bắt buộc", "You do not have to come early."],
        ["should / shouldn’t", "lời khuyên", "You should get some rest."],
        ["might / may", "khả năng có thể xảy ra", "It might rain tonight."],
      ],
      "Mẹo: mustn’t = STOP; don’t have to = OPTIONAL. Không thêm -s sau modal: she can swim, không phải she cans swims. Không gắn may/might với một tỷ lệ chắc chắn cố định.",
    ),
  ],
  "short-adjective-comparisons": [
    table(
      "Chính tả và so sánh bất quy tắc",
      ["Adjective", "Comparative", "Superlative", "Nghĩa"],
      [
        ["tall", "taller", "the tallest", "cao"],
        ["large", "larger", "the largest", "lớn"],
        ["big", "bigger", "the biggest", "to, lớn"],
        ["happy", "happier", "the happiest", "vui"],
        ["good", "better", "the best", "tốt"],
        ["bad", "worse", "the worst", "xấu, tệ"],
        ["far", "farther / further", "the farthest / furthest", "xa"],
      ],
      "Từ tận cùng e thường chỉ thêm -r/-st. Tính từ ngắn có một nguyên âm + một phụ âm cuối thường gấp đôi phụ âm (big), nhưng không gấp đôi w/x/y. Phụ âm + y đổi thành i (happy). Không viết more better hoặc the most tallest. Farther/further đều có thể nói khoảng cách; further còn mang nghĩa thêm nữa.",
    ),
  ],
  "long-adjective-comparisons": [
    table(
      "Chọn dạng so sánh tự nhiên",
      ["Pattern", "Example", "Chú ý"],
      [
        [
          "more + adjective + than",
          "This book is more useful than that one.",
          "Không thêm -er cùng more.",
        ],
        [
          "the most + adjective",
          "This is the most interesting chapter.",
          "Thường có the trong mẫu này.",
        ],
        [
          "less / the least + adjective",
          "This route is less expensive.",
          "Diễn đạt mức độ ít hơn/ít nhất.",
        ],
        [
          "much / far / a little + comparative",
          "This version is much more useful.",
          "Không dùng very trực tiếp trước dạng so sánh hơn.",
        ],
        [
          "two-syllable adjectives vary",
          "cleverer / more clever",
          "Không phải mọi tính từ hai âm tiết đều chỉ dùng more.",
        ],
      ],
      "Học thêm good → better → best; bad → worse → worst. Phân biệt tính từ -ed diễn đạt cảm giác của người (interested) và -ing miêu tả thứ gây cảm giác (interesting).",
    ),
  ],
  inversion: [
    table(
      "Đảo trợ động từ, không đảo tùy ý",
      ["Trigger", "Pattern", "Example"],
      [
        [
          "Never / Rarely / Seldom",
          "negative adverb + auxiliary + S + V",
          "Never have I seen such a view.",
        ],
        [
          "Not until…",
          "chỉ đảo ở mệnh đề chính",
          "Not until I got home did I notice the message.",
        ],
        [
          "Only when…",
          "chỉ đảo ở mệnh đề chính",
          "Only when she explained did I understand.",
        ],
        [
          "Hardly…when",
          "hardly + had + S + V3…when",
          "Hardly had I arrived when it started to rain.",
        ],
        [
          "No sooner…than",
          "no sooner + had + S + V3…than",
          "No sooner had I arrived than it started to rain.",
        ],
        [
          "Not only… but also",
          "đảo ở mệnh đề đầu khi đứng đầu câu",
          "Not only did she help, but she also stayed late.",
        ],
      ],
      "Nếu chưa có trợ động từ, dùng do/does/did rồi đưa động từ chính về nguyên mẫu. Only + chủ ngữ không gây đảo: Only Lan knew the answer. Hardly/scarcely đi với when hoặc before; no sooner đi với than.",
    ),
  ],
  "singular-and-plural-nouns": [
    table(
      "Danh từ số nhiều bất quy tắc thường gặp",
      ["Singular", "Plural", "Nghĩa", "Example"],
      [
        ["child", "children", "đứa trẻ", "The children are playing outside."],
        ["person", "people", "người", "Three people are waiting."],
        ["man", "men", "người đàn ông", "The men are cooking dinner."],
        ["woman", "women", "người phụ nữ", "Two women are talking."],
        ["foot", "feet", "bàn chân", "My feet are cold."],
        ["tooth", "teeth", "răng", "Brush your teeth twice a day."],
        ["mouse", "mice", "con chuột", "There are mice in the field."],
        ["goose", "geese", "con ngỗng", "The geese are near the lake."],
        ["ox", "oxen", "bò đực kéo cày", "The oxen pull the cart."],
        ["sheep", "sheep", "con cừu", "Five sheep are in the field."],
        ["deer", "deer", "con hươu", "We saw two deer."],
        ["fish", "fish", "con cá", "There are three fish in the tank."],
        ["species", "species", "loài", "These species are protected."],
        ["series", "series", "loạt, chuỗi", "These two series are popular."],
      ],
      "Học theo nhóm: đổi nguyên âm (foot → feet), đổi cả dạng (child → children), giữ nguyên (sheep → sheep). People là số nhiều thông dụng của person; persons dùng trong một số ngữ cảnh trang trọng/pháp lý, peoples chỉ các dân tộc. Fish là số nhiều thông thường; fishes có thể dùng khi nói các loài cá khác nhau. Series/species giữ dạng nhưng động từ phụ thuộc nghĩa số ít hay số nhiều.",
    ),
    table(
      "Quy tắc chính tả và ngoại lệ",
      ["Pattern", "Examples", "Cần nhớ"],
      [
        [
          "+ -s",
          "book → books; toy → toys",
          "Đa số danh từ; nguyên âm + y giữ y.",
        ],
        [
          "+ -es",
          "box → boxes; watch → watches",
          "Thường sau s, sh, ch, x; không áp dụng máy móc theo chữ cuối.",
        ],
        [
          "consonant + y → -ies",
          "baby → babies; city → cities",
          "Phụ âm ngay trước y; không phải mọi từ tận cùng y.",
        ],
        [
          "-f/-fe → -ves (một số từ)",
          "leaf → leaves; knife → knives; wife → wives",
          "Ngoại lệ: roof → roofs; belief → beliefs; chef → chefs.",
        ],
        [
          "-o: tra theo từ",
          "tomato → tomatoes; hero → heroes",
          "Nhưng photo → photos; piano → pianos.",
        ],
      ],
      "Danh từ không đếm được như information, advice, furniture không thêm -s trong nghĩa thông thường: some advice, two pieces of advice. Không viết childs, informations hay a furniture.",
    ),
  ],
  "a-and-an": [
    table(
      "Nguyên âm, phụ âm và cách chọn a/an",
      ["Khái niệm", "Giải thích", "Example"],
      [
        [
          "Âm nguyên âm",
          "Khi phát âm, luồng hơi thoát ra tương đối tự do. Chọn an nếu âm đầu là nguyên âm.",
          "an apple; an egg; an hour",
        ],
        [
          "Âm phụ âm",
          "Luồng hơi bị cản hoặc thu hẹp bởi môi, răng, lưỡi… Chọn a nếu âm đầu là phụ âm.",
          "a book; a university; a one-way street",
        ],
        [
          "Chữ nguyên âm",
          "Năm chữ A, E, I, O, U; chữ y cũng có thể biểu thị âm nguyên âm. Chữ viết khác với âm đọc.",
          "a university /juː/; an umbrella /ʌ/",
        ],
        [
          "Mẹo nhớ chữ",
          "“UỂ OẢI” gợi U–E–O–A–I. Chỉ dùng để nhớ chữ nguyên âm, không thay quy tắc nghe âm đầu.",
          "an hour; a useful tool",
        ],
      ],
      "Hour có h câm nên bắt đầu bằng âm nguyên âm. University/useful bắt đầu bằng /j/ như âm đầu của yes nên dùng a. Với chữ viết tắt cũng nghe âm đầu: an MRI scan, a USB cable. Danh từ đếm được số nhiều và danh từ không đếm được không dùng a/an trực tiếp.",
    ),
  ],
  "gerunds-and-infinitives": [
    table(
      "Học động từ theo nhóm",
      ["Pattern", "Common verbs", "Example"],
      [
        [
          "verb + V-ing",
          "enjoy, avoid, mind, finish, keep, suggest",
          "She enjoys reading.",
        ],
        [
          "verb + to-V",
          "want, decide, hope, plan, promise, agree",
          "We decided to leave.",
        ],
        [
          "verb + object + to-V",
          "ask, tell, want, encourage",
          "They asked me to wait.",
        ],
        ["modal + V", "can, must, should, might", "You should rest."],
        [
          "preposition + V-ing",
          "after, before, without; look forward to",
          "I look forward to meeting you.",
        ],
      ],
      "To trong look forward to là giới từ, không phải to của động từ nguyên mẫu. Stop doing = ngừng việc đang làm; stop to do = dừng để làm việc khác. Remember doing = nhớ việc đã làm; remember to do = nhớ phải làm. Học cả cụm kèm ví dụ, không đoán chỉ từ nghĩa tiếng Việt.",
    ),
  ],
  "relative-clauses": [
    table(
      "Chọn từ quan hệ theo vai trò",
      ["Word", "Use", "Example"],
      [
        [
          "who",
          "người, làm chủ ngữ/tân ngữ",
          "The woman who called is my teacher.",
        ],
        [
          "which",
          "vật, làm chủ ngữ/tân ngữ",
          "The book which I bought is useful.",
        ],
        [
          "whose + noun",
          "sở hữu",
          "I know a student whose father is a doctor.",
        ],
        [
          "where",
          "nơi chốn, thay cho at/in which…",
          "This is the school where I study.",
        ],
        [
          "when",
          "thời gian, thay cho on/in which…",
          "I remember the day when we met.",
        ],
        [
          "that",
          "người/vật trong mệnh đề xác định",
          "The book that you lent me is great.",
        ],
      ],
      "Không chọn where chỉ vì danh từ là nơi chốn: This is the city which I love (love cần tân ngữ). Mệnh đề không xác định có dấu phẩy, không dùng that và không bỏ đại từ. Chỉ bỏ đại từ làm tân ngữ trong mệnh đề xác định: the book (that) I bought.",
    ),
  ],
  "phrasal-verbs": [
    table(
      "Cụm động từ hay dùng",
      ["Phrase", "Nghĩa trong ví dụ", "Example"],
      [
        ["get up", "thức dậy", "I get up at six."],
        ["get on with", "hòa thuận với", "She gets on with her classmates."],
        ["take off", "cất cánh; cởi ra", "Please take your shoes off."],
        ["take care of", "chăm sóc", "He takes care of his sister."],
        ["look for", "tìm kiếm", "I am looking for my keys."],
        ["look after", "chăm sóc", "Can you look after the dog?"],
        ["turn on / off", "bật / tắt", "Please turn it off."],
        ["put off", "hoãn", "We put off the meeting."],
        ["give up", "từ bỏ", "Do not give up."],
        ["find out", "tìm ra thông tin", "Let us find out the answer."],
      ],
      "Với cụm tách được, đại từ phải nằm giữa: turn it off, không phải turn off it. Look after không tách: look after her. Một cụm có thể có nhiều nghĩa; học nghĩa trong câu và kiểm tra từ điển.",
    ),
  ],
  "in-on-at-time": [
    table(
      "Mốc thời gian và ngoại lệ",
      ["Pattern", "Example", "Ghi nhớ"],
      [
        [
          "in + tháng/năm/buổi",
          "in June; in 2026; in the morning",
          "Khoảng thời gian lớn.",
        ],
        [
          "on + thứ/ngày/buổi cụ thể",
          "on Monday; on 18 November; on Monday morning",
          "Một ngày hoặc buổi gắn ngày cụ thể.",
        ],
        [
          "at + giờ/mốc",
          "at seven; at noon; at night",
          "At night là cụm cần nhớ.",
        ],
        [
          "không thêm in/on/at",
          "next week; last year; this morning; every day",
          "Thông thường không có giới từ trước this/next/last/every + thời gian.",
        ],
      ],
      "Mẹo: in là vùng rộng, on là một ngày trên lịch, at là một điểm. Đây là cách nhớ, không thay các cụm cố định. At the weekend thường gặp ở Anh; on the weekend thường gặp ở Mỹ.",
    ),
  ],
  "subject-verb-agreement": [
    table(
      "Nhìn đúng chủ ngữ chính",
      ["Subject", "Verb", "Example"],
      [
        [
          "The number of + plural noun",
          "số ít",
          "The number of students is rising.",
        ],
        [
          "A number of + plural noun",
          "số nhiều",
          "A number of students are absent.",
        ],
        ["Each / Every + singular noun", "số ít", "Each student has a book."],
        [
          "Neither…nor / Either…or",
          "thường theo chủ ngữ gần động từ",
          "Either the teacher or the students are ready.",
        ],
        [
          "A box of + plural noun",
          "theo box, không theo danh từ sau of",
          "A box of pencils is on the desk.",
        ],
        ["Uncountable noun", "thường số ít", "The information is useful."],
      ],
      "Gạch chân danh từ trung tâm trước khi chia động từ. Với neither/either và hai chủ ngữ khác số, có thể viết lại câu cho rõ. Danh từ tập hợp như team có thể đi với động từ số ít/số nhiều tùy ý nghĩa và biến thể Anh–Mỹ.",
    ),
  ],
  "question-tags": [
    table(
      "Câu hỏi đuôi: các trường hợp cần nhớ",
      ["Statement", "Tag", "Điểm cần nhớ"],
      [
        ["I am late,", "aren’t I?", "Dạng thông dụng của I am."],
        ["Let’s go,", "shall we?", "Lời rủ cùng làm."],
        [
          "Open the window,",
          "will you?",
          "Một dạng đuôi thường dùng với yêu cầu.",
        ],
        ["She never complains,", "does she?", "Never mang nghĩa phủ định."],
        ["There is a problem,", "isn’t there?", "Giữ there trong đuôi."],
        ["Everyone is ready,", "aren’t they?", "They thay cho everyone."],
      ],
      "Lấy đúng trợ động từ và đại từ thay thế; nếu câu có never/nobody/nothing thì đuôi thường khẳng định. Ngữ điệu lên thể hiện hỏi thật, xuống thường chờ xác nhận.",
    ),
  ],
};
