"use strict";

// Each grade has stand-alone speaking tasks. "lesson" is the number shown to students.
// Only the situation and task are visible before the learner opens the example.
const speakingSituations = [
  [ // Mẫu giáo
    {
      lesson: 2, title: "Có ai ngoài cửa?",
      audio: "Knock, knock! It’s Mum!",
      task: "Con nghe ai vừa đến rồi chào người ấy bằng tiếng Anh nhé.",
      example: "Hi, Mum!",
      check: "Mẹ đến rồi. Con đã chào mẹ chưa?",
    },
    {
      lesson: 12, title: "Đoán tiếng kêu",
      audio: "Meow, meow! Am I a dog?",
      task: "Bạn đoán là chó. Con giả tiếng kêu rồi gọi tên con vật thật bằng tiếng Anh nhé.",
      example: "Meow! A cat!",
      check: "Con vật kêu meo meo là mèo. Con gọi được tên mèo chưa?",
    },
    {
      lesson: 20, title: "Làm theo bạn",
      audio: "Can you clap twice?",
      task: "Con làm theo bạn. Mỗi lần vỗ tay, con hô tên động tác bằng tiếng Anh nhé.",
      example: "Clap, clap!",
      check: "Con đã vừa hô vừa vỗ tay hai lần chưa?",
    },
  ],
  [ // Lớp 1
    {
      lesson: 2, title: "Ảnh gia đình",
      audio: "My sister has a ball.",
      task: "Con đóng vai bạn trong bài, giới thiệu người cầm bóng bằng tiếng Anh.",
      example: "She’s my sister.",
      check: "Người cầm bóng là chị hoặc em gái. Con đã giới thiệu đúng người chưa?",
    },
    {
      lesson: 12, title: "Con vật dưới nước",
      audio: "Look! The fish can swim.",
      task: "Con nói bằng tiếng Anh xem chú cá làm được gì. Giấu tên con vật để bạn đoán nhé.",
      example: "It can swim.",
      check: "Bạn cần nghe được từ chỉ động tác bơi.",
    },
    {
      lesson: 20, title: "Rối làm sai động tác",
      audio: "Please clap!",
      task: "Rối lại nhảy mất rồi. Con nhắc rối bằng tiếng Anh, nhớ nói thật lịch sự.",
      example: "Clap, please!",
      check: "Con đã nhắc rối vỗ tay và thêm lời đề nghị lịch sự chưa?",
    },
  ],
  [ // Lớp 2
    {
      lesson: 2, title: "Tấm thiệp mới",
      audio: "This card is for Grandma. She likes flowers.",
      task: "Con nói bằng tiếng Anh xem thiệp tặng ai và người ấy thích gì.",
      example: "It’s for Grandma. She likes flowers.",
      check: "Con đã nói cả người nhận là bà và món bà thích là hoa chưa?",
    },
    {
      lesson: 12, title: "Đố bạn con gì",
      audio: "Look at the yellow duck. The duck can swim.",
      task: "Con đố bạn bằng tiếng Anh. Nói màu sắc và một việc con vật làm được, giữ bí mật tên nó nhé.",
      example: "It’s yellow. It can swim.",
      check: "Bạn đã nghe được hai gợi ý là màu vàng và biết bơi chưa?",
    },
    {
      lesson: 20, title: "Đổi ngày đi chơi",
      audio: "Can you play on Friday?",
      task: "Thứ Sáu con bận, Chủ nhật con rảnh. Con trả lời bạn và hẹn ngày khác bằng tiếng Anh.",
      example: "Sorry, I’m busy. How about Sunday?",
      check: "Con đã từ chối thứ Sáu và rủ bạn chơi vào Chủ nhật chưa?",
    },
  ],
  [ // Lớp 3
    {
      lesson: 2, title: "Bữa sáng nhà bạn",
      audio: "My brother makes pancakes for breakfast.",
      task: "Đóng vai người kể. Nói ai làm món gì rồi hỏi bạn một câu về bữa sáng.",
      example: "My brother makes pancakes. What do you have for breakfast?",
      check: "Em đã giới thiệu anh hoặc em trai, món bánh và đặt một câu hỏi cho bạn chưa?",
    },
    {
      lesson: 12, title: "Bản tin về gấu trúc",
      audio: "The panda eats bamboo. It sleeps under a tree.",
      task: "Làm phóng viên, kể lại gấu trúc ăn gì và ngủ ở đâu.",
      example: "The panda eats bamboo and sleeps under a tree.",
      check: "Em đã kể cả món tre mà gấu trúc ăn và chỗ ngủ dưới gốc cây chưa?",
    },
    {
      lesson: 20, title: "Luật chơi mới",
      audio: "Stand behind the line. Roll the ball to a friend.",
      task: "Em là trọng tài. Nhắc bạn đứng ở đâu và đưa bóng cho ai bằng cách nào.",
      example: "Stand behind the line. Roll the ball to your friend.",
      check: "Người chơi cần đứng sau vạch rồi lăn bóng cho bạn. Em đã nói rõ cả hai việc chưa?",
    },
  ],
  [ // Lớp 4
    {
      lesson: 2, title: "Đổi việc cho nhau",
      audio: "I can wash the apples, but I can’t carry the drinks.",
      task: "Em làm được cả hai việc. Hãy đáp lại bạn, chia mỗi người một việc phù hợp.",
      example: "You can wash the apples. I can carry the drinks.",
      check: "Bạn rửa được táo. Em có nhận phần mang đồ uống mà bạn chưa làm được không?",
    },
    {
      lesson: 12, title: "Chỗ ở cho thỏ",
      audio: "Both homes have shade. Only the second one has fresh water.",
      task: "Chọn một trong hai chuồng thỏ, giải thích lý do và đề nghị thêm một vật.",
      example: "I’d choose the second home because it has fresh water. I’d add a little bed.",
      check: "Cả hai đều có bóng râm. Em đã nói đến điểm khác nhau là nước sạch và đề xuất một vật chưa?",
    },
    {
      lesson: 20, title: "Lời kể của thủ môn",
      audio: "I saved the ball in the last minute. I felt surprised.",
      task: "Tường thuật lại việc thủ môn làm, thời điểm và cảm xúc của bạn ấy.",
      example: "The goalkeeper saved the ball in the last minute and felt surprised.",
      check: "Em đã kể đúng pha cứu bóng vào phút cuối và cảm giác bất ngờ chưa?",
    },
  ],
  [ // Lớp 5
    {
      lesson: 2, title: "Phỏng vấn ông",
      audio: "We made paper kites and flew them in a field.",
      task: "Hỏi ông thêm một câu về việc thả diều. Sau đó kể lại cho bạn nghe hai điều đã biết.",
      example: "Who flew kites with you? Grandpa made paper kites and flew them in a field.",
      check: "Em đã kể được loại diều và nơi thả chưa? Câu hỏi của em có giúp tìm thêm điều mới không?",
    },
    {
      lesson: 12, title: "Chiếc ghế cố định",
      audio: "The bench is fixed to the ground near a nest. There are spare chairs by the gate, far from the nest.",
      task: "Đề nghị một cách ngồi nghỉ mà vẫn để chim yên. Giải thích vì sao cách của em làm được.",
      example: "We can sit on the chairs by the gate. We can’t move the bench, and the gate is away from the nest.",
      check: "Ghế dài gắn chặt xuống đất. Em đã tìm được chỗ nghỉ khác và giải thích cách tránh làm phiền chim chưa?",
    },
    {
      lesson: 20, title: "Về đích bất ngờ",
      audio: "Red led at first. Blue won by two seconds.",
      task: "Bình luận diễn biến cuộc đua. Nêu đội dẫn đầu lúc đầu, đội về nhất và khoảng cách.",
      example: "Red led at first, but Blue won by two seconds.",
      check: "Em có tách được lúc Đỏ dẫn đầu và lúc Xanh thắng cách biệt hai giây không?",
    },
  ],
  [ // Lớp 6
    {
      lesson: 2, title: "Bữa tối sớm hơn",
      audio: "Dinner starts at six today. Please set the table ten minutes before dinner.",
      task: "Nhắn cho em nhỏ việc cần làm và giờ cụ thể để bắt đầu.",
      example: "Let’s set the table at five fifty. That’s ten minutes before dinner.",
      check: "Bữa tối lúc sáu giờ. Em đã lùi mười phút về năm giờ năm mươi và nói rõ việc cần làm chưa?",
    },
    {
      lesson: 12, title: "Khách thăm trạm cứu hộ",
      audio: "The young deer rests after lunch. Quiet visits are welcome in the morning.",
      task: "Rủ bạn đến thăm nai vào thời điểm phù hợp. Nêu lý do và nhắc cách giữ yên tĩnh.",
      example: "Let’s go in the morning because the deer rests after lunch. We can speak softly.",
      check: "Lịch mới dành buổi sáng cho khách. Em đã giải thích lý do và nói cách tránh làm ồn chưa?",
    },
    {
      lesson: 20, title: "Trận đấu đổi giờ",
      audio: "The match now starts at ten. Players must arrive fifteen minutes early.",
      task: "Báo cho đồng đội cả giờ có mặt và giờ thi đấu theo lịch mới.",
      example: "Please arrive at nine forty-five. The match starts at ten.",
      check: "Cầu thủ cần đến sớm. Em đã lùi 15 phút từ 10 giờ để ra 9 giờ 45 chưa?",
    },
  ],
  [ // Lớp 7
    {
      lesson: 2, title: "Dì đổi ngày hẹn",
      audio: "My aunt can only come on Friday afternoon. The museum closes at noon. The park is open until six.",
      task: "Đề nghị một thời gian và địa điểm để cả nhà đi cùng nhau. Giải thích lựa chọn bằng hai dữ kiện.",
      example: "Let’s meet at the park at three on Friday. My aunt is free then and the park is open until six.",
      check: "Dì rảnh chiều thứ Sáu, bảo tàng đã đóng cửa từ trưa. Em có chọn giờ đi công viên trước sáu giờ chiều không?",
    },
    {
      lesson: 12, title: "Ca trực ngày nóng",
      audio: "The keeper still changes the water twice a day. On hot days, she checks it at three instead of noon.",
      task: "Bàn giao ca trực. Nói việc nào giữ nguyên và giờ nào đã được đổi trong ngày nóng.",
      example: "She still changes the water twice a day. On hot days she now checks it at three instead of noon.",
      check: "Số lần thay nước giữ nguyên. Em có phân biệt việc thay nước với lần kiểm tra chuyển sang ba giờ không?",
    },
    {
      lesson: 20, title: "Đổi địa điểm tập",
      audio: "The pitch is dry now, but the sports hall is closed. The match is still on Friday.",
      task: "Nhắn cho đội nơi có thể tập hôm nay, lý do và lịch thi đấu còn hiệu lực.",
      example: "Let’s practise outside today. The pitch is dry and the hall is closed. We still play on Friday.",
      check: "Sân đã khô, nhà tập đóng cửa. Em đã đổi chỗ tập và giữ lịch thi đấu vào thứ Sáu chưa?",
    },
  ],
  [ // Lớp 8
    {
      lesson: 2, title: "Hai đường đến trường",
      audio: "Grandma walked for twenty minutes. I spend ten minutes waiting and ten minutes on the bus.",
      task: "So sánh cách đi và tổng thời gian của hai người. Hỏi thêm một điều trước khi nhận xét chuyến nào dễ chịu hơn.",
      example: "Both trips take twenty minutes if we include the wait. Grandma walked and I take a bus. Is the bus crowded?",
      check: "Em có tính cả mười phút chờ xe không? Hai chuyến dài bằng nhau, còn mức độ thoải mái cần thêm thông tin.",
    },
    {
      lesson: 12, title: "Đếm chim ở hai nơi",
      audio: "We watched for one hour each time. Last month we counted eight birds by the pond. Today we counted twelve in the woods.",
      task: "So sánh hai lần đếm, nêu yếu tố có thể ảnh hưởng kết quả và đề nghị cách quan sát lần tới.",
      example: "We counted four more birds, but we changed locations. Let’s watch the same spot for an hour each time.",
      check: "Thời lượng đã bằng nhau, địa điểm lại khác. Em có đề xuất giữ cùng địa điểm trước khi kết luận số chim tăng không?",
    },
    {
      lesson: 20, title: "Chọn người dẫn buổi tập",
      audio: "Today we need someone to teach shooting. Maya runs shooting drills. Lin explains the rules to new players.",
      task: "Đề cử người hướng dẫn hôm nay. Gắn lựa chọn với mục tiêu buổi tập và đề xuất một vai trò cho bạn còn lại.",
      example: "I’d ask Maya to lead because she runs shooting drills. Lin could help beginners understand the rules.",
      check: "Lời đề cử đã dựa vào mục tiêu tập sút bóng chưa? Em có tận dụng được thế mạnh của người còn lại không?",
    },
  ],
  [ // Lớp 9
    {
      lesson: 2, title: "Thêm điều khoản bảo hành",
      audio: "A repair costs half as much as a replacement. The repair now includes a six-month warranty on parts only.",
      task: "Nêu lựa chọn tạm thời, điều khoản giúp em bớt lo và một chi phí cần hỏi thêm.",
      example: "I’d consider the repair because it costs half as much and parts are covered for six months. Would we still pay for labour?",
      check: "Bảo hành chỉ gồm linh kiện trong sáu tháng. Em đã tách phần được bảo hành khỏi khoản còn phải hỏi, chẳng hạn tiền công, chưa?",
    },
    {
      lesson: 12, title: "Lối đi theo mùa",
      audio: "Birds nest by the lake from March to May. The longer inland path is open all year.",
      task: "Đề xuất lịch mở đường theo mùa. Nói rõ lợi ích cho chim, một bất tiện và cách giảm bất tiện đó.",
      example: "I’d close the lakeside route from March to May to protect nests. The inland walk is longer, so I’d add benches along it.",
      check: "Em đã dùng đúng thời gian chim làm tổ và giải thích cách giúp khách phải đi xa hơn chưa?",
    },
    {
      lesson: 20, title: "Thêm dữ liệu về đội bóng",
      audio: "The coach and players stayed the same. We won more games, but this season we played twice as many matches.",
      task: "Nêu điều quan sát được, giới hạn của số trận thắng và một phép so sánh hợp lý hơn.",
      example: "We won more games, but we had twice as many chances to win. I’d compare the percentage of games won in each season.",
      check: "Tổng số trận đã tăng gấp đôi. Em có đề nghị so tỉ lệ thắng trước khi kết luận đội chơi tốt hơn không?",
    },
  ],
];

if (typeof module !== "undefined" && module.exports) module.exports = speakingSituations;
