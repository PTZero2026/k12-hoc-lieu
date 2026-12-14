"use strict";

TutorDialogue.add(9, [
  [ // 1. Quỹ gia đình · Nghe hiểu
    ["The family fund has one hundred credits. Read the repair or replacement quote first?","repair","replacement"],
    ["{A repair costs thirty credits.|A replacement costs ninety credits.} How much of the fund remains?","{Seventy credits.|Ten credits.}","Trừ chi phí khỏi quỹ giả định."],
    ["Ask for the missing quote.","{How much is a replacement?|How much would a repair cost?}","Hỏi giá phương án kia."],
    ["{Ninety credits.|Thirty credits.} What’s the immediate saving from repair?","Sixty credits.","So sánh chi phí ban đầu."],
    ["The repair has no guarantee. What is still uncertain?","How long it will last.","Nêu rủi ro chưa đo được."],
    ["If it fails and we then replace it at the same price, what is the combined cost?","One hundred and twenty credits.","Tính kịch bản phát sinh."],
    ["Report the facts and the risk without predicting a failure.","A repair costs thirty now. Replacing it would take ninety, but a failed repair followed by replacement would exceed our fund.","Nêu hai mức giá và một tình huống có điều kiện."]
  ],
  [ // 2. Quỹ gia đình · Phản hồi
    ["Which decision rule matters more today, cash left or reliability?","cash left","reliability"],
    ["{A repair leaves most of the fund untouched.|A replacement has a two-year warranty.} Why does that matter?","{We could keep money for emergencies.|A warranty could reduce the risk of extra bills.}","Nối lựa chọn với mục tiêu."],
    ["Ask what protection the repair includes.","Does the repair come with a warranty?","Hỏi về bảo hành."],
    ["None. It costs half the price of a replacement. State the trade-off.","We pay less now but may face another bill.","So sánh lợi ích và rủi ro."],
    ["Which fact could change your recommendation?","{The likely cost of a second repair.|What the replacement warranty actually covers.}","Nêu dữ kiện cần tìm thêm."],
    ["The family must reserve a third of the fund. Replacement uses nine tenths. Is it feasible?","No, it would leave only a tenth.","Áp dụng điều kiện mới."],
    ["Recommend a next step that respects the reserve.","Get a guaranteed repair quote before spending. The replacement would leave too little in reserve.","Đưa quyết định có điều kiện, giữ mức dự phòng."]
  ],
  [ // 3. Diễn đàn trường · Nghe hiểu
    ["Later school starts. Read about participants or duration first?","participants","duration"],
    ["{Only volunteers joined the trial.|The trial lasted one week.} Identify the limit.","{The sample was voluntary.|The test was brief.}","Nêu giới hạn từ bản tin."],
    ["Ask about the other limit.","{How long did it last?|Who took part?}","Hỏi thông tin còn lại."],
    ["{Just one week.|Only volunteers.} Who might be missing from the feedback?","Students who chose not to volunteer.","Nêu nhóm chưa được phản ánh."],
    ["All volunteers reported more sleep. Can we apply this to everyone?","No, volunteers may differ from the rest of the school.","Giới hạn phạm vi kết quả."],
    ["What might one week fail to reveal?","Longer-term changes to sleep or attendance.","Nêu giới hạn thời gian."],
    ["Write a precise headline.","Volunteers reported more sleep during a one-week trial of later school starts.","Giữ đủ nguồn, thời lượng và kết quả."]
  ],
  [ // 4. Diễn đàn trường · Phản hồi
    ["School forum. Lead with sleep or attendance as the main outcome?","sleep","attendance"],
    ["{Volunteers say they slept longer.|Late arrivals fell during the trial.} What would you measure next?","{Average sleep time on school nights.|Late arrivals per school day.}","Chọn số đo gắn mục tiêu."],
    ["Ask whether non-volunteers were heard.","Did students outside the trial give feedback?","Kiểm tra tính đại diện."],
    ["No. The trial lasted one week. Name two reasons to be cautious.","Only volunteers took part and the period was short.","Nêu hai giới hạn."],
    ["How would you make a longer comparison?","Compare similar weeks before and during a term-long trial.","Chọn các giai đoạn tương đương."],
    ["Some students rely on buses. What question should the forum add?","Would the later start work with existing bus schedules?","Hỏi tác động thực tế."],
    ["Make a conditional recommendation for the forum.","{Extend the trial and track sleep across a wider group before changing the timetable.|Check attendance over a term and consult bus users before changing the timetable.}","Đề xuất bước tiếp theo trước khi quyết định."]
  ],
  [ // 5. Hòa giải · Nghe hiểu
    ["One rehearsal slot. Hear the choir or the drama group first?","choir","drama group"],
    ["{The choir booked the room first.|The drama group performs tomorrow.} What is their claim?","{They hold the first booking.|They face an urgent deadline.}","Nêu căn cứ của bên đầu tiên."],
    ["Invite the other group to explain.","{When is the drama performance?|Who booked the room first?}","Hỏi dữ kiện bên còn lại."],
    ["{Tomorrow.|The choir booked first.} What makes the decision difficult?","The first booking competes with an urgent need.","Nêu xung đột giữa hai tiêu chí."],
    ["Does performing tomorrow automatically cancel an earlier booking?","No, we need to check the rules and ask both groups.","Phân biệt nhu cầu và quyền."],
    ["What practical detail could help a compromise?","The minimum rehearsal time each group needs.","Tìm thông tin hỗ trợ hòa giải."],
    ["Present both claims without awarding the room.","The choir booked first, while the drama group performs tomorrow. We should hear both groups before changing the booking.","Tóm tắt cân bằng và nêu bước kế."]
  ],
  [ // 6. Hòa giải · Phản hồi
    ["You’re mediating. Explore a shared slot or another room first.","shared slot","another room"],
    ["{One hour is available and each team needs thirty minutes.|A smaller room may be available next door.} What could work?","{They could take half an hour each.|One team could use the smaller room if it suits them.}","Nêu điều kiện để phương án khả thi."],
    ["Ask the team with the booking for consent.","{Would you agree to share your hour?|Would you be willing to consider the other room?}","Hỏi ý kiến trước khi thay đổi."],
    ["We need the full room for the whole hour. Do you override the booking?","No, I’d respect the original booking.","Phản hồi khi bên đặt trước từ chối."],
    ["The other group performs tomorrow. What support can we offer?","Help them find a suitable room or another time today.","Hỗ trợ bên có hạn gấp."],
    ["They can use the hall at four. Confirm it with a question.","Would the hall at four work for your rehearsal?","Kiểm tra phương án thay thế."],
    ["Close the meeting with an agreement if they accept.","The first booking stays. With your agreement, the second team can rehearse in the hall at four.","Giữ quyền đặt trước và nêu điều kiện đồng thuận."]
  ],
  [ // 7. Căng tin xanh · Nghe hiểu
    ["Reusable cups. Check purchase costs or returns first?","purchase costs","returns"],
    ["{Reusable cups cost more at the start.|Savings depend on how often cups come back.} State the key detail.","{The initial cost is higher.|The return rate matters.}","Nhắc yếu tố vừa nghe."],
    ["Ask for the other side of the calculation.","{What has to happen for us to save money?|Are reusable cups cheaper to buy initially?}","Hỏi yếu tố còn lại."],
    ["{Enough cups must come back for reuse.|No, they cost more initially.} Why do missing cups matter?","They must be replaced before they can be reused enough times.","Giải thích tác động khi mất cốc."],
    ["Out of one hundred loans, ninety cups came back. What was the return rate?","Ninety percent.","Tính tỉ lệ trả."],
    ["Does that figure alone prove a saving?","No, we need costs for washing and replacement too.","Nêu khoản chưa được tính."],
    ["Give a cautious procurement summary.","Reusable cups cost more initially. High returns may help, but total costs per drink still need checking.","Tổng kết có điều kiện."]
  ],
  [ // 8. Căng tin xanh · Phản hồi
    ["Run a canteen trial. Track washing or missing cups first?","washing","missing cups"],
    ["{Water and labour both have a cost.|Every missing cup needs a replacement.} What would you record?","{Water and labour costs per wash.|The number and cost of replacements.}","Chọn số liệu cần ghi."],
    ["Ask what we spend on disposable cups per drink.","What is the current cup cost per drink?","Hỏi mốc so sánh."],
    ["Ten cents. Reuse costs eight cents before washing and losses. How much room is left?","Two cents per drink to break even.","Tính khoảng chi phí còn lại."],
    ["Washing adds one cent and losses add two. What is the new total?","Eleven cents per drink.","Cộng chi phí đầy đủ."],
    ["Would you expand the scheme on cost grounds now?","No, it costs a cent more per drink.","Đánh giá theo tiêu chí tài chính."],
    ["Propose a trial change and a rule for expansion.","{Improve washing efficiency and expand only below ten cents per drink.|Test a return scheme and expand only if total cost falls below ten cents per drink.}","Đề xuất thử nghiệm và ngưỡng rõ ràng."]
  ],
  [ // 9. Thời trang · Nghe hiểu
    ["Fashion advert. Inspect the packaging claim or the fabric claim?","packaging","fabric"],
    ["{The advert says the packaging is recycled.|The advert says nothing about the fabric.} What have we learned?","{The claim concerns the packaging.|There is no fabric information in the advert.}","Nêu đúng phạm vi."],
    ["Ask about the other part of the jacket sale.","{What does it say about the fabric?|What does it say about the packaging?}","Hỏi chi tiết kia."],
    ["{Nothing about the fabric.|The packaging is described as recycled.} Does that cover the whole jacket?","No, only the packaging is mentioned.","Giới hạn đối tượng."],
    ["Is an advert the same as independent verification?","No, it tells us what the seller claims.","Phân biệt tuyên bố và kiểm chứng."],
    ["Name one useful source to check next.","A materials label or a certificate covering the fabric.","Đề xuất nguồn phù hợp."],
    ["Prepare a fact-check caption.","The seller claims the packaging is recycled. The advert provides no evidence about the fabric.","Viết thông tin ngắn đúng mức."]
  ],
  [ // 10. Thời trang · Phản hồi
    ["You’re advising a shopper. Read the label or certificate first?","label","certificate"],
    ["{The label lists cotton and polyester but gives no recycled percentage.|The certificate covers the cardboard box only.} What is missing?","{The recycled share of each fibre.|Evidence about the jacket itself.}","Nêu khoảng trống thông tin."],
    ["Ask the seller for evidence about the fabric.","Do you have a certificate covering the fabric itself?","Yêu cầu chứng cứ đúng đối tượng."],
    ["Only the box is certified. Can we call the jacket fully recycled?","No, that goes beyond the evidence.","Sửa tuyên bố quá rộng."],
    ["Could we conclude none of the fabric is recycled?","No, the fabric content is still uncertain.","Tránh suy luận ngược."],
    ["Suggest a more precise sales line.","The cardboard packaging is certified recycled.","Viết lại theo phạm vi chứng nhận."],
    ["End with advice for the shopper.","Check the fibre details before deciding. The certificate only tells us about the box.","Đề xuất kiểm tra và nêu lý do."]
  ],
  [ // 11. Sinh cảnh · Nghe hiểu
    ["A lake path is proposed. Listen to visitors or the ranger first?","visitors","ranger"],
    ["{Visitors would get a clear view of the lake.|The ranger says walkers would be closer to nests.} State the projected effect.","{Visitors would see the lake more easily.|Walkers would pass nearer nesting birds.}","Nêu tác động dự kiến."],
    ["Ask about the other perspective.","{What worries the ranger?|What do visitors gain?}","Hỏi bên còn lại."],
    ["{The path approaches nesting birds.|They gain a clear lake view.} Has the path already been built?","No, it’s a proposal.","Xác định trạng thái dự án."],
    ["Can we report that birds have already left?","No, that hasn’t been observed.","Phân biệt dự báo với thực tế."],
    ["What information should planners request?","Expert advice on distance from the nests and sensitive seasons.","Nêu dữ liệu cần trước quyết định."],
    ["Summarise both projected effects.","The proposed path could improve lake views but bring walkers closer to nesting birds.","Tổng hợp hai phía ở dạng dự kiến."]
  ],
  [ // 12. Sinh cảnh · Phản hồi
    ["Protect nesting birds. Consider a detour or a seasonal closure?","detour","seasonal closure"],
    ["{A detour would keep walkers farther away.|A closure would limit access during nesting.} Explain the benefit.","{It reduces close approaches throughout the year.|It could reduce disturbance during the sensitive season.}","Nêu lợi ích theo lựa chọn."],
    ["Ask what visitors would lose.","What would visitors miss under this plan?","Hỏi bất lợi."],
    ["{They lose the closest view.|They cannot use the path for several months.} Suggest an alternative for visitors.","{Offer a distant viewing point.|Keep an alternative path open away from the nests.}","Bù phần trải nghiệm bị mất."],
    ["Who should decide whether that location is suitable?","A conservation specialist familiar with the nesting area.","Nêu người có chuyên môn."],
    ["How can we review the solution?","Compare expert observations of disturbance and feedback from visitors.","Chọn chỉ báo cho cả hai mục tiêu."],
    ["Present your proposal with one limitation.","{Reroute the path and offer a viewing point, though the lake will be farther away.|Close the sensitive section in nesting season and offer a longer route elsewhere.}","Nêu lựa chọn, đánh đổi và cách giảm ảnh hưởng."]
  ],
  [ // 13. Không gian chung · Nghe hiểu
    ["Community hall dispute. Start with residents or musicians?","residents","musicians"],
    ["{Residents need quiet after six.|The youth group needs one rehearsal a week after school.} Identify that need.","{Quiet evenings after six.|A weekly session after school.}","Nêu nhu cầu đúng nhóm."],
    ["Ask about the other group.","{How often do the musicians need the hall?|When do residents need quiet?}","Hỏi điều kiện còn thiếu."],
    ["{Once a week after school.|After six in the evening.} Does this rule out every rehearsal?","No, an earlier session might work.","Tìm phần thời gian có thể thỏa hiệp."],
    ["School ends at three. Which hour could work?","From four to five.","Nêu một khung giờ."],
    ["What would a daily booking get wrong?","The group only requested one session a week.","So tần suất với nhu cầu."],
    ["Brief the hall manager.","Residents want quiet after six. One weekly rehearsal from four to five could meet both needs.","Nêu hai điều kiện và phương án chung."]
  ],
  [ // 14. Không gian chung · Phản hồi
    ["Design a one-month rehearsal trial. Tuesday or Wednesday?","Tuesday","Wednesday"],
    ["{Tuesday is free from four to five.|Wednesday is free from three thirty to five.} Propose one hour.","{Could we try Tuesdays from four to five?|Could we try Wednesdays from four to five?}","Đề nghị lịch một giờ."],
    ["Ask residents what would concern them.","What would make the trial difficult for you?","Mời phản hồi."],
    ["Noise after six and people leaving late. How could we respond?","Finish at five and agree on a quiet departure.","Đáp lại mối lo cụ thể."],
    ["What evidence should we collect from the group?","Attendance at each rehearsal.","Nêu cách theo dõi số người tham gia."],
    ["And from neighbours?","Feedback about noise and departure times.","Nêu điều cần hỏi hàng xóm để biết buổi tập có ảnh hưởng tới họ không."],
    ["Confirm the April trial and a review on the last day.","{Let’s try Tuesdays from four to five and review attendance and noise on 30 April.|Let’s try Wednesdays from four to five and review attendance and noise on 30 April.}","Chốt lịch, ngày xem lại và tiêu chí."]
  ],
  [ // 15. Ngân sách phố · Nghe hiểu
    ["Council budget. Review streetlights or benches first?","streetlights","benches"],
    ["{The fund can light one street.|The fund can add benches to three parks.} How much would this cover?","{One street.|Three parks.}","Nêu quy mô phương án."],
    ["Ask what else the same fund could pay for.","{How many parks could get benches instead?|How many streets could get lights instead?}","Hỏi phương án cạnh tranh."],
    ["{Three parks.|One street.} Can we promise both this year?","No, the fund covers only one project.","Giữ đúng giới hạn quỹ."],
    ["Night workers mention dark walks. Older walkers mention rest. Who benefits from each?","Lights help night workers and benches help people who need to rest.","Gắn lợi ích với nhóm."],
    ["Does three parks automatically mean three times the benefit?","No, we need information on use and need.","Nhận ra khác biệt đơn vị."],
    ["Give an impartial briefing.","The council can light one street or add seats to three parks. Each meets a different need.","Tóm tắt trung lập."]
  ],
  [ // 16. Ngân sách phố · Phản hồi
    ["Cast a provisional vote. Lighting or public seating?","Lighting","seating"],
    ["{Night workers ask for a brighter route home.|Older residents need resting places on longer walks.} State your priority.","{I’d prioritise lighting for night workers.|I’d prioritise seating for people who need regular rests.}","Nêu tiêu chí ưu tiên."],
    ["Ask how many people use your proposed site.","{How many people walk there at night?|How many people use those parks each day?}","Hỏi mức sử dụng."],
    ["We have no counts yet. Does that weaken your case?","It makes the scale of the benefit uncertain.","Đánh giá chỗ còn thiếu."],
    ["Who is left waiting if your choice wins?","{People who need seats.|People walking home after dark.}","Nêu nhóm chưa được đáp ứng."],
    ["Suggest a follow-up within the next planning cycle.","{Put park seating on the next budget agenda.|Review the lighting request in the next budget.}","Đề xuất hướng tiếp theo."],
    ["Deliver a vote that acknowledges the cost of your choice.","{I’d fund lighting now, check night-time use and keep benches on next year’s agenda.|I’d fund benches, check park use and bring the lighting need back next year.}","Kết luận có cam kết xem xét nhu cầu kia."]
  ],
  [ // 17. Dữ liệu khí hậu · Nghe hiểu
    ["Climate bulletin. Read the weekly headline or the long record first?","weekly headline","long record"],
    ["{Last week was unusually cool.|The twenty-year average was higher than in the previous period.} What’s the time span?","{One week.|Twenty years.}","Xác định khoảng đo."],
    ["Ask about the missing observation.","{What did the long record show?|What happened last week?}","Hỏi nguồn còn lại."],
    ["{A warmer twenty-year average.|One unusually cool week.} Which statement describes short-term weather?","The cool week describes short-term weather.","Phân biệt hai thang thời gian."],
    ["Could both observations be correct?","Yes, a long average can include cool weeks.","Lý giải tính tương thích."],
    ["What should the headline include to avoid confusion?","The time period for each comparison.","Nêu yếu tố cần giữ khi đưa tin."],
    ["Write the headline.","An unusually cool week occurs during a period with a higher twenty-year average.","Tóm tắt không xóa bỏ dữ kiện nào."]
  ],
  [ // 18. Dữ liệu khí hậu · Phản hồi
    ["Respond to a reader. Explain using a class average or a sports average?","class average","sports average"],
    ["{One low quiz score can occur in a stronger term.|A team can lose once in a better season.} Restate the analogy.","{One quiz doesn’t determine the whole term.|One match doesn’t determine the whole season.}","Giải thích ví dụ."],
    ["Ask which period the reader is talking about.","What time period are you comparing?","Hỏi rõ khoảng đo."],
    ["Just last week. Why might it feel convincing?","A recent cold week is easy to remember.","Thừa nhận trải nghiệm của người nghe."],
    ["The published average covers twenty years. What differs?","The average covers many more observations.","So độ dài và số quan sát."],
    ["Should we ignore the cool week?","No, include it in its proper time frame.","Giữ cả hai dữ kiện."],
    ["Answer the reader with your analogy and both periods.","{Like one low score in a good term, a cool week can occur within a warmer twenty-year period.|Like a loss in a strong season, a cool week can fit a warmer twenty-year average.}","Phản hồi lịch sự bằng phép so sánh."]
  ],
  [ // 19. Dữ liệu thể thao · Nghe hiểu
    ["Why did the team win more? Check the coach or the squad first?","coach","squad"],
    ["{A new coach arrived.|Two experienced players joined.} What changed?","{The team changed coaches.|The squad gained two experienced players.}","Nêu thay đổi đầu tiên."],
    ["Ask about a second change that season.","{Did any players join at the same time?|Did the coaching staff change too?}","Hỏi biến cùng thời điểm."],
    ["{Two experienced players joined.|A new coach arrived.} Which outcome was observed?","The team won more games.","Tách kết quả khỏi cách giải thích."],
    ["Can we attribute every extra win to one change?","No, both changes happened together.","Nêu giới hạn suy luận."],
    ["What else could affect the comparison?","The strength of the opposing teams.","Nêu một yếu tố khác."],
    ["Give a balanced sports bulletin.","Wins rose after the coaching change and two new signings. Their separate effects remain unclear.","Đưa tin tránh gán nguyên nhân quá mức."]
  ],
  [ // 20. Dữ liệu thể thao · Phản hồi
    ["Test a sports claim. Focus on training or the new players?","training","new players"],
    ["{A new coach introduced passing drills.|Two new players joined the starting team.} Suggest a possible effect.","{Passing drills might have improved teamwork.|Experienced players might have created more chances.}","Đặt giả thuyết."],
    ["Ask what else changed at the same time.","{Did the squad change too?|Did the coach change as well?}","Hỏi biến khác."],
    ["{Two new players joined.|Yes, the coach changed.} What comparison might help?","{Compare similar matches with the same players before and after the drills.|Compare similar matches under the same coach with and without the new players.}","Đề xuất nhóm so sánh."],
    ["Why match opponents by strength?","Easier opponents could raise the win rate on their own.","Lý giải tiêu chí chọn trận."],
    ["One side played twice as many games. Which measure is fairer?","The percentage of games won.","Chuẩn hóa số trận."],
    ["State your conclusion and next step.","{Training may have helped. Compare win rates with similar squads and opponents.|The new players may have helped. Compare matched games under the same coach.}","Nêu nhận định dè dặt và cách kiểm."]
  ],
  [ // 21. Du lịch có trách nhiệm · Nghe hiểu
    ["Village tourism. Hear local shops or residents first?","shops","residents"],
    ["{Shops rely on income from weekend visitors.|Residents report crowded narrow paths at weekends.} Identify the concern.","{A drop in visitors could reduce income.|Weekend crowding makes movement difficult.}","Nêu mối quan tâm theo vai."],
    ["Ask what the other group experiences.","{How does tourism affect residents?|How do local shops benefit?}","Hỏi tác động phía kia."],
    ["{The paths become crowded.|Visitors bring income.} Why might a complete ban be unpopular?","It could take income away from local businesses.","Nêu đánh đổi."],
    ["What does spreading arrival times mean?","Visitors would come in different time slots.","Diễn giải biện pháp."],
    ["Does that necessarily reduce the daily number of visitors?","No, the same number might arrive at different times.","Phân biệt tổng ngày và giờ cao điểm."],
    ["Summarise the village’s challenge.","Visitors support local shops but crowd narrow paths. Staggered arrivals might ease peak demand.","Tóm tắt hai phía và giải pháp thử."]
  ],
  [ // 22. Du lịch có trách nhiệm · Phản hồi
    ["Weekend tourism pilot. Timed bookings or guided groups?","Timed bookings","guided groups"],
    ["{Bookings spread arrivals across the day.|Small groups use a route at different times.} What should improve?","{Fewer visitors should arrive at once.|There should be fewer large groups on narrow paths.}","Nêu mục tiêu có thể theo dõi."],
    ["Ask a shop owner what they fear.","What worries you about the trial?","Hỏi lo ngại của cửa hàng."],
    ["Sales might fall. Which two outcomes should we measure?","Peak crowding and local sales.","Chọn một chỉ số mỗi mục tiêu."],
    ["Why compare similar weekends rather than holidays with ordinary days?","Holidays may change demand on their own.","Giải thích cách chọn mốc."],
    ["Crowding falls, but so do sales. Would you expand immediately?","No, I’d adjust the trial and check both measures again.","Cân nhắc khi kết quả trái chiều."],
    ["Give the council a trial and review plan.","{Test timed bookings and compare peak crowds and sales across similar weekends before expanding.|Try small guided groups and compare crowds and shop sales with similar weekends first.}","Chốt biện pháp, chỉ số và điều kiện nhân rộng."]
  ],
  [ // 23. Podcast cuối khóa · Nghe hiểu
    ["Podcast mystery. Follow the narrator or the second voice?","narrator","second voice"],
    ["{The narrator says a letter is missing.|A second voice reveals the letter.} What does your speaker contribute?","{The narrator reports the loss.|The second voice reveals the missing letter.}","Gắn thông tin với người kể."],
    ["Ask about the other speaker.","{Who reveals the letter later?|Who first says the letter is missing?}","Hỏi vai trò còn lại."],
    ["{A second voice.|The narrator.} Do we know who wrote the letter?","No, revealing it doesn’t prove authorship.","Phân biệt tìm thấy với viết."],
    ["Some listeners think the second speaker wrote it. Is that fact or interpretation?","It’s one interpretation.","Phân loại nhận định."],
    ["What detail could help us decide?","Whether the speaker knew the contents before opening it.","Nêu bằng chứng có thể phân biệt."],
    ["Give a spoiler-free introduction.","A missing letter returns through a second voice, but listeners disagree about who wrote it.","Giới thiệu có bí ẩn và không chốt đáp án."]
  ],
  [ // 24. Podcast cuối khóa · Phản hồi
    ["Write a podcast ending. Is the second speaker the writer or the finder?","writer","finder"],
    ["{The speaker knows the last line before the envelope opens.|The speaker describes finding the envelope beneath a seat.} How does the clue support your choice?","{The writer might remember the last line.|The account explains how the finder got the letter.}","Nối manh mối với cách hiểu."],
    ["Ask a question that could challenge your theory.","{Could someone else have read the line earlier?|Could the writer have hidden the letter there?}","Chủ động thử cách hiểu khác."],
    ["Both are possible. Name another interpretation.","{The speaker may have read a copy.|The speaker might be the writer pretending to find it.}","Thừa nhận diễn giải khác."],
    ["Give the second speaker one revealing line.","{I wrote that last line for you.|I found it under the seat and kept it safe.}","Viết lời thoại chốt đúng vai."],
    ["Is that line in the original evidence?","No, it’s part of my invented ending.","Nêu ranh giới sáng tác và dữ kiện."],
    ["Pitch the ending and explain why you chose it.","{In my ending the speaker admits writing it. Knowing the last line suggests authorship, though a reader could know it too.|My speaker returns the letter found under a seat. The detailed location suggests a finder, though the writer could have hidden it.}","Trình bày kết thúc, lý do và cách hiểu khác."]
  ]
]);
