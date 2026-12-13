"use strict";

// Lessons 4–5: English invitation for the original task, then an independent transfer turn.
// A null turn reuses a linked role play from situations.js. Grades 6–7 share a scene per pair.
const tutorTopics = {
  4: [
    ["When can Mum and Dad come?", "School ends at five today. Dad is free at five. Who can pick Mia up?", "Trường tan lúc năm giờ. Ai đón Mia được ngay?", "Dad can pick her up at five."],
    ["How can we share the jobs?", null],
    ["Where and when is the show now?", "The show is still in the hall, but it starts at three. Tell your friend.", "Báo lại địa điểm cũ và giờ mới.", "The show is in the hall at three."],
    ["Check how many places to label. What do you have to do?", "The teacher says three places now. What will you draw and label?", "Nhắc lại nhiệm vụ với số địa điểm mới.", "I’ll draw a map and label three places."],
    ["Check the bus number with the driver.", "This time you need bus fifteen. What do you ask?", "Lần này cần xe số 15. Hỏi lại tài xế.", "Is this bus fifteen?"],
    ["Can we play both games?", "It’s raining. Which quiet activity can we do first?", "Trời mưa. Đề nghị hoạt động yên tĩnh trước.", "Let’s draw first and play football later."],
    ["I’d like something with egg. What can I order? Is anything sold out?", "The soup is sold out now. We have rice and noodles. Offer me a choice.", "Báo món hết và mời khách chọn giữa hai món còn lại.", "Sorry, the soup is sold out. Would you like rice or noodles?"],
    ["How many bananas do we need for four people? Why?", "One banana each. How many do we need for six people?", "Mỗi người một quả. Giải thích số cần cho sáu người.", "We need six bananas for six people."],
    ["How can I tell which coat is yours?", "The new coat has two pockets and no hood. Describe it.", "Nói hai chi tiết về chiếc áo mới.", "It has two pockets but no hood."],
    ["Which coat would you like to try? Why?", "Today it’s warm. Which coat is thinner?", "Đổi sang thời tiết ấm. Chọn áo mỏng và nêu màu.", "I’d like the red coat. It’s thinner."],
    ["Which animal do you think it is? What did you see?", "Now I see feathers. Could it be a bird? Why?", "Dùng chi tiết lông vũ để giải thích phỏng đoán.", "I think it’s a bird because I see feathers."],
    ["Choose a home for the rabbit. What would you add?", null],
    ["Where are the keys? Is the door closed?", "Please move the keys to the desk and open the door. Tell me when it’s done.", "Xác nhận vị trí mới và trạng thái cửa.", "The keys are on the desk and the door is open."],
    ["Where can I leave my bag? Where is the bathroom?", "Now the bag goes by the stairs. What do you tell our guest?", "Chỉ chỗ mới để khách đặt túi.", "Please leave your bag by the stairs."],
    ["How do I get to the library from the bus?", "Get off at the shop and walk two blocks. Can you repeat that?", "Nhắc lại điểm xuống xe và số dãy nhà.", "Get off at the shop and walk two blocks."],
    ["How can I go around the closed bridge?", "Walk past the bakery and turn at the school. Give me the new directions.", "Chỉ đường theo thứ tự mới.", "Go past the bakery and turn at the school."],
    ["What happened to the plant? How can we help?", "The little plant is dry. What can we do?", "Nêu vấn đề và cách giúp cây nhỏ.", "The little plant is dry. Let’s water it."],
    ["What will the weather be like? When should we play?", "It will rain in the morning and be sunny after lunch. When can we play?", "Đổi giờ chơi theo dự báo mới. Giải thích lý do.", "Let’s play after lunch because it will be sunny."],
    ["What happened at the end of the match?", "It was two to two. Blue scored once more. Who won?", "Tỉ số hòa 2–2 rồi Xanh ghi thêm một bàn. Báo kết quả.", "Blue won three to two."],
    ["What did the player do? How did the player feel?", null],
    ["Which bus should we take to the lake? Why?", "Both buses stop at the lake today. Which one costs less?", "Cả hai xe cùng dừng bên hồ. Đề nghị chuyến rẻ hơn.", "Let’s take the early bus. It’s cheaper."],
    ["Is this your suitcase? How can I help?", "Here’s a blue suitcase with a yellow star. Is this yours?", "Xác nhận khi vali có đúng màu và dấu hiệu.", "Yes, that’s mine. It has a yellow star. Thank you!"],
    ["What did you hear? What is your guess?", "I heard a bark but saw nothing. What do we know? What can we guess?", "Tách âm thanh thật sự nghe thấy khỏi con vật có thể đã gây ra.", "You heard a bark. Maybe it was a dog."],
    ["How does the story end? Why?", "There is no wood this time. How can the dragon help?", "Không có gỗ. Chọn cách khác để qua sông.", "The dragon can fly them across the river."],
  ],
  5: [
    ["When can everyone meet? Why?", "Grandpa is now free only on Sunday evening. You are free all day on Sunday. Suggest a time.", "Đổi giờ hẹn theo thời gian mới của ông và giải thích.", "Let’s meet on Sunday evening because we’re both free then."],
    ["Ask Grandpa a question. Then tell me two things about the boats.", null],
    ["What should the team do first? When can I ask questions?", "We now have five minutes and questions come first. Explain the new order.", "Nói thời lượng và thứ tự mới.", "We have five minutes. Take questions first, then show the experiment."],
    ["What happened to the paper boat when it got wet?", "Another wet boat stayed afloat. What happened this time?", "So sánh kết quả mới với lần trước.", "The first wet boat sank, but the second one floated."],
    ["What did Ben see? Why did Lin walk away?", "You are Lin. What can you say to Ben now?", "Đóng vai Lin, giải thích và làm hòa.", "Sorry, Ben. I didn’t see you because I was looking for my bag."],
    ["What rule could we try so everyone gets a turn?", "There are six players and only three places. How can everyone play?", "Đề nghị cách chia lượt cho sáu bạn.", "Three can play first. Then we can swap."],
    ["What can I buy with five coins? Give me an order and the total.", "I have six coins. Rice costs two and juice costs four. Can I buy both?", "Kiểm tra ngân sách mới và trả lời khách.", "Yes. Rice and juice cost six coins in total."],
    ["What can you offer if there’s only one soup?", "There are no noodles now, but there is extra rice. What can you offer instead?", "Báo hết mì và đề nghị một phần thay thế.", "We’re out of noodles. Would you like more rice instead?"],
    ["Compare the jackets. Which would you take in the rain?", "It’s dry today. You need the lightest jacket. Which do you take?", "Chọn lại áo và nêu lý do.", "I’d take the grey one because it’s lighter."],
    ["Announce the lost jacket and ask a question to check the owner.", "A hat with a star was found near the gate. What will you announce and ask?", "Đổi đồ vật và địa điểm. Hỏi một chi tiết để tìm chủ.", "We found a hat with a star near the gate. What colour is yours?"],
    ["How did the bird count change? What don’t we know?", "We saw five birds on Friday and three today. Can we say why?", "So số chim và nói rõ điều chưa biết.", "We saw two fewer birds today. We don’t know why."],
    ["How can we sit down without disturbing the birds?", null],
    ["Where should we put the drawing desk and the reading chair?", "The window is bright but noisy. Which activity fits best there?", "Chọn việc cần ánh sáng và giải thích.", "I’d draw by the window because it’s bright."],
    ["What one thing should we buy for the room? Why?", "Now the room has good light but there is no chair. What would you buy?", "Đổi lựa chọn mua đồ theo nhu cầu mới.", "I’d buy a chair so I could sit at the desk."],
    ["What two problems do we need to fix?", "The lights are fixed now. What problem is left?", "Nêu việc đã giải quyết và điều còn thiếu.", "We have lights now, but we still need a place to park our bikes."],
    ["Where could we put the bike rack to help everyone?", "The shop is closed. There’s room by the wall away from the path. Suggest a new spot.", "Đề xuất chỗ khác để lối đi vẫn thông.", "Let’s put it by the wall so people can walk past."],
    ["Where should we clean up? What did you find?", "Today the picnic area is clean. We found bags near the gate. Where should we start?", "Thay đổi nơi dọn theo bằng chứng mới.", "Let’s start near the gate because we found bags there."],
    ["Tell the group what you saw and ask for help.", "There are now two bottles by the bridge. Ask the team to help.", "Nói số lượng, địa điểm và lời nhờ giúp.", "There are two bottles by the bridge. Can you help me pick them up?"],
    ["Which part of the race should each runner do? Why?", "We only need someone for the long part now. Who would you choose?", "Chọn một người chạy chặng dài và giải thích.", "I’d choose Jo because Jo can keep a steady pace."],
    ["Tell me who led at first and how the race ended.", null],
    ["What should we take to arrive before noon? When will we arrive?", "The bus is cancelled too. The next train arrives at noon. Can we arrive by eleven?", "Đánh giá xem chuyến còn lại có kịp giờ không.", "No. The next train arrives at noon, an hour too late."],
    ["Check where I’m going and explain how to avoid the stairs.", "The east lift is closed. There is a ramp at the west entrance. Help me get inside.", "Chỉ lối vào mới không cần đi cầu thang.", "Use the ramp at the west entrance because the lift is closed."],
    ["Where was the key? Where should we look now?", "The rug is empty. The cat is looking under the sofa. What could we check next?", "Đề nghị chỗ tìm tiếp theo và giải thích manh mối.", "We could look under the sofa because the cat is looking there."],
    ["How did you find the key? Tell me about the clue.", "A wet footprint leads to the kitchen. Give the story a new ending.", "Kể kết thúc khác dựa vào dấu chân mới.", "I followed the wet footprint to the kitchen and found the key by the sink."],
  ],
  6: [
    null,
    ["Chess club now meets on Friday in room ten. What do I need to remember?", "Nhắc bạn ngày và phòng mới.", "Come to room ten on Friday."],
    ["I’m new here. I like football. Can you invite me to play?", "Mời bạn mới chơi bóng và đề nghị một thời điểm.", "Would you like to play football at break time?"],
    ["The rice is gone but we have bread again. What can you order?", "Gọi món theo thực đơn vừa thay đổi.", "I’ll have vegetable soup with bread, please."],
    ["The parade colour is now green. What will you wear and bring?", "Nêu màu áo mới và món vẫn cần mang cho lúc về.", "I’ll wear a green shirt and bring a jacket for the trip home."],
    null,
    ["The plants by the window are wet now. The ones by the door are dry. Which ones need water?", "Chọn cây cần tưới và giải thích.", "I’ll water the ones by the door because they’re dry."],
    ["The book swap moves to the library on Friday. How does it work?", "Nhắc lại lịch, nơi mới và cách đổi sách.", "Bring one book to the library on Friday and take a different one home."],
    ["The rain will stop at noon. When should we plant the seeds now?", "Đổi kế hoạch theo dự báo mới và giải thích.", "Let’s plant the seeds after lunch because the rain will stop at noon."],
    null,
    ["One ticket now covers the tower and the garden. Do we need another ticket?", "Giải thích quyền vào cửa theo vé mới.", "No. We can visit both places with one ticket."],
    ["Jo heard a whistle and found a toy train. Can you retell the new ending?", "Kể lại âm thanh và đồ vật trong kết thúc mới.", "Jo heard a whistle and found a toy train."],
  ],
  7: [
    null,
    ["The introduction is ready, but the poster needs work. How would you spend the last ten minutes?", "Phân chia mười phút theo ưu tiên mới.", "I’d spend eight minutes fixing the poster and two checking the introduction."],
    ["I’m at the west gate now. Can you tell me where to wait if we’re meeting at the east gate?", "Nhắn bạn địa điểm chính xác và hỏi lại để xác nhận.", "Please wait at the east gate. Can you let me know when you get there?"],
    ["It’s raining and we need to sit inside. What would you ask the waiter?", "Đặt câu hỏi để sáu người được ngồi trong nhà.", "Could we put the two small tables together inside for six people?"],
    ["The red coat now fits and has a pocket too. It still costs less. Which would you choose?", "Chọn lại áo sau khi hai chiếc đều vừa và có túi.", "I’d choose the red coat because it fits, has a pocket and costs less."],
    null,
    ["The hall lamp is broken. There’s a reading light in the kitchen. Explain the new rules.", "Nhắc lại nơi để giày và chỉ chỗ đọc mới.", "Leave your shoes by the door and use the kitchen light to read."],
    ["The parade now lasts until two. It’s one o’clock. Which route should a cyclist take?", "Chọn đường đi theo giờ kết thúc mới và giải thích.", "Take the river path because the parade still blocks Market Street."],
    ["Only one student is free tomorrow. How could you make sure the seeds get water?", "Đưa ra kế hoạch tưới khi thiếu người.", "I’d ask that student to water the seeds and set a reminder."],
    null,
    ["You have no bags today and need to read quietly. Which seat would you prefer?", "Chọn ghế theo nhu cầu mới và nêu lý do.", "I’d prefer the window seat because it’s quiet and I have no bags."],
    ["Nina now says she heard a cat. Leo still saw only a shadow. What can we say for sure?", "Ghép hai lời kể và nêu điều còn chưa chắc.", "Nina heard a cat and Leo saw a shadow. We don’t know if it was the cat."],
  ],
};
function tutorTurn(g, i, apply) {
  const a = activity(g,i);
  const row = tutorTopics[g][g < 6 ? i : Math.floor(i/2)];
  if (!apply) return {
    prompt: g < 6 ? row[0] : a.englishPrompt ? a.speak : "Tell me two important details you heard.",
    task: a.translation || a.speak, example: a.model, situation: a.audio,
  };
  // In a listening/reply pair, the first turn asks for a retelling and the next one for a decision.
  if (g >= 6 && i % 2 === 0) return tutorTurn(g,i+1,false);
  const linked = speakingSituations[g].find(s => s.lesson === i+1);
  if (linked) return { prompt: linked.audio, task: linked.task, example: linked.example, situation: linked.audio };
  const [prompt,task,example] = g < 6 ? row.slice(1) : row;
  return { prompt, task, example, situation: a.audio };
}
