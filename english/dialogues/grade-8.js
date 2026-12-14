"use strict";

TutorDialogue.add(8, [
  [ // 1. Ký ức gia đình · Nghe hiểu
    ["For our family archive, begin with Grandma’s walk or today’s bus?","walk","bus"],
    ["{Grandma walked to school with friends.|Children can take a bus along a busy road now.} Pick out the travel detail.","{She walked with friends.|There’s a bus on a busy road.}","Nêu phương tiện hoặc cách đi."],
    ["Ask about the other period.","{How do children get there today?|How did Grandma get to school?}","Hỏi về giai đoạn kia."],
    ["{There’s a bus now and traffic is heavier.|Grandma walked with her friends. Traffic was lighter.} What has changed besides transport?","The road is busier now.","So sánh điều kiện đường."],
    ["Is walking impossible today?","We only know a bus is available.","Giới hạn điều có thể suy ra."],
    ["We have no journey times. What can’t we compare?","We can’t say which trip is quicker.","Nêu điều còn thiếu."],
    ["Record a two-part caption for the archive.","Grandma walked with friends. Today children can take a bus on a busier road.","Kể hai thời kỳ mà không đánh giá hơn kém."]
  ],
  [ // 2. Ký ức gia đình · Phản hồi
    ["Interview a grandparent about company or journey time first.","company","journey time"],
    ["{I walked with two friends every morning.|The walk took about twenty minutes.} What did you learn?","{You walked with two friends.|Your walk took about twenty minutes.}","Nhắc đúng chi tiết ký ức."],
    ["Ask about the other feature.","{How long did the walk take?|Who walked with you?}","Hỏi phần còn lại."],
    ["{About twenty minutes.|Two friends.} Today the bus ride takes twelve minutes. What looks faster?","The bus ride looks faster.","So sánh thời gian đã biết."],
    ["Children wait ten minutes for the bus. Now compare total times.","The bus trip takes twenty-two minutes with waiting, two minutes longer.","Tính cả thời gian chờ."],
    ["Is speed the only thing that matters?","No, travelling with friends could matter too.","Nêu tiêu chí khác."],
    ["Close the interview with a comparison and a question.","The bus ride is shorter but the wait adds time. How did walking with friends feel?","So sánh công bằng rồi hỏi về trải nghiệm."]
  ],
  [ // 3. Khảo sát lớp · Nghe hiểu
    ["Our class vote. Open music or art results first?","music","art"],
    ["{Twelve voted for music.|Ten chose art.} Report that number.","{Music received twelve votes.|Art received ten votes.}","Nêu số phiếu đúng nhóm."],
    ["Ask about the other option.","{How many chose art?|How many chose music?}","Hỏi số phiếu còn lại."],
    ["{Ten chose art.|Twelve chose music.} What’s the current margin?","Music leads by two votes.","Tính khoảng cách."],
    ["Five classmates were absent. How many students voted?","Twenty-two students voted.","Tách số trả lời và số vắng."],
    ["Could the lead change if all five took part?","Yes, five votes could overcome a lead of two.","Giải thích khả năng thay đổi."],
    ["Give a careful headline.","Music leads among twenty-two voters, with five classmates still unheard.","Giới hạn kết quả đúng nhóm."]
  ],
  [ // 4. Khảo sát lớp · Phản hồi
    ["You chair a vote. Should we announce a provisional result or wait?","provisional result","wait"],
    ["{You want an update today.|You want everyone heard first.} We have twelve music votes and ten art votes. State your reason.","{We can report the current lead if we call it provisional.|A two-vote lead may change when others answer.}","Giải thích lựa chọn ban đầu."],
    ["Check how many people missed the vote.","How many classmates were absent?","Hỏi về phần thiếu."],
    ["Five. Suppose four choose art and one chooses music. What happens?","Art leads fourteen to thirteen.","Tính kịch bản mới."],
    ["Was that the actual outcome?","No, it was only a possible outcome.","Phân biệt giả định và thực tế."],
    ["How could we include the five fairly?","Offer the same choices and deadline to all five.","Đề xuất cách lấy ý kiến."],
    ["Write the message you would send now.","{Music currently leads twelve to ten. Five classmates can still vote.|Five people haven’t voted. Let’s wait before declaring a winner.}","Thông báo theo quyết định có cân nhắc người vắng."]
  ],
  [ // 5. Lời xin lỗi · Nghe hiểu
    ["A photo was shared in a class group. Hear the sender or the friend first?","sender","friend"],
    ["{I liked the picture and thought others would too.|I meant it for one friend, not the group.} What was that person’s intention?","{The sender wanted others to enjoy the photo.|The friend wanted to keep it private.}","Nêu mong muốn của nhân vật."],
    ["Ask for the other side of the story.","{How did the friend feel about sharing it?|Why did the sender share it?}","Tìm góc nhìn còn thiếu."],
    ["{The friend wanted privacy.|The sender liked the photo.} Where did expectations differ?","The sender expected a wider audience than the friend intended.","Chỉ ra điểm bất đồng."],
    ["Does liking a photo give permission to share it?","No, the person still needs to agree.","Phân biệt thích và đồng ý."],
    ["What should happen to the group post now?","The sender should take it down.","Đề xuất khắc phục."],
    ["Summarise without assuming bad intentions.","The sender liked the photo and shared it without realising the friend wanted it kept private.","Kể lại đủ hai mặt, giữ thái độ công bằng."]
  ],
  [ // 6. Lời xin lỗi · Phản hồi
    ["Role-play a private photo mix-up. Apologise or set a boundary?","Apologise","boundary"],
    ["{You shared it without checking. Start the conversation.|Your photo was shared without asking. Tell me how you feel.}","{I’m sorry I shared your photo without asking.|I felt uncomfortable when the group saw my photo.}","Mở đầu đúng vai, chỉ dùng tình huống giả định."],
    ["{Ask how to put this right.|Ask me to remove it.}","{What can I do to put this right?|Could you take it down, please?}","Nêu câu hỏi hoặc yêu cầu cụ thể."],
    ["{Please remove it now.|Of course. I’ve removed it.} Respond respectfully.","{I’ll take it down now.|Thank you for removing it.}","Đáp lại hành động khắc phục."],
    ["Someone may have forwarded it. What can we do?","Ask the group not to pass it on and to remove copies.","Đề xuất một bước khả thi."],
    ["What should change next time?","Ask permission before sharing any picture.","Nêu quy ước mới."],
    ["End in your chosen role.","{I’m sorry I upset you. I’ll check with you first next time.|I know you liked the photo. Please ask me first next time.}","Kết thúc đúng vai và giữ ranh giới."]
  ],
  [ // 7. Lãng phí thức ăn · Nghe hiểu
    ["Lunch trial. Check first portions or second helpings?","portions","second helpings"],
    ["{First servings of rice were smaller.|Anyone could ask for more rice.} What was the rule?","{Smaller amounts were served first.|Students could get more if they wanted.}","Nhắc quy định được nghe."],
    ["Ask about the other part of the policy.","{Could pupils still ask for more?|How large were the first portions?}","Hỏi nửa còn lại."],
    ["{Yes, extra rice was available.|They were smaller than usual.} Was everyone limited to a smaller total?","No, they could ask for more.","Phân biệt phần đầu và tổng lượng."],
    ["Less rice was left on trays. What did staff actually observe?","They saw less leftover rice.","Nêu kết quả quan sát."],
    ["Can we conclude everyone ate enough?","No, we need to ask the pupils.","Chỉ ra dữ kiện chưa có."],
    ["Report the change and the observation separately.","First portions were smaller but extras were available. Less rice was left on trays.","Tường thuật quy định và kết quả."]
  ],
  [ // 8. Lãng phí thức ăn · Phản hồi
    ["Investigate lower food waste. Test portion size or menu choice first?","portion size","menu"],
    ["{The first portions were smaller.|A new dish appeared on the same day.} How might that matter?","{Students may have taken only what they needed.|Students may have preferred the new dish.}","Đề xuất một khả năng."],
    ["Ask whether the other factor changed.","{Was the menu the same?|Did portion sizes also change?}","Hỏi yếu tố còn lại."],
    ["{No, a new dish was served.|Yes, first portions shrank too.} Can we separate their effects?","No, both changed together.","Nhận ra chưa thể tách nguyên nhân."],
    ["Choose one factor to keep the same next time.","{Keep the menu the same.|Keep serving sizes the same.}","Kiểm soát yếu tố kia."],
    ["How would you measure waste fairly when attendance changes?","Compare leftover rice per student.","Chọn cách đo công bằng."],
    ["Give the headteacher a cautious conclusion.","{Smaller portions may have helped. Let’s compare the same menu with different portions.|The new dish may have helped. Let’s compare menus with equal portions.}","Nêu khả năng và cách kiểm tra."]
  ],
  [ // 9. Tủ đồ dùng chung · Nghe hiểu
    ["Borrowed uniforms. Which voice first, a parent or a student?","parent","student"],
    ["{I’d spend less on uniforms.|I’m worried my size will run out.} What did the speaker say?","{Borrowing could save families money.|The student worries about finding the right size.}","Nêu đúng ý của người nói."],
    ["Ask what the other group thinks.","{What concerns do students have?|What benefit do parents see?}","Hỏi ý kiến còn thiếu."],
    ["{Popular sizes might run out.|Families could save money.} What’s the benefit and what’s the risk?","Lower costs, but some sizes may run out.","Đặt hai mặt cạnh nhau."],
    ["Did we hear that every size has already run out?","No, it’s a concern about the future.","Phân biệt nguy cơ và việc đã xảy ra."],
    ["What numbers do we need before opening?","Stock and requests for each size.","Nêu số liệu cần kiểm."],
    ["Sum up the proposal for the student paper.","Borrowing may save money. We need to check whether each size can meet demand.","Tóm tắt có điều kiện."]
  ],
  [ // 10. Tủ đồ dùng chung · Phản hồi
    ["Choose a starting rule for uniform loans. Queue or lottery?","Queue","lottery"],
    ["{A queue is easy to manage.|A lottery gives late applicants a chance.} Explain one advantage.","{The order is easy to see.|Applying later doesn’t rule anyone out.}","Nêu ưu điểm của phương án."],
    ["Find out how many medium uniforms we have.","How many medium uniforms are available?","Hỏi số lượng theo cỡ."],
    ["Eight for ten students. What is the shortfall?","We’re short of two medium uniforms.","Tính số thiếu."],
    ["One student asks for two. What rule would protect others?","One each before any extras.","Đề xuất cách chia lượt."],
    ["How could we help those who miss out?","Use a waiting list and contact them when one comes back.","Giúp người còn chờ."],
    ["Present your rule with a reason and a check.","{Start with one per person in the queue and track any unmet requests by size.|Draw lots for one per person and check the waiting list by size afterwards.}","Nêu cách chia, tính công bằng và cách theo dõi."]
  ],
  [ // 11. Theo dõi chim · Nghe hiểu
    ["Bird count field notes. Read April or May first?","April","May"],
    ["{April recorded twelve birds in ten minutes.|May recorded eighteen birds in twenty minutes.} Read both numbers back.","{Twelve in ten minutes.|Eighteen in twenty minutes.}","Gắn số lượng với thời gian."],
    ["Ask about the other month.","{What did we count in May and for how long?|What did we count in April and for how long?}","Hỏi cả số đếm và thời lượng."],
    ["{Eighteen in twenty minutes.|Twelve in ten minutes.} Which month had the larger raw count?","May had six more sightings.","So số đếm thô."],
    ["How did the observation time change?","It doubled in May.","So thời gian quan sát."],
    ["Can we claim the population grew?","No, we watched for longer in May.","Giải thích hạn chế."],
    ["Produce a field summary that mentions both figures and time.","We counted twelve in ten minutes and eighteen in twenty. The longer watch matters.","Báo cả số lượng và thời gian."]
  ],
  [ // 12. Theo dõi chim · Phản hồi
    ["Our follow-up bird survey. Standardise the time of day or duration first?","time of day","duration"],
    ["{The last visits were at dawn and noon.|One visit lasted twice as long as the other.} What may affect the count?","{Birds may be more active at dawn.|More time can mean more sightings.}","Giải thích yếu tố gây khác biệt."],
    ["Ask about the second timing issue.","{How long did each visit last?|Were the visits at the same time of day?}","Hỏi thông tin chưa rõ."],
    ["{Ten and twenty minutes.|No, one was at dawn and one at noon.} Propose a matched pair of visits.","Watch for ten minutes at dawn both times.","Giữ hai yếu tố giống nhau."],
    ["The groups also used different sites. What would you change?","Use the same observation point.","Chọn nơi quan sát."],
    ["If one count is higher, does that prove a trend?","No, we should repeat the observations.","Đánh giá mức chắc chắn."],
    ["Give our volunteers a repeatable plan.","Count from the same spot for ten minutes at dawn on several days and compare the results.","Nêu kế hoạch có thể lặp lại."]
  ],
  [ // 13. Tiết kiệm điện · Nghe hiểu
    ["Read the school energy report. Start with the bill or the weather?","bill","weather"],
    ["{The electricity bill fell in March.|March was warmer than February.} State the change.","{We paid less in March.|The weather was warmer in March.}","Nói thay đổi đúng tháng."],
    ["Ask what happened to the other measure.","{Did the weather change too?|What happened to the electricity bill?}","Hỏi biến còn thiếu."],
    ["{Yes, March was warmer.|It fell in March.} We also turned off unused lamps. What action did we take?","We switched off lights we didn’t need.","Xác định hành động của trường."],
    ["Could warmer weather matter if the school uses electric heating?","Yes, the heaters might use less power.","Giải thích khả năng khác."],
    ["Does a smaller bill always mean fewer units were used?","No, the price per unit could change.","Phân biệt chi phí với lượng điện."],
    ["Report what happened without claiming a single cause.","The bill fell after we switched off unused lights. The weather was warmer too.","Tường thuật các thay đổi cùng lúc."]
  ],
  [ // 14. Tiết kiệm điện · Phản hồi
    ["Which possible saving shall we test, lamps or heaters?","lamps","heaters"],
    ["{Unused lamps were turned off more often.|Warmer weather reduced the need for heating.} State a hypothesis.","{Switching off lamps may have reduced electricity use.|The heaters may have used less electricity.}","Đặt giả thuyết đúng mức."],
    ["Ask for a measurement that could test it.","{How many hours were the lamps on?|How much electricity did the heaters use?}","Hỏi số đo liên quan."],
    ["We have only the total bill. What is missing?","Separate usage figures for lighting and heating.","Nêu thiếu sót dữ liệu."],
    ["Would comparing a winter month with a warm spring month be fair for heating?","We should compare periods with similar temperatures.","Chọn khoảng so sánh."],
    ["Prices went down as well. Which unit should we compare?","Kilowatt-hours, not just money.","Nêu đơn vị đo điện năng."],
    ["Advise the school in two sentences.","{Lighting changes may have helped. Compare lighting use in similar weeks.|Heating changes may have helped. Compare heater use in weeks with similar weather.}","Đưa nhận định và phép kiểm tra."]
  ],
  [ // 15. Đường đến trường · Nghe hiểu
    ["Where should a crossing go? Hear parents or shop owners first?","parents","shop owners"],
    ["{Parents prefer the school gate.|Shop owners prefer the corner.} Whose suggestion is that?","{Parents suggested the gate.|Shop owners suggested the corner.}","Gắn đề xuất với bên đưa ra."],
    ["Ask about the other group.","{What do the shop owners suggest?|Where would parents put it?}","Hỏi ý kiến bên kia."],
    ["{They prefer the corner.|They prefer the school gate.} What’s the disagreement?","They want different locations for the crossing.","Nêu điểm chưa thống nhất."],
    ["Both groups want a safe walk. Does either group oppose a crossing?","No, they disagree about the site.","Tìm điểm chung."],
    ["We have no traffic counts. What should we avoid saying?","We can’t claim one site is safer yet.","Tránh kết luận thiếu căn cứ."],
    ["Give the chair a neutral summary.","Parents prefer the gate and shop owners prefer the corner. Both want a safe crossing.","Tóm tắt trung lập."]
  ],
  [ // 16. Đường đến trường · Phản hồi
    ["You’re mediating a meeting. Begin with the gate or the corner proposal?","gate","corner"],
    ["{Parents want a shorter walk for pupils.|Shop owners say the corner connects more streets.} Explain their reason.","{The gate may shorten the walk to school.|The corner links more streets.}","Nêu lý do của một bên."],
    ["Ask for the main reason behind the alternative.","{Why do shop owners prefer the corner?|Why do parents prefer the gate?}","Tìm lý do đối phương."],
    ["{It connects more streets.|It shortens the school walk.} Suggest a third site for experts to assess.","Could the council assess a spot between them?","Đề nghị thẩm định vị trí thứ ba."],
    ["Who should check safety before any decision?","A qualified road safety team.","Xác định người có chuyên môn."],
    ["Name a question they should investigate.","Where are the most people trying to cross at school time?","Đặt câu hỏi về nhu cầu thực."],
    ["Close without promising an untested solution.","Let’s compare the gate, the corner and a spot between them before choosing a safe site.","Tổng kết hướng xem xét cả ba."]
  ],
  [ // 17. Suối sau mưa · Nghe hiểu
    ["Stream report. Check the photo or the field note first?","photo","field note"],
    ["{The photo shows clear water before the storm.|The field note describes muddy water after the storm.} What is documented?","{The water looked clear before the storm.|It looked muddy afterwards.}","Nêu điều có trong nguồn đã chọn."],
    ["Ask what the other source shows.","{What does the field note say?|What does the earlier photo show?}","Hỏi nguồn còn lại."],
    ["{The water looked muddy afterwards.|It looked clear before the storm.} Put them in order.","First it looked clear, then it looked muddy.","Xếp theo thời gian."],
    ["Was the photo taken after the storm?","No, it was taken before it.","Kiểm tra mốc ảnh."],
    ["Do we know that the water was safe to drink before the storm?","No, appearance alone can’t tell us that.","Phân biệt màu nước với độ an toàn."],
    ["Write a factual caption for the two records.","The earlier photo shows clear water. The later observer describes muddy water after the storm.","Ghi rõ nguồn và thời điểm."]
  ],
  [ // 18. Suối sau mưa · Phản hồi
    ["A stream looks different after rain. Check the location or lighting first?","location","lighting"],
    ["{The camera was on the bridge, but the observer stood downstream.|One record was in bright sun, the other in shade.} What differs?","{The viewing spots differ.|The light conditions differ.}","Chỉ yếu tố chưa giống nhau."],
    ["Ask about the other condition.","{Was the lighting the same?|Were both records made in the same spot?}","Hỏi để so sánh công bằng."],
    ["{No, sun and shade.|No, the spots were different.} Can we compare the two views directly?","Only with caution because both conditions changed.","Nêu giới hạn."],
    ["The photo looks clear and the later note says muddy. Does that prove what caused it?","No, it only describes an apparent change.","Tách thay đổi khỏi nguyên nhân."],
    ["How could an adult team improve the comparison?","Use the same safe viewpoint in similar light each time.","Đề xuất chuẩn hóa quan sát."],
    ["Deliver a cautious update for the newsletter.","The stream looked muddier after the storm. Different viewpoints and lighting make the cause uncertain.","Nêu thay đổi và điều chưa chắc."]
  ],
  [ // 19. Đội trưởng · Nghe hiểu
    ["Captain interviews. Review Maya or Lin first?","Maya","Lin"],
    ["{Maya often scores for the team.|Lin explains rules to new players.} Name the observed action.","{Maya scores often.|Lin helps beginners understand the rules.}","Nhắc hành động quan sát được."],
    ["Ask about the other candidate.","{What does Lin do for new players?|What is Maya known for?}","Hỏi điểm mạnh người kia."],
    ["{Lin explains the rules.|Maya often scores.} Which example is about teaching?","Lin explaining the rules.","Chọn bằng chứng cho việc hướng dẫn."],
    ["Does scoring often prove someone is a good teacher?","No, it shows a different skill.","Đối chiếu tiêu chí."],
    ["Which group could tell us more about Lin’s support?","The new players.","Chọn người có trải nghiệm."],
    ["Give a neutral candidate summary.","Maya often scores, while Lin helps new players learn the rules. We need to agree on priorities.","Tóm tắt không tự chọn thay cả đội."]
  ],
  [ // 20. Đội trưởng · Phản hồi
    ["Choose a captain criterion, scoring or inclusion.","scoring","inclusion"],
    ["{Maya often scores.|Lin makes time for new teammates.} Explain why this matters.","{Scoring can encourage the team during close games.|New players need help joining in.}","Lý giải tiêu chí."],
    ["Ask for a specific example from the coach.","{When did Maya’s scoring help?|How did Lin help a beginner?}","Hỏi minh chứng cụ thể."],
    ["{Maya scored the equaliser in the final.|Lin explained the rules before a first match.} Link that example to your choice.","{Maya helped the team recover in a close final.|Lin gave a beginner practical help.}","Nối dẫn chứng với lập luận."],
    ["{Lin welcomes new players.|Maya often scores in close games.} What might the other candidate bring?","{Lin could help new players settle in.|Maya could lead our attack.}","Thừa nhận ưu điểm khác."],
    ["What would you ask the team before a vote?","What support do we most need from a captain?","Hỏi nhu cầu tập thể."],
    ["Make a recommendation and leave room for discussion.","{I’d choose Maya for her scoring under pressure. How should we support beginners too?|I’d choose Lin for helping beginners. How do new players feel about that support?}","Đề cử kèm lý do và câu hỏi."]
  ],
  [ // 21. Đánh giá chuyến đi · Nghe hiểu
    ["Review a museum trip. Start with the guide or the bus?","guide","bus"],
    ["{The guide explained the exhibits clearly.|The bus arrived late.} What did you hear?","{The guide spoke clearly.|The bus was late.}","Nhắc nhận xét đầu."],
    ["Ask about the other part of the trip.","{Did the bus arrive on time?|How clear was the guide?}","Hỏi thông tin kia."],
    ["{No, it arrived late.|The guide was easy to understand.} We missed the last exhibit. Why?","The bus delay left us short of time.","Nêu nguyên nhân có trong lời kể."],
    ["Was it the guide’s fault?","We have no evidence that it was.","Không gán lỗi thiếu căn cứ."],
    ["What detail would help plan the next trip?","How late the bus was.","Nêu thông tin cần để điều chỉnh."],
    ["Summarise one strength and one problem.","The guide was clear, but we missed the last exhibit because the bus arrived late.","Phản hồi có đủ hai mặt."]
  ],
  [ // 22. Đánh giá chuyến đi · Phản hồi
    ["Fix the trip plan. Leave earlier or shorten the first stop?","earlier","shorten"],
    ["{Leaving earlier adds a travel buffer.|A shorter first stop saves time at the museum.} Explain your idea.","{We could allow more time for delays.|We could keep more time for the last exhibit.}","Nêu lợi ích dự kiến."],
    ["Ask how long last week’s delay was.","How late was the bus last week?","Hỏi độ trễ thực tế."],
    ["It was twenty minutes late. How much time would your plan need to recover?","{At least twenty extra minutes.|At least twenty minutes from the first stop.}","Định lượng thời gian cần."],
    ["The first stop only lasts ten minutes. What does that mean?","{Leaving earlier is still useful.|Shortening that stop alone won’t be enough.}","Xem tính khả thi."],
    ["What part of the original trip should stay? The guide spoke clearly.","Keep the guide’s clear explanations.","Giữ điểm tốt."],
    ["Make a polite suggestion to the organiser.","The guide was very clear. Could we leave twenty minutes earlier to allow for delays?","Góp ý có cơ sở."]
  ],
  [ // 23. Nhân chứng · Nghe hiểu
    ["Witness notes. Read the narrator or the second witness first?","narrator","second witness"],
    ["{The narrator saw the window open.|The second witness says she closed it before leaving.} Report the statement.","{The narrator saw an open window.|She says she closed the window before she left.}","Gắn lời kể với đúng người."],
    ["Ask about the other account.","{What did the second witness say?|What did the narrator see?}","Hỏi lời kể kia."],
    ["{She closed it before leaving.|The narrator saw it open.} Is there an obvious difference?","One account describes it open and the other describes closing it.","So sánh hai lời kể."],
    ["Must those accounts contradict each other?","No, they may describe different times.","Xem khả năng khác thời điểm."],
    ["What information is missing?","The times of the two events.","Nêu dữ kiện còn thiếu."],
    ["Summarise without deciding who is right.","The narrator saw the window open. Another witness says she closed it later, but we need to check the order.","Giữ riêng hai nguồn và điều cần xác minh."]
  ],
  [ // 24. Nhân chứng · Phản hồi
    ["Let’s test the sequence. Ask about the opening or the closing first.","opening","closing"],
    ["{The narrator saw an open window at two.|The witness closed it at three.} Put that event on the timeline.","{Open at two.|Closed at three.}","Gắn sự việc với mốc giờ."],
    ["Find out when the other event happened.","{When did the witness close the window?|When did the narrator see it open?}","Hỏi thời điểm còn lại."],
    ["{At three.|At two.} Could both be accurate?","Yes, it could be open at two and closed at three.","Giải thích trình tự khả dĩ."],
    ["Another note says open at four. What might have happened?","Someone may have opened it again.","Đưa giả thuyết."],
    ["Is that last idea confirmed?","No, we would need another observation.","Nêu mức chắc chắn."],
    ["Make a timeline and end with a question.","Open at two, closed at three, reportedly open at four. Who saw it after three?","Tóm tắt và hỏi chứng cứ bổ sung."]
  ]
]);
