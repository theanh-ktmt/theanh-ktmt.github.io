const text = `analyse|phân tích
compare|so sánh
contrast|đối chiếu để làm rõ khác biệt
identify|nhận diện; xác định
describe|miêu tả
define|định nghĩa
summarise|tóm tắt
predict|dự đoán
infer|suy ra từ manh mối
conclude|kết luận
assume|cho là đúng khi chưa kiểm chứng
consider|cân nhắc
recognise|nhận ra
memorise|ghi nhớ; học thuộc
review|ôn lại
concentrate|tập trung chú ý
focus|tập trung vào
practise|luyện tập
prepare|chuẩn bị
organise|sắp xếp có trật tự
record|ghi lại thông tin
highlight|đánh dấu làm nổi bật
notice|nhận thấy
repeat|lặp lại
remember|nhớ
forget|quên
understand|hiểu
mistake|lỗi; điều làm hoặc hiểu sai
progress|sự tiến bộ
confidence|sự tự tin
mention|nhắc đến ngắn gọn
discuss|thảo luận
suggest|gợi ý; đề xuất
recommend|khuyên dùng
persuade|thuyết phục ai hành động
convince|làm ai tin một điều
inform|thông báo
remind|nhắc nhớ
reply|trả lời
respond|phản hồi
express|bày tỏ
explain|giải thích
pronounce|phát âm
translate|dịch
interrupt|ngắt lời; làm gián đoạn
appointment|cuộc hẹn
arrangement|sự sắp xếp; kế hoạch đã thống nhất
schedule|lịch trình
task|nhiệm vụ
project|dự án
colleague|đồng nghiệp
employer|người hoặc tổ chức sử dụng lao động
employee|nhân viên
salary|tiền lương định kỳ
profession|nghề cần đào tạo chuyên môn
training|sự đào tạo
requirement|yêu cầu; điều kiện cần đáp ứng
achievement|thành tựu
ambition|hoài bão
deadline|hạn chót
arrange|sắp xếp; lên kế hoạch
avoid|tránh
manage|xoay xở làm được
achieve|đạt được
afford|có đủ tiền hoặc điều kiện chi trả
allow|cho phép
depend|phụ thuộc
involve|bao gồm; đòi hỏi phải có
require|yêu cầu; cần
provide|cung cấp
support|hỗ trợ; ủng hộ
encourage|khuyến khích
prevent|ngăn chặn
protect|bảo vệ
reduce|giảm bớt
accurate|chính xác
appropriate|phù hợp với tình huống
available|có sẵn
aware|nhận biết; ý thức được
capable|có khả năng
certain|chắc chắn
common|phổ biến
complex|phức tạp
convenient|thuận tiện
effective|đạt kết quả mong muốn
efficient|hiệu quả, ít lãng phí nguồn lực
essential|thiết yếu
familiar|quen thuộc
flexible|linh hoạt
independent|độc lập
likely|có khả năng xảy ra
obvious|rõ ràng
ordinary|bình thường
particular|cụ thể; riêng biệt
practical|thiết thực
previous|trước đó
recent|gần đây
relevant|liên quan
similar|tương tự
specific|cụ thể; rõ ràng
suitable|phù hợp
temporary|tạm thời
typical|điển hình
unusual|khác thường
valuable|có giá trị; hữu ích
abroad|ở hoặc ra nước ngoài
accommodation|chỗ ở
destination|điểm đến
departure|sự khởi hành
arrival|sự đến nơi
journey|hành trình
route|tuyến đường
direction|hướng
distance|khoảng cách
entrance|lối vào
exit|lối ra
local|thuộc địa phương
remote|xa xôi
crowded|đông đúc
delay|sự chậm trễ
balanced|cân bằng
habit|thói quen
routine|nếp sinh hoạt thường ngày
symptom|triệu chứng
treatment|việc điều trị
recover|hồi phục
injury|chấn thương
patient|bệnh nhân
healthy|khỏe mạnh
mental|thuộc tinh thần; tâm trí
physical|thuộc cơ thể; thể chất
energy|năng lượng; sức lực
pressure|áp lực
stress|căng thẳng
benefit|lợi ích
access|khả năng hoặc quyền tiếp cận
behaviour|hành vi; cách cư xử
citizen|công dân
volunteer|tình nguyện viên
resource|nguồn lực; tài nguyên
pollution|sự ô nhiễm
climate|khí hậu
species|loài
wildlife|động vật và thực vật hoang dã
sustainable|bền vững, không làm cạn kiệt tài nguyên
renewable|có thể tái tạo
conservation|sự bảo tồn
waste|chất thải; đồ không còn dùng
consume|tiêu thụ
contribute|đóng góp
approach|cách tiếp cận
aspect|khía cạnh
concept|khái niệm
context|ngữ cảnh; bối cảnh
factor|yếu tố ảnh hưởng
feature|đặc điểm; tính năng
function|chức năng
method|phương pháp
process|quá trình
principle|nguyên tắc
range|phạm vi; nhiều loại khác nhau
research|nghiên cứu
response|câu trả lời; phản ứng
structure|cấu trúc
theory|lý thuyết
therefore|vì vậy
however|tuy nhiên
moreover|hơn nữa
nevertheless|tuy vậy
otherwise|nếu không; trong trường hợp khác
whereas|trong khi, dùng để đối chiếu
meanwhile|trong lúc đó
consequently|do đó; kết quả là
eventually|cuối cùng, sau một quá trình
gradually|dần dần
particularly|đặc biệt là
probably|có lẽ; nhiều khả năng
approximately|xấp xỉ
frequently|thường xuyên
rarely|hiếm khi`;
export const vocabularyMeanings = Object.fromEntries(
  text.split("\n").map((line) => line.split("|")),
);
