"use strict";

// Each key matches an existing lesson or workshop. These supports never create progress records.
const aiPractice = {
  "0.1": {
    hint: "Con thử kêu “meo meo”. Con vật nào kêu như vậy?",
    start: "Nhìn 🐶. Máy bảo “mèo”. Con thử sủa “gâu gâu” rồi nói lại tên con vật.",
    check: "Con đã chỉ vào con vật và làm tiếng kêu của nó chưa?",
    extra: {
      question: "Máy gọi bạn kêu “cạp cạp” là mèo. Con chỉ bạn nào?",
      correct: "🦆 Vịt",
      other: "🐱 Mèo",
      hint: "Con thử làm mỏ vịt bằng bàn tay.",
      why: "Vịt kêu cạp cạp. Con đã nghe và tự sửa cho máy."
    }
  },
  "0.2": {
    hint: "Con muốn nghe chuyện về bạn có đôi tai dài. Tìm câu có tên bạn ấy nhé.",
    start: "“Cô ơi, kể cho con chuyện bạn vịt đi tìm mẹ.” Giờ con đổi bạn vịt thành con vật con thích.",
    check: "Con đã nghĩ ra đoạn cuối của riêng mình chưa?",
    extra: {
      question: "Muốn nghe chuyện gấu đi ngủ, con nhờ cô thế nào?",
      correct: "Cô kể chuyện gấu đi ngủ nhé.",
      other: "Cô đếm giúp con mấy chú gấu.",
      hint: "Kể chuyện và đếm gấu là hai việc khác nhau.",
      why: "Con nói được cả nhân vật lẫn việc con muốn nghe."
    }
  },
  "0.3": {
    hint: "Thỏ cần một ngôi nhà trong truyện. Con chọn hình nào giấu được chỗ ở của mình?",
    start: "Vẽ một hình tròn làm cửa. Con có thể gọi nhà của thỏ là “Nhà Trăng”.",
    check: "Tranh chỉ có nhà tưởng tượng của thỏ chứ?",
    extra: {
      question: "Cô cần tên đường cho nhà thỏ. Con chọn tên nào?",
      correct: "Đường Cà Rốt",
      other: "Tên đường và số nhà của con",
      hint: "Con có thể tự nghĩ ra tên đường trong truyện.",
      why: "Đường Cà Rốt hợp với thỏ và giữ kín nơi con ở."
    }
  },
  "0.4": {
    hint: "Khi thấy sợ, con được phép dừng. Ai ở gần có thể giúp con?",
    start: "Con giơ tay ✋. Người lớn dừng kể. Con nói điều con muốn, chẳng hạn “Con muốn xem hình khác”.",
    check: "Con đã tập gọi một người lớn ở gần chưa?",
    extra: {
      question: "Có tiếng rất to làm con giật mình. Con làm gì trước?",
      correct: "Dừng nghe và gọi người lớn",
      other: "Đeo tai nghe để nghe tiếp",
      hint: "Con có thể xin giúp ngay khi thấy khó chịu.",
      why: "Người lớn có thể tắt âm thanh và ở bên con."
    }
  },
  "0.5": {
    hint: "Con chọn ai làm nhân vật chính?",
    start: "Vẽ hai tai thỏ. Nhờ người lớn gọi nhầm là mèo. Con chỉ đôi tai rồi sửa. Tập giơ tay cho câu chuyện dừng lại.",
    check: "Khi con ra hiệu, người lớn đã dừng kể chưa?",
    extra: {
      question: "Con vẽ cá. Máy nói “chim”. Con làm gì để giúp máy?",
      correct: "Chỉ vây cá và nói “cá”",
      other: "Gọi là chim theo máy",
      hint: "Con nhìn xem bạn ấy có vây hay cánh.",
      why: "Vây là một dấu hiệu giúp con giải thích điều con thấy."
    }
  },
  "1.1": {
    hint: "Cả lớp sắp làm gì? Âm thanh nào giúp các bạn dễ nghỉ?",
    start: "Buổi sáng tập thể dục, em chọn nhạc có nhịp vui. Giờ thử chọn âm thanh cho một lúc khác.",
    check: "Em đã nói đủ hai hoạt động và âm thanh đi cùng chưa?",
    extra: {
      question: "Đang nghe cô kể chuyện mà loa gợi ý nhạc nhảy. Em nhờ cô làm gì?",
      correct: "Tạm dừng nhạc để nghe truyện",
      other: "Mở nhạc to để nghe cả hai",
      hint: "Em đang muốn nghe rõ tiếng ai?",
      why: "Lời cô rõ hơn khi nhạc tạm dừng. Em được chọn theo việc mình đang làm."
    }
  },
  "1.2": {
    hint: "Người đoán cần nghe đặc điểm của quả. Nếu nghe tên ngay, bạn còn đoán được không?",
    start: "Người lớn có thể đố “Tôi tròn, vỏ màu cam, bên trong có múi. Tôi là quả gì?”. Em đổi sang quả khác nhé.",
    check: "Bạn có đoán được mà chưa nghe tên quả không?",
    extra: {
      question: "Muốn đố bạn về mèo, em nhờ thế nào?",
      correct: "Tả tiếng kêu, giấu tên con vật.",
      other: "Nói tên con vật rồi tả tiếng kêu.",
      hint: "Nghĩ xem lúc nào bạn mới nên biết tên con vật.",
      why: "Nghe “meo meo”, bạn có thể tự đoán ra mèo."
    }
  },
  "1.3": {
    hint: "Chạm mỗi chiếc bút đúng một lần. Vừa chạm vừa đếm từ trái sang phải.",
    start: "Không có đồ chơi cũng được. Em chỉ lần lượt vào ⭐ ⭐ rồi nói “một, hai”.",
    check: "Mỗi món đã được đếm đúng một lần chưa?",
    extra: {
      question: "Máy nói có ba quả. Em đếm 🍎 🍎 🍎 🍎 được mấy quả?",
      correct: "Bốn quả",
      other: "Ba quả",
      hint: "Chỉ vào từng quả, kể cả quả ngoài cùng bên phải.",
      why: "Hai quả đầu và hai quả sau là bốn quả."
    }
  },
  "1.4": {
    hint: "Gấu cần một cái tên. Chi tiết nào chỉ thuộc về gấu trong truyện?",
    start: "Em có thể mở đầu “Gấu Mây thích ăn … và sống trên …”. Hãy tự điền hai chỗ trống.",
    check: "Em chỉ dùng chi tiết do mình nghĩ ra chứ?",
    extra: {
      question: "Thỏ cần nơi ở trong truyện. Em kể gì?",
      correct: "Thỏ sống trên Đồi Kẹo.",
      other: "Thỏ ở đúng địa chỉ nhà em.",
      hint: "Thử nghĩ ra một nơi có trong trí tưởng tượng.",
      why: "Đồi Kẹo đủ để kể chuyện mà vẫn giữ kín địa chỉ nhà em."
    }
  },
  "1.5": {
    hint: "Chọn một đồ chơi và nhìn hai đặc điểm của nó.",
    start: "Với quả bóng tròn màu đỏ, người lớn đố “Tôi tròn, màu xanh, lăn được”. Em chỉ vào màu thật rồi sửa câu đố.",
    check: "Sau khi sửa, bạn còn cần đoán tên món đồ không?",
    extra: {
      question: "Đồ chơi có bốn bánh. Câu đố nói hai bánh. Em sửa chỗ nào?",
      correct: "Số bánh",
      other: "Màu đồ chơi",
      hint: "Chạm từng bánh khi đếm.",
      why: "Em đếm được bốn bánh nên chỉ cần sửa con số."
    }
  },
  "2.1": {
    hint: "Nếu mọi hình đều xanh, em có biết máy nhìn màu hay nhìn hình dáng không?",
    start: "Vẽ một lá tím có gân. Bên cạnh, vẽ chiếc cốc xanh có quai. Che phần tô màu rồi đoán lại.",
    check: "Em chỉ ra được một dấu hiệu khác màu sắc chưa?",
    extra: {
      question: "Máy gọi mọi vật tròn là bóng. Em thử đưa thêm gì?",
      correct: "Một chiếc đĩa tròn",
      other: "Một quả bóng tròn khác",
      hint: "Hãy tìm vật có cùng hình dáng nhưng tên khác.",
      why: "Nếu máy gọi đĩa là bóng, có thể máy chỉ chú ý dáng tròn."
    }
  },
  "2.2": {
    hint: "Em muốn giữ con vật nào và cần đúng mấy câu?",
    start: "Thử rút gọn chuyện này. “Cá voi bơi đi chơi. Bạn gặp cá heo. Hai bạn cùng hát.” Em có thể ghép hai việc vào một câu.",
    check: "Còn cá voi và đúng hai câu chưa?",
    extra: {
      question: "Chuyện mèo dài quá. Em chỉ muốn một câu. Em nhờ gì?",
      correct: "Tóm chuyện mèo trong một câu.",
      other: "Kể chuyện chó trong một câu.",
      hint: "Em muốn đổi độ dài và giữ nhân vật nào?",
      why: "Câu nhờ giữ nhân vật mèo và nói rõ độ dài."
    }
  },
  "2.3": {
    hint: "Khi bạn chưa đồng ý, hình nào em có thể tự làm từ đầu?",
    start: "Vẽ hoa bằng ba hình tròn. Tập nói “Mình dùng ảnh của bạn được không?”. Nếu bạn từ chối, thử nói “Được, mình sẽ tự vẽ”.",
    check: "Bạn có được quyền từ chối không?",
    extra: {
      question: "Bạn vừa xin em bỏ ảnh khỏi thiệp chưa gửi. Em làm gì?",
      correct: "Bỏ ảnh, thay bằng hình tự vẽ",
      other: "Giữ ảnh và che một góc",
      hint: "Bạn muốn em bỏ phần nào khỏi thiệp?",
      why: "Thay ảnh là cách tôn trọng điều bạn vừa nói."
    }
  },
  "2.4": {
    hint: "Em tìm thứ tư trên lịch vừa dán. Tên môn nào nằm ở ô đó?",
    start: "Vẽ hai ô. Ô Thứ Hai ghi “Vẽ”, ô Thứ Ba ghi “Nhạc”. Nhờ người lớn đọc nhầm rồi chỉ vào ô đúng.",
    check: "Em đã dựa vào lịch để sửa lời đoán chưa?",
    extra: {
      question: "Lịch ghi thứ năm học bơi. Máy bảo hôm ấy học vẽ. Em theo gì?",
      correct: "Lịch mới của lớp",
      other: "Lời đoán của máy",
      hint: "Ai biết lịch mà lớp em vừa nhận?",
      why: "Lịch của lớp cho biết chính xác hoạt động đã xếp."
    }
  },
  "2.5": {
    hint: "Lời mời có hai phần cần so với lịch. Tìm tên môn rồi tìm thứ.",
    start: "Gạch dưới tên hoạt động và ngày trong lời mời cũ. Đọc thử “Mời bạn đến lớp … vào thứ …”.",
    check: "Em đã sửa cả môn lẫn ngày chưa?",
    extra: {
      question: "Lịch ghi thứ sáu đọc sách. Lời mời ghi thứ năm đọc sách. Sửa thế nào?",
      correct: "Đổi thứ năm thành thứ sáu",
      other: "Đổi đọc sách thành học vẽ",
      hint: "So từng phần với lịch. Phần nào đã trùng?",
      why: "Tên hoạt động đã đúng. Chỉ ngày cần đổi."
    }
  },
  "3.1": {
    hint: "Ghép tiếp một câu có cho em biết ngoài trời đang thế nào không?",
    start: "Thử trước với “Trời nắng, em mang …”. Có thể nối bằng “mũ” hoặc “bình nước”. Bây giờ thử với trời mưa.",
    check: "Hai kết thúc có khác nhau không? Phần nào phải nhìn ra ngoài mới biết?",
    extra: {
      question: "Máy viết “Sân ướt nên trời mưa”. Sân vừa được tưới. Em kết luận gì?",
      correct: "Chưa biết có mưa không",
      other: "Chắc chắn vừa có mưa",
      hint: "Nước trên sân có thể từ đâu nữa?",
      why: "Sân ướt có thể do tưới cây. Một câu nghe hợp lý vẫn cần kiểm tra."
    }
  },
  "3.2": {
    hint: "Em cần đủ thông tin để bắt đầu vẽ và vẫn muốn tự tìm tổng. Lời nhờ nào dừng đúng lúc?",
    start: "Vẽ ● ● ● làm hàng đầu. Để trống chỗ cho các hàng còn lại. Sau khi vẽ đủ, thử đếm theo cột.",
    check: "Số bi khi đếm từng viên có khớp với phép tính của em không?",
    extra: {
      question: "Có 3 đĩa, mỗi đĩa 2 quả. Gợi ý nào giúp bạn tự làm tiếp?",
      correct: "Vẽ một đĩa có hai chấm trước.",
      other: "Ghi luôn tổng là sáu quả.",
      hint: "Bạn cần tự tìm kết quả ở bước nào?",
      why: "Một đĩa mẫu giúp bạn vẽ nốt hai đĩa rồi tự đếm."
    }
  },
  "3.3": {
    hint: "Tìm cụm đứng sau “đẻ trứng” trên phiếu gốc.",
    start: "Chép riêng hai dòng “Phiếu ghi …” và “Máy nói …”. Gạch dưới chỗ chỉ nơi đẻ trứng rồi nói “Xin sửa … thành …”.",
    check: "Cụm từ em giữ lại có đúng nguyên văn phiếu không?",
    extra: {
      question: "Phiếu ghi “Cá heo thở bằng phổi”. Máy thêm “và mang”. Em giữ gì?",
      correct: "Thở bằng phổi",
      other: "Thở bằng phổi và mang",
      hint: "Em có tìm thấy chữ “mang” trên phiếu không?",
      why: "Phiếu chỉ nói đến phổi. Phần máy thêm không có trong nguồn."
    }
  },
  "3.4": {
    hint: "Người góp ý cần đọc lời chúc. Họ có cần biết thư sẽ gửi tới đâu không?",
    start: "Viết “Chúc bạn Mây có một ngày thật vui”. Thử thay “vui” bằng một điều cụ thể bạn có thể làm.",
    check: "Lời chúc còn tên thật, số điện thoại hoặc địa chỉ nào không?",
    extra: {
      question: "Nhờ sửa câu trên thiệp mời, em chép phần nào?",
      correct: "Câu mời đã thay tên thật",
      other: "Câu mời kèm số của bố mẹ",
      hint: "Người đọc cần sửa từ ngữ hay cần gọi điện?",
      why: "Nội dung câu mời đã đủ để góp ý cách viết."
    }
  },
  "3.5": {
    hint: "Chia thẻ thành phần bạn được xem ngay và phần bạn chỉ xem sau khi giải.",
    start: "Gấp giấy làm đôi. Vẽ túi đầu tiên và hai chấm ở mặt trước. Mặt sau để chỗ cho phép tính và cách em kiểm lại.",
    check: "Bạn có thể thử giải trước khi lật thẻ không?",
    extra: {
      question: "Bạn nhìn mặt trước đã thấy đáp số. Em sửa thẻ ra sao?",
      correct: "Chuyển đáp số ra mặt sau",
      other: "Tô đậm đáp số ở mặt trước",
      hint: "Phần nào dùng để bạn kiểm sau khi giải?",
      why: "Giấu đáp số tới lúc đối chiếu giúp bạn có cơ hội tự suy nghĩ."
    }
  },
  "4.1": {
    hint: "Lời nhờ cần nói ai đọc, cần mấy dòng và mỗi dòng dài tối đa bao nhiêu từ.",
    start: "Thử đếm theo khoảng trắng. “Dùng vừa đủ nước” có bốn từ. Em viết hai lời nhắc khác rồi đếm lại.",
    check: "Mỗi lời nhắc có nhiều nhất sáu từ và nêu rõ việc cần làm chưa?",
    extra: {
      question: "Một dòng chỉ được có 4 từ. Dòng nào vừa giới hạn?",
      correct: "Khóa vòi nước nhé",
      other: "Hãy khóa vòi sau khi dùng",
      hint: "Chạm vào từng từ khi đếm.",
      why: "“Khóa vòi nước nhé” có bốn từ khi tách theo khoảng trắng."
    }
  },
  "4.2": {
    hint: "Bạn đã biết mang gì và đến đâu. Bạn còn thiếu thông tin để biết lúc đi.",
    start: "Điền vào câu “Lúc …, cả lớp mang … đến …”. Dùng ngón tay chỉ lại từng chi tiết trong thông báo gốc.",
    check: "Cả ba chi tiết trong câu đều tìm thấy ở bản gốc chứ?",
    extra: {
      question: "Gốc ghi “9 giờ tại phòng 2, mang bút”. Bản mới ghi “9 giờ, mang bút”. Thiếu gì?",
      correct: "Phòng 2",
      other: "Giờ hẹn",
      hint: "Tìm từ trả lời câu hỏi “ở đâu”.",
      why: "Bản mới đã có giờ và đồ dùng nhưng thiếu nơi gặp."
    }
  },
  "4.3": {
    hint: "Hãy giữ nguyên chiếc xe và đổi chỗ đứng của người chụp.",
    start: "Vẽ miệng cốc như một vòng tròn khi nhìn từ trên. Rồi đặt cốc ngang tầm mắt và vẽ lại cả thân.",
    check: "Hai tranh của em có cùng một vật nhìn từ hai phía chưa?",
    extra: {
      question: "Muốn xem máy có nhận ra chiếc mũ khi nhìn từ sau, em thử thế nào?",
      correct: "Chụp trước và sau cùng chiếc mũ",
      other: "Chụp hai mũ khác màu từ trước",
      hint: "Yếu tố em cần thay đổi là góc nhìn.",
      why: "Giữ cùng chiếc mũ giúp em xem máy có nhầm khi chỉ đổi góc nhìn."
    }
  },
  "4.4": {
    hint: "Người vẽ đã đồng ý cho lớp dùng tranh với điều kiện nào?",
    start: "Tranh giả định “Vườn nhỏ” do bạn Lá vẽ. Bạn cho dùng trên báo tường lớp 4. Em viết nhãn gồm tên tranh, tác giả và nơi được dùng.",
    check: "Bạn đọc có biết ai vẽ và tranh được phép dùng ở đâu không?",
    extra: {
      question: "Bạn chỉ cho in tranh trong lớp. Muốn đăng lên mạng cần làm gì?",
      correct: "Hỏi lại bạn về việc đăng mạng",
      other: "Ghi tên bạn rồi đăng ngay",
      hint: "Bạn đã đồng ý cho dùng ở những đâu?",
      why: "Ghi tên người vẽ và xin phép đăng công khai là hai việc khác nhau."
    }
  },
  "4.5": {
    hint: "Dành một dòng cho mỗi việc trên phiếu.",
    start: "Kẻ hai dòng. Dòng trên bắt đầu bằng hành động sau khi lấy nước. Dòng dưới cho biết cần báo ai khi thấy vòi rò.",
    check: "Nhờ một bạn đọc và làm thử cả hai việc. Có từ nào cần đổi cho dễ hiểu hơn không?",
    extra: {
      question: "Biển ghi hai lần “Khóa vòi”. Phiếu còn nhắc báo cô nếu rò. Em làm gì?",
      correct: "Đổi một dòng thành lời nhắc báo cô",
      other: "Thêm một hình vòi nước cạnh mỗi dòng",
      hint: "So hai hành động trên phiếu gốc.",
      why: "Hai dòng cần truyền đạt hai việc khác nhau để người đọc biết xử lý khi thấy rò nước."
    }
  },
  "5.1": {
    hint: "Đặt 18 và 12 cạnh nhau. Em dùng dấu bằng, lớn hơn hay nhỏ hơn?",
    start: "Viết “Có … sách truyện và … sách khoa học. Loại … nhiều hơn … cuốn”. Kiểm tra bằng phép trừ.",
    check: "Em đã ghi tên phiếu và thời điểm kiểm kê chưa?",
    extra: {
      question: "Phiếu có 15 truyện và 9 sách khoa học. Truyện nhiều hơn mấy cuốn?",
      correct: "6 cuốn",
      other: "24 cuốn",
      hint: "“Nhiều hơn” hỏi phần chênh lệch.",
      why: "Lấy 15 trừ 9 được 6. Cộng hai số cho biết tổng."
    }
  },
  "5.2": {
    hint: "Hãy tìm câu nhờ giúp em tự thêm điều mình quan sát được.",
    start: "Thử với “Sân trường rất đẹp. Cây phượng rất đẹp”. Hình dung màu hoa hoặc tiếng lá rồi thay một từ “đẹp”.",
    check: "Câu mới có một hình ảnh hay âm thanh người đọc hình dung được chưa?",
    extra: {
      question: "Câu nào giúp người đọc nghe thấy sân trường?",
      correct: "Tiếng bóng nảy bộp bộp trên sân.",
      other: "Sân trường vô cùng tuyệt vời.",
      hint: "Tìm từ mô phỏng âm thanh.",
      why: "“Bộp bộp” cho biết tiếng bóng cụ thể, người đọc có thể tưởng tượng được."
    }
  },
  "5.3": {
    hint: "Ai có thể xác nhận trường có nghỉ hôm nay? Ngày chụp ảnh đã rõ chưa?",
    start: "Mở đầu bằng “Cảm ơn bạn đã báo. Mình sẽ … trước khi …”. Dùng một kênh của trường mà người lớn biết.",
    check: "Tin nhắn đã tránh khẳng định nghỉ học khi chưa có xác nhận chưa?",
    extra: {
      question: "Ảnh đúng là sân trường nhưng chụp năm ngoái. Có dùng để báo tình hình hôm nay được không?",
      correct: "Cần tin có ngày hôm nay",
      other: "Được vì nhận ra sân trường",
      hint: "Địa điểm giống nhau có đảm bảo cùng ngày không?",
      why: "Ảnh cũ chỉ cho biết điều từng xảy ra."
    }
  },
  "5.4": {
    hint: "Có thể thử phụ đề bằng câu nào được đọc riêng cho bài học?",
    start: "Thử câu “Bé mang một bó hoa vào lớp”. Khoanh hai tiếng “bó” và “bỏ” trên giấy. Nhờ người lớn đọc câu rồi chỉ tiếng đã nghe.",
    check: "Em đã dùng câu hư cấu và nghe lại đúng từ dễ nhầm chưa?",
    extra: {
      question: "Muốn thử hai từ “bàn” và “bạn”, chọn bản thu nào?",
      correct: "Người lớn đồng ý đọc riêng hai câu",
      other: "Đoạn trò chuyện riêng của lớp",
      hint: "Mục tiêu chỉ cần nghe hai từ.",
      why: "Câu đọc riêng có đủ hai từ và tránh thu chuyện của người xung quanh."
    }
  },
  "5.5": {
    hint: "Tách lời nói về tổng số sách khỏi lời so sánh hai loại.",
    start: "Kẻ hai dòng “Tổng số … vì …” và “Loại nhiều hơn … vì …”. Ghi tên phiếu và phần em đã sửa bên dưới.",
    check: "Người khác có thể dùng đúng hai con số trên phiếu để kiểm cả hai câu không?",
    extra: {
      question: "Có 16 truyện và 14 sách khoa học. Câu “Tổng 30, mỗi loại 15” đúng phần nào?",
      correct: "Chỉ đúng tổng",
      other: "Đúng cả hai phần",
      hint: "Thử cộng trước rồi mới so hai số.",
      why: "16 + 14 bằng 30. Hai số vẫn khác nhau."
    }
  },
  "6.1": {
    hint: "Thử trả lời từng câu bằng cách chỉ vào một cụm từ có sẵn trên phiếu.",
    start: "Kẻ hai mặt thẻ. Mặt trước hỏi “Nước bay hơi ở …?”. Mặt sau chép phần trả lời. Thử hỏi thêm về thời gian bay hơi.",
    check: "Em phân biệt được câu trả lời bằng phiếu với câu cần tài liệu khác chưa?",
    extra: {
      question: "Phiếu chỉ ghi “Nước đá tan khi được làm ấm”. Có thể trả lời câu nào?",
      correct: "Điều gì làm nước đá tan?",
      other: "Mất bao lâu để tan hết?",
      hint: "Có mốc thời gian nào trên phiếu không?",
      why: "“Khi được làm ấm” có sẵn trên phiếu. Muốn biết mất bao lâu cần thêm số liệu."
    }
  },
  "6.2": {
    hint: "Cộng hai khoảng thời gian rồi so với số phút em có.",
    start: "Dành thử 4 phút đọc. Em còn 11 phút để chia cho tự trả lời và so đáp án. Đổi cách chia nếu cần.",
    check: "Tổng có đúng 15 phút và có lúc em tự nhớ lại mà không nhìn tài liệu chưa?",
    extra: {
      question: "Em có 12 phút. Kế hoạch nào vừa đủ và có cả phần tự kiểm?",
      correct: "Đọc 3, tự trả lời 6, so đáp án 3 phút",
      other: "Đọc 5, tự trả lời 6, so đáp án 3 phút",
      hint: "Cộng đủ cả ba phần của mỗi kế hoạch.",
      why: "3 + 6 + 3 bằng 12. Phương án 5 + 6 + 3 vượt hai phút."
    }
  },
  "6.3": {
    hint: "Dùng ngón tay đi một vòng hình chữ nhật. Sau hai cạnh em đã về điểm đầu chưa?",
    start: "Đánh dấu một góc xuất phát. Đi quanh hình, mỗi lần qua một cạnh thì ghi số đo. Khoanh hai cạnh bản nháp đã cộng.",
    check: "Em đã đi về đúng góc ban đầu và ghi đơn vị chưa?",
    extra: {
      question: "Bạn tính chu vi tam giác có ba cạnh 3, 4, 5 cm bằng 3 + 4. Hỏi gì để bạn tự sửa?",
      correct: "Bạn đã đi qua cạnh dài 5 cm chưa?",
      other: "Bạn có cần đổi tên hình không?",
      hint: "Chu vi là độ dài của cả đường bao.",
      why: "Câu hỏi chỉ ra phần bạn chưa đi qua, bạn vẫn tự tính được tổng."
    }
  },
  "6.4": {
    hint: "Muốn tìm bạn cùng chơi, nhân vật cần giới thiệu điều gì về mình?",
    start: "Chọn biệt danh, sở thích và điều muốn học. Chẳng hạn “Mình là Nắng và thích vẽ. Mình muốn tìm bạn cùng tập vẽ cây”.",
    check: "Hai câu đã đủ ba chi tiết mà không dùng thông tin liên hệ thật chưa?",
    extra: {
      question: "Để tập lời mời vào câu lạc bộ đọc sách, chi tiết nào hữu ích hơn?",
      correct: "Nhân vật thích đọc truyện trinh thám",
      other: "Địa chỉ nhà thật của người viết",
      hint: "Chi tiết nào giúp em chọn sách phù hợp?",
      why: "Sở thích liên quan trực tiếp đến lời mời và có thể tự nghĩ ra."
    }
  },
  "6.5": {
    hint: "Mỗi mặt trước hỏi một việc. Mặt sau giữ cả câu trả lời lẫn bằng chứng.",
    start: "Chia phiếu ở dấu chấm. Tạo một thẻ về bay hơi và một thẻ về ngưng tụ. Ghi thêm “Muốn biết …, em cần tìm …”.",
    check: "Khi che mặt sau, em tự trả lời rồi chỉ đúng chỗ chứng minh được không?",
    extra: {
      question: "Thẻ hỏi “Hơi nước có thể thành giọt khi nào?”. Cụm nào làm bằng chứng?",
      correct: "Gặp lạnh",
      other: "Ở mặt thoáng",
      hint: "Chọn đúng câu nói về sự ngưng tụ.",
      why: "“Gặp lạnh” mô tả điều kiện tạo giọt. “Mặt thoáng” thuộc câu nói về bay hơi."
    }
  },
  "7.1": {
    hint: "Trích dẫn là chép một phần lời gốc. Em đã mở được chính trang chứa lời đó chưa?",
    start: "Thử khung “Theo …, trang …, cụm từ ‘…’ cho thấy …”. Phần trong ngoặc là lời chép nguyên văn.",
    check: "Người khác có thể tìm lại đúng trang và đúng dòng em dùng chưa?",
    extra: {
      question: "Một nguồn có thật nhưng không nói đến việc cho mượn sách. Có dùng nó để khẳng định được mượn sách không?",
      correct: "Cần tìm đúng dòng nói về việc mượn",
      other: "Có vì tài liệu đúng là của thư viện",
      hint: "Kiểm tra xem đoạn trích có trả lời đúng điều cần biết.",
      why: "Nguồn có thật vẫn có thể không chứa bằng chứng cho ý đang viết."
    }
  },
  "7.2": {
    hint: "Giữ nguyên công việc thì em mới so được cách mô tả người làm nghề.",
    start: "Viết bốn thẻ về người thiết kế cầu. Mỗi thẻ có một nhân vật hư cấu và một việc cụ thể. Gạch dưới chi tiết giống nhau lặp đi lặp lại.",
    check: "Em đang mô tả bốn thẻ vừa xem hay suy rộng cho cả một nghề?",
    extra: {
      question: "Cả bốn thẻ đều vẽ bác sĩ đeo kính. Kết luận nào vừa đủ?",
      correct: "Bốn thẻ này cùng lặp một hình ảnh",
      other: "Mọi bác sĩ đều phải đeo kính",
      hint: "Em đã quan sát được bao nhiêu người ngoài bộ thẻ?",
      why: "Bốn thẻ cho thấy mẫu lặp trong bộ ví dụ, chưa đủ để kết luận cho mọi người."
    }
  },
  "7.3": {
    hint: "Người gửi có thể tự ghi số mới vào tin nhắn. Em có cách liên hệ nào đã biết từ trước?",
    start: "Hoàn thành hai lời nói “Con sẽ tạm dừng …” và “Bố mẹ giúp con kiểm tra qua … được không?”. Chỉ mô tả kênh liên lạc.",
    check: "Em đã dừng gửi tiền và nhờ người lớn kiểm tra độc lập chưa?",
    extra: {
      question: "Tin thứ hai cũng từ tài khoản ấy nói “Đúng là cô đây”. Em đã có xác nhận độc lập chưa?",
      correct: "Chưa, vẫn cùng một nơi gửi",
      other: "Có, vì đã nhận hai tin",
      hint: "Hai lần nhắc lại có đến từ hai kênh khác nhau không?",
      why: "Cùng tài khoản có thể gửi cả hai tin. Hãy nhờ người lớn liên hệ qua kênh quen."
    }
  },
  "7.4": {
    hint: "Luận điểm là ý chính em muốn người nghe tin. Em còn cần một ví dụ làm rõ ý ấy.",
    start: "Dùng đề “Có nên mở thêm giờ đọc sách?”. Viết một câu nêu ý, một câu đưa ví dụ, một câu chốt. Nếu học một mình, che câu giữa rồi tự đặt câu hỏi.",
    check: "Em đã sửa một câu và nói được vì sao câu mới rõ hơn chưa?",
    extra: {
      question: "Bạn viết “Đọc sách giúp em biết thêm nhiều điều”. Góp ý nào dễ làm theo hơn?",
      correct: "Em học được điều gì từ cuốn vừa đọc?",
      other: "Hãy làm cho câu nghe hay hơn.",
      hint: "Tìm lời góp ý yêu cầu một ví dụ cụ thể.",
      why: "Kể một điều đã học giúp người nghe kiểm tra ý “biết thêm”."
    }
  },
  "7.5": {
    hint: "Đọc riêng ngày, khoảng giờ và người xác nhận trên lịch.",
    start: "Kẻ ba dòng “Tin đang lan truyền”, “Lịch xác nhận”, “Câu còn phải hỏi”. Với mỗi dòng, ghi giờ và người có thể xác nhận.",
    check: "Bản tin đã tách giờ xác nhận được khỏi giờ tối còn phải hỏi chưa?",
    extra: {
      question: "Lịch tuần trước có mở tối, tuần này chưa có giờ tối. Em viết sao?",
      correct: "Giờ tối tuần này còn chờ xác nhận",
      other: "Tối tuần này chắc chắn vẫn mở",
      hint: "Hai lịch có cùng tuần áp dụng không?",
      why: "Giờ của tuần trước chưa chứng minh lịch tuần này. Hỏi người phụ trách trước khi đăng."
    }
  },
  "8.1": {
    hint: "Nếu đổi nhiều thứ cùng lúc, làm sao biết ví dụ mẫu có tác dụng gì?",
    start: "Dùng chung đoạn “Mưa lớn. Lớp chuyển giờ đọc vào hội trường”. A yêu cầu viết lại trong một câu cho lớp 3. B giữ lời nhờ ấy và thêm một câu mẫu về việc khác. Tự viết thử hai bản nếu không dùng công cụ.",
    check: "Hai bản có được chấm cùng tiêu chí, chẳng hạn đúng nơi và lời dễ hiểu, khi đã che nhãn không?",
    extra: {
      question: "B vừa có ví dụ vừa được viết dài gấp đôi A. Để thử riêng tác dụng của ví dụ, sửa gì?",
      correct: "Cho A và B cùng giới hạn chữ",
      other: "Cho B thêm một ví dụ nữa",
      hint: "Tìm điểm khác ngoài sự có mặt của ví dụ.",
      why: "Giới hạn giống nhau giúp tránh nhầm lợi ích của việc được viết dài hơn với lợi ích của ví dụ."
    }
  },
  "8.2": {
    hint: "Nếu chỉ xem tổng, em có biết mình cần sửa phần đọc chữ nào không?",
    start: "Vẽ hai hàng, mỗi hàng 10 ô. Đánh dấu số ô đúng của chữ in và chữ viết tay. Cộng số ô đã đánh dấu rồi chia cho 20.",
    check: "Em nêu được nhóm nào gặp khó dù đã tính tỷ lệ chung chưa?",
    extra: {
      question: "Hai nhóm đạt 8/10 và 4/10. Báo chung 12/20 có sai không?",
      correct: "Đúng tổng nhưng chưa thấy chênh lệch",
      other: "Sai vì không thể cộng hai nhóm",
      hint: "Mỗi nhóm có mấy trường hợp? Tổng số đúng là bao nhiêu?",
      why: "8 + 4 bằng 12 trên tổng 20. Báo riêng còn cho thấy nhóm sau cần hỗ trợ hơn."
    }
  },
  "8.3": {
    hint: "Dù bỏ tên, bạn cùng lớp có thể đoán ra người có giải thưởng hiếm không?",
    start: "Sáu phiếu giả ghi xanh, đỏ, xanh, vàng, đỏ, vàng. Tạo hai cột “Màu” và “Số lượt”. Bỏ từng phiếu sau khi cộng.",
    check: "Tổng có đủ sáu lượt và người xem chỉ thấy số đếm theo màu chưa?",
    extra: {
      question: "Một bảng công khai có đúng một bạn trong nhóm giải hiếm. Nên làm gì?",
      correct: "Bỏ chi tiết giải hoặc gộp nhóm phù hợp",
      other: "Giữ giải và thêm lớp để rõ hơn",
      hint: "Người đọc có thể đoán ra một cá nhân từ chi tiết nào?",
      why: "Nhóm chỉ có một người có thể làm lộ danh tính dù không ghi tên."
    }
  },
  "8.4": {
    hint: "Động từ nào khiến người xem làm ngược với lời nhắc gốc?",
    start: "Thử “Mở cửa khi ra về” và “Đóng cửa khi ra về”. Chỉ nghe từ đầu tiên rồi đọc lại cả câu. Tạo cặp khác của em.",
    check: "Một từ em đánh dấu có thật sự làm thay đổi hành động không?",
    extra: {
      question: "Lời gốc “không nộp hôm nay”. Phụ đề “nộp hôm nay”. Sửa gì trước?",
      correct: "Bổ sung từ “không”",
      other: "Viết hoa chữ đầu câu",
      hint: "Nếu làm theo phụ đề, hành động có bị đảo ngược không?",
      why: "Thiếu từ phủ định sẽ làm người đọc hiểu sai ngày cần nộp."
    }
  },
  "8.5": {
    hint: "Độ chính xác hỏi có ý sai không. Độ đầy đủ hỏi còn thiếu ý nào.",
    start: "Tách phiếu thành ba mẩu “ngày”, “giờ” và “cách dùng sách”. Với mỗi bản, đánh dấu đúng, sai hoặc thiếu ở từng mẩu.",
    check: "Bản sửa có đủ ba mẩu mà không tự thêm quyền mượn sách về nhà chưa?",
    extra: {
      question: "Một bản chỉ ghi đúng ngày và giờ nhưng bỏ điều kiện đọc tại chỗ. Nhận xét nào hợp lý?",
      correct: "Phần đã viết đúng nhưng còn thiếu ý",
      other: "Mọi ý đã viết đều sai",
      hint: "Kiểm từng ý có mặt rồi mới tìm phần bị bỏ.",
      why: "Thiếu thông tin khác với khẳng định trái nguồn. Hai lỗi cần hai cách sửa."
    }
  },
  "9.1": {
    hint: "Nếu lỡ đánh dấu nhầm thư mời thi, cách nào còn cho phép lấy lại thư?",
    start: "Lập hai dòng “Thư mời bị chặn” và “Quảng cáo lọt vào”. Mỗi dòng ghi ai gặp rắc rối, hậu quả và một cách xử lý.",
    check: "Em đã xét cả hai chiều nhầm lẫn và ưu tiên lỗi có thể khiến bạn lỡ thi chưa?",
    extra: {
      question: "Máy chỉ lọc được hai thư quảng cáo nhưng chặn nhầm một thư báo trúng tuyển. Cần xem lại thư nào trước?",
      correct: "Thư báo trúng tuyển có hạn trả lời",
      other: "Một quảng cáo đã lọc đúng",
      hint: "So hậu quả nếu chậm một ngày.",
      why: "Bỏ lỡ hạn có thể làm mất cơ hội. Số thư lọc đúng không cho biết mức độ nghiêm trọng của lỗi."
    }
  },
  "9.2": {
    hint: "Tìm hai việc đề cho phép và yêu cầu. Ai lập dàn ý, ai viết bài?",
    start: "Thử đề “Góc đọc xanh” với ba mục cây xanh, chỗ ngồi, lịch chăm sóc. Đưa một mục lên đầu và giải thích vì sao người đọc cần biết trước.",
    check: "Lời ghi nhận có đúng với việc trợ lý thực sự đã làm không? Nếu chỉ dùng mẫu, hãy nói rõ.",
    extra: {
      question: "Nhóm tự viết, chỉ nhờ AI gợi ý tiêu đề theo yêu cầu cho phép. Ghi gì?",
      correct: "AI đề xuất tiêu đề, nhóm chọn và tự viết.",
      other: "AI viết nội dung, nhóm kiểm tra lại.",
      hint: "Đối chiếu từng động từ với việc nhóm đã làm.",
      why: "Mô tả đúng công việc giúp người đọc phân biệt phần gợi ý với phần nhóm tự viết."
    }
  },
  "9.3": {
    hint: "Ai chịu trách nhiệm thông báo phòng thi và có thể sửa thông tin sai?",
    start: "Tin giả định nói chuyển từ phòng A sang B. Viết hai câu cho giáo viên, nêu hai phòng và xin xác nhận. Dưới đó ghi điều kiện em sẽ báo lại lớp.",
    check: "Em có thể chỉ ra nguồn chính thức và thời điểm cập nhật trước khi chia sẻ không?",
    extra: {
      question: "Ảnh chụp lịch cũ khác thông báo mới trên trang của trường. Ưu tiên kiểm gì?",
      correct: "Ngày áp dụng và thông báo mới nhất",
      other: "Số lượt thích của ảnh chụp cũ",
      hint: "Nguồn nào có trách nhiệm cập nhật lịch?",
      why: "Cùng một trường có thể có nhiều đợt thi. Cần kiểm đúng đợt và ngày áp dụng."
    }
  },
  "9.4": {
    hint: "Em đang tìm hiểu một khái niệm hay đang cần người chăm sóc trực tiếp?",
    start: "Kẻ hai cột “Học nghĩa từ” và “Cần người hỗ trợ”. Xếp hai ví dụ “Tra từ nhịp tim trong sách” và “Một bạn đang chóng mặt” vào cột phù hợp.",
    check: "Với tình huống cần giúp ngay, em đã ghi người lớn hoặc nhân viên y tế có thể hỗ trợ chưa?",
    extra: {
      question: "Bạn chỉ hỏi “Nhịp tim là gì?” khi đọc sách. Nên làm gì?",
      correct: "Tra định nghĩa rồi so với sách",
      other: "Dùng câu trả lời để tự chọn thuốc",
      hint: "Bạn đang học thuật ngữ hay cần được khám?",
      why: "Giải nghĩa từ là nhiệm vụ học tập. Quyết định điều trị cần người có chuyên môn."
    }
  },
  "9.5": {
    hint: "Chia công việc thành lúc chuẩn bị, lúc tự viết và lúc duyệt đăng.",
    start: "Lập ba cột “Việc”, “Ai làm”, “Ai kiểm”. Thử điền dòng đầu “Gợi ý thứ tự mục — trợ lý — nhóm biên tập”. Bổ sung dòng cho chữ và ảnh.",
    check: "Nhóm đã phân công người dừng đăng khi nguồn hay quyền dùng ảnh còn thiếu chưa?",
    extra: {
      question: "Bài viết đã duyệt, ảnh chưa rõ ai cho phép dùng. Nhóm xử lý sao?",
      correct: "Đợi xác nhận hoặc thay bằng ảnh tự làm",
      other: "Đăng ngay rồi hỏi phép sau",
      hint: "Ai có thể cho phép đăng ảnh?",
      why: "Duyệt nội dung chữ không thay thế việc xác nhận quyền dùng ảnh."
    }
  },
  "10.1": {
    hint: "“Để dành” nghĩa là chưa dùng thẻ đó để sửa cách phân loại. Thẻ nào còn mới với nhóm?",
    start: "Ví dụ mẫu có thể là vở cũ, báo, bìa, chai nhựa, thìa nhựa, hộp nhựa. Tự nghĩ thêm ba vật khác. Ghi nhãn đúng của chúng riêng rồi úp lại khi chỉnh lời nhờ.",
    check: "Em đã tách các thẻ thử và cả bản sao của chúng khỏi nhóm ví dụ chưa?",
    extra: {
      question: "Nhóm xem kết quả trên bộ thử rồi sửa lời nhờ nhiều lần. Đo lần cuối bằng gì?",
      correct: "Một bộ thẻ mới đã ghi nhãn chuẩn",
      other: "Chính bộ vừa dùng để sửa lời nhờ",
      hint: "Nhóm đã biết trước đáp án của bộ nào?",
      why: "Bộ đã dùng để điều chỉnh không còn là phép thử độc lập."
    }
  },
  "10.2": {
    hint: "Mẫu số là tất cả tin bị gắn nhãn. Tử số chỉ lấy những tin được gắn đúng.",
    start: "Chia mười ô thành hai nhóm “đánh dấu đúng” và “đánh dấu nhầm”. Hãy nghĩ tới các tin chưa bị gắn nhãn. Chúng có trong hình không?",
    check: "Em đã phân biệt độ đúng của nhãn với số thư rác bị bỏ lọt chưa?",
    extra: {
      question: "Trong 8 tin bị gắn nhãn có 2 tin gắn nhầm. Bao nhiêu phần trăm nhãn là đúng?",
      correct: "75%",
      other: "25%",
      hint: "Tìm số đúng trước khi chia cho 8.",
      why: "Có 8 − 2 = 6 nhãn đúng. 6/8 bằng 75%."
    }
  },
  "10.3": {
    hint: "Nếu phiếu không nhắc tới phí, có thể khẳng định miễn phí được không?",
    start: "Kẻ ba cột “Thông tin cần tìm”, “Chữ trên phiếu”, “Điều chưa biết”. Thử hai hàng là hạn nộp và lệ phí. Giữ đúng chữ “trước”.",
    check: "Mỗi kết luận có một câu trích hoặc lời báo còn thiếu dữ kiện chưa?",
    extra: {
      question: "Thông báo ghi “Nộp trước ngày 8/5”. Có thể nói “Nộp trong ngày 8/5 vẫn kịp” không?",
      correct: "Không, phải giữ điều kiện “trước”",
      other: "Có, vì cùng nhắc đến ngày 8/5",
      hint: "So từ chỉ quan hệ thời gian, đừng chỉ so con số.",
      why: "“Trước ngày 8/5” không bao gồm ngày 8/5."
    }
  },
  "10.4": {
    hint: "Muốn vẽ tổng theo thể loại cần biết gì ngoài tên thể loại và số lượt?",
    start: "Dùng dữ liệu giả “Truyện 12, khoa học 8, lịch sử 4”. Vẽ mỗi ô vuông ứng với 2 lượt. Gạch bỏ các cột thông tin cá nhân dư thừa.",
    check: "Có đọc lại được số lượt của từng loại từ biểu đồ mà không cần biết người mượn không?",
    extra: {
      question: "Cần đếm sách mượn theo tháng. Cột nào phải giữ bên cạnh tổng lượt?",
      correct: "Tháng mượn",
      other: "Tên người mượn",
      hint: "Biểu đồ sẽ đặt gì trên trục thời gian?",
      why: "Mỗi tháng là một nhóm để tính tổng. Tên từng người không cần cho phép đếm này."
    }
  },
  "10.5": {
    hint: "Điểm chung giống nhau. Hãy nhìn xem những vật bị nhầm sẽ đi đâu.",
    start: "Lập bảng “Phiên bản, số đúng, vật bị nhầm, hậu quả, lúc cần người xem”. Ghi kết quả A và B trước khi quyết định cần thử thêm loại thẻ nào.",
    check: "Có hai thẻ thử mới, nhãn chuẩn và lý do chuyển người phụ trách kiểm tra chưa?",
    extra: {
      question: "Hai bộ lọc cùng đúng 9/10. Một bộ bỏ sót thư có hạn nộp, bộ kia bỏ lọt quảng cáo. Chỉ so điểm đã đủ chưa?",
      correct: "Cần so cả hậu quả của lỗi",
      other: "Đủ, hai bộ như nhau về mọi mặt",
      hint: "Hãy tính xem người nhận có thể mất gì nếu bỏ lỡ hạn.",
      why: "Cùng số lỗi vẫn có thể dẫn đến thiệt hại khác nhau."
    }
  },
  "11.1": {
    hint: "Truy xuất là tìm đoạn gốc để đối chiếu. Đoạn gần nghĩa có áp dụng đúng thời điểm không?",
    start: "Dùng một câu hỏi cho cả hai mốc, chẳng hạn “Tháng này trả sách ở đâu?”. Ghi ngày hỏi, phiếu còn hiệu lực và cụm chữ quyết định câu trả lời.",
    check: "Người đọc tra lại được đúng phiên bản dùng cho từng tháng chưa?",
    extra: {
      question: "Bản mới được đăng tháng 4 nhưng có hiệu lực từ tháng 6. Hỏi về tháng 5 thì dùng bản nào nếu bản cũ còn hiệu lực hết tháng 5?",
      correct: "Bản cũ",
      other: "Bản mới",
      hint: "Phân biệt ngày đăng với ngày quy định bắt đầu áp dụng.",
      why: "Tháng 5 nằm trong thời hạn của bản cũ dù bản mới đã được công bố."
    }
  },
  "11.2": {
    hint: "Tính số từ bị bỏ sót chia cho số từ cần nhận ra trong từng nhóm. Mẫu nhỏ cho phép kết luận đến đâu?",
    start: "Lập hai dòng A và B cùng đọc 20 từ mẫu. Điền điều kiện đồng ý tham gia, loại micro, độ ồn, thời gian giữ bản thu. Chỉ lập kế hoạch trên giấy.",
    check: "Hai nhóm có cùng điều kiện và có quyền từ chối hoặc rút lại sự đồng ý chưa?",
    extra: {
      question: "A bỏ sót 3/30 từ, B bỏ sót 2/10 từ. Nhóm nào có tỷ lệ cao hơn?",
      correct: "B",
      other: "A",
      hint: "So từng tỷ lệ thay vì so 3 với 2.",
      why: "3/30 là 10%, còn 2/10 là 20%. Nhóm B có tỷ lệ cao hơn trên mẫu này."
    }
  },
  "11.3": {
    hint: "Hai lớp đã khác nhau trước khi dùng trợ lý ở những điểm nào?",
    start: "Giả sử lớp A có điểm đầu 7, ôn 30 phút, lớp B có điểm đầu 6, ôn 15 phút. Vẽ lại hai hàng với cùng thời lượng và điểm đầu gần nhau.",
    check: "Em còn chỉ ra được một yếu tố khó giữ giống nhau, chẳng hạn cách tự học ở nhà không?",
    extra: {
      question: "Cả hai nhóm đều tăng 1 điểm, nhưng A có điểm cuối cao hơn. Có đủ để nói A tiến bộ hơn không?",
      correct: "Chưa, mức tăng bằng nhau",
      other: "Có vì điểm cuối A cao hơn",
      hint: "Điểm cuối và mức tăng trả lời hai câu hỏi khác nhau.",
      why: "Lấy điểm cuối trừ điểm đầu ở từng nhóm. Mức tăng quan sát được bằng nhau."
    }
  },
  "11.4": {
    hint: "Một dấu hiệu nghi ngờ có thể sai. Người viết có cơ hội đưa bằng chứng và giải thích ở bước nào?",
    start: "Chia giấy thành ba ô “Nhận phản ánh”, “Xem bản nháp và nghe giải thích”, “Trả kết quả và nhận đề nghị xem lại”. Ghi ai được xem và khi nào xóa dữ liệu giả.",
    check: "Một người khác có thể xem xét lại quyết định mà vẫn giữ kín bài của học sinh không?",
    extra: {
      question: "Công cụ gắn cờ một đoạn rất ngắn. Việc đầu tiên của giáo viên là gì?",
      correct: "Trao đổi riêng và xem quá trình viết",
      other: "Công bố kết quả trước lớp rồi hỏi sau",
      hint: "Hãy cân nhắc nếu công cụ gắn cờ nhầm.",
      why: "Trao đổi riêng cho phép kiểm tra thêm bằng chứng mà vẫn bảo vệ người viết."
    }
  },
  "11.5": {
    hint: "Một ca thử gồm câu hỏi, nguồn áp dụng và điều trợ lý cần trả lời hoặc hỏi lại.",
    start: "Kẻ ba hàng “Biết thời điểm”, “Thiếu thời điểm”, “Hỏi về quy định cũ”. Mỗi hàng chép điều khoản tương ứng hoặc ghi lời cần hỏi lại. Chọn người tiếp nhận khi phát hiện sai.",
    check: "Nếu gặp lỗi về thời hạn, quy trình của em cho biết cần dừng câu trả lời nào và báo ai chưa?",
    extra: {
      question: "Bạn hỏi số ngày được gia hạn. Phiếu chỉ nêu được gia hạn một lần. Em trả lời gì?",
      correct: "Chưa rõ thêm bao nhiêu ngày",
      other: "Chắc chắn được thêm bảy ngày",
      hint: "Phân biệt số lần với số ngày.",
      why: "Quy định chỉ xác nhận một lần gia hạn. Cần thêm điều khoản về thời lượng."
    }
  },
  "12.1": {
    hint: "Mốc so sánh là kết quả của cách làm hiện tại trên cùng một đề. Cả hai đã gặp cùng độ khó chưa?",
    start: "Phiếu tuyển sinh giả T1 ghi “Lớp 10 nhận hồ sơ đến hết 30/6. Cần bản sao học bạ”. Thử hỏi hạn nộp, giấy tờ và lệ phí. Kẻ cột đáp án theo T1, kết quả hai bên, thời gian và hậu quả nếu sai.",
    check: "Khi phiếu thiếu thông tin, em có tính việc hỏi lại hoặc báo thiếu căn cứ là phản hồi phù hợp không?",
    extra: {
      question: "Trang cũ đúng 12/15, trợ lý đúng 18/25 trên hai bộ khác nhau. Muốn so sánh công bằng hơn cần làm gì?",
      correct: "Thử lại bằng cùng bộ câu hỏi",
      other: "Chọn trợ lý vì có 18 câu đúng",
      hint: "Có bao nhiêu câu và câu hỏi có khó như nhau không?",
      why: "Cùng bộ thử và cùng cách chấm giúp so sánh mà không lẫn ảnh hưởng của đề."
    }
  },
  "12.2": {
    hint: "Khi văn bản thay đổi, câu trả lời nhanh và trôi chảy có đảm bảo còn đúng không?",
    start: "Quy định giả nhận học bổng từ 8 điểm đến hết tháng 5. Từ tháng 6 cần 8,5 điểm. Thử cùng hồ sơ 8,2 điểm vào hai tháng và ghi kết luận dự kiến theo từng bản.",
    check: "Em đã ghi ngày áp dụng, căn cứ và vai trò người xác nhận cả hai kết quả chưa?",
    extra: {
      question: "Mốc mới là “từ 8,5”. Trong ba điểm 8,4, 8,5 và 8,6, ca nào kiểm đúng ranh giới?",
      correct: "8,5",
      other: "8,6",
      hint: "Từ “từ” có tính đúng giá trị được nêu không?",
      why: "Điểm bằng mốc giúp phát hiện nhầm “từ 8,5” thành “trên 8,5”."
    }
  },
  "12.3": {
    hint: "Em có thể thử hệ thống mà không cần lịch sử câu hỏi thật của học sinh không?",
    start: "Dùng câu giả “Hạn nộp hồ sơ lớp 10 là ngày nào?”. Vẽ ba ô người hỏi, dịch vụ trả lời, nhật ký. Ghi điều cần giữ ở mỗi ô và ai được đọc.",
    check: "Em có thể giải thích vì sao từng trường cần được giữ và khi nào xóa nó chưa?",
    extra: {
      question: "Chỉ cần đo thời gian phản hồi. Nhật ký nào phù hợp hơn?",
      correct: "Mã lượt giả và số mili giây",
      other: "Toàn văn câu hỏi kèm tên người gửi",
      hint: "Tìm dữ liệu tối thiểu để đo thời lượng.",
      why: "Mã lượt giả và thời lượng đủ cho phép đo này, không cần sao chép câu hỏi."
    }
  },
  "12.4": {
    hint: "Hãy tìm một lỗi có thể kiểm chứng được và một người chịu trách nhiệm tiếp nhận ngay.",
    start: "Giả sử bản tin T2 ghi hạn 30/6 nhưng trợ lý báo 3/7. Viết thông báo gồm câu cũ, ngày đúng, nguồn và chỗ liên hệ. Ghi cách thử lại câu cũ và một câu diễn đạt khác.",
    check: "Trước khi mở lại, ai kiểm tra kết quả và ai thông báo cho những người đã nhận tin sai?",
    extra: {
      question: "Sửa xong trang nguồn nhưng chưa hỏi lại trợ lý. Mở tư vấn ngay được chưa?",
      correct: "Cần chạy lại phép thử về hạn nộp",
      other: "Có, vì nguồn vừa được sửa",
      hint: "Điều người học nhìn thấy là tài liệu hay lời tư vấn?",
      why: "Sửa tài liệu chưa chứng minh trợ lý đã đọc đúng phiên bản và trả lời đúng."
    }
  },
  "12.5": {
    hint: "Bắt đầu bằng hai tỷ lệ. Sau đó tách riêng lỗi có thể khiến học sinh mất cơ hội.",
    start: "Lập phiếu “Tỷ lệ đúng”, “Lỗi nghiêm trọng”, “Dữ liệu cần dùng”, “Người duyệt”, “Người nhận phản ánh”, “Điều kiện mở lại”. Thử viết một quyết định gồm điều kiện và người chịu trách nhiệm.",
    check: "Người nhận bàn giao có biết khi nào phải dừng, báo ai và cần bằng chứng gì để mở lại không?",
    extra: {
      question: "Hệ thống đúng 99/100 nhưng sai một hạn nộp. Quy tắc yêu cầu dừng ngay khi xác minh lỗi hạn. Hội đồng quyết định gì?",
      correct: "Dừng mục đó và chuyển người phụ trách",
      other: "Tiếp tục vì đã đúng 99%",
      hint: "Đọc điều kiện dừng riêng trước khi so điểm trung bình.",
      why: "Tỷ lệ cao không làm mất hiệu lực của quy tắc dừng đối với lỗi hạn nộp."
    }
  },
  "workshop.thiet-ke-giao-dien": {
    hint: "Đọc nhãn khi chưa biết màu nút. Người dùng có đoán được lần bấm nào tạo cuộc hẹn không?",
    start: "Đặt tên nút theo hành động. Thử bấm từ “Khu vườn nhỏ” tới phiếu hẹn. Quay lại và lặp với “Cá voi xanh”.",
    check: "Tên trên phiếu có đúng cuốn vừa chọn ở cả hai lần thử không?",
    extra: {
      question: "Bạn chỉ muốn đọc tóm tắt sách mà nút ghi “Đặt ngay”. Nên thay bằng gì?",
      correct: "Xem tóm tắt",
      other: "Đồng ý",
      hint: "Bấm xong người đọc sẽ thấy gì?",
      why: "Nhãn mô tả chính xác kết quả ngay sau lần bấm."
    }
  },
  "workshop.viet-bao-truong": {
    hint: "Gạch chân đơn vị đi ngay sau 32 và 26 trong sổ cuối buổi.",
    start: "Viết câu mở đầu có việc, nơi và thời gian trước. Thân bài mô tả đường đi của một cuốn sách, trích lời bạn An rồi báo kết quả có đúng đơn vị.",
    check: "Em có biến số lượt hoặc số cuốn thành số người tham gia không?",
    extra: {
      question: "Sổ ghi 12 lượt mượn. Có thể đặt tiêu đề “12 bạn đã mượn sách” chưa?",
      correct: "Chưa, một bạn có thể mượn nhiều lượt",
      other: "Có, mỗi lượt luôn là một bạn khác",
      hint: "Sổ có đếm người riêng biệt không?",
      why: "Số lượt và số người là hai đại lượng khác nhau."
    }
  },
  "workshop.lam-infographic": {
    hint: "Muốn nộp phiếu thì trước đó em phải nhận được gì, ở đâu?",
    start: "Đọc nội quy một lần. Bắt đầu mỗi nhãn bằng một động từ. Ghi rõ tên bàn ở bước nhận phiếu và bước nộp phiếu.",
    check: "Người mới có biết mang sách thế nào và đổi phiếu ở đâu khi không xem nội quy không?",
    extra: {
      question: "Bạn chỉ thấy mũi tên giữa hai bàn nhưng không biết bàn nào trước. Thêm gì?",
      correct: "Số thứ tự và tên hành động",
      other: "Cùng một màu cho cả hai bàn",
      hint: "Người mới cần biết hướng đi và việc phải làm.",
      why: "Số cho biết thứ tự, động từ cho biết hành động."
    }
  },
  "workshop.chatgpt": {
    hint: "Chu vi tính cả hai cặp cạnh. Gợi ý chia đôi giúp tìm tổng nào trước?",
    start: "Vẽ hai đoạn thẳng bắt đầu cùng chỗ. Đánh dấu 2 m ở phần dài hơn. Tạm che đoạn thừa rồi xem tổng còn lại được chia đều ra sao.",
    check: "Kích thước em tìm được có hiệu 2 m và chu vi 24 m không?",
    extra: {
      question: "Hình chữ nhật có chu vi 20 m. Tổng chiều dài và chiều rộng bằng bao nhiêu?",
      correct: "10 m",
      other: "20 m",
      hint: "Đi một vòng có mấy cạnh dài và mấy cạnh rộng?",
      why: "Một vòng gồm hai lần tổng chiều dài và chiều rộng, nên 20 chia 2 bằng 10."
    }
  },
  "workshop.gemini": {
    hint: "Đọc lại từng cột gốc. Một phép cộng đúng có thể dùng số đã chép sai.",
    start: "Ghi tên vườn và số cây theo hình gốc trước. Tính tổng sau khi đã kiểm cả ba dòng. Dùng câu “Vườn … nhiều hơn vườn … đúng … cây”.",
    check: "Nếu lấy số lớn trừ số nhỏ, em được đúng chênh lệch đã viết chưa?",
    extra: {
      question: "Bảng ghi 4, 7, 9 và tổng 20. Hình gốc ghi 4, 7, 8. Sửa gì?",
      correct: "Đổi 9 thành 8 và tổng thành 19",
      other: "Giữ nguyên vì cộng được 20",
      hint: "So từng ô với hình trước khi tính.",
      why: "Phép cộng khớp bảng chưa đảm bảo từng dòng đúng với hình."
    }
  },
  "workshop.notebooklm": {
    hint: "Tìm nguyên văn cụm cho biết bạn đọc dùng sách ở đâu trong phiếu A.",
    start: "Dùng mẫu “Hỏi … / Trả lời … / Trích … từ phiếu …”. Làm một thẻ về giờ mở và một thẻ về bàn đọc, rồi đặt câu hỏi chưa có căn cứ.",
    check: "Mỗi câu trả lời có dẫn về đúng một đoạn em tìm lại được không?",
    extra: {
      question: "Chỉ dựa vào hai phiếu, em có thể trả lời câu nào?",
      correct: "Mỗi bàn có mấy chỗ?",
      other: "Thư viện có tất cả mấy bàn?",
      hint: "Số chỗ ở một bàn khác với số bàn trong phòng.",
      why: "Phiếu B cho biết bốn chỗ mỗi bàn. Không có tổng số bàn."
    }
  },
  "workshop.perplexity": {
    hint: "Đọc xem nguồn nhắc tới phần được chiếu sáng hay khẳng định Trái Đất che sáng ở mọi pha.",
    start: "Ghi lần lượt lời cần kiểm, ý chính trong đoạn NASA ở trên và câu em tự viết. Khoanh từ “mọi” nếu nguồn không ủng hộ nó.",
    check: "Câu sửa có nói rõ phần sáng nhìn thấy từ Trái Đất thay đổi không?",
    extra: {
      question: "Một liên kết dẫn đến trang về Mặt Trăng, nhưng đoạn trích chỉ nói về kích thước. Nó chứng minh nguyên nhân các pha chưa?",
      correct: "Chưa, cần đoạn nói về các pha",
      other: "Rồi, vì cùng chủ đề Mặt Trăng",
      hint: "So câu hỏi với điều đoạn trích thực sự giải thích.",
      why: "Cùng chủ đề chưa đủ để chứng minh một lời giải thích cụ thể."
    }
  },
  "workshop.bing-image-creator": {
    hint: "Bức hình cần thể hiện việc gì sau khi rửa tay? Em sẽ đặt chữ vào đâu?",
    start: "Chia tờ giấy thành vùng minh họa và vùng lời nhắc. Dùng ngón tay che dòng chữ để xem chỉ nhìn hình có hiểu hành động không.",
    check: "Lời nhắc có tối đa sáu từ, đọc được từ xa và ghi rõ ai làm phần hình chưa?",
    extra: {
      question: "Áp phích đẹp nhưng chữ hòa vào nền. Em thử sửa thế nào?",
      correct: "Dùng nền trơn tương phản rồi nhìn từ xa",
      other: "Thêm họa tiết cùng màu với chữ",
      hint: "Hãy thử thu ảnh nhỏ lại.",
      why: "Độ tương phản giúp người ở xa phân biệt chữ với nền."
    }
  },
  "workshop.teachable-machine": {
    hint: "Để biết máy có nhận ra hình mới, sáu ảnh thử có được dùng khi dạy máy không?",
    start: "Nếu làm giấy, vẽ ba hình tròn và ba hình vuông, xoay hình cuối. Ghi mỗi dòng theo mẫu “Hình thật / Máy đoán / Đúng hay sai” và dùng lỗi mẫu của bài.",
    check: "Em có đếm đủ sáu lượt và giữ ảnh thử tách khỏi nhóm dạy máy không?",
    extra: {
      question: "Đã dùng ảnh thử để chỉnh mô hình. Muốn kiểm tra độc lập cần gì?",
      correct: "Bộ ảnh mới chưa dùng để chỉnh",
      other: "Thêm bản sao của chính ảnh thử",
      hint: "Lần đo nào phản ánh khả năng gặp hình chưa quen?",
      why: "Ảnh khác và chưa từng dùng để điều chỉnh mới cho phép đánh giá độc lập hơn."
    }
  },
  "workshop.google-translate": {
    hint: "Trong câu B, vật nào có thể dùng để đánh quả bóng?",
    start: "Đặt hai câu cạnh nhau. Gạch chân hành động cạnh từ “bat”. Vẽ con vật ở một thẻ và dụng cụ thể thao ở thẻ kia.",
    check: "Em có thể chỉ từ quyết định nghĩa trước khi xem bản dịch không?",
    extra: {
      question: "Trong câu “The bat slept in a cave”, từ bat chỉ gì?",
      correct: "Con dơi",
      other: "Gậy đánh bóng",
      hint: "Tìm việc diễn ra trong hang.",
      why: "“Slept” diễn tả hành động ngủ của con vật."
    }
  },
  "workshop.quick-draw": {
    hint: "Muốn biết tác dụng của hai kim, mọi nét khác cần giống hay khác nhau?",
    start: "Vẽ hai vòng tròn cùng cỡ. Chỉ thêm nan hoa vào một hình. Che phần mới rồi thử đoán trước và sau khi mở.",
    check: "Em đã giữ nguyên các nét khác và ghi cả hai lượt đoán chưa?",
    extra: {
      question: "Bạn đổi cả màu lẫn hình dáng rồi máy đoán khác. Có chắc do màu không?",
      correct: "Chưa, cần giữ nguyên hình dáng",
      other: "Chắc chắn do màu vừa đổi",
      hint: "Đếm số đặc điểm cùng thay đổi.",
      why: "Thay từng đặc điểm một giúp tìm yếu tố có thể tác động đến lời đoán."
    }
  },
  "workshop.claude": {
    hint: "Cụm “mỗi ngày mở” yêu cầu lấy tổng lượt chia cho số ngày nào của từng góc?",
    start: "Tạo ba cột “Góc sách”, “Tổng lượt”, “Lượt mỗi ngày”. Tính Mây bằng 18 chia 3 rồi làm tương tự với Nắng và Gió.",
    check: "Em đã ghi đúng đơn vị và nêu đủ hai góc nếu có kết quả bằng nhau chưa?",
    extra: {
      question: "Góc A có 16 lượt trong 4 ngày, B có 15 lượt trong 3 ngày. Góc nào cao hơn mỗi ngày?",
      correct: "B",
      other: "A",
      hint: "Tính 16 chia 4 rồi so với 15 chia 3.",
      why: "B có 5 lượt mỗi ngày, A có 4 dù tổng của A cao hơn."
    }
  },
  "workshop.gamma": {
    hint: "So từ “đã” với việc nhóm định làm vào thứ Sáu. Đã có lần cân nào chưa?",
    start: "Dùng ba tiêu đề “Đặt thùng khi nào?”, “Nhận giấy gì?”, “Bước tiếp theo là gì?”. Dưới từng tiêu đề, viết một ý từ ghi chú.",
    check: "Trang cuối có phân biệt kế hoạch với kết quả đã đo chưa?",
    extra: {
      question: "Nhóm đặt mục tiêu 20 kg, chưa cân. Dùng dòng nào?",
      correct: "Mục tiêu của nhóm là 20 kg.",
      other: "Nhóm đã thu được 20 kg.",
      hint: "Tìm từ cho biết trạng thái hiện tại.",
      why: "Mục tiêu là điều muốn đạt. Kết quả cần số đo thực tế."
    }
  },
  "workshop.clipchamp": {
    hint: "So từng từ nói về ngày và số lượng. Hai từ phát âm giống nhau vẫn có thể viết khác nhau.",
    start: "Tách phụ đề khi kết thúc câu hẹn. Ở dòng đầu, gạch chân thứ và giờ. Ở dòng tiếp, khoanh từ chỉ số sách.",
    check: "Người đọc tắt tiếng có trả lời đúng cả ba câu hỏi bằng phụ đề không?",
    extra: {
      question: "Nghe “at four”, phụ đề ghi “at five”. Cần sửa chi tiết nào?",
      correct: "Giờ hẹn",
      other: "Số sách",
      hint: "Trong câu hẹn, từ nào đứng sau “at”?",
      why: "“At four” cho biết hẹn lúc bốn giờ. Số sách nằm ở câu sau."
    }
  },
  "workshop.github-copilot": {
    hint: "Viết số đầu rồi dừng ngay trước số cuối. Giữa 1 và mốc dừng 2 có thể lấy thêm số nào không?",
    start: "Kẻ hai cột “Số bắt đầu” và “Mốc dừng”. Với bước tăng 1, chỉ lấy thẻ còn nhỏ hơn mốc dừng. Dự đoán trước khi thử trên máy.",
    check: "Em đã giải thích vì sao không lấy được thẻ nào nếu hai mốc bằng nhau chưa?",
    extra: {
      question: "Với bước mặc định, list(range(4, 7)) cho kết quả gì?",
      correct: "[4, 5, 6]",
      other: "[4, 5, 6, 7]",
      hint: "Kiểm xem số cuối còn nhỏ hơn 7 không.",
      why: "Bắt đầu ở 4, tăng từng đơn vị và dừng trước 7."
    }
  }
};
