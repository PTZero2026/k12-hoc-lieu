"use strict";

TutorDialogue.add(6, [
  [ // 1. Bữa tối · Nghe hiểu
    ["Which time shall we check first, Dad’s arrival or dinner?","arrival","dinner"],
    ["{Dad gets home at six.|We eat at seven.} Tell Jo that time in a sentence.","{Dad gets home at six.|Dinner starts at seven.}","Nói rõ sự việc gắn với giờ."],
    ["Find out the other time.","{When do we eat?|When does Dad get home?}","Hỏi mốc còn lại."],
    ["{We eat at seven.|Dad gets home at six.} How much time do we have between the two?","One hour.","Tính khoảng thời gian."],
    ["Can we start cooking at six thirty if we need forty minutes?","No, we’d finish at seven ten.","Kiểm tra giờ hoàn tất."],
    ["Suggest a start that leaves ten minutes to spare.","Let’s start at six ten.","Tính lùi từ giờ ăn."],
    ["Tell Dad what time to start and why.","Let’s cook at six ten so we’re ready ten minutes before dinner.","Chốt giờ và lý do."]
  ],
  [ // 2. Bữa tối · Phản hồi
    ["Will you set the table or make the salad?","table","salad"],
    ["{We need four places. What will you get?|We have tomatoes and cucumbers. What will you make?}","{I’ll get four plates.|I’ll make a salad.}","Nói việc mình nhận."],
    ["Ask when dinner starts.","What time is dinner?","Hỏi giờ cần hoàn thành."],
    ["Dinner is at seven. Your job takes fifteen minutes. When’s the latest start?","Six forty-five.","Tính giờ muộn nhất."],
    ["{A friend joins us. What changes?|The cucumbers are gone. We still have tomatoes. What changes?}","{We need five plates.|I’ll make a tomato salad.}","Điều chỉnh khi có tin mới."],
    ["I can help. Give me a small job.","{Could you get the cups?|Can you wash the tomatoes?}","Nhờ bạn làm một việc cụ thể."],
    ["Confirm both jobs and our deadline.","{I’ll get five plates and you get the cups before seven.|I’ll make the salad and you wash the tomatoes before seven.}","Nêu rõ người, việc và hạn."]
  ],
  [ // 3. Câu lạc bộ · Nghe hiểu
    ["Which club notice shall I read? Chess or music?","Chess","music"],
    ["{Chess meets on Tuesday in Room Five.|Music meets on Thursday in Room Three.} Which day?","{Tuesday.|Thursday.}","Xác định ngày sinh hoạt."],
    ["Confirm the room by asking a question.","{Is it Room Five?|Is it Room Three?}","Hỏi lại số phòng."],
    ["That’s right. It starts after lunch. Morning or afternoon?","In the afternoon.","Suy ra buổi học."],
    ["{Bring a pencil for a puzzle.|Bring a notebook for song ideas.} What should I pack?","{A pencil.|A notebook.}","Nghe đồ cần mang."],
    ["The room has changed to Room Seven. Has the day changed?","No, only the room has changed.","Giữ thông tin không đổi."],
    ["Pass the new notice to a classmate.","{Chess is on Tuesday after lunch in Room Seven. Bring a pencil.|Music is on Thursday after lunch in Room Seven. Bring a notebook.}","Nhắn đủ ngày, buổi, phòng và đồ dùng."]
  ],
  [ // 4. Câu lạc bộ · Phản hồi
    ["You’re welcoming someone to chess club. Beginner or returning player?","Beginner","returning player"],
    ["{I’ve never played. Can I join?|I came last year. Is it still in Room Five?}","{Yes, beginners are welcome.|Yes, it’s still in Room Five.}","Chào người mới hoặc xác nhận phòng 5."],
    ["Find out if I can come on Tuesday.","Are you free on Tuesday?","Hỏi lịch của người chơi."],
    ["Yes, after lunch. Where should we meet?","In Room Five after lunch.","Nhắc phòng và giờ."],
    ["I don’t have a chessboard. The club has boards. Do I need mine?","No, we have boards here.","Trấn an bạn."],
    ["There’s a puzzle on paper. What should I bring?","Bring a pencil for the puzzle.","Đề nghị đồ dùng kèm lý do."],
    ["Make a friendly invitation with the details.","Come to Room Five on Tuesday after lunch. Just bring a pencil!","Gộp lời mời, lịch và đồ cần mang."]
  ],
  [ // 5. Bạn mới · Nghe hiểu
    ["A new student has arrived. Ask about art or sport first?","art","sport"],
    ["{I love drawing animals.|I enjoy playing table tennis.} What did you learn about me?","{You like drawing animals.|You like table tennis.}","Nhắc lại sở thích."],
    ["Ask when I joined the class.","When did you join our class?","Hỏi thời điểm vào lớp."],
    ["Last week. Have I been here for a whole term?","No, you arrived last week.","Sửa mốc thời gian."],
    ["I’m nervous at break. Suggest something I might enjoy.","{Would you like to draw with me?|Would you like to play table tennis?}","Dựa vào sở thích để mời bạn."],
    ["{I have no paper.|I don’t have a bat.} We have spares. Can you help?","{I can share my paper.|You can borrow a bat.}","Giúp bạn vượt trở ngại."],
    ["Introduce me to Jo without sharing private details.","{Our new classmate joined last week and likes drawing animals.|Our new classmate joined last week and enjoys table tennis.}","Giới thiệu hai điều bạn vừa kể."]
  ],
  [ // 6. Bạn mới · Phản hồi
    ["Let’s invite a new artist. Draw in the library or courtyard?","library","courtyard"],
    ["{The library has quiet tables.|The courtyard has trees to sketch.} Why choose it?","{It’s quiet there.|We can draw the trees.}","Nêu lý do chọn chỗ."],
    ["I’m the new student. Invite me at break.","Would you like to draw with me at break time?","Mở lời rủ."],
    ["I’m interested but I need to return a book first. What could we do?","Let’s meet after you return it.","Linh hoạt đổi thời điểm."],
    ["Ask if I like drawing on my own or with others.","Do you prefer drawing alone or with friends?","Tìm hiểu cách bạn muốn tham gia."],
    ["I’d like one partner. Shall we invite the whole class?","No, we can draw together.","Tôn trọng ý bạn."],
    ["Confirm our meeting without putting pressure on me.","{We can meet in the library after you return the book if you like.|We can meet in the courtyard after you return the book if you like.}","Nhắc nơi và giờ, cho bạn quyền chọn."]
  ],
  [ // 7. Gọi món · Nghe hiểu
    ["At the café, what would you like first? Soup or bread?","Soup","bread"],
    ["{We have vegetable soup.|Sorry, we’re out of bread. We still have vegetable soup.} What can you order?","Vegetable soup, please.","Gọi món còn bán."],
    ["Ask what comes with it.","What comes with the soup?","Hỏi món đi kèm."],
    ["Rice today. The bread is gone. Which side is available?","Rice is available.","Xác nhận món thay thế."],
    ["Rice is two coins and soup is four. How much for both?","Six coins.","Tính tiền."],
    ["I wrote soup and bread by mistake. Correct me.","Soup and rice, please.","Chỉnh đơn."],
    ["Tell your friend what changed and how much it costs.","They ran out of bread. Soup with rice costs six coins.","Thuật lại món thay thế và giá."]
  ],
  [ // 8. Gọi món · Phản hồi
    ["Welcome back. Would you like a small bowl or a large bowl?","small","large"],
    ["{A small soup is three coins.|A large soup is five coins.} Place your order.","{A small soup, please.|A large soup, please.}","Nói món và cỡ."],
    ["The bread is gone. Ask what else is available.","What can I have instead of bread?","Hỏi món có thể thay."],
    ["We have rice for one coin. Does that work?","Yes, rice with my soup, please.","Chấp nhận thay đổi."],
    ["How much should I charge you in total?","{Four coins.|Six coins.}","Tính giá cả hai món."],
    ["I can offer juice for another two coins. You only have six. Could you afford it?","{Yes, that’s six altogether.|No, that would be eight.}","Đối chiếu ngân sách."],
    ["Confirm the order without juice and give the total.","{A small soup and rice for four coins, please.|A large soup and rice for six coins, please.}","Chốt đơn theo yêu cầu không lấy nước."]
  ],
  [ // 9. Ngày hội · Nghe hiểu
    ["At the parade, will you march or help at the gate?","march","gate"],
    ["{Marchers wear blue shirts.|Gate helpers wear yellow shirts.} What colour do you need?","{I need blue.|I need yellow.}","Xác định màu theo vai."],
    ["Ask about the trip home.","What should I bring for the trip home?","Hỏi đồ cần cho lúc về."],
    ["Bring a jacket. It gets cold after dark. When do you need it?","On the way home.","Phân biệt hai thời điểm."],
    ["I’ll wear my jacket instead of my team shirt in the parade. Is that the plan?","No, wear your team shirt first.","Nhắc quy định lúc diễu hành."],
    ["We meet at two and leave at six. Can a friend join at five for the start?","No, we meet at two.","Giữ đúng giờ bắt đầu."],
    ["Make a packing reminder for your role.","{Wear a blue shirt to march and pack a jacket for the trip home.|Wear a yellow shirt at the gate and pack a jacket for the trip home.}","Nêu hai món cùng mục đích."]
  ],
  [ // 10. Ngày hội · Phản hồi
    ["Festival help desk! Have you lost your shirt or your jacket?","shirt","jacket"],
    ["{You need blue for the parade.|The trip home will be cold.} Explain why you need a replacement.","{I need a blue shirt for the parade.|I need a jacket for the cold trip home.}","Nêu thiếu món gì và vì sao."],
    ["Ask to borrow one.","{Could I borrow a blue shirt?|Could I borrow a jacket?}","Hỏi mượn lịch sự."],
    ["I have a small one. You need a medium. What do you ask?","Do you have a medium one?","Hỏi đổi cỡ."],
    ["Found one. Please return it tomorrow. When is it due?","Tomorrow.","Xác nhận hạn trả."],
    ["Your friend has a blue shirt already. What should they also pack?","A jacket for the trip home.","Nhắc bạn."],
    ["Thank the helper and promise to return the item.","{Thanks for the shirt. I’ll bring it back tomorrow.|Thanks for the jacket. I’ll bring it back tomorrow.}","Cảm ơn và hẹn trả."]
  ],
  [ // 11. Trạm cứu hộ · Nghe hiểu
    ["We’re at the rescue centre. Visit the owl or the rabbit?","owl","rabbit"],
    ["{The owl sleeps during the day.|The rabbit rests at noon.} When should we avoid a visit?","{During the day.|At noon.}","Nghe giờ nghỉ."],
    ["Ask about a suitable time.","When can we visit?","Hỏi giờ có thể đến."],
    ["{After sunset.|Early in the morning.} Please keep quiet. What’s the rule?","We must be quiet.","Nhắc quy định."],
    ["{Sunset is at six.|The centre opens at eight and morning visits end at ten.} Is nine in the morning suitable?","{No, we need to wait until after sunset.|Yes, it’s between eight and ten.}","Áp dụng lịch đúng con vật."],
    ["Can I play loud music on the way in?","No, it could disturb the animals.","Giải thích quy tắc."],
    ["Give a visitor both the time and the rule.","{Come quietly after sunset to see the owl.|Come quietly in the early morning to see the rabbit.}","Hướng dẫn khách theo lựa chọn."]
  ],
  [ // 12. Trạm cứu hộ · Phản hồi
    ["An owl visit after sunset. Shall we go at six or seven?","six","seven"],
    ["{Six is before sunset today.|Seven is after sunset today.} Does our time work?","{No, we need a later time.|Yes, that’s after sunset.}","Kiểm tra điều kiện."],
    ["Ask exactly when the sun goes down.","What time is sunset?","Hỏi giờ mặt trời lặn."],
    ["Six thirty. The centre closes at eight. Suggest a time.","Let’s go at seven.","Chọn giờ trong khoảng."],
    ["My friend wants to visit at noon. Explain why we can’t.","The owl sleeps during the day.","Nêu lý do."],
    ["We have to whisper. How could you remind our group politely?","Could we all speak quietly, please?","Nhắc nhóm nhẹ nhàng."],
    ["Make our final plan in two sentences.","We’ll visit at seven after sunset. We’ll stay quiet so the owl can rest.","Chốt giờ, quy tắc và lý do."]
  ],
  [ // 13. Việc nhà · Nghe hiểu
    ["Which plants shall we check first, window or door?","window","door"],
    ["{The soil by the window is dry.|The soil by the door is wet.} Does this group need water?","{Yes, it’s dry.|No, it’s still wet.}","Quyết định dựa vào đất."],
    ["Ask about the other group.","{What about the plants by the door?|What about the plants by the window?}","Hỏi chậu còn lại."],
    ["{Those by the door are wet.|The ones by the window are dry.} Which group needs water now?","The plants by the window.","Chọn đúng chỗ."],
    ["I’ll water every plant. Should I?","No, skip the ones by the door.","Sửa dự định."],
    ["When should we check again if the note says tomorrow morning?","Tomorrow morning.","Xác nhận lần kiểm tra tới."],
    ["Write a message for the next helper.","Water only the plants by the window and check both groups tomorrow morning.","Nêu việc và lịch kiểm tra."]
  ],
  [ // 14. Việc nhà · Phản hồi
    ["You’re helping at home. Pick the watering can or the notebook.","watering can","notebook"],
    ["{You’ll water the dry plants.|You’ll write down which plants are wet.} What’s your job?","{I’ll water the dry plants.|I’ll record the wet plants.}","Xác nhận vai."],
    ["Find out where the dry plants are.","Which plants are dry?","Hỏi để phân loại."],
    ["The ones by the window. Those by the door are wet. Tell your partner what to do.","{Please note that the plants by the door are wet.|Please water the plants by the window.}","Giao việc còn lại."],
    ["One window pot is already damp. What should we change?","Skip the damp pot.","Điều chỉnh khi có ngoại lệ."],
    ["Why not rely on the location alone?","The soil may be different in each pot.","Giải thích vì sao cần kiểm tra."],
    ["Leave a clear rule for tomorrow.","Check the soil in each pot and water only the dry ones.","Rút ra quy tắc có thể dùng lại."]
  ],
  [ // 15. Đổi sách · Nghe hiểu
    ["Book swap day! Are you bringing a comic or a novel?","comic","novel"],
    ["{One comic is enough.|One novel is enough.} How many books do you bring?","Just one.","Xác định số lượng."],
    ["Ask when the exchange takes place.","When is the book swap?","Hỏi ngày."],
    ["Saturday in the park. Where should we go?","To the park.","Nhắc địa điểm."],
    ["Can you leave with a different book?","Yes, I can swap mine.","Nói quyền đổi sách."],
    ["It’s raining. The event moves to the hall. What stays the same?","It’s still on Saturday and I bring one book.","Giữ quy tắc và ngày."],
    ["Send a corrected note with your book choice.","{I’ll bring one comic to the hall on Saturday and swap it.|I’ll bring one novel to the hall on Saturday and swap it.}","Nhắn đủ lịch mới và việc làm."]
  ],
  [ // 16. Đổi sách · Phản hồi
    ["You’re running the swap. Will you welcome Jo or Mia first?","Jo","Mia"],
    ["{Jo arrives with three books.|Mia arrives without a book.} We exchange one each. What should this visitor do?","{Please choose one to swap.|Please bring one book to swap.}","Áp dụng quy định một đổi một."],
    ["Ask what type of book the visitor wants.","What kind of book would you like?","Hỏi sở thích."],
    ["I’d love a story about space. Offer the moon book.","Would you like this story about the moon?","Gợi ý phù hợp."],
    ["May I take two for my one?","Sorry, it’s one book for one book.","Giải thích giới hạn."],
    ["My friend wants to come. It’s Saturday at the park. Tell them when and where.","Come to the park on Saturday.","Nhắn ngày và địa điểm."],
    ["Explain the swap to our next visitor.","Bring one book and take a different one home.","Nói trọn quy tắc."]
  ],
  [ // 17. Bản tin mưa · Nghe hiểu
    ["Gardening day. Check the morning forecast or afternoon forecast?","morning","afternoon"],
    ["{It’s dry before lunch.|It will rain after lunch.} What did the forecast say?","{It’s dry this morning.|It will rain this afternoon.}","Nhắc dự báo vừa chọn."],
    ["Ask about the other half of the day.","{Will it rain after lunch?|Will it be dry before lunch?}","Hỏi buổi còn lại."],
    ["Yes. We want to plant while it’s dry. When shall we start?","Before lunch.","Chọn lúc không mưa."],
    ["Lunch is at twelve and planting takes an hour. Is eleven thirty early enough?","No, we’d finish at twelve thirty.","Kiểm tra thời lượng."],
    ["We can start at ten. When would we finish?","At eleven.","Tính giờ xong."],
    ["Give the class our plan and the reason.","We’ll plant from ten to eleven because rain is coming after lunch.","Báo thời gian và lý do."]
  ],
  [ // 18. Bản tin mưa · Phản hồi
    ["Rain is coming after lunch. Suggest planting at nine or ten.","nine","ten"],
    ["{Nine gives us three hours before noon.|Ten gives us two hours before noon.} State your choice.","{Let’s plant at nine.|Let’s plant at ten.}","Đề xuất mốc giờ."],
    ["Ask how long the planting will take.","How long will it take?","Hỏi thời lượng."],
    ["An hour and a half. When will we finish?","{At ten thirty.|At eleven thirty.}","Tính giờ xong."],
    ["The tools arrive at ten. Can we start at the time you chose?","{No, we should wait until ten.|Yes, the tools arrive just in time.}","Điều chỉnh theo dụng cụ."],
    ["We now start at ten. What if the rain arrives early?","We could move inside and label the pots.","Đề xuất dự phòng."],
    ["Send the class a short update.","Start at ten and finish before lunch. If it rains early, label the pots indoors.","Chốt giờ và phương án khi mưa."]
  ],
  [ // 19. Giải đấu · Nghe hiểu
    ["Tournament schedule. Which match, nine or ten?","nine","ten"],
    ["{The first match starts at nine.|The second starts at ten.} What time is kick-off?","{Nine o’clock.|Ten o’clock.}","Nhắc giờ thi đấu."],
    ["Ask how early the players must arrive.","How early should the players arrive?","Hỏi số phút phải có mặt trước."],
    ["Fifteen minutes early. Give me the arrival time.","{Eight forty-five.|Nine forty-five.}","Tính lùi từ giờ bóng lăn."],
    ["What’s another way to say that?","{A quarter to nine.|A quarter to ten.}","Đổi cách nói giờ."],
    ["Our walk takes ten minutes. When must we leave at the latest?","{Eight thirty-five.|Nine thirty-five.}","Tính thêm thời gian đi bộ."],
    ["Give the captain all three times.","{Leave at eight thirty-five, arrive at eight forty-five and play at nine.|Leave at nine thirty-five, arrive at nine forty-five and play at ten.}","Gửi giờ đi, đến và đá."]
  ],
  [ // 20. Giải đấu · Phản hồi
    ["You’re team captain. Choose a walk or a bus to the nine o’clock match.","walk","bus"],
    ["{The walk takes twenty minutes.|The bus takes ten minutes.} How long is our journey?","{Twenty minutes.|Ten minutes.}","Nhớ thời gian di chuyển."],
    ["Ask the coach about the arrival rule.","When must we be there?","Hỏi hạn có mặt."],
    ["Fifteen minutes before the match. What time is that?","Eight forty-five.","Đổi yêu cầu sang giờ."],
    ["When should we leave with no extra time?","{Eight twenty-five.|Eight thirty-five.}","Trừ thời gian đi đường."],
    ["Let’s allow five extra minutes. When should we leave now?","{Eight twenty.|Eight thirty.}","Dự trù thêm năm phút."],
    ["Send your team the departure time and the rule.","{Leave at eight twenty so we’re there fifteen minutes before nine.|Leave at eight thirty so we’re there fifteen minutes before nine.}","Nhắn giờ đi và lý do."]
  ],
  [ // 21. Vé bảo tàng · Nghe hiểu
    ["Which museum area interests you? Garden or tower?","Garden","tower"],
    ["{The garden is included.|The tower needs another ticket.} Can you enter on the basic ticket?","{Yes, the garden is included.|No, I need another ticket.}","Xác định quyền vào cửa."],
    ["Ask about the other area.","{What about the tower?|What about the garden?}","Hỏi khu còn lại."],
    ["{The tower costs extra.|The garden is included.} Which one has an extra charge?","The tower.","Phân biệt hai khu."],
    ["An extra ticket is three coins. We have two. Are we able to buy it?","No, we need one more coin.","So ngân sách với giá."],
    ["What can we visit now without spending more?","We can see the garden.","Chọn chỗ phù hợp."],
    ["Explain both options to our visitor.","The basic ticket covers the garden, but the tower costs three coins extra.","Nói cả phạm vi vé và phụ phí."]
  ],
  [ // 22. Vé bảo tàng · Phản hồi
    ["Do you have one extra coin or four extra coins for the museum?","one","four"],
    ["{You have one coin.|You have four coins.} The tower costs three more. Can you afford it?","{No, I’m two coins short.|Yes, I’d have one left.}","Tính khoản còn thiếu hoặc còn dư."],
    ["Ask what the basic ticket includes.","What does this ticket include?","Hỏi phạm vi vé."],
    ["It covers the garden. The tower is separate. What can everyone see?","Everyone can visit the garden.","Tìm lựa chọn chung."],
    ["I have no extra money. Can we still visit somewhere together?","Yes, let’s visit the garden.","Mời bạn đi cùng."],
    ["The garden closes at four. It’s three thirty now. How long is left?","Thirty minutes.","Tính thời gian còn lại."],
    ["Tell the group your plan without assuming anyone can pay extra.","Let’s spend half an hour in the garden. The tower needs a separate ticket.","Chốt kế hoạch chung và lưu ý vé."]
  ],
  [ // 23. Truyện chiếc hộp · Nghe hiểu
    ["Jo lifts a box. Focus on the sound or the label?","sound","label"],
    ["{It rattles as she lifts it.|The label says tiny bells.} Which clue did you notice?","{I heard a rattle.|I read the words tiny bells.}","Nhắc manh mối đầu."],
    ["Ask about the other clue.","{What does the label say?|What sound did it make?}","Hỏi dấu hiệu kia."],
    ["{It says tiny bells.|It rattled when Jo lifted it.} What might be inside?","There might be bells inside.","Đưa phỏng đoán."],
    ["Jo opens the box and sees three little bells. How many?","Three bells.","Xác nhận khi hộp mở."],
    ["Did she see the bells before hearing the rattle?","No, she heard it first.","Đặt sự việc đúng thứ tự."],
    ["Retell the discovery in one sentence.","Jo heard a rattle when she lifted the box and then found three bells inside.","Kể thời điểm, âm thanh và vật tìm thấy."]
  ],
  [ // 24. Truyện chiếc hộp · Phản hồi
    ["Tell the box story as Jo or as a reporter.","Jo","reporter"],
    ["{Start with I. You lifted the box.|Start with Jo. She lifted the box.} Give me the opening.","{I lifted the box.|Jo lifted the box.}","Mở đầu đúng ngôi kể."],
    ["A noise! Ask me to describe it.","What did it sound like?","Hỏi về âm thanh."],
    ["It was a rattle. Add that to the opening.","{I heard a rattle when I lifted the box.|Jo heard a rattle when she lifted the box.}","Nối hai sự kiện bằng từ chỉ thời điểm."],
    ["Inside were three tiny bells. What was the surprise?","{I found three tiny bells.|Jo found three tiny bells.}","Kể phát hiện theo ngôi đã chọn."],
    ["Someone says there were four bells. Correct that.","There were three bells, not four.","Sửa số lượng."],
    ["Give us your complete ending in character.","{I lifted the box, heard a rattle and found three tiny bells inside.|Jo heard a rattle as she lifted the box and found three tiny bells inside.}","Kể liền mạch và giữ ngôi kể."]
  ]
]);
