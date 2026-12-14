"use strict";

TutorDialogue.add(4, [
  [ // 1. Lịch chiều của cả nhà
    ["We’re planning a family walk. Shall we ask Mum or Dad first?","Mum","Dad"],
    ["{Mum is free from four.|Dad is free from five.} When can we start with that person?","{At four.|At five.}","Nêu giờ người vừa chọn rảnh."],
    ["Find out about {Dad|Mum} too.","{When is Dad free?|When is Mum free?}","Hỏi lịch người còn lại."],
    ["{Dad can come from five.|Mum can come from four.} What’s the earliest time for both?","Five o’clock.","Chọn giờ sớm nhất cả hai đi được."],
    ["The park closes at five, but the lake path stays open. Where can we go?","Let’s walk by the lake.","Đổi địa điểm cho kịp giờ."],
    ["Leave a message for the whole family.","Let’s meet by the lake at five when everyone is free.","Nhắn thời gian, địa điểm và lý do."]
  ],
  [ // 2. Chia việc trước bữa tối
    ["Dinner team! Do you want the plates or the vegetables?","plates","vegetables"],
    ["{The plates are on the low shelf.|The vegetables are by the sink.} Where do you start?","{At the low shelf.|By the sink.}","Xác định chỗ làm việc."],
    ["Check which job I can do.","{Can you wash the vegetables?|Can you get the plates?}","Hỏi Cú có làm được việc còn lại."],
    ["{I can wash them. What will you do?|I can’t reach the plates. Can we swap?}","{I’ll get the plates.|Sure. I’ll get the plates.}","Thống nhất người lấy đĩa."],
    ["We have three plates for four people. How many more?","One more plate.","Tính số đĩa còn thiếu."],
    ["Remind us of our jobs before we start.","You wash the vegetables and I’ll get four plates.","Phân công lại và nói số đĩa."]
  ],
  [ // 3. Đổi phòng triển lãm
    ["Which exhibition are you visiting? Science or art?","Science","art"],
    ["{Science was in Room Six.|Art was in Room Eight.} What was the old room?","{Room Six.|Room Eight.}","Nhắc phòng ban đầu."],
    ["There’s a new sign. Ask where to go.","Where is it now?","Hỏi nơi mới."],
    ["{It’s in the hall at two.|It’s in the library at three.} What time does it start?","{At two.|At three.}","Nghe giờ bắt đầu."],
    ["Mia is at the old door. Redirect her.","{Come to the hall.|Come to the library.}","Chỉ đúng chỗ cho Mia."],
    ["The show will start an hour later. Announce the change.","{Science is in the hall at three.|Art is in the library at four.}","Cập nhật giờ, giữ đúng sự kiện và nơi mới."]
  ],
  [ // 4. Hỏi lại đề bài
    ["Today’s drawing task. Map or poster?","map","poster"],
    ["{Draw a map and label some places.|Draw a poster and label some animals.} What will you draw?","{A map.|A poster.}","Xác nhận sản phẩm."],
    ["You missed a number. Find it out.","{How many places should I label?|How many animals should I label?}","Hỏi số lượng cần ghi tên."],
    ["{Two places.|Three animals.} Tell your partner.","{Label two places.|Label three animals.}","Nói yêu cầu rõ ràng."],
    ["Do the labels need to be in English? Ask the teacher.","Should we write in English?","Hỏi ngôn ngữ cần dùng."],
    ["Yes, please. Repeat the full task.","{Draw a map and label two places in English.|Draw a poster and label three animals in English.}","Chốt ba chi tiết của đề."]
  ],
  [ // 5. Hiểu nhầm lịch hẹn
    ["Which bus number did you hear? Fifteen or fifty?","fifteen","fifty"],
    ["{Fifteen ends in teen.|Fifty ends in ty.} Check what you heard with me.","{Bus fifteen, is that right?|Bus fifty, is that right?}","Đọc số và hỏi lại."],
    ["Actually, the ticket says fifty. Can you say the digits?","Five, zero.","Đọc từng chữ số."],
    ["Now find out which stop.","Which stop should we use?","Hỏi bến đón."],
    ["Stop three at nine. I heard stop nine. Is that right?","No, stop three at nine.","Phân biệt giờ và số bến."],
    ["Send me one clear travel message.","Take bus fifty from stop three at nine.","Gửi đủ ba thông tin."]
  ],
  [ // 6. Thống nhất trò chơi
    ["What would you like to do first? Draw or play outside?","Draw","play outside"],
    ["{You like drawing. Why might a quiet room help?|You want to run. Why go outside?}","{I can think in a quiet room.|There is more space outside.}","Đưa một lý do cho lựa chọn."],
    ["Find out what your friend wants.","What would you like to do?","Hỏi ý kiến bạn."],
    ["{I want to play outside.|I want to draw.} How can we do both?","{We can draw first and then play outside.|We can play outside first and draw later.}","Xếp thứ tự cho hai việc."],
    ["The playground closes soon. Which must come first?","Let’s play outside first.","Điều chỉnh theo giờ đóng cửa."],
    ["Great! Tell Jo our new plan and why.","Let’s play outside before it closes, then draw indoors.","Giải thích thứ tự cuối cùng."]
  ],
  [ // 7. Thực đơn có giới hạn
    ["Lunch counter! Would you like soup or noodles?","soup","noodles"],
    ["{Soup is available.|Sorry, noodles are sold out. We have soup.} What can I serve you?","Soup, please.","Gọi món còn bán."],
    ["You want something with egg. Ask about the soup.","Does the soup have egg?","Hỏi thành phần."],
    ["Yes, it does. The noodles are sold out. What do we know about the soup?","The soup has egg.","Báo lại thông tin."],
    ["Your friend wants noodles too. What’s the problem?","The noodles are sold out.","Cho bạn biết mì đã hết."],
    ["Recommend something with egg and explain.","Try the soup. It has egg and there are no noodles left.","Gợi ý món đáp ứng yêu cầu và giải thích."]
  ],
  [ // 8. Sửa công thức cho đủ người
    ["Our fruit mix is for four or six. How many guests?","four","six"],
    ["{Four guests. Two bananas serve two.|Six guests. Two bananas serve two.} How many bananas per guest?","One banana each.","Tìm số chuối cho một người."],
    ["Check whether everyone wants a serving.","Does everyone want some?","Hỏi có ai bỏ phần."],
    ["Yes. How many bananas should we buy?","{Four bananas.|Six bananas.}","Tính đủ cho cả nhóm."],
    ["We already have two. How many more do we need?","{Two more.|Four more.}","Trừ số quả đã có."],
    ["Tell the cook the total and what to buy.","{Four in total. Buy two more.|Six in total. Buy four more.}","Phân biệt số cần dùng với số cần mua."]
  ],
  [ // 9. Ba chiếc áo gần giống
    ["Which pattern is on your lost jacket? Stripes or stars?","stripes","stars"],
    ["{Stripes and a hood, no pockets.|Stars and two pockets, no hood.} Describe yours.","{Mine has stripes and a hood.|Mine has stars and two pockets.}","Nêu hai đặc điểm."],
    ["The first jacket has {stripes|stars}. Ask about {a hood|pockets}.","{Does it have a hood?|Does it have pockets?}","Hỏi dấu hiệu thứ hai."],
    ["Yes. But it also has {pockets|a hood}. Is it yours?","{No, mine has no pockets.|No, mine has no hood.}","Chỉ ra điểm khác."],
    ["The second is plain. What pattern do we still need?","{Stripes.|Stars.}","Nhắc họa tiết."],
    ["Let’s check the third. Give all three details.","{Stripes and a hood but no pockets.|Stars and two pockets but no hood.}","Nói cả đặc điểm có và không có."]
  ],
  [ // 10. Đổi hàng có điều kiện
    ["Would you like a warmer or lighter coat?","warmer","lighter"],
    ["{The blue coat is thick. The red one is thin.|The red coat is light. The blue one is heavy.} Which suits you?","{The blue coat.|The red coat.}","Chọn áo theo nhu cầu."],
    ["Ask to try it on.","{Could I try the blue coat?|Could I try the red coat?}","Xin thử đúng áo."],
    ["It fits. Exchanges need a receipt. What must you show?","My receipt.","Nêu giấy tờ cần có."],
    ["You have a receipt but the tag is missing. Ask if that matters.","Can I exchange it without the tag?","Hỏi điều kiện đổi."],
    ["Yes, with the receipt. Tell me your choice and why.","{I’d like the blue one because it’s warmer.|I’d like the red one because it’s lighter.}","Yêu cầu đổi và giải thích."]
  ],
  [ // 11. Con nào vừa ghé qua
    ["Garden visitors! Check the carrots or the pond first?","carrots","pond"],
    ["{Some carrots are missing. I saw long ears.|I heard a quack by the pond.} What clue did we get?","{Long ears.|A quack.}","Nhắc manh mối."],
    ["Ask if I saw the whole animal.","Did you see the whole animal?","Kiểm tra điều Cú biết chắc."],
    ["No. Give me a possible animal.","{It might be a rabbit.|It could be a duck.}","Đoán nhưng để ngỏ khả năng khác."],
    ["Can I write that we know for sure?","No, we’re not sure.","Nêu mức chắc chắn."],
    ["Tell our group the clue and your guess.","{You saw long ears, so I think it was a rabbit.|You heard a quack, so I think it was a duck.}","Ghép dấu hiệu với dự đoán."]
  ],
  [ // 12. Thiết kế chỗ ở
    ["A home for our toy rabbit. Under a tree or beside a wall?","tree","wall"],
    ["{The tree gives shade but it’s noisy.|The wall is quiet but sunny.} What’s good about this place?","{It has shade.|It’s quiet.}","Nêu ưu điểm."],
    ["Ask what else the rabbit needs.","What else does it need?","Hỏi nhu cầu của thỏ."],
    ["Fresh water and a quiet place in the shade. What’s missing?","{Fresh water and a quiet place.|Fresh water and shade.}","So nhu cầu với nơi đã chọn."],
    ["We can add a water bowl. What else could we add?","{A quiet corner.|A little roof for shade.}","Khắc phục điểm còn thiếu."],
    ["Describe the improved home.","{A quiet corner under the tree with fresh water.|A shady spot by the wall with fresh water.}","Giới thiệu chỗ ở sau khi sửa."]
  ],
  [ // 13. Tin nhắn nhờ giúp
    ["An urgent note! Check the keys or the door first?","keys","door"],
    ["{The keys are on the shelf. Where are they?|The door is closed. Is it open?}","{On the shelf.|No, it’s closed.}","Báo điều đã kiểm tra."],
    ["Ask me about the other job.","{Is the door closed?|Where are the keys?}","Hỏi phần chưa rõ."],
    ["{Yes, the door is closed.|They’re on the shelf.} Send both details.","The keys are on the shelf and the door is closed.","Gộp hai tin."],
    ["Now Mum needs the keys on the table. What changed?","The keys need to go on the table.","Nói việc mới."],
    ["Done. Leave Mum a short update.","The keys are on the table now. The door is closed.","Báo vị trí cuối cùng và tình trạng cửa."]
  ],
  [ // 14. Khách tới ở
    ["Welcome, guest! Did you bring a bag or a suitcase?","bag","suitcase"],
    ["{Bags go by the door.|Suitcases go beside the stairs.} Where will you put yours?","{By the door.|Beside the stairs.}","Nêu chỗ cất hành lý."],
    ["You need the bathroom. Ask the host.","Where’s the bathroom?","Hỏi vị trí."],
    ["It’s across from the kitchen. What is opposite it?","The kitchen.","Nhắc mốc đối diện."],
    ["Our other guest thinks the bathroom is inside the kitchen. Help!","It’s across from the kitchen.","Sửa cách hiểu."],
    ["Now welcome someone with the same luggage.","{Leave your bag by the door. The bathroom is across from the kitchen.|Leave your suitcase beside the stairs. The bathroom is across from the kitchen.}","Đổi vai và hướng dẫn khách mới."]
  ],
  [ // 15. Xe buýt đổi tuyến
    ["Our bus has a new route. Going to the park or the library?","park","library"],
    ["{The park stop is open.|The library stop is closed. Use the park stop.} Where will you get off?","At the park.","Xác nhận điểm xuống."],
    ["Ask about the walk from there.","How do I get there from the stop?","Hỏi đoạn đi bộ."],
    ["{The park gate is straight ahead.|Walk back one block to the library.} Repeat that.","{Go straight to the gate.|Walk back one block.}","Nhắc đường sau khi xuống xe."],
    ["A sign says the library stop is closed. Can I get off there?","No, get off at the park.","Sửa điểm xuống."],
    ["Guide Jo from the bus to your destination.","{Get off at the park and walk straight to the gate.|Get off at the park and walk back one block.}","Chỉ cả hai chặng."]
  ],
  [ // 16. Quầy chỉ đường
    ["Where do you need directions to? Bakery or school?","bakery","school"],
    ["{The bridge to the bakery is closed.|The bridge to the school is closed.} What’s the problem?","The bridge is closed.","Nêu trở ngại."],
    ["Ask for another way.","Is there another way?","Hỏi đường khác."],
    ["{Walk past the school and turn left.|Walk past the bakery and turn right.} Which place do you pass?","{The school.|The bakery.}","Nhớ mốc đi qua."],
    ["I’ll turn {right|left} there. Correct?","{No, turn left.|No, turn right.}","Sửa hướng."],
    ["Give the full route without the bridge.","{Walk past the school, then turn left to the bakery.|Walk past the bakery, then turn right to the school.}","Hướng dẫn tới đích."]
  ],
  [ // 17. Khu vườn sau cơn mưa
    ["After the storm, check the tall plant or the pots?","tall plant","pots"],
    ["{The tall plant fell over.|Two pots are full of water.} What happened?","{The tall plant fell over.|Two pots filled with water.}","Báo việc quan sát được."],
    ["Ask what we can do.","How can we help?","Hỏi cách giúp."],
    ["{We can support it with a stick.|We can ask the gardener to drain them.} What’s the plan?","{Let’s use a stick.|Let’s ask the gardener.}","Đề xuất cách xử lý."],
    ["The soil is wet. Should we add water?","No, it’s already wet.","Giải thích về đất."],
    ["Tell the class one problem and one action.","{The plant fell over. Let’s help it stand up.|The pots are full. Let’s ask the gardener for help.}","Nêu vấn đề và hành động."]
  ],
  [ // 18. Bản tin thời tiết sân trường
    ["School weather report! Plan a race or a kite show?","race","kite show"],
    ["{The race needs a dry track.|The kite show needs gentle wind.} What do we need?","{A dry track.|Gentle wind.}","Nêu điều kiện."],
    ["Ask about the afternoon forecast.","What will the weather be like after lunch?","Hỏi dự báo."],
    ["Strong winds and rain after lunch. The morning is dry with a breeze. When should we start?","In the morning.","Chọn buổi phù hợp."],
    ["Is the afternoon still a good idea?","No, the wind will be too strong.","Giải thích vì sao đổi."],
    ["Make a playground announcement.","{The race is this morning before the storm.|The kite show is this morning before the strong winds.}","Thông báo hoạt động và buổi mới."]
  ],
  [ // 19. Nghe bình luận trận đấu
    ["Who scored first? Red or Blue? You choose the story.","Red","Blue"],
    ["{Red scored once. Blue has no goals.|Blue scored once. Red has no goals.} Who leads?","{Red leads one to nil.|Blue leads one to nil.}","Tường thuật đầu trận."],
    ["Ask how much time is left.","How much time is left?","Hỏi thời gian còn lại."],
    ["One minute. {Blue|Red} scores! What’s the score?","One all.","Cập nhật tỉ số."],
    ["That’s the final whistle. Did {Red|Blue} win?","No, it was a draw.","Sửa kết quả nếu cần."],
    ["Give a short report from start to finish.","{Red led, but Blue scored at the end. It was a draw.|Blue led, but Red scored at the end. It was a draw.}","Kể theo thứ tự và kết quả."]
  ],
  [ // 20. Phỏng vấn sau trận
    ["Who shall we interview? Goalkeeper or scorer?","Goalkeeper","scorer"],
    ["{I saved a shot in the last minute.|I scored in the last minute.} What did I do?","{You saved a shot.|You scored a goal.}","Nhắc hành động của cầu thủ."],
    ["Find out how I felt.","How did you feel?","Hỏi cảm xúc."],
    ["{I felt relieved.|I felt proud.} Ask why.","Why did you feel that way?","Hỏi lý do."],
    ["{We almost lost our lead.|It was my first goal.} When did it happen?","In the last minute.","Nhớ thời điểm."],
    ["Close your interview with the action and feeling.","{The goalkeeper saved a shot and felt relieved.|The player scored a first goal and felt proud.}","Tổng kết bằng lời phóng viên."]
  ],
  [ // 21. Chọn chuyến đi
    ["Day trip! Do you prefer the lake or the hill?","lake","hill"],
    ["{The later bus stops by the lake.|Only the early bus stops at the hill.} Which bus do we need?","{The later bus.|The early bus.}","Chọn chuyến đúng."],
    ["Ask for the departure time.","When does it leave?","Hỏi giờ đi."],
    ["{At ten.|At eight.} We need to be there ten minutes early. What time?","{Nine fifty.|Seven fifty.}","Tính giờ có mặt."],
    ["The other bus costs less but misses our stop. Should we change?","No, it misses our stop.","Giải thích quyết định."],
    ["Leave a clear travel note.","{Meet at nine fifty for the ten o’clock bus to the lake.|Meet at seven fifty for the eight o’clock bus to the hill.}","Nêu giờ gặp, chuyến và đích."]
  ],
  [ // 22. Báo hành lý thất lạc
    ["Which mark was on the missing bag? Star or moon?","Star","moon"],
    ["{It was a yellow star.|It was a silver moon.} Describe the mark.","{A yellow star.|A silver moon.}","Nói hình và màu."],
    ["We have two black bags. Ask about the first one.","What mark is on the first bag?","Hỏi dấu hiệu nhận biết."],
    ["It has a {blue star|gold moon}. Is this yours?","{No, mine has a yellow star.|No, mine has a silver moon.}","Phân biệt hai màu."],
    ["There may be another one. Ask me to check.","Could you check again, please?","Nhờ kiểm tra lại."],
    ["Here’s a black bag with a {yellow star|silver moon}. Confirm it.","Yes, that’s mine. Thank you!","Nhận hành lý và cảm ơn."]
  ],
  [ // 23. Nghe người kể chưa chắc chắn
    ["Story sounds! Did the narrator hear a roar or a splash?","roar","splash"],
    ["{I heard a roar but saw nothing.|I heard a splash but saw nothing.} What is certain?","{You heard a roar.|You heard a splash.}","Chỉ kể điều chắc chắn."],
    ["Ask what I think made it.","What do you think it was?","Hỏi dự đoán."],
    ["{Maybe a dragon.|Maybe a big fish.} Did I see one?","No, you didn’t.","Phân biệt nghe với thấy."],
    ["Suggest another possible cause.","{It might be thunder.|It might be a stone falling in.}","Đưa cách giải thích khác."],
    ["Retell it without turning a guess into a fact.","{I heard a roar. It might be a dragon.|I heard a splash. It might be a fish.}","Kể lại và dùng từ chỉ khả năng."]
  ],
  [ // 24. Hai kết thúc cho một truyện
    ["Our characters reach a river. They find wood or a rope. Pick one.","wood","rope"],
    ["{The wood floats.|The rope reaches a little boat.} What can they use it for?","{They can build a raft.|They can pull the boat closer.}","Dùng vật đã có trong truyện."],
    ["Ask if the river is calm.","Is the river calm?","Hỏi điều kiện dòng sông."],
    ["It’s too fast today. What could they do first?","They can wait for help.","Đề xuất cách chờ an toàn."],
    ["A guide arrives the next morning. The river is calm. Finish the story.","{The guide takes them across on the raft.|They pull the boat in and cross with the guide.}","Kết truyện có người hướng dẫn."],
    ["Why does this ending fit?","{They had wood for a raft.|They had a rope to reach the boat.}","Dẫn lại chi tiết từ đầu."]
  ]
]);
