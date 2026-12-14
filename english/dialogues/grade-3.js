"use strict";

TutorDialogue.add(3, [
  [ // 1. Ai làm gì buổi sáng
    ["Which morning job will you try? Cat or breakfast?","cat","breakfast"],
    ["{Mai feeds the cat. Who can show you?|Dad makes breakfast. Who can show you?}","{Mai can.|Dad can.}","Tìm người chỉ việc."],
    ["Ask what you need.","What do I need?","Hỏi đồ cần dùng."],
    ["{A bowl for the cat.|Two plates for breakfast.} Tell me what to get.","{A bowl, please.|Two plates, please.}","Nhờ Cú lấy đồ."],
    ["I brought a cup. Is that right?","{No, a bowl, please.|No, two plates, please.}","Sửa món Cú lấy nhầm."],
    ["Mai is with the cat and Dad is in the kitchen. Tell Grandma who feeds the cat and who makes breakfast.","Mai feeds the cat and Dad makes breakfast.","Kể lại hai việc buổi sáng."]
  ],
  [ // 2. Phỏng vấn gia đình rối
    ["Which puppet will you interview? Aunt or Uncle?","Aunt","Uncle"],
    ["{I cook on Sundays. Ask what I make.|I bake on Mondays. Ask what I make.}","{What do you cook?|What do you bake?}","Hỏi món nhân vật làm."],
    ["{I make soup.|I bake bread.} What will you write down?","{My aunt makes soup.|My uncle bakes bread.}","Kể lại như người phỏng vấn."],
    ["I have a helper. Find out who.","Who helps you?","Hỏi ai giúp đỡ."],
    ["My sister helps me. Does she do it all?","No, she helps you.","Phân biệt giúp và làm hết."],
    ["Introduce us on your puppet show!","{My aunt makes soup on Sundays. Her sister helps.|My uncle bakes bread on Mondays. His sister helps.}","Giới thiệu món, ngày và người giúp."]
  ],
  [ // 3. Loa trường thông báo
    ["School announcement! Art club or book club?","Art","book"],
    ["{Art meets in Room Four. Where?|Book club meets in Room Six. Where?}","{In Room Four.|In Room Six.}","Nhắc số phòng."],
    ["You missed the time. Ask me.","When do we meet?","Hỏi giờ gặp."],
    ["After lunch. Bring {a pencil|a book}. What goes in your bag?","{A pencil.|A book.}","Nói vật cần mang."],
    ["Jo thinks it’s before lunch. Is she right?","It’s after lunch.","Sửa thời điểm."],
    ["The room has changed to Room Two. Can you repeat the new message?","{Room Two after lunch. Bring a pencil.|Room Two after lunch. Bring a book.}","Nhắc thông báo với phòng mới."]
  ],
  [ // 4. Tìm lại hộp bút
    ["Which case did you lose? Stars or stripes?","stars","stripes"],
    ["{Stars and a red zip. What does it look like?|Stripes and a blue zip. What does it look like?}","{Stars and a red zip.|Stripes and a blue zip.}","Tả hộp bút của nhân vật."],
    ["Two cases look like that. Ask what’s inside.","What’s inside?","Hỏi đồ bên trong."],
    ["The first has a pen. Yours has two pens. Is this yours?","No, mine has two pens.","Giải thích vì sao chưa đúng."],
    ["The second has two pens and a ruler. What else is there?","A ruler.","Nói món đi cùng bút."],
    ["That’s yours! Tell the teacher what you found.","{A case with stars, two pens and a ruler.|A case with stripes, two pens and a ruler.}","Tả đúng hộp và đồ bên trong."]
  ],
  [ // 5. Lỡ buổi hẹn
    ["We missed each other. Were you by the gate or the tree?","gate","tree"],
    ["{The gate was closed. Where did you wait?|I went to the gate. Where were you?}","{I waited by the gate.|I was by the tree.}","Nói nơi đã chờ."],
    ["I’m sorry! Ask where I am now.","Where are you now?","Hỏi chỗ hiện tại."],
    ["{I’m by the tree.|I’m by the shop.} Can you come here?","{Yes, I’ll come to the tree.|Yes, I’ll come to the shop.}","Đồng ý và xác nhận nơi gặp."],
    ["Ben still wants to use the gate. Why can’t we?","The gate is closed.","Giải thích vì sao cần đổi."],
    ["Send Ben a short message.","{Meet us by the tree. The gate is closed.|Meet us by the shop. The gate is closed.}","Nhắn Ben địa điểm mới và lý do."]
  ],
  [ // 6. Mời bạn mới chơi
    ["Our new friend wants to play. Tag or catch?","tag","catch"],
    ["{I’ve never played tag. Invite me.|I’ve never played catch. Invite me.}","{Let’s play tag!|Let’s play catch!}","Rủ bạn chơi."],
    ["What do I do first?","{Run after a friend.|Hold the ball.}","Hướng dẫn bước đầu."],
    ["{How do I tag someone?|How do I pass the ball?}","{Touch them gently.|Throw it gently.}","Nói cách chơi nhẹ nhàng."],
    ["I’m still a bit shy. Ask if I’m ready.","Are you ready?","Hỏi xem bạn sẵn sàng chưa."],
    ["Can we walk instead of running?","Sure, let’s walk.","Điều chỉnh để bạn cùng tham gia."]
  ],
  [ // 7. Nghe công thức
    ["Let’s make a snack. Banana or mango?","banana","mango"],
    ["{Banana yogurt! What fruit do we need?|Mango yogurt! What fruit do we need?}","{A banana.|A mango.}","Nói loại quả đã chọn."],
    ["We have yogurt and fruit. Ask what goes in first.","What goes in first?","Hỏi thứ tự."],
    ["Yogurt first. What comes next?","{Add the banana.|Add the mango.}","Nói bước ngay sau sữa chua."],
    ["I mixed it before adding fruit. Did I miss a step?","Yes, add the fruit first.","Nhắc bước bị quên."],
    ["Now teach Teddy all three steps.","{Add yogurt, add banana, then mix.|Add yogurt, add mango, then mix.}","Nói đủ ba bước theo thứ tự."]
  ],
  [ // 8. Sửa đơn ở quán
    ["Welcome to the café! Sandwich or noodles?","sandwich","noodles"],
    ["{I’ll write down a sandwich. What’s your main dish?|I’ll write down noodles. What’s your main dish?}","{A sandwich, please.|Noodles, please.}","Gọi món chính."],
    ["We have cold drinks. Ask which ones.","What drinks do you have?","Hỏi đồ uống có sẵn."],
    ["Milk and water. Your friend wants water. Order for them.","Water, please.","Gọi đồ uống giúp bạn."],
    ["I wrote milk. Is that right?","No, water, please.","Sửa đồ uống."],
    ["Thanks! Check the whole order before I go.","{A sandwich and water.|Noodles and water.}","Nhắc cả món ăn và đồ uống."]
  ],
  [ // 9. Phối đồ theo lịch
    ["Pack for a day out. Hills or beach?","hills","beach"],
    ["{It’s cold in the hills at eight. What will you wear?|The beach is sunny at eight. What will you wear?}","{A jacket.|A sun hat.}","Chọn đồ buổi sáng."],
    ["Ask about the afternoon.","What’s the weather like in the afternoon?","Hỏi thời tiết buổi chiều."],
    ["{It gets hot.|It gets windy.} What will you pack too?","{A T-shirt.|A jacket.}","Chọn thêm đồ phù hợp."],
    ["Can we leave our water at home? We’ll walk a lot.","No, bring some water.","Nhắc món cần khi đi bộ."],
    ["Give Mum the plan for both times.","{A jacket in the morning and a T-shirt later.|A hat in the morning and a jacket later.}","Ghép đồ với thời điểm."]
  ],
  [ // 10. Đổi cỡ áo
    ["Which shirt shall I bring? Blue or white?","blue","white"],
    ["{The blue one is too small. What’s wrong?|The white one is too big. What’s wrong?}","{It’s too small.|It’s too big.}","Nói vấn đề của chiếc áo."],
    ["You can try another size. Ask me.","{Do you have a bigger shirt?|Do you have a smaller shirt?}","Hỏi đúng cỡ cần đổi."],
    ["I have it in green. Is that OK?","Yes, I’ll try it.","Đồng ý thử màu khác."],
    ["The green shirt fits. How does it feel?","It fits well.","Nói cảm giác khi mặc."],
    ["Which shirt will you take and why?","The green one because it fits.","Chốt món và lý do."]
  ],
  [ // 11. Động vật ban đêm
    ["Night watch! Shall we follow the owl or the bat?","owl","bat"],
    ["{The owl hunts at night. When is it busy?|The bat looks for fruit at night. When is it busy?}","At night.","Nói lúc con vật hoạt động."],
    ["Ask where it sleeps.","Where does it sleep?","Hỏi nơi ngủ."],
    ["{In a tree.|In a cave.} Tell our guide.","{It sleeps in a tree.|It sleeps in a cave.}","Nói câu có địa điểm."],
    ["It’s noon. Shall we wake it?","No, let it sleep.","Để con vật nghỉ."],
    ["Give our night report.","{The owl sleeps in a tree and hunts at night.|The bat sleeps in a cave and looks for fruit at night.}","Tóm tắt nơi ngủ và việc làm ban đêm."]
  ],
  [ // 12. Phóng viên vườn thú
    ["Zoo radio! Are we outside the monkey house or the bat house?","monkey","bat"],
    ["{A monkey is climbing. What’s happening?|A bat is sleeping. What’s happening?}","{A monkey is climbing.|A bat is sleeping.}","Tường thuật điều vừa nghe."],
    ["Interview the keeper about food.","What does it eat?","Hỏi về thức ăn."],
    ["It eats fruit. Ask when it eats.","When does it eat?","Hỏi thêm thời điểm."],
    ["{In the morning.|At night.} So does it eat at noon?","{No, in the morning.|No, at night.}","Sửa thông tin sai."],
    ["You’re on air! Tell us two things.","{The monkey climbs and eats fruit in the morning.|The bat sleeps in the day and eats fruit at night.}","Kể hai điều về con vật."]
  ],
  [ // 13. Hai căn phòng giống nhau
    ["Two rooms look alike. Are you in Ben’s room or Jo’s room?","Ben","Jo"],
    ["{Ben’s clock is above the bed. Where is it?|Jo’s clock is above the desk. Where is it?}","{Above the bed.|Above the desk.}","Nhắc vị trí đồng hồ."],
    ["Ask where the other clock is.","Where’s the other clock?","Hỏi vị trí ở phòng kia."],
    ["{Above Jo’s desk.|Above Ben’s bed.} Do they match?","No, they’re different.","So sánh vị trí."],
    ["Both rooms have a blue chair. What’s the same?","The chairs are blue.","Nói một điểm giống."],
    ["I see the clock above a desk. Whose room am I in? How do you know?","Jo’s room. Her clock is above the desk.","Đoán phòng từ vị trí đồng hồ."]
  ],
  [ // 14. Chỉ dẫn qua điện thoại
    ["Hello! What are we moving? A chair or a box?","chair","box"],
    ["{The chair is next to the bed. Where is it now?|The box is under the desk. Where is it now?}","{Next to the bed.|Under the desk.}","Xác nhận vị trí cũ."],
    ["The line is breaking up. Ask where it should go.","Where should it go?","Hỏi chỗ mới."],
    ["Between the desk and the door. Say that back.","Between the desk and the door.","Nói hai mốc."],
    ["Under the desk, right?","No, between the desk and the door.","Sửa lời Cú qua điện thoại."],
    ["I moved it. Tell Mum the new position.","{The chair is between the desk and the door.|The box is between the desk and the door.}","Nói đủ vật và chỗ mới."]
  ],
  [ // 15. Tìm địa điểm qua âm thanh
    ["Listen to my mystery sound. Pages or plates?","pages","plates"],
    ["{I hear pages turning. What can you hear?|I hear plates clinking. What can you hear?}","{Pages turning.|Plates clinking.}","Kể âm thanh."],
    ["Ask what people are doing.","What are people doing?","Hỏi thêm manh mối."],
    ["{They’re reading quietly.|They’re eating lunch.} Where might I be?","{In a library.|In a café.}","Thử đoán nơi chốn."],
    ["Could I be in a park?","Maybe, but I’m not sure.","Nói khi con chưa chắc chắn."],
    ["Give me your best guess and one clue.","{I think it’s a library because people are reading.|I think it’s a café because people are eating.}","Nêu dự đoán và căn cứ."]
  ],
  [ // 16. Chỉ đường có mốc
    ["Where to on our town map? Park or pool?","park","pool"],
    ["{The park is next to the school. What’s near it?|The pool is next to the bank. What’s near it?}","{The school.|The bank.}","Nhắc mốc cạnh đích."],
    ["Ask where to turn.","Where do I turn?","Hỏi chỗ rẽ."],
    ["{Turn left at the shop.|Turn right at the bakery.} Which way?","{Left.|Right.}","Nhắc hướng rẽ."],
    ["Did I say turn at the {school|bank}?","{No, at the shop.|No, at the bakery.}","Phân biệt chỗ rẽ với đích."],
    ["Guide my friend from here.","{Turn left at the shop. The park is next to the school.|Turn right at the bakery. The pool is next to the bank.}","Chỉ đường bằng hai mốc."]
  ],
  [ // 17. Thời tiết đổi giữa buổi
    ["What’s flying outside? Kite or leaves?","kite","leaves"],
    ["{The kite is pulling hard.|The leaves are spinning.} Is it windy or still?","It’s windy.","Đoán thời tiết hiện tại."],
    ["Ask about this morning.","What was it like this morning?","Hỏi thời tiết trước đó."],
    ["It was sunny and still. What has changed?","It’s windy now.","Nêu thay đổi."],
    ["{The wind is too strong for the kite.|There are leaves all over the path.} Go inside?","Yes, let’s go inside.","Chọn phương án vào trong."],
    ["Tell the class about both times.","It was sunny and still, but now it’s windy.","Kể lại hai thời điểm."]
  ],
  [ // 18. Đổi kế hoạch picnic
    ["Picnic time. Garden or playground?","garden","playground"],
    ["{Our blanket is in the garden.|Our food is on the playground.} Where’s the picnic?","{In the garden.|On the playground.}","Nhắc chỗ đã chọn."],
    ["It’s raining! Ask if the hall is open.","Is the hall open?","Hỏi nơi có mái che."],
    ["Yes, it is. Where can we eat?","Let’s eat in the hall.","Đề xuất chỗ mới."],
    ["I’m still waiting outside. What should I bring in?","{Bring the blanket.|Bring the food.}","Nhớ món đang để ngoài."],
    ["Send a new plan to the group.","Let’s eat in the hall because it’s raining.","Báo nơi mới và lý do."]
  ],
  [ // 19. Ai thắng hiệp đầu
    ["Who do you support? Red or Blue?","Red","Blue"],
    ["{Red scored twice.|Blue scored once.} How many for your team?","{Two.|One.}","Nói số bàn của đội mình."],
    ["Ask about the other team.","{How many did Blue score?|How many did Red score?}","Hỏi số bàn đội kia."],
    ["{Blue scored once.|Red scored twice.} Who’s ahead?","Red is ahead.","Xác định đội đang dẫn."],
    ["Blue scores again. What’s the score now?","Two all.","Cập nhật tỉ số."],
    ["The whistle blows. Did anyone win?","No, it’s a draw.","Thông báo kết quả hòa."]
  ],
  [ // 20. Trọng tài hướng dẫn
    ["Choose a game. Basket or target?","basket","target"],
    ["{We throw into a basket. Where does the ball go?|We roll to a target. Where does the ball go?}","{Into the basket.|To the target.}","Nêu đích của bóng."],
    ["Ask where to stand.","Where do I stand?","Hỏi chỗ đứng."],
    ["Behind the line. Show Jo where to stand.","Stand behind the line.","Chỉ chỗ đứng."],
    ["I stepped over the line. Is that OK?","No, step back.","Sửa lỗi đứng quá vạch."],
    ["You’re the referee. Explain both rules.","{Stand behind the line and throw into the basket.|Stand behind the line and roll to the target.}","Nêu chỗ đứng và cách chơi."]
  ],
  [ // 21. Tàu nào của mình
    ["Choose our train trip. Zoo or farm?","zoo","farm"],
    ["{The zoo train leaves at ten.|The farm train leaves at nine.} What time?","{At ten.|At nine.}","Nhắc giờ khởi hành."],
    ["Ask which platform.","Which platform?","Hỏi sân ga."],
    ["{Platform two.|Platform four.} Tell Ben the platform.","{Platform two.|Platform four.}","Nhắn Ben."],
    ["This train is going to the beach. Is it ours?","{No, we’re going to the zoo.|No, we’re going to the farm.}","Kiểm tra điểm đến."],
    ["One last check. Where and when?","{Zoo train at ten, platform two.|Farm train at nine, platform four.}","Nói điểm đến, giờ và sân ga."]
  ],
  [ // 22. Hỏi tại bến xe
    ["Which bus do you need? Museum or market?","museum","market"],
    ["{The museum bus is blue.|The market bus is orange.} Which colour?","{Blue.|Orange.}","Xác nhận màu xe."],
    ["I forgot the time. Ask the driver.","What time does it leave?","Hỏi giờ xe chạy."],
    ["{Nine o’clock.|Ten o’clock.} Now ask for the stop number.","Which stop?","Hỏi số bến."],
    ["It’s stop three. Did I say thirteen?","No, three.","Phân biệt ba và mười ba."],
    ["Tell Jo the time, stop and bus colour.","{The blue bus leaves at nine from stop three.|The orange bus leaves at ten from stop three.}","Nhắc ba thông tin cho bạn."]
  ],
  [ // 23. Dấu chân bí ẩn
    ["Which clue first? Footprints or feathers?","footprints","feathers"],
    ["{Wet footprints by the pond.|White feathers by the pond.} What did we see?","{Wet footprints.|White feathers.}","Nói điều nhìn thấy."],
    ["Splash! What did you hear?","A splash.","Nói điều nghe thấy."],
    ["Something moved. Ask me what it was.","What was it?","Hỏi Cú đã thấy gì."],
    ["I only saw a tail. Are we sure it was a duck?","No, we’re not sure.","Trả lời theo bằng chứng."],
    ["Tell our story in order.","{First we saw footprints, then we heard a splash.|First we saw feathers, then we heard a splash.}","Kể hai sự việc theo thứ tự."]
  ],
  [ // 24. Lồng tiếng truyện tranh
    ["Our comic needs a voice. Cat or dog?","cat","dog"],
    ["{Cat finds a key.|Dog finds a hat.} Tell me what you found.","{I found a key!|I found a hat!}","Nói như nhân vật."],
    ["A child runs up. Ask if it’s theirs.","Is this yours?","Hỏi món đồ có phải của bạn ấy."],
    ["Yes, it’s mine! Give it back.","Here you are!","Nói khi trao đồ."],
    ["Switch roles. You’re the child now. Thank the {cat|dog}.","{Thank you for finding my key!|Thank you for finding my hat!}","Đổi vai và cảm ơn."],
    ["Read both speech bubbles in order.","Is this yours? Yes, thank you!","Lồng tiếng câu hỏi và lời đáp."]
  ]
]);
