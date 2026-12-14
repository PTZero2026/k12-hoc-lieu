"use strict";

TutorDialogue.add(7, [
  [ // 1. Lịch gia đình · Nghe hiểu
    ["We’re arranging a Sunday outing. Check my aunt’s calendar or the museum hours?","calendar","hours"],
    ["{My aunt is only free on Sunday.|The museum closes on Sundays.} What restriction did you hear?","{She can only come on Sunday.|We can’t visit the museum on Sunday.}","Nhắc điều kiện đầu tiên."],
    ["Ask about {the museum|my aunt’s availability}.","{Is the museum open on Sunday?|When is your aunt free?}","Tìm thông tin còn thiếu."],
    ["{No, it’s closed.|Only on Sunday.} Why doesn’t the museum work?","It closes on the only day your aunt is free.","Đối chiếu hai điều kiện."],
    ["The park opens every day. Is it an option?","Yes, it’s open on Sunday.","Đề xuất có căn cứ."],
    ["We can’t move the family lunch at noon. Suggest a time afterwards.","Let’s meet at two.","Chọn giờ sau bữa trưa."],
    ["Send everyone an update.","Let’s meet at the park on Sunday afternoon because the museum is closed then.","Nhắn cả phương án và lý do."]
  ],
  [ // 2. Lịch gia đình · Phản hồi
    ["Suggest a family venue for Sunday. Park or café?","park","café"],
    ["{The park is open but has no shelter.|The café opens at ten and has indoor seats.} What’s the advantage?","{It’s open on Sunday.|We can sit indoors from ten.}","Nêu ưu điểm của nơi đã chọn."],
    ["Ask about the weather.","What’s the forecast for Sunday?","Hỏi dự báo."],
    ["Rain until noon, then sunshine. Pick a suitable time and place.","{Let’s go to the park after noon.|Let’s meet inside the café at ten.}","Điều chỉnh lịch theo mưa."],
    ["My aunt has to leave by two. Would your plan allow an hour?","{Yes, if we start at one.|Yes, we can finish at eleven.}","Kiểm tra thời lượng."],
    ["What if the rain lasts all day?","{We can move to the café.|We can stay indoors at the café.}","Nêu phương án dự phòng."],
    ["Make a friendly invitation with the plan.","{Would you like to meet at the park at one, or at the café if it rains?|Could we meet at the café at ten so we can stay dry?}","Mời dự và giải thích lựa chọn."]
  ],
  [ // 3. Làm việc nhóm · Nghe hiểu
    ["Team check-in. Poster or introduction first?","Poster","introduction"],
    ["{The poster is complete.|Nobody has practised the introduction.} What’s the status?","{The poster is ready.|We still need to practise the introduction.}","Nêu tình hình phần vừa nghe."],
    ["Ask about the other task.","{Has anyone practised the introduction?|Is the poster ready?}","Hỏi phần chưa rõ."],
    ["{No one has practised it.|Yes, it’s ready.} Which task needs more work?","The introduction needs more practice.","Xác định ưu tiên."],
    ["We have ten minutes. Should we redraw the poster?","No, it’s already complete.","Giải thích điều chưa cần làm."],
    ["Could we spare two minutes for a final check? How long would practice get?","Eight minutes.","Chia thời gian."],
    ["Tell your team what is done and what comes next.","Our poster is ready. Let’s practise the introduction for eight minutes, then check it all.","Tóm tắt tình hình và thứ tự."]
  ],
  [ // 4. Làm việc nhóm · Phản hồi
    ["Take the lead. Will you be the speaker or the timekeeper?","speaker","timekeeper"],
    ["{The speaker needs to rehearse the opening.|The timekeeper must split ten minutes.} What will you do?","{I’ll practise the opening.|I’ll plan our ten minutes.}","Nêu việc theo vai."],
    ["Ask which part is least ready.","Which part needs the most work?","Tìm việc quan trọng nhất."],
    ["The opening is new but the poster is done. Propose a split.","Seven minutes for the opening and three for the poster.","Chia mười phút và ưu tiên mở đầu."],
    ["I suggest nine minutes polishing the poster. Why disagree?","We haven’t rehearsed the opening yet.","Trả lời bằng dữ kiện."],
    ["Two minutes are lost. Keep two for checks. How long can we rehearse?","Six minutes.","Tính lại khi thời gian giảm."],
    ["Give a final instruction in your role.","{I’ll rehearse for six minutes. Please check the poster in the last two.|I’ll time six minutes of practice and two minutes of checks.}","Giao việc theo vai với lịch mới."]
  ],
  [ // 5. Tin nhắn trễ · Nghe hiểu
    ["A missed meeting. Which account first, Alex or Sam?","Alex","Sam"],
    ["{Alex waited at the east gate.|Sam sent a west gate message.} Report that detail.","{Alex was at the east gate.|Sam wrote about the west gate.}","Gắn lời kể với đúng người."],
    ["Ask what the other person did.","{What did Sam do?|Where did Alex wait?}","Hỏi lời kể còn lại."],
    ["{Sam sent a message about the west gate.|Alex waited at the east gate.} Were they at the same gate?","They were using different meeting points.","Nêu mâu thuẫn về địa điểm."],
    ["Alex only read the update later. What came first?","Alex waited at the east gate first.","Sắp xếp trình tự."],
    ["Does that prove Alex ignored Sam on purpose?","No, the message may have arrived late.","Tách sự việc khỏi suy diễn."],
    ["Give a fair summary.","Alex waited at the east gate and only later saw Sam’s message about the west gate.","Kể lại trung lập."]
  ],
  [ // 6. Tin nhắn trễ · Phản hồi
    ["Which role will you take? Sender or receiver of a late message?","Sender","receiver"],
    ["{You sent the west gate message late.|You waited at the east gate and saw the update late.} Start with an apology.","{Sorry I sent the change so late.|Sorry I missed your update.}","Xin lỗi theo vai."],
    ["Ask where I am now.","Which gate are you at now?","Hỏi vị trí nhân vật."],
    ["{I’m at the east gate.|I’m at the west gate.} Offer to come over.","{I’ll come to the east gate.|I’ll come to the west gate.}","Đề nghị đến đúng cổng."],
    ["I can only wait five minutes. The walk takes three. Will that work?","Yes, I can be there in three minutes.","Xác nhận có kịp không."],
    ["Suggest a way to avoid this next time.","Let’s both confirm any change before moving.","Đề xuất quy ước xác nhận."],
    ["End with a clear meeting message.","{I’ll meet you at the east gate in three minutes. Please wait there.|I’ll meet you at the west gate in three minutes. Please wait there.}","Nhắn đúng địa điểm và giờ chờ."]
  ],
  [ // 7. Đặt bàn · Nghe hiểu
    ["Restaurant booking for six. Check inside or outside first?","inside","outside"],
    ["{Inside we have two small tables.|Outside we have one large table.} What’s available there?","{Two small tables inside.|One large table outside.}","Nêu số bàn và vị trí."],
    ["Ask what’s available in the other area.","{What about outside?|What about inside?}","Hỏi phương án còn lại."],
    ["{One large table.|Two small tables.} Each small one seats three. How many can sit inside?","Six people.","Cộng số chỗ."],
    ["The large table has six seats too. Which option needs no rearranging?","The large table outside.","Chọn bàn ngồi chung ngay."],
    ["Rain is expected. What should we check before choosing outside?","Is the outdoor table covered?","Hỏi điều kiện khi trời mưa."],
    ["There’s no cover. Summarise both choices.","The outdoor table seats six but has no cover. We could join the two indoor tables.","So sánh và đề xuất."]
  ],
  [ // 8. Đặt bàn · Phản hồi
    ["Six guests want to sit together. Prioritise shade or a view?","shade","view"],
    ["{It’s very sunny outside.|The river is visible from the terrace.} Which area do you prefer?","{I’d prefer a shaded table inside.|I’d like a table on the terrace.}","Chọn vị trí theo mong muốn."],
    ["Ask if there is space for six.","Do you have a table for six?","Hỏi số chỗ."],
    ["{Only two tables for three inside.|One table for six on the terrace.} What could you request?","{Could you put the two tables together?|Could we reserve the terrace table?}","Yêu cầu cụ thể."],
    ["The terrace is closing early. We must sit inside. How can all six sit together?","Could we join the two small tables?","Đổi phương án khi có tin mới."],
    ["Yes, at seven or eight. We need to leave by eight. Which booking?","Seven, please.","Chọn giờ kịp lịch."],
    ["Confirm the reservation without giving a real name.","Two tables together inside for six people at seven, please.","Chốt số người, chỗ và giờ."]
  ],
  [ // 9. Gian hàng cũ · Nghe hiểu
    ["At the second-hand stall, compare price or fit first?","price","fit"],
    ["{The red coat costs less.|The blue coat fits better.} Which coat wins on that point?","{The red one is cheaper.|The blue one fits better.}","Gắn tiêu chí với màu."],
    ["Ask about the other feature.","{Which one fits better?|Which one costs less?}","Hỏi tiêu chí còn thiếu."],
    ["{The blue coat fits better.|The red one costs less.} Only the blue coat has a pocket. Which can hold a bus pass?","The blue one.","Tìm tính năng hữu ích."],
    ["The red one is eight coins and the blue one ten. What’s the difference?","Two coins.","Tính chênh lệch."],
    ["Can someone with nine coins buy the blue coat?","No, they need one more coin.","Đối chiếu ngân sách."],
    ["Give a balanced comparison.","The red one saves two coins, but the blue one fits better and has a pocket.","Nêu lợi thế của từng chiếc."]
  ],
  [ // 10. Gian hàng cũ · Phản hồi
    ["What matters most when buying a coat? Savings or pockets?","Savings","pockets"],
    ["{You’re keeping money for the bus.|You need your bus pass within reach.} Explain your priority.","{I need to save my bus fare.|I want a pocket for my pass.}","Nói mục đích của lựa chọn."],
    ["Ask the seller which coat has a pocket.","Which coat has a pocket?","Hỏi tính năng."],
    ["The blue one has a pocket and costs twelve. The red one costs nine. Which matches your priority?","{The red one saves money.|The blue one has the pocket I need.}","Chọn theo ưu tiên."],
    ["One button is missing from the red coat. What do you want to know?","How much would a new button cost?","Hỏi chi phí phát sinh."],
    ["A button costs one. Is red still cheaper?","Yes, it costs ten altogether.","Cộng thêm vào giá."],
    ["Make your decision and mention the trade-off.","{I’ll take the red one. Even with a new button it saves two coins.|I’ll take the blue one for the pocket, even though it costs two coins more.}","Bảo vệ quyết định bằng hai tiêu chí."]
  ],
  [ // 11. Chăm thú · Nghe hiểu
    ["At the rescue centre, check the usual routine or the hot-day routine first?","usual","hot-day"],
    ["{The keeper changes the water twice a day.|On hot days she also checks the water at noon.} What did you hear?","{She changes it twice a day.|There’s an extra check at noon.}","Nhắc đúng loại việc."],
    ["Ask for the missing routine.","{What changes on hot days?|How often does she normally change the water?}","Hỏi quy trình còn lại."],
    ["{She adds a noon check.|She changes it twice every day.} Does checking always mean replacing?","No, a check is different from a change.","Phân biệt kiểm tra với thay."],
    ["Today is hot. Changes are at eight and five. When is the extra visit?","At noon.","Nêu mốc thêm."],
    ["How many scheduled visits today?","Three visits.","Đếm cả lần kiểm tra."],
    ["Summarise a hot day accurately.","She changes the water twice as usual and also checks it at noon.","Nêu cả việc cố định và việc thêm."]
  ],
  [ // 12. Chăm thú · Phản hồi
    ["Plan the keeper’s rota for a cool day or a hot day.","cool","hot"],
    ["{It’s cool, so there are only two water changes.|It’s hot, so add a noon check to two water changes.} How many visits?","{Two visits.|Three visits.}","Đếm số lần đến."],
    ["Ask for the usual times.","When are the usual water changes?","Hỏi giờ thường lệ."],
    ["Eight in the morning and five in the afternoon. Give the schedule for your day.","{Change the water at eight and five.|Change it at eight and five and check it at noon.}","Lập lịch theo ngày đã chọn."],
    ["Tomorrow will be {hot|cool}. What changes?","{Add a noon check.|Drop the extra noon check.}","Đổi lịch theo thời tiết."],
    ["A volunteer says the changes happen only once. Correct that.","The water is changed twice every day.","Sửa tần suất."],
    ["Explain tomorrow’s plan to that volunteer.","{Keep both changes and also check at noon because it will be hot.|Keep both changes. We won’t need the extra noon check on a cool day.}","Giao lịch ngày mai."]
  ],
  [ // 13. Ở nhà bạn · Nghe hiểu
    ["Staying with a friend. Ask about shoes or reading first?","shoes","reading"],
    ["{Shoes stay by the door.|For late reading use the hall lamp.} Restate that house rule.","{Leave shoes by the door.|Use the hall lamp for late reading.}","Nhắc quy tắc đầu."],
    ["Ask for the other rule.","{Where can I read late?|Where should I leave my shoes?}","Hỏi điều còn lại."],
    ["{Use the lamp in the hall.|Leave them by the door.} Where does a late reader sit?","In the hall.","Xác nhận nơi đọc."],
    ["My roommate is asleep. Should I turn on the bedroom light?","No, use the hall lamp.","Chọn cách ít làm phiền."],
    ["Ask whether the hall lamp is free to use now.","May I use the hall lamp now?","Xin phép."],
    ["Of course. Explain both rules to the next guest.","Leave your shoes by the door and use the hall lamp if you read late.","Hướng dẫn khách mới."]
  ],
  [ // 14. Ở nhà bạn · Phản hồi
    ["Welcome a guest who arrives early or late. Choose a scene.","early","late"],
    ["{It’s still light and nobody is asleep.|The children are already sleeping.} How do you greet me?","{Welcome! Come on in.|Welcome. Let’s speak quietly.}","Chào khách phù hợp giờ."],
    ["Find out if I plan to read tonight.","Would you like to read tonight?","Hỏi nhu cầu của khách."],
    ["Yes. The hall has a reading lamp. Tell me where to go.","Please use the lamp in the hall.","Hướng dẫn lịch sự."],
    ["I’m still wearing shoes. What’s the house rule?","Please leave your shoes by the door.","Nhắc khách để giày."],
    ["My bag is blocking the door. Suggest a better place.","You could put it beside the chair.","Chọn chỗ khác không cản lối."],
    ["Give a friendly reminder about shoes and late reading.","Please leave your shoes by the door. If you read late, the hall lamp is yours to use.","Gộp hai quy tắc nhẹ nhàng."]
  ],
  [ // 15. Ngày hội phố · Nghe hiểu
    ["Street festival. Check Market Street or the river path?","Market Street","river path"],
    ["{The parade blocks Market Street until noon.|The river path is open to cyclists.} What’s the update?","{Market Street is closed until noon.|Cyclists can use the river path.}","Nhắc tình hình đường."],
    ["Ask about the other route.","{Can cyclists use the river path?|When does Market Street reopen?}","Tìm thông tin tuyến kia."],
    ["{Yes, the path stays open.|At noon.} Which route is available at eleven?","The river path.","Đối chiếu với giờ đi."],
    ["At eleven thirty, is Market Street open yet?","No, it’s closed until noon.","Kiểm tra sát mốc."],
    ["What should we check before using it after noon?","Check whether the parade has finished.","Nêu điều cần xác nhận."],
    ["Make a short morning travel bulletin.","Market Street is blocked until noon. Cyclists can use the river path this morning.","Thông báo đủ hạn và lối thay thế."]
  ],
  [ // 16. Ngày hội phố · Phản hồi
    ["A cyclist wants a route at eleven or at one. Choose the time.","eleven","one"],
    ["{It’s eleven in the morning.|It’s one in the afternoon.} Market Street reopens at noon. Is the closure still scheduled?","{Yes, for another hour.|No, it was due to end an hour ago.}","So giờ khởi hành với giờ mở."],
    ["Ask whether there is another route.","Is there another way to go?","Hỏi tuyến khác."],
    ["The river path is open all day. Recommend a route.","{Take the river path because Market Street is blocked.|You could take Market Street if it has reopened.}","Đề xuất theo giờ."],
    ["We now hear the parade will continue until two. What changes?","{My route still works.|We should use the river path instead.}","Cập nhật theo thông tin mới."],
    ["How much longer until two from our start time?","{Three hours.|One hour.}","Tính khoảng thời gian."],
    ["Send the cyclist a concise update.","Take the river path. The parade now blocks Market Street until two.","Nêu tuyến và lý do mới."]
  ],
  [ // 17. Vườn trường · Nghe hiểu
    ["School garden file. Read the old notes or the new plan first?","old notes","new plan"],
    ["{The seeds dried out over the holiday.|Two students will water the seeds every day.} State the main point.","{The seeds dried out.|Two students will water them daily.}","Nhắc nội dung đúng thì."],
    ["Ask about the other part.","{What will we do this time?|What went wrong last time?}","Hỏi quá khứ hoặc kế hoạch."],
    ["{Two students will water them daily.|The seeds dried out over the holiday.} Why was the plan changed?","To stop the seeds drying out again.","Nối nguyên nhân với biện pháp."],
    ["Does two students mean twice a day?","No, it tells us how many people.","Phân biệt số người với tần suất."],
    ["For three days, how many daily pairs are needed?","Three pairs, one per day.","Tính số ca trực."],
    ["Read both entries as a single update.","The seeds dried out over the holiday, so two students will water them every day this time.","Ghép sự việc cũ và kế hoạch."]
  ],
  [ // 18. Vườn trường · Phản hồi
    ["Will your garden team cover Saturday or Sunday?","Saturday","Sunday"],
    ["{Saturday needs two helpers.|Sunday needs two helpers.} You’re one. Who else is needed?","One more student.","Tính người còn thiếu."],
    ["Invite a partner for your day.","{Could you water the seeds with me on Saturday?|Could you help me water the seeds on Sunday?}","Mời bạn đúng ngày."],
    ["I can only come on Sunday. Does it work?","{No, I’ll need someone for Saturday.|Yes, that’s our day.}","Đối chiếu ngày trực."],
    ["Our teacher can arrange a backup. What should a helper do after watering?","Mark the job as done.","Đề nghị cách ghi nhận."],
    ["Why do we need cover even during holidays?","The seeds dried out last holiday.","Nhắc vấn đề từng gặp khi nghỉ."],
    ["Give the full prevention plan with a backup.","Two students water the seeds daily and mark it down. We’ll ask for cover if someone is away.","Nêu số người, tần suất và dự phòng."]
  ],
  [ // 19. Trận đấu hoãn · Nghe hiểu
    ["Team news. Check the pitch or the hall first?","pitch","hall"],
    ["{The pitch is too wet for a match.|The hall is open for passing practice.} Report the situation.","{We can’t play on the wet pitch.|We can practise passing in the hall.}","Nhắc thông tin vừa chọn."],
    ["Ask about the other space.","{Can we train indoors?|Why can’t we play outside?}","Hỏi điều kiện nơi còn lại."],
    ["{Yes, the hall is open for passing.|The pitch is too wet.} What can we still do?","Practise passing indoors.","Nêu việc vẫn diễn ra."],
    ["The match moves to Friday. Has it been cancelled?","No, it’s postponed until Friday.","Phân biệt hoãn và hủy."],
    ["Today is Wednesday. How many days until the game?","Two days.","Tính khoảng chờ."],
    ["Summarise today’s practice and the new fixture.","We’ll practise passing indoors today. The match is on Friday because the pitch is wet.","Thông báo hai hoạt động."]
  ],
  [ // 20. Trận đấu hoãn · Phản hồi
    ["Send a match update to players or parents?","players","parents"],
    ["{Players need the training plan.|Parents need the collection time.} Which detail matters first?","{Where and what we’ll practise.|When to collect the players.}","Nêu nhu cầu của người nhận."],
    ["Ask the coach for that detail.","{What can we practise and where?|What time does training finish?}","Hỏi huấn luyện viên."],
    ["Indoor passing ends at five. What should our group know?","{We’re practising passing indoors until five.|Please collect players at five after indoor practice.}","Thông báo theo đối tượng."],
    ["The match is now Friday because the pitch is wet. Explain what changed.","We’ll play on Friday instead of today because the pitch is wet.","Nêu thay đổi và nguyên nhân."],
    ["Does practice move to Friday too?","No, practice is still today.","Tránh nhầm hai lịch."],
    ["Make a two-sentence announcement.","{Practise passing indoors until five today. The match moves to Friday.|Please collect players at five after indoor practice today. The match moves to Friday.}","Soạn hai câu đúng người nhận."]
  ],
  [ // 21. Chỗ ngồi · Nghe hiểu
    ["Train seats. Would you check the window or the aisle first?","window","aisle"],
    ["{The window seat is quieter.|The aisle seat is easier to leave with bags.} What’s good about it?","{It’s quieter.|It’s easier to get up.}","Nêu ưu điểm."],
    ["Ask about the other seat.","{What’s the aisle seat like?|What’s the window seat like?}","Hỏi chỗ bên kia."],
    ["{It’s easier with two bags.|It’s quieter.} Which suits a traveller who needs to get up often?","The aisle seat.","Chọn theo nhu cầu."],
    ["What about a passenger who needs quiet to read?","The window seat would be better.","Đổi tiêu chí."],
    ["Do we know whether one costs more?","No, we haven’t heard the prices.","Chỉ rõ thông tin còn thiếu."],
    ["Describe both options without guessing the price.","The window is quieter and the aisle is easier with bags. We need to check prices.","So sánh và nêu điều cần hỏi."]
  ],
  [ // 22. Chỗ ngồi · Phản hồi
    ["Train choice! Are you carrying two bags or just a book?","two bags","book"],
    ["{You need to get up several times.|You’d like a quiet journey.} Tell me your priority.","{I need easy access to the aisle.|I need quiet for reading.}","Nêu ưu tiên."],
    ["Ask which seat fits your plan.","{Which seat is easier with bags?|Which seat is quieter?}","Hỏi đúng tiêu chí."],
    ["The window is quieter. The aisle makes it easier to move. Pick one and explain.","{I’d take the aisle so I can get up easily.|I’d choose the window because it’s quieter.}","Chọn và giải thích."],
    ["Someone asks for your seat. Check what they need.","What do you need the seat for?","Hỏi nhu cầu người kia."],
    ["They want quiet to sleep. Does a swap help them?","{No, the aisle isn’t the quieter seat.|Yes, the window is quieter for them.}","Xem đổi chỗ có giúp không."],
    ["Reply politely and suggest what to do.","{The window would suit you better. Let’s ask about another one.|You can have the window. I’ll try reading by the aisle.}","Trao đổi lịch sự, cân nhắc cả hai bên."]
  ],
  [ // 23. Truyện hai góc nhìn · Nghe hiểu
    ["Lights out! Listen to Leo or Nina first?","Leo","Nina"],
    ["{Leo saw a shadow run away.|Nina heard a bark before the lights went out.} What did that witness notice?","{Leo saw a moving shadow.|Nina heard a bark.}","Nhắc người và giác quan."],
    ["Ask about the other witness.","{What did Nina hear?|What did Leo see?}","Hỏi lời kể còn lại."],
    ["{Nina heard a bark just before the lights went out.|Leo saw a shadow run away.} Who reported a sound?","Nina did.","Gắn âm thanh với nhân chứng."],
    ["Did Leo actually see a dog?","No, he saw a shadow.","Phân biệt vật thật và bóng."],
    ["Could the two clues be connected?","They could be, but we don’t know yet.","Đưa nhận định có chừng mực."],
    ["Read both accounts for our story.","Leo saw a shadow run away. Nina heard a bark before the lights went out.","Tường thuật riêng hai lời kể."]
  ],
  [ // 24. Truyện hai góc nhìn · Phản hồi
    ["Which theory should we explore? Dog or person behind the shadow?","Dog","person"],
    ["{A bark was heard near a moving shadow.|The shadow looked tall, but a bark was heard too.} Why might your theory fit?","{The bark might have come from a dog making the shadow.|The tall shadow could be a person passing by.}","Giải thích giả thuyết bằng một manh mối."],
    ["Ask if anyone saw what made the shadow.","Did anyone see what made the shadow?","Hỏi bằng chứng trực tiếp."],
    ["No. Leo saw only the shadow and Nina heard a bark. What’s still unknown?","We don’t know what made the shadow.","Chỉ ra điều chưa biết."],
    ["Give one different explanation.","{The dog might have barked at a person.|A dog could have made a large shadow.}","Nêu cách giải thích khác."],
    ["What would you ask a witness next?","Where was the shadow when the dog barked?","Đặt câu hỏi có thể kiểm tra."],
    ["End the story with evidence and uncertainty.","Leo saw a shadow and Nina heard a bark. They may be connected, but we can’t be certain.","Kể lại và giữ kết luận mở."]
  ]
]);
