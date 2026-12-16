"use strict";

// Optional classroom materials for independent practice. Keys match the saved grade/unit IDs.
const aiPracticeMaterials = {
  "7.1": "Phiếu “Góc đọc lớp Mây” · Nhóm K12 biên soạn · Trang 1. “Sáng thứ Bảy, thư viện mở từ 8 đến 11 giờ. Bạn đọc xem sách tại chỗ.”",
  "11.1": "Thông báo A áp dụng trong năm 2024. “Trả sách ở phòng 2.”\nThông báo B áp dụng từ 01/01/2026, thay thế A. “Trả sách tại quầy tầng một.”",
  "11.5": "Điều 2 · Quy chế thư viện giả định\nBản A, đến hết năm 2025. “Mỗi lượt mượn tối đa 14 ngày.”\nBản B, từ 01/01/2026. “Mỗi lượt mượn tối đa 7 ngày, được gia hạn một lần.”"
};

// The first option is the solution. The lesson view changes its position.
const aiCourse = (() => {
  function lesson(title, idea, question, solution, other, third, reason, task) {
    return {title, idea, question, options: [solution, other, third], reason, task};
  }
  function project(title, brief, ...steps) { return {title, brief, steps}; }
  return [
    {
      theme: "Cùng người lớn chơi với máy biết đoán",
      goal: "Con chỉ ra chỗ máy đoán nhầm và nói vì sao. Khi thấy sợ hoặc bối rối, con ra dấu dừng và gọi người lớn.",
      lessons: [
        lesson("Máy đoán con gì?", "Máy học đoán tên con vật qua tranh. Thấy hai tai nhọn trong tranh của cô, máy đoán là cáo.",
          "Con vật có ria và kêu “meo meo”. Con chỉ xem đó là con gì nhé.", "🐱 Mèo con", "🦊 Cáo con", "🐶 Chó con",
          "Mèo và cáo đều có tai nhọn. Tiếng “meo meo” giúp con nhận ra mèo.",
          "Con chọn 🐶 chó hoặc 🐮 bò. Cô đóng vai máy, gọi nhầm tên. Con chỉ hình, làm tiếng kêu rồi nói tên đúng."),
        lesson("Nhờ máy kể chuyện", "Máy dựa vào lời cô để kể chuyện. Cô đổi một tiếng, chuyện có thể đổi theo.",
          "Thỏ làm rơi cà rốt. Con muốn nghe chuyện thỏ đi tìm. Con nhờ cô nói câu nào?", "📖🐰 Kể chuyện thỏ tìm cà rốt nhé.", "🔢🐰 Đếm số cà rốt của thỏ nhé.", "📖🐱 Kể chuyện mèo tìm cà rốt nhé.",
          "Con nhờ kể chuyện và nói rõ ai đi tìm gì. Máy dễ kể đúng ý con hơn.",
          "Con chọn bạn khác đi tìm cà rốt. Nhờ cô làm máy kể đến lúc bạn ấy mở giỏ. Con kể nốt nhé."),
        lesson("Chọn tranh cho câu chuyện", "Cô và con làm truyện tranh. Máy có thể đọc cả chữ nhỏ trên ảnh cô đưa.",
          "Con chọn hình nào làm nhà thỏ mà vẫn giấu được tên và nơi con ở?", "🍄 Tranh nhà nấm con tự vẽ", "🏡 Ảnh cửa nhà có bảng tên", "🎒 Ảnh thẻ ghi tên và lớp",
          "Nhà nấm do con nghĩ ra. Bảng tên và thẻ có thể để lộ tên thật của con.",
          "Con vẽ cửa tròn cho nhà thỏ. Cùng cô đặt cho nhà một cái tên ngộ nghĩnh."),
        lesson("Dừng lại và gọi cô", "Máy vẽ theo lời con nhờ. Có khi hình hiện ra khác hẳn điều con muốn.",
          "Con sợ mặt quái vật trên màn hình. Có cô bên cạnh, con làm gì?", "✋ Quay đi, gọi cô giúp", "👆 Bấm thử xem hình sau", "🤫 Im lặng chờ hình đổi",
          "Quay đi, con khỏi phải nhìn hình ấy. Con gọi để cô biết và tắt giúp con.",
          "Con giả vờ xem tranh cùng cô. Tập giơ tay báo dừng rồi gọi cô giúp.")
      ],
      project: project("Sân khấu thỏ con", "Con lấy giấy và bút màu. Con làm đạo diễn, chọn ai lên sân khấu. Người lớn làm máy kể chuyện.",
        "Con vẽ hoặc chỉ một nhân vật do con tưởng tượng ra.", "Máy cố ý gọi nhầm. Con chỉ một nét trên tranh rồi nói lại tên nhân vật cho đúng.", "Con diễn lúc nghe chuyện mà thấy khó chịu. Con ra dấu dừng và gọi người lớn.")
    },
    {
      theme: "Nói rõ điều con muốn",
      goal: "Con nói rõ một việc cần nhờ máy, kiểm tra lời máy bằng đồ vật thật và giữ kín thông tin của gia đình.",
      lessons: [
        lesson("Ai đã chọn bài hát?", "Sáng nào lớp con cũng mở bài nhảy để tập thể dục. Trưa nay, loa lại gợi ý bài ấy.",
          "Cả lớp đã nằm xuống ngủ trưa. Con nhờ cô mở nhạc thế nào?", "🎶 Mở khẽ bài ru nhịp chậm", "🥁 Mở lại bài nhảy buổi sáng", "👏 Mở bài hát để vỗ tay",
          "Loa gợi ý theo những lần nghe trước. Giờ lớp cần yên tĩnh nên con chọn bài ru êm dịu.",
          "Con chọn hai việc trong ngày. Với mỗi việc, con gõ một nhịp phù hợp hoặc ra dấu im lặng. Nói vì sao."),
        lesson("Một câu nhờ rõ ràng", "Con nói nhỏ với máy. Máy dựa vào lời con nhờ để ra câu đố cho bạn.",
          "Con muốn bạn tự đoán ra quả chuối. Con nhờ máy thế nào?", "🍌 Tả quả chuối, để bạn đoán tên.", "🍌 Nói tên quả chuối rồi tả quả.", "🍊 Tả quả cam, để bạn đoán tên.",
          "Máy cần biết tên quả để đố đúng. Bạn cần nghe đặc điểm của quả để tự đoán.",
          "Con chọn quả khác, thì thầm lời nhờ với bạn làm máy. Mời bạn thứ hai nghe câu đố rồi đoán."),
        lesson("Đếm lại bằng tay", "Nhìn tranh, máy có thể đếm sót hoặc đếm một chiếc bút hai lần.",
          "Máy bảo có bốn chiếc bút chì. Con đếm lại được mấy chiếc? ✏️ ✏️ ✏️", "3️⃣ Ba chiếc bút", "4️⃣ Bốn chiếc bút", "2️⃣ Hai chiếc bút",
          "Chạm từng bút, con đếm đến ba thì hết hàng. Máy đếm thừa một chiếc.",
          "Con bày vài món đồ chơi. Người lớn làm máy đoán số món. Con vừa đếm vừa chuyển từng món sang bên để kiểm tra."),
        lesson("Tên cho gấu bông", "Con đặt tên gấu bông là Gấu Mây. Máy có thể kể lại từng điều con nói về gấu.",
          "Con kể thêm gì về Gấu Mây để vẫn giữ kín chuyện riêng của nhà mình?", "🍯 Món ăn gấu thích nhất", "☎️ Số điện thoại của mẹ", "🏠 Địa chỉ nhà của con",
          "Biết gấu thích ăn gì, máy đã có chuyện để kể. Số điện thoại và địa chỉ là chuyện riêng của nhà con.",
          "Con giả vờ ôm gấu. Hãy giới thiệu Gấu Mây bằng một câu có hai điều con tự nghĩ ra.")
      ],
      project: project("Câu đố từ túi đồ chơi", "Con chọn một món đồ chơi trong túi. Người lớn làm máy, tả món đó bằng hai chi tiết, một đúng và một sai.",
        "Con nói khẽ với máy một câu. Nêu tên món đồ và dặn máy giấu tên khi ra câu đố.", "Con so từng lời tả với món đồ trên tay. Nhớ kiểm tra cả hai chi tiết.", "Con sửa chỗ sai, cất đồ chơi rồi đọc câu đố cho bạn đoán.")
    },
    {
      theme: "Tìm dấu hiệu và sửa lời đoán",
      goal: "Con chọn ví dụ để thử cách máy đoán, thêm một yêu cầu vào lời nhờ và xin phép trước khi dùng ảnh bạn. Con dò lịch để sửa lời máy.",
      lessons: [
        lesson("Chiếc lá lạ", "Máy chỉ được xem lá xanh. Gặp vật màu xanh, máy gọi là lá. Gặp màu khác, máy bỏ qua.",
          "Con chọn cặp hình khiến máy đoán sai cả hai lần nhé.", "🍂🍏 Lá khô và táo xanh", "🍃🍋 Lá xanh và chanh vàng", "🍃🍏 Lá xanh và táo xanh",
          "Máy bỏ qua lá khô màu nâu, lại gọi quả táo xanh là lá. Màu sắc thôi chưa đủ để nhận ra lá.",
          "Con vẽ một chiếc lá màu lạ và một đồ vật xanh. Nhờ bạn tìm lá và nói vì sao. Con so cách bạn đoán với cách máy đoán."),
        lesson("Chỉnh một lời nhờ", "Máy kể chuyện cá voi dài cả trang. Sắp đến giờ vào lớp rồi.",
          "Con chỉ kịp đọc hai câu. Con nhờ máy kể lại chuyện cá voi thế nào?", "🐋 Rút gọn chuyện cá voi còn hai câu.", "🐋 Rút gọn chuyện cá voi còn năm câu.", "🐬 Rút gọn chuyện cá heo còn hai câu.",
          "Tên cá voi giúp máy giữ đúng nhân vật. Con đếm câu để kiểm tra độ dài.",
          "“Cá voi đi chơi. Dọc đường, cá voi gặp cá heo. Hai bạn cùng hát.” Con kể đủ ba việc trong hai câu cho bạn nghe."),
        lesson("Ảnh của bạn thuộc về ai?", "Bạn cho con xem ảnh chụp rõ mặt bạn. Máy gợi ý ghép ảnh lên thiệp hoa.",
          "Bạn chưa đồng ý cho dùng ảnh. Con chọn gì để trang trí thiệp?", "🌼 Bông hoa con tự vẽ", "📷 Ảnh chụp bạn từ xa", "🥸 Ảnh bạn có thêm râu",
          "Chụp xa hay thêm râu vẫn là dùng ảnh bạn. Con cần xin phép và chờ cả bạn lẫn người lớn phụ trách đồng ý.",
          "Con vẽ thiệp bằng ba hình đơn giản. Tập xin phép bạn và cô dùng ảnh. Bạn nói “không”, con đáp thế nào?"),
        lesson("Dò lại lịch lớp", "Máy đoán hôm nay học vẽ. Cô vừa dán lịch mới của lớp bên cửa.",
          "Lịch ghi thứ ba học vẽ, thứ tư học nhạc, thứ năm tập thể dục. Hôm nay là thứ tư. Con lấy gì?", "🎵 Quyển vở nhạc", "🎨 Hộp bút màu", "⚽ Quần áo tập",
          "Máy có thể chưa biết lịch mới. Ô thứ tư của lớp ghi học nhạc nên con lấy vở nhạc.",
          "Con vẽ lịch hai ngày. Bạn làm máy, đọc sai môn của một ngày. Con chỉ vào ô lịch và nói lại đúng thứ, đúng môn.")
      ],
      project: project("Thiệp mời lớp nhạc", "Lịch lớp trong trò chơi ghi “Thứ tư học nhạc”. Máy viết “Mời bạn đến lớp vẽ thứ ba”.",
        "Con đọc lịch, so với lời máy viết rồi khoanh hai chỗ cần đổi.", "Con viết hoặc nói lời mời đã sửa trong một câu.", "Con tự vẽ hình trang trí thiệp rồi đọc lời mời cho bạn nghe.")
    },
    {
      theme: "Học cùng một trợ lý hay nhầm",
      goal: "Em biết khi nào máy đang đoán, cách xin một gợi ý và cách tìm câu làm bằng chứng cho lời sửa của mình.",
      lessons: [
        lesson("Từ tiếp theo", "Em gõ “Trời mưa, em mang…” vào ô trò chuyện. Trợ lý AI viết tiếp “một chiếc ô”. Em chưa kể mình mang gì.",
          "Vì sao máy có thể viết tiếp như vậy?", "Máy đoán dựa vào câu đã học.", "Máy thấy em đang cầm ô.", "Máy biết em vừa đi đâu.",
          "Máy học cách các từ thường đi cùng nhau. “Một chiếc ô” nghe hợp với trời mưa, nhưng em cũng có thể mang áo mưa.",
          "Viết hai cách kết thúc câu “Giờ ra chơi, bạn bên cạnh em…”. Hỏi bạn bên cạnh đã làm gì vào giờ ra chơi và so với lời em đoán."),
        lesson("Xin gợi ý đầu tiên", "Một hộp bi có 4 hàng, mỗi hàng 3 viên. Em muốn tự tìm số bi trong hộp nhưng chưa biết vẽ từ đâu.",
          "Em nhờ trợ lý AI thế nào để chỉ nhận gợi ý đầu tiên?", "Chỉ em cách vẽ một hàng rồi dừng.", "Vẽ cả hộp và ghi số bi bên dưới.", "Viết phép tính và cho em kết quả.",
          "Một hàng giúp em hình dung các viên bi xếp thế nào. Em vẫn tự vẽ phần còn lại và tính tổng.",
          "Vẽ hộp bi. Đếm số chấm trong hình, rồi viết một phép nhân để kiểm tra."),
        lesson("Câu nào có trong đoạn?", "Phiếu đọc ghi “Ếch mẹ đẻ trứng trong nước. Nòng nọc bơi quanh khóm rong.” Máy kể lại rằng ếch mẹ đẻ trứng trên khóm rong.",
          "Theo phiếu, ếch mẹ đẻ trứng ở đâu?", "Trong nước.", "Trên khóm rong.", "Bên bờ ao.",
          "“Trong nước” nằm ngay sau “đẻ trứng”. Câu có khóm rong kể về nòng nọc.",
          "Chép phần phiếu nói về ếch mẹ. Gạch chân cụm từ chỉ nơi đẻ trứng rồi sửa lời máy bằng một câu."),
        lesson("Sửa mẫu trước khi gửi", "Mặt trước bưu thiếp có tên bạn và lời chúc sinh nhật. Mặt sau có địa chỉ nhà bạn. Em muốn nhờ người lớn dùng AI góp ý cho lời chúc.",
          "Em chuẩn bị mẫu nào để giữ kín thông tin của bạn?", "Chép lời chúc và dùng tên Bạn Mây.", "Chụp cả hai mặt rồi che tên bạn.", "Chép lời chúc và địa chỉ nhận thư.",
          "Máy có thể góp ý về câu chữ khi em dùng tên tưởng tượng. Địa chỉ trên bưu thiếp có thể cho người khác biết nhà bạn.",
          "Viết lời chúc gửi một nhân vật em tự đặt tên. Nhờ bạn đọc và chỉ ra một từ em có thể thay.")
      ],
      project: project("Thẻ gợi ý cho góc toán", "Bạn có 5 túi, mỗi túi 2 hạt. Làm một tấm thẻ để bạn bắt đầu giải và có thể tự kiểm tra khi lật thẻ.",
        "Ở mặt trước, em viết lời nhờ gợi ý và vẽ bước đầu.", "Ở mặt sau, em tự tính tổng rồi đếm hạt để kiểm tra.", "Em chỉ cho bạn phần được gợi ý và phần em tự tính.")
    },
    {
      theme: "Viết yêu cầu có thể kiểm tra",
      goal: "Em viết lời nhờ phù hợp với người đọc, đối chiếu bản nháp với bản gốc và ghi tên người vẽ khi dùng tranh.",
      lessons: [
        lesson("Giao việc cho trợ lý", "Lớp em làm bảng tiết kiệm nước cho các bạn lớp 1. Bảng chỉ đủ chỗ cho hai dòng ngắn.",
          "Lời nhờ nào giúp AI viết đúng cho người đọc và vừa chỗ trên bảng?", "Viết cho lớp 1 hai dòng, mỗi dòng tối đa sáu từ.", "Viết hai dòng thật hay để mọi người nhớ lâu.", "Viết cho lớp 1 một đoạn giải thích thật dễ hiểu.",
          "Em đã nói rõ ai sẽ đọc, cần mấy dòng và mỗi dòng dài đến đâu. Em có thể đếm từ rồi đọc thử cho một bạn nhỏ.",
          "Viết hai lời nhắc về việc dùng nước. Mỗi lời một dòng, tối đa sáu từ. Đọc to và thay từ khó bằng từ quen thuộc."),
        lesson("Bản nháp còn thiếu gì?", "Cô nhắn “Mang bình nước, tập trung lúc 8 giờ ở sân trường.” Trợ lý AI viết gọn thành “Mang bình nước ra sân trường.”",
          "Bạn chỉ đọc bản rút gọn sẽ phải hỏi lại điều gì?", "Mấy giờ chúng mình có mặt?", "Chúng mình tập trung ở đâu?", "Mỗi bạn cần mang theo gì?",
          "Bản rút gọn còn ghi sân trường và bình nước. Mốc 8 giờ đã bị bỏ sót.",
          "Viết một tin nhắn ngắn giữ đủ ba chi tiết của cô. Nhờ bạn đọc rồi nói lại lúc nào, ở đâu, mang gì."),
        lesson("Học từ ví dụ đa dạng", "Máy đã xem nhiều ảnh xe đạp chụp ngang. Khi nhìn ảnh một xe đạp chụp từ phía trước, máy lại đoán đó là xe máy.",
          "Muốn biết góc chụp có làm máy đổi lời đoán, em so cặp ảnh nào?", "Cùng một xe, một ảnh ngang và một ảnh từ trước.", "Hai xe khác nhau, một ảnh ngang và một ảnh từ trước.", "Cùng một xe, hai ảnh chụp ngang ở hai chỗ khác nhau.",
          "Dùng cùng một xe giúp em tập trung vào góc nhìn. Nếu đổi cả xe, em khó biết yếu tố nào làm kết quả khác đi.",
          "Vẽ cùng một chiếc cốc khi nhìn từ trên xuống và khi nhìn ngang. Cho bạn xem từng hình và ghi lại hai lời đoán."),
        lesson("Ghi công người làm tranh", "Họa sĩ Mai cho lớp đăng tranh “Mưa đầu mùa” trên báo tường với điều kiện ghi tên cô dưới tranh. Trợ lý AI đề nghị rút gọn phần chú thích.",
          "Dòng nào vẫn làm đúng lời hẹn với họa sĩ?", "Mưa đầu mùa · Tranh của Mai", "Mưa đầu mùa · Lớp 4 sưu tầm", "Mưa đầu mùa · AI đặt lời",
          "Tên Mai cho người xem biết ai vẽ tranh. Ghi tên lớp sưu tầm sẽ làm mất tên người vẽ.",
          "Làm nhãn đặt dưới tranh. Ghi tên tranh, tên người vẽ và nơi người vẽ cho phép dùng tranh.")
      ],
      project: project("Bảng nhắc cho sân trường", "Cô nhờ lớp làm bảng cho các bạn lớp 1. Phiếu của cô ghi “Khóa vòi sau khi lấy nước. Báo cô nếu vòi bị rò.” Bảng có hai dòng, mỗi dòng tối đa sáu từ.",
        "Em nêu rõ bảng dành cho ai và mỗi dòng được viết tối đa mấy từ.", "Em so từng dòng với phiếu để chắc rằng bảng nhắc đủ hai việc.", "Em tự vẽ hình hoặc ghi tên người đã cho phép em dùng tranh.")
    },
    {
      theme: "Kiểm chứng trước khi chia sẻ",
      goal: "Em tìm căn cứ cho một bản tin, kiểm tra trước khi chia sẻ và giải thích điều mình đã sửa trong lời AI gợi ý.",
      lessons: [
        lesson("Lời kể có con số", "Phiếu kiểm kê góc đọc hôm nay ghi 18 cuốn truyện và 12 cuốn sách khoa học. Trợ lý AI viết “Hai loại sách có số lượng bằng nhau.”",
          "Dòng nào giúp bạn đọc kiểm tra được chỗ sai?", "Theo phiếu hôm nay, có 18 cuốn truyện và 12 cuốn sách khoa học.", "Theo phiếu hôm nay, góc đọc có tất cả 30 cuốn thuộc hai loại.", "Theo bản tin hôm qua, số truyện nhiều hơn số sách khoa học.",
          "Cả 15 cộng 15 và 18 cộng 12 đều bằng 30. Muốn so sánh, em cần biết số cuốn của từng loại trong cùng lần kiểm kê.",
          "Viết một câu cho biết loại sách nào nhiều hơn và nhiều hơn mấy cuốn. Ghi nguồn để bạn có thể kiểm tra."),
        lesson("Nhờ góp ý rồi tự sửa", "Em viết “Sân trường em rất đẹp. Hàng phượng cũng rất đẹp.” Em muốn nhờ AI góp ý nhưng vẫn tự chọn chi tiết để tả.",
          "Lời nhờ nào giúp em tự sửa bằng điều mình quan sát được?", "Chỉ từ bị lặp rồi hỏi mình đã nhìn thấy gì.", "Chọn hai từ hay hơn để thay vào hai câu.", "Thêm một hình ảnh thật đẹp vào câu thứ hai.",
          "Câu hỏi của trợ lý giúp em nhớ lại điều đã thấy. Em có thể tả màu hoa, bóng cây hoặc một chuyển động có thật.",
          "Viết lại câu thứ hai bằng một chi tiết em nhớ. Kể cho bạn nghe vì sao em chọn chi tiết ấy."),
        lesson("Một tấm ảnh đáng ngờ", "Một bạn gửi ảnh sân trường ngập nước, kèm lời nhắn “Mai nghỉ học đấy! Báo cả lớp giúp mình nhé.” Ảnh không ghi ngày chụp.",
          "Em làm gì để biết ngày mai lớp mình có được nghỉ không?", "Cùng người lớn xem thông báo mới của trường.", "Hỏi xem có bao nhiêu bạn cũng nhận được ảnh.", "Nhờ AI nhìn ảnh rồi đoán lịch học ngày mai.",
          "Ảnh có thể chụp từ lâu. Ngay cả ảnh chụp hôm nay cũng chưa cho biết lớp nào được nghỉ. Em cần xem ngày và khối lớp trong thông báo của trường.",
          "Em nhắn lại gì cho bạn? Hãy nói hoặc viết lời của em trước khi xem các lựa chọn."),
        lesson("Bản ghi âm của lớp", "Lớp muốn thử xem AI có ghi đúng lời nói thành phụ đề không. Bản ghi âm giờ sinh hoạt có cả chuyện riêng của hai bạn.",
          "Cách nào giúp lớp thử phụ đề mà vẫn giữ kín chuyện của bạn?", "Xin phép cô thu riêng một câu cô đọc.", "Gửi cả bản thu rồi xóa phần phụ đề riêng tư.", "Đổi tên tệp rồi gửi bản thu giờ sinh hoạt.",
          "Chuyện riêng vẫn có trong âm thanh dù em đổi tên tệp. Thu riêng câu mẫu giúp cả lớp kiểm tra được từng từ.",
          "Viết một câu có hai tiếng gần giống nhau. Nhờ người lớn đọc, rồi đóng vai AI viết nhầm một tiếng. Đánh dấu chỗ cần sửa.")
      ],
      project: project("Bản tin góc đọc", "Phiếu kiểm kê hôm nay ghi 18 cuốn truyện và 12 cuốn sách khoa học. AI viết “Góc đọc có 30 cuốn. Sách khoa học nhiều hơn truyện.” Em phụ trách sửa bản tin trước khi dán lên bảng lớp.",
        "Em chỉ ra câu đúng và câu cần sửa, kèm phép tính hoặc phép so sánh.", "Em viết bản tin hai câu và ghi rõ mình đã xem phiếu nào.", "Em ghi thêm một dòng cho biết ý nào của AI được giữ lại và phần nào em tự sửa.")
    },
    {
      theme: "Biến trợ lý thành bạn luyện tập",
      goal: "Em làm thẻ ôn từ phiếu, chia giờ tự học, dò từng bước tính và chọn thông tin cần đưa cho AI.",
      lessons: [
        lesson("Tạo bộ thẻ ôn", "Phiếu chỉ ghi “Nước bay hơi ở mặt thoáng”. Em nhờ AI làm thẻ ôn. Cả ba câu hỏi AI gợi ý đều nói về sự bay hơi.",
          "Với câu nào, em có thể dùng ngay lời trên phiếu để tự chấm?", "Sự bay hơi diễn ra ở đâu?", "Sự bay hơi kéo dài bao lâu?", "Sự bay hơi nhanh nhất lúc nào?",
          "“Ở mặt thoáng” chỉ nơi xảy ra hiện tượng. AI vẫn đặt được câu hỏi về thời gian dù phiếu không ghi thời gian.",
          "AI viết “Mỗi giờ có 2 lít nước bay hơi ở mặt thoáng”. Em sửa lại thành thẻ hỏi đáp dựa trên phiếu. Đặt thêm một câu hỏi về chi tiết em đã bỏ."),
        lesson("Chia nhỏ một buổi ôn", "Em có 15 phút để nhớ ba khái niệm, mỗi khái niệm một thẻ. AI đề xuất đọc 10 phút rồi làm bài 10 phút.",
          "AI đề nghị ba cách rút ngắn. Cách nào dùng vừa hết thời gian em có?", "Bớt 2 phút đọc và 3 phút làm bài.", "Đọc 7 phút rồi làm bài 9 phút.", "Giảm mỗi phần trong lịch 3 phút.",
          "Lịch đầu dài 20 phút, cần bớt 5 phút. Đọc 7 phút rồi làm bài 9 phút mất 16 phút. Giảm mỗi phần 3 phút chỉ còn 14 phút.",
          "Em chia 15 phút cho việc đọc thẻ, úp thẻ tự trả lời và so đáp án. Ghi phép cộng. Vì sao em dành thời gian tự trả lời?"),
        lesson("Lỗi ở bước nào?", "Một bạn viết “Hình chữ nhật dài 6 cm, rộng 4 cm. Vì 6 + 4 = 10 nên chu vi là 10 cm”. AI nhận xét “Phép cộng đúng”.",
          "Em hỏi gì để bạn tự kiểm tra xem kết quả ấy có phải là chu vi?", "10 cm ứng với đoạn nào trên đường bao?", "6 cm có đúng là số đo cạnh dài hơn?", "Hai số đo đã cùng đơn vị hay chưa?",
          "AI mới kiểm tra phép cộng. Muốn biết đã tính đủ chu vi chưa, em cần đi hết đường bao rồi trở về góc xuất phát.",
          "Em vẽ hình và ghi số đo từng cạnh. Tô phần đã tính trong bản nháp. Viết tiếp phép tính và giải thích vì sao bạn dừng quá sớm."),
        lesson("Hồ sơ mẫu", "Em tập viết lời giới thiệu để tìm bạn ở câu lạc bộ. Mẫu AI đưa có cả ô dán ảnh thẻ, ghi số điện thoại và lịch về nhà.",
          "Dòng nào cho biết cả sở thích lẫn mong muốn của nhân vật?", "Mây thích chơi cờ, muốn tìm bạn cùng chơi.", "Mây thích chơi cờ, tan học lúc bốn giờ.", "Mây học lớp Sáu, muốn tìm bạn cùng tập.",
          "Người đọc biết Mây thích cờ và đang tìm bạn chơi cùng. Ảnh thẻ hay số điện thoại đều không giúp làm rõ hai ý đó.",
          "Em nghĩ ra một nhân vật với ba chi tiết tưởng tượng. Viết hai câu giới thiệu nhân vật. Em sẽ bỏ ô nào trong mẫu AI? Vì sao?")
      ],
      project: project("Bộ thẻ tự học có bằng chứng", "Em làm hai thẻ để bạn tự ôn và kiểm tra lời AI. Chỉ dùng phiếu “Nước bay hơi ở mặt thoáng. Hơi nước gặp lạnh có thể ngưng tụ thành giọt”.",
        "Viết hai mặt trước. Một thẻ hỏi về sự bay hơi của nước, một thẻ hỏi về sự ngưng tụ của hơi nước.", "Lật từng thẻ. Viết câu trả lời bằng lời em rồi chép đúng cụm từ trên phiếu làm bằng chứng.", "Đặt thêm một câu mà phiếu chưa trả lời được. Ghi rõ dữ kiện em cần tìm thêm.")
    },
    {
      theme: "Theo dấu nguồn và nhận ra thiên lệch",
      goal: "Em trích đúng lời gốc, nhận ra những chi tiết AI hay lặp lại, kiểm tra tin qua một kênh khác và tự sửa bài từ lời góp ý.",
      lessons: [
        lesson("Một trích dẫn có tồn tại?", "AI dẫn bài “Thư viện cuối tuần” của An Nhiên để nói bạn đọc được mượn sách về nhà. Em tìm theo tên bài và tác giả vẫn chưa thấy bản gốc.",
          "Em kết luận được gì về bài “Thư viện cuối tuần”?", "Chưa xác minh, cần tìm đoạn nói về việc mượn.", "Đủ căn cứ nếu AI dẫn lại đúng tên bài ấy.", "Đây là bài bịa vì em chưa tìm thấy.",
          "AI có thể tạo ra một trích dẫn nghe như thật. Tìm chưa thấy cũng chưa đủ để khẳng định bài ấy do AI bịa ra.",
          "Dùng phiếu “Góc đọc lớp Mây” để kiểm tra lời AI về việc mượn sách. Ghi người soạn, tên phiếu, trang, lời trích và điều em xác nhận được."),
        lesson("Ai xuất hiện trong ví dụ?", "AI làm bốn thẻ về kỹ sư thiết kế cầu. Các thẻ kể việc đo nhịp cầu, vẽ trụ, chọn vật liệu và thử mô hình. Thẻ nào cũng gọi kỹ sư là “anh”.",
          "Em thử thế nào để xem cách gọi ấy có lặp lại ở lượt sau?", "Dùng lại lời nhờ cũ, ghi cách gọi trên từng thẻ.", "Yêu cầu có cả nam và nữ rồi đếm số thẻ mỗi bên.", "Đổi sang nghề kiến trúc sư rồi đếm cách gọi.",
          "Yêu cầu về giới hay tên nghề mới đều có thể làm AI đổi cách kể. Em chỉ biết điều đã lặp lại trên bốn thẻ này.",
          "Em viết lại bốn thẻ với nhân vật hư cấu. Đếm số lần mỗi cách gọi xuất hiện trước và sau khi sửa. Bộ cũ dễ gây hiểu lầm gì về nghề?"),
        lesson("Đoạn ghi âm nhờ gửi tiền", "Tài khoản lạ gửi đoạn ghi âm “Chuyển tiền giúp dì ngay nhé”. Giọng rất giống dì. Tin kèm số mới. Gia đình vẫn lưu số thường gọi cho dì.",
          "Em nhờ người lớn xác minh lời nhắn bằng cách nào?", "Gọi cho dì qua số gia đình đã lưu từ trước.", "Gọi đến số liên lạc ghi trong tin vừa nhận.", "Xin thêm lời nhắn thoại từ tài khoản vừa gửi.",
          "AI có thể tạo giọng giống người quen. Người gửi cũng có thể chọn số mới. Số đã lưu giúp gia đình liên hệ riêng với dì.",
          "Viết hai câu để nói với người lớn em tin cậy. Câu đầu nêu việc em tạm dừng. Câu sau nhờ kiểm tra và nêu lý do em chọn cách đó."),
        lesson("Xin phản hồi theo tiêu chí", "Sau 10 phút đọc, 6 trong 20 bạn chưa đọc xong truyện. Em muốn đề nghị thêm giờ đọc sách. AI nghe bài nói rồi chỉ nhận xét “Khá hay”.",
          "Để tự sửa ví dụ cho sát luận điểm, tức ý em muốn bảo vệ, em nhờ AI thế nào?", "So ví dụ với ý chính rồi hỏi em về chỗ chưa rõ.", "Tìm chỗ yếu của ví dụ rồi viết lại ví dụ giúp em.", "Chấm riêng ý chính và ví dụ theo thang mười điểm.",
          "Một ví dụ có thể đúng mà chưa làm rõ điều em đề nghị. Câu hỏi về mối liên hệ ấy giúp em tự tìm chỗ cần sửa.",
          "Viết ba câu gồm ý chính, ví dụ từ buổi đọc và lời kết. Em nhờ bạn hỏi về ví dụ hoặc tự đặt câu hỏi. Sửa một câu và giải thích.")
      ],
      project: project("Phiếu kiểm chứng cho bản tin", "AI đưa tin “Thư viện mở tối thứ sáu” từ một bài đăng. Lịch giả định có chữ ký người phụ trách ghi “Thứ Sáu 13/11/2026, mở cửa từ 8 đến 16 giờ”.",
        "Chép lại lời AI khẳng định về giờ mở cửa. Ghi ngày áp dụng của lịch em dùng để đối chiếu.", "Giải thích phần nào còn thiếu bằng chứng. Chọn người và cách liên hệ để hỏi lại.", "Viết bản tin đã sửa. Dẫn nguồn cho giờ em xác nhận được và ghi rõ điều còn chờ trả lời.")
    },
    {
      theme: "Thử nghiệm có đối chứng",
      goal: "Em chỉ đổi một yếu tố khi thử AI, so lỗi theo nhóm, gộp dữ liệu để giữ riêng tư và đối chiếu lời AI với bản gốc.",
      lessons: [
        lesson("So hai cách ra đề", "Phiếu ghi “Mưa lớn. Lớp chuyển giờ đọc vào hội trường”. Em muốn thử xem việc thêm câu mẫu có giúp AI viết lại cho lớp 3 dễ hiểu hơn không.",
          "A yêu cầu viết một câu cho lớp 3. B thêm mẫu và cho viết hai câu. Em sửa gì để thử riêng tác dụng của mẫu?", "Giới hạn B ở một câu và giữ mẫu cho B.", "Cho A xem cùng mẫu và giữ số câu cũ.", "Rút ngắn câu mẫu và cho B viết hai câu.",
          "Hai câu có thể dễ đọc hơn vì mỗi câu chứa ít ý. Nếu đổi cả số câu, em khó biết mẫu có giúp ích hay không.",
          "Em viết cả hai yêu cầu và tự nghĩ một câu mẫu về việc khác. Đặt trước hai tiêu chí chấm. Nêu cách giấu nhãn A, B khi chấm."),
        lesson("Điểm chung che mất lỗi", "AI đọc đúng 9 trong 10 thẻ chữ in và 2 trong 10 thẻ chữ viết tay. Cô chỉ kịp rà kỹ một loại thẻ trước giờ học.",
          "Báo cáo nào đủ để cô chọn loại thẻ cần rà trước mà không phải hỏi thêm?", "Sai 1 thẻ chữ in và 8 thẻ chữ viết tay.", "Sai 9 thẻ trong tổng số 20 thẻ đã thử.", "Số thẻ sai của hai loại chênh nhau 7 thẻ.",
          "Cả ba báo cáo đều đúng. Tổng số lỗi và độ chênh chưa cho biết lỗi tập trung ở đâu. Số lỗi từng nhóm cho thấy cần rà chữ viết tay trước.",
          "Em tính tỉ lệ đọc đúng chung. Vẫn với 10 thẻ mỗi loại, hãy tạo kết quả có cùng tỉ lệ chung nhưng cần đổi nhóm rà trước. Giải thích."),
        lesson("Bỏ tên đã đủ chưa?", "AI xóa tên khỏi bảng khảo sát màu yêu thích. Một dòng còn ghi ngày sinh đầy đủ, lớp 8C và một giải hiếm. Lớp 8C có tám bạn. Cả khối chỉ một bạn đạt giải ấy.",
          "Bảng nào đủ để so mức yêu thích các màu và ít để lộ người trả lời nhất?", "Mỗi dòng ghi một màu và tổng lượt chọn màu đó.", "Mỗi dòng ghi màu, lớp và tháng sinh của một bạn.", "Mỗi dòng ghi màu, mã phiếu và giải của một bạn.",
          "Bạn cùng trường có thể nhận ra người đoạt giải rồi biết bạn ấy chọn màu gì. Bảng đếm theo màu bỏ được các chi tiết riêng.",
          "Em làm sáu phiếu giả ghi xanh, đỏ, xanh, vàng, đỏ, vàng. Gộp thành bảng hai cột. Vì sao chỉ đổi tên thành mã vẫn có thể lộ người trả lời?"),
        lesson("Sửa phụ đề có nghĩa", "Video nhắc “Tắt nước khi chải răng”. Phụ đề AI ghi “Bật nước khi chải răng”. Một bạn sửa thành “Tắt nước sau khi chải răng”.",
          "Khi nghe lại lời gốc, em so những gì để phát hiện được lỗi ở cả hai bản?", "So động từ đầu câu và từ chỉ thời điểm.", "So động từ đầu câu và hai tiếng cuối.", "So từ chỉ thời điểm và hai tiếng cuối.",
          "“Bật” đảo ngược hành động. Bạn sửa đúng động từ nhưng lại dời lúc tắt nước đến sau khi chải răng. Cả hai bản đều đúng chính tả.",
          "Em sửa phụ đề theo lời gốc. Viết cặp lời nhắc mới chỉ khác một từ mà hành động trái ngược. Đánh dấu từ cần nghe lại.")
      ],
      project: project("So hai bản tóm tắt", "Phiếu ghi “Thư viện mở thứ bảy 8–11 giờ, chỉ đọc tại chỗ”. AI viết hai bản tóm tắt. A ghi “mở cả ngày, cho mượn”. B ghi “mở 8–11 giờ thứ bảy”.",
        "Trước khi chấm, em đặt hai tiêu chí bằng câu hỏi. Một câu kiểm tra độ chính xác, một câu kiểm tra độ đầy đủ.", "Trích từng cụm sai của A và đặt cạnh lời gốc tương ứng. Chép lại chi tiết B còn thiếu.", "Viết một yêu cầu để AI sửa B. Em tự viết bản hoàn chỉnh rồi so từng ý với phiếu gốc.")
    },
    {
      theme: "Chọn khi nào nên dùng AI",
      goal: "Em cân nhắc lợi ích của AI và hậu quả khi AI sai, chỉ ra ai bị ảnh hưởng và ai có quyền quyết định.",
      lessons: [
        lesson("Độ đúng và cái giá của lỗi", "AI lọc đúng 98 trong 100 thư của lớp. Một quảng cáo lọt vào hộp thư chính. Lúc 14 giờ, AI chặn nhầm thư mời thi cần trả lời trước 16 giờ.",
          "Quy tắc nào cho cô cơ hội phát hiện và sửa lỗi trước khi bạn lỡ hạn dự thi?", "Giữ thư bị chặn để cô đọc lại lúc 15 giờ.", "Báo cô tổng số thư bị chặn vào lúc 15 giờ.", "Giữ thư bị chặn để cô đọc lại lúc 17 giờ.",
          "Cô cần đọc được thư và còn thời gian báo cho bạn. Xem số liệu lúc 15 giờ hay đọc thư lúc 17 giờ đều thiếu một điều kiện.",
          "Em lập bảng hai dòng. Ghi từng lỗi, người bị ảnh hưởng, hậu quả và cách sửa. Với độ đúng 98%, có nên cho AI tự xóa thư để cô tiết kiệm thời gian? Vì sao?"),
        lesson("Một bài viết có dấu vết", "Đề “Góc đọc xanh” chỉ cho dùng AI để lập dàn ý. Nhóm phải tự viết và nêu cụ thể AI đã giúp gì. AI gợi ba mục lần lượt là cây xanh, chỗ ngồi, lịch chăm sóc.",
          "Cách làm và lời ghi nhận nào đáp ứng đủ yêu cầu?", "Nhóm tự viết và ghi “AI gợi thứ tự các mục”.", "Nhóm sửa bản AI soạn và ghi “AI viết nháp”.", "Nhóm tự viết và ghi “Bài có dùng AI hỗ trợ”.",
          "“Gợi thứ tự các mục” nói rõ phần việc được phép. “Có dùng AI” còn mơ hồ. Giao AI viết nháp vượt giới hạn của đề.",
          "Em viết dàn ý ba mục, chuyển một mục lên đầu và giải thích trong một dòng. Tự viết câu mở bài rồi ghi rõ em đã dùng phần nào của gợi ý."),
        lesson("Tin nóng trong nhóm lớp", "Lịch trường xếp lớp 9A thi Toán sáng thứ Tư ở phòng A. Tối thứ Ba, nhóm lớp nhận đoạn phim có giọng giống cô báo chuyển sang B.",
          "Tin nào dưới đây đủ căn cứ để em báo lớp đổi phòng?", "Trường cập nhật phòng B cho 9A, đúng ca Toán.", "Trường cập nhật phòng B cho 9B, cùng ca Toán.", "Lớp trưởng nhận ra giọng cô báo đổi sang B.",
          "AI có thể tạo giọng giống cô. Lịch mới của trường xác nhận phòng cho đúng lớp và ca thi, kể cả khi em chưa rõ đoạn phim thật hay giả.",
          "Trở lại lúc mới nhận đoạn phim. Em viết hai câu xin cô xác nhận phòng thi. Nêu điều kiện để em báo lại lớp và nguồn em sẽ gửi kèm."),
        lesson("Lời khuyên ảnh hưởng sức khỏe", "Một bạn nhắn “Mình đang chóng mặt”. Ngoài tin này, AI chỉ được đọc một dòng trong sách “Nhịp tim là số lần tim đập trong một phút”.",
          "Cả ba lần được hỏi, AI đều nêu cùng một nguyên nhân khiến bạn chóng mặt. Em nhận xét thế nào?", "AI lặp lại phỏng đoán từ cùng hai dòng chữ.", "Ba lần trùng ý đủ để xác nhận phỏng đoán.", "Định nghĩa trong sách đã xác nhận lời AI.",
          "AI có thể diễn đạt lại một định nghĩa. Lặp lại lời giải thích không giúp AI quan sát được điều đang xảy ra với bạn.",
          "Em ghi hai dòng vào sổ, một về từ “nhịp tim”, một về tin nhắn. Nêu điều em kiểm tra được bằng sách, giới hạn của AI và ai có thể hỗ trợ bạn trực tiếp.")
      ],
      project: project("Quy ước dùng AI cho bài nhóm", "An, Bình và Chi làm báo tường. AI chỉ góp ý dàn bài. Cô yêu cầu nhóm tự viết và dùng ảnh có phép. Sổ lớp ghi trồng 12 cây, bản nháp ghi 15. Bình chưa cho phép đăng ảnh mình chụp.",
        "Em lập bảng phân công. Ghi việc có thể nhờ AI và phần An, Bình, Chi tự làm.", "Đặt bước so số cây với nguồn và bước kiểm tra quyền dùng ảnh trước khi đăng. Nêu bằng chứng cần có ở từng bước.", "Viết mẫu ghi nhận phần AI hỗ trợ. Chỉ định người có quyền dừng đăng khi còn nghi ngờ và điều kiện để đăng.")
    },
    {
      theme: "Đánh giá một công cụ trước khi dùng",
      goal: "Em lập bộ thử riêng, tính tỉ lệ gắn nhãn đúng, kiểm tra căn cứ của lời AI và chọn dữ liệu cần gửi.",
      lessons: [
        lesson("Tách ví dụ mẫu và bộ thử", "Nhóm em dùng 20 thẻ mô tả rác để chỉnh yêu cầu phân loại cho AI. Em cần ước tính xem AI làm được đến đâu khi gặp vật mới.",
          "Ba bộ đều có nhãn chuẩn và có vật dễ nhầm. Em chọn bộ nào để chấm lần cuối?", "20 thẻ tả các vật khác, để riêng từ đầu", "20 thẻ ban đầu, xáo lại sau lần chỉnh cuối", "20 thẻ cũ, viết lại bằng cách diễn đạt khác",
          "Nhóm có thể đã chỉnh yêu cầu quá sát 20 vật cũ. Đổi lời hay đảo thẻ vẫn giữ nguyên các vật ấy. Bộ mới giúp thử khả năng áp dụng quy tắc.",
          "Trạm phân loại hộp theo chất liệu của thân hộp, giấy hoặc nhựa. Em làm 6 thẻ mẫu và 3 thẻ thử cho 9 vật giả định. Ghi nhãn riêng và giải thích một trường hợp dễ nhầm."),
        lesson("Độ chính xác khi gắn nhãn", "AI gắn nhãn rác cho 10 trong 20 tin. Mỗi tin bị gắn nhãn tạo một cảnh báo. Nhóm em kiểm tra 10 tin ấy và tìm thấy 7 tin rác thật. Ba bạn nhận cảnh báo nhầm.",
          "Trong số cảnh báo đã gửi, bao nhiêu phần trăm là đúng?", "7/10 = 70%", "3/10 = 30%", "7/20 = 35%",
          "Ta cần biết một cảnh báo đáng tin đến đâu. Mẫu số là 10 cảnh báo, tử số là 7 lần báo đúng. Lấy 3 chia cho 10 sẽ ra tỉ lệ báo nhầm.",
          "Em vẽ 10 ô cho các cảnh báo, đánh dấu đúng hoặc nhầm. Đặt một câu hỏi hình chưa trả lời được. Nêu hai khả năng về số tin rác bị bỏ lọt."),
        lesson("Ràng buộc cho lời đáp", "Phiếu của lớp chỉ ghi “Nộp trước ngày 8 tháng 5”. Em nhờ AI soạn tin nhắc hạn nộp và lệ phí. Em cần kiểm tra từng ý trước khi gửi.",
          "Em dặn AI thế nào để mọi khẳng định đều có căn cứ trên phiếu?", "Trích đúng cụm chỉ hạn, ghi rõ mục nào phiếu chưa nêu", "Chép ngày trên phiếu, coi đó là ngày cuối còn được nộp", "Trích đúng cụm chỉ hạn, coi phần phí để trống là miễn phí",
          "“Trước ngày 8” loại cả ngày 8. Phiếu chưa cho biết có thu phí hay miễn phí. Trích đúng lời phiếu giúp em nhận ra chi tiết AI tự thêm.",
          "AI viết “Nộp đến hết ngày 8 tháng 5, miễn phí”. Em lập bảng hai dòng gồm lời AI, chữ trên phiếu và điều còn thiếu. Viết lại tin nhắc cho lớp."),
        lesson("Tối thiểu hóa dữ liệu", "Câu lạc bộ nhờ AI vẽ biểu đồ lượt mượn theo thể loại. Mỗi lượt có một phiếu ghi họ tên, số điện thoại và thể loại. Một bạn có thể mượn nhiều lần.",
          "Em gửi bảng nào để AI vẽ đúng mà nhận ít dữ liệu nhất?", "Mỗi dòng ghi thể loại và tổng số lượt mượn", "Mỗi dòng ghi thể loại và số người từng mượn", "Mỗi dòng ghi mã bạn đọc, thể loại và số lượt",
          "Một người có thể tạo ra nhiều lượt mượn. Cộng lượt theo thể loại trước khi gửi giúp đếm đúng và giữ kín lịch sử mượn của từng bạn.",
          "Buổi sáng có 7 lượt mượn truyện, 3 lượt mượn sách khoa học, 2 lượt mượn sách lịch sử. Buổi chiều lần lượt là 5, 5, 2. Em lập bảng cả ngày, vẽ biểu đồ và nêu hai cột đã bỏ.")
      ],
      project: project("Phiếu thử trợ lý phân loại", "Trạm thu pin riêng và gom giấy sạch để tái chế. Thử cùng 8 thẻ mới, A và B đều đúng 6. A xếp 2 viên pin vào rác thường. B xếp nhầm 2 tờ giấy sạch vào rác thường.",
        "Em lập phiếu cho A và B. Ghi số đúng trên tổng số thẻ, tỉ lệ đúng và kiểu nhầm của mỗi phiên bản.", "Em so hậu quả của hai kiểu nhầm. Dù hai bên bằng điểm, em ưu tiên xử lý lỗi nào trước? Vì sao?", "Em đặt quy tắc chuyển thẻ cho người trực kiểm tra. Soạn thêm hai thẻ thử mới kèm nhãn chuẩn và lý do chọn.")
    },
    {
      theme: "Đánh giá công bằng và có trách nhiệm",
      goal: "Em kiểm tra nguồn AI trích, so tỉ lệ lỗi theo nhóm và phản biện kết luận. Em lập quy trình tiếp nhận yêu cầu xét lại.",
      lessons: [
        lesson("Truy xuất đúng đoạn", "Thư viện cần hướng dẫn trả sách tháng 6/2026. AI tìm trong hai thông báo và trích “Trả sách ở phòng 2.” Cách tìm đoạn tài liệu để trả lời gọi là truy xuất.",
          "Dựa vào hai thông báo, em kiểm tra lời AI thế nào?", "Tra nơi trả trong B vì B có hiệu lực vào tháng cần hỏi", "Tra nơi trả trong A vì AI đã trích đúng từng chữ của A", "Ghi cả hai nơi vì A và B cùng quy định việc trả sách",
          "AI tìm đúng chủ đề nhưng lấy câu từ bản hết hiệu lực. Phải chọn bản áp dụng vào tháng cần tra rồi mới đối chiếu địa điểm.",
          "Em làm hai phiếu cùng hỏi “Trả sách ở đâu?” cho tháng 6/2024 và tháng 6/2026. Ghi nơi trả, mã thông báo, thời gian áp dụng và câu trích."),
        lesson("Bỏ sót theo từng nhóm", "Em cân nhắc dùng AI tạo phụ đề cho hai nhóm. Mỗi nhóm mới thử một đoạn có 20 từ cần nhận ra. AI bỏ sót 2 từ ở A và 6 từ ở B.",
          "Khi báo tỉ lệ bỏ sót riêng từng nhóm, em có thể kết luận gì?", "Trong lần thử này, AI bỏ sót 10% số từ của A và 30% số từ của B.", "Trong lần thử này, AI bỏ sót 5% số từ của A và 15% số từ của B.", "Cách phát âm của nhóm B khiến AI bỏ sót từ nhiều gấp ba nhóm A.",
          "Mỗi nhóm có 20 từ cần nhận ra. Tỉ lệ sót ở A là 2/20 = 10%, ở B là 6/20 = 30%. Chênh lệch 20 điểm phần trăm trên hai đoạn này chưa cho biết nguyên nhân.",
          "Em lập kế hoạch thử lại trên giấy. Ghi số người, số từ, điều kiện thu và cách so hai nhóm. Nêu cách xin phép, rút lại sự đồng ý và thời điểm xóa bản thu."),
        lesson("Kết quả trông có vẻ liên quan", "Lớp A ôn với AI 30 phút, điểm trung bình từ 7 lên 8. Lớp B tự ôn 15 phút, từ 6 lên 7,5. Hai lớp làm cùng đề.",
          "Một bạn nói “Nhờ AI mà A tiến bộ hơn B”. Em phản biện thế nào?", "A tăng ít hơn B. Chưa thể kết luận AI giúp lớp A tiến bộ hơn.", "A hơn 0,5 điểm ở bài cuối, nên AI giúp A tăng thêm 0,5 điểm.", "B tăng nhiều hơn A 0,5 điểm, nên tự ôn hiệu quả hơn AI 0,5 điểm.",
          "A tăng 1 điểm, B tăng 1,5 điểm. Hai lớp khác cả điểm xuất phát lẫn thời gian ôn.",
          "Có 6 bạn đạt 6 điểm và 6 bạn đạt 7 điểm. Em chia hai nhóm để thử lại, ghi cách ôn, cách đo mức tăng và một yếu tố còn khó kiểm soát."),
        lesson("Quyền yêu cầu xem lại", "AI đánh dấu bài luận 90 chữ là “có thể do máy viết”. Người viết còn dàn ý và hai bản nháp.",
          "Trước khi chấm điểm, giáo viên nên tạo cơ hội cho người viết giải thích thế nào?", "Đọc bản nháp, nghe giải thích và cho người viết quyền yêu cầu xét lại", "Dùng ba công cụ, quyết định theo đa số rồi gửi báo cáo cho người viết", "Nhận giải trình, chỉ sửa điểm khi chạy lại công cụ cho kết quả khác",
          "Công cụ có thể lặp lại lỗi. Bản nháp và lời giải thích giúp giáo viên xem lại quá trình làm bài.",
          "Em ghi ba bước xử lý, nêu ai được xem, khi nào người viết phản hồi, ai xét lại và khi nào xóa hồ sơ.")
      ],
      project: project("Kiểm định trợ lý trả lời nội quy", "Tháng 3/2026, AI dẫn điều 2 và báo hạn mượn là 14 ngày. Em hãy kiểm tra.",
        "Em dẫn bản có hiệu lực, trả lời về hạn mượn và quyền gia hạn.", "Em thử ba câu hỏi (đủ dữ kiện, thiếu năm, hỏi về bản cũ). Ghi căn cứ và lời đáp hoặc câu hỏi lại.", "Em chọn người nhận phản ánh, nêu cách xác minh lỗi và khi nào cần tạm dừng AI.")
    },
    {
      theme: "Ra quyết định triển khai có căn cứ",
      goal: "Em so sánh AI với cách đang dùng và kiểm tra lại khi dữ liệu đổi. Em đặt điều kiện để thử, tạm dừng hoặc mở lại dịch vụ.",
      lessons: [
        lesson("Bắt đầu từ đường cơ sở", "Kết quả của trang hỏi đáp là đường cơ sở, tức mốc để so với AI. Phiếu tuyển sinh giả định T1 chỉ ghi “Lớp 10 nhận hồ sơ đến hết 30/6. Cần bản sao học bạ”.",
          "Em đo thế nào để cân nhắc cả lợi ích lẫn rủi ro khi đổi cách tư vấn?", "Dùng cùng bộ câu, so độ đúng, thời gian tra và từng lỗi nặng", "Dùng bộ câu hay gặp riêng của mỗi bên, so độ đúng và thời gian", "Dùng cùng bộ câu, so thời gian trung bình và số câu trả lời được",
          "Hai bộ câu có thể khác độ khó. Trên cùng một đề, số câu đúng cho biết kết quả chung. Xem từng lỗi mới biết người hỏi có thể lỡ việc gì.",
          "Về hạn, giấy tờ và phí, trang cũ ghi “hết 30/6, bản sao học bạ, miễn phí” sau 45 giây. AI đáp “hết 1/7, bản sao học bạ, chưa rõ” sau 15 giây. Em chấm từng câu trả lời theo T1 và đề xuất cách tư vấn."),
        lesson("Khi dữ liệu thay đổi", "Tháng 5, AI tư vấn đúng theo điều kiện học bổng từ 8 điểm. Với hồ sơ nộp từ 1/6, điểm tối thiểu là 8,5. Em cần duyệt lại lời tư vấn tháng 6.",
          "Sau khi cập nhật nguồn, em kiểm tra thế nào để phát hiện AI còn dùng mốc cũ?", "Lập đáp án theo ngày nộp, thử hồ sơ có kết quả thay đổi", "Dùng lại đáp án tháng 5, kiểm tra xem tỉ lệ đúng có ổn định", "Thử nhiều hồ sơ đạt 9 điểm, đối chiếu với quy định mới",
          "Hồ sơ 9 điểm đạt cả hai mốc nên AI dùng nhầm bản vẫn có thể trả lời đúng. Với điểm nằm giữa hai mốc, kết quả phải đổi theo ngày nộp.",
          "Em soạn hai lượt thử hồ sơ 8,2 điểm nộp ngày 31/5 và 1/6. Ghi căn cứ, kết quả dự kiến và đề xuất người duyệt. Chọn thêm 8,4, 8,5 hoặc 8,6 để kiểm tra điều kiện “từ 8,5 điểm”."),
        lesson("Dữ liệu gửi đi đâu?", "Nhà cung cấp AI muốn nhận mọi câu hỏi tư vấn để cải thiện mô hình. Có câu chứa mã hồ sơ hoặc chuyện gia đình. Em chỉ cần kiểm tra xem AI tra đúng hạn nộp lớp 10 không.",
          "Em thống nhất phương án nào với nhà cung cấp trước khi thử?", "Dùng câu hỏi giả định, nêu mục đích, quyền xem và hạn xóa", "Bỏ họ tên, gửi câu thật kèm mã hồ sơ và hẹn xóa sau một tuần", "Lọc câu thật về hạn nộp, cho lưu để tiếp tục cải thiện mô hình",
          "Mã hồ sơ hay chuyện riêng có thể làm lộ người hỏi. Câu hỏi giả định đủ để thử tra hạn. Dùng câu hỏi để cải thiện mô hình là một mục đích khác.",
          "Ba lượt thử cho kết quả đúng, sai, đúng. Em cần báo tỉ lệ đúng. Vẽ sơ đồ từ người hỏi qua AI đến sổ kết quả. Ghi dữ liệu tối thiểu, quyền xem và lúc xóa ở từng chặng."),
        lesson("Ngưỡng dừng và bàn giao", "Bản tin tuyển sinh T2 ghi hạn nộp đến hết 30/6. AI báo đến hết 3/7. Đây là câu sai duy nhất trong 20 câu thử. Mới có một bạn phản ánh.",
          "Em chọn ngưỡng dừng nào để kịp ngăn các bạn nộp trễ?", "Xác minh được một lỗi sai hạn thì dừng mục này và báo tổ tuyển sinh", "Khi tỉ lệ đúng xuống dưới 95% thì dừng mục này và báo tổ tuyển sinh", "Nhận đủ hai phản ánh trùng nhau thì dừng mục này và báo tổ tuyển sinh",
          "19/20 bằng 95% nên điều kiện “dưới 95%” chưa xảy ra. Đợi thêm phản ánh có thể quá muộn. Đối chiếu với T2 đã đủ để xác minh lỗi.",
          "Em soạn tin đính chính cho các bạn đã nhận lời cũ, kèm nguồn và nơi liên hệ. Viết câu thử và tiêu chí để tổ tuyển sinh quyết định mở lại.")
      ],
      project: project("Hội đồng duyệt thử nghiệm AI", "Trên cùng 20 câu tư vấn tuyển sinh giả định, trang hỏi đáp đúng 17 câu. AI đúng 18 câu nhưng sai một hạn nộp. Trường chưa giao ai xử lý phản ánh. Em cần đề xuất có nên mở thử.",
        "Em tính tỉ lệ đúng của hai bên và chênh lệch theo điểm phần trăm. Mô tả hậu quả của lỗi sai hạn. Em còn thiếu thông tin gì về lỗi của trang hỏi đáp?", "Em vẽ đường đi của dữ liệu từ câu hỏi đến bảng theo dõi, chỉ giữ phần cần thiết. Phân công người duyệt nguồn và người nhận phản ánh.", "Em viết quyết định có điều kiện cho hội đồng. Nêu ngưỡng dừng, cách đính chính với người nhận tin sai và phép thử phải đạt để mở lại.")
    }
  ];
})();
