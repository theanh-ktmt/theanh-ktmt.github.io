import { tenseGuides, type TenseGuide } from "./english-tense-guide.ts";
const copy: Record<
  string,
  { uses: string[]; compare: [string, string][]; remember: string }
> = {
  "present-simple": {
    uses: [
      "Thói quen, việc lặp lại",
      "Sự thật hoặc trạng thái",
      "Lịch trình cố định",
    ],
    compare: [
      [
        "Một thói quen thông thường.",
        "I am working from home this week. → Tình huống tạm thời.",
      ],
      ["Does đã mang dấu hiệu ngôi thứ ba.", "Không viết Does she works here?"],
    ],
    remember:
      "Với he/she/it: sau -s/-sh/-ch/-x thường thêm -es; go → goes, do → does. Phụ âm + y đổi thành -ies: studies. Have → has. Sau does/doesn’t, động từ chính trở về nguyên mẫu. Be chia riêng thành am/is/are và không dùng do/does để hỏi hoặc phủ định.",
  },
  "present-continuous": {
    uses: [
      "Hành động đang diễn ra lúc nói",
      "Tình huống tạm thời quanh hiện tại",
      "Một quá trình thay đổi",
      "Một cuộc hẹn đã sắp xếp",
    ],
    compare: [
      [
        "Think ở đây là tin/cho rằng: trạng thái.",
        "I am thinking about the question. → Think là đang cân nhắc: hoạt động.",
      ],
      [
        "Thường có sắc thái than phiền về hành động lặp lại.",
        "She always carries a spare key. → Thói quen được kể trung tính.",
      ],
    ],
    remember:
      "Know, believe, need và own thường không dùng tiếp diễn khi mang nghĩa trạng thái. Cách thêm -ing: make → making; run → running; lie → lying.",
  },
  "present-perfect": {
    uses: [
      "Kinh nghiệm tính đến hiện tại",
      "Việc đã xảy ra có kết quả hiện tại",
      "Trạng thái kéo dài đến bây giờ",
      "Kết quả trong một khoảng chưa kết thúc",
    ],
    compare: [
      [
        "Nói kinh nghiệm, không nêu mốc quá khứ đã kết thúc.",
        "I visited Hue last year. → Sự việc thuộc một khoảng quá khứ đã xong.",
      ],
      ["Đã đi và đã quay về.", "She has gone to the library. → Chưa quay về."],
    ],
    remember:
      "Yet thường dùng trong câu hỏi và phủ định; already thường trước V3. Không ghép hiện tại hoàn thành với yesterday/last year khi chỉ một khoảng quá khứ đã kết thúc.",
  },
  "present-perfect-continuous": {
    uses: [
      "Hoạt động bắt đầu trước và kéo dài đến hiện tại",
      "Hoạt động vừa diễn ra giải thích một kết quả",
      "Hoạt động lặp lại trong một khoảng thời gian",
    ],
    compare: [
      [
        "Nhấn mạnh số email đã hoàn tất.",
        "I have been writing emails. → Nhấn mạnh quá trình hoặc thời lượng.",
      ],
      [
        "Know nói trạng thái nên thường dùng dạng đơn.",
        "Không viết We have been knowing her for years.",
      ],
    ],
    remember:
      "Hoạt động có thể vẫn tiếp tục hoặc vừa dừng lại. For/since cũng dùng với hiện tại hoàn thành đơn; không phải cứ có for/since là chọn tiếp diễn.",
  },
  "past-simple": {
    uses: [
      "Một sự kiện quá khứ đã kết thúc",
      "Chuỗi sự kiện nối tiếp",
      "Thói quen hoặc trạng thái trước đây",
    ],
    compare: [
      ["Sau did dùng nguyên mẫu.", "Không viết Did you went?"],
      [
        "Khoảng sống ở đó đã kết thúc.",
        "I have lived here for two years. → Khoảng này vẫn nối đến hiện tại.",
      ],
    ],
    remember:
      "Be không dùng did: I/he/she/it was; you/we/they were. Hỏi Was she ready? hoặc Were they ready? Động từ bất quy tắc cần học dạng V2 riêng.",
  },
  "past-continuous": {
    uses: [
      "Đang diễn ra tại một mốc quá khứ",
      "Hành động nền cho một sự kiện ngắn",
      "Hai hoạt động cùng diễn ra",
    ],
    compare: [
      [
        "Khi tôi đến, họ đang ăn; bữa ăn đã bắt đầu trước đó.",
        "When I arrived, they started eating. → Họ bắt đầu ăn khi tôi đến.",
      ],
    ],
    remember:
      "When và while giúp nối các ý, không tự ép một thì cố định. Xác định việc đang diễn ra, việc bắt đầu và thứ tự thực tế của chúng.",
  },
  "past-perfect": {
    uses: [
      "Sự việc trước một sự việc quá khứ khác",
      "Nguyên nhân trước một kết quả quá khứ",
      "Kinh nghiệm tính đến một mốc quá khứ",
    ],
    compare: [
      [
        "Xe buýt rời đi trước khi chúng tôi đến.",
        "When we arrived, the bus left. → Xe rời đi lúc chúng tôi đến.",
      ],
    ],
    remember:
      "Dùng had + V3 để làm rõ hành động xảy ra trước. Không cần chuyển mọi động từ trong một câu chuyện sang quá khứ hoàn thành nếu trình tự đã rõ.",
  },
  "past-perfect-continuous": {
    uses: [
      "Thời lượng trước một mốc quá khứ",
      "Hoạt động trước đó giải thích kết quả quá khứ",
    ],
    compare: [
      [
        "Nhấn mạnh căn phòng đã được sơn xong.",
        "She had been painting the room. → Nhấn mạnh công việc, chưa khẳng định đã xong.",
      ],
    ],
    remember:
      "I had been working for two hours when she called: tôi đã làm việc được hai giờ trước lúc cô ấy gọi. I was working when she called: tôi đang làm việc lúc cô ấy gọi, không nói đã làm bao lâu.",
  },
  "will-going": {
    uses: [
      "Quyết định ngay lúc nói",
      "Lời hứa hoặc đề nghị giúp",
      "Dự đoán, niềm tin về tương lai",
    ],
    compare: [
      [
        "Có thể là một quyết định lúc nói hoặc lời hứa.",
        "I am going to study tonight. → Ý định đã có từ trước.",
      ],
      [
        "Dự đoán dựa trên đám mây đang nhìn thấy.",
        "I think it will rain tomorrow. → Nêu dự đoán hoặc niềm tin.",
      ],
    ],
    remember:
      "Sau will luôn dùng động từ nguyên mẫu cho mọi chủ ngữ. Will và going to có thể cùng phù hợp trong một số ngữ cảnh; đừng chỉ chọn theo tomorrow.",
  },
  "future-continuous": {
    uses: [
      "Đang diễn ra tại một mốc tương lai",
      "Hoạt động được dự kiến trong một khoảng tương lai",
      "Hỏi về kế hoạch dự kiến",
    ],
    compare: [
      [
        "Nói một hành động trong tương lai.",
        "At ten, I will be writing the report. → Nhìn vào giữa quá trình lúc mười giờ.",
      ],
    ],
    remember:
      "Giữ đủ be + V-ing sau will: will be writing. Không viết will writing hoặc will be write.",
  },
  "future-perfect": {
    uses: [
      "Hoàn tất trước một hạn tương lai",
      "Hoàn tất trước một sự việc tương lai khác",
      "Một khoảng thời gian đạt được vào tương lai",
    ],
    compare: [
      [
        "Sáu giờ đang nấu, chưa nói đã xong.",
        "By six, I will have cooked dinner. → Bữa ăn xong chậm nhất lúc sáu giờ.",
      ],
    ],
    remember:
      "By là hạn chót, không có nghĩa đúng thời điểm đó mới xong. Sau by the time, dùng you arrive, không dùng you will arrive trong mẫu này.",
  },
  "future-perfect-continuous": {
    uses: [
      "Một quá trình kéo dài đến mốc tương lai",
      "Quá trình trước đó giải thích kết quả tương lai",
    ],
    compare: [
      [
        "Nhấn mạnh số trang đã hoàn tất.",
        "By five, I will have been writing for three hours. → Nhấn mạnh thời lượng viết.",
      ],
    ],
    remember:
      "Dùng để nói đến một mốc tương lai thì một việc đã diễn ra được bao lâu. Việc đó có thể bắt đầu trong quá khứ, hiện tại hoặc tương lai. Với trạng thái như know, dùng hoàn thành đơn: By May, I will have known her for two years.",
  },
};
export const vietnameseTenses: Record<string, TenseGuide> = Object.fromEntries(
  Object.entries(tenseGuides).map(([id, guide]) => {
    const vi = copy[id];
    return [
      id,
      {
        ...guide,
        uses: guide.uses.map((use, i) => ({ ...use, meaning: vi.uses[i] })),
        compare: guide.compare.map(([example], i): [string, string, string] => [
          example,
          vi.compare[i][0],
          vi.compare[i][1],
        ]),
        remember: vi.remember,
      },
    ];
  }),
);
