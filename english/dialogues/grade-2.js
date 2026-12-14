"use strict";

TutorDialogue.add(2, [
  [ // 1. Chiếc bánh sinh nhật
    ["Which birthday cake? Grandma’s or Grandpa’s?","Grandma|👵","Grandpa|👴"],
    ["{Grandma loves yellow. Which colour icing?|Grandpa loves green. Which colour icing?}","{Yellow, please.|Green, please.}","Chọn màu kem theo ý người nhận."],
    ["We need candles. Ask how many.","How many candles?","Hỏi số nến."],
    ["{Two big ones.|Three little ones.} Tell the baker.","{Two candles, please.|Three candles, please.}","Nhờ lấy đúng số nến."],
    ["Here comes {Grandma|Grandpa}! What do we say?","{Happy birthday, Grandma!|Happy birthday, Grandpa!}","Chúc mừng sinh nhật."]
  ],
  [ // 2. Lời chúc cho ai
    ["Who gets our card? Mum or Dad?","Mum|👩","Dad|👨"],
    ["{Mum likes music. What does she like?|Dad likes football. What does he like?}","{She likes music.|He likes football.}","Nhắc sở thích."],
    ["{A guitar or a ball for the picture?|A ball or a guitar for the picture?}","{A guitar.|A ball.}","Chọn hình theo sở thích."],
    ["We forgot the colour. Ask me.","What colour?","Hỏi màu cần tô."],
    ["Red, please. Tell Jo who it’s for and why.","{For Mum. She likes music.|For Dad. He likes football.}","Nói người nhận và sở thích."]
  ],
  [ // 3. Trực nhật lớp
    ["Class jobs! Board or desks?","board|🟩","desks|🪑"],
    ["{There’s chalk on the board. What can you do?|There are books on the desks. What can you do?}","{Clean the board.|Put the books away.}","Nêu việc con làm."],
    ["I need a job too. Tell me to close the door.","Close the door, please.","Nhờ Cú đóng cửa."],
    ["It’s stuck! Ask Kim for help.","Can you help us?","Nhờ bạn giúp."],
    ["All done. What was your job again?","{Clean the board.|Put the books away.}","Nhắc việc ban đầu."]
  ],
  [ // 4. Nhờ bạn giúp
    ["What fell off the desk? Pencils or books?","pencils|✏️","books|📚"],
    ["{Three pencils rolled away. How many?|Two books fell down. How many?}","{Three pencils.|Two books.}","Đếm số đồ rơi."],
    ["I can help. What shall I pick up?","{Can you pick up the pencils?|Can you pick up the books?}","Nhờ Cú nhặt đồ."],
    ["{I only found two.|I only found one.} How many are missing?","One.","Còn thiếu mấy món?"],
    ["It’s under your chair. Ask me to get it.","Can you get it, please?","Nhờ Cú lấy món cuối."]
  ],
  [ // 5. Ai thích gì
    ["Which friend is on stage? May or Tom?","May|🎨","Tom|🕺"],
    ["{May draws a cat. What does May like?|Tom dances to a song. What does Tom like?}","{She likes drawing.|He likes dancing.}","Đoán sở thích của bạn."],
    ["I want to join. Ask what I like.","What do you like?","Hỏi sở thích của Cú."],
    ["I like singing. Tell {May|Tom} about me.","Owl likes singing.","Kể lại với bạn."],
    ["Let’s do a show together! What can {May|Tom} do?","{May can draw.|Tom can dance.}","Đề nghị việc bạn có thể làm."]
  ],
  [ // 6. Câu lạc bộ đôi bạn
    ["Our club needs a name. Art or Music?","Art|🎨","Music|🎵"],
    ["{Art Club is open! What shall we draw?|Music Club is open! What shall we sing?}","{Let’s draw a cat!|Let’s sing a song!}","Đề nghị một hoạt động."],
    ["A friend is outside. Invite her.","Come and join us!","Rủ bạn vào chơi."],
    ["She looks shy. Ask what she likes.","What do you like?","Hỏi sở thích của bạn."],
    ["{I like dogs, she says.|I like songs about birds, she says.} Change the plan.","{Let’s draw a dog!|Let’s sing about birds!}","Đổi hoạt động cho hợp ý bạn."]
  ],
  [ // 7. Cửa hàng trái cây
    ["Choose a basket. Bananas or apples?","bananas|🍌","apples|🍎"],
    ["{Two bananas for Jo. What does Jo want?|Three apples for Jo. What does Jo want?}","{Two bananas.|Three apples.}","Nhắc đơn của Jo."],
    ["Add a pear for me. What’s our order?","{Two bananas and a pear.|Three apples and a pear.}","Gộp hai đơn."],
    ["The basket is heavy. Ask for a bag.","Can I have a bag?","Xin một chiếc túi."],
    ["Here you are! How many pieces of fruit altogether?","{Three.|Four.}","Đếm tất cả."]
  ],
  [ // 8. Khách đổi ý
    ["Hello, customer! Apples or pears?","apples|🍎","pears|🍐"],
    ["{Only one apple left. How many apples?|Only one pear left. How many pears?}","{One apple.|One pear.}","Nhắc số quả còn lại."],
    ["You need two of a kind. Ask for {pears|apples} instead.","{Two pears, please.|Two apples, please.}","Đổi sang hai quả cùng loại khác."],
    ["{Two pears here. Is that right?|Two apples here. Is that right?}","Yes, thank you.","Xác nhận đơn mới."],
    ["We have bags. Ask for a small one.","Can I have a small bag?","Xin túi nhỏ."]
  ],
  [ // 9. Tìm áo thất lạc
    ["Which jacket did you lose? Green or red?","green|🟢","red|🔴"],
    ["{Your green one has two pockets. How many?|Your red one has one pocket. How many?}","{Two pockets.|One pocket.}","Nói số túi áo."],
    ["I found a blue jacket. Is it yours?","{No, mine is green.|No, mine is red.}","Từ chối và nói đúng màu."],
    ["I have a {green|red} one. Ask about pockets.","How many pockets does it have?","Hỏi xem áo có mấy túi."],
    ["{Two pockets.|One pocket.} Is this the one?","Yes, it’s mine. Thank you!","Nhận lại áo."]
  ],
  [ // 10. Quầy đồ thất lạc
    ["At the lost property desk. Bag or cap?","bag|🎒","cap|🧢"],
    ["{The bag is blue. What colour is it?|The cap is black. What colour is it?}","{It’s blue.|It’s black.}","Mô tả màu cho người tìm."],
    ["Here comes Ben. Ask if it’s his.","Is this yours?","Hỏi có phải của bạn."],
    ["No, mine is red. What colour is Ben’s?","{His bag is red.|His cap is red.}","Nhắc màu đồ Ben mất."],
    ["Jo lost a {blue bag|black cap}. Ask Jo now.","Jo, is this yours?","Kiểm tra lại với Jo."]
  ],
  [ // 11. Chân dung con vật
    ["Which pet shall we draw? Rabbit or cat?","rabbit|🐇","cat|🐈"],
    ["{The rabbit has long ears. Tell the artist.|The cat has small ears. Tell the artist.}","{It has long ears.|It has small ears.}","Tả đôi tai."],
    ["We need a tail. Ask how long it is.","Is the tail long?","Hỏi về đuôi."],
    ["{No, it’s short.|Yes, it’s long.} Tell the artist.","{It has a short tail.|It has a long tail.}","Tả đuôi."],
    ["How will we know it’s a {rabbit|cat}? Give two clues.","{Long ears and a short tail.|Small ears and a long tail.}","Ghép hai đặc điểm."]
  ],
  [ // 12. Đố bạn trong chuồng
    ["Where is our mystery animal? Pond or tree?","pond|💧","tree|🌳"],
    ["{It’s green and jumps into the pond. Guess!|It has wings and sings in the tree. Guess!}","{A frog!|A bird!}","Đoán tên con vật."],
    ["Don’t tell Jo its name. Give one clue.","{It’s green.|It has wings.}","Gợi ý đặc điểm cho Jo."],
    ["Jo needs another clue. Ask what it can do.","What can it do?","Hỏi về hành động."],
    ["{It jumps high.|It flies high.} Now give Jo both clues.","{It’s green and it can jump.|It has wings and it can fly.}","Nói cả hai gợi ý."]
  ],
  [ // 13. Bản đồ phòng ngủ
    ["Draw a room. Start with a bed or a desk?","bed|🛏️","desk|✏️"],
    ["{A lamp next to the bed. Where is it?|A lamp on the desk. Where is it?}","{Next to the bed.|On the desk.}","Nêu vị trí đèn."],
    ["There’s a book too. Ask where it goes.","Where does the book go?","Hỏi chỗ đặt sách."],
    ["Under the chair. Tell your drawing partner.","Put it under the chair.","Chỉ bạn vẽ sách."],
    ["Wait! I drew the lamp under the chair. Help!","{The lamp is next to the bed.|The lamp is on the desk.}","Sửa vị trí đèn."]
  ],
  [ // 14. Tìm kho báu ở nhà
    ["Pick a treasure clue. Door or window?","door|🚪","window|🪟"],
    ["{A box is next to the door. Where?|A bag is under the window. Where?}","{Next to the door.|Under the window.}","Nói nơi cần tìm."],
    ["It’s locked. Ask for the key.","Can I have the key?","Xin chìa khóa."],
    ["Here you are. Open the {box|bag}! What do you see? A star!","A star!","Nói tên kho báu."],
    ["Teddy missed it. Where was the star?","{In the box by the door.|In the bag under the window.}","Kể rõ chỗ giấu."]
  ],
  [ // 15. Đi một đoạn phố
    ["On our map, choose a stop. Tree or shop?","tree|🌳","shop|🏪"],
    ["{Go straight to the tree. Where do we stop?|Go straight to the shop. Where do we stop?}","{At the tree.|At the shop.}","Nói mốc dừng."],
    ["There are two paths. Ask which way to turn.","Left or right?","Hỏi hướng rẽ."],
    ["{Turn left.|Turn right.} Tell Jo the way from the start.","{Go straight. Turn left at the tree.|Go straight. Turn right at the shop.}","Chỉ đường bằng hai bước."],
    ["Jo turns {right|left}. Is that correct?","{No, turn left!|No, turn right!}","Sửa hướng giúp Jo."]
  ],
  [ // 16. Đưa thư
    ["Deliver a letter to the school or the library?","school|🏫","library|📚"],
    ["{The school is past the park. What do we pass?|The library is past the pond. What do we pass?}","{The park.|The pond.}","Nhắc mốc phải đi qua."],
    ["The map is torn. Ask where to turn.","Where do I turn?","Hỏi chỗ rẽ."],
    ["{Right at the park.|Left at the pond.} Guide the postman.","{Go straight and turn right at the park.|Go straight and turn left at the pond.}","Nhắc đường cho bác đưa thư."],
    ["Here’s the letter. Who is it for?","{For the school.|For the library.}","Xác nhận nơi nhận."]
  ],
  [ // 17. Túi đồ ngày mưa
    ["A rainy trip! Walk or ride the bus?","walk|🚶","bus|🚌"],
    ["{Your coat isn’t waterproof. What do you need?|It’s wet at the bus stop. What could cover you?}","{A raincoat, please.|An umbrella, please.}","Chọn đồ giữ khô."],
    ["We have a {raincoat|big umbrella}. Ask to borrow it.","Can I borrow it?","Hỏi mượn món đó."],
    ["Yes! There are puddles too. Boots or sandals?","Boots, please.","Chọn đồ đi qua vũng nước."],
    ["Tell Mum what’s in the bag.","{A raincoat and boots.|An umbrella and boots.}","Kể đủ hai món."]
  ],
  [ // 18. Dự báo hai ngày
    ["Shall we check today or tomorrow first?","today|📅","tomorrow|📅➡️"],
    ["{Today is sunny. What’s it like today?|Tomorrow will be rainy. What’s it like tomorrow?}","{It’s sunny.|It will be rainy.}","Nhắc thời tiết theo ngày."],
    ["Ask about the other day.","{What about tomorrow?|What about today?}","Hỏi ngày còn lại."],
    ["{Rain tomorrow.|Sun today.} When can we play outside in the sun?","Today.","Chọn ngày có nắng."],
    ["I forgot the forecast. Tell me both days.","It’s sunny today and rainy tomorrow.","Nói thời tiết cả hai ngày."]
  ],
  [ // 19. Lịch tập của Ben
    ["Ben has two practice days. Monday or Friday first?","Monday|📅 T2","Friday|📅 T6"],
    ["{Ben swims on Monday. What does he do?|Ben plays ball on Friday. What does he do?}","{He swims.|He plays ball.}","Nói hoạt động của Ben."],
    ["Ask Ben about the other day.","{What do you do on Friday?|What do you do on Monday?}","Hỏi Ben ngày còn lại."],
    ["{I play ball on Friday.|I swim on Monday.} When does Ben swim?","On Monday.","Nhắc ngày đi bơi."],
    ["Jo wants to play ball with Ben. Invite her for the right day.","Let’s play ball on Friday!","Rủ Jo đúng ngày."]
  ],
  [ // 20. Hẹn giờ ra sân
    ["When should we play? Friday or Sunday?","Friday|📅 T6","Sunday|📅 CN"],
    ["{I’m busy on Friday. Try Sunday.|I’m busy on Sunday. Try Friday.}","{How about Sunday?|How about Friday?}","Đề nghị ngày khác."],
    ["That works! Ask me what time.","What time?","Hỏi giờ hẹn."],
    ["{At four.|At three.} Tell Ben the day and time.","{Sunday at four.|Friday at three.}","Nói đủ ngày và giờ mới."],
    ["Meet at the gate. Where will we meet?","At the gate.","Nhắc địa điểm."]
  ],
  [ // 21. Vali đi biển
    ["Ready for the beach? Hat or towel first?","hat|🧢","towel|🟨"],
    ["{A hat keeps the sun off. What did we pack?|A towel helps us dry off. What did we pack?}","{A hat.|A towel.}","Nhắc món vừa xếp."],
    ["We need the other one too. Ask for it.","{Can I have a towel?|Can I have a hat?}","Xin món còn thiếu."],
    ["Here it is. Leave the boots at home. What stays here?","The boots.","Nói đồ để lại."],
    ["Check the bag for me. What are we taking?","A hat and a towel.","Kể đủ hành lý."]
  ],
  [ // 22. Quên đồ khi đi chơi
    ["We forgot something. Hat or bottle?","hat|🧢","bottle|🍼"],
    ["{The sun is strong. What did we forget?|We’re thirsty. What did we forget?}","{Our hat.|Our bottle.}","Nói món để quên."],
    ["The shop is open. Ask for a new one.","{A hat, please.|A bottle, please.}","Mua món cần dùng."],
    ["Big or small? Teddy needs a small one.","A small one, please.","Chọn cỡ cho gấu."],
    ["Teddy wants to know the colour. Ask the shopkeeper.","What colour is it?","Hỏi người bán về màu."]
  ],
  [ // 23. Đường qua rừng
    ["Forest map! Follow the bridge or the path?","bridge|🌉","path|🛤️"],
    ["{Cross the bridge. What do we do first?|Follow the path. What do we do first?}","{Cross the bridge.|Follow the path.}","Nhắc bước đầu."],
    ["There’s a clue at the end. Ask who to find.","Who do we find?","Hỏi cần tìm ai."],
    ["{Find the fox.|Find the bear.} Tell Jo both steps.","{Cross the bridge. Then find the fox.|Follow the path. Then find the bear.}","Chỉ Jo hai bước."],
    ["{The fox waves.|The bear waves.} Say hello!","{Hello, Fox!|Hello, Bear!}","Chào đúng nhân vật."]
  ],
  [ // 24. Chọn phép thuật
    ["Which magic power? Make a bridge or a boat?","bridge|🌉","boat|⛵"],
    ["{There’s a gap in the road. Use your magic!|There’s a lake ahead. Use your magic!}","{Let’s make a bridge!|Let’s make a boat!}","Đề nghị dùng phép vừa chọn."],
    ["The fox is waiting. Ask if he needs help.","Do you need help?","Hỏi thăm cáo."],
    ["Yes! I want to cross. What shall we do?","{Let’s cross the bridge!|Let’s take the boat!}","Mời cáo đi cùng."],
    ["We made it! Who came with us?","The fox!","Kể tên bạn cùng về đích."]
  ]
]);
