import { teaching as base } from "./grade-teaching.mjs";
const s = (title, rule, pattern, examples, remember = "") => ({
  title,
  rule,
  pattern,
  examples,
  remember,
});
const copy = {
  "a-and-an": [
    [
      "Nói về một vật",
      "Đặt a hoặc an trước danh từ đếm được số ít khi giới thiệu một người hoặc vật.",
      "Chọn theo âm đầu khi đọc, không chỉ nhìn chữ cái.",
    ],
    [
      "Nghe âm đầu rồi chọn",
      "Dùng a trước âm phụ âm, an trước âm nguyên âm. Vì h trong hour không được đọc nên dùng an hour.",
      "Không dùng a/an trước danh từ số nhiều: books, không phải a books.",
    ],
    [
      "Nhắc lại vật đã biết",
      "Dùng a/an khi nói đến một người hoặc vật chưa xác định cụ thể. Dùng the khi người nghe biết đó là ai hoặc vật nào, chẳng hạn vì đã nhắc trước đó hoặc cả hai đang cùng nhìn thấy.",
      "Không phải cứ nhắc lần đầu là dùng a/an. Open the door dùng the nếu cả hai đều biết đang nói tới cánh cửa nào.",
    ],
  ],
  "am-is-are": [
    [
      "Giới thiệu và miêu tả",
      "Be nối chủ ngữ với tên gọi, đặc điểm hoặc vị trí. Chọn am/is/are theo chủ ngữ.",
    ],
    [
      "Phủ định",
      "Thêm not ngay sau am/is/are. Có thể dùng dạng rút gọn khi nói và viết thân mật.",
      "I’m = I am; you’re = you are; it’s = it is trong các ví dụ này.",
    ],
    [
      "Hỏi và trả lời ngắn",
      "Đưa am/is/are lên trước chủ ngữ. Trong câu trả lời ngắn, giữ đúng dạng be.",
      "Không thêm do: Is it big?, không phải Does it is big?",
    ],
  ],
  "what-is-it": [
    [
      "Hỏi tên một vật",
      "Dùng What is it? khi chưa biết một vật là gì. Trả lời bằng It is hoặc It’s và tên vật.",
      "Đừng quên a/an trước danh từ đếm được số ít.",
    ],
    [
      "Chỉ gần và xa",
      "Dùng this cho vật ở gần, that cho vật ở xa hơn. Trong câu hỏi số ít, dùng is.",
    ],
    [
      "Kiểm tra điều mình đoán",
      "Dùng Is it…? để kiểm tra tên hoặc đặc điểm. Có thể trả lời Yes/No rồi nói tên đúng.",
    ],
  ],
  "singular-and-plural-nouns": [
    [
      "Thêm -s hoặc -es",
      "Khi nói từ hai vật trở lên, thường thêm -s. Sau các đuôi như -s, -sh, -ch, -x, thường thêm -es.",
    ],
    [
      "Chú ý cách viết",
      "Nhìn chữ cái ngay trước y: nếu là chữ phụ âm thì thường đổi y thành -ies; nếu là a, e, i, o, u thì thường chỉ thêm -s. Ví dụ city → cities, toy → toys. Quy tắc chính tả này xét chữ viết; quy tắc a/an mới xét âm đọc.",
      "Một số từ đuôi -f đổi thành -ves, nhưng không phải tất cả: leaf → leaves; roof → roofs.",
    ],
    [
      "Danh từ bất quy tắc",
      "Một số danh từ có dạng số nhiều riêng. Học theo cặp và dùng động từ số nhiều khi chúng làm chủ ngữ.",
      "Children, feet và people đều là số nhiều: dùng are, không dùng is.",
    ],
  ],
  "how-many-and-there-is": [
    [
      "Hỏi số lượng",
      "Sau How many phải là danh từ đếm được số nhiều. Câu hỏi yêu cầu một con số.",
      "Với lượng không đếm được như nước, hỏi How much water?, không dùng How many water?",
    ],
    [
      "Nói có bao nhiêu",
      "There is dùng với một người/vật. There are dùng với từ hai người/vật trở lên.",
    ],
    [
      "Hỏi có hay không",
      "Đảo is/are lên trước there. Trả lời ngắn bằng there is/are, không đổi thành it is hay they are.",
      "There are no cats và There aren’t any cats đều nói không có con mèo nào.",
    ],
  ],
  "in-on-under": [
    [
      "Hình dung vị trí",
      "In là ở trong; on là ở trên và chạm vào bề mặt; under là ở dưới. Ví dụ với một cái hộp: in the box (trong hộp), on the box (trên hộp), under the box (dưới hộp).",
    ],
    [
      "Hỏi vật ở đâu",
      "Một vật dùng Where is…? Nhiều vật dùng Where are…? Câu trả lời cần đại từ và dạng be phù hợp.",
    ],
    [
      "Học cả cụm chỉ nơi chốn",
      "Trước danh từ chỉ vật cụ thể thường cần the, a hoặc từ sở hữu như my/your.",
      "Nói on the table, không nói on table.",
    ],
  ],
  "have-has-can": [
    [
      "Nói ai có gì",
      "Dùng have với I/you/we/they. Dùng has với he/she/it và một tên người số ít.",
    ],
    [
      "Nói về khả năng",
      "Sau can/can’t luôn là động từ nguyên mẫu không to. Can không đổi theo chủ ngữ.",
      "She can sing đúng; She can sings và She can to sing đều sai.",
    ],
    [
      "Đặt câu hỏi",
      "Với have, dùng do/does. Với can, đưa can lên trước chủ ngữ, không thêm do.",
      "Sau does trở về have, không dùng has.",
    ],
  ],
  "possessive-adjectives": [
    [
      "Chủ sở hữu đứng trước danh từ",
      "Tính từ sở hữu cho biết người/vật sở hữu. Nó phải đi kèm một danh từ, không đứng một mình.",
    ],
    [
      "Nhìn chủ sở hữu, không nhìn đồ vật",
      "Chọn his/her theo người sở hữu. Một bạn nam có chị gái vẫn dùng his sister.",
    ],
    [
      "Phân biệt its và it’s",
      "Its diễn tả sở hữu và không có dấu nháy. It’s là dạng rút gọn của it is hoặc it has.",
      "My pen có danh từ; mine thay cho cả cụm: This pen is mine.",
    ],
  ],
  "this-that-these-those": [
    [
      "Xét khoảng cách và số lượng",
      "Gần: this/these. Xa hơn: that/those. Trong mỗi cặp, từ đầu dùng số ít, từ sau dùng số nhiều.",
    ],
    [
      "Danh từ và động từ phải khớp",
      "This/that thường đi với is và danh từ số ít. These/those đi với are và danh từ số nhiều.",
      "Nói These are books, không nói These is a books.",
    ],
    [
      "Hỏi tên các vật",
      "Dùng What is…? với số ít và What are…? với số nhiều. Khi trả lời số nhiều, dùng they.",
    ],
  ],
  "in-on-at-time": [
    [
      "Chọn theo mốc thời gian",
      "In dùng với tháng, năm và buổi; on với ngày, thứ và ngày tháng; at với giờ hoặc một thời điểm cụ thể.",
    ],
    [
      "Nhớ các cụm quen thuộc",
      "Một số cụm cần học riêng như at night. Cách dùng weekend có thể khác giữa Anh-Anh và Anh-Mỹ.",
      "Khi có một ngày cụ thể, dùng on Monday morning, không dùng in Monday morning.",
    ],
    [
      "Khi nào bỏ giới từ?",
      "Thường không thêm in/on/at trước next, last, this hoặc every trong cụm thời gian.",
      "Nói next Monday, không nói on next Monday.",
    ],
  ],
  "wh-questions": [
    [
      "Xác định điều cần hỏi",
      "Chọn từ hỏi theo thông tin cần biết: vật, nơi chốn, thời gian, lý do hay người.",
    ],
    [
      "Sắp xếp câu hỏi",
      "Với động từ thường, dùng do/does/did trước chủ ngữ và đưa động từ về nguyên mẫu. Với be, đảo be lên trước chủ ngữ.",
    ],
    [
      "Khi từ hỏi là chủ ngữ",
      "Who/What làm chủ ngữ thì câu hỏi trung tính không cần do/does/did. Động từ vẫn chia theo thì.",
      "Who called Lan? hỏi người gọi; Who did Lan call? hỏi người được Lan gọi.",
    ],
  ],
  "likes-and-would-like": [
    [
      "Sở thích nói chung",
      "Like/love thường đi với V-ing khi nói về hoạt động yêu thích.",
      "Like/love + to-V cũng đúng trong nhiều ngữ cảnh; bài này luyện mẫu V-ing.",
    ],
    [
      "Điều muốn làm",
      "Would like là cách nói muốn một cách lịch sự. Sau nó có thể là danh từ hoặc to + động từ.",
      "Would không chia thêm -s: She would like, không phải She would likes.",
    ],
    [
      "Mời và đề nghị",
      "Would you like…? có thể mời đồ ăn, thức uống hoặc mời ai làm một việc. Trả lời ngắn nhưng lịch sự.",
    ],
  ],
  "frequency-adverbs": [
    [
      "Chọn mức độ thường xuyên",
      "Các từ đi từ luôn luôn đến không bao giờ. Không cần gán một phần trăm cố định cho từng từ.",
    ],
    [
      "Vị trí thường gặp",
      "Đặt trước động từ thường nhưng sau be. Trong cụm có trợ động từ, trạng từ thường đứng sau trợ động từ đầu tiên.",
    ],
    [
      "Hỏi bao lâu một lần",
      "How often hỏi tần suất. Có thể trả lời bằng trạng từ hoặc cụm như once/twice a week.",
      "Never đã mang nghĩa phủ định: I never go, không phải I don’t never go.",
    ],
  ],
  "short-adjective-comparisons": [
    [
      "So sánh hai đối tượng",
      "Với nhiều tính từ ngắn, thêm -er và dùng than trước đối tượng thứ hai.",
    ],
    [
      "So sánh trong một nhóm",
      "Dùng the + tính từ -est để chỉ đối tượng nổi bật nhất trong nhóm đang xét.",
    ],
    [
      "Chú ý chính tả",
      "Từ kết thúc bằng e chỉ thêm r/st. Một số từ nguyên âm ngắn + phụ âm cần gấp đôi phụ âm cuối. Có các dạng bất quy tắc cần học riêng.",
      "Không dùng hai dấu hiệu so sánh cùng lúc: taller, không phải more taller.",
    ],
  ],
  "possessive-s": [
    [
      "Một chủ sở hữu",
      "Thêm ’s vào tên hoặc danh từ số ít để nói một thứ thuộc về ai.",
      "Dấu nháy ở đây chỉ sở hữu, không phải dấu hiệu số nhiều.",
    ],
    [
      "Nhiều chủ sở hữu",
      "Danh từ số nhiều đã có s chỉ thêm dấu nháy. Số nhiều bất quy tắc chưa có s thì thêm ’s.",
    ],
    [
      "Sở hữu chung hay riêng?",
      "Một dấu ’s sau cả nhóm thường chỉ một thứ dùng chung. Thêm ’s cho từng người khi muốn nói các thứ riêng.",
      "Whose hỏi của ai. Có thể trả lời It is Nam’s nếu người nghe đã biết vật nào.",
    ],
  ],
  "some-any-many-much": [
    [
      "Nhìn loại danh từ trước",
      "Danh từ đếm được số nhiều đi với many; danh từ không đếm được đi với much.",
    ],
    [
      "Chọn some hay any",
      "Some thường có trong câu khẳng định. Any thường có trong câu phủ định và câu hỏi.",
      "Lời mời hoặc đề nghị thường dùng some: Would you like some tea?",
    ],
    [
      "Một ít có đủ không?",
      "A few/a little nhấn mạnh vẫn có một ít. Few/little thường gợi ý ít hơn mong muốn hoặc không đủ.",
    ],
  ],
  "must-should-might": [
    [
      "Quy định, lời khuyên hay phỏng đoán?",
      "Must mạnh hơn should: phải làm so với nên làm. Might nói một khả năng chưa chắc chắn.",
    ],
    [
      "Giữ động từ nguyên mẫu",
      "Sau các từ này không thêm to hoặc -s vào động từ. Phủ định bằng not ngay sau modal.",
    ],
    [
      "Cấm làm khác với không bắt buộc",
      "Mustn’t là không được làm. Don’t have to là không cần làm, nhưng làm cũng được.",
      "Hỏi lời khuyên bằng Should I…? Hỏi có bắt buộc không thường dùng Do I have to…?",
    ],
  ],
  "first-conditional": [
    [
      "Một khả năng trong tương lai",
      "Mệnh đề if nêu điều kiện. Mệnh đề còn lại nói kết quả có thể xảy ra nếu điều kiện được đáp ứng.",
    ],
    [
      "Đổi thứ tự hai vế",
      "Đổi vị trí hai vế không làm đổi ý chính. Khi vế if đứng trước, đặt dấu phẩy giữa hai vế.",
    ],
    [
      "Chọn kết quả phù hợp",
      "Không phải kết quả nào cũng dùng will. Có thể dùng can, might hoặc câu mệnh lệnh tùy ý muốn diễn đạt.",
      "Loại 1 thường nói khả năng tương lai, không phải giả định trái thực tế ở hiện tại. Thường không dùng will trong vế if.",
    ],
  ],
  "going-to": [
    [
      "Một kế hoạch có từ trước",
      "Chia be theo chủ ngữ, sau đó dùng going to và động từ nguyên mẫu.",
    ],
    [
      "Dự đoán từ dấu hiệu đang thấy",
      "Going to còn dùng khi người nói dự đoán dựa trên bằng chứng hiện tại.",
    ],
    [
      "Đặt câu hỏi và phủ định",
      "Đảo be để hỏi; đặt not sau be để phủ định. Đừng bỏ be trước going to.",
      "Will thường hợp với quyết định ngay lúc nói. Hai cách diễn đạt có thể cùng đúng trong một số ngữ cảnh.",
    ],
  ],
  "used-to": [
    [
      "Trước đây khác bây giờ",
      "Used to + V nói thói quen hoặc trạng thái trong quá khứ nay không còn như vậy.",
    ],
    [
      "Sau did, trở về use to",
      "Trong mẫu chuẩn đang luyện, dùng Did…use to? và didn’t use to.",
    ],
    [
      "Phân biệt ba mẫu",
      "Be used to là đã quen; get used to là đang trở nên quen. Trong hai mẫu này, sau to là danh từ hoặc V-ing.",
    ],
  ],
  "as-as-and-the-same-as": [
    [
      "Bằng nhau về một đặc điểm",
      "Giữ tính từ hoặc trạng từ ở dạng gốc giữa hai từ as.",
    ],
    [
      "Không bằng nhau",
      "Not as…as cho biết đối tượng thứ nhất có mức độ thấp hơn đối tượng thứ hai về đặc điểm đó.",
    ],
    [
      "Giống nhau về thứ gì?",
      "The same có thể đứng một mình hoặc đứng trước danh từ. Phần so sánh dùng as.",
      "As tall as đúng; as taller as sai. The same as đúng; the same than sai.",
    ],
  ],
  "although-and-despite": [
    [
      "Tương phản với một mệnh đề",
      "Trong mẫu đầy đủ, sau although hoặc though là một mệnh đề có chủ ngữ và động từ.",
    ],
    [
      "Tương phản với danh từ hoặc V-ing",
      "Despite và in spite of gần nghĩa nhau. Không đặt trực tiếp một mệnh đề đầy đủ sau hai cụm này.",
    ],
    [
      "Giữ ý, đổi cấu trúc",
      "Nếu muốn có chủ ngữ và động từ sau despite, thêm the fact that.",
      "Trong mẫu chuẩn, không dùng although và but để nối cùng hai vế. Chọn một trong hai cách.",
    ],
  ],
  "question-tags": [
    [
      "Khớp trợ động từ và đại từ",
      "Câu chính khẳng định thường có đuôi phủ định; câu chính phủ định thường có đuôi khẳng định.",
    ],
    [
      "Chưa có trợ động từ thì dùng do/does/did",
      "Chọn theo thì của câu chính. Thay chủ ngữ bằng đại từ phù hợp trong phần đuôi.",
    ],
    [
      "Các trường hợp thường gặp",
      "Học riêng đuôi của I am, Let’s và câu mệnh lệnh.",
      "Never và nobody đã mang nghĩa phủ định. Lên giọng thường để hỏi thật; xuống giọng thường để xác nhận điều đã tin là đúng.",
    ],
  ],
};
export const gradeTeaching = Object.fromEntries(
  Object.entries(base).map(([slug, units]) => [
    slug,
    units.map((unit, i) => {
      const [title, rule, remember = ""] = copy[slug][i];
      return { ...unit, title, rule, remember };
    }),
  ]),
);
Object.assign(gradeTeaching, {
  "second-conditional": [
    s(
      "Tưởng tượng hiện tại khác đi",
      "Dùng dạng quá khứ sau if để nói điều chưa có thật, khó xảy ra hoặc chỉ được tưởng tượng ở hiện tại/tương lai.",
      ["If + S + V2, S + would/could + V"],
      [
        "If I had a car, I would drive to work.",
        "If she lived nearer, we could meet more often.",
      ],
      "Trong If I had a car, had nói về giả định hiện tại: thực tế tôi chưa có ô tô. Tương tự, If she lived nearer giả định cô ấy sống gần hơn, dù hiện tại cô ấy ở xa.",
    ),
    s(
      "Nếu tôi là bạn",
      "Were thường dùng với mọi chủ ngữ trong mẫu giả định trang trọng. If I were you là mẫu khuyên nhủ quen thuộc.",
      ["If I were you, I would + V"],
      [
        "If I were you, I would ask the teacher.",
        "If he were here, he could explain.",
      ],
      "Was cũng xuất hiện với I/he/she trong giao tiếp, nhưng If I were you là mẫu nên ghi nhớ.",
    ),
    s(
      "So với điều kiện loại 1",
      "Loại 1 nhìn điều kiện như khả năng thực tế; loại 2 đặt nó xa thực tế hơn. Người nói chọn theo cách nhìn tình huống.",
      ["If I have time, I will help.", "If I had time, I would help."],
      [
        "If I have time tomorrow, I will call.",
        "If I had more time, I would learn the piano.",
      ],
    ),
  ],
  "phrasal-verbs": [
    s(
      "Look và get",
      "Học từng cụm với một ngữ cảnh cụ thể; không cộng nghĩa từng từ để đoán mọi cụm.",
      [
        "look up = tra cứu",
        "look after = chăm sóc",
        "get up = thức dậy",
        "get on/off = lên/xuống xe",
      ],
      [
        "Look the word up in a dictionary.",
        "She looks after her brother.",
        "We got off the bus at the station.",
      ],
    ),
    s(
      "Take và turn",
      "Một động từ có thể kết hợp với nhiều tiểu từ và tạo nghĩa khác nhau.",
      [
        "take off = cởi / cất cánh",
        "take up = bắt đầu một hoạt động",
        "turn on/off = bật/tắt",
        "turn down = vặn nhỏ / từ chối",
      ],
      [
        "Please take off your shoes.",
        "She took up swimming.",
        "Turn down the music, please.",
      ],
    ),
    s(
      "Put và give",
      "Ghi cả danh từ hoặc hoàn cảnh thường đi cùng để nhớ cách dùng.",
      [
        "put on = mặc",
        "put off = hoãn",
        "give up = từ bỏ",
        "give back = trả lại",
      ],
      [
        "Put on your coat.",
        "We put off the meeting.",
        "Do not give up after one mistake.",
        "Please give the book back.",
      ],
    ),
    s(
      "Tách được hay không?",
      "Với cụm tách được, đại từ thường đứng giữa động từ và tiểu từ. Cụm không tách được như look after phải giữ liền.",
      ["look it up / turn it off", "look after him"],
      ["I looked it up.", "Please turn it off.", "She looks after him."],
      "Không viết look up it hoặc look him after. Từ điển sẽ cho biết một nghĩa cụ thể có tách được hay không.",
    ),
  ],
  "passive-voice": [
    s(
      "Đổi trọng tâm của câu",
      "Câu chủ động mở đầu bằng người/vật thực hiện. Câu bị động mở đầu bằng đối tượng nhận hành động. Giữ nguyên thời gian và ý nghĩa.",
      [
        "Active: doer + verb + receiver",
        "Passive: receiver + be + V3 (+ by doer)",
      ],
      [
        "The teacher checks the reports. → The reports are checked by the teacher.",
        "They repaired the bridge. → The bridge was repaired.",
      ],
    ),
    s(
      "Chia be theo thì",
      "Động từ chính luôn ở V3. Phần be hoặc cụm trợ động từ mới thay đổi theo thì.",
      [
        "am/is/are + V3",
        "was/were + V3",
        "am/is/are being + V3",
        "have/has been + V3",
      ],
      [
        "The room is cleaned every day.",
        "The room was cleaned yesterday.",
        "The room is being cleaned now.",
        "The room has been cleaned.",
      ],
    ),
    s(
      "Đại từ và tác nhân",
      "Nếu nêu người thực hiện sau by, dùng đại từ tân ngữ. Bỏ by… khi người thực hiện không biết, quá rõ hoặc không quan trọng.",
      ["by me/him/her/us/them"],
      [
        "They invited him. → He was invited.",
        "She wrote it. → It was written by her.",
      ],
      "Động từ không có tân ngữ phù hợp như arrive thường không đổi sang bị động theo mẫu này.",
    ),
  ],
  "reported-speech": [
    s(
      "Ai nói, nói với ai?",
      "Say không cần nêu người nghe; tell cần tân ngữ chỉ người. Đổi đại từ theo người thật trong tình huống.",
      ["said (that) + clause", "told + person + (that) + clause"],
      [
        "Lan said, “I am tired.” → Lan said that she was tired.",
        "He told me that he was busy.",
      ],
      "Không viết He said me hoặc He told that… khi thiếu người nghe.",
    ),
    s(
      "Lùi thì khi nhìn từ một thời điểm sau",
      "Khi kể lại lời nói ở một thời điểm sau, có thể đổi hiện tại đơn thành quá khứ đơn và hiện tại tiếp diễn thành quá khứ tiếp diễn.",
      ["am / is → was", "am / is + V-ing → was + V-ing", "will → would"],
      [
        "“I am studying.” → She said she was studying.",
        "“I am ready.” → He said he was ready.",
        "“I will call.” → She said she would call.",
      ],
      "Có thể giữ thì khi thông tin vẫn còn đúng. Lùi về quá khứ hoàn thành sẽ học sau bài Past perfect.",
    ),
    s(
      "Thời gian và nơi chốn phụ thuộc ngữ cảnh",
      "Đổi today/tomorrow/here nếu góc nhìn thực tế đã thay đổi. Nếu vẫn cùng ngày hoặc cùng nơi, có thể không cần đổi.",
      ["now → then", "tomorrow → the next day", "here → there"],
      [
        "“I will come tomorrow.” → She said she would come the next day.",
        "“I live here.” → He said he lived there.",
      ],
    ),
    s(
      "Tường thuật câu hỏi và yêu cầu",
      "Câu hỏi Yes/No dùng if/whether. Câu hỏi Wh giữ từ hỏi nhưng trở về trật tự câu kể. Yêu cầu dùng ask/tell + người + to-V.",
      [
        "asked if/whether + S + V",
        "asked where + S + V",
        "asked someone (not) to V",
      ],
      [
        "“Are you ready?” → He asked if I was ready.",
        "“Where do you live?” → She asked where I lived.",
        "“Please wait.” → He asked me to wait.",
      ],
    ),
  ],
  "gerunds-and-infinitives": [
    s(
      "Động từ đứng trước quyết định mẫu",
      "Không chọn V-ing/to-V chỉ bằng dịch nghĩa. Học cả nhóm động từ và mẫu đi sau.",
      [
        "enjoy/avoid/mind/finish/suggest + V-ing",
        "want/hope/decide/plan/promise + to V",
      ],
      ["I enjoy reading.", "She decided to leave.", "Would you mind waiting?"],
    ),
    s(
      "Có tân ngữ chỉ người",
      "Một số động từ cần người nhận yêu cầu trước to-V. Make/let trong câu chủ động dùng nguyên mẫu không to.",
      [
        "ask/tell/want + someone + to V",
        "make/let + someone + V",
        "help + someone + (to) V",
      ],
      [
        "She asked me to call.",
        "Let me explain.",
        "He helped us (to) carry the boxes.",
      ],
    ),
    s(
      "Sau giới từ dùng V-ing",
      "To không phải lúc nào cũng là dấu hiệu của động từ nguyên mẫu. Trong look forward to hoặc be used to, nó là giới từ.",
      ["after/without + V-ing", "look forward to + V-ing"],
      ["Check before leaving.", "I look forward to hearing from you."],
    ),
    s(
      "Đổi dạng có thể đổi nghĩa",
      "Remember to do là nhớ phải làm một việc; remember doing là nhớ lại việc đã làm. Stop to do là dừng việc khác để làm; stop doing là ngừng chính việc đó.",
      ["remember to lock / remember locking", "stop to drink / stop drinking"],
      [
        "Remember to lock the door.",
        "I remember locking the door.",
        "We stopped to buy water.",
        "He stopped smoking.",
      ],
      "Try to do là cố gắng; try doing là thử một cách: Try restarting the computer.",
    ),
  ],
  "long-adjective-comparisons": [
    s(
      "Tính từ dài",
      "Nhiều tính từ hai âm tiết và phần lớn tính từ dài hơn dùng more/most thay vì -er/-est. Học dạng thông dụng của từng từ.",
      ["more + adjective + than", "the most + adjective"],
      [
        "This guide is more useful than the old one.",
        "It is the most interesting chapter.",
      ],
      "Một số từ hai âm tiết cho phép cả hai dạng. Đừng suy ra quy tắc chỉ bằng số chữ cái.",
    ),
    s(
      "So sánh ít hơn và tăng cường mức độ",
      "Less/least diễn tả mức độ thấp hơn. Much/far/a little có thể đứng trước dạng so sánh hơn.",
      [
        "less useful / the least useful",
        "much more useful",
        "far better / a little easier",
      ],
      ["This option is less expensive.", "The new route is much shorter."],
    ),
    s(
      "Bất quy tắc và trạng từ",
      "Good/well → better → best; bad/badly → worse → worst. Trạng từ cũng có thể được so sánh.",
      ["more carefully than", "better than"],
      [
        "She explains more clearly than I do.",
        "This answer is better than the first.",
      ],
      "Không viết more better hoặc the most easiest.",
    ),
  ],
  "perfect-modals": [
    s(
      "Phỏng đoán về quá khứ",
      "Must have thể hiện suy luận khá chắc. May/might/could have nêu một khả năng. Can’t/couldn’t have nêu suy luận phủ định.",
      ["must/might/can’t + have + V3"],
      [
        "He must have forgotten the meeting.",
        "She might have missed the train.",
        "He can’t have finished so quickly.",
      ],
    ),
    s(
      "Đánh giá một việc đã qua",
      "Should have nói việc đáng ra nên làm nhưng không làm; shouldn’t have nói việc đã làm là không nên.",
      ["should/shouldn’t have + V3"],
      ["I should have checked the address.", "We shouldn’t have left so late."],
      "Should have không phải lúc nào cũng là trách móc; ngữ cảnh có thể là dự đoán về việc lẽ ra đã hoàn tất.",
    ),
    s(
      "Việc không cần thiết nhưng đã làm",
      "Needn’t have cho biết việc đã xảy ra nhưng không cần. Didn’t need to chỉ nói không có nhu cầu, chưa chắc đã nói việc có xảy ra hay không.",
      ["needn’t have + V3"],
      [
        "You needn’t have bought bread; we had some.",
        "I didn’t need to work yesterday.",
      ],
    ),
  ],
  "tenses-and-time-clauses": [
    s(
      "Xác định mốc nhìn trước khi chọn thì",
      "Hỏi ba điều: việc thuộc hiện tại/quá khứ/tương lai; đang diễn ra hay đã hoàn tất; có một mốc khác để nhìn ngược lại không?",
      [
        "simple = fact/event",
        "continuous = activity in progress",
        "perfect = looking back from a reference point",
      ],
      [
        "I work here.",
        "I am working now.",
        "I had finished before she arrived.",
      ],
      "Tên thì không thay thế được ý nghĩa. Một từ như for, when hoặc tomorrow không tự quyết định duy nhất một thì.",
    ),
    s(
      "When và while",
      "Past continuous thường làm nền cho một sự kiện past simple. Hai hành động cùng diễn ra có thể đều dùng past continuous.",
      ["was/were + V-ing + when + V2", "while + was/were + V-ing"],
      [
        "I was reading when the phone rang.",
        "While I was cooking, she was setting the table.",
      ],
    ),
    s(
      "Before, after và by the time",
      "Past perfect làm rõ sự việc hoàn tất trước một mốc quá khứ. Nếu thứ tự đã quá rõ, past simple đôi khi cũng đủ.",
      ["had + V3 + before + V2", "by the time + V2, had + V3"],
      [
        "The bus had left before we arrived.",
        "By the time we arrived, the film had started.",
      ],
    ),
    s(
      "Mệnh đề thời gian nói về tương lai",
      "Trong mệnh đề sau when/until/as soon as/by the time, thường dùng một dạng hiện tại, không dùng will trong mẫu này.",
      ["will + V + when + present", "will have + V3 + by the time + present"],
      [
        "I will call when I arrive.",
        "We will start after everyone has arrived.",
        "By the time you arrive, I will have finished.",
      ],
    ),
  ],
  "wish-present": [
    s(
      "Ước hiện tại khác đi",
      "Dùng wish + dạng quá khứ để nói điều hiện tại không như mong muốn. Dạng quá khứ ở đây không chỉ thời gian quá khứ.",
      ["S + wish + S + V2", "wish + were"],
      [
        "I wish I had more free time.",
        "She wishes she lived nearer school.",
        "I wish I were taller.",
      ],
      "Were thường dùng trong văn phong trang trọng; was cũng xuất hiện với I/he/she trong giao tiếp.",
    ),
    s(
      "Ước có thể làm được",
      "Wish + could nói về khả năng hoặc điều kiện hiện tại còn thiếu.",
      ["wish + could + V"],
      ["I wish I could swim.", "We wish we could stay longer."],
    ),
    s(
      "Mong một thay đổi",
      "Wish + would thường thể hiện mong muốn người khác hoặc tình huống thay đổi. Không thay thế mọi câu ước bằng would.",
      ["wish + would + V"],
      [
        "I wish the neighbours would be quieter.",
        "I wish it would stop raining.",
      ],
      "Ước về việc đã qua dùng wish + had + V3, được giải thích ở phần tiếc nuối về quá khứ ngay bên dưới.",
    ),
  ],
  "relative-clauses": [
    s(
      "Chọn từ quan hệ theo vai trò",
      "Who chỉ người; which chỉ vật; whose chỉ sở hữu. That thường thay who/which trong mệnh đề xác định.",
      ["person + who/that", "thing + which/that", "whose + noun"],
      [
        "The girl who sits here is Lan.",
        "This is the book that I borrowed.",
        "I know a boy whose mother is a doctor.",
      ],
    ),
    s(
      "Nơi chốn và thời gian",
      "Where thay cho cụm chỉ nơi chốn; when thay cho cụm chỉ thời gian. Không chọn which chỉ vì danh từ đứng trước là một địa điểm: phải xét vai trò trong câu.",
      ["place + where + S + V", "time + when + S + V"],
      [
        "This is the town where I grew up.",
        "I remember the day when we met.",
        "This is the town which I visited.",
      ],
      "Trong câu cuối, visited cần tân ngữ nên dùng which, không dùng where.",
    ),
    s(
      "Xác định hay thêm thông tin?",
      "Thông tin cần để nhận diện thường không có dấu phẩy. Thông tin bổ sung được ngăn bằng dấu phẩy và không dùng that.",
      ["defining: no commas", "non-defining: commas + who/which"],
      [
        "The students who finished can leave.",
        "Lan, who lives next door, is a doctor.",
      ],
      "Không lặp lại chủ ngữ hoặc tân ngữ mà từ quan hệ đã thay thế: the book that I bought, không thêm it.",
    ),
  ],
  "modal-passives": [
    s(
      "Chọn thứ nhận hành động làm chủ ngữ",
      "Khi điều quan trọng là công việc hoặc đối tượng chịu tác động, dùng modal + be + V3.",
      ["S + can/must/should/may + be + V3"],
      [
        "The files must be checked.",
        "This problem can be solved.",
        "The form should be signed.",
      ],
    ),
    s(
      "Hỏi và phủ định",
      "Modal vẫn giữ vai trò tạo câu hỏi và phủ định; be và V3 không đổi.",
      ["Modal + S + be + V3?", "S + modal + not + be + V3"],
      ["Can the date be changed?", "The door must not be left open."],
    ),
    s(
      "Giữ đúng nghĩa của modal",
      "Must là yêu cầu, should là lời khuyên, may/might là khả năng. Đổi sang bị động không làm mất nghĩa này.",
      ["They must check it. → It must be checked."],
      [
        "The work may be finished today.",
        "The email should be sent before noon.",
      ],
      "Không bỏ be: must be checked, không phải must checked.",
    ),
  ],
  "reduced-relative-clauses": [
    s(
      "Chủ động: dùng V-ing",
      "Khi danh từ đứng trước là chủ thể của hành động và ý nghĩa phù hợp, có thể rút gọn mệnh đề quan hệ bằng V-ing.",
      ["the person who is working → the person working"],
      [
        "The woman waiting outside is my aunt.",
        "Students wishing to join should register.",
      ],
      "Không đổi mọi mệnh đề có động từ chủ động thành V-ing một cách máy móc; cần giữ đúng nghĩa thời gian và ngữ cảnh.",
    ),
    s(
      "Bị động: dùng V3",
      "Khi danh từ nhận hành động, có thể bỏ từ quan hệ và be để dùng cụm V3.",
      ["the books which were written → the books written"],
      [
        "The letter sent yesterday has arrived.",
        "The files stored here are important.",
      ],
    ),
    s(
      "Số thứ tự và so sánh nhất: to-V",
      "The first/last/only hoặc so sánh nhất thường đi với to-V để bổ nghĩa danh từ. Dạng bị động dùng to be + V3.",
      ["the first person to arrive", "the next task to be completed"],
      [
        "She was the first student to finish.",
        "This is the best place to start.",
      ],
      "To-V không tự động đúng sau mọi số thứ tự; cần xem người/vật đang làm hay nhận hành động.",
    ),
  ],
  "perfect-gerunds": [
    s(
      "Nhìn lại một hành động trước đó",
      "Having + V3 có thể làm tân ngữ của động từ hoặc giới từ, nhấn mạnh một việc xảy ra trước hành động chính.",
      ["verb/preposition + having + V3"],
      [
        "He admitted having copied the answer.",
        "She was proud of having finished the course.",
      ],
      "Học cả mẫu của động từ đứng trước: admit doing/having done; proud of doing/having done.",
    ),
    s(
      "Phủ định và bị động",
      "Not đứng trước having. Nếu chủ thể nhận hành động, dùng having been + V3.",
      ["not having + V3", "having been + V3"],
      [
        "She regretted not having asked for help.",
        "He denied having been told about the change.",
      ],
    ),
    s(
      "Đừng nhầm với mệnh đề phân từ",
      "Cùng dạng having done nhưng chức năng khác nhau: sau admitted là tân ngữ; đầu câu Having finished… là mệnh đề phân từ.",
      [
        "admitted having done → object",
        "Having done…, S + V → participle clause",
      ],
      [
        "She admitted having made a mistake.",
        "Having finished her work, she went home.",
      ],
      "Dạng V-ing đơn cũng thường đủ khi thứ tự thời gian đã rõ: admitted making a mistake.",
    ),
  ],
  "cleft-sentences": [
    s(
      "Tách câu để nhấn mạnh",
      "Đặt thành phần muốn nhấn mạnh sau It is/was. Phần còn lại đi sau that; với người có thể dùng who.",
      ["It is/was + focus + that/who + rest"],
      [
        "Lan called me yesterday. → It was Lan who called me yesterday.",
        "It was yesterday that Lan called me.",
      ],
    ),
    s(
      "Nhấn mạnh tân ngữ hoặc nơi chốn",
      "Giữ quan hệ ngữ pháp của câu gốc. Không thêm một đại từ đã được thay bằng phần nhấn mạnh.",
      ["It was + object/place + that…"],
      ["It was this book that I wanted.", "It was in the library that we met."],
      "Không viết It was this book that I wanted it.",
    ),
    s(
      "What-cleft: nhấn mạnh điều cần nói",
      "Một mệnh đề What… làm chủ ngữ, sau be là phần được nhấn mạnh.",
      ["What + clause + be + focus"],
      ["What I need is a short break.", "What surprised me was her answer."],
      "It trong it-cleft là thành phần của cấu trúc, không trỏ đến một đồ vật cụ thể.",
    ),
  ],
  "participle-clauses": [
    s(
      "Chủ động với V-ing",
      "Rút gọn một ý chỉ thời gian, lý do hoặc hành động đi kèm bằng V-ing khi chủ thể được hiểu giống chủ ngữ câu chính.",
      ["V-ing…, S + V"],
      [
        "Walking home, I met an old friend.",
        "Knowing the answer, she raised her hand.",
      ],
    ),
    s(
      "Bị động với V3",
      "Dùng V3 khi chủ thể nhận hành động. Mệnh đề này có thể nêu lý do hoặc tình huống.",
      ["V3…, S + V"],
      [
        "Written in simple English, the guide is easy to follow.",
        "Surprised by the news, he said nothing.",
      ],
    ),
    s(
      "Hoàn thành trước với having + V3",
      "Dùng dạng hoàn thành để làm rõ việc thứ nhất đã xong trước việc thứ hai.",
      ["Having + V3…, S + V", "Having been + V3…, S + V"],
      [
        "Having checked the address, we set off.",
        "Having been warned, they were more careful.",
      ],
    ),
    s(
      "Giữ rõ người thực hiện hành động",
      "Chủ ngữ ngay sau dấu phẩy phải là người/vật thực hiện hoặc trải qua hành động ở cụm đầu.",
      ["Opening the door, I saw a cat."],
      [
        "Opening the door, I saw a cat.",
        "When I opened the door, a cat ran out.",
      ],
      "Opening the door, a cat ran out khiến người đọc hiểu con mèo mở cửa. Nếu hai chủ ngữ khác nhau, giữ mệnh đề đầy đủ.",
    ),
  ],
  "subject-verb-agreement": [
    s(
      "Tìm danh từ chính",
      "Cụm giới từ hoặc thông tin chen giữa không quyết định số của động từ.",
      ["The list of items is…", "The items on the list are…"],
      [
        "The box of pencils is on the desk.",
        "The students in this room are ready.",
      ],
    ),
    s(
      "Each, every và các đại từ bất định",
      "Each/every + danh từ số ít và everyone/someone/nobody thường dùng động từ số ít trong mẫu đang học.",
      ["Each student has…", "Everyone is…"],
      ["Each of the students has a book.", "Nobody knows the answer."],
    ),
    s(
      "Either…or và neither…nor",
      "Khi hai chủ ngữ khác số, động từ thường hòa hợp với thành phần gần nó nhất. Viết lại câu nếu cấu trúc nghe gượng.",
      ["Neither A nor B + verb matching B"],
      [
        "Neither the teacher nor the students are late.",
        "Either the students or the teacher is coming.",
      ],
    ),
    s(
      "A number of và the number of",
      "A number of nghĩa là một số hoặc nhiều tùy ngữ cảnh và đi với động từ số nhiều. The number of chỉ số lượng và đi với động từ số ít.",
      [
        "A number of + plural noun + plural verb",
        "The number of + plural noun + singular verb",
      ],
      [
        "A number of students are absent.",
        "The number of students is increasing.",
      ],
    ),
    s(
      "Lượng và danh từ tập hợp",
      "Một khoảng thời gian/tiền như một đơn vị thường dùng động từ số ít. Với tập hợp, cách nhìn và biến thể Anh-Anh/Anh-Mỹ có thể ảnh hưởng.",
      [
        "Ten minutes is enough.",
        "Half of the water is… / Half of the students are…",
      ],
      [
        "Two hundred dollars is too much for me.",
        "Half of the students are waiting.",
      ],
      "Không áp một quy tắc cứng cho mọi danh từ tập hợp. Xác định đang nói cả nhóm hay các thành viên.",
    ),
  ],
  "third-conditional": [
    s(
      "Tưởng tượng lại quá khứ",
      "Cả điều kiện và kết quả đều thuộc quá khứ và không thể thay đổi được nữa.",
      ["If + S + had + V3, S + would have + V3"],
      [
        "If I had left earlier, I would have caught the bus.",
        "If she had checked, she would have found the error.",
      ],
    ),
    s(
      "Khả năng hoặc năng lực khác",
      "Could have nói khả năng thực hiện; might have nói kết quả có thể, ít chắc hơn would have.",
      ["could/might have + V3"],
      [
        "If you had called, I could have helped.",
        "If we had taken a taxi, we might have arrived on time.",
      ],
    ),
    s(
      "Đọc thực tế đằng sau câu giả định",
      "Tách câu thành điều thực tế đã xảy ra và kết quả được tưởng tượng.",
      ["had left → did not leave early", "would have caught → did not catch"],
      ["If I had saved the file, I would not have lost my work."],
      "Mẫu chuẩn không dùng would have trong mệnh đề if. Dạng rút gọn I’d có thể là I had hoặc I would tùy vị trí.",
    ),
  ],
  "mixed-conditionals": [
    s(
      "Điều kiện quá khứ, kết quả hiện tại",
      "Một việc đã xảy ra trước đây giải thích một trạng thái trái thực tế ở hiện tại.",
      ["If + had + V3, would + V now"],
      [
        "If I had slept earlier, I would not be tired now.",
        "If she had taken the job, she would live abroad now.",
      ],
    ),
    s(
      "Điều kiện hiện tại, kết quả quá khứ",
      "Một đặc điểm hoặc khả năng hiện tại, giả định là cũng áp dụng lúc đó, được nối với kết quả trong quá khứ.",
      ["If + past form, would have + V3"],
      [
        "If I spoke French, I would have understood yesterday’s talk.",
        "If he were more careful, he would not have made that mistake.",
      ],
    ),
    s(
      "Chọn thì cho từng vế",
      "Đừng chọn toàn bộ cấu trúc chỉ bằng một nhãn loại 2 hay loại 3. Xác định thời gian của điều kiện và kết quả riêng.",
      ["past cause → present result", "present state → past result"],
      ["If I had studied medicine, I would be a doctor now."],
      "Now, yesterday và các từ chỉ thời gian là manh mối; ý nghĩa thực tế mới quyết định cấu trúc.",
    ),
  ],
  "special-passives": [
    s(
      "Nhờ hoặc thuê người làm",
      "Have/get + vật + V3 thường cho biết ta sắp xếp để người khác thực hiện công việc.",
      ["have/get + something + V3"],
      ["I had my bike repaired.", "She is getting her hair cut."],
      "I repaired my bike là tự sửa. I had my bike repaired thường là nhờ người khác sửa.",
    ),
    s(
      "Tường thuật một nhận định",
      "Khi không cần nêu người nói, dùng It is/was + reporting V3 + that…",
      ["It is said/believed/reported that + clause"],
      [
        "It is said that the bridge is safe.",
        "It was reported that the road was closed.",
      ],
    ),
    s(
      "Đưa đối tượng được nói đến lên đầu",
      "Giữ đúng quan hệ thời gian khi chuyển sang S + be + reporting V3 + infinitive.",
      ["S + is said + to V", "S + is said + to have V3"],
      [
        "The bridge is said to be safe.",
        "He is believed to have left yesterday.",
      ],
      "Trong He is believed to have left yesterday, việc rời đi xảy ra trước thời điểm người ta đưa ra nhận định. To be trong ví dụ cây cầu diễn tả trạng thái ở cùng thời điểm với nhận định.",
    ),
  ],
  "double-comparatives": [
    s(
      "Hai thay đổi đi cùng nhau",
      "Mỗi vế dùng the + dạng so sánh hơn để nói một thay đổi gắn với thay đổi kia.",
      ["The + comparative + S + V, the + comparative + S + V"],
      [
        "The more you practise, the easier it gets.",
        "The earlier we leave, the sooner we arrive.",
      ],
    ),
    s(
      "Thay tính từ, trạng từ hoặc lượng",
      "Có thể so sánh mức độ, cách làm hoặc số lượng. Giữ trật tự câu sau cụm so sánh.",
      ["the faster…", "the more time…", "the fewer mistakes…"],
      [
        "The more carefully you read, the fewer mistakes you make.",
        "The less you sleep, the more tired you feel.",
      ],
    ),
    s(
      "Khác với càng ngày càng",
      "Dạng comparative + and + comparative chỉ một sự thay đổi liên tục, không phải hai biến đổi liên hệ nhau.",
      ["colder and colder", "more and more useful"],
      [
        "The weather is getting colder and colder.",
        "The more I read, the more I learn.",
      ],
      "Không viết more easier. Dùng easier hoặc more useful tùy tính từ.",
    ),
  ],
  inversion: [
    s(
      "Đưa trợ động từ lên trước chủ ngữ",
      "Khi đưa một cụm phủ định/hạn định lên đầu để nhấn mạnh, đảo trợ động từ và chủ ngữ. Nếu chưa có trợ động từ, dùng do/does/did.",
      ["Never/Rarely/Seldom + auxiliary + S + main verb"],
      [
        "Never have I seen such a view.",
        "Rarely does she arrive late.",
        "Seldom did we meet in those days.",
      ],
      "Sau does/did, động từ chính trở về nguyên mẫu. Đây thường là lối diễn đạt trang trọng.",
    ),
    s(
      "Hai hành động xảy ra sát nhau",
      "Hardly/scarcely có thể đi với when hoặc before để nói hai việc xảy ra sát nhau. No sooner đi với than. Trong các ví dụ kể chuyện này, hành động trước dùng had + V3.",
      [
        "Hardly had + S + V3 + when + past simple",
        "No sooner had + S + V3 + than + past simple",
      ],
      [
        "Hardly had we sat down when the phone rang.",
        "No sooner had I arrived than it started raining.",
      ],
    ),
    s(
      "Not only và Only when",
      "Với Not only đứng đầu, đảo vế thứ nhất. Với Only when/Not until + mệnh đề, đảo ở mệnh đề chính, không đảo bên trong when/until.",
      [
        "Not only + auxiliary + S + V, but S also + V",
        "Only when + clause + auxiliary + S + V",
      ],
      [
        "Not only did she help, but she also stayed late.",
        "Only when I read the email did I understand.",
        "Not until everyone left did he speak.",
      ],
    ),
    s(
      "Đảo ngữ điều kiện",
      "Có thể bỏ if và đưa had, were hoặc should lên trước chủ ngữ trong văn phong trang trọng.",
      ["Had + S + V3, …", "Were + S + to V, …", "Should + S + V, …"],
      [
        "Had I known, I would have helped.",
        "Were it to rain, we would stay inside.",
        "Should you need help, please call.",
      ],
      "Không phải cụm có từ phủ định nào cũng gây đảo. Nếu nó là chủ ngữ, giữ trật tự thường: Nobody came.",
    ),
  ],
  instructions: [
    s(
      "Bắt đầu bằng động từ",
      "Câu mệnh lệnh thường bỏ chủ ngữ you và bắt đầu bằng động từ nguyên mẫu.",
      ["V + …"],
      ["Open your book.", "Listen carefully.", "Please sit down."],
    ),
    s(
      "Yêu cầu không làm",
      "Đặt Don’t/Do not trước động từ. Please có thể làm câu nhẹ hơn nhưng giọng điệu vẫn quan trọng.",
      ["Don’t + V"],
      ["Don’t run in the classroom.", "Please don’t forget your ticket."],
    ),
    s(
      "Chỉ dẫn theo bước",
      "Dùng first, then và finally để giúp người nghe làm theo thứ tự.",
      ["First,… Then,… Finally,…"],
      [
        "First, read the question. Then, choose an answer. Finally, check your work.",
      ],
    ),
  ],
  "what-and-how-exclamations": [
    s(
      "What với danh từ",
      "What đi với một cụm danh từ. Nếu là danh từ đếm được số ít, cần a/an.",
      [
        "What + a/an + adjective + singular noun!",
        "What + adjective + plural/uncountable noun!",
      ],
      ["What a lovely day!", "What beautiful flowers!", "What useful advice!"],
    ),
    s(
      "How với tính từ hoặc trạng từ",
      "How nhấn mạnh một đặc điểm hoặc cách thực hiện hành động.",
      ["How + adjective/adverb + S + V!"],
      ["How kind you are!", "How quickly she runs!", "How beautiful!"],
    ),
    s(
      "Giữ trật tự câu kể",
      "Câu cảm thán dạng này không đảo trợ động từ như câu hỏi. Có thể rút gọn bỏ phần S + V khi ngữ cảnh rõ.",
      ["What a beautiful picture it is!"],
      ["What an interesting story!", "How interesting the story is!"],
      "What a… cần danh từ; How… không tự thêm a/an sau tính từ.",
    ),
  ],
  "advanced-reporting": [
    s(
      "Động từ + người + to-V",
      "Advise, remind, warn và encourage thường nêu người nhận lời khuyên hoặc lời nhắc trước to-V.",
      ["advise/remind/warn + someone + (not) to V"],
      ["She advised me to rest.", "He warned us not to touch the wire."],
    ),
    s(
      "Động từ + V-ing",
      "Suggest, admit và deny thường theo sau bằng V-ing, không theo cùng mẫu với tell.",
      ["suggest/admit/deny + V-ing"],
      [
        "He admitted making a mistake.",
        "She suggested taking the bus.",
        "He denied having copied the answer.",
      ],
    ),
    s(
      "Động từ + giới từ + V-ing",
      "Học cả cụm của từng động từ để không bỏ giới từ hoặc thêm sai to.",
      [
        "accuse someone of + V-ing",
        "apologise for + V-ing",
        "insist on + V-ing",
      ],
      [
        "They accused him of lying.",
        "She apologised for arriving late.",
        "He insisted on paying.",
      ],
    ),
    s(
      "Lời hứa và đề nghị giúp",
      "Promise nghĩa là hứa; offer ở đây nghĩa là chủ động đề nghị giúp. Cả hai thường đi với to-V: promise to call (hứa gọi), offer to help (đề nghị giúp).",
      ["promise/offer + to V"],
      ["She promised to call me.", "He offered to carry the bags."],
      "Suggest có thể đi với that + S + (should) V: She suggested that we (should) leave.",
    ),
  ],
  "linking-clauses": [
    s(
      "Nguyên nhân",
      "Because + mệnh đề. Because of/due to thường đi với danh từ hoặc cụm danh từ.",
      ["because + S + V", "because of + noun"],
      [
        "We stayed inside because it rained.",
        "We stayed inside because of the rain.",
      ],
    ),
    s(
      "Nhượng bộ và tương phản",
      "Although/even though + mệnh đề; despite/in spite of + danh từ hoặc V-ing. However nối ý theo cách khác và cần dấu câu phù hợp.",
      ["although + S + V", "despite + noun/V-ing"],
      [
        "Although she was tired, she continued.",
        "She was tired. However, she continued.",
      ],
    ),
    s(
      "Mục đích",
      "To/in order to/so as to + V thường có cùng người thực hiện. So that + mệnh đề cho phép nêu rõ người sẽ nhận kết quả mong muốn.",
      ["to/in order to + V", "so that + S + can/could + V"],
      [
        "I left early to catch the bus.",
        "I spoke slowly so that everyone could follow.",
      ],
    ),
    s(
      "Kết quả",
      "So nhấn mạnh tính từ/trạng từ; such nhấn mạnh cụm danh từ. Therefore/as a result diễn đạt quan hệ kết quả giữa các ý.",
      [
        "so + adjective/adverb + that",
        "such + (a/an) + adjective + noun + that",
      ],
      [
        "It was so cold that we stayed inside.",
        "It was such a useful guide that I read it twice.",
      ],
      "Đừng lẫn so that (mục đích) với so + adjective + that (kết quả).",
    ),
  ],
});

gradeTeaching["a-and-an"] = [
  s(
    "Dùng a trước âm phụ âm",
    "Dùng a để gọi tên một người hoặc một vật khi từ ngay sau a bắt đầu bằng âm phụ âm.",
    ["a + singular countable noun"],
    ["a book", "a bag"],
    "Danh từ số ít gọi tên một người hoặc một vật. A không đứng trước dạng số nhiều như books.",
  ),
  s(
    "Dùng an trước âm nguyên âm",
    "Dùng an khi âm đầu của từ kế tiếp là âm nguyên âm.",
    ["an + singular countable noun"],
    ["an apple", "an orange"],
    "Đọc từ lên trước khi chọn. Chữ cái đầu chỉ là gợi ý về cách phát âm.",
  ),
  s(
    "Khi có từ miêu tả",
    "Từ chỉ màu sắc hoặc đặc điểm có thể đứng giữa mạo từ và danh từ. Hãy nghe âm đầu của từ miêu tả đó.",
    [
      "a + adjective + singular countable noun",
      "an + adjective + singular countable noun",
    ],
    ["a red bag", "an old book"],
    "Từ miêu tả còn gọi là tính từ. Trong an old book, hãy nghe old trước.",
  ),
];

gradeTeaching["am-is-are"] = [
  s(
    "Giới thiệu hoặc miêu tả",
    "Dùng be ở hiện tại để nói ai là ai, có đặc điểm gì hoặc đang ở đâu. Trong các câu kể bên dưới, I, it và you là chủ ngữ mà câu đang nói đến.",
    ["I + am", "he / she / it + is", "you / we / they + are"],
    ["I am a student.", "It is a blue bag.", "You are kind."],
    "Ở hiện tại, you đi với are dù đang nói với một người hay nhiều người.",
  ),
  s(
    "Nói điều không đúng",
    "Đặt not sau am, is hoặc are để phủ định.",
    ["subject + am / is / are + not"],
    ["I am not tired.", "It is not a cat.", "You are not late."],
    "Chọn am, is hoặc are theo chủ ngữ như ở câu khẳng định.",
  ),
  s(
    "Hỏi và trả lời ngắn",
    "Đưa am, is hoặc are lên đầu câu hỏi. Khi trả lời, đổi đại từ nếu cần.",
    [
      "Am / Is / Are + subject + …?",
      "Yes, subject + be.",
      "No, subject + be + not.",
    ],
    ["Are you ready?", "Yes, I am.", "No, I am not."],
    "Khi ai đó hỏi Are you ready?, bạn trả lời về mình bằng I.",
  ),
];

gradeTeaching["what-is-it"] = [
  s(
    "Hỏi tên vật đang nói đến",
    "Dùng it để hỏi về một vật mà hai người đang nhìn hoặc đang nói tới.",
    ["What is it?", "It is + a/an + singular noun"],
    ["What is it?", "It is a pencil."],
    "Mẫu này hỏi đó là vật gì. Chọn a hay an theo âm đầu như bài đầu tiên.",
  ),
  s(
    "Hỏi về vật ở gần hoặc xa",
    "Dùng this khi chỉ vật ở gần và that khi chỉ vật ở xa hơn.",
    ["What is this?", "What is that?"],
    ["What is this? It’s a ruler.", "What is that? It’s a kite."],
    "This và that đều chỉ một vật trong mẫu này, vì vậy dùng is.",
  ),
  s(
    "Kiểm tra tên mình đoán",
    "Khi đã đoán được tên, dùng mẫu câu hỏi với is ở bài trước để xác nhận.",
    ["Is it + a/an + singular noun?", "Yes, it is.", "No, it isn’t."],
    ["Is it a kite?", "Yes, it is.", "No, it isn’t. It’s a ball."],
    "Trả lời Yes khi đoán đúng. Nếu đoán sai, có thể nói thêm tên thật của vật.",
  ),
];

gradeTeaching["singular-and-plural-nouns"] = [
  s(
    "Thêm -s hoặc -es",
    "Dùng số nhiều với hai người hoặc vật trở lên. Phần lớn từ thêm -s. Tra các đuôi cần -es bên dưới.",
    ["noun + -s", "noun + -es"],
    ["one book → two books", "one box → two boxes"],
    "Đếm bằng one, two hoặc three để biết mình cần dạng nào.",
  ),
  s(
    "Từ kết thúc bằng y",
    "Xem chữ cái ngay trước y để chọn cách viết.",
    ["consonant + y → -ies", "vowel letter + y → -ys"],
    ["one city → two cities", "one toy → two toys"],
    "Phần này xét chữ viết. Bài a/an xét âm khi đọc.",
  ),
  s(
    "Số nhiều bất quy tắc",
    "Một số danh từ đổi dạng riêng hoặc giữ nguyên.",
    ["child → children", "sheep → sheep"],
    ["one child → two children", "one sheep → two sheep"],
    "Khi làm chủ ngữ, children vẫn đi với are. Tra thêm các cặp trong bảng bên dưới.",
  ),
];
gradeTeaching["how-many-and-there-is"][0].remember =
  "Dùng danh từ số nhiều, kể cả khi người trả lời có thể nói one.";
gradeTeaching["how-many-and-there-is"][1].examples = [
  "There is a cat.",
  "There are three cats.",
];
gradeTeaching["how-many-and-there-is"][2].remember =
  "Chọn Is there cho một vật và Are there cho nhiều vật.";
gradeTeaching["in-on-under"][2] = s(
  "Chỉ vật cụ thể bằng the",
  "Dùng the trước tên vật mà người nghe có thể nhận ra, ví dụ cái bàn hai người đang nhìn.",
  ["in / on / under + the + noun"],
  ["The cat is under the chair."],
  "Trong câu này, the chair chỉ một cái ghế cụ thể.",
);
gradeTeaching["have-has-can"][2] = s(
  "Hỏi ai đó có thể làm gì",
  "Đưa can lên trước chủ ngữ để hỏi khả năng.",
  ["Can + S + V?", "Yes, S + can.", "No, S + can’t."],
  ["Can you dance?", "Yes, I can.", "No, I can’t."],
  "V là động từ nguyên mẫu. Khi trả lời về mình, đổi you thành I.",
);
gradeTeaching["in-on-at-time"][0].pattern = [
  "in + month / year / part of day",
  "on + day / date",
  "at + time",
];
gradeTeaching["in-on-at-time"][0].examples = [
  "My birthday is in July.",
  "We meet on Monday.",
  "The lesson starts at seven.",
];
gradeTeaching["in-on-at-time"][1].examples = [
  "I read at night.",
  "We play football at the weekend.",
  "We play football on the weekend.",
];
gradeTeaching["in-on-at-time"][2].pattern = ["next + time", "every + time"];
gradeTeaching["in-on-at-time"][2].examples = [
  "Our class is next week.",
  "She walks every morning.",
];
gradeTeaching["wh-questions"][0].examples = [
  "What do you study?",
  "Where do you live?",
  "What time does school start?",
  "Why is she upset?",
  "Who is your teacher?",
];
gradeTeaching["wh-questions"][1].rule =
  "Với động từ thường ở hiện tại đơn, dùng do hoặc does trước chủ ngữ. Với be, đưa am, is hoặc are lên trước chủ ngữ.";
gradeTeaching["wh-questions"][1].pattern = [
  "Wh + do/does + S + V?",
  "Wh + am/is/are + S?",
];
gradeTeaching["wh-questions"][2] = s(
  "Khi từ hỏi là chủ ngữ",
  "Nếu who chỉ người làm hành động, đặt động từ ngay sau who. Nếu who chỉ người nhận hành động, dùng do hoặc does như phần trên.",
  ["Who + present verb …?", "Who + do/does + S + V?"],
  ["Who teaches English?", "Who does Mai call after class?"],
  "Who teaches English? hỏi người dạy. Who does Mai call? hỏi người Mai gọi.",
);
gradeTeaching["possessive-adjectives"][0] = s(
  "Nói đồ vật của ai",
  "Đặt từ chỉ sở hữu ngay trước tên đồ vật hoặc người.",
  ["my / your / his / her / its / our / their + noun"],
  [
    "My book is on the desk.",
    "Your bag is blue.",
    "Their classroom is upstairs.",
  ],
  "Tra bảng đổi đại từ ở phần mở rộng.",
);
gradeTeaching["possessive-adjectives"][1].pattern = [
  "he → his + noun",
  "she → her + noun",
];
gradeTeaching["possessive-adjectives"][2] = s(
  "Phân biệt its và it’s",
  "Its đứng trước danh từ để chỉ sở hữu. It’s là cách nói gọn của It is trong ví dụ bên dưới.",
  ["its + noun", "it’s = it is"],
  ["Its name is Bim.", "It’s a dog."],
  "Hãy thử đọc đầy đủ thành it is. It is name is Bim không đúng, vì vậy câu nói tên cần its.",
);
gradeTeaching["short-adjective-comparisons"][0].pattern = [
  "S + be + adjective-er + than + …",
];
gradeTeaching["short-adjective-comparisons"][1].pattern = [
  "S + be + the + adjective-est + …",
];
gradeTeaching["short-adjective-comparisons"].pop();
gradeTeaching["used-to"][2].examples = [
  "I used to walk to school.",
  "I am used to walking to school.",
  "I am getting used to walking to school.",
];
gradeTeaching["phrasal-verbs"][0].examples = [
  "Look the word up in a dictionary.",
  "She looks after her brother.",
  "I get up at six.",
  "We got off the bus at the station.",
];
gradeTeaching["phrasal-verbs"][1].examples = [
  "Please take off your shoes.",
  "She took up swimming.",
  "Turn on the light, please.",
  "Turn down the music, please.",
];
gradeTeaching["reported-speech"][2].examples.unshift(
  "“I am busy now.” → She said she was busy then.",
);
gradeTeaching["long-adjective-comparisons"][1].examples = [
  "This option is less expensive. The blue one is the least expensive.",
  "This guide is much more useful.",
  "That bus is far better. This route is a little easier.",
];
gradeTeaching["third-conditional"][2] = s(
  "Đọc thực tế đằng sau câu giả định",
  "Hỏi việc gì đã không xảy ra và kết quả thực tế là gì.",
  [
    "if + had + V3 → the imagined condition",
    "would have + V3 → the imagined result",
  ],
  [
    "If I had left earlier, … → I did not leave early enough.",
    "… I would have caught the bus. → I missed the bus.",
  ],
  "Đọc cả hai vế trước khi suy ra thực tế.",
);
gradeTeaching["mixed-conditionals"].pop();
gradeTeaching["double-comparatives"][1].examples = [
  "The faster you walk, the sooner you arrive.",
  "The more time we have, the more carefully we can read.",
  "The more carefully you read, the fewer mistakes you make.",
];
gradeTeaching.instructions = [
  s(
    "Yêu cầu làm một việc",
    "Bắt đầu bằng động từ chỉ hành động cần làm. Dùng please ở đầu câu để lời yêu cầu lịch sự hơn. Please cũng dùng được trong câu phủ định.",
    ["V + …", "Please + V + …"],
    ["Open your book.", "Please sit down."],
    "V là động từ nguyên mẫu, như open và sit. Không cần viết you ở đầu câu.",
  ),
  s(
    "Yêu cầu không làm một việc",
    "Đặt don’t hoặc do not trước hành động cần tránh.",
    ["Don’t + V", "Do not + V"],
    ["Don’t run in the hallway.", "Do not touch the screen."],
    "Don’t là dạng rút gọn của do not.",
  ),
  s(
    "Rủ cùng làm với Let’s",
    "Dùng Let’s + động từ nguyên mẫu để đề nghị mọi người cùng làm một việc.",
    ["Let’s + V", "Let’s + not + V"],
    ["Let’s check our answers together.", "Let’s not make a noise."],
    "Lời rủ Let’s bao gồm cả người nói. Sau Let’s dùng động từ nguyên mẫu.",
  ),
];
gradeTeaching["used-to"][0].remember =
  "Used to + V nói thói quen/trạng thái đã thay đổi. Be used to + noun/V-ing = đã quen; get used to + noun/V-ing = dần quen. Sau did/didn’t trong bài tập chuẩn, dùng use to: Did you use to walk to school?";

gradeTeaching["wish-present"].push(
  s(
    "Mở rộng: tiếc nuối về quá khứ",
    "Muốn một việc đã xảy ra khác đi, dùng wish hoặc if only + had + V3. Khác với wish + V2 nói về hiện tại, dạng này nhìn lại việc đã kết thúc.",
    ["wish/if only + had + V3"],
    ["I wish I had checked the address.", "If only we had not missed the bus."],
    "Không dùng wish + would have như cách thay thế mặc định cho mẫu wish + past perfect đang học.",
  ),
);
