"use strict";

TutorDialogue.add(5, [
  [ // 1. Cuối tuần nhà mình
    ["Plan a family meal. Saturday or Sunday for the first idea?","Saturday","Sunday"],
    ["{I work all Saturday.|I’m free on Sunday.} Which day is possible for me?","Sunday works for you.","Tìm ngày Cú có thể dự."],
    ["Check when Grandpa can join.","When can Grandpa come?","Hỏi lịch của ông."],
    ["Only before lunch on Sunday. Breakfast or dinner?","Breakfast on Sunday.","Chọn bữa phù hợp."],
    ["The café opens at nine. Grandpa leaves at eleven. Suggest a time.","Let’s meet at nine thirty.","Chọn một giờ trong khoảng."],
    ["Send the invitation and explain the choice.","Let’s have breakfast on Sunday at nine thirty so Grandpa can come.","Mời cả nhà, nói thời điểm và lý do."]
  ],
  [ // 2. Phỏng vấn ký ức
    ["I’m Grandpa. Which memory do you want to hear about? Boats or kites?","Boats","kites"],
    ["{I made paper boats as a child.|I made kites from old paper.} What did I make?","{Paper boats.|Paper kites.}","Nhắc món đồ chơi."],
    ["Interview me about the place.","{Where did you sail them?|Where did you fly them?}","Hỏi nơi chơi đúng với đồ vật."],
    ["{On the village pond.|In a field near the river.} Ask who joined me.","Who went with you?","Hỏi người chơi cùng."],
    ["My cousin. A new road is there now. Can we play in exactly the same spot?","No, there’s a road there now.","Nêu điều đã thay đổi."],
    ["Give a short radio introduction.","{Grandpa sailed paper boats with his cousin on the village pond.|Grandpa flew paper kites with his cousin in a field.}","Tóm tắt trò chơi, người và nơi."]
  ],
  [ // 3. Hội chợ khoa học
    ["Our science fair guests are here. Start with ice or shadows?","ice","shadows"],
    ["{Show the melting ice first.|Show the moving shadow first.} Introduce the demonstration.","{Watch this ice melt.|Watch the shadow move.}","Mời khách quan sát."],
    ["Ask when visitors may ask questions.","When can they ask questions?","Hỏi quy định."],
    ["After the timer rings. It’s still ticking. Can I interrupt?","Please wait for the timer.","Nhắc quy định lịch sự."],
    ["Ring! What can you say to the visitors now?","Do you have any questions?","Mời khách đặt câu hỏi."],
    ["Explain the two steps to the next presenter.","{Show the ice first, then take questions after the timer.|Show the shadow first, then take questions after the timer.}","Bàn giao theo thứ tự."]
  ],
  [ // 4. Giới thiệu thí nghiệm
    ["Which model will you test? Paper boat or paper cup?","boat","cup"],
    ["{The dry boat floated.|The empty cup floated.} Describe the first result.","{The dry boat floated.|The empty cup floated.}","Tường thuật lần đầu."],
    ["Ask what changed in the second test.","What changed in the second test?","Hỏi yếu tố thay đổi."],
    ["{We soaked the boat.|We added stones to the cup.} It sank. What happened?","{The wet boat sank.|The cup with stones sank.}","Nói kết quả lần hai."],
    ["Does one test tell us what always happens?","No, we need more tests.","Giới hạn điều có thể kết luận."],
    ["Tell the audience what we saw both times.","{The dry boat floated but the wet one sank.|The empty cup floated but it sank with stones inside.}","So sánh hai lần thử."]
  ],
  [ // 5. Hai lời kể về một hiểu nhầm
    ["Who should tell the playground story first? Ben or Lin?","Ben","Lin"],
    ["{Ben says he waved and Lin walked away.|Lin says she was looking for her bag.} What did you hear?","{Ben waved and Lin walked away.|Lin was looking for her bag.}","Nhắc lời của một bên."],
    ["Invite the other person to speak.","{Lin, what happened?|Ben, what did you see?}","Hỏi người còn lại."],
    ["{I was looking for my bag. I didn’t see Ben.|I waved but Lin walked away.} Did they notice the same things?","No, they noticed different things.","Đối chiếu hai góc nhìn."],
    ["Ben thinks Lin was angry. Are we sure?","No, she may not have seen him.","Phân biệt suy đoán và điều biết được."],
    ["Help them understand each other.","Ben waved, but Lin was looking for her bag and missed him.","Kể đủ hai phía mà không trách bạn."]
  ],
  [ // 6. Hòa giải khi chơi nhóm
    ["One game for four friends. Cards or a ball?","Cards","ball"],
    ["{One child deals every round.|One child keeps the ball all the time.} Who misses out?","The other three children.","Nhận ra ai chưa được tham gia."],
    ["Ask the group what they want.","What would you like to do?","Mời nhóm nêu mong muốn."],
    ["We all want a turn. Suggest a rule.","{Let’s take turns dealing.|Let’s pass the ball to everyone.}","Đề xuất luật chia lượt."],
    ["Someone says it will take too long. Offer a short trial.","Could we try it for one round?","Đề nghị thử trong thời gian ngắn."],
    ["What should we check after that round?","Did everyone get a turn?","Hỏi lại để biết luật có hiệu quả."]
  ],
  [ // 7. Suất ăn trong ngân sách
    ["You have five coins. Start with soup or noodles?","soup","noodles"],
    ["{Soup costs three.|Noodles cost four.} How much is left?","{Two coins.|One coin.}","Tính tiền còn lại."],
    ["Find out the price of rice.","How much is the rice?","Hỏi giá cơm."],
    ["Two coins. Can you add it?","{Yes, I have two coins left.|No, I only have one coin left.}","So giá với tiền còn."],
    ["Fruit costs one. Spend all five with one side dish.","{Soup and rice, please.|Noodles and fruit, please.}","Chọn món phụ để vừa đủ."],
    ["Check your bill aloud.","{Three for soup and two for rice. Five coins.|Four for noodles and one for fruit. Five coins.}","Cộng lại hai khoản."]
  ],
  [ // 8. Điều hành quầy ăn
    ["You run the lunch stand. Today’s special is soup or rice. Pick one.","soup","rice"],
    ["{There’s just one soup left.|There’s just one bowl of rice left.} I want two. What’s wrong?","{We only have one soup left.|We only have one bowl of rice left.}","Báo số phần còn lại."],
    ["You have noodles too. Offer me a choice.","Would you like noodles instead?","Đề nghị món thay thế."],
    ["One special and one bowl of noodles, please. Repeat my order.","{One soup and one bowl of noodles.|One bowl of rice and one bowl of noodles.}","Xác nhận đơn."],
    ["The special costs four and noodles cost three. I have six. Is that enough?","No, that’s seven coins.","Kiểm tra ngân sách."],
    ["Two bowls of noodles fit. Suggest that politely.","Would you like two bowls of noodles for six coins?","Đề nghị đơn trong ngân sách."]
  ],
  [ // 9. Vật liệu cho chuyến đi
    ["Where are we hiking? Rainforest or open hills?","Rainforest","hills"],
    ["{There will be heavy rain.|It will be dry and very hot.} Which matters more, staying dry or carrying less?","{Staying dry.|Carrying less.}","Chọn ưu tiên theo thời tiết."],
    ["Ask what the jackets are like.","What are the two jackets like?","Hỏi đặc điểm hai áo."],
    ["The green one keeps out rain. The grey one is lighter. Choose.","{I’d take the green one.|I’d take the grey one.}","Chọn theo ưu tiên."],
    ["What do you give up?","{It’s heavier.|It won’t keep me as dry.}","Nêu điểm bất lợi."],
    ["Tell the group your choice with both sides.","{The grey one is lighter, but the green one keeps me dry.|The green one keeps out rain, but the grey one is lighter for a hot walk.}","So hai áo rồi giải thích lựa chọn."]
  ],
  [ // 10. Phát thanh tìm chủ áo
    ["Lost jacket on school radio. Is the public clue a star or a stripe?","star","stripe"],
    ["{We found a jacket with a star.|We found a jacket with a stripe.} Make a short announcement.","{We found a jacket with a star.|We found a jacket with a stripe.}","Chỉ công bố một đặc điểm."],
    ["Keep the colour back. Ask the caller for it.","What colour is your jacket?","Hỏi màu để kiểm tra."],
    ["The caller says blue. Our jacket is blue too. Is that enough to be sure?","No, let’s check another detail.","Đề nghị kiểm tra thêm."],
    ["There are two pockets. Ask without giving away the number.","How many pockets does it have?","Hỏi số túi áo."],
    ["The caller says three. What do you tell them?","Sorry, that doesn’t match. Let’s check the other jackets.","Trả lời lịch sự khi thông tin chưa khớp."]
  ],
  [ // 11. Nghe bản ghi quan sát
    ["Which count should we open, Monday or Friday?","Monday","Friday"],
    ["{We saw two birds on Monday.|We saw five birds on Friday.} Read that entry back.","{Two on Monday.|Five on Friday.}","Nhắc ngày và số lượng."],
    ["Ask about the other day.","{How many did we see on Friday?|How many did we see on Monday?}","Hỏi số đếm còn thiếu."],
    ["{Five on Friday.|Two on Monday.} What was the difference?","We saw three more on Friday.","So sánh hai lần."],
    ["I think our new feeder caused it. Do the counts prove that?","No, we don’t know why.","Phân biệt số liệu và nguyên nhân."],
    ["Give an accurate field note.","We saw two on Monday and five on Friday. We don’t know why.","Nêu quan sát và điều chưa chắc."]
  ],
  [ // 12. Hội đồng bảo vệ tổ chim
    ["At our park meeting, speak for visitors or nesting birds first.","visitors","birds"],
    ["{Visitors need somewhere to sit.|The birds need a quiet hedge.} State the need.","{We need a bench.|The birds need quiet.}","Nêu nhu cầu của bên chọn trước."],
    ["Find out what the other side needs.","{What do the birds need?|What do visitors need?}","Hỏi phía còn lại."],
    ["{Quiet near the nest.|Somewhere to sit.} Is a bench beside the nest ideal?","No, people could disturb the birds.","Nói rủi ro."],
    ["A tree farther away gives shade. Make a suggestion.","Let’s put the bench under that tree.","Đề nghị vị trí cụ thể."],
    ["Sum up our agreement for both groups.","People can sit in the shade away from the nest, so the birds have quiet.","Cho thấy hai nhu cầu đều được tính đến."]
  ],
  [ // 13. Căn phòng dùng chung
    ["Shared room! Which activity first, reading or drawing?","reading","drawing"],
    ["{Reading needs a quiet corner.|Drawing needs good light.} Pick a suitable spot.","{A quiet corner.|By the window.}","Chọn vị trí hợp việc."],
    ["Ask what your partner needs.","What do you need for your activity?","Hỏi nhu cầu của bạn."],
    ["{I need daylight for drawing.|I need quiet for reading.} Where should my furniture go?","{Put your desk by the window.|Put your chair in a quiet corner.}","Sắp chỗ cho bạn."],
    ["The door opens into that corner. What should we keep clear?","Keep the doorway clear.","Giữ lối ra vào."],
    ["Make a room plan that works for both.","Desk by the window and chair in a quiet corner away from the door.","Nói vị trí cả hai đồ vật."]
  ],
  [ // 14. Thiết kế lại căn phòng
    ["Room makeover! Fix the desk or the shelf first?","desk","shelf"],
    ["{The desk is too dark to read.|The shelf is too high to reach.} Describe the problem.","{There’s not enough light.|The shelf is too high.}","Mô tả khó khăn."],
    ["Ask what we can use.","What can we use?","Hỏi đồ có sẵn."],
    ["We have a lamp and a low bookcase. What would help?","{I’d put a lamp on the desk.|I’d move the books to the low bookcase.}","Chọn giải pháp."],
    ["We can’t put anything in the doorway. Suggest another spot.","Beside the wall, away from the door.","Chọn chỗ không chắn lối."],
    ["Explain your change and how to check it.","{Try reading at the desk with the lamp on.|Check if everyone can reach the books on the lower shelves.}","Đề nghị thử cách bố trí mới."]
  ],
  [ // 15. Góp ý cho công viên
    ["Park feedback. Hear from walkers or cyclists first?","walkers","cyclists"],
    ["{It’s too dark on the path.|There’s nowhere to park our bikes.} What’s missing?","{Lights on the path.|A place to park bikes.}","Nêu thiếu sót."],
    ["Ask the other group about their problem.","{What do cyclists need?|What do walkers need?}","Hỏi thêm ý kiến."],
    ["{We need bike racks.|We need lights.} List both improvements.","Lights for the path and bike racks.","Gộp hai đề nghị."],
    ["Where could racks go without blocking the path?","Beside the gate, off the path.","Chọn chỗ đặt giá xe."],
    ["Write one line for a park meeting.","Please light the path and add racks beside the gate so everyone can get through.","Đề nghị cải tiến kèm lý do."]
  ],
  [ // 16. Họp khu phố
    ["Where should the new bike rack go? Shop or gate?","Shop","gate"],
    ["{The shop has space beside its wall.|The gate gets busy at noon.} Give one detail about that site.","{There’s space by the wall.|The gate gets busy.}","Nhắc đặc điểm địa điểm."],
    ["Ask a parent what matters most.","What matters most to you?","Hỏi ưu tiên của phụ huynh."],
    ["We need a clear path to the gate. Which spot helps?","By the shop wall, away from the path.","Đề xuất vị trí chừa lối."],
    ["Cyclists want it easy to find. What can we add?","A sign at the gate.","Bổ sung chỉ dẫn."],
    ["Chair the meeting and sum up.","We agree on a rack by the shop and a sign at the gate, keeping the path clear.","Chốt vị trí và điều kiện."]
  ],
  [ // 17. Theo dấu dòng suối
    ["Where do we start our litter survey? Bridge or picnic area?","Bridge","picnic area"],
    ["{We found one bottle by the bridge.|We found three bottles at the picnic area.} Read the tally.","{One at the bridge.|Three at the picnic area.}","Nói số chai và nơi."],
    ["Ask about the other place.","{How many at the picnic area?|How many by the bridge?}","Hỏi điểm còn lại."],
    ["{Three at the picnic area.|One at the bridge.} Where did we see more?","At the picnic area.","So hai địa điểm."],
    ["Can we say all the bottles came from visitors?","No, we don’t know who left them.","Không quy trách nhiệm khi thiếu dữ kiện."],
    ["Tell an adult where to organise a clean-up and why.","Let’s start at the picnic area. We counted three bottles there.","Đề nghị địa điểm dựa trên số đếm."]
  ],
  [ // 18. Bản tin môi trường
    ["Which report for school radio? Pond or playground?","Pond","playground"],
    ["{Four plastic cups by the pond.|Six wrappers on the playground.} What did we count?","{Four cups.|Six wrappers.}","Kể vật và số lượng."],
    ["Ask when the clean-up starts.","When does the clean-up start?","Hỏi thời gian."],
    ["Friday after school with a teacher. Who will help us?","A teacher will help us.","Nhắc người phụ trách."],
    ["Our poster says Saturday. Correct it.","It’s Friday after school.","Sửa ngày."],
    ["Go live! Include the evidence and an invitation.","{Four cups by the pond. Join our teacher there after school on Friday!|Six wrappers on the playground. Join our teacher there after school on Friday!}","Đưa tin có căn cứ và lời mời."]
  ],
  [ // 19. Chọn chiến thuật tiếp sức
    ["Who should we watch first in the relay trial? Sam or Jo?","Sam","Jo"],
    ["{Sam starts very fast.|Jo keeps a steady pace for longer.} Name that strength.","{A fast start.|A steady pace.}","Nêu điểm mạnh."],
    ["Find out about the other runner.","{What is Jo good at?|What is Sam good at?}","Hỏi bạn chạy còn lại."],
    ["{Jo keeps a steady pace.|Sam starts very fast.} Who suits the longer leg?","Jo, because of the steady pace.","Chọn người chạy dài và giải thích."],
    ["Sam wants a short sprint. Does the plan fit?","Yes, Sam can take the short leg.","Phân chặng ngắn."],
    ["Give the coach your full plan.","Sam can start fast on the short leg and Jo can keep going on the long one.","Nêu cả hai người và lý do."]
  ],
  [ // 20. Bình luận có kiểm chứng
    ["Which race camera first, start or finish?","start","finish"],
    ["{Blue led after the start.|Red crossed the line first.} Report only this clip.","{Blue led early.|Red finished first.}","Chỉ thuật lại đoạn đã xem."],
    ["Ask about the missing clip.","{Who won in the end?|Who led at first?}","Hỏi phần còn thiếu."],
    ["{Red won by one second.|Blue was ahead at first. Red won by one second.} How close was it?","One second.","Nhắc chênh lệch."],
    ["The announcer says Blue won. How do you correct that politely?","Actually, Red won. Blue led early.","Sửa nhầm lẫn."],
    ["Broadcast one sentence with the change and result.","Blue led at first, but Red won by one second.","Tường thuật ngắn gọn."]
  ],
  [ // 21. Lỡ chuyến tàu
    ["We missed our train. Check the bus or the next train first?","bus","train"],
    ["{The bus arrives at eleven.|The next train arrives at noon.} When would we arrive?","{At eleven.|At noon.}","Nêu giờ đến."],
    ["Ask when the other service arrives.","{When does the next train arrive?|When does the bus arrive?}","Hỏi chuyến kia."],
    ["{The train arrives at noon.|The bus arrives at eleven.} The tour starts at eleven thirty. What works?","The bus gets us there in time.","Chọn phương tiện kịp giờ."],
    ["How much time will we have before the tour?","Half an hour.","Tính thời gian chờ."],
    ["Send the new plan to our group.","We missed the train. Let’s take the bus and arrive at eleven for the eleven thirty tour.","Nhắn lý do, phương tiện và giờ."]
  ],
  [ // 22. Quầy thông tin chuyến đi
    ["Welcome to the information desk. Museum or gallery?","Museum","gallery"],
    ["{The museum’s east entrance has a lift.|The gallery’s west entrance has a ramp.} Which entrance?","{The east entrance.|The west entrance.}","Nhắc đúng cửa."],
    ["You’re the visitor. Ask how to avoid the stairs.","Can I get in without using stairs?","Hỏi lối đi không có bậc."],
    ["{Yes, there’s a lift.|Yes, there’s a ramp.} What will you use?","{The lift.|The ramp.}","Nêu phương tiện."],
    ["Swap roles. I haven’t told you my destination. Check it.","Where are you going?","Đổi vai, hỏi khách đi đâu."],
    ["I’m going to the {museum|gallery}. Please give me directions.","{Use the lift at the east entrance.|Use the ramp at the west entrance.}","Hướng dẫn rõ ràng."]
  ],
  [ // 23. Bí ẩn trong thư viện
    ["Library mystery. Is our missing item a key or a card?","key","card"],
    ["{The key was last seen on the desk.|The card was last seen by the rug.} Where was it?","{On the desk.|By the rug.}","Nhớ vị trí cuối."],
    ["Ask what happened next.","What happened next?","Hỏi sự việc tiếp theo."],
    ["A dog ran past. Did we see it take the {key|card}?","No, we only saw it run past.","Tách bằng chứng khỏi suy đoán."],
    ["{The rug has a bump.|There’s a corner sticking out under the desk.} Suggest where to look.","{Let’s check under the rug.|Let’s look under the desk.}","Dùng dấu hiệu để chọn chỗ."],
    ["Tell the librarian what we know and what to check.","{The key was on the desk. We should look under the rug.|The card was by the rug. We should check under the desk.}","Tóm tắt hai ý."]
  ],
  [ // 24. Podcast truyện cuối khóa
    ["Podcast ending! Follow a paw print or a wet trail?","paw print","wet trail"],
    ["{A muddy paw print leads to a basket.|A wet trail leads to a bucket.} Where do we go?","{To the basket.|To the bucket.}","Lần theo dấu vết."],
    ["Ask what’s beside it.","What’s beside it?","Hỏi vật bên cạnh."],
    ["{A dog is asleep there. The key is beside it.|A mop is there. The key is under it.} Where’s the key?","{Beside the dog.|Under the mop.}","Nêu vị trí chìa khóa."],
    ["Do we know who moved it?","No, that part is still a mystery.","Giữ bí ẩn chưa giải được."],
    ["Record the last line of the story.","{I followed a muddy paw print and found the key by the dog.|I followed a wet trail and found the key under a mop.}","Kết nối manh mối với kết thúc."]
  ]
]);
