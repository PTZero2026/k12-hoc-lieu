"use strict";

TutorDialogue.add(1, [
  [ // 1. Đoán người trong ảnh
    ["Which photo shall we open? Sister or brother?","sister|👧","brother|👦"],
    ["{Your sister has a kite. What’s that?|Your brother has a ball. What’s that?}","{A kite.|A ball.}","Kể tên đồ chơi trong ảnh."],
    ["Introduce the child in the photo.","{This is my sister.|This is my brother.}","Giới thiệu nhân vật như người trong nhà."],
    ["My photo is upside down. Ask who it is.","Who is it?","Hỏi người trong ảnh của Cú."],
    ["It’s my dad! Can you say hi?","Hi, Dad!","Chào bố trong ảnh."]
  ],
  [ // 2. Lời giới thiệu đầu tiên
    ["Who’s visiting our puppets? Grandma or Grandpa?","Grandma|👵","Grandpa|👴"],
    ["{Grandma’s here. Can you introduce her?|Grandpa’s here. Can you introduce him?}","{This is Grandma.|This is Grandpa.}","Giới thiệu vị khách."],
    ["I’m Pip. Say hello to me.","Hello, Pip!","Chào bạn rối."],
    ["Someone’s at the door. Who could it be? Ask me.","Who is it?","Hỏi ai đang đến."],
    ["My little brother! Introduce him to {Grandma|Grandpa}.","This is my brother.","Giới thiệu em trai trong vở rối."]
  ],
  [ // 3. Hộp bút sắc màu
    ["Which pencil case? Blue or green?","blue|🔵","green|🟢"],
    ["{A blue pencil inside! What did we find?|A green pencil inside! What did we find?}","{A blue pencil.|A green pencil.}","Nói cả màu và tên đồ dùng."],
    ["I see a red pen too. Pen or pencil?","A red pen.","Nhắc đúng món thứ hai."],
    ["Can I use your {blue|green} pencil?","Here you are.","Đưa bút chì cho Cú."],
    ["Oh, it broke. Ask for a pen instead.","A pen, please.","Mượn bút khác."]
  ],
  [ // 4. Quầy cho mượn
    ["Here’s the pencil desk. Red or yellow?","red|🔴","yellow|🟡"],
    ["{One red pencil left! Ask for it.|One yellow pencil left! Ask for it.}","{A red pencil, please.|A yellow pencil, please.}","Mượn đúng màu con chọn."],
    ["Sorry, that one is broken. Is blue OK?","Yes, please.","Đồng ý đổi màu."],
    ["Here’s a blue pencil. What colour is it now?","Blue.","Bút mới màu gì?"],
    ["Drawing time is over. Give it back.","Here you are.","Nói khi trả đồ."]
  ],
  [ // 5. Hẹn bạn sân chơi
    ["Who shall we meet? Ben or Kim?","Ben|🧢","Kim|🎀"],
    ["{Ben has a ball. Say hi!|Kim has a kite. Say hi!}","{Hi, Ben!|Hi, Kim!}","Gọi đúng tên bạn."],
    ["What can we play with?","{A ball.|A kite.}","Bạn mang gì đến?"],
    ["I’m new. Ask me to play.","Come play with us!","Rủ Cú chơi cùng."],
    ["Thanks! The playground is closed. Try the park?","Let’s go to the park!","Rủ cả nhóm đi công viên."]
  ],
  [ // 6. Bắt chuyện
    ["Pick a pretend name. Mai or Jo?","Mai|🌸 M","Jo|⭐ J"],
    ["{Hello, Mai! Tell me your name.|Hello, Jo! Tell me your name.}","{I’m Mai.|I’m Jo.}","Con giới thiệu tên nhân vật."],
    ["I forgot to introduce myself. Ask my name.","What’s your name?","Hỏi tên Cú."],
    ["I’m Lily. Nice to meet you, {Mai|Jo}!","Nice to meet you!","Chào đáp lại bạn mới."],
    ["I have a ball. Want to play?","Yes, please!","Nhận lời mời."]
  ],
  [ // 7. Hộp cơm của ai
    ["Lunch boxes! The red one or the blue one?","red|🔴","blue|🔵"],
    ["{Rice and an egg! What’s inside?|Bread and an apple! What’s inside?}","{Rice and an egg.|Bread and an apple.}","Kể hai món trong hộp."],
    ["It’s not mine. Ask Teddy about it.","Is it yours?","Hỏi có đúng hộp của gấu."],
    ["Yes, says Teddy. Give it to him.","Here you are.","Đưa cho gấu."],
    ["I only have milk. What can I drink?","Milk.","Nhắc lại đồ uống của Cú."]
  ],
  [ // 8. Bữa sáng tự chọn
    ["What’s for breakfast? Bread or an egg?","bread|🍞","egg|🥚"],
    ["{Here’s warm bread. What’s on your plate?|Here’s a little egg. What’s on your plate?}","{Bread.|An egg.}","Nói món đang có."],
    ["I’m thirsty. Ask me what I want.","What do you want?","Hỏi Cú muốn uống gì."],
    ["Milk, please. Can you order it for me?","Milk, please.","Gọi sữa giúp Cú."],
    ["The milk is gone. I’ll have water. Tell the waiter.","Water, please.","Đổi đồ uống cho Cú."]
  ],
  [ // 9. Dây phơi ngày nắng
    ["Help with the washing! Socks or shirts?","socks|🧦","shirts|👕"],
    ["{These socks are yellow. What did you find?|These shirts are white. What did you find?}","{Yellow socks.|White shirts.}","Nói tên và màu của quần áo."],
    ["One here, one there. How many?","Two.","Đếm đồ trên dây."],
    ["They’re dry now. Ask whose they are.","Whose are they?","Hỏi đồ của ai."],
    ["They’re Dad’s! Tell Dad what you found.","{Your yellow socks!|Your white shirts!}","Gọi bố đến lấy đồ."]
  ],
  [ // 10. Vali của búp bê
    ["Dolly’s trip! Beach or snow?","beach|🏖️","snow|❄️"],
    ["{It’s sunny. Hat or boots?|It’s cold. Boots or sandals?}","{A hat.|Boots.}","Chọn đồ phù hợp."],
    ["{Add a shirt. What’s in the bag?|Add a coat. What’s in the bag?}","{A hat and a shirt.|Boots and a coat.}","Nhớ cả hai món."],
    ["Oh no, we forgot Teddy! Call him.","Teddy!","Gọi gấu đi cùng."],
    ["All packed! Where are we going?","{To the beach!|To the snow!}","Nhắc lại nơi đến."]
  ],
  [ // 11. Con nào biết bơi
    ["Let’s find a swimmer. Pond or sea?","pond|🦆","sea|🌊"],
    ["{Quack! What’s in the pond?|A fish jumps up! What’s in the sea?}","{A duck.|A fish.}","Đoán con vật."],
    ["Can a {duck|fish} swim?","Yes, it can.","Nói khả năng bơi."],
    ["I see a bird high up. Ask what it can do.","What can it do?","Hỏi chim làm được gì."],
    ["Flap, flap, flap! It can fly. Tell Teddy.","It can fly.","Nói cho gấu nghe."]
  ],
  [ // 12. Vườn thú bí mật
    ["Pick a zoo door. Paw or wing?","paw|🐾","wing|🪽"],
    ["{It roars! Lion or bird?|It sings! Bird or lion?}","{A lion.|A bird.}","Đoán con vật sau cửa."],
    ["{It runs fast. What can it do?|It flies high. What can it do?}","{It can run.|It can fly.}","Nói con vật làm được gì."],
    ["My animal is hiding. Ask for a clue.","A clue, please.","Xin một gợi ý."],
    ["It jumps and has long ears. What is it?","A rabbit!","Đố con là con gì."]
  ],
  [ // 13. Đồ chơi ở đâu
    ["Which toy is missing? Doll or car?","doll|🪆","car|🚗"],
    ["{I see a dress on the bed. Where shall we look?|I see wheels under the chair. Where shall we look?}","{On the bed.|Under the chair.}","Nói chỗ cần tìm."],
    ["It’s the {doll|car}! Tell Mum what you found.","{A doll!|A car!}","Báo đã thấy món gì."],
    ["Time to tidy up. Ask where it goes.","Where does it go?","Hỏi phải cất ở đâu."],
    ["In the box, please. Where is it now?","In the box.","Nói chỗ mới."]
  ],
  [ // 14. Sắp phòng cho gấu
    ["Teddy’s room needs a bed or a chair. Pick one.","bed|🛏️","chair|🪑"],
    ["{Put the pillow on the bed. Where?|Put the cushion on the chair. Where?}","{On the bed.|On the chair.}","Nói chỗ đặt gối."],
    ["His ball is on the floor. Ask where to put it.","Where?","Hỏi chỗ cất bóng."],
    ["In the box. Can you tell Teddy?","In the box.","Nhắc gấu nơi cất bóng."],
    ["Teddy wants to rest. Where can he sit?","{On the bed.|On the chair.}","Chọn chỗ ngồi trong phòng vừa sắp."]
  ],
  [ // 15. Theo biển hiệu
    ["Choose a sign. Park or shop?","park|🌳","shop|🏪"],
    ["{Trees ahead. Where are we going?|Bread for sale. Where are we going?}","{To the park.|To the shop.}","Nói địa điểm theo biển."],
    ["There’s a new sign. It says stop. What now?","Stop!","Đọc biển cho gấu."],
    ["The gate is closed. Ask for help.","Help, please!","Nhờ người lớn giúp."],
    ["The gate is open now. Invite me!","{Let’s go to the park!|Let’s go to the shop!}","Rủ Cú tới nơi con đã chọn."]
  ],
  [ // 16. Rủ bạn đi chơi
    ["What do we need? Bread or a book?","bread|🍞","book|📖"],
    ["{Bread is at the shop. Invite me!|Books are at the library. Invite me!}","{Let’s go to the shop!|Let’s go to the library!}","Rủ Cú tới đúng nơi."],
    ["Can my friend Kim come too?","Yes!","Đồng ý cho Kim đi cùng."],
    ["Kim’s here. Ask her to come.","Come with us!","Mời Kim."],
    ["Kim forgot what we need. Remind her.","{Bread!|A book!}","Nhắc món cần tìm."]
  ],
  [ // 17. Vườn có gì
    ["Look in the garden. Flowers or birds?","flowers|🌻","birds|🐦"],
    ["{Two red flowers! Count them.|Three blue birds! Count them.}","{One, two!|One, two, three!}","Đếm cùng Cú."],
    ["What colour are they?","{Red.|Blue.}","Nói màu vừa nghe."],
    ["{Another flower opens.|Another bird lands.} How many now?","{Three.|Four.}","Có thêm một, đếm lại."],
    ["Tell Teddy what’s here now.","{Three red flowers.|Four blue birds.}","Nói đủ số, màu và tên."]
  ],
  [ // 18. Người làm vườn
    ["At the flower stall. Pink or white?","pink|🌸","white|🌼"],
    ["{Two pink flowers for Mum. Ask for them.|Three white flowers for Dad. Ask for them.}","{Two pink flowers, please.|Three white flowers, please.}","Xin đúng số hoa."],
    ["Sorry, did you say five?","{No, two.|No, three.}","Sửa lại số hoa."],
    ["Here you are. What do you say?","Thank you!","Cảm ơn người bán."],
    ["Who will get the flowers?","{Mum.|Dad.}","Nhớ người nhận hoa."]
  ],
  [ // 19. Nghe theo còi
    ["Wait for my whistle. Kick or throw?","kick|🦶","throw|✋"],
    ["{Ready to kick? Hand or foot?|Ready to throw? Hand or foot?}","{Foot.|Hand.}","Nói bộ phận cần dùng."],
    ["Tweet! Tell Teddy what to do.","{Kick the ball!|Throw the ball!}","Hướng dẫn gấu chơi."],
    ["The ball is gone. Ask where it is.","Where’s the ball?","Hỏi tìm bóng."],
    ["Behind you! Pass it back, please.","Here you are.","Nói khi trả bóng."]
  ],
  [ // 20. Dạy rối tập
    ["What shall we teach Pip? Jump or run?","jump|🐇","run|🏃"],
    ["{Pip can’t jump yet. Show him!|Pip can’t run yet. Show him!}","{Jump!|Run!}","Ra hiệu cho bạn rối."],
    ["Pip is going too fast. Tell him to stop.","Stop!","Bảo bạn dừng."],
    ["Now he wants to clap. How many? Try two.","Clap twice!","Bảo bạn vỗ tay hai lần."],
    ["Great! One last {jump|run}. Say it!","{Jump!|Run!}","Quay về động tác lúc đầu."]
  ],
  [ // 21. Xe nào tới bến
    ["Which stop? Bus or train?","bus|🚌","train|🚂"],
    ["{Look, a blue bus! What colour?|Look, a green train! What colour?}","{Blue.|Green.}","Nói màu xe."],
    ["Here’s a red car. Is it ours?","No!","Nhận ra xe khác."],
    ["Ask where our {bus|train} is.","{Where’s the bus?|Where’s the train?}","Hỏi xe của nhóm ở đâu."],
    ["There! Tell Kim which one.","{The blue bus.|The green train.}","Gọi đúng xe và màu."]
  ],
  [ // 22. Mua vé cho hai bạn
    ["Who’s coming with us? Sam or May?","Sam|🧢 S","May|🎀 M"],
    ["{You and Sam. How many people?|May brings Jo too. You, May and Jo. How many?}","{Two.|Three.}","Đếm cả con và các bạn."],
    ["One ticket each. Ask for tickets.","{Two tickets, please.|Three tickets, please.}","Mua đủ vé."],
    ["For the zoo? I thought you wanted the park.","The zoo, please.","Chọn sở thú cho cả nhóm."],
    ["Here you are. Give {Sam|May} a ticket.","Here you are.","Đưa vé cho bạn."]
  ],
  [ // 23. Tìm chiếc trứng
    ["Where shall we look? Box or nest?","box|📦","nest|🪺"],
    ["{Something white in the box! Where?|Something white in the nest! Where?}","{In the box.|In the nest.}","Nhắc chỗ có vật màu trắng."],
    ["It’s round. It’s an egg! What is it?","An egg!","Gọi tên vật vừa thấy."],
    ["I hear a tap. Ask what’s inside.","What’s inside?","Hỏi trong trứng có gì."],
    ["Peep, peep! A little bird! Say hi.","Hi, little bird!","Chào chim non."]
  ],
  [ // 24. Chuyện quả trứng nở
    ["An egg is cracking! Big egg or small egg?","big|🥚↔️","small|🥚"],
    ["{A duckling! What came out of the big egg?|A chick! What came out of the small egg?}","{A duckling.|A chick.}","Gọi tên con non."],
    ["It has feathers. Is it a bird?","Yes, it is.","Đáp lại câu hỏi."],
    ["Let’s ask it what it can do.","What can you do?","Hỏi bạn mới có thể làm gì."],
    ["{I can swim! Tell Owl.|I can run! Tell Owl.}","{It can swim.|It can run.}","Kể lại khả năng của bạn."]
  ]
]);
