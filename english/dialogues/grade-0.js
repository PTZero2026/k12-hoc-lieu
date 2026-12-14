"use strict";

TutorDialogue.add(0, [
  [ // 1. Album của gấu
    ["Teddy has two photos. Mum or Dad?","Mum|👩","Dad|👨"],
    ["{Mum’s waving. Say hello!|Dad’s smiling. Say hello!}","{Hi, Mum!|Hi, Dad!}","Chào người trong ảnh."],
    ["Look! A little hand. Who’s that?","Baby!","Đoán xem ai còn bé xíu."],
    ["Baby is hiding. Ask me where.","Where?","Hỏi em bé ở đâu."],
    ["Behind {Mum|Dad}! Say peekaboo!","Peekaboo!","Chơi ú òa với em."]
  ],
  [ // 2. Ai gõ cửa?
    ["Knock, knock! Who’s there? Dad or Baby?","Dad|👨","Baby|👶"],
    ["{Dad has a hat. What’s that?|Baby has a ball. What’s that?}","{A hat.|A ball.}","Gọi tên đồ bạn mang."],
    ["Another knock! Ask who it is.","Who is it?","Hỏi xem ai đấy."],
    ["It’s Mum! Say hi.","Hi, Mum!","Chào mẹ."],
    ["Mum hugs {Dad|Baby}. Who gets a hug?","{Dad.|Baby.}","Ai được ôm nhỉ?"]
  ],
  [ // 3. Túi đi học
    ["Let’s pack. A book or a pen first?","book|📘","pen|🖊️"],
    ["{A blue book! What colour?|A red pen! What colour?}","{Blue.|Red.}","Nói màu của món vừa lấy."],
    ["Where does it go? Bag or bed?","Bag!","Cất đồ đi học vào đâu?"],
    ["One thing is missing. Ask me what.","What?","Hỏi còn thiếu gì."],
    ["{A pen! Ask for one.|A book! Ask for one.}","{A pen, please.|A book, please.}","Xin món còn thiếu."]
  ],
  [ // 4. Cho bạn mượn bút
    ["Let’s draw. Pen or pencil?","pen|🖊️","pencil|✏️"],
    ["{Here’s a pen. What did I give you?|Here’s a pencil. What did I give you?}","{A pen.|A pencil.}","Nói tên món con vừa mượn."],
    ["I need it back. Can I have it?","Here you are.","Đưa lại cho Cú."],
    ["Oh! I have two. Ask for one.","{A pen, please.|A pencil, please.}","Con xin mượn lại nhé."],
    ["Of course. Here you are!","Thank you!","Cảm ơn Cú."]
  ],
  [ // 5. Bạn nào đang vui?
    ["Let’s visit Bear or Bunny. Who first?","Bear|🐻","Bunny|🐰"],
    ["{Bear is crying. Happy or sad?|Bunny is laughing. Happy or sad?}","{Sad.|Happy.}","Nói cảm xúc của bạn."],
    ["{Let’s help Bear.|Let’s play with Bunny.} Ask my name.","What’s your name?","Hỏi tên bạn rối."],
    ["I’m Pip. I have a ball. Want to play?","Yes, please!","Đồng ý chơi với bạn."],
    ["Look! {Bear|Bunny} is smiling now. How do we feel?","Happy!","Bây giờ cả nhóm thế nào?"]
  ],
  [ // 6. Xin chơi cùng
    ["Play with me! Ball or blocks?","ball|⚽","blocks|🧱"],
    ["{Let’s roll the ball. Roll or kick?|Let’s stack the blocks. Stack or kick?}","{Roll!|Stack!}","Nói động tác khi chơi."],
    ["Teddy is watching. Invite him.","Come play!","Rủ gấu cùng chơi."],
    ["Teddy wants a turn. What can we say?","Your turn!","Nhường lượt cho gấu."],
    ["{The ball rolls back!|The tower falls!} Play again?","Yes!","Con đồng ý chơi lại nhé."]
  ],
  [ // 7. Giỏ trái cây
    ["Fruit time! Apple or banana?","apple|🍎","banana|🍌"],
    ["{My apple is red. What colour?|My banana is yellow. What colour?}","{Red.|Yellow.}","Nhắc màu quả của Cú."],
    ["Oh! The basket is empty. Ask for fruit.","{An apple, please.|A banana, please.}","Xin loại quả vừa chọn."],
    ["One for you and one for me. How many?","Two!","Cùng đếm quả."],
    ["Here’s your {apple|banana}!","Thank you!","Cảm ơn khi nhận quả."]
  ],
  [ // 8. Quầy nước nhỏ
    ["What would you like? Milk or water?","milk|🥛","water|💧"],
    ["{Milk in a cup. What’s in it?|Water in a bottle. What’s in it?}","{Milk.|Water.}","Nói tên đồ uống."],
    ["Teddy is thirsty too. Ask him what he wants.","What would you like?","Hỏi gấu muốn uống gì."],
    ["{Water, please. Can you tell Owl?|Milk, please. Can you tell Owl?}","{Water, please.|Milk, please.}","Gọi giúp gấu."],
    ["Give Teddy his drink.","Here you are!","Nói khi đưa đồ uống."]
  ],
  [ // 9. Mũ của ai?
    ["Which hat? Red or blue?","red|🔴","blue|🔵"],
    ["{The red hat is Mum’s. Whose hat?|The blue hat is Dad’s. Whose hat?}","{Mum’s.|Dad’s.}","Chiếc mũ của ai?"],
    ["A tiny hat! Ask who it’s for.","Who?","Hỏi mũ bé xíu dành cho ai."],
    ["For Baby! Where does a hat go?","Head!","Mũ đội ở đâu?"],
    ["Baby wants the {red|blue} one. Say the colour.","{Red!|Blue!}","Nhắc lại màu bé thích."]
  ],
  [ // 10. Mặc đồ cho thỏ
    ["Dress Bunny! Boots or hat first?","boots|🥾","hat|🧢"],
    ["{Boots go on feet. Where?|A hat goes on your head. Where?}","{Feet.|Head.}","Con chỉ và nói vị trí."],
    ["{It’s sunny too. Ask for a hat.|There are puddles. Ask for boots.}","{A hat, please.|Boots, please.}","Xin thêm món thỏ cần."],
    ["Look! Two boots. Count with me.","One, two!","Đếm đôi ủng."],
    ["Bunny is ready. Say goodbye!","Bye, Bunny!","Chào thỏ đi chơi."]
  ],
  [ // 11. Tiếng kêu sau rèm
    ["Which curtain? Green or red?","green|🟢","red|🔴"],
    ["{Meow! Who’s behind the green one?|Woof! Who’s behind the red one?}","{A cat!|A dog!}","Đoán con vật qua tiếng kêu."],
    ["It’s a baby. Can you copy it?","{Meow!|Woof!}","Bắt chước con vật."],
    ["I hear a friend. Ask who it is.","Who is it?","Hỏi xem bạn nào mới đến."],
    ["Quack, quack! Can you guess?","A duck!","Đoán bạn kêu cạp cạp."]
  ],
  [ // 12. Rối đoán con vật
    ["Choose a puppet. Dog or duck?","dog|🐶","duck|🦆"],
    ["{Your dog says woof. Your turn!|Your duck says quack. Your turn!}","{Woof!|Quack!}","Kêu như bạn rối."],
    ["I can’t see it. Is it a cat?","{No, a dog!|No, a duck!}","Sửa tên con vật cho Cú."],
    ["My puppet is hiding. Ask me where.","Where?","Hỏi rối của Cú ở đâu."],
    ["In my bag! Meow! What is it?","Cat!","Gọi tên rối của Cú."]
  ],
  [ // 13. Chìa khóa căn phòng
    ["A key! Kitchen or bedroom?","kitchen|🍳","bedroom|🛏️"],
    ["{I see a cup. What do you see?|I see a bed. What do you see?}","{A cup.|A bed.}","Nói vật trong phòng."],
    ["Teddy is missing. Ask where he is.","Where’s Teddy?","Hỏi xem gấu ở đâu."],
    ["{Under the table! Where?|On the bed! Where?}","{Under the table.|On the bed.}","Nói chỗ tìm được gấu."],
    ["Come out, Teddy! Say hello.","Hello, Teddy!","Chào gấu vừa ra."]
  ],
  [ // 14. Trốn dưới bàn
    ["Hide the ball. Table or chair?","table|🍽️","chair|🪑"],
    ["{It’s under the table. Where?|It’s on the chair. Where?}","{Under the table.|On the chair.}","Nhắc chỗ giấu bóng."],
    ["I shut my eyes. Ready?","Ready!","Báo đã sẵn sàng."],
    ["Is it in the bag?","No!","Cú đoán đúng chưa?"],
    ["I give up. Tell me!","{Under the table!|On the chair!}","Chỉ và nói chỗ giấu."]
  ],
  [ // 15. Đi mua bánh
    ["At the shop! Bread or cake?","bread|🍞","cake|🍰"],
    ["{One loaf of bread. What did you buy?|One little cake. What did you buy?}","{Bread.|Cake.}","Nói món vừa mua."],
    ["Here’s a bag. Want it?","Yes, please.","Nhận túi một cách lịch sự."],
    ["Teddy wants some too. Ask for more.","More, please!","Xin thêm cho gấu."],
    ["Here’s more {bread|cake} for Teddy!","Thank you!","Cảm ơn người bán."]
  ],
  [ // 16. Đèn giao thông đồ chơi
    ["Choose a toy. Car or bus?","car|🚗","bus|🚌"],
    ["{Your car sees red! Go or stop?|Your bus sees green! Go or stop?}","{Stop!|Go!}","Ra lệnh theo màu đèn đồ chơi."],
    ["Now it’s red! What do we do?","Stop!","Đèn vừa đổi màu."],
    ["The light is green now. Ready?","Go!","Bảo xe đi khi đèn xanh."],
    ["The {car|bus} is home. What now?","Stop!","Xe về nhà rồi, cho xe dừng."]
  ],
  [ // 17. Ô cửa thời tiết
    ["Look outside! Sun or rain?","sun|☀️","rain|🌧️"],
    ["{I see the sun. How’s the weather?|I see rain. How’s the weather?}","{Sunny!|Rainy!}","Nói thời tiết bên ngoài."],
    ["{My head is hot. What do I need?|My feet are wet. What do I need?}","{A hat.|Boots.}","Gợi ý đồ cần dùng."],
    ["I can’t find it. Ask for help.","Help, please!","Nhờ người lớn giúp."],
    ["Here it is! Ready to play?","Yes!","Đồng ý đi chơi."]
  ],
  [ // 18. Gọi mặt trời
    ["Wake the sun! Sing or clap?","sing|🎵","clap|👏"],
    ["{Sing with me. La la la!|Clap with me. Clap, clap!}","{La la la!|Clap, clap!}","Làm theo Cú và nói cùng."],
    ["Still cloudy! Call the sun.","Sun, please!","Gọi mặt trời."],
    ["Here comes the sun! What colour is it in our picture?","Yellow!","Nói màu mặt trời trong tranh vàng."],
    ["No more clouds. How’s the weather?","Sunny!","Trời bây giờ thế nào?"]
  ],
  [ // 19. Thỏ tập nhảy
    ["Bunny’s dance! Jump or clap?","jump|🐇","clap|👏"],
    ["{Bunny jumps once. Say it!|Bunny claps once. Say it!}","{Jump!|Clap!}","Nói động tác của thỏ."],
    ["Do it twice. Count with me!","One, two!","Đếm hai lần."],
    ["Bunny is tired. Go or stop?","Stop!","Cho thỏ nghỉ."],
    ["One more time! What was our move?","{Jump!|Clap!}","Nhắc động tác lúc đầu."]
  ],
  [ // 20. Huấn luyện viên tí hon
    ["Coach, who goes first? Bear or Fox?","Bear|🐻","Fox|🦊"],
    ["{Bear can run. Tell him to run!|Fox can jump. Tell her to jump!}","{Run!|Jump!}","Ra lệnh cho vận động viên."],
    ["The whistle blows. What now?","Stop!","Dừng khi nghe còi."],
    ["Now it’s my turn. Invite me.","Come play!","Rủ Cú tập cùng."],
    ["{Bear|Fox} wins! What can you say?","Well done!","Khen bạn chiến thắng."]
  ],
  [ // 21. Lên xe nào
    ["Which ride? Bus or train?","bus|🚌","train|🚂"],
    ["{Beep beep! What’s coming?|Choo choo! What’s coming?}","{A bus!|A train!}","Gọi tên xe theo âm thanh."],
    ["Tickets here! Ask for one.","One ticket, please.","Xin một vé."],
    ["Here you are! What do you say?","Thank you!","Cảm ơn người bán vé."],
    ["The {bus|train} is leaving. Wave to Mum!","Bye, Mum!","Vẫy chào mẹ."]
  ],
  [ // 22. Vé đi chơi
    ["Where to? Zoo or park?","zoo|🦁","park|🌳"],
    ["{The zoo bus is blue. Which colour?|The park bus is red. Which colour?}","{Blue.|Red.}","Nhớ màu xe cần đi."],
    ["Tell the driver where to go.","{Zoo, please.|Park, please.}","Nói điểm đến với bác lái xe."],
    ["One ticket for you. Teddy too?","Yes, please!","Mua cả cho gấu."],
    ["You and Teddy. How many tickets?","Two!","Đếm vé cho cả hai."]
  ],
  [ // 23. Con rồng đói
    ["Feed the dragon. Banana or apple?","banana|🍌","apple|🍎"],
    ["{A long yellow fruit! What is it?|A round red fruit! What is it?}","{A banana.|An apple.}","Gọi tên quả đã chọn."],
    ["I’m hungry! Share with me.","Here you are!","Mời rồng ăn."],
    ["I’m thirsty now. Water, please! What do I need?","Water.","Rồng cần uống gì?"],
    ["Yum! No more food. Hungry or full?","Full!","Rồng ăn xong thấy thế nào?"]
  ],
  [ // 24. Kết truyện bằng lời bé
    ["Bedtime story! Moon or star?","moon|🌕","star|⭐"],
    ["{The full moon is round. Round or long?|The star is yellow. What colour?}","{Round.|Yellow.}","Nói đặc điểm của hình trên trời."],
    ["The little dragon yawns. How does he feel?","Sleepy.","Rồng đang cảm thấy thế nào?"],
    ["He wants his bear. Call Teddy!","Teddy!","Gọi gấu đến ngủ cùng."],
    ["Teddy’s here. Say good night to the dragon.","Good night, Dragon!","Chúc rồng ngủ ngon."]
  ]
]);
