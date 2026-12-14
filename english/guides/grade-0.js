"use strict";

// Each row follows the lesson order in curriculum.js.
TutorGuides.add(0, [
  { // 1. Album của gấu
    meaning: ["Baby", "Con nghe gọi ai?", "Em bé", "Bố", "Con tìm người nhỏ nhất trong hình nhé.", ["👶","👨"]],
    reason: ["Cú đang tìm em bé. Con chỉ vào ai trong ảnh?", "Em bé", "Mẹ", "Con chỉ em bé rồi gọi to nhé.", ["👶","👩"]],
    opening: "Hello",
    hint: "Con vẫy tay rồi gọi người vừa tới.",
    ask: ["Peekaboo! Somebody is hiding.", "Con hỏi xem ai đang trốn.", "Who is it?", "Muốn biết người nào, con hỏi ai vậy nhé."],
    verify: ["It’s Dad!", "Let’s call Dad.", "Let’s call Mum.", "Con nghe rồi gọi đúng người đang trốn.", "Hi, Dad!", "Nhớ giọng người xưng là bố hay mẹ."],
    later: [
      ["Mum is waving from the bus.", "Con vẫy tay chào mẹ trên xe.", "Bye, Mum!", "Xe sắp đi rồi. Con chào tạm biệt ai?"],
      ["Baby is awake. Say hello!", "Con chào người vừa ngủ dậy.", "Hello, Baby!", "Ai vừa thức giấc nhỉ?"]
    ]
  },
  { // 2. Ai gõ cửa?
    meaning: ["I’m Dad", "Ai đang nói?", "Bố", "Mẹ", "Người gõ cửa tự giới thiệu là bố.", ["👨","👩"]],
    reason: ["Bố đến rồi. Con làm gì để chào bố?", "Vẫy tay", "Nhắm mắt ngủ", "Vừa vẫy tay vừa gọi bố nhé.", ["👋","😴"]],
    hint: "Câu sau tiếng gõ cho biết nên chào ai.",
    ask: ["Tap, tap! I’m outside the toy house.", "Con hỏi xem đó có phải mẹ không.", "Is it Mum?", "Con đoán là mẹ rồi hỏi lại nhé."],
    verify: ["Yes, it’s Mum.", "Say hello to Mum.", "Say hello to Dad.", "Chào người vừa trả lời con.", "Hello, Mum!", "Con nghe xem Cú có đồng ý với điều con đoán không."],
    later: [
      ["Good morning! It’s Dad at the gate.", "Chào bố vào buổi sáng.", "Good morning, Dad!", "Con có thể bắt chước lời chào đầu tiên."],
      ["Grandma is here for tea!", "Con chào bà vừa đến chơi.", "Hi, Grandma!", "Con chào rồi gọi bà nhé."]
    ]
  },
  { // 3. Túi đi học
    meaning: ["the book", "Con tìm đồ vật nào?", "Sách", "Cặp", "Món này có nhiều trang để xem.", ["📘","🎒"]],
    reason: ["Con muốn xem tranh trong sách. Con làm gì?", "Mở sách", "Đeo cặp", "Mở từng trang để tìm tranh nhé.", ["📖","🎒"]],
    hint: "Đồ này có đầu nhọn để viết.",
    ask: ["I found something in the school bag.", "Hỏi Cú có tìm thấy sách không.", "A book?", "Con gọi tên sách và lên giọng hỏi nhé."],
    verify: ["No, it’s a pen.", "I can write with it.", "I can read its pages.", "Nói tên đồ vật Cú tìm được.", "A pen!", "Đồ này có mực hay có trang giấy?"],
    later: [
      ["Turn the pages. Is it a bag or a book?", "Con gọi tên thứ có trang để lật.", "A book!", "Con làm động tác lật trang thử xem."],
      ["Put your book in your bag. Where does it go?", "Con nói phải cất sách vào đâu.", "In my bag.", "Vật nào đựng được cả sách?"]
    ]
  },
  { // 4. Cho bạn mượn bút
    meaning: ["A pen", "Bạn cần mượn gì?", "Bút mực", "Sách", "Con tìm chiếc bút để viết bằng mực.", ["🖊️","📘"]],
    reason: ["Khi muốn mượn bút, con làm gì?", "Hỏi mượn", "Giật lấy", "Con nói tên đồ rồi thêm lời nhờ nhé."],
    hint: "Đổi món con cần rồi thêm tiếng nhờ.",
    ask: ["I can lend you one thing.", "Hỏi mượn Cú một cây bút chì.", "Can I have a pencil?", "Con muốn mượn để vẽ rồi tẩy đi được."],
    verify: ["Here’s a pencil.", "You can draw with it.", "You can wear it.", "Nói tên món Cú cho mượn.", "A pencil!", "Cầm món này trong tay để vẽ hay mặc lên người?"],
    later: [
      ["We’re drawing. Ask for the red pen.", "Con xin chiếc bút mực màu đỏ.", "A red pen, please.", "Nói màu trước tên bút rồi nhờ thật nhẹ nhàng."],
      ["Your paper is here. You need a pencil.", "Con hỏi mượn món còn thiếu.", "A pencil, please.", "Có giấy rồi, con cần gì để vẽ?"]
    ]
  },
  { // 5. Bạn nào đang vui?
    meaning: ["I’m sad", "Bạn đang thế nào?", "Buồn", "Vui", "Tìm khuôn mặt có nước mắt nhé.", ["😢","😄"]],
    reason: ["Gấu vừa nói mình buồn. Mặt nào hợp với lời gấu?", "Mặt sắp khóc", "Mặt buồn ngủ", "Gấu cần được an ủi, con thử làm mặt buồn nhé.", ["😢","😴"]],
    opening: "The bear is",
    hint: "Bạn đang cười hay khóc?",
    ask: ["I’m Teddy. I’m very quiet today.", "Con hỏi gấu có buồn không.", "Are you sad?", "Con đoán gấu đang buồn. Hãy hỏi gấu xem."],
    verify: ["No, I’m sleepy.", "I need a nap.", "I’m not sleepy at all.", "Nói xem gấu cần làm gì.", "Go to sleep.", "Khi buồn ngủ, gấu cần nghỉ hay chạy?"],
    later: [
      ["I’ve lost my toy. I feel sad.", "Con nói cảm xúc của bạn mất đồ chơi.", "You’re sad.", "Nghe từ chỉ cảm xúc ở cuối."],
      ["We found the kite! I’m happy now.", "Nói xem bạn cảm thấy thế nào khi tìm lại diều.", "You’re happy!", "Bạn có còn khóc nữa không?"]
    ]
  },
  { // 6. Xin chơi cùng
    meaning: ["play ball", "Bạn rủ chơi gì?", "Bóng", "Xếp hình", "Vật tròn này lăn được.", ["⚽","🧩"]],
    reason: ["Muốn chơi bóng cùng bạn, con làm gì?", "Mời bạn đến", "Cất bóng đi", "Con gọi bạn lại gần rồi cùng chơi."],
    hint: "Con có thể rủ bạn rồi gọi tên tàu.",
    ask: ["I have a new toy. Want to play?", "Con hỏi Cú có bóng không.", "A ball?", "Con gọi tên thứ tròn tròn và lên giọng hỏi."],
    verify: ["It’s a puzzle.", "Let’s fit the pieces together.", "Let’s kick it.", "Nói tên trò có các mảnh ghép.", "A puzzle!", "Mình ghép từng mảnh hay đá bằng chân?"],
    later: [
      ["Here’s a little boat. Invite me to play.", "Con rủ Cú chơi thuyền.", "Let’s play with the boat!", "Con rủ bạn rồi nói tên thuyền."],
      ["I’m all alone with my ball.", "Con mời bạn chơi bóng cùng con.", "Play ball with me!", "Con nhớ mời bạn chơi cùng nhé."]
    ]
  },
  { // 7. Giỏ trái cây
    meaning: ["An apple", "Gấu xin quả nào?", "Quả táo", "Quả chuối", "Táo tròn còn chuối dài cong.", ["🍎","🍌"]],
    reason: ["Gấu xin táo. Con đưa quả nào trong giỏ?", "Táo", "Lê", "Con chọn quả táo, rồi gọi tên quả nhé.", ["🍎","🍐"]],
    hint: "Con tìm quả lê, nhỏ ở trên và to ở dưới.",
    ask: ["I’d like some fruit.", "Hỏi xem Cú có muốn chuối không.", "A banana?", "Con thử mời Cú quả dài và cong."],
    verify: ["Yes, a banana, please.", "I’ll take a banana.", "I’ll take a pear.", "Nhắc lại quả Cú xin.", "A banana!", "Con nghe xem Cú vừa gọi quả nào."],
    later: [
      ["My lunch box has an apple and a pear. Give me the apple.", "Con gọi tên quả bạn xin.", "An apple!", "Nghe lại lời nhờ ở cuối nhé."],
      ["The monkey wants a yellow banana.", "Con đưa món khỉ muốn và nói tên quả.", "A banana!", "Khỉ muốn quả màu vàng nào?"]
    ]
  },
  { // 8. Quầy nước nhỏ
    meaning: ["I’d like milk", "Bạn vừa chọn gì?", "Sữa", "Nước lọc", "Bạn có hai món để chọn. Nghe món bạn xin ở cuối.", ["🥛","💧"]],
    reason: ["Nếu con thích nước lọc, con chỉ vào đâu?", "Giọt nước", "Cốc sữa", "Con được chọn món mình thích, có thể khác bạn.", ["💧","🥛"]],
    hint: "Gọi tên nước quả rồi nói lời nhờ.",
    ask: ["I’m thirsty. Can you help?", "Con hỏi Cú muốn sữa hay nước.", "Milk or water?", "Nói tên hai món và hỏi Cú chọn món nào."],
    verify: ["Water, please.", "I’d like water.", "I’d like milk.", "Nhắc lại đồ uống Cú đã gọi.", "Water for you.", "Cú chỉ xin một món. Con nghe lại lời đầu nhé."],
    later: [
      ["The bunny is thirsty. It wants milk.", "Con gọi đồ uống giúp thỏ.", "Milk, please.", "Thỏ muốn uống gì nhỉ?"],
      ["It’s hot. May I have some water?", "Con nhắc lại món bạn xin để Cú lấy.", "Water, please.", "Con nghe tên đồ uống trước khi câu hỏi kết thúc."]
    ]
  },
  { // 9. Mũ của ai?
    meaning: ["red hat", "Con tìm mũ màu gì?", "Đỏ", "Xanh dương", "Nhìn màu của hai chấm tròn trước nhé.", ["🔴","🔵"]],
    reason: ["Cùng màu đỏ, món nào đội trên đầu?", "Mũ đỏ", "Áo đỏ", "Con giả vờ đội mũ lên đầu nhé.", ["🔴🧢","🔴👕"]],
    opening: "It’s",
    hint: "Màu mới giống màu bầu trời ngày nắng.",
    ask: ["I have a new hat.", "Hỏi xem mũ Cú màu gì.", "What colour?", "Con đã biết đó là mũ, chỉ còn thiếu màu."],
    verify: ["It’s yellow.", "My hat is yellow.", "My hat is red.", "Nói lại màu mũ của Cú.", "It’s yellow.", "Mũ có màu giống quả chuối chín."],
    later: [
      ["Here’s a red scarf for the snowman.", "Con nói màu khăn của người tuyết.", "It’s red.", "Nghe từ chỉ màu ngay trước tên khăn."],
      ["The puppy has a blue cap. What colour is the cap?", "Nói màu mũ của cún.", "It’s blue.", "Màu nằm ngay trước tên chiếc mũ."]
    ]
  },
  { // 10. Mặc đồ cho thỏ
    meaning: ["boots", "Thỏ muốn tìm gì?", "Ủng", "Mũ", "Thỏ cần thứ đi ở chân.", ["🥾","🧢"]],
    reason: ["Thỏ sắp bước vào vũng nước. Món nào giữ chân khô?", "Ủng đi mưa", "Giày vải", "Thỏ cần đôi cao cổ để nước khỏi vào chân.", ["🥾","👟"]],
    opening: "Bunny needs",
    hint: "Thỏ cần che đầu khi nắng.",
    ask: ["Bunny has a bag of clothes.", "Hỏi trong túi có ủng không.", "Any boots?", "Hỏi tên món thỏ đi khi mưa."],
    verify: ["No boots. Just a cap.", "It goes on my head.", "It goes on my feet.", "Gọi tên món trong túi.", "A cap!", "Cú tìm được món đội ở đâu?"],
    later: [
      ["It’s wet outside. Teddy needs his boots.", "Con gọi tên món gấu đi khi trời ướt.", "His boots!", "Con nhìn xuống chân rồi nhớ tên món đi mưa."],
      ["Time for a walk. Where are my shoes?", "Con nhắc lại món bạn đang tìm.", "Your shoes!", "Nghe món cuối câu hỏi của bạn."]
    ]
  },
  { // 11. Tiếng kêu sau rèm
    meaning: ["the cat", "Con nghe tên bạn nào?", "Mèo", "Chó", "Mèo kêu meo meo.", ["🐱","🐶"]],
    reason: ["Ai sau rèm có thể kêu meo meo?", "Mèo", "Vịt", "Vịt kêu cạp cạp, con nghe lại tiếng đầu nhé.", ["🐱","🦆"]],
    opening: "A",
    hint: "Bạn này có mỏ và bơi được.",
    ask: ["Something is hiding under my chair.", "Con hỏi có phải mèo không.", "A cat?", "Con thử đoán bạn kêu meo meo."],
    verify: ["Woof, woof!", "It’s a dog.", "It’s a cat.", "Gọi tên con vật vừa sủa.", "A dog!", "Lần này con nghe tiếng sủa."],
    later: [
      ["Meow! Someone is in the basket.", "Con gọi con vật đang trốn trong giỏ.", "A cat!", "Bắt chước âm con nghe được rồi đoán."],
      ["A little duck says quack in the pond.", "Con nói tên con vật dưới ao.", "A duck!", "Bạn này vừa bơi vừa kêu cạp cạp."]
    ]
  },
  { // 12. Rối đoán con vật
    meaning: ["a dog", "Bạn đang hỏi về con gì?", "Chó", "Bò", "Bạn hỏi xem mình có phải chú chó không.", ["🐶","🐮"]],
    reason: ["Tiếng gâu gâu có khớp với tên chú chó không?", "Có", "Không", "Con sủa thử một tiếng để kiểm tra nhé."],
    hint: "Nghe tiếng kêu trước khi nghe rối đoán.",
    ask: ["I’m a farm puppet. Guess my animal!", "Con hỏi rối có phải bò không.", "Are you a cow?", "Con hỏi về con vật kêu ò ò nhé."],
    verify: ["Moo, moo!", "I’m a cow.", "I’m a dog.", "Nói lại tên con vật theo tiếng kêu.", "A cow!", "Gâu gâu hay ò ò nhỉ?"],
    later: [
      ["Meow! Am I a cat, little friend?", "Trả lời rối và gọi đúng tên con vật.", "Yes, a cat!", "Rối đoán có giống tiếng vừa kêu không?"],
      ["Quack! Am I a dog in the water?", "Con sửa lời rối bằng tên con vật đang bơi.", "No, a duck!", "Chó sủa, còn bạn này kêu cạp cạp."]
    ]
  },
  { // 13. Chìa khóa căn phòng
    meaning: ["the kitchen", "Con nghe tên phòng nào?", "Nhà bếp", "Phòng tắm", "Con tìm hình chiếc chảo để nấu ăn.", ["🍳","🛁"]],
    reason: ["Thỏ mang nồi đi nấu súp. Thỏ đến đâu?", "Bếp", "Phòng ngủ", "Thỏ mang nồi đến chỗ nấu ăn nhé.", ["🍳","🛏️"]],
    opening: "The",
    hint: "Phòng này có chiếc giường.",
    ask: ["I’m looking for Bunny in the house.", "Con hỏi thỏ ở đâu.", "Where’s Bunny?", "Hỏi về chỗ thỏ đang ở."],
    verify: ["Bunny is having a bath.", "Look in the bathroom.", "Look in the kitchen.", "Nói tên phòng thỏ đang tắm.", "The bathroom!", "Con nghĩ xem bồn tắm nằm ở phòng nào."],
    later: [
      ["Mum is cooking in the kitchen. Where is Mum?", "Con nói mẹ đang ở phòng nào.", "In the kitchen.", "Con nhớ chỗ mình nấu ăn nhé."],
      ["Teddy is asleep in the bedroom. Where is Teddy?", "Con tìm và nói phòng gấu ngủ.", "In the bedroom.", "Nghe tên phòng ở cuối câu kể."]
    ]
  },
  { // 14. Trốn dưới bàn
    meaning: ["under", "Con nghe từ chỉ phía nào?", "Ở dưới", "Ở trên", "Con chỉ tay xuống dưới nhé.", ["⬇️","⬆️"]],
    reason: ["Để tìm đồ chơi ở dưới bàn, con nhìn chỗ nào?", "Dưới gầm bàn", "Trên mặt bàn", "Con tưởng tượng mình cúi xuống tìm đồ nhé."],
    hint: "Đồ chơi đã chui vào hộp rồi.",
    ask: ["I hid my ball. Can you find it?", "Hỏi Cú quả bóng ở đâu.", "Where’s the ball?", "Con gọi tên bóng sau khi hỏi ở đâu."],
    verify: ["It’s on the chair.", "Look on the chair.", "Look under the chair.", "Con nói bóng ở trên hay dưới ghế.", "On the chair.", "Ghế vẫn là ghế, chỉ đổi chỗ trên và dưới."],
    later: [
      ["My sock is under the bed. Can you tell Dad?", "Con nói cho bố biết chiếc tất ở đâu.", "Under the bed.", "Con chỉ xuống dưới rồi gọi tên giường."],
      ["The kitten is in the basket. Where is it hiding?", "Nói chỗ mèo đang trốn.", "In the basket.", "Con nghe tên thứ đựng mèo."]
    ]
  },
  { // 15. Đi mua bánh
    meaning: ["Bread", "Gấu xin mua gì?", "Bánh mì", "Quyển sách", "Gấu muốn ăn một lát bánh.", ["🍞","📗"]],
    reason: ["Trong hai món, món nào ăn được vào bữa sáng?", "Bánh mì", "Bút chì", "Món để ăn khác với đồ để viết.", ["🍞","✏️"]],
    hint: "Con nhớ nói lời nhờ sau tên quả.",
    ask: ["My little shop is open.", "Con hỏi Cú còn bánh mì không.", "Any bread?", "Hỏi xem có món gấu vừa mua không nhé."],
    verify: ["No bread today. We have apples.", "Try an apple.", "Take some bread.", "Gọi tên món còn bán.", "An apple, please.", "Món nào xuất hiện sau khi Cú nói hết bánh?"],
    later: [
      ["The picnic basket needs bread. Ask the baker.", "Con mua bánh mì cho chuyến đi chơi.", "Bread, please!", "Con xin món người thợ bánh làm."],
      ["I’d like a pear for lunch. Can you order it?", "Con mua hộ bạn quả lê.", "A pear, please.", "Nghe tên quả bạn muốn ăn trưa."]
    ]
  },
  { // 16. Đèn giao thông đồ chơi
    meaning: ["red", "Đèn xe đồ chơi màu gì?", "Đỏ", "Xanh lá", "Con tìm chấm tròn đỏ nhé.", ["🔴","🟢"]],
    reason: ["Đèn đỏ bật lên. Xe đồ chơi làm gì?", "Dừng lại", "Chạy tiếp", "Con giữ xe đứng yên rồi hô lệnh."],
    opening: "Please",
    hint: "Đèn mới đã cho phép xe chạy.",
    ask: ["My toy car is waiting at a light.", "Hỏi Cú đèn màu gì.", "What colour is it?", "Con chưa biết màu đèn nên hỏi màu trước."],
    verify: ["The light is red.", "The car must stop.", "The car can go.", "Con nhắc xe đồ chơi phải làm gì.", "Stop now!", "Màu đèn này bảo xe đứng yên hay lăn bánh?"],
    later: [
      ["A toy train sees a red light.", "Con ra lệnh cho tàu đồ chơi.", "Stop, train!", "Hãy làm động tác giơ tay chặn tàu."],
      ["The toy bus has a green light.", "Con hô cho xe buýt đồ chơi đi.", "Go, bus!", "Xanh lá báo xe được lăn bánh."]
    ]
  },
  { // 17. Ô cửa thời tiết
    meaning: ["rainy", "Trời đang thế nào?", "Mưa", "Nắng", "Có giọt nước rơi từ mây xuống.", ["🌧️","☀️"]],
    reason: ["Khi ra ngoài lúc này, con mang theo gì để khỏi ướt?", "Ô", "Kính râm", "Giọt mưa rơi xuống, con mở ô che nhé.", ["☂️","🕶️"]],
    hint: "Bông trắng đang rơi ngoài cửa.",
    ask: ["I’m looking out of the window.", "Con hỏi Cú thời tiết thế nào.", "What’s the weather?", "Con hỏi xem ngoài trời thế nào."],
    verify: ["Snow is falling.", "It’s snowy.", "There’s no snow.", "Nói thời tiết theo thứ Cú nhìn thấy.", "It’s snowy.", "Cú nhìn thấy những bông trắng."],
    later: [
      ["Listen to the rain on the roof. What’s it like outside?", "Nghe tiếng trên mái, nói thời tiết.", "It’s rainy.", "Thứ gì rơi tí tách trên mái nhà?"],
      ["Lots of snow in the park! What’s the weather there?", "Con nói thời tiết trong công viên.", "It’s snowy!", "Con nhớ từ chỉ tuyết rồi nói trời thế nào."]
    ]
  },
  { // 18. Gọi mặt trời
    meaning: ["the sun", "Bạn nhìn thấy gì trên trời?", "Mặt trời", "Bông tuyết", "Con tìm vật tròn tỏa sáng nhé.", ["☀️","❄️"]],
    reason: ["Có mặt trời sáng rực, con chọn ô nào?", "Trời nắng", "Trời có tuyết", "Thấy mặt trời, con thử nói trời nắng nhé.", ["☀️","🌨️"]],
    hint: "Con vừa nghe giọt nước hay mặt trời?",
    ask: ["I’m at the beach. Ask me about the sky.", "Con hỏi Cú trời có nắng không.", "Is it sunny?", "Con hỏi xem Cú có thấy nắng không."],
    verify: ["Yes, I see the sun.", "It’s sunny.", "I can’t see the sun.", "Nhắc lại thời tiết ở bãi biển.", "It’s sunny!", "Con nghe xem Cú có thấy mặt trời không."],
    later: [
      ["I see the sun over the hills. What’s the weather?", "Con nói thời tiết trên đồi.", "It’s sunny.", "Nhớ xem cái gì tỏa sáng trên đồi."],
      ["Raindrops on my umbrella! Is it sunny or rainy?", "Nói thời tiết khi ô có những giọt mưa.", "It’s rainy.", "Con nghe xem thứ gì rơi lên ô."]
    ]
  },
  { // 19. Thỏ tập nhảy
    meaning: ["Clap", "Thỏ bảo con làm gì?", "Vỗ tay", "Chạy", "Hai bàn tay chạm nhau phát ra tiếng.", ["👏","🏃"]],
    reason: ["Muốn vỗ tay, con dùng gì?", "Hai tay", "Hai chân", "Con giơ hai bàn tay lên rồi vỗ nhẹ.", ["✋✋","🦶🦶"]],
    opening: "Let’s",
    hint: "Thỏ bật cả hai chân lên như thế nào?",
    ask: ["Let’s do an action together.", "Con hỏi Cú có muốn vỗ tay không.", "Shall we clap?", "Con có thể làm động tác rồi hỏi Cú."],
    verify: ["Yes, clap with me!", "Use your hands.", "Use your feet.", "Hô lại động tác cần hai bàn tay.", "Clap your hands!", "Nhớ âm thanh khi hai tay chạm nhau."],
    later: [
      ["The music starts. Clap for the dancers!", "Con vỗ tay và hô cho cả nhóm.", "Let’s clap!", "Con cổ vũ bằng hai bàn tay."],
      ["The frog says, “Jump with me!”", "Con nhắc bạn động tác của ếch.", "Let’s jump!", "Chân ếch bật lên rồi hạ xuống."]
    ]
  },
  { // 20. Huấn luyện viên tí hon
    meaning: ["Let’s run", "Huấn luyện viên hô làm gì?", "Chạy", "Vỗ tay", "Khi chạy, hai chân bước nhanh.", ["🏃","👏"]],
    reason: ["Bạn cần làm động tác nào theo lời vừa nghe?", "Chạy tại chỗ", "Đứng yên", "Con có thể giả vờ chạy bằng hai ngón tay.", ["🏃","🧍"]],
    opening: "Let’s",
    hint: "Cây đứng thẳng, con cũng thử đứng thẳng nhé.",
    ask: ["Coach Owl has a new game.", "Con hỏi Cú tiếp theo làm gì.", "What next?", "Con muốn biết lệnh tiếp theo."],
    verify: ["Jump twice!", "Two jumps.", "One jump.", "Con nhắc số lần phải nhảy.", "Two jumps!", "Con đếm một, hai khi nghe lệnh."],
    later: [
      ["The rabbit is running. Give the same order.", "Con hô cho rối chạy theo thỏ.", "Run, please!", "Con tưởng tượng hai chân bước thật nhanh."],
      ["The music stops. Tell your team to stop.", "Con hô cho đội dừng lại.", "Stop now!", "Nhạc đã im, cả đội đứng yên nhé."]
    ]
  },
  { // 21. Lên xe nào
    meaning: ["the bus", "Con cần lên xe nào?", "Xe buýt", "Xe đạp", "Xe chở nhiều khách và có trạm đón.", ["🚌","🚲"]],
    reason: ["Trong lời vừa nghe, con lên xe buýt hay tàu hỏa?", "Xe buýt", "Tàu hỏa", "Nghe tên xe sau tiếng chuông nhé.", ["🚌","🚂"]],
    opening: "A",
    hint: "Con nghe tiếng tàu ở đầu câu.",
    ask: ["I have a toy with wheels.", "Con hỏi đồ chơi có phải xe buýt không.", "Is it a bus?", "Con hỏi về chiếc xe chở nhiều khách."],
    verify: ["No, it’s a bike.", "It has two wheels.", "It’s a bus.", "Gọi tên món đồ chơi hai bánh.", "A bike!", "Con làm động tác đạp xe nào."],
    later: [
      ["The bus is at the school gate. What’s here?", "Con nói xe gì đang ở cổng trường.", "A bus!", "Nghe tên xe ở đầu câu."],
      ["Here’s a bike with a bell. What can you ride?", "Con gọi tên xe có chuông.", "A bike!", "Con nhớ xe mình đạp bằng chân."]
    ]
  },
  { // 22. Vé đi chơi
    meaning: ["to the zoo", "Bạn mua vé đi đâu?", "Sở thú", "Bãi biển", "Nghe nơi bạn chọn sau hai lời gợi ý.", ["🦁","🏖️"]],
    reason: ["Muốn xem sư tử ở sở thú, con chọn vé nào?", "Vé sở thú", "Vé đi biển", "Con tìm hình sư tử trên vé nhé.", ["🦁","🏖️"]],
    hint: "Muốn nhìn biển, con xin vé đến đâu?",
    ask: ["I have one ticket for our trip.", "Con hỏi Cú đi đâu.", "Where are we going?", "Mình chưa biết nơi sắp tới."],
    verify: ["To the beach!", "Let’s play in the sand.", "Let’s visit the zoo.", "Con nói mình sẽ đi đâu.", "To the beach!", "Nơi nào có cát bên bờ biển?"],
    later: [
      ["I want to see the monkeys. One zoo ticket, please.", "Con xin vé giúp bạn đi xem khỉ.", "Zoo, please!", "Khỉ đang chờ ở nơi có nhiều con vật."],
      ["We want to swim in the sea. Beach or zoo?", "Con chọn nơi cả nhóm muốn đến.", "The beach, please.", "Con chọn nơi có sóng biển nhé."]
    ]
  },
  { // 23. Con rồng đói
    meaning: ["a banana", "Rồng xin quả gì?", "Quả chuối", "Quả táo", "Rồng chọn quả dài cong.", ["🍌","🍎"]],
    reason: ["Rồng đói và xin chuối. Con mang gì tới?", "Chuối", "Cà rốt", "Nghe lại tên món sau lời rồng muốn ăn.", ["🍌","🥕"]],
    hint: "Thỏ muốn củ màu cam.",
    ask: ["I’m a little dragon. I’m hungry again.", "Con hỏi rồng muốn ăn gì.", "What do you want?", "Con muốn biết món rồng thích."],
    verify: ["An apple, please.", "I want an apple.", "I want a carrot.", "Nhắc lại món rồng xin.", "An apple!", "Con tìm thứ quả tròn rồng vừa gọi."],
    later: [
      ["A monkey asks for a banana at the picnic.", "Con nói tên món khỉ xin trong buổi dã ngoại.", "A banana!", "Khỉ xin loại quả con bóc vỏ."],
      ["The pony wants a carrot, not an apple.", "Con nói món ngựa con muốn ăn.", "A carrot!", "Món đầu tiên mới là món ngựa muốn nhé."]
    ]
  },
  { // 24. Kết truyện bằng lời bé
    meaning: ["sleepy", "Rồng cảm thấy thế nào?", "Buồn ngủ", "Vui cười", "Rồng ngáp và mắt muốn khép lại.", ["😴","😄"]],
    reason: ["Nếu chọn cho rồng ngủ, con đưa rồng đến đâu?", "Giường", "Sân chơi", "Con có thể kết thúc câu chuyện bằng một lời chúc ngủ ngon.", ["🛏️","⚽"]],
    hint: "Rồng mở mắt rồi, con mời rồng làm gì?",
    ask: ["I’m the dragon in your story.", "Hỏi rồng có buồn ngủ không.", "Are you sleepy?", "Con hỏi xem mắt rồng có muốn khép lại không."],
    verify: ["Yes, I need a nap.", "It’s time for bed.", "It’s time to run.", "Con nói lời chúc rồng đi ngủ.", "Good night, dragon!", "Rồng vừa xin ngủ một giấc."],
    later: [
      ["The little bear yawns. End the story at bedtime.", "Con chúc gấu ngủ ngon.", "Good night, Bear!", "Gấu đã ngáp. Con nói lời cuối ngày."],
      ["The sun is up. The dragon wants to play ball.", "Con kết truyện bằng lời mời chơi bóng.", "Let’s play ball!", "Lần này rồng đã tỉnh. Con rủ rồng chơi gì?"]
    ]
  }
]);
