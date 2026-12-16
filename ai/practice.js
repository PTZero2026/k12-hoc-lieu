"use strict";

// Each key matches an existing lesson or workshop. These supports never create progress records.
const aiPractice = {
  "0.1": {
    hint: "Con nhắm mắt nghe cô làm tiếng kêu. Con nghĩ đến ai?",
    start: "Con chạm vào một hình rồi thử kêu như bạn ấy.",
    check: "Con đã chỉ hình, làm tiếng kêu và gọi đúng tên bạn ấy chưa?",
    observe: "Máy gọi thìa là bút. Con diễn cách dùng thế nào để sửa cho máy? Đạt khi con giả vờ xúc ăn và gọi tên thìa.",
    extra: {
      question: "Sau bụi cỏ có tiếng “cạp cạp”. Máy bảo mèo đang trốn. Con gọi bạn nào ra?",
      correct: "🦆 Vịt con",
      other: "🐱 Mèo con",
      hint: "Con thử kêu như mèo. Tiếng ấy có giống tiếng sau bụi cỏ không?",
      why: "Vịt kêu “cạp cạp”, còn mèo kêu “meo meo”."
    }
  },
  "0.2": {
    hint: "Con nghe xem mỗi câu nhắc đến ai và nhờ máy làm gì.",
    start: "Con làm bộ mở giỏ, ghé mắt nhìn vào. Con thấy gì trong giỏ?",
    check: "Cô kể đúng bạn con chọn chưa? Con đã tự nghĩ đoạn cuối chưa?",
    observe: "Muốn có tranh chim làm tổ, con nhờ máy thế nào? Đạt khi con nhờ vẽ và nói rõ chim đang làm tổ.",
    extra: {
      question: "Con muốn nghe chuyện gấu đi ngủ. Con nhờ máy câu nào?",
      correct: "📖 Kể chuyện gấu đi ngủ nhé.",
      other: "🎵 Hát ru gấu đi ngủ nhé.",
      hint: "Con nghe lại đầu mỗi câu. Máy sẽ làm gì?",
      why: "Cùng là gấu đi ngủ, máy có thể kể chuyện hoặc hát ru tùy lời con nhờ."
    }
  },
  "0.3": {
    hint: "Nhìn từng hình, người khác biết thêm gì về con?",
    start: "Con vẽ một vòng quanh nắp chai. Cánh cửa trông giống gì nhỉ?",
    check: "Cửa đã tròn chưa? Tên nhà có phải do con và cô nghĩ ra không?",
    observe: "Búp bê cần vé tàu. Máy hỏi tên con. Con ghi tên ai lên vé? Đạt khi con dùng tên búp bê và giữ kín tên mình.",
    extra: {
      question: "Cô vẽ bản đồ đến nhà thỏ. Con chọn gì để ghi bên lối đi?",
      correct: "🥕 Đường Cà Rốt con nghĩ ra",
      other: "🏠 Tên đường và số nhà con",
      hint: "Cầm bản đồ ấy, người khác có tìm được nhà con không?",
      why: "Đường Cà Rốt dẫn đến nhà thỏ trong truyện. Chỗ ở của con vẫn là bí mật."
    }
  },
  "0.4": {
    hint: "Nếu con cứ ngồi im, làm sao cô biết con đang sợ?",
    start: "Con quay sang cô, gọi “Cô ơi…” rồi nói điều con cần.",
    check: "Cô đã thấy tay con báo dừng và nghe rõ lời con nhờ chưa?",
    observe: "Máy đòi con bấm nút lạ. Con thấy bối rối thì làm gì? Đạt khi con dừng tay và gọi người lớn xem cùng.",
    extra: {
      question: "Ở nhà, máy phát tiếng sấm rất to làm con giật mình. Con làm gì trước?",
      correct: "✋ Ngừng nghe, gọi người lớn",
      other: "🎧 Đeo tai nghe, nghe tiếp",
      hint: "Tai con thấy thế nào? Ai đang ở gần con?",
      why: "Khi con gọi, người lớn có thể đến bên con và tắt tiếng sấm."
    }
  },
  "0.5": {
    hint: "Con chỉ vào đâu để mọi người biết máy gọi nhầm?",
    start: "Con khép hai tay làm rèm. Mở rèm ra, ai sẽ bước lên sân khấu?",
    check: "Máy đã gọi đúng tên chưa? Con ra dấu và gọi thì người lớn có dừng kể không?",
    observe: "Đang chơi tàu hỏa, ghế rung làm con khó chịu. Con làm gì? Đạt khi con ra dấu dừng và gọi người lớn giúp.",
    extra: {
      question: "Trên vé con vẽ một bạn có vây và đuôi. Máy gọi là chim. Con nói gì?",
      correct: "🐟 Có vây, đây là cá!",
      other: "🐦 Có đuôi, đây là chim!",
      hint: "Con thử bơi rồi vỗ cánh. Động tác nào hợp với tranh?",
      why: "Chim và cá đều có đuôi. Nhìn thấy vây, con nhận ra bạn cá."
    }
  },
  "1.1": {
    hint: "Con thử gõ nhịp bài nhảy lên đầu gối. Nghe nhịp ấy, con muốn làm gì?",
    start: "Con diễn một việc buổi sáng. Nhờ cô gõ lúc nhanh, lúc chậm. Nhịp nào hợp hơn?",
    check: "Con đã chọn âm thanh hoặc sự im lặng cho từng việc và nói vì sao chưa?",
    observe: "Máy gợi ý đá bóng như hôm qua. Sân đang ướt, con chọn trò gì? Đạt khi con đổi trò và nói sân ướt dễ trượt.",
    extra: {
      question: "Bài nhảy loa vừa bật át cả giọng cô kể chuyện. Con nhờ cô làm gì?",
      correct: "⏸️ Tạm dừng nhạc để nghe kể",
      other: "🔄 Đổi sang bài nhảy con thuộc",
      hint: "Lúc này con cần nghe rõ tiếng nào nhất?",
      why: "Đổi bài vẫn có tiếng nhạc lẫn vào lời kể. Dừng nhạc, con nghe rõ giọng cô."
    }
  },
  "1.2": {
    hint: "Ai cần biết tên quả ngay từ đầu? Ai sẽ chờ nghe câu đố?",
    start: "Con giả vờ bóc vỏ một quả con thích. Thử mở lời bằng “Hãy tả quả…”",
    check: "Máy đã tả đúng quả chưa? Bạn được đoán trước khi nghe tên quả chứ?",
    observe: "Muốn tự tô tranh ô tô, con nhờ máy vẽ thế nào? Đạt khi con nhờ vẽ ô tô và dặn máy chừa phần tô màu.",
    extra: {
      question: "Con muốn bạn nhận ra mèo qua tiếng kêu. Con nhờ máy làm gì?",
      correct: "🐱 Kêu như mèo, để bạn đoán tên.",
      other: "🐱 Nói tên mèo rồi làm tiếng kêu.",
      hint: "Con đặt mình vào vai bạn. Nghe đến đâu thì con biết đáp án?",
      why: "Tiếng “meo meo” cho bạn một dấu hiệu. Đến lượt bạn nói tên con vật."
    }
  },
  "1.3": {
    hint: "Làm sao để con nhận ra chiếc bút nào mình đã đếm rồi?",
    start: "Con dành một chỗ trống cho đồ đã đếm. Chọn một món để bắt đầu.",
    check: "Mỗi món đã được chuyển một lần chưa? Máy đoán thừa, thiếu hay vừa đúng?",
    observe: "Máy báo ba tiếng vỗ tay. Con kiểm tra thế nào khi cô vỗ lại? Đạt khi con đếm từng tiếng rồi so kết quả với ba.",
    extra: {
      question: "Đĩa này có 🍎 🍎, đĩa kia có 🍎 🍎. Máy bảo có ba quả. Con đếm được tất cả mấy quả?",
      correct: "4️⃣ Bốn quả táo",
      other: "3️⃣ Ba quả táo",
      hint: "Đếm hết đĩa đầu, sang đĩa sau con đếm tiếp từ số nào?",
      why: "Đĩa đầu có hai quả. Sang đĩa sau, con đếm tiếp “ba, bốn”. Máy đếm thiếu một."
    }
  },
  "1.4": {
    hint: "Nếu máy đọc to, người nghe biết thêm gì về gia đình con?",
    start: "Con tưởng tượng Gấu Mây có một chiếc túi. Gấu cất gì trong túi? Để làm gì?",
    check: "Con tự nghĩ ra cả hai điều chứ? Con đã giữ kín số điện thoại và địa chỉ chưa?",
    observe: "Máy hỏi tên trường con để in lên cặp rô-bốt. Con thay bằng gì? Đạt khi con dùng tên trường tưởng tượng.",
    extra: {
      question: "Máy cần một nơi cho thỏ ở trong truyện. Con thêm câu nào?",
      correct: "🍬 Thỏ ở túp lều trên Đồi Kẹo.",
      other: "🏡 Thỏ ở đúng địa chỉ nhà con.",
      hint: "Nghe từng câu, người lạ có biết chỗ con ở không?",
      why: "Con nghĩ ra Đồi Kẹo để máy kể về nơi thỏ sống. Địa chỉ nhà con vẫn được giữ kín."
    }
  },
  "1.5": {
    hint: "Điều nào con nhìn thấy ngay? Điều nào con cần sờ hoặc thử?",
    start: "Con sờ món đồ trong túi, đoán tên rồi lấy ra xem.",
    check: "Cả hai chi tiết đã đúng chưa? Bạn vẫn phải đoán tên món đồ chứ?",
    observe: "Cốc vàng có quai, máy đố “Tôi màu xanh, có quai”. Con sửa gì? Đạt khi con đổi xanh thành vàng, giữ chi tiết có quai và giấu tên cốc.",
    extra: {
      question: "Xe đỏ có hai bánh mỗi bên. Máy đố “Tôi màu đỏ, có hai bánh”. Con sửa gì?",
      correct: "🛞 Đổi hai bánh thành bốn bánh",
      other: "🎨 Đổi màu đỏ thành màu vàng",
      hint: "Con so từng lời tả với chiếc xe. Lời nào đã đúng?",
      why: "Mỗi bên hai bánh, cả xe có bốn bánh. Máy đã tả đúng màu đỏ."
    }
  },
  "2.1": {
    hint: "Nhìn từng hình trong cặp. Hình nào màu xanh? Máy sẽ gọi hình ấy là gì?",
    start: "Con vẽ bằng bút chì trước. Khi chưa tô màu, nét nào giúp bạn tìm lá?",
    check: "Con chỉ được nét giúp bạn nhận ra lá chưa? Máy nhìn màu sẽ nhầm ở đâu?",
    observe: "Máy thấy bánh xe là đoán ô tô. Con thử bằng gì? Đạt khi con nêu vật có bánh như xe đạp và dự đoán máy gọi nhầm.",
    extra: {
      question: "Máy nhận ra ba quả bóng tròn. Con thử bằng vật nào để xem máy có chỉ nhìn dáng tròn?",
      correct: "🍽️ Một chiếc đĩa tròn",
      other: "⚽ Một quả bóng tròn",
      hint: "Nếu máy cứ đoán “bóng”, lúc nào con biết máy nhầm?",
      why: "Đĩa cũng tròn. Nếu máy gọi đĩa là bóng, có thể máy chỉ để ý dáng tròn."
    }
  },
  "2.2": {
    hint: "Nếu chỉ nhờ kể “ngắn hơn”, làm sao máy biết con kịp đọc bao nhiêu?",
    start: "Con gõ một nhịp cho mỗi việc. Hai việc nào con có thể kể liền một hơi?",
    check: "Nhờ bạn giơ thêm một ngón sau mỗi câu. Đủ hai ngón chưa? Bạn có nghe đủ ba việc không?",
    observe: "Máy vẽ năm bông hoa đỏ. Con chỉ cần hai. Con nhờ lại thế nào? Đạt khi con yêu cầu đúng hai bông và giữ màu đỏ.",
    extra: {
      question: "Chuyện mèo dài quá. Thẻ của con chỉ đủ chỗ cho một câu. Con nhờ máy làm gì?",
      correct: "🐱 Kể gọn chuyện mèo trong một câu.",
      other: "🐶 Kể gọn chuyện chó trong một câu.",
      hint: "Trên thẻ sẽ có nhân vật nào? Con còn chỗ cho mấy câu?",
      why: "Cả hai cách đều vừa thẻ. Chỉ lời nhờ về mèo mới giữ đúng nhân vật."
    }
  },
  "2.3": {
    hint: "Con nhớ xem bạn đã đồng ý cho con làm gì với ảnh.",
    start: "Con gấp đôi giấy làm thiệp. Thử mở lời bằng cách nói con định dùng ảnh làm gì.",
    check: "Con đã vẽ đủ ba hình chưa? Khi bạn từ chối, con đã đáp lại bạn và cất ảnh chưa?",
    observe: "Con muốn dùng giọng hát của bạn trong phim lớp. Con hỏi ai trước? Đạt khi con xin phép bạn và người lớn, chờ cả hai đồng ý.",
    extra: {
      question: "Thiệp sinh nhật chưa gửi. Bạn đã đồng ý, giờ lại muốn gỡ ảnh. Con làm gì?",
      correct: "🎨 Gỡ ảnh, thay bằng tranh con vẽ",
      other: "🖼️ Giữ ảnh, che một góc bằng hoa",
      hint: "Lời nào cho con biết bạn muốn gì vào lúc này?",
      why: "Bạn có thể đổi ý. Dù che một góc, ảnh bạn vẫn còn trên thiệp."
    }
  },
  "2.4": {
    hint: "Con tìm chữ nào trên lịch trước khi dò sang tên môn học?",
    start: "Con gấp đôi tờ giấy. Mỗi nửa ghi một thứ. Con vẽ gì để nhớ môn học hôm ấy?",
    check: "Nhìn ô con chỉ, bạn đọc được đúng thứ và môn con vừa nói chứ?",
    observe: "Máy chỉ phòng 2. Cô vừa báo đổi sang phòng 5. Con đưa bạn đi đâu? Đạt khi con chọn phòng 5 và nhắc đến lời cô vừa báo.",
    extra: {
      question: "Lịch mới của câu lạc bộ ghi thứ năm học bơi. Máy nhắc hôm ấy học vẽ. Con soạn gì?",
      correct: "🏊 Đồ bơi theo lịch mới",
      other: "🎨 Bút màu theo lời máy",
      hint: "Đâu là thông báo mới nhất của câu lạc bộ?",
      why: "Câu lạc bộ xếp buổi bơi vào thứ năm. Máy có thể vẫn nhắc theo lịch cũ."
    }
  },
  "2.5": {
    hint: "Đọc lời mời của máy, bạn sẽ đến lớp nào, vào hôm nào?",
    start: "Con đọc lời mời đến chữ “lớp” thì dừng. Thử tìm từng phần phía sau trên lịch.",
    check: "Con che lịch rồi đọc thiệp. Bạn nói lại đúng môn và ngày trên lịch chưa?",
    observe: "Bảng ghi “Múa ở sân”. Máy viết “Múa ở lớp”. Con mời bạn thế nào? Đạt khi con nói một câu mời bạn xem múa ở sân.",
    extra: {
      question: "Lịch thư viện ghi “Thứ sáu đọc sách”. Máy in vé “Thứ năm đọc sách”. Con sửa gì?",
      correct: "📅 Đổi thứ năm thành thứ sáu",
      other: "🎨 Đổi đọc sách thành học vẽ",
      hint: "Những từ nào trên vé đã giống hệt trên lịch?",
      why: "Vé đã ghi đúng hoạt động đọc sách. Đổi ngày giúp bạn đến đúng buổi."
    }
  },
  "3.1": {
    hint: "Thử thay “một chiếc ô” bằng món đồ khác. Câu còn hợp lý không?",
    start: "Nghĩ đến một trò chơi ở sân và một việc có thể làm trong lớp.",
    check: "Em đã chỉ ra đâu là lời đoán, đâu là điều bạn kể chưa?",
    observe: "“Kết thúc câu ‘Tan học, Lan…’ theo hai cách nhé.” Em nêu hai khả năng và biết cần hỏi Lan để kiểm tra.",
    extra: {
      question: "Máy viết “Giờ trưa, Mây ăn cơm”. Muốn biết trưa nay Mây ăn gì, em làm thế nào?",
      correct: "Hỏi Mây về bữa trưa.",
      other: "Nhờ máy viết thêm một câu.",
      hint: "Ai đã ăn bữa trưa ấy?",
      why: "Mây có thể kể lại bữa ăn của mình. Máy chỉ có mấy chữ để đoán tiếp."
    }
  },
  "3.2": {
    hint: "Sau khi máy trả lời, em muốn tự làm bước nào?",
    start: "Dùng mỗi chấm thay cho một viên bi. Nhìn lại số viên trong một hàng.",
    check: "Hình của em có đủ 4 hàng không? Đếm chấm và tính nhân có ra cùng một số không?",
    observe: "“Ba đĩa, mỗi đĩa hai quả. Em muốn máy giúp đến đâu?” Em xin một gợi ý rồi tự tìm được sáu quả.",
    extra: {
      question: "Em bí khi chia 12 que thành 3 nhóm bằng nhau. Lời nhờ nào để em tự chia tiếp?",
      correct: "Chỉ mình cách đặt lượt que đầu tiên.",
      other: "Cho mình biết mỗi nhóm có mấy que.",
      hint: "Câu nào vẫn để em tự tìm số que trong nhóm?",
      why: "Em có thể đặt một que vào mỗi nhóm rồi tự làm tiếp đến khi hết que."
    }
  },
  "3.3": {
    hint: "Đọc riêng câu có chữ “ếch mẹ”.",
    start: "Bắt đầu bằng “Theo phiếu, ếch mẹ…”.",
    check: "Em có thể chỉ đúng những chữ trên phiếu giúp em sửa lời máy không?",
    observe: "“Cún ngủ cạnh ghế. Mèo nằm trên ghế. Máy nói cún ngủ trên ghế, em sửa thế nào?” Em chỉ được từ “cạnh”.",
    extra: {
      question: "Phiếu ghi “Chim sẻ tha cỏ. Sáo tha rơm.” Máy bảo sẻ tha rơm. Em sửa thế nào?",
      correct: "Chim sẻ tha cỏ.",
      other: "Chim sẻ tha cả cỏ và rơm.",
      hint: "Tìm việc làm của từng con chim.",
      why: "Phiếu gắn “tha cỏ” với sẻ. “Tha rơm” là việc của sáo."
    }
  },
  "3.4": {
    hint: "Nếu chỉ đọc lời chúc, người góp ý có cần biết nơi bạn ở không?",
    start: "Tưởng tượng em gửi thiệp cho Thỏ Nâu. Em muốn chúc Thỏ điều gì?",
    check: "Lời chúc của em có dùng tên tưởng tượng và bỏ hết địa chỉ thật chưa?",
    observe: "“Em muốn sửa lời mời trên một tấm vé có số điện thoại. Em chép phần nào?” Em chọn riêng lời mời, bỏ số điện thoại.",
    extra: {
      question: "Em muốn nhờ sửa câu cuối trong thư. Em đưa người lớn phần nào?",
      correct: "Câu cuối đã thay tên thật.",
      other: "Trang thư đã che mỗi chữ ký.",
      hint: "Xem lại những chỗ khác có thể ghi tên hoặc địa chỉ.",
      why: "Một câu đã thay tên đủ để sửa câu chữ và giúp giữ kín phần thư còn lại."
    }
  },
  "3.5": {
    hint: "Bạn cần thấy gì trước khi tìm tổng số hạt?",
    start: "Gấp đôi tờ giấy. Vẽ một túi ở mặt trước, để trống chỗ cho bạn vẽ tiếp.",
    check: "Bạn có thể thử giải trước khi nhìn thấy đáp số ở mặt sau không?",
    observe: "“Đổi thành bốn túi, mỗi túi ba hạt. Em sửa hai mặt thẻ thế nào?” Em giữ gợi ý ở mặt trước và kiểm tra được 12 hạt.",
    extra: {
      question: "Mặt trước thẻ có dòng “Cả 5 túi có 10 hạt”. Em sửa thế nào để bạn tự tìm đáp số?",
      correct: "Chuyển dòng đó sang mặt sau.",
      other: "Tô đậm số 10 ở mặt trước.",
      hint: "Khi mới cầm thẻ, bạn sẽ nhìn thấy gì?",
      why: "Bạn thử tính trước, sau đó lật thẻ để so kết quả."
    }
  },
  "4.1": {
    hint: "Lời nhờ nào giúp em biết một dòng có dài quá không?",
    start: "Nghĩ đến một việc em làm lúc mở vòi và một việc lúc dùng nước xong.",
    check: "Mỗi dòng có nhiều nhất sáu từ chưa? Bạn lớp 1 có biết cần làm gì không?",
    observe: "“Viết lời nhờ làm biển xếp hàng cho các bạn mới vào lớp 1.” Em nêu người đọc, việc cần làm và độ dài.",
    extra: {
      question: "Thư viện cần một dòng nhắc lớp 2 giữ yên lặng. Yêu cầu nào dễ kiểm tra độ dài hơn?",
      correct: "Viết một dòng tối đa năm từ cho lớp 2.",
      other: "Viết một dòng thật ngắn gọn cho lớp 2.",
      hint: "Hai bạn có thể hiểu “thật ngắn” khác nhau không?",
      why: "Khi biết giới hạn là năm từ, em có thể đếm và sửa ngay."
    }
  },
  "4.2": {
    hint: "Đặt hai lời nhắn cạnh nhau. Những chữ nào chỉ có trong lời của cô?",
    start: "Thử bắt đầu tin nhắn bằng giờ hẹn.",
    check: "Bạn có thể chuẩn bị và đến đúng hẹn chỉ với tin em vừa viết không?",
    observe: "“Lịch ghi 9 giờ ở phòng 3. Bản nhắc chỉ ghi 9 giờ. Bạn còn thiếu gì?” Em thêm đúng số phòng.",
    extra: {
      question: "Bản gốc ghi “Thứ Sáu đem kéo đầu tròn đến phòng Mĩ thuật.” Máy viết “Thứ Sáu mang kéo đến phòng Mĩ thuật.” Cần thêm gì?",
      correct: "Thêm “đầu tròn” sau chữ “kéo”.",
      other: "Thêm “buổi sáng” sau chữ “Thứ Sáu”.",
      hint: "Tìm chi tiết bản gốc đã nói rõ về đồ dùng.",
      why: "“Đầu tròn” giúp chọn đúng loại kéo. Bản gốc chưa cho biết buổi nào."
    }
  },
  "4.3": {
    hint: "Ở cặp ảnh nào, chỉ có cách nhìn chiếc xe thay đổi?",
    start: "Đặt cốc trên bàn. Nhìn miệng cốc từ trên xuống rồi cúi ngang tầm cốc.",
    check: "Em giữ nguyên chiếc cốc và ghi riêng lời đoán cho từng góc nhìn chưa?",
    observe: "“Muốn thử tác động của màu nền lên ảnh chiếc bút, em giữ nguyên gì?” Em giữ bút, góc nhìn và ánh sáng, chỉ đổi nền.",
    extra: {
      question: "Máy gọi nhầm quả bóng khi trời tối. Em thử cách nào để tìm hiểu ảnh hưởng của ánh sáng?",
      correct: "Chụp cùng quả bóng, cùng góc, lúc sáng và lúc tối.",
      other: "Chụp bóng trắng lúc sáng và bóng xanh lúc tối.",
      hint: "Nếu màu bóng cũng đổi, em sẽ giải thích kết quả thế nào?",
      why: "Giữ màu bóng và góc chụp giúp em xem riêng tác động của ánh sáng."
    }
  },
  "4.4": {
    hint: "Khi xem báo tường, ai cần được ghi tên dưới tranh?",
    start: "Đọc lại lời của cô Mai. Tìm ba thông tin để viết nhãn.",
    check: "Nếu chỉ nhìn nhãn, bạn có biết ai vẽ tranh và lớp được dùng tranh ở đâu không?",
    observe: "“Bạn Linh cho mượn tranh và muốn ghi biệt danh Mực. Em ghi gì?” Em tôn trọng cách người vẽ muốn được ghi tên.",
    extra: {
      question: "Bạn cho em dùng hình trong vở lớp. Em muốn đưa hình lên trang trường. Em làm gì trước?",
      correct: "Hỏi bạn có đồng ý cho đăng lên trang trường.",
      other: "Ghi tên bạn rồi đăng luôn lên trang trường.",
      hint: "Bạn đã đồng ý cho dùng hình ở đâu?",
      why: "Trang trường có người đọc khác với vở lớp. Em cần hỏi bạn về lần dùng mới."
    }
  },
  "4.5": {
    hint: "Nếu vòi vẫn nhỏ nước sau khi khóa, bạn đọc bảng cần biết làm gì?",
    start: "Chia tờ giấy thành hai dòng. Thử bắt đầu mỗi dòng bằng một từ chỉ việc cần làm.",
    check: "Bạn lớp 1 đọc xong có thể nói lại cả hai việc không? Em đã đếm từ ở từng dòng chưa?",
    observe: "“Bạn đã khóa vòi nhưng nước vẫn nhỏ. Chỉ dòng giúp bạn xử lý.” Em chỉ đúng lời nhắc báo cô và giải thích được.",
    extra: {
      question: "Bảng ghi “Dùng nước thật tiết kiệm. Nhớ khóa vòi sau khi dùng.” Em sửa dòng nào để vừa nhắc khóa vòi, vừa chỉ cách xử lý khi vòi rò?",
      correct: "Thay dòng đầu bằng “Vòi rò, báo cô nhé”.",
      other: "Thay dòng sau bằng “Vòi rò, báo cô nhé”.",
      hint: "Dòng nào đang nhắc một việc cụ thể có trong phiếu?",
      why: "Giữ dòng sau giúp bạn nhớ khóa vòi. Dòng mới nhắc bạn báo cô khi vòi rò."
    }
  },
  "5.1": {
    hint: "Chỉ biết tổng số sách, em có biết mỗi loại có bao nhiêu cuốn không?",
    start: "Xếp hai số trên phiếu theo thứ tự từ bé đến lớn. Tìm phần chênh lệch.",
    check: "Em đã ghi đúng tên loại sách, số cuốn chênh lệch và phiếu em dùng chưa?",
    observe: "“Phiếu ghi 9 bút chì và 6 bút mực. Máy bảo bút mực nhiều hơn. Em sửa thế nào?” Em dẫn phiếu và nêu chênh lệch ba chiếc.",
    extra: {
      question: "Hai đội nhặt được tổng cộng 40 chai. Máy viết “Mỗi đội nhặt 20 chai”. Cần thêm gì để kiểm tra?",
      correct: "Số chai từng đội đã nhặt.",
      other: "Tổng số bạn của hai đội.",
      hint: "Hai đội có thể nhặt 18 và 22 chai được không?",
      why: "Hai số khác nhau vẫn có thể cộng thành 40. Phải xem kết quả của từng đội."
    }
  },
  "5.2": {
    hint: "Câu nào khiến em phải nhìn lại hàng cây hoặc nhớ lại cảnh thật?",
    start: "Nhắm mắt một lát. Gió thổi qua, em thấy cành lá chuyển động ra sao?",
    check: "Bạn đọc câu mới có hình dung được điều em thấy không? Từ “đẹp” còn lặp lại không?",
    observe: "“Máy tả trống trường, em chỉ nghe tiếng chim. Em giữ âm thanh nào?” Em chọn tiếng chim và giải thích bằng điều đã nghe.",
    extra: {
      question: "Máy gợi ý “hoa phượng đỏ rực” nhưng em chỉ thấy lá non, cây chưa ra hoa. Em viết thế nào?",
      correct: "Tả một chùm lá non em nhìn thấy.",
      other: "Giữ màu hoa vì câu nghe sinh động.",
      hint: "Em có thể chỉ cho bạn chi tiết nào trên cây lúc này?",
      why: "Lá non là điều em quan sát được. Chi tiết máy thêm có thể thuộc một mùa khác."
    }
  },
  "5.3": {
    hint: "Ai có thể báo cho em biết lịch học của lớp đã thay đổi?",
    start: "Thử bắt đầu bằng “Cảm ơn bạn đã báo.” Rồi nói em định làm gì với tin này.",
    check: "Em đã nói sẽ chờ xác nhận rồi mới gửi tiếp chưa? Em sẽ cùng người lớn xem thông báo mới của trường bằng cách nào?",
    observe: "“Ảnh cổng trường đóng, bạn bảo chiều nay tan sớm. Em làm gì?” Em chờ xác nhận và cùng người lớn kiểm tra thông báo mới của trường.",
    replyFirst: true,
    extra: {
      question: "Ảnh đúng là chụp sáng nay. Trường vừa báo “Ngày mai, chỉ học sinh khối 1 nghỉ học”. Bạn nhờ em báo lớp 5 nghỉ. Em nhắn gì?",
      correct: "“Tin này chỉ dành cho khối 1. Mình chưa báo lớp 5 nghỉ nhé.”",
      other: "“Ảnh chụp sáng nay đấy. Lớp mình cũng được nghỉ nhé.”",
      hint: "Từ “chỉ” trong thông báo đi cùng tên khối nào?",
      why: "Thông báo giới hạn ở khối 1. Ngày chụp đúng cũng chưa đủ để đổi lịch của lớp 5."
    }
  },
  "5.4": {
    hint: "Khi máy nhận bản thu, trong đó có giọng của những ai?",
    start: "Thử một câu có cả “bàn” và “bạn”. Đổi dấu ở một tiếng rồi đọc lại cả câu.",
    check: "Em dùng câu tự nghĩ và chỉ được chỗ đổi dấu làm đổi nghĩa chưa?",
    observe: "“Câu mẫu bị lẫn tiếng bạn đọc địa chỉ. Em làm gì trước khi dùng?” Em bỏ bản thu ấy và làm lại với lời hư cấu.",
    extra: {
      question: "Muốn thử phụ đề cho lời kể của mình, em nghe thấy bạn đang nói chuyện ở phía sau. Em chọn bản nào?",
      correct: "Thu lại câu chuyện ở chỗ yên tĩnh.",
      other: "Giữ bản thu và đặt tên tệp mới.",
      hint: "Đổi tên tệp có làm giọng nói phía sau biến mất không?",
      why: "Thu lại ở chỗ yên tĩnh giúp tránh ghi lời riêng của người khác và giúp nghe rõ lời kể."
    }
  },
  "5.5": {
    hint: "Thử kiểm tra riêng tổng số cuốn và số cuốn mỗi loại.",
    start: "Chia giấy thành hai cột “Máy viết” và “Phiếu cho biết”. Đặt từng câu vào đúng hàng để so.",
    check: "Bạn đọc có thể tìm lại hai con số gốc và giải thích vì sao em sửa bản tin không?",
    observe: "“Phiếu mới ghi 20 cuốn truyện, 10 cuốn khoa học. Bản tin cũ còn đúng chỗ nào?” Em kiểm tra lại tổng, lời so sánh và nguồn.",
    extra: {
      question: "Một kệ khác có 14 cuốn truyện và 14 cuốn thơ. Máy viết “Có 28 cuốn, truyện nhiều hơn thơ”. Em sửa phần nào?",
      correct: "Giữ tổng số, sửa lời so sánh.",
      other: "Giữ lời so sánh, sửa tổng số.",
      hint: "Thử cộng hai số rồi đặt chúng cạnh nhau.",
      why: "14 cộng 14 bằng 28. Hai loại có số cuốn bằng nhau."
    }
  },
  "6.1": {
    hint: "Nếu bạn hỏi “Chữ nào trên phiếu cho em biết thế?”, em sẽ chỉ vào đâu?",
    start: "Chép lời AI ra nháp. Gạch dưới phần có trên phiếu. Khoanh phần còn lại.",
    check: "Che mặt sau rồi tự trả lời. Em chỉ được chữ nào làm bằng chứng? Câu hỏi thêm còn thiếu dữ kiện gì?",
    observe: "Nhãn ghi “mực xanh” có chứng minh lời AI “viết được 50 trang” không? Đạt khi em phân biệt màu mực với số trang viết được.",
    extra: {
      question: "Lịch ghi “Đội hát tập sau tiết ba ở phòng Nhạc”. Thẻ nào của AI có đủ dữ kiện để em trả lời?",
      correct: "Đội hát tập sau tiết học nào?",
      other: "Đội hát tập trong mấy tiết học?",
      hint: "Hai câu đều có chữ “tiết”. Mỗi câu muốn biết điều gì về buổi tập?",
      why: "“Sau tiết ba” cho biết lúc bắt đầu. Muốn tính số tiết tập, em cần biết cả lúc kết thúc."
    }
  },
  "6.2": {
    hint: "Tính tổng số phút còn lại của từng lịch. Lịch nào dùng đúng 15 phút?",
    start: "Vẽ một dải 15 ô, mỗi ô một phút. Chia dải thành ba phần. Thử tính xem em có bao lâu để tự trả lời mỗi thẻ.",
    check: "Cộng lại có đúng 15 phút không? Em có đủ thời gian tự trả lời cả ba thẻ rồi dò từng thẻ không?",
    observe: "AI chia 24 nhãn vở cho 5 tổ, mỗi tổ 5 nhãn. Em sửa thế nào? Đạt khi em phát hiện thiếu một nhãn và chia lại đủ 24.",
    extra: {
      question: "Nhóm có 9 phút. Ba bạn nói lần lượt rồi dành 2 phút hỏi đáp. Lịch nào AI xếp vừa khít?",
      correct: "Hai bạn nói 2 phút mỗi người, bạn còn lại 3 phút.",
      other: "Hai bạn nói 3 phút mỗi người, bạn còn lại 2 phút.",
      hint: "Sau khi để dành thời gian hỏi đáp, nhóm còn bao nhiêu phút để nói?",
      why: "Ba lượt nói dài 2 + 2 + 3 = 7 phút. Thêm 2 phút hỏi đáp là vừa đủ. Lịch kia cần 10 phút."
    }
  },
  "6.3": {
    hint: "Khi đi hết phần đã tô, đầu bút đang ở đâu so với lúc đầu?",
    start: "Ghi chữ A ở góc em chọn. Mỗi lần bút qua một cạnh, ghi độ dài cạnh ấy vào một ô.",
    check: "Em đã đi trọn một vòng chưa? Kiểm xem mỗi cạnh được tính đúng một lần và kết quả có đơn vị không.",
    observe: "Vé xe một lượt giá 15 nghìn, em hỏi gì khi AI tính cả đi lẫn về 15 nghìn? Đạt khi em hỏi đã tính mấy lượt.",
    extra: {
      question: "Truyện dài 24 trang. Sáng em đọc 8 trang, chiều đọc tiếp 6 trang. AI xác nhận 8 + 6 = 14. Hỏi gì để kiểm tra số trang chưa đọc?",
      correct: "14 là số trang đã đọc hay chưa đọc?",
      other: "14 có đúng bằng tổng 8 và 6 không?",
      hint: "Nếu đánh dấu trang 14 và trang 24, em cần đếm từ đâu đến đâu?",
      why: "14 là số trang đã đọc. Muốn tìm số trang còn lại, em cần dùng cả độ dài cuốn truyện."
    }
  },
  "6.4": {
    hint: "Che lần lượt từng chi tiết. Người đọc còn biết mình có thể cùng nhân vật làm gì không?",
    start: "Vẽ ba ô nhỏ. Ghi biệt danh em tự đặt ở ô đầu. Thử nghĩ xem một bạn mới gặp sẽ muốn hỏi gì.",
    check: "Hai câu có đủ ba chi tiết em tự nghĩ ra không? Em đã bỏ thông tin riêng của người thật và giải thích được lý do chưa?",
    observe: "Khi nhờ AI viết thiệp, em có cần nêu địa chỉ nhà người nhận không? Đạt khi em bỏ địa chỉ và nêu dịp chúc mừng.",
    extra: {
      question: "Em nhờ AI đặt tên đội chạy theo điều cả đội coi trọng. Em chọn chi tiết nào?",
      correct: "Cả đội muốn rèn tính bền bỉ.",
      other: "Cả đội hay tập gần nhà An.",
      hint: "Tên đội cần nói với khán giả điều gì về các bạn?",
      why: "Em có thể chọn tên gợi sự bền bỉ. Địa điểm tập lại tiết lộ một phần lịch đi lại của các bạn."
    }
  },
  "6.5": {
    hint: "Nếu AI đổi chỗ hai mặt sau, dựa vào chữ nào em có thể ghép lại cho đúng?",
    start: "Gấp đôi hai mảnh giấy. Ghi tên mỗi hiện tượng lên một mảnh. Đọc lại phiếu rồi chọn phần em muốn bạn nhớ.",
    check: "Che mặt sau rồi trả lời từng thẻ. Bằng chứng có khớp không? Em đã giữ đúng ý “có thể” và chỉ ra dữ kiện còn thiếu chưa?",
    observe: "Vé chỉ ghi “mở cổng lúc 18 giờ” có đủ để làm thẻ hỏi giờ diễn không? Đạt khi em phân biệt giờ vào cổng với giờ diễn.",
    extra: {
      question: "Nhật kí ghi “Thứ Hai gieo hạt. Thứ Năm thấy mầm”. Thẻ AI hỏi hạt bắt đầu nảy mầm ngày nào. Em ghi gì ở mặt sau?",
      correct: "Chỉ biết ngày thấy mầm, chưa rõ ngày mầm nhú.",
      other: "Mầm bắt đầu nhú đúng hôm em nhìn thấy mầm.",
      hint: "Từ lúc gieo đến lúc thấy mầm, người viết đã quan sát những lúc nào?",
      why: "Nhật kí ghi em thấy mầm vào thứ Năm. Mầm có thể đã nhú trước lúc em quan sát."
    }
  },
  "7.1": {
    hint: "Một bạn chỉ đọc câu em trích có biết mình được mang sách về nhà hay không?",
    start: "Chia tờ nháp làm hai. Một bên chép lời phiếu về cách đọc sách. Bên kia ghi điều AI khẳng định.",
    check: "Bạn khác có tìm lại được đúng dòng em trích không? Em đã tách điều phiếu nói khỏi điều còn bỏ ngỏ chưa?",
    observe: "AI gán câu thơ cho Lan nhưng bản chép không ký tên, em ghi gì? Đạt khi em ghi tác giả chưa được xác minh.",
    extra: {
      question: "Nhật kí đội bóng ghi “Mai có mặt ở sân”. AI kể “Mai vào sân thi đấu”. Em viết thế nào cho sát nhật kí?",
      correct: "Mai có mặt, chưa rõ có thi đấu.",
      other: "Mai có thi đấu, chưa rõ bao lâu.",
      hint: "Hai cách dùng chữ “sân” cho em biết gì về việc Mai đã làm?",
      why: "Mai có thể ngồi dự bị suốt trận. Muốn khẳng định Mai thi đấu, em cần bằng chứng về việc vào sân."
    }
  },
  "7.2": {
    hint: "Chỉ đọc tên công việc, em có biết người làm việc ấy là nam hay nữ không?",
    start: "Kẻ bốn hàng theo bốn việc. Chép cách gọi cũ vào một cột. Ở cột bên, thử kể lại từng việc.",
    check: "Mỗi thẻ có một việc cụ thể không? Nhận xét của em có dựa trên số đếm và chỉ nói về hai bộ thẻ không?",
    observe: "Nếu lớp trưởng trong ba truyện AI kể đều giỏi Toán, em thử lại thế nào? Đạt khi em giữ nguyên đề và ghi môn học từng lượt.",
    extra: {
      question: "Cả sáu tranh AI vẽ cho đề “Đường đến trường” đều có phố xá. Em có thể kết luận điều gì?",
      correct: "Sáu tranh này cùng lặp lại cảnh đường phố.",
      other: "AI đã học chủ yếu từ ảnh chụp đường phố.",
      hint: "Em đã xem bộ tranh nào? Em biết gì về những ảnh AI từng học?",
      why: "Em thấy cảnh phố trong cả sáu tranh. Từ đó em chưa biết AI từng học bao nhiêu ảnh phố và bao nhiêu ảnh làng."
    }
  },
  "7.3": {
    hint: "Nếu đang giả giọng dì, người gửi có thể tự tạo thêm những bằng chứng nào?",
    start: "Ghi điều em vừa nghe và điều gia đình biết từ trước. Chọn cách xưng hô rồi tập nói hai câu ngắn.",
    check: "Hai câu có nói rõ em chưa chuyển tiền không? Người lớn có thể kiểm tra mà không cần dùng số mới không?",
    observe: "Nghe giọng giống bố nhờ giao chìa khóa cho người lạ, em làm gì? Đạt khi em giữ chìa khóa và nhờ người lớn xác minh riêng.",
    extra: {
      question: "Hai nhóm cùng chia sẻ ảnh báo đổi sân tập. Cả hai ảnh đều từ một tài khoản. Em kiểm tra cách nào cho chắc?",
      correct: "Huấn luyện viên xác nhận khi em gặp trực tiếp.",
      other: "Đội trưởng nhận ra chữ ký trên ảnh được gửi.",
      hint: "Nếu ảnh ban đầu bị sửa, cách kiểm tra nào vẫn cho em biết sân tập thật?",
      why: "Cả hai nhóm có thể cùng xem một ảnh đã sửa. Huấn luyện viên biết địa điểm từ kế hoạch của đội."
    }
  },
  "7.4": {
    hint: "Ngoài số bạn chưa đọc xong, người nghe cần biết gì để cân nhắc đề nghị của em?",
    start: "Viết mỗi câu trên một dòng. Che dòng giữa rồi đọc hai dòng còn lại. Mở ra xem ví dụ giúp em hiểu thêm điều gì.",
    check: "Các con số còn đúng không? Em đã chỉ ra câu vừa sửa và giải thích vì sao đề nghị rõ hơn chưa?",
    observe: "Bài nói về tiết kiệm nước kết bằng lời mời trồng cây, em hỏi gì? Đạt khi em hỏi trồng cây giúp tiết kiệm nước ra sao.",
    extra: {
      question: "Bạn nói “Vườn trường giúp mình học tốt môn Khoa học”. Câu hỏi nào gợi được ví dụ về điều bạn học?",
      correct: "Bạn phát hiện điều gì khi theo dõi cây lớn?",
      other: "Bạn thích ngắm loại cây nào nhất trong vườn?",
      hint: "Thử đoán mỗi câu sẽ khiến bạn kể về kiến thức hay sở thích.",
      why: "Một phát hiện về cây có thể minh họa điều bạn học được. Tên cây yêu thích chưa cho thấy điều ấy."
    }
  },
  "7.5": {
    hint: "Bạn định đến theo bản tin. Em có thể dựa vào lịch để xác nhận khoảng giờ nào cho bạn?",
    start: "Kẻ hai hàng cho bài đăng và lịch có chữ ký. Điền ngày, giờ và người xác nhận. Để trống ô thiếu dữ kiện.",
    check: "Bạn đọc có tìm lại được lịch không? Bản tin đã ghi rõ giờ nào có trong lịch và giờ nào còn phải hỏi chưa?",
    observe: "Áp phích ghi “vào cửa tự do”, em kiểm tra lời AI “mọi trò chơi miễn phí” thế nào? Đạt khi em hỏi ban tổ chức về phí chơi.",
    extra: {
      question: "Tuần trước đội kịch tập ở hội trường. Lịch tuần này chỉ ghi “Tập lúc 15 giờ”. AI dùng lại địa điểm cũ. Em viết sao?",
      correct: "Tập lúc 15 giờ, địa điểm chờ xác nhận.",
      other: "Tập lúc 15 giờ ở hội trường như tuần trước.",
      hint: "Mỗi chi tiết em định đăng lấy từ lịch của tuần nào?",
      why: "Lịch mới xác nhận giờ tập. Nơi tập có thể đổi giữa hai tuần nên em cần hỏi lại."
    }
  },
  "8.1": {
    hint: "Nếu em vốn thích cách B, biết trước đâu là bản B có thể ảnh hưởng đến điểm ra sao?",
    start: "Viết hai lời nhờ cạnh nhau, các phần tương ứng ngang hàng. Thử đặt tiêu chí bằng câu hỏi có thể trả lời “có” hoặc “không”.",
    check: "Hai lời nhờ chỉ khác ở phần mẫu chưa? Sau khi che nhãn, em có chấm được cả độ sát ý gốc và độ dễ hiểu không?",
    observe: "Muốn thử tác dụng của nền trắng khi AI nhận dạng lá, em chụp thế nào? Đạt khi em chỉ đổi nền, giữ lá, góc chụp và ánh sáng.",
    extra: {
      question: "Em thử xem danh sách tên có giúp AI chép đúng tên bạn không. Lượt có danh sách lại dùng bản thu rõ hơn. Em sửa gì?",
      correct: "Dùng cùng bản thu, chỉ một lượt có danh sách.",
      other: "Giữ hai bản thu, chấm theo cùng danh sách tên.",
      hint: "Nếu AI chép tên đúng hơn ở lượt sau, còn điều gì có thể giải thích kết quả đó?",
      why: "Bản thu rõ hơn cũng có thể giúp AI chép đúng. Dùng cùng bản thu giúp em tách ảnh hưởng của danh sách."
    }
  },
  "8.2": {
    hint: "Nếu chuyển một lượt đọc đúng từ nhóm này sang nhóm kia, tổng số lượt đúng thay đổi thế nào?",
    start: "Vẽ hai hàng 10 ô. Ghi tên loại chữ rồi tô các ô đọc đúng. Dùng bút chì để thử cách tô khác.",
    check: "Hai lần thử có cùng số ô được tô không? Mỗi hàng còn đủ 10 ô không? Lần này hàng nào có nhiều lỗi hơn?",
    observe: "Hai tuyến xe có tổng cộng bốn chuyến trễ, tuyến nào hay trễ hơn? Đạt khi em hỏi số chuyến trễ và tổng chuyến từng tuyến.",
    extra: {
      question: "AI nhận đúng 8/10 vật trên nền sáng, 4/10 trên nền tối. Bản mới đạt 6/10 ở mỗi nhóm. Chỉ xem nền tối, em sẽ bỏ lỡ điều gì?",
      correct: "Số lần AI nhận đúng trên nền sáng giảm 2.",
      other: "Số lần AI nhận đúng tính cả bộ tăng 2.",
      hint: "So lần trước với lần sau trên từng nền rồi mới cộng hai nhóm.",
      why: "Nền tối tăng hai lượt đúng, nền sáng giảm hai. Cả bộ vẫn đúng 12/20."
    }
  },
  "8.3": {
    hint: "Nếu tra danh sách đoạt giải, bạn cùng trường có thể biết gì về người trả lời?",
    start: "Viết mỗi lượt chọn lên một mảnh giấy. Xếp các mảnh cùng màu thành chồng. Thử đặt tên hai cột.",
    check: "Tổng có đủ sáu lượt không? Bảng chỉ còn màu và số lượt chưa? Có màu nào chỉ một bạn chọn không?",
    observe: "Ảnh bài vẽ đã che tên nhưng còn mã học sinh, em xử lý thế nào? Đạt khi em bỏ mã và nêu ai có thể tra ra người vẽ.",
    extra: {
      question: "Đội nhạc chỉ có một bạn chơi đàn bầu. Khi nhờ AI tính tổng lượt vắng cả đội, em giữ kín số lần bạn ấy vắng bằng cách nào?",
      correct: "Cộng lượt vắng cả đội, bỏ cột nhạc cụ.",
      other: "Cộng theo nhạc cụ, thay tên bằng mã số.",
      hint: "Nếu một dòng chỉ ứng với một người, con số ở dòng đó nói về ai?",
      why: "Số lượt vắng của nhóm đàn bầu chính là số lần bạn ấy vắng. Tổng của cả đội đã đủ dùng."
    }
  },
  "8.4": {
    hint: "Thử làm theo từng dòng phụ đề. Khi bàn chải chạm răng, nước còn chảy không?",
    start: "Chọn một việc trong lớp có thể làm theo hai hướng ngược nhau. Chép câu hai lần rồi thay một từ ở dòng dưới.",
    check: "Che từ đã đánh dấu, hai dòng có giống hệt nhau không? Mở ra, em có diễn tả được hai hành động trái ngược không?",
    observe: "Nhóm ba bạn bị ảnh hưởng thế nào khi AI chép “ít nhất hai người” thành “đúng hai người”? Đạt khi em chỉ ra nhóm ba bị loại nhầm.",
    extra: {
      question: "Lời gốc “Không nộp bài hôm nay” bị AI chép thành “Nộp bài hôm nay”. Bản nào sửa đúng ý mà không tự đặt hạn mới?",
      correct: "Hôm nay không nộp bài.",
      other: "Để ngày mai nộp bài.",
      hint: "Nghe xong lời gốc, em biết chắc điều gì về ngày mai?",
      why: "Từ “không” làm đổi việc cần làm hôm nay. Lời gốc vẫn để ngỏ ngày nộp bài."
    }
  },
  "8.5": {
    hint: "Một chỗ bỏ trống khác một lời trái với phiếu gốc thế nào?",
    start: "Chép mỗi ý của phiếu vào một hàng. Thêm hai cột A và B. Ghi nguyên văn từng bản trước khi nhận xét.",
    check: "Em đã phân biệt chỗ sai với chỗ thiếu chưa? Bản cuối có đúng và đủ ngày, giờ, cách dùng sách không?",
    observe: "Nếu AI đổi “tối đa 5 phút” thành “phải đủ 5 phút”, em thử bằng tiết mục nào? Đạt khi em dùng tiết mục ngắn hơn để chứng minh lỗi.",
    extra: {
      question: "Thể lệ ghi “Mỗi bạn gửi một tranh, hạn chót thứ Năm”. AI viết “Mỗi bạn gửi tối đa hai tranh”. Em ghi lỗi nào?",
      correct: "Sai số tranh và bỏ sót hạn nộp.",
      other: "Bỏ sót số tranh và ghi sai hạn nộp.",
      hint: "Với từng ý trong thể lệ, em tìm được cụm nào tương ứng trong bản AI viết?",
      why: "“Tối đa hai” cho phép gửi nhiều hơn quy định. Hạn nộp bị bỏ hẳn khỏi bản tóm tắt."
    }
  },
  "9.1": {
    hint: "Nếu cuối ngày mới phát hiện cả hai lỗi, em còn khắc phục được hậu quả nào?",
    start: "Mỗi dòng ghi loại thư thật và nơi AI xếp thư. Đọc lại từ góc nhìn của người đang đợi thư.",
    check: "Em đã xét cả thư bị chặn nhầm và thư lọt qua chưa? Người nhận còn kịp làm gì sau khi em sửa lỗi?",
    observe: "Nếu AI gắn nhãn sao chép cho một bài, cần làm gì trước khi trừ điểm? Đạt khi em đề nghị xem bản nháp và nghe bạn giải thích.",
    extra: {
      question: "AI ghi sai màu áo của năm bạn và bỏ sót một bạn đi xe. Danh sách xe sắp chốt, ngày mai mới in áo. Em ưu tiên việc gì?",
      correct: "Kiểm tra và bổ sung chỗ cho bạn bị sót.",
      other: "Sửa màu áo cho cả năm bạn bị ghi nhầm.",
      hint: "Việc nào sẽ khó sửa hơn nếu nhóm chậm thêm một ngày?",
      why: "Bạn bị sót có thể mất chỗ trên xe. Nhóm còn kịp sửa màu áo trước khi in dù lỗi này ảnh hưởng nhiều bạn hơn."
    }
  },
  "9.2": {
    hint: "Bạn muốn đến đọc và bạn nhận chăm sóc góc đọc có cần biết cùng một điều trước tiên không?",
    start: "Ghi mỗi mục lên một mảnh giấy. Chọn người em muốn viết cho. Đổi vị trí hai mảnh rồi đọc theo thứ tự mới.",
    check: "Em chỉ ra được mục đã chuyển và lý do chưa? Lời ghi nhận có nói rõ em đã dùng gợi ý có sẵn trong đề không?",
    observe: "Em soạn câu đố rồi nhờ AI xếp theo độ khó, em ghi nhận ra sao? Đạt khi em nêu đúng người soạn và phần sắp xếp của AI.",
    extra: {
      question: "Đề cho AI gợi tên áp phích. Nhóm tự vẽ rồi ghép hai tên AI gợi thành tên mới. Em ghi nhận thế nào?",
      correct: "AI gợi tên, nhóm ghép lại và tự vẽ.",
      other: "AI đặt tên cuối, nhóm chọn và tự vẽ.",
      hint: "Tên in trên áp phích có trùng nguyên một tên AI gợi không?",
      why: "Nhóm đã tạo tên mới từ hai gợi ý. Từ “chọn” bỏ qua phần chỉnh sửa của nhóm."
    }
  },
  "9.3": {
    hint: "Ngay cả khi đúng giọng cô, làm sao em biết lời báo đổi phòng dành cho ca thi của mình?",
    start: "Kẻ hai hàng cho lịch và đoạn phim. Ghi lớp, ca thi và phòng vào từng hàng. Đánh dấu ô thiếu thông tin hoặc mâu thuẫn.",
    check: "Lời nhắn đủ lớp, môn, buổi thi và hai phòng chưa? Khi báo lớp, em dẫn được nguồn và thời điểm cập nhật không?",
    observe: "Khi nhiều đội chia sẻ bản thu báo hoãn trận chung kết, em kiểm tra ở đâu? Đạt khi em tìm thông báo đúng trận từ ban tổ chức.",
    extra: {
      question: "Sáng nay nhóm gửi lại ảnh lịch xe tuần trước ghi cổng Đông. Tối qua trường báo tuần này đón ở cổng Tây. Em chọn điểm đón nào?",
      correct: "Cổng Tây theo lịch áp dụng tuần này.",
      other: "Cổng Đông theo ảnh vừa gửi sáng nay.",
      hint: "Thời điểm em nhận ảnh và thời gian lịch có hiệu lực khác nhau thế nào?",
      why: "Ảnh đến sau nhưng ghi lịch tuần trước. Thông báo tối qua của trường áp dụng cho chuyến tuần này."
    }
  },
  "9.4": {
    hint: "Dòng nào cho biết điều đang xảy ra với riêng bạn ấy? Dòng đó cho biết đến đâu?",
    start: "Chia mỗi dòng sổ tay thành hai ô “Đã biết” và “Cần biết thêm”. Điền dữ kiện vào ô đầu trước khi nhận xét lời AI.",
    check: "Em đã tách nghĩa của từ khỏi suy đoán về bạn chưa? Em có nêu được người lớn đáng tin cậy có thể hỗ trợ bạn không?",
    observe: "Chỉ biết nội quy, AI có thể kết luận Mai đi học muộn không? Đạt khi em yêu cầu giờ Mai đến và giờ vào lớp.",
    extra: {
      question: "AI đọc câu “Khi mưa, sân có thể ướt”. Thấy ảnh sân ướt, AI khẳng định vừa mưa. Em nhận xét thế nào?",
      correct: "Cần thêm dữ kiện vì sân có thể vừa được rửa.",
      other: "Đủ căn cứ vì sân ướt đúng như câu đã nêu.",
      hint: "Bức ảnh cho em biết gì về những việc diễn ra trước lúc chụp?",
      why: "Mưa và việc rửa sân đều có thể để lại cùng một dấu hiệu. Ảnh chỉ ghi được mặt sân lúc chụp."
    }
  },
  "9.5": {
    hint: "Ai có thể xác nhận số cây? Người ấy có thể quyết định luôn việc dùng ảnh không?",
    start: "Kẻ ba cột “Việc”, “Người làm”, “Căn cứ để duyệt”. Điền từng hàng từ lúc có dàn bài đến khi treo báo.",
    check: "Giả sử số cây đã khớp nhưng Bình chưa trả lời. Theo quy ước, ai được dừng đăng? Nhóm còn thiếu bằng chứng nào?",
    observe: "Nếu AI ghi nhầm tên diễn viên trên áp phích, ai được dừng in? Đạt khi em chỉ định người dừng và yêu cầu so với danh sách diễn viên.",
    extra: {
      question: "Tác giả cho nhóm phát nhạc trong buổi sinh hoạt. Nhóm muốn đưa bản thu có nhạc lên trang trường. Em chọn cách nào?",
      correct: "Xin phép đăng nhạc lên trang hoặc bỏ phần nhạc.",
      other: "Giữ phần nhạc và ghi tên tác giả ở cuối bản thu.",
      hint: "Tác giả đồng ý cho dùng nhạc ở đâu? Lần này ai có thể nghe?",
      why: "Tác giả mới đồng ý cho phát trong buổi sinh hoạt. Ghi tên tác giả chưa cho biết họ có cho đăng bản thu hay không."
    }
  },
  "10.1": {
    hint: "Nếu AI chỉ dựa vào tên vật để đoán chất liệu, cặp thẻ nào sẽ làm lộ lỗi đó?",
    start: "Em phác một thẻ với ba dòng ghi tên vật, chất liệu thân và bộ phận đi kèm.",
    check: "Có thẻ thử nào từng được dùng để sửa yêu cầu, dù dưới tên khác không? Bộ thử có cả hai nhãn chưa?",
    observe: "Muốn thử AI với giọng mới, em chia bản thu thế nào? Đạt khi em giữ toàn bộ bản thu của mỗi người trong cùng một bộ.",
    extra: {
      question: "Em xem lỗi trên 8 ảnh thử rồi sửa yêu cầu nhận dạng cây cho AI. Em dùng bộ nào để đo lại khả năng nhận ra các loài ấy?",
      correct: "8 ảnh cây khác cùng loài, đã kiểm tra tên",
      other: "8 ảnh vừa xem, đã đảo thứ tự và che tên",
      hint: "Những ảnh nào đã ảnh hưởng đến lần sửa cuối?",
      why: "Lỗi trên ảnh cũ đã giúp em chỉnh yêu cầu. Ảnh cây khác cùng loài cho em một lượt thử độc lập."
    }
  },
  "10.2": {
    hint: "Nếu một tin chưa bị gắn nhãn hóa ra là rác, ô nào trên hình phải đổi?",
    start: "Em viết chú thích “Mỗi ô ứng với…”. Bên cạnh hình, ghi nhóm tin chưa có ô đại diện.",
    check: "Cả hai khả năng có khớp với 7 lần báo đúng và 3 lần báo nhầm không? Em cần xem thêm tin nào để phân biệt?",
    observe: "AI tìm được 6 trong 8 lỗi chính tả. Có mấy lần báo nhầm? Đạt khi em chỉ ra cần biết tổng số chỗ AI đánh dấu.",
    extra: {
      question: "AI khoanh 8 quả cam nghi bị dập. Khi kiểm tra, em thấy AI khoanh nhầm 2 quả. Trong số đã khoanh, bao nhiêu phần trăm thực sự bị dập?",
      correct: "6/8 = 75%",
      other: "2/8 = 25%",
      hint: "Một quả cam lành trong vòng khoanh được tính vào nhóm nào?",
      why: "Trong 8 quả đã khoanh có 8 − 2 = 6 quả bị dập. AI khoanh đúng 6/8, tức 75%."
    }
  },
  "10.3": {
    hint: "Một bạn định nộp sáng ngày 8. Đọc bản gốc và tin của AI, bạn ấy có thể quyết định khác nhau thế nào?",
    start: "Em tách lời AI thành hai ý. Dưới mỗi ý, chừa chỗ chép những chữ trên phiếu làm bằng chứng.",
    check: "Tin mới có giữ đúng hạn không? Bạn đọc biết cần hỏi thêm gì về phí chưa?",
    observe: "Vé ghi “gồm bữa trưa”. AI nói có cả nước uống. Em sửa thế nào? Đạt khi em giữ bữa trưa và ghi rõ vé chưa nói đến nước uống.",
    extra: {
      question: "Thể lệ ghi “Nhận tranh có chiều rộng dưới 50 cm”. Với bức rộng đúng 50 cm, em duyệt lời tư vấn nào?",
      correct: "Bức tranh chưa đạt điều kiện về chiều rộng",
      other: "Bức tranh vừa đủ điều kiện về chiều rộng",
      hint: "Nếu đổi “dưới” thành “không quá”, kết quả có khác đi không?",
      why: "“Dưới 50 cm” đòi hỏi chiều rộng nhỏ hơn 50 cm. Bức rộng đúng 50 cm nằm ngoài giới hạn ấy."
    }
  },
  "10.4": {
    hint: "Một bạn mượn truyện ở cả hai buổi. Cột truyện sẽ tăng mấy lượt vì bạn ấy?",
    start: "Em ghi ba thể loại theo thứ tự đề bài. Chừa ô cho từng buổi và cả ngày. Khi vẽ, em có thể dùng một ô vuông cho hai lượt.",
    check: "Tổng đọc từ hình có bằng tổng hai buổi không? Bảng gửi đi còn cho biết ai mượn sách gì không?",
    observe: "AI cần tính điểm trung bình lớp, mỗi bạn một bài. Em gửi gì? Đạt khi em nêu tổng điểm, số bài và giải thích vì sao bỏ được tên.",
    extra: {
      question: "Bến xe cần biểu đồ số lượt xuất bến mỗi tháng trong năm. Một xe có thể chạy nhiều chuyến. Em gửi bảng nào cho AI?",
      correct: "Tên tháng và tổng số lượt xuất bến",
      other: "Tên tháng và tổng số xe từng chạy",
      hint: "Khi cùng một xe chạy chuyến thứ hai, đại lượng nào tăng?",
      why: "Mỗi chuyến làm tăng số lượt xuất bến. Đếm xe sẽ gộp nhiều chuyến của cùng một xe thành một."
    }
  },
  "10.5": {
    hint: "Nếu AI xếp pin vào rác thường, người trực có thể dựa vào chi tiết nào ngoài nhãn AI gắn để phát hiện lỗi?",
    start: "Em kẻ hai cột “Nơi cần chuyển đến” và “Nơi AI chỉ”. Điền từng vật bị xếp nhầm rồi so hai cột.",
    check: "Thử lại với hai lỗi cũ, người trực có nhận được thẻ cần ưu tiên không? Hai thẻ mới có đủ chi tiết để chấm không?",
    observe: "AI đọc giá 18 nghìn thành 81 nghìn hoặc 19 nghìn. Em sửa lỗi nào trước? Đạt khi em so hai mức chênh 63 nghìn và 1 nghìn.",
    extra: {
      question: "Hai bộ lọc thư đều đúng 9/10. A ẩn thư duy nhất báo hạn đăng ký. B để lọt một quảng cáo. Để giảm nguy cơ lỡ hạn, em ưu tiên sửa thế nào?",
      correct: "Ưu tiên sửa A vì thư cần đọc bị ẩn",
      other: "Xếp ngang nhau vì mỗi bộ sai một lần",
      hint: "Sau mỗi lỗi, người nhận còn thấy thông tin nào để kịp đăng ký?",
      why: "A có thể khiến người nhận lỡ hạn. Với B, họ phải đọc thêm quảng cáo nhưng vẫn thấy thư báo hạn."
    }
  },
  "11.1": {
    hint: "Nếu chỉ tìm cụm “trả sách”, vì sao AI có thể chọn nhầm dù chép đúng từng chữ?",
    start: "Em vẽ trục thời gian, đánh dấu ngày B thay A. Đặt hai tháng cần tra lên trục.",
    check: "Dựa vào mốc và mã em ghi, bạn khác có tìm lại được đúng câu trích cho từng tháng không?",
    observe: "Hai chi nhánh bán cùng món với giá khác nhau. AI trích đúng ngày đã đủ chưa? Đạt khi em đối chiếu thêm chi nhánh với bảng giá tương ứng.",
    extra: {
      question: "Nhà thi đấu đăng lịch hè tháng 4, áp dụng từ 1/6. Lịch cũ còn hiệu lực hết 31/5. AI cần tra giờ mở cửa ngày 20/5 theo lịch nào?",
      correct: "Lịch cũ còn hiệu lực ngày 20/5",
      other: "Lịch hè đã công bố từ tháng 4",
      hint: "Ngày cần tra nằm ở đâu so với ngày công bố và ngày đổi lịch?",
      why: "Ngày 20/5 vẫn thuộc thời gian áp dụng lịch cũ. Đến 1/6, giờ mở cửa mới chuyển theo lịch hè."
    }
  },
  "11.2": {
    hint: "Nếu một nhóm đọc trong phòng ồn hơn, em sẽ gặp khó khăn gì khi giải thích chênh lệch?",
    start: "Em kẻ hai cột A và B. Ghi mỗi người đọc gì, ở đâu, thu bằng thiết bị nào. Phác lời mời tham gia.",
    check: "Hai nhóm có cùng số người, số từ và điều kiện thu chưa? Mỗi bạn có biết cách từ chối, rút bản thu và ngày xóa không?",
    observe: "AI bỏ sót 4 biển báo ban ngày và 5 ban đêm. Muốn so tỉ lệ, em hỏi gì? Đạt khi em hỏi tổng số biển trong từng điều kiện.",
    extra: {
      question: "AI đọc phiếu và bỏ sót 3 trong 30 ô đã tô trên giấy trắng, 2 trong 10 ô trên giấy màu. Nếu ưu tiên tỉ lệ sót cao, em kiểm tra loại nào trước?",
      correct: "Giấy màu, bị sót 2 trong 10 ô",
      other: "Giấy trắng, bị sót 3 trong 30 ô",
      hint: "Quy về 100 ô đã tô, phần bị bỏ qua của mỗi loại chiếm bao nhiêu ô?",
      why: "Trong mẫu này, giấy màu bị sót 2/10 = 20%, giấy trắng bị sót 3/30 = 10%. Chưa rõ màu giấy có ảnh hưởng không."
    }
  },
  "11.3": {
    hint: "Nếu cả 6 bạn có điểm đầu cao hơn cùng vào một nhóm, điều gì dễ bị nhầm với tác dụng của AI?",
    start: "Em vẽ 12 thẻ điểm, mỗi thẻ ứng với một bạn. Xếp thành hai cột. Ghi thời lượng ôn và cách kiểm tra cho từng nhóm.",
    check: "Hai nhóm có cùng số bạn ở từng mức điểm đầu, cùng thời gian ôn và cùng đề chưa? Yếu tố còn lại có thể làm lệch kết quả thế nào?",
    observe: "Vườn dùng AI hẹn giờ tưới có cây cao hơn. Em hỏi gì? Đạt khi em nêu chiều cao ban đầu hoặc lượng nắng và giải thích ảnh hưởng.",
    extra: {
      question: "Mỗi đội ném bóng 10 lần mỗi lượt. Đội X tập theo gợi ý AI, từ 7 lên 8 quả trúng. Đội Y tự tập, từ 5 lên 6. Em so mức tiến bộ ra sao?",
      correct: "Hai đội tiến bộ như nhau vì cùng tăng một quả",
      other: "X tiến bộ hơn vì lượt cuối trúng nhiều hơn Y",
      hint: "Mỗi đội thay đổi thế nào so với chính mình ở lượt đầu?",
      why: "X tăng 8 − 7 = 1 quả, Y tăng 6 − 5 = 1 quả. Khoảng cách hai quả ở lượt cuối đã có từ đầu."
    }
  },
  "11.4": {
    hint: "Nếu ba công cụ cùng dựa vào một dấu hiệu, ba lần báo nghi vấn cho em thêm bằng chứng gì về tác giả?",
    start: "Đặt mình vào vị trí người nhận thông báo. Em viết tiếp “Em muốn biết…” và “Em có thể gửi… cho…”.",
    check: "Nếu giáo viên giữ nguyên nhận định, bạn có thể nhờ ai khác xét lại? Hồ sơ được giữ kín và xóa vào lúc nào?",
    observe: "AI loại hồ sơ câu lạc bộ vì thiếu ảnh. Em yêu cầu gì? Đạt khi em nêu cách gửi bằng chứng và người có quyền sửa kết quả.",
    extra: {
      question: "AI báo hai tranh dự thi giống nhau. Cả hai bạn đều còn bản phác. Trước khi quyết định loại tranh, ban tổ chức nên làm gì?",
      correct: "Xem riêng từng bản phác và nghe hai bạn giải thích",
      other: "So ảnh thêm hai lần rồi lấy mức giống nhau trung bình",
      hint: "Em cần biết các bước sáng tác hay mức độ giống nhau giữa hai tranh?",
      why: "Điểm giống nhau chỉ mô tả hai ảnh. Bản phác và lời kể riêng giúp kiểm tra quá trình sáng tác của từng bạn."
    }
  },
  "11.5": {
    hint: "Cả hai bản đều có điều 2. Chỉ nhìn số điều, người đọc có biết AI dựa vào bản nào không?",
    start: "Thử hỏi về hạn mượn vào tháng 3/2026, tháng 3 chưa rõ năm và tháng 3/2025. Khoanh mốc thời gian trong mỗi câu.",
    check: "Khi đổi năm, đáp án có theo đúng bản áp dụng không? Nếu chưa rõ năm, lời đáp có giúp bạn bổ sung dữ kiện cần thiết không?",
    observe: "AI báo sai giải thưởng. Em xử lý thế nào? Đạt khi em đối chiếu thể lệ, nêu lúc dừng trả lời và người nhận phản ánh.",
    extra: {
      question: "Vé tập cho phép đổi buổi một lần. Khách muốn biết được lùi tối đa mấy ngày. Em duyệt lời nào?",
      correct: "Chưa rõ, vé chỉ nêu số lần đổi",
      other: "Một ngày, vì vé cho đổi một lần",
      hint: "Con số trên vé đếm lần thực hiện hay đo khoảng thời gian?",
      why: "Vé chỉ cho biết khách được đổi mấy lần. Muốn biết được lùi bao lâu, cần hỏi thêm về giới hạn ngày đổi."
    }
  },
  "12.1": {
    hint: "Nếu coi mọi câu “chưa rõ” là sai, bên nào có thể được lợi nhờ đoán?",
    start: "Em dành một dòng cho mỗi câu hỏi. Ghi đáp án chuẩn và căn cứ từ T1 trước khi chấm hai bên. Ghi thời gian cả lượt ở cuối bảng.",
    check: "Bảng có chỉ ra mục nào T1 chưa đề cập không? Nếu chỉ xem số câu đúng, em bỏ qua hậu quả nào?",
    observe: "So tốc độ chép lời của AI và người gõ, em đo thế nào? Đạt khi em dùng cùng bản thu, cùng mốc bắt đầu và kết thúc.",
    extra: {
      question: "AI tra lịch xe đúng 18/25 câu. Bảng tra đúng 12/15 câu khác. Trước khi thay bảng tra, em làm gì?",
      correct: "Chấm hai bên trên cùng một bộ câu về lịch xe",
      other: "Chọn bảng tra vì có tỉ lệ đúng cao hơn AI",
      hint: "Ngoài số câu, hai lượt thử còn có thể khác nhau ở điểm nào?",
      why: "Bảng tra đúng 80%, AI đúng 72%. Chênh lệch có thể do độ khó của đề. Cần thử lại với cùng câu hỏi và cách chấm."
    }
  },
  "12.2": {
    hint: "Nếu AI hiểu “từ” thành “trên”, hồ sơ nào sẽ đổi kết quả?",
    start: "Em viết một câu hỏi về điều kiện điểm, chừa chỗ điền ngày nộp. Dưới mỗi ngày, ghi mốc điểm cần đối chiếu.",
    check: "Bộ thử có phát hiện cả lỗi dùng mốc cũ lẫn lỗi hiểu sai chữ “từ” không? Kết luận có vượt quá điều kiện điểm không?",
    observe: "Căng tin vừa bỏ món mì. Em kiểm tra AI thế nào? Đạt khi em hỏi về món mì trước và sau ngày đổi, nêu hai đáp án.",
    extra: {
      question: "Quầy gửi đồ đổi từ “nhận kiện dưới 5 kg” sang “nhận kiện không quá 5 kg”. Kiện nào giúp em biết AI đã áp dụng đúng thay đổi?",
      correct: "Kiện nặng 5,0 kg",
      other: "Kiện nặng 4,9 kg",
      hint: "Áp hai quy định cho cùng một kiện. Khi nào hai kết quả khác nhau?",
      why: "Kiện 5 kg bị loại theo quy định cũ và được nhận theo quy định mới. Kiện 4,9 kg được nhận cả hai lần."
    }
  },
  "12.3": {
    hint: "Sau khi chấm, nếu bỏ toàn văn câu hỏi, em còn tính được kết quả từ những gì?",
    start: "Em đặt một câu hỏi giả về hạn nộp lớp 10. Vẽ mũi tên mỗi lần thông tin được chuyển đi. Ghi nội dung chuyển trên mũi tên.",
    check: "Em tính được tỉ lệ đúng từ phần đã giữ chưa? Thử bỏ từng mục để tìm dữ liệu thừa. Bản sao nào còn thiếu ngày xóa?",
    observe: "Muốn biết giờ cao điểm của máy bán vé, em lưu gì? Đạt khi em chọn giờ và số lượt, bỏ thông tin người mua.",
    extra: {
      question: "Cần so thời gian phản hồi trung bình của hai giọng đọc AI. Mỗi lượt có một mã ngẫu nhiên. Em ghi gì sau mỗi lượt?",
      correct: "Tên giọng đọc và thời gian phản hồi",
      other: "Mã số của lượt và thời gian phản hồi",
      hint: "Khi tính trung bình, em dựa vào đâu để gom các lượt cùng nhóm?",
      why: "Tên giọng giúp gom các thời lượng vào đúng nhóm. Mã ngẫu nhiên không cho biết giọng nào đã được dùng."
    }
  },
  "12.4": {
    hint: "Một bạn hỏi ngày cuối, bạn khác hỏi ngày mình định nộp còn kịp không. AI có thể sai ở đâu khi đổi cách hỏi?",
    start: "Em phác lời nhắn để người đọc biết chi tiết nào cần sửa và cần làm gì ngay. Chừa ô cho người duyệt ghi kết quả thử.",
    check: "Tin có ngày sai, ngày đúng, mã T2 và nơi liên hệ chưa? Muốn mở lại, AI có phải đáp đúng cả câu cũ và một cách hỏi khác không?",
    observe: "AI xếp hai lớp trùng phòng. Em bàn giao cho ai, kiểm tra gì? Đạt khi em giao người xếp lịch rà phòng của cả hai lớp trong cùng tiết.",
    extra: {
      question: "Nhà ga vừa sửa giờ tàu trên bảng điện tử từ 9 giờ thành 8 giờ. Chưa ai hỏi lại AI. Em cho mở phần tra giờ tàu khi nào?",
      correct: "Khi đã hỏi lại và AI trả đúng giờ mới",
      other: "Khi giờ mới đã hiện trên bảng điện tử",
      hint: "Khách hỏi qua AI sẽ thấy thông tin ở khâu nào?",
      why: "Bảng đã đổi nhưng AI có thể vẫn dùng lịch cũ. Cần hỏi lại để xác nhận khách sẽ nhận được giờ khởi hành đúng."
    }
  },
  "12.5": {
    hint: "Biết số câu sai của mỗi bên, em đã biết họ sai ở đâu và lỗi bên nào nặng hơn chưa?",
    start: "Em kẻ hai hàng cho hai cách tư vấn. Ghi số đúng, số sai và hậu quả đã biết. Đánh dấu ô còn thiếu bằng chứng.",
    check: "Nếu có phản ánh sai hạn, ai nhận và khi nào phải dừng? Phiếu đã ghi rõ cần báo sửa cho ai và thử gì để mở lại chưa?",
    observe: "AI mới thử với 20 đơn hàng nội thành. Em mở cho ngoại thành chưa? Đạt khi em yêu cầu thử đơn hàng ngoại thành và nêu tiêu chí duyệt.",
    extra: {
      question: "Trường sẽ dừng mục tra phòng thi khi xác minh AI báo sai phòng dù chỉ một lần. AI đúng 99/100 lượt. Cán bộ xác nhận lượt còn lại sai phòng. Em quyết định gì?",
      correct: "Dừng tra phòng và chuyển cán bộ trực xử lý",
      other: "Tiếp tục tra phòng và rà lại sau buổi thi",
      hint: "Quy tắc dùng tỉ lệ đúng hay số lỗi đã xác minh để quyết định?",
      why: "Một lần báo sai phòng đã chạm ngưỡng dừng. Dù AI đúng 99%, một thí sinh vẫn có nguy cơ đến nhầm phòng."
    }
  },
  "workshop.thiet-ke-giao-dien": {
    hint: "Đọc nhãn nút đầu. Bạn đã sẵn sàng hẹn đổi chưa?",
    start: "Trước khi gõ, viết ra hai việc người đọc sẽ làm theo thứ tự.",
    check: "Cả hai lượt thử có hiện đúng tên sách và giờ hẹn trên phiếu không?",
    extra: {
      question: "Nút trong trang chi tiết đưa bạn về danh sách mà chưa hẹn. Nên ghi gì?",
      correct: "Quay lại danh sách",
      other: "Hủy cuộc hẹn này",
      hint: "Bạn đã có cuộc hẹn nào để hủy chưa?",
      why: "“Quay lại danh sách” mô tả đúng nơi bạn sẽ đến và tránh làm bạn tưởng đã đặt hẹn."
    }
  },
  "workshop.viet-bao-truong": {
    hint: "Đọc từ đi ngay sau mỗi con số. Sổ đang đếm gì?",
    start: "Chọn một chi tiết ở bàn Nhận sách để mở bài. Tiếp đó kể cách An tìm được cuốn sách.",
    check: "Em đã phân biệt số cuốn với số lượt và so từng chữ trong câu trích của An chưa?",
    extra: {
      question: "Sổ ghi 12 lượt mượn của 9 bạn. Dòng nào có thể đăng?",
      correct: "9 bạn thực hiện 12 lượt mượn.",
      other: "12 bạn cùng mượn tổng cộng 9 cuốn.",
      hint: "Có bạn nào được phép mượn nhiều lần không?",
      why: "Một bạn có thể mượn nhiều lần. Sổ này đếm người và lượt, chưa cho biết số cuốn."
    }
  },
  "workshop.lam-infographic": {
    hint: "Người đến đổi nhận được phiếu ở bàn nào?",
    start: "Viết tên hai bàn lên giấy. Vẽ một phiếu nhỏ và thử đưa phiếu qua từng bước.",
    check: "Bạn có biết điều kiện để lấy phiếu, nơi lấy và lúc cần nộp phiếu không?",
    extra: {
      question: "Một bạn mang hai cuốn nhưng chỉ một cuốn đủ trang và sạch. Sơ đồ nên dẫn bạn đến kết quả nào?",
      correct: "Nhận một phiếu đổi sách.",
      other: "Nhận hai phiếu đổi sách.",
      hint: "Cuốn nào qua được bước kiểm tra?",
      why: "Người trực phát một phiếu cho mỗi cuốn đạt yêu cầu. Ở đây chỉ có một cuốn đạt."
    }
  },
  "workshop.chatgpt": {
    hint: "Nếu đi nửa vòng từ một góc đến góc đối diện, em đi qua những cạnh nào?",
    start: "Đánh dấu phần dài hơn trên đoạn dài. Che phần đó đi và so hai đoạn còn lại.",
    check: "Khi ghép hai cạnh dài và hai cạnh rộng, em có được 24 m không? Hai cạnh kề chênh nhau đúng 2 m chưa?",
    extra: {
      question: "Một sân hình chữ nhật có chu vi 28 m. Máy bảo tổng một chiều dài và một chiều rộng là 28 m. Em sửa thành bao nhiêu?",
      correct: "14 m",
      other: "7 m",
      hint: "Trong một vòng quanh sân có mấy cặp cạnh dài và rộng?",
      why: "Có hai cặp như nhau. Một cặp dài 28 chia 2, bằng 14 m."
    }
  },
  "workshop.gemini": {
    hint: "Thử đọc từng cột cùng tên vườn trước khi cộng.",
    start: "Kẻ hai cột “Vườn” và “Số cây”. Che bảng máy viết rồi tự điền từng hàng.",
    check: "Em đã so từng hàng với biểu đồ và ghi đơn vị cho phần chênh lệch chưa?",
    extra: {
      question: "Biểu đồ ghi A trồng 9 cây, B trồng 6 cây. Bảng của máy ghi A 6, B 9. Tổng vẫn là 15. Em sửa gì?",
      correct: "Đổi lại số cây của A và B.",
      other: "Giữ bảng vì tổng vẫn đúng.",
      hint: "Mỗi số thuộc về nhóm nào?",
      why: "Đổi chỗ hai số vẫn giữ được tổng nhưng làm sai tên nhóm trồng nhiều cây hơn."
    }
  },
  "workshop.notebooklm": {
    hint: "Tìm đúng dòng nói về cách dùng sách trong mỗi phiếu.",
    start: "Chọn một việc bạn cần biết khi bước vào thư viện và một việc trước khi ra về.",
    check: "Bạn có thể tìm lại từng đáp án trên đúng phiếu và giải thích vì sao câu còn lại thiếu dữ kiện không?",
    extra: {
      question: "Phiếu chỉ ghi “Mỗi bàn có bốn chỗ”. Thẻ hỏi “Thư viện có tất cả mấy chỗ?”. Em ghi gì?",
      correct: "Cần biết thêm số bàn.",
      other: "Có tất cả bốn chỗ.",
      hint: "Từ “mỗi” đang nói về một bàn hay cả phòng?",
      why: "Bốn chỗ là số chỗ của một bàn. Muốn tính cả phòng còn phải biết số bàn."
    }
  },
  "workshop.perplexity": {
    hint: "Trong đoạn tóm lược, điều gì thay đổi khi Mặt Trăng di chuyển?",
    start: "Dùng một quả bóng gần đèn bàn. Nhìn quả bóng từ hai phía và tả phần sáng em thấy.",
    check: "Lời giải của em đã nói rõ ai quan sát, điều gì thay đổi và nguồn nào giúp em sửa chưa?",
    extra: {
      question: "Một bài viết dẫn trang giới thiệu thư viện để khẳng định thư viện mở Chủ nhật. Trang chỉ ghi địa chỉ. Em kết luận gì?",
      correct: "Cần xem lịch mở cửa để xác nhận.",
      other: "Có địa chỉ là đủ để xác nhận.",
      hint: "Thông tin nào trong câu khẳng định còn thiếu trên trang?",
      why: "Địa chỉ giúp tìm nơi đến. Lịch mở cửa mới cho biết thư viện có đón khách hôm đó hay không."
    }
  },
  "workshop.bing-image-creator": {
    hint: "Hình nào cho thấy việc cần làm khi đã rửa tay xong?",
    start: "Chia giấy thành vùng dành cho hình và vùng để chữ. Thử một lời nhắc bắt đầu bằng động từ.",
    check: "Bạn nhìn từ xa có đọc được lời nhắc và làm đúng động tác trong hình không?",
    extra: {
      question: "Ảnh cho bảng “Tắt đèn khi ra về” có bóng đèn nhưng thiếu chỗ đặt chữ. Em sửa lời nhờ thế nào?",
      correct: "Chừa khoảng trống phía trên công tắc.",
      other: "Vẽ thêm đèn kín bốn góc của hình.",
      hint: "Em định đặt lời nhắc ở đâu?",
      why: "Một khoảng trống giúp em đặt chữ mà vẫn nhìn rõ hình."
    }
  },
  "workshop.teachable-machine": {
    hint: "Ảnh nào máy chưa từng thấy khi học?",
    start: "Điền hàng hình vuông bị gọi là hình tròn trước. Tự chọn năm hình còn lại nếu làm trên giấy.",
    check: "Em đã tính số lần đúng trên sáu lượt và dành riêng hình mới cho lần thử sau chưa?",
    extra: {
      question: "Máy chỉ gặp hình vẽ bút đen. Muốn thử ảnh hưởng của màu nét, em chọn cặp nào?",
      correct: "Cùng một hình, nét đen và nét xanh.",
      other: "Hai hình khác nhau, cùng vẽ nét xanh.",
      hint: "Ngoài màu nét, em muốn giữ nguyên điều gì?",
      why: "Đổi đúng một yếu tố giúp em xem lời đoán có thay đổi theo màu nét hay không."
    }
  },
  "workshop.google-translate": {
    hint: "Nhân vật đang cầm gì để đánh bóng?",
    start: "Che từ “bat”. Đọc phần còn lại của từng câu và hình dung cảnh đang diễn ra.",
    check: "Khi đổi hai hình cho nhau, em có giải thích được vì sao mỗi hình lại sai chỗ không?",
    extra: {
      question: "Trong câu “I sat on the bank of the river”, từ “bank” chỉ gì?",
      correct: "Bờ sông",
      other: "Ngân hàng",
      hint: "Đọc ba từ đi sau “bank”.",
      why: "Cụm “of the river” cho biết người kể đang ngồi ở bờ sông."
    }
  },
  "workshop.quick-draw": {
    hint: "Trong hai hình, em muốn thay đổi chi tiết nào?",
    start: "Vẽ một chiếc cốc. Dùng mảnh giấy che phần quai rồi mời bạn đoán.",
    check: "Em đã kể được mình vừa thêm nét gì và bạn có đổi lời đoán hay không chưa?",
    extra: {
      question: "Bạn vẫn đoán là đồng hồ sau khi em che kim. Em ghi thế nào?",
      correct: "Ghi cả hai lần bạn đều đoán đồng hồ.",
      other: "Chỉ ghi lần bạn nhìn thấy đủ hai kim.",
      hint: "Nếu bỏ lần đầu, em còn so sánh được hai lượt không?",
      why: "Hai lời đoán giống nhau cũng cho biết điều đã xảy ra trong lần thử."
    }
  },
  "workshop.claude": {
    hint: "Mỗi góc sách mở cửa trong bao nhiêu ngày?",
    start: "Viết phép chia cho một góc sách trước. Đọc đơn vị của kết quả vừa tính.",
    check: "Em đã dùng đúng số ngày mở của từng góc và ghi đủ các góc có cùng kết quả chưa?",
    extra: {
      question: "Góc Lá có 15 lượt trong 3 ngày, góc Hoa có 16 lượt trong 4 ngày. Nơi nào có trung bình mỗi ngày cao hơn?",
      correct: "Góc Lá, 5 lượt mỗi ngày.",
      other: "Góc Hoa, 4 lượt mỗi ngày.",
      hint: "Chia từng tổng cho số ngày mở tương ứng.",
      why: "Lá có 5 lượt mỗi ngày, Hoa có 4. Tổng của Hoa cao hơn nhưng số ngày mở cũng nhiều hơn."
    }
  },
  "workshop.gamma": {
    hint: "Nhóm đã đặt giấy lên cân lần nào chưa?",
    start: "Đặt một câu hỏi làm tiêu đề cho mỗi trang. Tìm ý trong ghi chú để trả lời.",
    check: "Bạn có thể chỉ ra việc đã lên lịch và kết quả nào cần chờ đến thứ Sáu mới biết không?",
    extra: {
      question: "Lịch ghi “Thứ Hai phát hạt giống”. Máy thêm “100 cây đã nảy mầm”. Nên viết gì?",
      correct: "Thứ Hai sẽ phát hạt giống.",
      other: "Thứ Hai sẽ có 100 cây con.",
      hint: "Ghi chú cho biết hoạt động nào sẽ diễn ra?",
      why: "Lịch phát hạt chưa cho biết có bao nhiêu hạt sẽ nảy mầm."
    }
  },
  "workshop.clipchamp": {
    hint: "So từ chỉ thứ trong tuần rồi tìm từ cho biết số lượng sách.",
    start: "Chia lời mời thành câu hẹn gặp và câu nhắc mang sách. So từng câu với bản lời đọc.",
    check: "Bạn có biết mình cần đến lúc 4 giờ thứ Năm và mang hai cuốn sách màu xanh dương không?",
    extra: {
      question: "Lời đọc ghi “Meet at three”. Máy ghi “Meet at tree”. Em sửa thế nào?",
      correct: "Dùng “three” để hẹn lúc 3 giờ.",
      other: "Giữ “tree” để hẹn lúc 3 giờ.",
      hint: "Từ nào có nghĩa là số ba?",
      why: "“Three” là số ba. “Tree” có nghĩa là cái cây."
    }
  },
  "workshop.github-copilot": {
    hint: "Thử đặt ngón tay ở số đầu. Số đó còn nhỏ hơn mốc cuối không?",
    start: "Kẻ một vạch ngay trước mốc cuối. Chỉ nhặt các thẻ từ số đầu đến trước vạch.",
    check: "Em giải thích được cả trường hợp số đầu bằng mốc cuối và trường hợp hai số cách nhau một đơn vị chưa?",
    extra: {
      question: "Muốn nhận danh sách [4, 5, 6], em dùng biểu thức nào?",
      correct: "list(range(4, 7))",
      other: "list(range(4, 6))",
      hint: "Sau thẻ cuối cùng muốn giữ lại là số nào?",
      why: "Số 7 là mốc dừng, nên dãy vẫn có số 6."
    }
  }
};
