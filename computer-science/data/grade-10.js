window.courses[10] = {
  "stageExamples": [
    ["Câu hỏi nào cho dữ liệu để hiểu cách xếp phòng hiện tại?",
      "“Lần gần nhất hai lớp chọn cùng giờ, cô đã xử lý thế nào?”", "Hỏi về việc đã xảy ra", "Câu trả lời có thể nêu cụ thể người tham gia và các bước giải quyết.",
      "“Cô có thích lịch thông minh không?”", "Hỏi về sở thích", "Câu trả lời có hoặc không chưa cho biết quy trình đang vướng ở đâu."],
    ["Hai lượt cùng ngày. Có tranh đúng một chỗ không?",
      "P3 khung S1 và P3 khung S2, hai khung rời nhau.", "Khác chỗ trong lịch", "Cùng phòng nhưng hai khoảng thời gian không trùng.",
      "P3 khung S1 và P3 khung S1.", "Trùng chỗ", "Phòng, ngày và khung đều giống nhau."],
    ["Hai tòa đều có phòng tên Lab. Cách ghi đã phân biệt được chưa?",
      "Cả hai phiếu chỉ ghi “Lab”.", "Chưa đủ", "Tên chung có thể chỉ hai nơi khác nhau.",
      "Hai mã riêng A-Lab và B-Lab.", "Phân biệt được", "Mỗi mã đại diện duy nhất một phòng trong danh mục."],
    ["Lượt đặt có mã P8. Từ đó xác định được tòa nhà không?",
      "Danh mục có đúng một P8 ở tòa Đông.", "Tòa Đông", "Nối P8 ở phiếu với P8 trong danh mục rồi đọc cột tòa.",
      "Danh mục thiếu mã P8.", "Chưa xác định", "Không có hàng tương ứng để tra, cần kiểm tra lại mã."],
    ["Chỉ nhận phòng có thật, đúng khung và còn trống. Phiếu này thế nào?",
      "Phòng hợp lệ, khung có trong lịch và trống.", "Có thể nhận", "Từng điều kiện đều đã được kiểm tra.",
      "Phòng hợp lệ, khung có trong lịch nhưng đã đặt.", "Báo trùng lịch", "Chỉ điều kiện còn trống thay đổi, đủ làm kết quả đổi."],

    ["Tra tuần tự A, B, C, D và dừng khi gặp. Cần mấy lần so?",
      "Tìm B.", "2", "Đọc A rồi đến B.",
      "Tìm D.", "4", "Phải đi qua ba mã trước khi gặp D."],
    ["Từ điển lấy mã phòng làm khóa. Có giữ được cả hai tên không?",
      "Hai khóa khác nhau, A1 và A2.", "Giữ cả hai", "Mỗi khóa gắn với một giá trị riêng.",
      "Gán tên khác vào cùng khóa A1 hai lần.", "Chỉ còn tên sau tại A1", "Lần gán thứ hai thay giá trị trước. Cần mã phân biệt từng phòng."],
    ["Tra tuyến tính một mã không có. Phải duyệt bao nhiêu dòng?",
      "Danh mục 25 dòng.", "25 dòng", "Không gặp mã nên không thể dừng sớm.",
      "Danh mục 50 dòng.", "50 dòng", "Gấp đôi số hàng dẫn đến gấp đôi số lần so ở ca này."],
    ["Đây là loại thông tin nào?",
      "Lần chạy trên máy lớp mất 4 mili giây.", "Thời gian đo", "Con số gắn với máy, dữ liệu và lần chạy cụ thể.",
      "Quét tối đa n hàng khi có n phòng.", "Mức tăng theo kích thước", "Số phép so tăng theo số hàng. Đó là cách mô tả công việc khi dữ liệu lớn lên."],
    ["Dữ liệu có mã duy nhất. Ưu tiên cách tổ chức nào?",
      "Chủ yếu tra lặp lại theo đúng mã phòng.", "Bảng tra theo mã", "Chuẩn bị bảng tra một lần để dùng cho nhiều lượt tìm.",
      "Chủ yếu duyệt lần lượt theo thứ tự đã nhập.", "Danh sách theo thứ tự", "Duyệt tuần tự là việc chính, giữ danh sách là cách trực tiếp."],

    ["Cột mã phòng là khóa chính, đã có A1. Có thêm được dòng mới không?",
      "Dòng mới mang mã A2.", "Có, nếu các cột khác hợp lệ", "Mã chưa xuất hiện trong bảng.",
      "Dòng mới mang mã A1 ở tòa khác.", "Trùng khóa", "Khóa chính của bảng này là riêng mã. Đổi tòa không làm mã khác đi."],
    ["Danh mục chỉ có P1 và P2, phiếu phải tham chiếu phòng có thật. Dòng nào nạp được?",
      "Phiếu ghi P2, các mục khác hợp lệ.", "Nạp được", "Mã P2 có hàng tương ứng trong danh mục.",
      "Phiếu ghi P5, các mục khác hợp lệ.", "Cần kiểm tra mã", "Muốn giữ liên kết đúng phải có phòng tương ứng trước khi nạp phiếu."],
    ["Bảng có 2 lượt ngày D1, 1 lượt ngày D2. Bộ lọc trả mấy hàng?",
      "WHERE ngay = 'D1'", "2 hàng", "Chỉ giữ các dòng có ngày bằng D1.",
      "WHERE ngay = 'D2'", "1 hàng", "Đổi giá trị lọc, cả bảng gốc vẫn giữ ba hàng."],
    ["Một lượt đặt P1. Danh mục P1 và P2 cùng tên Lab. Phép ghép cho mấy hàng?",
      "Ghép trên mã P1 duy nhất.", "1 hàng", "Mã của lượt đặt chỉ khớp một phòng.",
      "Bản nhập có tên Lab, ghép theo tên chung Lab.", "2 hàng", "Hai tên trùng nhau tạo hai kết quả. Chọn mã duy nhất để ghép."],
    ["Quy tắc duy nhất là bộ phòng, ngày, khung. Đã có P2, D1, K1. Phiếu tiếp theo thế nào?",
      "P2, D2, K1", "Khác bộ", "Chỉ ngày thay đổi cũng tạo một bộ khác.",
      "P2, D1, K1", "Trùng bộ", "Ba thành phần giống hệt bản ghi đã có."],

    ["Hai nhóm cùng gửi phiếu. Giới hạn một lượt cho mỗi phòng, ngày, khung. Tối đa mấy lượt được nhận?",
      "Hai nhóm cùng phòng, cùng ngày và cùng khung.", "1 lượt", "Hai phiếu cùng tranh một chỗ, chỉ một phiếu có thể được xác nhận.",
      "Hai nhóm khác phòng, cùng ngày và cùng khung, cả hai đều trống.", "2 lượt", "Hai phòng là hai chỗ độc lập."],
    ["Một giao dịch phải ghi đủ cả phiếu và lịch. Sau bước cuối có gì?",
      "Cả hai bước thành công, giao dịch được xác nhận.", "Cả hai thay đổi", "Các bước được chốt cùng nhau.",
      "Bước thứ hai lỗi và giao dịch đã hoàn tác.", "Không giữ phần vừa ghi", "Hoàn tác đưa cả hai bảng về trạng thái trước giao dịch."],
    ["Nên hiện thông báo nào cho người đặt?",
      "Hệ thống xác nhận đã lưu P2, K1.", "Đặt thành công P2, K1", "Có thể báo đúng chỗ đã ghi nhận.",
      "P2, K1 đã được người khác xác nhận.", "K1 đã có người đặt, chọn khung khác", "Lời báo nêu lý do và việc có thể làm tiếp, tránh để người dùng hiểu đã đặt được."],
    ["Quy tắc hủy giải phóng chỗ. Có thể nhận lượt mới cùng khung chưa?",
      "Yêu cầu hủy chưa xong, lịch vẫn còn lượt cũ.", "Chưa nhận", "Cần căn cứ vào trạng thái đã được xác nhận.",
      "Đã hủy thành công, lịch đã trống.", "Có thể nhận", "Kiểm tra lại đúng phòng và khung sau khi hủy."],
    ["Lỗi cũ làm mất lịch phòng khác khi hủy. Phép thử đã kiểm tra được chưa?",
      "Chỉ tạo P1 rồi hủy P1.", "Thiếu phòng đối chiếu", "Không thể thấy lịch P2 mất nếu chưa từng có lịch P2.",
      "Tạo P1 và P2, hủy P1, kiểm tra P2 còn nguyên.", "Đã kiểm tra đúng lỗi", "Kiểm tra cả tác động mong muốn lẫn phần đáng ra phải giữ nguyên."],

    ["Dấu mốc nào giúp nhóm tìm lại phiên bản đang chạy?",
      "Chỉ ghi “đã sửa” vào sổ.", "Thiếu mốc phiên bản", "Lời ghi không xác định chính xác tập thay đổi cần mở lại.",
      "Ghi mã lần lưu Git kèm kết quả kiểm tra.", "Có mốc để đối chiếu", "Mã phiên bản giúp gắn kết quả với đúng nội dung đã thử."],
    ["Nhóm muốn sửa riêng màn chọn ngày, chưa đưa vào bản chung. Chọn cách nào?",
      "Tạo nhánh mới từ bản chung đã chốt.", "Có vùng làm riêng", "Nhóm có thể xem các thay đổi của tính năng trước khi ghép.",
      "Sửa trực tiếp lên phiên bản mọi người đang dùng.", "Chưa tách phần thử", "Bạn khác có thể nhận cả phần chưa thử xong. Tách nhánh theo mục đích thay đổi."],
    ["Trong phần so sánh mã, thay đổi này ảnh hưởng gì?",
      "Đổi chữ trên nút từ “Lưu” sang “Đặt phòng”.", "Nhãn giao diện", "Luật ghi lịch giữ nguyên, người dùng nhìn thấy chữ mới.",
      "Đổi điều kiện từ so phòng sang so cả phòng và ngày.", "Quy tắc xử lý", "Cần thử lại hai lượt cùng phòng nhưng khác ngày."],
    ["AI gợi ý bỏ cột ngày khi xét trùng. Ca nào phát hiện sai?",
      "Thử cùng phòng, cùng khung ở hai ngày khác nhau.", "Phân biệt được", "Luật đúng cho phép cả hai, luật bỏ ngày lại coi là trùng.",
      "Thử cùng phòng, cùng khung và cùng ngày.", "Chưa phân biệt", "Cả hai luật đều báo trùng nên một ca này chưa đủ."],
    ["Nhóm quy ước chỉ ghép sau khi duyệt và thử đạt. Đã đủ chưa?",
      "Đã có người duyệt, còn một phép thử chưa chạy.", "Chưa đủ", "Vẫn còn một điều kiện chưa có bằng chứng.",
      "Đã duyệt và tất cả phép thử yêu cầu đều đạt.", "Đủ điều kiện của nhóm", "Ghi lại phiên bản đã kiểm tra cùng quyết định ghép."],

    ["Hai lớp cùng chọn K2 ngày D. Có thể nhận cả hai không?",
      "Lớp A chọn P1, lớp B chọn P2, hai phòng trống.", "Có", "K2 ở hai phòng khác nhau tạo hai chỗ.",
      "Cả hai lớp chọn P1.", "Không", "Một phòng tại cùng khung chỉ đáp ứng một lượt."],
    ["Theo sơ đồ, có tìm được đúng tòa từ lượt đặt không?",
      "Lượt ghi P3, danh mục ghi P3 ở tòa B.", "Xác định được tòa B", "Dùng P3 làm điểm nối giữa lượt và phòng.",
      "Lượt chỉ ghi “Lab”, cả hai tòa đều có Lab.", "Cần bổ sung mã", "Từ tên Lab có hai đường đi, chưa chọn được một tòa."],
    ["Vừa lưu một lượt P1, D1, K2 vào lịch trống. Tra cứu P1 có gì?",
      "Lọc ngày D1.", "Một lượt K2", "Ngày truy vấn trùng ngày vừa ghi.",
      "Lọc ngày D2.", "Danh sách trống", "Lịch mới thêm chỉ thuộc D1. Đừng bỏ điều kiện lọc ngày."],
    ["Hai phòng cùng có lịch K2. Hủy riêng phòng P2 xong, P1 còn mấy lượt K2?",
      "Cả hai lịch ở ngày D1.", "Một lượt", "Hủy P2 giữ nguyên lượt ở P1.",
      "Lịch P2 đổi sang ngày D2 trước khi hủy, P1 vẫn ở D1.", "Một lượt", "Phòng cần xem là P1. Hủy ở P2 không tác động tới nó.", "Không còn lượt"],
    ["Cùng thấy lịch trống trước khi gửi. Ràng buộc được kiểm lúc ghi. Sổ giữ bao nhiêu lượt?",
      "Hai người đặt cùng phòng, ngày, khung.", "Một lượt", "Trạng thái thấy lúc đầu chưa phải xác nhận. Khi ghi, chỉ một lượt được chốt.",
      "Người thứ hai chọn khung khác cũng trống.", "Hai lượt", "Bộ khóa không còn trùng nên cả hai lượt đều có chỗ."],

    ["Bạn cần phòng Tin học tòa Bắc. Màn hình cho đủ thông tin chưa?",
      "Hai lựa chọn đều ghi “Tin học”.", "Chưa đủ", "Hai dòng cùng tên không giúp chọn đúng tòa.",
      "Hiện tên, mã và tòa của từng phòng.", "Có thể chọn", "Đối chiếu chữ Bắc và mã phòng với phiếu của lớp."],
    ["Danh mục có hai phòng cùng tên. Một lượt vẫn hiện hai dòng sau khi ghép. Sửa đúng chưa?",
      "Đổi sang ghép bằng mã riêng, kết quả còn một dòng đúng phòng.", "Đã khớp lượt gốc", "So số hàng và mã phòng với bảng trước khi ghép.",
      "Chỉ đổi thứ tự hiển thị, vẫn hiện hai dòng.", "Chưa sửa được", "Sắp xếp không thay đổi các cặp hàng đã ghép sai."],
    ["Đã kiểm cả chặn trùng lẫn đặt lại sau hủy chưa?",
      "Đặt lần đầu, thử đặt trùng và thấy báo bận.", "Thiếu lần sau hủy", "Mới kiểm tra lúc chỗ đã có người.",
      "Đặt, chặn trùng, hủy rồi đặt lại thành công.", "Có đủ hai kết quả", "Quan sát cả lúc bận và lúc đã giải phóng cùng một khung."],
    ["So ghép lịch theo tên với ghép theo mã. Bộ nào làm rõ khác biệt?",
      "Mỗi phòng có một tên riêng.", "Khó thấy khác biệt", "Cả hai cách có thể cùng ghép đúng khi tên chưa trùng.",
      "Hai tòa có hai phòng cùng tên, mã khác nhau.", "Thấy khác biệt", "Một lượt ghép theo tên có thể ra hai hàng, theo mã chỉ ra một."],
  ],
  "practicePairs": {
    "1": [
      ["Muốn biết người trực coi hai lịch thế nào là xung đột, nên hỏi gì?","Hai lượt nào không thể cùng chấp nhận?","Ai cần biết khi một lượt bị hủy?","Bạn thích trang màu gì?","Mỗi câu phỏng vấn nên làm rõ một quy tắc hoặc trách nhiệm cụ thể."],
      ["Muốn biết phải báo cho ai khi hủy phòng, nên hỏi gì?","Ai cần biết khi một lượt bị hủy?","Hai lượt nào không thể cùng chấp nhận?","Bạn thích trang màu gì?","Mỗi câu phỏng vấn nên làm rõ một quy tắc hoặc trách nhiệm cụ thể."]
    ],
    "2": [
      ["Đã có ngày và khung giờ. Thiếu trường nào để phân biệt hai địa điểm đặt?","Mã phòng","Khung giờ","Màu biển phòng","Một lượt theo khung cố định được xác định bằng phòng, ngày và khung."],
      ["Đã có mã phòng và ngày. Thiếu trường nào để phân biệt hai buổi cùng ngày?","Khung giờ","Mã phòng","Màu biển phòng","Một lượt theo khung cố định được xác định bằng phòng, ngày và khung."]
    ],
    "3": [
      ["Đặt mã cho hai phòng cùng tên Lab. Cặp nào phân biệt được chúng?","LAB-A và LAB-B","Mã phòng đã cấp","Cấp cùng mã cho hai phòng","Định danh cần duy nhất và ổn định khi tên hiển thị thay đổi."],
      ["Đã đổi biển tên ở cửa. Để lịch cũ vẫn tìm đúng phòng, nên giữ gì?","Mã phòng đã cấp","LAB-A và LAB-B","Cấp cùng mã cho hai phòng","Định danh cần duy nhất và ổn định khi tên hiển thị thay đổi."]
    ],
    "4": [
      ["Mỗi lịch có phong_id. Liên kết này trỏ đến thực thể nào?","Phòng","Người đặt","Khung giờ của hôm qua","Nhìn ý nghĩa của khóa tham chiếu để xác định bảng đích."],
      ["Mỗi lịch còn có nguoi_dat_id. Liên kết thứ hai trỏ đến thực thể nào?","Người đặt","Phòng","Khung giờ của hôm qua","Nhìn ý nghĩa của khóa tham chiếu để xác định bảng đích."]
    ],
    "5": [
      ["Phiếu chỉ tới phòng chưa có trong danh mục. Quy tắc nào bị vi phạm?","Phòng tham chiếu phải tồn tại","Một chỗ chỉ có một lượt hiệu lực","Tên phòng phải có dấu","Tính hợp lệ của tham chiếu và tính duy nhất của lịch là hai ràng buộc khác nhau."],
      ["Hai phiếu trùng phòng, ngày, khung. Quy tắc nào bị vi phạm?","Một chỗ chỉ có một lượt hiệu lực","Phòng tham chiếu phải tồn tại","Tên phòng phải có dấu","Tính hợp lệ của tham chiếu và tính duy nhất của lịch là hai ràng buộc khác nhau."]
    ],
    "6": [
      ["Tra tuần tự [R4,R8,R1,R6] tìm R8. Mấy lần so?","2","4","1","Đếm tới vị trí đầu tiên chứa mã."],
      ["Tra từ đầu cùng danh sách [R4,R8,R1,R6] tìm R6. Mấy lần so?","4","2","1","Đếm tới vị trí đầu tiên chứa mã."]
    ],
    "7": [
      ["Từ điển rooms dùng mã phòng làm khóa. Muốn lấy phòng R5, dùng khóa nào?","R5","L9","Tên người đang trực","Chọn đúng loại định danh mà chỉ mục sử dụng."],
      ["Từ điển bookings dùng mã lượt đặt làm khóa. Muốn lấy lượt L9 dùng khóa nào?","L9","R5","Tên người đang trực","Chọn đúng loại định danh mà chỉ mục sử dụng."]
    ],
    "8": [
      ["Quét toàn bộ 15 phòng rồi tăng lên 45 phòng. Thêm mấy lượt xét?","30","15","45","Với một lượt xét mỗi phòng, lấy kích thước mới trừ kích thước cũ."],
      ["Quét 15 phòng rồi tăng lên 30 phòng. Thêm mấy lượt xét?","15","30","45","Với một lượt xét mỗi phòng, lấy kích thước mới trừ kích thước cũ."]
    ],
    "9": [
      ["Hai lần chạy cùng dữ liệu cho 8 ms và 11 ms. Điều đó cho thấy gì?","Thời gian đo có dao động","Tuyến tính theo kích thước","Chắc chắn thời gian luôn là 8 ms","Dùng số bước ở nhiều kích thước để phân tích tăng trưởng, tách khỏi nhiễu đo."],
      ["Số bước lần lượt là n, 2n, 4n khi kích thước là n, 2n, 4n. Mẫu này phù hợp bậc nào?","Tuyến tính theo kích thước","Thời gian đo có dao động","Chắc chắn thời gian luôn là 8 ms","Dùng số bước ở nhiều kích thước để phân tích tăng trưởng, tách khỏi nhiễu đo."]
    ],
    "10": [
      ["Cần tra lặp lại phòng bằng mã duy nhất. Cấu trúc nào thuận tiện?","Từ điển theo mã","Danh sách theo thứ tự đi","Một biến chỉ giữ phòng cuối","Chọn cấu trúc theo thao tác tra hoặc yêu cầu bảo toàn trình tự và lần lặp."],
      ["Cần trình bày các phòng theo đúng thứ tự đoàn vừa đi qua, kể cả phòng lặp. Cấu trúc nào tự nhiên?","Danh sách theo thứ tự đi","Từ điển theo mã","Một biến chỉ giữ phòng cuối","Chọn cấu trúc theo thao tác tra hoặc yêu cầu bảo toàn trình tự và lần lặp."]
    ],
    "11": [
      ["Muốn cấm hai phòng có cùng mã khóa chính. Dùng ràng buộc nào?","Khóa chính trên mã phòng","Khóa ngoại tới bảng phòng","Đổi màu dòng trùng","Khóa chính định danh một dòng; khóa ngoại bảo vệ liên kết."],
      ["Muốn lịch không được trỏ đến phòng chưa tạo. Dùng gì?","Khóa ngoại tới bảng phòng","Khóa chính trên mã phòng","Đổi màu dòng trùng","Khóa chính định danh một dòng; khóa ngoại bảo vệ liên kết."]
    ],
    "12": [
      ["Đã có R1, thứ Hai, K2. Thêm R1, thứ Ba, K2 có trùng cả bộ ba không?","Không trùng","Trùng","Thiếu dữ kiện về tên phòng","So cả phòng, ngày và khung trước khi kết luận."],
      ["Đã có R2, thứ Ba, K1. Nạp lại đúng R2, thứ Ba, K1. Có trùng không?","Trùng","Không trùng","Thiếu dữ kiện về tên phòng","So cả phòng, ngày và khung trước khi kết luận."]
    ],
    "13": [
      ["Muốn lấy lịch của riêng R8, WHERE lọc theo cột nào?","ma_phong","ngay","ten_nguoi_truc","Điều kiện WHERE phải dùng trường thể hiện tiêu chí cần lọc."],
      ["Muốn lấy mọi phòng trong riêng ngày 12/10, lọc theo cột nào?","ngay","ma_phong","ten_nguoi_truc","Điều kiện WHERE phải dùng trường thể hiện tiêu chí cần lọc."]
    ],
    "14": [
      ["Khi nối lịch với phòng, cột Dat.phong_id ghép với cột nào?","Phong.id","Nguoi.id","Dat.ngay","Ghép khóa tham chiếu với khóa của thực thể tương ứng."],
      ["Khi nối lịch với người đặt, cột Dat.nguoi_id ghép với cột nào?","Nguoi.id","Phong.id","Dat.ngay","Ghép khóa tham chiếu với khóa của thực thể tương ứng."]
    ],
    "15": [
      ["Ràng buộc chỉ gồm phòng và ngày vô tình cấm việc hợp lệ nào?","Đặt cùng phòng cùng ngày ở hai khung khác nhau","Đặt hai phòng khác nhau cùng ngày cùng khung","Đặt trùng cả ba trường","Bỏ một thành phần làm ràng buộc coi hai lượt khác nhau là trùng."],
      ["Ràng buộc chỉ gồm ngày và khung vô tình cấm việc hợp lệ nào?","Đặt hai phòng khác nhau cùng ngày cùng khung","Đặt cùng phòng cùng ngày ở hai khung khác nhau","Đặt trùng cả ba trường","Bỏ một thành phần làm ràng buộc coi hai lượt khác nhau là trùng."]
    ],
    "16": [
      ["Ba người cùng xin một phòng, cùng ngày, cùng khung trống. Tối đa bao nhiêu lượt thành công?","1","2","3","Giới hạn áp dụng riêng cho từng bộ phòng–ngày–khung."],
      ["Hai người đặt hai phòng trống khác nhau cùng giờ, đủ điều kiện. Tối đa bao nhiêu lượt thành công?","2","1","3","Giới hạn áp dụng riêng cho từng bộ phòng–ngày–khung."]
    ],
    "17": [
      ["Đã ghi đủ các bước hợp lệ của giao dịch. Chọn thao tác nào để xác nhận?","Commit","Rollback","Ghi nhận thành công trước khi kiểm","Giao dịch hoặc hoàn tất đầy đủ, hoặc quay về trạng thái trước giao dịch."],
      ["Ghi một bước bị lỗi, cần hủy toàn bộ phần đang làm trong giao dịch. Chọn gì?","Rollback","Commit","Ghi nhận thành công trước khi kiểm","Giao dịch hoặc hoàn tất đầy đủ, hoặc quay về trạng thái trước giao dịch."]
    ],
    "18": [
      ["Bảng báo khung K4 đã có người giữ. Nên nhắn gì?","K4 đã kín, hãy chọn khung khác","Đã xác nhận lượt K5","Lịch của mọi phòng đều đầy","Thông báo đúng trạng thái và giúp người dùng biết bước tiếp theo."],
      ["Đã lưu thành công một lượt K5. Nên hiện gì?","Đã xác nhận lượt K5","K4 đã kín, hãy chọn khung khác","Lịch của mọi phòng đều đầy","Thông báo đúng trạng thái và giúp người dùng biết bước tiếp theo."]
    ],
    "19": [
      ["Hủy thành công lượt duy nhất của R3 tại K1. Hiện còn mấy lượt hiệu lực ở chỗ đó?","0","1","2","Phân biệt bản ghi lịch sử với lượt đặt còn hiệu lực."],
      ["Sau khi hủy, một người khác đặt đúng chỗ trống và được xác nhận. Còn mấy lượt hiệu lực?","1","0","2","Phân biệt bản ghi lịch sử với lượt đặt còn hiệu lực."]
    ],
    "20": [
      ["Sau sửa lỗi trùng, test hai lượt giống hệt phải khẳng định gì?","Chỉ một lượt hiệu lực","Cả hai lượt đều hiệu lực","Cấm mọi lượt sau lượt đầu","Thử cả trường hợp cần ngăn và trường hợp vẫn phải cho qua."],
      ["Test bổ sung hai lượt khác phòng và đều hợp lệ phải khẳng định gì?","Cả hai lượt đều hiệu lực","Chỉ một lượt hiệu lực","Cấm mọi lượt sau lượt đầu","Thử cả trường hợp cần ngăn và trường hợp vẫn phải cho qua."]
    ],
    "21": [
      ["Muốn lưu mốc phiên bản có lời nhắn cho thay đổi đã chọn. Thao tác gì?","Commit","Xem log","Tạo phòng mới trong lịch","Commit tạo mốc, log cho đọc lại lịch sử mốc."],
      ["Muốn xem danh sách các mốc và lời nhắn đã có. Thao tác gì?","Xem log","Commit","Tạo phòng mới trong lịch","Commit tạo mốc, log cho đọc lại lịch sử mốc."]
    ],
    "22": [
      ["Muốn làm tính năng trên dòng phát triển riêng. Tạo gì?","Nhánh","Thẻ phiên bản (tag)","Một hàng lịch đặt","Nhánh theo các lần phát triển, tag đặt tên cho mốc cụ thể."],
      ["Muốn đánh dấu chính xác phiên bản đã bàn giao bằng tên cố định. Dùng gì?","Thẻ phiên bản (tag)","Nhánh","Một hàng lịch đặt","Nhánh theo các lần phát triển, tag đặt tên cho mốc cụ thể."]
    ],
    "23": [
      ["Trong bản diff, dòng thêm điều kiện kiểm ngày. Cần xác định gì khi duyệt?","Những ca đặt nào sẽ đổi kết quả","Nội dung hiện cho người dùng khi lỗi","Đếm số tác giả","Nối từng thay đổi với hành vi mà nó có thể tác động."],
      ["Diff chỉ sửa lời thông báo lỗi. Phần nào cần kiểm trước tiên?","Nội dung hiện cho người dùng khi lỗi","Những ca đặt nào sẽ đổi kết quả","Đếm số tác giả","Nối từng thay đổi với hành vi mà nó có thể tác động."]
    ],
    "24": [
      ["AI sửa điều kiện trùng. Bộ thử nào kiểm được cả tính chặt và tính đủ?","Một ca trùng và một ca khác khung hợp lệ","Thứ tự hiển thị với thứ tự mong đợi","Số lượt thích của gợi ý","Kiểm gợi ý bằng ca thử có thể phân biệt hành vi cũ và mới."],
      ["AI chỉ sửa thứ tự lịch trên màn hình. Cần so gì để kiểm thay đổi đó?","Thứ tự hiển thị với thứ tự mong đợi","Một ca trùng và một ca khác khung hợp lệ","Số lượt thích của gợi ý","Kiểm gợi ý bằng ca thử có thể phân biệt hành vi cũ và mới."]
    ],
    "25": [
      ["Nhánh đã hoàn thành nhưng chưa duyệt. Bước nào giúp đồng đội kiểm trước khi ghép?","Gửi bản thay đổi để duyệt và chạy test","Ghép nhánh đã duyệt","Xóa lịch sử nhánh chung","Quy trình ghép cần chỉ rõ bản thay đổi đã được kiểm."],
      ["Đã duyệt, test đạt, nhóm đồng ý đưa vào nhánh chung. Thao tác nào tiếp theo?","Ghép nhánh đã duyệt","Gửi bản thay đổi để duyệt và chạy test","Xóa lịch sử nhánh chung","Quy trình ghép cần chỉ rõ bản thay đổi đã được kiểm."]
    ],
    "30": [
      ["Hủy R4 ngày 5 ở K1 nhưng R4 ngày 6 cũng biến mất. Điều kiện hủy có thể thiếu gì?","Ngày","Khung giờ","Tên người trực","So cặp bản ghi bị tác động nhầm để biết trường phân biệt bị bỏ sót."],
      ["Hủy R4 ngày 5 ở K1 nhưng R4 ngày 5 ở K2 cũng biến mất. Điều kiện có thể thiếu gì?","Khung giờ","Ngày","Tên người trực","So cặp bản ghi bị tác động nhầm để biết trường phân biệt bị bỏ sót."]
    ],
    "33": [
      ["Nghiệm thu ca trùng: hai yêu cầu cho đúng một chỗ. Số lượt hiệu lực mong đợi?","1","2","0","Ca nghiệm thu cần chứng minh hệ thống ngăn trùng mà vẫn nhận các lượt độc lập."],
      ["Nghiệm thu ca không trùng: cùng ngày và khung nhưng hai phòng đều rảnh. Số lượt hợp lệ mong đợi?","2","1","0","Ca nghiệm thu cần chứng minh hệ thống ngăn trùng mà vẫn nhận các lượt độc lập."]
    ]
  },
  "examPairs": [
    [
      [2,"Hai phòng cùng có tên Tin học. Người xếp lịch cần mã phòng, ngày và khung giờ để làm gì?","Xác định đúng một chỗ trong lịch","Tự suy ra tên giáo viên","Thay cho mọi phép đo thời gian"],
      [5,"P01 và P02 cùng được đặt K1 một ngày. Theo quy tắc không trùng phòng/ngày/khung, điều nào đúng?","Hợp lệ vì khác phòng","Hai lượt luôn xung đột","Phải hủy cả hai"]
    ],
    [
      [7,"Lập chỉ mục mã phòng trước khi tra nhiều lần. Khi đổi mã, cần làm gì?","Cập nhật cả chỉ mục và bản ghi liên quan","Giữ mã cũ trong chỉ mục mãi","Xóa mọi lịch trong ngày"],
      [9,"#Tìm tuần tự một mã vắng mặt trong danh sách có 16 phòng cần xét bao nhiêu phòng nếu duyệt hết?","16"]
    ],
    [
      [14,"Bảng Dat có mã phòng, bảng Phong có tên. JOIN theo cặp nào?","Dat.ma_phong và Phong.ma","Dat.ngay và Phong.ten","Dat.khung và Phong.ten"],
      [15,"Ràng buộc duy nhất chỉ đặt trên ma_phong. Nó chặn nhầm trường hợp nào?","Cùng phòng được đặt ở hai ngày khác nhau","Cùng phòng cùng ngày cùng khung","Không có trường hợp nào"]
    ],
    [
      [17,"Hai lượt đặt cùng K1 đều thấy P03 trống trước khi ghi. Cơ chế nào giữ chỉ một lượt hợp lệ?","Ràng buộc duy nhất khi ghi và xử lý kết quả giao dịch","Để từng màn hình tự quyết","Chờ người dùng tự phát hiện"],
      [19,"Sau khi hủy lượt duy nhất, cần kiểm tra gì trước khi nhận bản sửa?","Chỗ được đặt lại đúng một lần và phòng khác giữ nguyên","Chỉ tiêu đề lịch","Chỉ tên người viết mã"]
    ],
    [
      [23,"Bạn sửa phần lọc theo ngày. Khi duyệt thay đổi nên thử gì?","Hai ngày khác nhau và số dòng trả về cho từng ngày","Chỉ đếm số dòng thay đổi trong Git","Chỉ đổi tên nhánh"],
      [25,"Điều gì nên hoàn thành trước khi ghép thay đổi vào nhánh chung?","Kiểm thử và duyệt thay đổi","Xóa toàn bộ ca thử","Ghi đè mọi nhánh khác"]
    ],
    [
      [30,"P01 và P02 đều có lượt ở K2. Hủy P01 khiến P02 mất theo. Điều kiện hủy cần kiểm gì trước?","Đủ mã phòng cùng ngày và khung","Chỉ tên người dùng","Chỉ khung K2"],
      [33,"Ca nào cho thấy lịch chống đặt trùng đúng mà vẫn cho phép lượt hợp lệ?","Thử hai yêu cầu cùng chỗ và một yêu cầu khác phòng","Chỉ thử mỗi phòng một lần","Chỉ đếm số nút đặt"]
    ]
  ],
  "guides": [
    {
      "title": "Một lượt đặt cần những dữ kiện nào?",
      "example": "Có hai phòng cùng tên “Tin học” nhưng ở hai tòa nhà, mang mã P01 và P02. Lượt đặt còn phải ghi ngày và khung giờ để phân biệt các buổi học.",
      "question": "Hai lượt cùng phòng, cùng khung K1 nhưng khác ngày có trùng lịch không?",
      "answer": "Không, ngày là một phần của lượt đặt",
      "alternative": "Có, chỉ mã phòng và khung là đủ",
      "why": "Một chỗ trong lịch được xác định bởi cả phòng, ngày và khung. Thay ngày là sang một chỗ khác."
    },
    {
      "title": "Chi phí lập chỉ mục",
      "example": "Tra cuối danh sách 100 phòng có thể cần 100 phép so sánh. Một từ điển theo mã thường cho phép tra nhanh hơn, nhưng trước đó phải đọc dữ liệu để tạo chỉ mục và sau đó phải cập nhật khi phòng thay đổi.",
      "question": "Khi so tổng chi phí của hai cách, nên tính thêm việc gì?",
      "answer": "Thời gian dựng và duy trì chỉ mục",
      "alternative": "Chỉ số ký tự trong tên hàm",
      "why": "Nếu chỉ tra một lần, chi phí chuẩn bị có thể lớn so với lợi ích. Tra lặp lại nhiều lần sẽ dẫn tới lựa chọn khác."
    },
    {
      "title": "Vì sao ghép bảng bằng mã phòng?",
      "example": "Bảng Phong giữ mã và tên. Bảng Dat giữ mã phòng, ngày, khung. Khi muốn hiện tên phòng trong lịch, JOIN ghép hai dòng có cùng mã phòng.",
      "question": "Nếu chỉ ghép hai phòng theo tên “Tin học”, điều gì có thể xảy ra?",
      "answer": "Một lượt đặt có thể bị ghép với cả hai phòng cùng tên",
      "alternative": "Tên trùng sẽ tự động chọn đúng tòa",
      "why": "Mã phòng là định danh riêng. So tên không phân biệt được hai bản ghi có cùng tên hiển thị."
    },
    {
      "title": "Hai yêu cầu cùng thấy chỗ trống",
      "example": "Hai học sinh cùng nhìn lịch trước khi có ai ghi. Cả hai đều thấy P01 còn trống trong cùng khung giờ. Cần có ràng buộc duy nhất tại dữ liệu và xử lý kết quả khi ghi.",
      "question": "Nếu lượt thứ nhất đã ghi thành công, lượt thứ hai nên nhận gì?",
      "answer": "Báo khung đã được đặt và chỉ giữ một chỗ",
      "alternative": "Báo thành công vì trước đó màn hình còn trống",
      "why": "Chính kết quả ghi quyết định ai giữ chỗ. Kiểm tra trên màn hình trước đó không đủ để giải quyết hai yêu cầu đồng thời."
    },
    {
      "title": "Đọc thay đổi trước khi ghép",
      "example": "Bạn sửa chức năng hủy lịch trên một nhánh Git. Mã chạy được với một phòng, nhưng người duyệt muốn biết tác động lên phòng khác trong cùng khung giờ.",
      "question": "Ca thử nào kiểm tra được nguy cơ sửa quá rộng?",
      "answer": "Hủy P01 rồi kiểm tra lượt đặt P02 vẫn còn",
      "alternative": "Chỉ xem màn hình khởi động",
      "why": "Hai lượt khác nhau chỉ bởi mã phòng giúp phát hiện thao tác hủy quên lọc theo phòng."
    },
    {
      "title": "Bàn giao một lịch đã thử",
      "example": "Nhóm trình diễn đặt một phòng, nhận thông báo rồi hủy chỗ. Người xếp lịch muốn biết sau khi hủy tình trạng thực của chỗ có thay đổi hay chưa.",
      "question": "Bước nào cung cấp thêm bằng chứng?",
      "answer": "Đọc lại lịch rồi đặt lại đúng chỗ vừa hủy",
      "alternative": "Chỉ đọc thông báo “Đã hủy”",
      "why": "Đọc lại và đặt lại kiểm tra cả dữ liệu đã lưu và khả năng tái sử dụng chỗ cho người tiếp theo."
    }
  ],
 "name": "Lớp 10",
 "title": "Cấu trúc dữ liệu và hệ thống đặt phòng",
 "goal": "Không có đặt trùng khi hai yêu cầu cạnh tranh; truy vấn trả đúng và thiết kế được giải thích bằng số liệu.",
 "minutes": 45,
 "modules": [
  "Mô hình dữ liệu",
  "Cấu trúc và chi phí",
  "SQL",
  "Độ tin cậy",
  "Cộng tác với Git",
  "Đồ án và đánh giá cá nhân"
 ],
 "topicPractice": [
   {
     "question": "Một phòng đã được đặt K1. Cùng ngày, lớp khác muốn dùng K2 còn trống. Có xung đột theo quy ước khung cố định không?",
     "correct": "Không, hai khung khác nhau",
     "other": "Có, vì trùng phòng và ngày",
     "hint": "Đối chiếu đủ ba thành phần của lịch.",
     "why": "Bộ ba thay đổi ở khung giờ. Trong mô hình khung tách biệt, hai lớp có thể dùng phòng lần lượt."
   },
   {
     "question": "Lập từ điển mất 20 bước, mỗi lần tra mất 1 bước. Duyệt danh sách mất 5 bước mỗi lần. Tra 10 lần, cách nào ít bước hơn?",
     "correct": "Từ điển, tổng 30 bước",
     "other": "Danh sách, tổng 50 bước",
     "hint": "Tính chi phí chuẩn bị đúng một lần rồi cộng phần tra.",
     "why": "Từ điển dùng 20 + 10 = 30 bước. Danh sách dùng 5 × 10 = 50 bước trong ví dụ giả định."
   },
   {
     "question": "Cùng phòng P02 có hai lượt K1 vào hai ngày khác nhau. Chỉ lọc ma_phong = 'P02' có lấy riêng một ngày được không?",
     "correct": "Cần thêm điều kiện ngày",
     "other": "Đủ vì P02 là mã riêng",
     "hint": "Mã riêng của phòng có phải mã riêng của lượt đặt không?",
     "why": "Nhiều lượt có thể tham chiếu cùng một phòng. Điều kiện ngày mới tách được hai lượt này."
   },
   {
     "question": "Hệ thống báo cơ sở dữ liệu đang bận. Có thể báo luôn “phòng đã có người đặt” không?",
     "correct": "Chưa, cần kiểm lại lịch sau khi hết bận",
     "other": "Có, mọi tình huống bận đều do trùng lịch",
     "hint": "Đang bận là trạng thái của kho hay của phòng?",
     "why": "Kho bận có thể do một thao tác khác. Cần kết quả đọc lại để biết trạng thái thật của phòng."
   },
   {
     "question": "Bạn sửa cách lọc ngày, kiểm thử đạt nhưng bản so sánh còn có thay đổi tên phòng ngoài dự kiến. Nên làm gì?",
     "correct": "Làm rõ phần đổi tên trước khi ghép",
     "other": "Ghép ngay vì bộ thử đã đạt",
     "hint": "Bộ thử lọc ngày đã bao quát việc đổi tên chưa?",
     "why": "Duyệt phần thay đổi giúp phát hiện việc ngoài phạm vi mà các ca thử hiện tại chưa kiểm."
   },
   {
     "question": "Một lớp hỏi liệu lịch chạy nhanh khi trường thêm phòng. Báo cáo nào hữu ích hơn?",
     "correct": "Số bước với 10, 100 và 1.000 phòng",
     "other": "Một ảnh chụp lịch có ba phòng",
     "hint": "Cần quan sát điều gì khi kích thước thay đổi?",
     "why": "Các phép đo ở nhiều quy mô, cùng cách chọn mã, cho biết chi phí tra tăng ra sao."
   }
 ],
 "lessons": [
  {
   "title": "Phỏng vấn người xếp lịch bằng kịch bản",
   "question": "Hai lớp cùng xin phòng A vào tiết 2 cùng ngày. Người xếp lịch cần kiểm những gì?",
   "example": "Xác định đúng phòng, ngày và tiết. Nếu đã có lượt đặt, người xếp lịch cần báo bận và tìm khung khác. Đây là một ràng buộc, tức quy tắc lịch phải tuân theo.",
   "choiceHints": ["Màu giúp nhìn lịch dễ hơn. Em cần hỏi điều kiện khiến một lượt đặt bị từ chối.","Phông chữ không quyết định lúc nào hai lớp tranh cùng một chỗ. Hỏi về quy tắc xếp phòng."],
   "demo": "GV đóng vai người xếp lịch, đưa hai phiếu có giờ nhận, phòng, ngày và tiết. Yêu cầu hỏi cách giải quyết khi trùng.",
   "task": "Một em phỏng vấn, một em ghi lại câu nói và quy tắc rút ra; đổi vai với ca hủy.",
   "criterion": "Phiếu có người dùng, việc cần làm và ít nhất một ràng buộc được người dùng xác nhận.",
   "materials": "Thẻ phòng P01/P02, ngày giả định và khung cố định K1/K2.",
   "support": "Hỏi một mã có xác định duy nhất một phòng ở mọi tòa không."
  },
  {
   "title": "Xác định phòng và khung giờ",
   "question": "“Phòng Tin, thứ Hai” đã đủ để xác định một lượt đặt chưa?",
   "example": "Có thể có hai phòng Tin và nhiều ngày thứ Hai. Phiếu “P01, 08/03/2026, K1” xác định cả phòng, ngày cụ thể và khung giờ.",
   "choiceHints": ["Tên phòng có thể lặp ở hai tòa. Em cũng cần biết lúc nào dùng phòng.","Một môn có thể học ở nhiều phòng và nhiều buổi. Tìm đủ ba thông tin để giữ chỗ."],
   "demo": "Tách thực thể phòng khỏi một lần dùng phòng. Lịch mẫu chỉ dùng khung K1, K2 cố định trong từng ngày.",
   "task": "Gắn thẻ P01, ngày 08/03 và K1 lên hai phiếu; lần lượt thay ngày hoặc khung.",
   "criterion": "Em chỉ được bộ ba phòng–ngày–khung. Đổi một thành phần có thể tạo lịch riêng.",
   "materials": "Thẻ phòng P01/P02, ngày giả định và khung cố định K1/K2.",
   "support": "Hỏi một mã có xác định duy nhất một phòng ở mọi tòa không."
  },
  {
   "title": "Chọn mã phòng",
   "question": "Hai tòa nhà đều có phòng “Tin học”. Tên có làm khóa tốt không?",
   "example": "Trong bảng dữ liệu, khóa là giá trị dùng để phân biệt các hàng. Hai phòng cùng tên cần hai mã khác nhau, chẳng hạn P01 ở tòa A và P02 ở tòa B.",
   "choiceHints": ["Thử chỉ vào một phòng duy nhất khi cả hai đều ghi “Tin học”. Dấu hiệu nào tách được hai phòng?","Hai phòng có thể có cùng số ghế. Khóa cần phân biệt được cả khi chúng giống nhau về sức chứa."],
   "demo": "Đặt P01 ở tòa A, P02 ở tòa B; mã ổn định, tên có thể sửa.",
   "task": "Đổi tên hiển thị P01 rồi tìm lại một đơn đặt cũ bằng mã.",
   "criterion": "Đơn cũ còn trỏ đúng phòng, không nhập nhầm lịch của P02.",
   "materials": "Thẻ phòng P01/P02, ngày giả định và khung cố định K1/K2.",
   "support": "Hỏi một mã có xác định duy nhất một phòng ở mọi tòa không."
  },
  {
   "title": "Vẽ liên kết bảng",
   "question": "Trong mô hình mỗi phiếu đặt một phòng, cùng một mã phòng có thể xuất hiện trên nhiều phiếu không?",
   "example": "Có. Phòng P01 xuất hiện một lần trong bảng Phong, nhưng có thể xuất hiện trên nhiều hàng của bảng Dat vào các buổi khác nhau. Mỗi hàng Dat trỏ tới một phòng.",
   "choiceHints": ["Ngày cho biết lúc sử dụng. Cần nối mã phòng với cột nhận diện phòng trong danh mục.","Tên có thể trùng nhau. Cột nào của Phong chứa chính mã như P01?"],
   "demo": "GV vẽ Phong(ma,ten,toa) và Dat(ma_dat,ma_phong,ngay,khung), chỉ chiều khóa ngoại.",
   "task": "Hai em vẽ sơ đồ rồi nối ba phiếu đặt vào hai phòng; khoanh một mã phòng chưa tồn tại.",
   "criterion": "Giải thích được quan hệ một–nhiều và vì sao mã lạ cần bị từ chối.",
   "materials": "Thẻ phòng P01/P02, ngày giả định và khung cố định K1/K2.",
   "support": "Hỏi một mã có xác định duy nhất một phòng ở mọi tòa không."
  },
  {
   "title": "Viết ba quy tắc hợp lệ",
   "question": "Danh mục chỉ có P01 và P02. Phiếu P03, ngày 08/03, K1 trông đủ ba ô, có nhận được không?",
   "example": "Dù điền đủ, P03 không có trong danh mục. Báo người đặt chọn lại một phòng có thật trước khi ghi phiếu.",
   "choiceHints": ["Nếu mã để trống thì em sẽ tìm phòng nào trong danh mục?","Các khung có thể dùng nhiều phòng khác nhau. Hãy kiểm phòng được chọn có thật hay không."],
   "demo": "Viết ba quy tắc: phòng tồn tại, khung thuộc danh mục, mỗi bộ ba chỉ có một lượt đang hiệu lực.",
   "task": "Lập ba ca vi phạm riêng và một ca hợp lệ, dự đoán trạng thái kho sau mỗi ca.",
   "criterion": "Mỗi ca chỉ kiểm một quy tắc, có kết quả chấp nhận/từ chối và số hàng mong đợi.",
   "materials": "Thẻ phòng P01/P02, ngày giả định và khung cố định K1/K2.",
   "support": "Hỏi một mã có xác định duy nhất một phòng ở mọi tòa không."
  },
  {
   "title": "Tra phòng bằng danh sách",
   "question": "Tra từ đầu danh sách [P01, P02, P03, P04, P05] tới P04 thì so mấy lần?",
   "example": "So lần lượt với P01, P02, P03 rồi P04. Tính cả lần khớp, em dùng bốn phép so và dừng trước P05.",
   "retryHint": "Viết một vạch cho mỗi mã đã xét, gồm cả mã đầu và chính mã cần tìm.",
   "demo": "GV đánh dấu từng lần so trước khi dừng ở mã khớp.",
   "task": "Học sinh tra mã đầu, giữa, cuối và mã vắng, giữ nguyên danh sách năm phần tử.",
   "criterion": "P04 cần bốn phép so; mã không có cần năm.",
   "materials": "Danh sách mã phòng, từ điển theo mã và phiếu đo số phép tra.",
   "support": "Tách công xây chỉ mục lần đầu và công truy vấn nhiều lần."
  },
  {
   "title": "Lập chỉ mục bằng từ điển",
   "question": "Nếu phải tra theo mã một trăm lần, em chuẩn bị gì trước để đỡ dò từng hàng?",
   "example": "Lập từ điển, một cấu trúc ghép khóa với giá trị như “P01 → Tin học, tòa A”. Sau một lần chuẩn bị, mỗi lần tra em đưa vào mã để lấy thông tin phòng.",
   "choiceHints": ["Số thứ tự ghế có thể lặp ở mọi phòng. Khóa cần xác định một phòng duy nhất.","Ngày mai người đặt có thể khác. Chọn thông tin ổn định của chính phòng."],
   "demo": "Tạo chỉ mục Python phong_theo_ma = {p[\"ma\"]: p for p in ds}. Minh họa get với một mã vắng.",
   "task": "Em so kết quả của quét danh sách và tra từ điển, tách chi phí lập chỉ mục ban đầu.",
   "criterion": "Trả đúng cùng bản ghi; mã vắng trả None. Nêu được điều kiện mã phòng duy nhất.",
   "materials": "Danh sách mã phòng, từ điển theo mã và phiếu đo số phép tra.",
   "support": "Tách công xây chỉ mục lần đầu và công truy vấn nhiều lần."
  },
  {
   "title": "Đo số bước khi tăng dữ liệu",
   "question": "Tăng từ 10 lên 100 phòng, tra mã cuối bằng danh sách tăng bao nhiêu bước?",
   "example": "Duyệt tuần tự tới phòng cuối cần 10 lần so trong danh sách cũ và 100 ở danh sách mới. Số bước tăng thêm 90, tức số bước mới gấp 10 lần số cũ.",
   "retryHint": "Đề hỏi số mục tăng thêm. Lấy số mục mới trừ đi số mục cũ.",
   "demo": "GV đặt phép đếm trong vòng quét; với từ điển ghi số lời gọi tra ở cấp chương trình.",
   "task": "Đo với 10,100,1000 phòng và cùng quy tắc chọn mã cuối, trình bày thành bảng.",
   "criterion": "Phép so tuyến tính là 10,100,1000; không đồng nhất một lời gọi get với một phép toán máy.",
   "materials": "Danh sách mã phòng, từ điển theo mã và phiếu đo số phép tra.",
   "support": "Tách công xây chỉ mục lần đầu và công truy vấn nhiều lần."
  },
  {
   "title": "Phân biệt thời gian đo với bậc tăng trưởng",
   "question": "Một lượt đo nhỏ cho thấy danh sách nhanh hơn từ điển. Có bác được nhận định về bậc tăng không?",
   "example": "Một lần chạy với vài phòng chưa cho thấy chi phí tăng thế nào khi danh sách dài ra. Thử 10, 100 rồi 1.000 phòng, ghi số bước và tách thời gian chuẩn bị khỏi thời gian tra.",
   "choiceHints": ["Một kết quả chỉ mô tả lần chạy ấy. Cần thay đổi quy mô để nhìn thấy xu hướng.","Máy nhanh làm thời gian thay đổi. Em cần xem số phép so thay đổi ra sao khi thêm phòng."],
   "demo": "Phân biệt thời gian thực đo với số thao tác theo n. Đo nhiều lượt, dùng cùng dữ liệu và tách thời gian dựng.",
   "task": "So số bước xấu nhất của quét với tra từ điển trung bình, ghi thêm chi phí bộ nhớ.",
   "criterion": "Em giải thích biến động thời gian; quét O(n), tra từ điển trung bình O(1) sau chi phí dựng O(n).",
   "materials": "Danh sách mã phòng, từ điển theo mã và phiếu đo số phép tra.",
   "support": "Tách công xây chỉ mục lần đầu và công truy vấn nhiều lần."
  },
  {
   "title": "Chọn cấu trúc và giải thích",
   "question": "Với ba phòng chỉ tra một lần và với 1.000 phòng tra liên tục, chọn giống nhau không?",
   "example": "Ba phòng và một lượt tra có thể duyệt trực tiếp. Với 1.000 phòng và nhiều lượt tra theo mã, chi phí lập từ điển một lần có thể được bù bằng những lượt tra nhanh sau đó.",
   "choiceHints": ["Nối hết thành chữ vẫn phải dò và tách lại từng phần. Tìm cấu trúc nối thẳng mã với bản ghi.","Ảnh cho biết hình dáng phòng. Em cần tra dữ liệu bằng chính mã riêng của nó."],
   "demo": "GV đặt hai tình huống lên cùng bảng số liệu đo và số truy vấn.",
   "task": "Mỗi em viết quyết định cho một tình huống rồi phản biện bằng tình huống kia.",
   "criterion": "Quyết định dẫn ít nhất một số liệu, nêu công dựng, tần suất truy vấn hoặc bộ nhớ.",
   "materials": "Danh sách mã phòng, từ điển theo mã và phiếu đo số phép tra.",
   "support": "Tách công xây chỉ mục lần đầu và công truy vấn nhiều lần."
  },
  {
   "title": "Tạo bảng và khóa",
   "question": "Khi bật kiểm tra khóa ngoại, muốn ghi một lượt đặt P01 thì bảng nào cần có P01 trước?",
   "example": "Thêm P01 vào danh mục Phong trước. Khóa ngoại là cột tham chiếu sang bảng khác. Khi ghi Dat.ma_phong, cơ sở dữ liệu kiểm mã đó trong Phong.ma.",
   "choiceHints": ["Hai phòng dùng một mã sẽ không phân biệt được. Khóa ngoại dùng để nối lượt đặt tới một phòng.","Muốn kiểm xem mã phòng có tồn tại, cần có danh mục làm nơi đối chiếu."],
   "demo": "Dùng SQLite bật PRAGMA foreign_keys=ON cho mỗi kết nối. Tạo bảng Phong có khóa chính, Dat tham chiếu ma_phong.",
   "task": "Học sinh chèn P01 trước, thử đặt P01 và một mã không tồn tại trên dữ liệu thử.",
   "criterion": "Dòng P01 hợp lệ; mã lạ bị ràng buộc khóa ngoại chặn.",
   "materials": "SQLite trên tệp thử; bảng phòng và lượt đặt theo phòng, ngày, khung.",
   "support": "Kiểm số hàng trước và sau mỗi phép JOIN."
  },
  {
   "title": "Nạp lịch mẫu",
   "question": "Muốn thử cả hai phòng và hai khung, em có thể chuẩn bị lịch nhỏ thế nào?",
   "example": "Dùng P01 và P02 với K1, K2 cùng ngày. Đặt cả hai ở K1, để K2 trống. Ta có cả trường hợp đã đặt và còn chỗ để thử.",
   "choiceHints": ["Nếu cả ba giá trị trùng nhau thì sẽ có xung đột. So từng phần của hai hàng được cho.","K1 vẫn là một phần của lịch. Hai hàng có khung và ngày giống nhau, phần nào khác?"],
   "demo": "GV chuẩn bị P01, P02 và ba lượt khác bộ ba. Kiểm số hàng sau nạp.",
   "task": "Nạp trên cơ sở dữ liệu mới rồi đọc lại theo thứ tự mã phòng, khung.",
   "criterion": "Em đối chiếu được hai phòng, ba lượt; ghi rõ cách khởi tạo lại bộ dữ liệu thử.",
   "materials": "SQLite trên tệp thử; bảng phòng và lượt đặt theo phòng, ngày, khung.",
   "support": "Kiểm số hàng trước và sau mỗi phép JOIN."
  },
  {
   "title": "Truy vấn lịch theo ngày",
   "question": "Lấy lịch ngày 08/03 có được lẫn ngày 09/03 không?",
   "example": "Thêm điều kiện WHERE ngay = '2026-03-08' vào truy vấn SQL. WHERE giữ các hàng thỏa điều kiện, nên hàng của ngày 09/03 bị loại.",
   "choiceHints": ["Cùng phòng có thể được đặt nhiều ngày. Trường nào cho biết ngày sử dụng?","Giới hạn số dòng có thể giữ nhầm ngày. Cần một điều kiện đúng với mốc 08/03."],
   "demo": "Lưu ngày chuẩn YYYY-MM-DD, dùng WHERE ngay = ? với tham số và ORDER BY khung, ma_phong.",
   "task": "Thử ngày có hai lượt và ngày không có, kiểm danh sách trống.",
   "criterion": "Mọi dòng trả về thuộc đúng ngày; ngày trống không phát sinh hàng giả.",
   "materials": "SQLite trên tệp thử; bảng phòng và lượt đặt theo phòng, ngày, khung.",
   "support": "Kiểm số hàng trước và sau mỗi phép JOIN."
  },
  {
   "title": "Ghép tên phòng với lượt đặt",
   "question": "Ghép bảng chỉ bằng tên hiển thị sẽ thế nào nếu hai phòng cùng tên?",
   "example": "Khi có hai phòng “Tin học”, một lượt của P01 có thể ghép ra cả hai tòa nếu chỉ so tên. Dùng JOIN, tức ghép bảng, theo hai cột mã để lấy đúng một phòng.",
   "choiceHints": ["Ngày và tên mô tả hai điều khác nhau. Cặp cột nối cần cùng biểu diễn mã phòng.","K1 là thời điểm còn P01 là địa điểm. Tìm cột trong Dat cũng giữ giá trị P01."],
   "demo": "GV nối Dat.ma_phong = Phong.ma, hiển thị thêm tòa để phân biệt.",
   "task": "Em thử hai phòng cùng tên có hai mã và hai lượt; đếm hàng trước/sau JOIN.",
   "criterion": "Mỗi lượt ghép đúng một phòng và đúng tòa, không nhân đôi kết quả.",
   "materials": "SQLite trên tệp thử; bảng phòng và lượt đặt theo phòng, ngày, khung.",
   "support": "Kiểm số hàng trước và sau mỗi phép JOIN."
  },
  {
   "title": "Đặt ràng buộc duy nhất cho một phòng và một khung giờ cố định",
   "question": "Hai lượt có thể cùng phòng cùng khung K1 nếu khác ngày không?",
   "example": "Có. P01 ở K1 hôm nay và P01 ở K1 ngày mai khác nhau ở ngày. Quy tắc UNIQUE chỉ chặn lượt trùng cả ba giá trị phòng, ngày và khung.",
   "choiceHints": ["Hai người khác nhau vẫn có thể cùng xin một phòng vào một giờ. Cần xác định chỗ được đặt.","Một ngày có nhiều phòng và nhiều khung. Chỉ giữ một lượt cho cả ngày sẽ loại cả các lượt hợp lệ."],
   "demo": "Thêm UNIQUE(ma_phong,ngay,khung) với ba trường NOT NULL. Bản mẫu xóa hàng khi hủy.",
   "task": "Thử ba ca: trùng cả ba, cùng khung khác phòng, cùng phòng khác ngày.",
   "criterion": "Chỉ bộ ba trùng bị từ chối; không cấm nhầm mọi lượt K1.",
   "materials": "SQLite trên tệp thử; bảng phòng và lượt đặt theo phòng, ngày, khung.",
   "support": "Kiểm số hàng trước và sau mỗi phép JOIN."
  },
  {
   "title": "Mô phỏng hai lượt đặt cùng khung",
   "question": "Hai người cùng thấy phòng trống trước khi đặt. Hai lần đọc có bảo đảm lịch cuối không bị trùng?",
   "example": "Cả hai có thể đọc trước khi ai kịp lưu. Khi ghi, ràng buộc duy nhất trên phòng, ngày và khung mới ngăn hai lượt cùng chiếm một chỗ.",
   "retryHint": "Đếm lượt được lưu hợp lệ, không đếm lần bấm. Hai yêu cầu đang tranh đúng một chỗ.",
   "demo": "Mô phỏng bằng hai phiếu dự kiến cùng P01/ngày D/K1. Quyết định cuối thuộc lần ghi có ràng buộc.",
   "task": "Dùng hai kết nối vào cùng tệp thử, yêu cầu cùng bộ ba, ghi kết quả sau khi các giao dịch kết thúc.",
   "criterion": "Một lượt có hiệu lực; phân biệt chờ khóa tạm thời với vi phạm duy nhất sau khi bên kia đã ghi.",
   "materials": "Hai kết nối cùng tệp SQLite thử, ràng buộc duy nhất phòng–ngày–khung.",
   "support": "Tách lỗi bận tạm thời khỏi xung đột đặt trùng đã xác nhận."
  },
  {
   "title": "Dùng giao dịch để ghi an toàn",
   "question": "Nếu một giao dịch đặt phòng chỉ ghi được một phần, lịch nên thế nào?",
   "example": "Giao dịch gom nhiều bước thành một lần thay đổi. Nếu một bước bắt buộc thất bại, dùng ROLLBACK để bỏ phần dở. Khi tất cả thành công, COMMIT xác nhận thay đổi.",
   "retryHint": "Mở giao dịch trước rồi mới ghi. Chỉ báo thành công sau bước xác nhận các thay đổi.",
   "demo": "GV minh họa BEGIN, INSERT, COMMIT; khi lỗi thì ROLLBACK. Giữ UNIQUE ở cơ sở dữ liệu.",
   "task": "Tạo một lượt hợp lệ rồi một lượt trùng; kiểm tra số hàng sau từng giao dịch.",
   "criterion": "Giao dịch thành công có đủ bản ghi; giao dịch lỗi không để lại phần ghi dở.",
   "materials": "Hai kết nối cùng tệp SQLite thử, ràng buộc duy nhất phòng–ngày–khung.",
   "support": "Tách lỗi bận tạm thời khỏi xung đột đặt trùng đã xác nhận."
  },
  {
   "title": "Trả thông báo khi trùng",
   "question": "Thông báo “lỗi” có giúp người đặt khác chọn lại không?",
   "example": "“Lỗi” chưa giúp người đặt biết phải làm gì. Nếu đã xác nhận chỗ bận, hãy nêu rõ “P01 ở K1 đã có lớp. Em hãy chọn giờ khác”.",
   "choiceHints": ["Khung đã thuộc về người khác. Thông báo thành công có khiến người sau hiểu nhầm không?","Đóng trang làm người đặt mất cả kết quả lẫn hướng xử lý. Cho họ biết cách chọn lại."],
   "demo": "Phân loại xung đột lịch với dữ liệu sai hoặc hệ thống bận. Lấy phòng/ngày/khung từ yêu cầu của chính người dùng.",
   "task": "Viết ba phản hồi cho phiếu thử: trùng, phòng lạ, thành công; kiểm trạng thái lưu.",
   "criterion": "Trùng báo khung đã có người đặt và gợi chọn khung khác, lịch cũ còn nguyên.",
   "materials": "Hai kết nối cùng tệp SQLite thử, ràng buộc duy nhất phòng–ngày–khung.",
   "support": "Tách lỗi bận tạm thời khỏi xung đột đặt trùng đã xác nhận."
  },
  {
   "title": "Kiểm tra huỷ rồi đặt lại",
   "question": "Hủy P01 ở K1 ngày 08/03. Lượt của P02 cùng khung hôm đó có bị ảnh hưởng không?",
   "example": "Chỉ hủy dòng khớp cả P01, ngày 08/03 và K1. P02 có mã khác nên vẫn còn, và P01 có thể nhận lượt đặt mới.",
   "choiceHints": ["Lượt cũ đã bị hủy nên không tính vào số lượt đang hiệu lực. Đếm lại sau khi đặt mới.","Hủy trả khung về trạng thái trống. Đề còn nói lượt đặt lại đã hợp lệ."],
   "demo": "Hủy bằng mã lượt đặt trên bản sao thử, kiểm số hàng bị xóa và giao dịch.",
   "task": "Đặt P01 và P02 cùng khung, hủy P01 rồi đặt lại đúng bộ ba với mã lượt mới.",
   "criterion": "P02 còn nguyên, P01 đặt lại được, mỗi phòng tối đa một lượt ở khung đó.",
   "materials": "Hai kết nối cùng tệp SQLite thử, ràng buộc duy nhất phòng–ngày–khung.",
   "support": "Tách lỗi bận tạm thời khỏi xung đột đặt trùng đã xác nhận."
  },
  {
   "title": "Viết kiểm thử hồi quy",
   "question": "Phép thử nào cho biết chương trình vẫn chặn hai lượt đặt trùng nhau?",
   "example": "Dùng cùng một bộ phòng, ngày, khung cho hai yêu cầu. Đếm hàng có hiệu lực sau khi xử lý cả hai. Chạy lại phép thử sau mỗi lần sửa để phát hiện lỗi quay lại.",
   "choiceHints": ["Mở lịch chỉ kiểm được phần xem. Em cần tình huống thực sự có hai yêu cầu cùng chỗ.","Số tên phòng không cho biết có mấy lượt dùng cùng khung. Kiểm số lượt theo đúng bộ ba."],
   "demo": "GV tách dữ liệu chuẩn bị, hành động, hai khẳng định: số lượt thành công và số hàng hiệu lực.",
   "task": "Em viết test trùng và test đối chứng khác phòng được chấp nhận; chạy lại từ tệp thử sạch.",
   "criterion": "Test trùng yêu cầu đúng một hàng; test đối chứng yêu cầu hai, tránh giải pháp từ chối tất cả.",
   "materials": "Hai kết nối cùng tệp SQLite thử, ràng buộc duy nhất phòng–ngày–khung.",
   "support": "Tách lỗi bận tạm thời khỏi xung đột đặt trùng đã xác nhận."
  },
  {
   "title": "Chụp phiên bản đầu",
   "question": "Muốn quay lại bản lịch chạy đúng hôm nay cần lưu gì trong Git?",
   "example": "Trong Git, em chọn các tệp liên quan rồi tạo commit, tức một mốc lưu nội dung. Ghi kèm mô tả thay đổi và mã mốc để có thể tìm lại bản đã thử.",
   "choiceHints": ["Màu chỉ là thiết lập hiển thị. Thao tác nào ghi nội dung đã chọn vào lịch sử dự án?","Đóng cửa sổ có thể giữ tệp trên máy nhưng chưa tạo mốc trong Git. Tìm tên thao tác ghi phiên bản."],
   "demo": "GV chọn mã, lược đồ, dữ liệu giả tạo lại và test; xem git status trước khi ghi phiên bản.",
   "task": "Tạo commit đầu trong kho bài học, ghi mã ngắn và câu lệnh chạy test.",
   "criterion": "Từ phiên bản ghi nhận có thể tái tạo dữ liệu thử và chạy lại kiểm tra.",
   "materials": "Kho Git lớp, một thay đổi nhỏ và test trên dữ liệu giả.",
   "support": "Đọc diff và chạy lại test trước khi ghép nhánh."
  },
  {
   "title": "Tạo nhánh cho một thay đổi",
   "question": "Vì sao thêm hiển thị tòa trên một nhánh riêng?",
   "example": "Nhánh cho phép làm riêng phần hiện tên tòa và chạy thử trước khi ghép vào bản chung. Trong thời gian đó, các bạn vẫn dùng được bản cũ.",
   "choiceHints": ["Một bản ghi đặt phòng là dữ liệu của lịch. Em đang tìm cách tách công việc thay đổi mã.","Thông tin riêng cần giữ kín. Hãy tìm tính năng của Git dùng cho một hướng phát triển riêng."],
   "demo": "Tạo nhánh hien-thi-toa từ bản chạy đúng; nhánh chia sẻ nguyên trạng lúc bắt đầu.",
   "task": "Em sửa phần hiển thị, kiểm so sánh với nhánh gốc và mô tả mục đích thay đổi.",
   "criterion": "Có tên nhánh, bản gốc và thay đổi giới hạn ở chức năng cần sửa.",
   "materials": "Kho Git lớp, một thay đổi nhỏ và test trên dữ liệu giả.",
   "support": "Đọc diff và chạy lại test trước khi ghép nhánh."
  },
  {
   "title": "Đọc bản so sánh do bạn viết",
   "question": "Bản so sánh thay đổi (diff) cho thấy JOIN theo mã bị đổi sang JOIN theo tên. Hai phòng cùng tên sẽ ra sao?",
   "example": "Một lượt đặt có thể ghép với nhiều phòng cùng tên, khiến lịch hiện lặp hoặc sai tòa. Dùng hai phòng cùng tên để kiểm tác động của đúng dòng đã đổi.",
   "choiceHints": ["Tên người viết không giải thích hành vi mới. So các dòng bỏ đi và thêm vào.","Màu chủ đề chỉ đổi cách trình bày. Tìm nội dung lệnh thay đổi và hệ quả của nó."],
   "demo": "GV chỉ dòng bị thay và cho ví dụ hai phòng cùng tên. Đọc cả điều kiện kiểm thử quanh dòng.",
   "task": "Bạn duyệt nêu một câu hỏi và yêu cầu ca hai phòng trước khi đồng ý.",
   "criterion": "Nhận xét dẫn dòng logic cụ thể và dự đoán kết quả nhân hàng hoặc ghép sai.",
   "materials": "Kho Git lớp, một thay đổi nhỏ và test trên dữ liệu giả.",
   "support": "Đọc diff và chạy lại test trước khi ghép nhánh."
  },
  {
   "title": "Kiểm chứng gợi ý AI bằng test",
   "question": "AI đề nghị chỉ đọc “còn trống” trước khi ghi và bỏ UNIQUE. Em sẽ kiểm chứng thế nào?",
   "example": "Trên lịch mẫu, so kết quả khi hai yêu cầu cùng đọc một khung trống trước khi ghi. Thử thêm hai phòng khác nhau để chắc rằng lịch vẫn nhận lượt hợp lệ.",
   "choiceHints": ["Lời giải thích là giả thuyết. Cần kết quả quan sát từ lịch sau khi xử lý.","Một lượt dễ chưa chạm đến nguy cơ hai yêu cầu cùng chọn một chỗ. Kiểm thêm cả trường hợp trùng."],
   "demo": "Cho hai yêu cầu cạnh tranh và sơ đồ đọc–đọc–ghi; nhắc lại nguồn quyết định tại cơ sở dữ liệu.",
   "task": "Nhóm ghi gợi ý, chạy test trùng và khác phòng, quyết định giữ ràng buộc.",
   "criterion": "Em giải thích vì sao kiểm tra trước ghi chỉ hỗ trợ giao diện; test xác nhận số hàng cuối.",
   "materials": "Kho Git lớp, một thay đổi nhỏ và test trên dữ liệu giả.",
   "support": "Đọc diff và chạy lại test trước khi ghép nhánh."
  },
  {
   "title": "Ghép nhánh sau khi duyệt",
   "question": "Sau khi ghép hai nhánh đã được thử riêng, còn cần kiểm gì?",
   "example": "Chạy lại trên bản ghép, chẳng hạn đặt P01 rồi xem tòa có đúng không. Hai phần cùng chạm vào mã phòng có thể ảnh hưởng nhau khi chạy chung.",
   "retryHint": "Trước khi nhập vào nhánh chung, hãy tự kiểm thay đổi rồi nhờ bạn duyệt. Bản ghép còn cần được kiểm lại.",
   "demo": "GV ghép thay đổi đã được duyệt trên bản thử rồi tạo lại dữ liệu theo hướng dẫn.",
   "task": "Chạy các ca đặt, trùng, hủy, đặt lại, truy vấn theo ngày và phòng cùng tên.",
   "criterion": "Ghi phiên bản sau ghép, kết quả cả bộ test và người đã duyệt thay đổi.",
   "materials": "Kho Git lớp, một thay đổi nhỏ và test trên dữ liệu giả.",
   "support": "Đọc diff và chạy lại test trước khi ghép nhánh."
  },
  {
   "title": "Lịch đặt phòng của trường",
   "question": "Hai lớp cùng chọn K1, điều gì khiến cả hai phiếu vẫn được nhận?",
   "starter": "Viết bộ ba P01, ngày D, K1. Tạo thêm ba phiếu, mỗi phiếu chỉ thay đúng một thành phần rồi so kết quả dự kiến.",
   "demo": "GV đóng vai người dùng, đưa một trường hợp thành công và một trường hợp dễ nhầm. Cả lớp chuyển mong muốn thành dấu hiệu quan sát được.",
   "task": "Đóng vai người xếp lịch, chốt rằng P01/ngày D/K1 chỉ có một đặt chỗ, phòng khác và ngày khác vẫn được đặt.",
   "selfCheck": "Em đã ghi một ví dụ đặt trùng và một ví dụ vẫn được đặt.",
   "criterion": "Tiêu chí ghi chính xác bộ ba duy nhất cùng một ví dụ được phép và một ví dụ trùng.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Nối phòng với lượt đặt",
   "question": "Trên sơ đồ, làm sao đi từ một lượt đặt đến đúng tòa nhà?",
   "starter": "Gạch dưới mã phòng ở hai bảng. Vẽ đường nối rồi dùng một màu khác để theo lượt hủy.",
   "demo": "Mỗi em phác riêng trước khi trao đổi. Người đọc chỉ theo dấu trên bản, tác giả ghi lại điểm người đọc cần hỏi.",
   "task": "Phác bảng phòng, bảng đặt và vòng đời đặt–hủy–đặt lại. Đổi bản cho bạn đi theo một yêu cầu qua giao diện đến SQLite.",
   "selfCheck": "Em đã theo một yêu cầu từ lúc chọn phòng đến lúc lưu mã phòng.",
   "criterion": "Có khóa phòng ổn định, ràng buộc duy nhất đúng trường và vị trí phản hồi sau khi lưu.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Ghi và tra một lượt đặt",
   "question": "Nếu K1 đang trống, sau khi nhận yêu cầu đầu, truy vấn sẽ thấy gì?",
   "starter": "Chọn ngày chưa có lượt đặt. Ghi một hàng dự kiến gồm mã phòng, ngày, khung rồi so với hàng truy vấn trả về.",
   "demo": "Chốt đầu vào và kết quả dự kiến trước khi tạo bản đầu. Chạy một lượt rồi đối chiếu từng bước.",
   "task": "Dựng P01 có K1 trống, ghi một đặt chỗ và truy lại đúng ngày D. Đối chiếu hàng dự kiến với cơ sở dữ liệu.",
   "selfCheck": "Em đã so lịch vừa ghi với kết quả tra đúng ngày và một ngày khác.",
   "criterion": "Một bản ghi có đúng mã phòng, ngày và khung; ngày khác vẫn trả danh sách trống.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Đặt rồi hủy theo phòng",
   "question": "Hủy K1 của P01 sẽ làm số lượt ở P02 đổi ra sao?",
   "starter": "Kẻ hai cột P01 và P02, mỗi hàng là một thao tác. Ghi số lượt hiệu lực sau từng bước.",
   "demo": "GV cho một em làm người dùng, một em theo dấu dữ liệu hoặc động tác. Sau lượt đầu, đổi vai để cả hai giải thích được phần mình làm.",
   "task": "Hoàn thiện tra phòng, đặt, hủy và xem lịch. So số hàng của P01 và P02 sau khi mỗi phòng có một lượt K1.",
   "selfCheck": "Em đã kiểm tra lịch từng phòng trước và sau khi hủy một lượt.",
   "criterion": "Luồng ngày D trả đúng hai phòng; hủy P01 không ảnh hưởng P02.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Hai yêu cầu cùng lúc",
   "question": "Nếu hai yêu cầu cùng nhìn thấy K1 trống, lịch cuối sẽ có mấy hàng cho K1 của P01 hôm đó?",
   "starter": "Vẽ hai dòng thời gian, đánh dấu lúc đọc và lúc ghi. Mô phỏng trong bài chỉ để dự đoán. Phép thử hai kết nối cần cùng tệp SQLite của lớp.",
   "demo": "Giữ bản đang chạy. Thay đúng một yếu tố trong ca thử, ghi dự đoán trước rồi khoanh vị trí đầu tiên có khác biệt.",
   "task": "Gửi hai yêu cầu đặt cùng P01/D/K1 trên hai kết nối thử. Ghi kết quả sau khi các giao dịch hoàn tất, thử lại có giới hạn nếu bận.",
   "selfCheck": "Em đã đối chiếu phản hồi của hai lượt với số chỗ đặt được lưu.",
   "criterion": "Tối đa một hàng hiệu lực và có phản hồi rõ cho lượt còn lại; không gọi mọi lỗi khóa là đặt trùng.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Phân biệt phòng cùng tên",
   "question": "Hai phòng cùng tên Tin học. Bạn dựa vào chi tiết nào để chọn đúng tòa?",
   "starter": "Nhờ bạn chọn phòng tòa B trên bản mẫu. Ghi lại điều bạn đọc đầu tiên và mã phòng đã chọn.",
   "demo": "Giao bạn thẻ nhiệm vụ và quan sát. Ghi nguyên thao tác cùng kết quả, rồi để tác giả tự tái hiện nhận xét trên chính phiên bản vừa dùng.",
   "task": "Người dùng thử chọn một trong hai phòng cùng tên hiển thị. Tái hiện một điểm dễ nhầm về mã hoặc tòa.",
   "selfCheck": "Em đã ghi mã phòng người dùng định chọn và mã họ thực sự chọn.",
   "criterion": "Phiếu ghi phòng dự định, phòng đã chọn và cách phát hiện nếu không trùng.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Sửa cách ghép bảng",
   "question": "Một lượt đặt có thể hiện hai lần dù bảng Dat chỉ có một hàng không?",
   "starter": "Giữ nguyên dữ liệu đặt, so số hàng trước và sau phép ghép. Dùng cả tên trùng lẫn tên duy nhất.",
   "demo": "Đặt tên hai phiên bản trước/sau. Dùng lại ca đã đạt và ca cần sửa, giữ cùng điều kiện xuất phát.",
   "task": "Sửa phần truy vấn từng ghép tên thay vì mã. Thử cả hai phòng cùng tên và một phòng tên duy nhất.",
   "selfCheck": "Em đã thử cả trường hợp phòng trùng tên và khác tên rồi đếm số hàng.",
   "criterion": "Sau sửa mỗi lượt ghép đúng một phòng, không nhân đôi và không làm mất lượt ở trường hợp cũ.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Đo tốc độ và kiểm lịch",
   "question": "Kết quả nào cho thấy việc chống trùng vẫn cho phép đặt lại sau khi hủy?",
   "starter": "Lập bảng bước thử, phản hồi, số hàng và ngày đang xem. Đo riêng thời gian chuẩn bị và tra mã.",
   "demo": "Trao bộ ca và sản phẩm cho người kiểm. Với từng tiêu chí, yêu cầu chỉ đúng dòng dữ liệu, hành động hoặc kết quả nhìn thấy.",
   "task": "Kiểm tra theo ngày, hai lượt cạnh tranh, hủy rồi đặt lại. Bổ sung bảng đo tra danh sách/từ điển dùng khi giải thích thiết kế.",
   "selfCheck": "Em đã kiểm tra lịch sau khi đặt lại và ghi điều kiện đo tốc độ tra cứu.",
   "criterion": "Có test số hàng và kết quả truy vấn, kèm điều kiện đo dẫn tới quyết định chọn cấu trúc.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Giải thích lựa chọn thiết kế lịch",
   "question": "Quyết định thiết kế nào của em sẽ tạo ra hai kết quả có thể phân biệt?",
   "starter": "Nêu một dự đoán cho mỗi cách làm với cùng bộ dữ liệu, rồi chọn phép đo hoặc câu truy vấn để kiểm.",
   "demo": "GV gọi từng em trình diễn ngắn. Bạn cùng nhóm giữ vai người xem; GV hỏi thêm một câu về nguyên nhân và bằng chứng.",
   "task": "Mỗi em chọn một quyết định giữa khóa duy nhất, giao dịch hoặc chỉ mục. Trình diễn một phép thử phân biệt hai cách làm.",
   "selfCheck": "Em đã trình bày một phép thử và nói rõ điều nó chưa cho biết.",
   "criterion": "Giải thích được dữ liệu đầu vào, kết quả quan sát và giới hạn của phép thử.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Ghi ID phòng trong mọi ca, không dựa vào tên hiển thị."
  },
  {
   "title": "Tự thêm phòng ở tòa khác",
   "question": "Em dự đoán lịch sẽ thay đổi ra sao ở từng bước khi có thêm phòng mới?",
   "demo": "GV giao bản đầu giống nhau và phiếu yêu cầu cho từng em. Học sinh tự dự đoán, thực hiện và kiểm tra trước khi nhận phản hồi. Không dùng AI trong lượt đánh giá độc lập.",
   "task": "Tự thêm P12 cùng tên hiển thị với P01 ở một tòa khác. Đặt cả hai phòng cùng ngày và khung rồi hủy một lượt. Trình bày truy vấn và kết quả trước, sau khi hủy.",
   "selfCheck": "Em đã tự kiểm tra lịch hai phòng ở hai tòa trước và sau khi hủy.",
   "criterion": "Cả hai đặt ban đầu thành công; sau hủy chỉ lịch phòng được chọn thay đổi. Trình diễn truy vấn có mã và tòa.",
   "materials": "SQLite, hai phòng khác mã, cùng khung, test đặt trùng và hủy rồi đặt lại.",
   "support": "Thu bản làm đầu tiên và lời giải thích của từng em trước khi chữa bài. Ghi riêng phần tự làm và phần cần gợi ý."
  }
 ],
 "cards": [
  [
   "Lịch dùng cho ví dụ SQL",
   "Phong: P01 Tin học tòa A, P02 Tin học tòa B. Dat: (P01,2026-03-08,K1), (P02,2026-03-08,K1), (P01,2026-03-09,K1). Tại ngày 08/03 cả hai phòng đều đã đặt K1; K2 còn trống."
  ],
  [
   "Ràng buộc cần giữ",
   "Khóa chính Phong.ma. Trong Dat, ma_phong tham chiếu Phong.ma; bộ ba ma_phong, ngay, khung không rỗng và duy nhất. Mô hình này dùng khung cố định, hủy bằng cách xóa hàng đặt trong bài thực hành."
  ],
  [
   "Phiếu hai kết nối",
   "Chọn một khung trống, A và B cùng yêu cầu. Ghi thời điểm bắt đầu, commit/rollback, phản hồi từng bên và kết quả SELECT COUNT cho bộ ba. Khi SQLite báo bận, xử lý riêng rồi kiểm lại sau khi bên kia kết thúc. Đọc lịch cuối bằng kết nối mới."
  ]
 ]
};
window.courses[10].activities = [
 [
  "Khi phỏng vấn người xếp lịch, câu nào giúp xác định ràng buộc?",
  "Khi nào hai lượt bị xem là trùng?",
  "Bạn dùng màu gì?",
  "Bạn thích phông nào?"
 ],
 [
  "Hai phòng có thể cùng tên Tin học. Một lượt đặt cần ghi gì?",
  "Mã phòng, ngày và khung giờ",
  "Chỉ tên phòng",
  "Chỉ tên môn"
 ],
 [
  "Hai phòng ở hai tòa cùng tên. Khóa nhận diện phù hợp là gì?",
  "Mã P01, P02 khác nhau",
  "Tên Tin học",
  "Số ghế giống nhau"
 ],
 [
  "Cột ma_phong trong bảng Dat nối với cột nào?",
  "Phong.ma",
  "Dat.ngay",
  "Phong.ten"
 ],
 [
  "Điều kiện nào giữ lịch hợp lệ?",
  "Mã phòng phải có trong danh mục",
  "Mã phòng có thể rỗng",
  "Mọi khung đều cùng một phòng"
 ],
 [
  "#Tìm từ đầu trong [P01,P02,P03,P04], cần mấy lần so để gặp P04?",
  "4"
 ],
 [
  "Từ điển tra phòng nên lấy gì làm khóa?",
  "Mã phòng",
  "Thứ tự ghế",
  "Tên người đặt hôm nay"
 ],
 [
  "#Duyệt hết 20 phòng thay vì 10 phòng. Số mục được xét tăng bao nhiêu mục?",
  "10"
 ],
 [
  "Một lần đo nhanh hơn có đủ kết luận bậc tăng trưởng thấp hơn?",
  "Cần xét số bước khi kích thước tăng",
  "Có, chỉ cần một lần đo",
  "Chỉ cần đổi máy nhanh"
 ],
 [
  "Tra cứu lặp nhiều lần bằng mã duy nhất. Cấu trúc nào phù hợp?",
  "Từ điển theo mã",
  "Một chuỗi nối mọi tên",
  "Danh sách ảnh"
 ],
 [
  "Khóa ngoại Dat.ma_phong giúp đảm bảo điều gì?",
  "Mỗi lượt đặt trỏ tới phòng tồn tại",
  "Hai phòng cùng mã",
  "Không cần bảng Phong"
 ],
 [
  "Nạp (P01, 08/03, K1) và (P02, 08/03, K1). Vì sao có thể hợp lệ?",
  "Hai phòng khác nhau",
  "Mọi bản ghi trùng đều hợp lệ",
  "K1 không tính"
 ],
 [
  "Truy vấn lịch ngày 08/03 nên lọc theo gì?",
  "Cột ngày",
  "Tên phòng",
  "Số dòng"
 ],
 [
  "Để hiển thị tên phòng ở mỗi lượt đặt, ghép hai bảng theo gì?",
  "Dat.ma_phong = Phong.ma",
  "Dat.ngay = Phong.ten",
  "Dat.khung = Phong.ma"
 ],
 [
  "Khóa duy nhất nào ngăn trùng lịch theo khung cố định?",
  "Mã phòng + ngày + khung",
  "Chỉ tên người đặt",
  "Chỉ ngày"
 ],
 [
  "#Hai yêu cầu cùng đặt P01 một ngày một khung. Tối đa mấy lượt có hiệu lực?",
  "1"
 ],
 [
  ">Chọn trình tự cho một lượt ghi thành công trong giao dịch.",
  "Bắt đầu giao dịch",
  "Ghi với ràng buộc",
  "Commit",
  "Báo thành công"
 ],
 [
  "Nếu khung vừa được đặt, phản hồi nào phù hợp?",
  "Khung đã có người đặt, chọn khung khác",
  "Đã đặt thành công",
  "Im lặng đóng trang"
 ],
 [
  "Hủy lượt duy nhất ở K1 rồi đặt lại hợp lệ. Kết quả là gì?",
  "Có một lượt đặt mới ở K1",
  "Có hai lượt hiệu lực",
  "K1 bị khóa vĩnh viễn"
 ],
 [
  "Test hồi quy nào bảo vệ quy tắc chống trùng?",
  "Hai yêu cầu cùng bộ ba, cuối cùng chỉ một hàng",
  "Chỉ mở màn hình lịch",
  "Chỉ đếm tên phòng"
 ],
 [
  "Trong Git, thao tác nào tạo mốc phiên bản nội dung đã chọn?",
  "Commit",
  "Đổi màu màn hình",
  "Đóng trình sửa"
 ],
 [
  "Muốn làm một thay đổi riêng rồi duyệt, tạo gì?",
  "Nhánh mới",
  "Bản ghi đặt phòng",
  "Tệp mật khẩu"
 ],
 [
  "Khi đọc diff, em tìm bằng chứng nào?",
  "Dòng thêm, bỏ và tác động đến quy tắc",
  "Số chữ trong tên bạn",
  "Màu chủ đề"
 ],
 [
  "AI đề xuất sửa cách đặt lịch. Em dùng gì kiểm chứng?",
  "Ca thử đặt trùng và đặt hợp lệ",
  "Chỉ lời giải thích của AI",
  "Chỉ lượt chạy dễ nhất"
 ],
 [
  ">Chọn trình tự đưa thay đổi đã viết về nhánh chung.",
  "Chạy kiểm thử",
  "Duyệt thay đổi",
  "Ghép nhánh"
 ]
];
