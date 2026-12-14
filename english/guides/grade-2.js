"use strict";

// Each row follows the lesson order in curriculum.js.
TutorGuides.add(2, [
  { // 1. Chiếc bánh sinh nhật
    meaning: ["Grandma’s birthday", "Hôm nay là sinh nhật ai?", "Bà", "Ông", "Tên người có sinh nhật đứng ngay trước từ chỉ ngày sinh.", ["👵","👴"]],
    reason: ["Nếu vẽ bánh cho bà theo sở thích, con chọn màu nào?", "Vàng", "Đỏ", "Câu sau cho biết màu bà thích, câu đầu cho biết người nhận.", ["👵🟡","👵🔴"]],
    hint: "Nghe người có sinh nhật trước khi nghe màu.",
    ask: ["I have a birthday cake with pink flowers.", "Con hỏi bánh dành cho ai.", "Who is it for?", "Biết màu rồi, con hỏi người nhận nhé."],
    verify: ["It’s for my sister.", "Give the cake to my sister.", "Give the cake to my brother.", "Nói bánh dành cho ai.", "For your sister.", "Nghe Cú nhắc người con gái hay con trai."],
    later: [
      ["Mum loves blue. It’s her birthday. Who is the blue cake for?", "Con nói bánh xanh dành cho ai.", "It’s for Mum.", "Từ chỉ người ở đầu cho biết chủ bữa tiệc."],
      ["This yellow cake is for Ben, not for Jo.", "Con nói ai nhận bánh vàng.", "It’s for Ben.", "Tên người nhận nằm trước lời phủ định."]
    ]
  },
  { // 2. Lời chúc cho ai
    meaning: ["for Dad", "Thiệp này gửi ai?", "Bố", "Mẹ", "Cụm vừa nghe cho biết người nhận.", ["👨","👩"]],
    reason: ["Con nên vẽ gì trên thiệp để đúng sở thích của bố?", "Quả bóng đá", "Nốt nhạc", "Con nghe tên môn thể thao sau khi biết người nhận.", ["👨⚽","👨🎵"]],
    hint: "Tách người ở câu đầu và sở thích ở câu sau.",
    ask: ["I’m making a card for my brother.", "Hỏi xem bạn ấy thích gì.", "What does he like?", "Con cần biết sở thích để vẽ mặt thiệp."],
    verify: ["He likes trains.", "I’ll draw a train.", "I’ll draw a football.", "Nhắc lại người nhận và sở thích của bạn ấy.", "For your brother. He likes trains.", "Người nhận có từ trước, món thích vừa được nói thêm."],
    later: [
      ["This gift is for Grandma. She likes flowers.", "Con giới thiệu món quà dành cho ai và người ấy thích gì.", "For Grandma. She likes flowers.", "Ghép bà với thứ bà thích nhé."],
      ["Tom loves swimming. The blue card is for him.", "Con nói tên người nhận và sở thích.", "For Tom. He likes swimming.", "Từ chỉ người nhận ở câu sau nhắc lại bạn nào?"]
    ]
  },
  { // 3. Trực nhật lớp
    meaning: ["Close the door", "Việc đầu tiên liên quan đến gì?", "Cửa ra vào", "Ghế", "Động tác đầu tiên là đóng cửa.", ["🚪","🪑"]],
    reason: ["Đóng cửa xong, con làm gì tiếp?", "Lau bảng", "Đóng cửa lần nữa", "Từ nối trước mệnh lệnh sau cho biết việc tiếp theo.", ["🧽","🚪"]],
    hint: "Con tưởng tượng mình đã mở sách xong.",
    ask: ["First, pick up your book. There’s one more job.", "Hỏi Cú phải làm gì tiếp.", "What do I do next?", "Việc đầu đã rõ, con hỏi việc sau."],
    verify: ["Then clean your desk.", "Clean the desk second.", "Clean the desk first.", "Nói đúng việc thứ hai.", "Clean my desk.", "Con đã cầm sách lên rồi mới làm việc này."],
    later: [
      ["First wash your hands. Then sit down. What comes second?", "Con nói việc làm sau khi rửa tay.", "Sit down.", "Chỉ cần nhắc lại lệnh cuối."],
      ["Put the crayons away. Then close the box. What’s the last step?", "Nhắc việc cuối cùng khi dọn bút màu.", "Close the box.", "Bút đã nằm trong hộp, còn phải làm gì nữa?"]
    ]
  },
  { // 4. Nhờ bạn giúp
    meaning: ["the pencils", "Con cần nhặt gì?", "Bút chì", "Bút mực", "Con tìm loại bút có thể tẩy nét.", ["✏️","🖊️"]],
    reason: ["Khi nhờ bạn, con muốn bạn làm gì với bút?", "Nhặt lên", "Thả xuống", "Con giả vờ cúi xuống và nhặt lên.", ["⬆️","⬇️"]],
    hint: "Giữ lời nhờ, đổi tên vật rơi.",
    ask: ["Some things fell off my desk.", "Hỏi Cú cần con nhặt thứ gì.", "What should I pick up?", "Con biết việc phải làm nhưng chưa biết đồ nào."],
    verify: ["Two pens fell.", "Pick up the pens.", "Pick up the books.", "Nhắc đúng món cần nhặt.", "The two pens.", "Nghe tên món ngay sau số hai."],
    later: [
      ["A bag is on the chair. You need help to move it.", "Con nhờ bạn di chuyển chiếc cặp.", "Can you move the bag?", "Nói lời nhờ rồi thêm việc và tên cặp."],
      ["Your friend is near the window. You want it open.", "Con nhờ bạn mở cửa sổ.", "Can you open the window?", "Con cần bạn làm gì với cửa sổ?"]
    ]
  },
  { // 5. Ai thích gì
    meaning: ["drawing", "May thích làm gì?", "Vẽ", "Nhảy múa", "Hoạt động này cần giấy và màu.", ["🎨","💃"]],
    reason: ["Đã biết May vẽ. Ai thích nhảy múa?", "Tom", "May", "Bạn thứ hai đi cùng hoạt động nhảy múa."],
    hint: "Con chỉ nghe việc đi sau tên May.",
    ask: ["I’m Kim. I want to join a club.", "Con hỏi Kim thích làm gì.", "What do you like doing?", "Con đang hỏi trực tiếp bạn mới nhé."],
    verify: ["I like painting.", "The art club is a good choice for me.", "I don’t like painting.", "Con nói sở thích của Kim.", "Kim likes painting.", "Câu lạc bộ nào có cọ và màu?"],
    later: [
      ["Jo likes reading. Sam likes drawing. Tell me about Sam.", "Chỉ nói sở thích của Sam.", "Sam likes drawing.", "Gọi đúng tên ở câu thứ hai nhé."],
      ["Mai likes singing. Ben likes swimming. What does Mai like?", "Nói sở thích của Mai.", "Mai likes singing.", "Nhớ giữ hoạt động đi ngay sau tên Mai."]
    ]
  },
  { // 6. Câu lạc bộ đôi bạn
    meaning: ["music", "Bạn thích gì?", "Âm nhạc", "Vẽ tranh", "Đây là thứ có thể nghe và hát theo.", ["🎵","🎨"]],
    reason: ["Bạn từ chối vẽ và thích nhạc. Con rủ bạn làm gì?", "Hát cùng", "Vẽ cùng", "Hát là một cách chơi với âm nhạc.", ["🎤","🎨"]],
    hint: "Bỏ hoạt động bị từ chối, nghe hoạt động ở cuối.",
    ask: ["I’m free after class. Let’s find a game.", "Con hỏi xem Cú thích chơi bóng không.", "Do you like football?", "Con hỏi Cú có thích môn dùng quả bóng không."],
    verify: ["Yes, I love football.", "Let’s play football.", "I don’t like football.", "Con rủ Cú chơi môn vừa nói.", "Let’s play football!", "Cú vừa trả lời có, con mời Cú cùng chơi."],
    later: [
      ["I like books, but I don’t like running. Invite me to do something I like.", "Con rủ bạn làm điều bạn thích.", "Let’s read a book!", "Con có thể làm gì với một quyển sách?"],
      ["I like drawing animals. Can we do that together?", "Con rủ bạn cùng vẽ.", "Let’s draw animals!", "Nhắc hoạt động rồi thêm con vật vào lời rủ."]
    ]
  },
  { // 7. Cửa hàng trái cây
    meaning: ["Two bananas", "Bạn xin mấy quả chuối?", "Hai", "Một", "Từ ở đầu cho biết số chuối.", ["🍌🍌","🍌"]],
    reason: ["Giỏ đã có hai quả chuối. Con thêm mấy quả táo?", "Một", "Hai", "Nghe con số trước tên táo ở cuối đơn.", ["🍎","🍎🍎"]],
    hint: "Hai con số đã đổi chỗ, con ghép lại với từng quả.",
    ask: ["My first item is one pear. I need apples too.", "Hỏi Cú muốn mấy quả táo.", "How many apples?", "Một là số lê. Táo thì chưa biết."],
    verify: ["Three apples, please.", "One pear and three apples.", "Three pears and one apple.", "Nhắc lại đúng cả đơn.", "One pear and three apples.", "Đếm lê trước rồi đếm táo riêng."],
    later: [
      ["Two oranges and three pears, please. Read that back.", "Nhắc lại số cam và số lê.", "Two oranges and three pears.", "Số đứng ngay trước tên mỗi loại quả."],
      ["I need one apple, two bananas and no grapes.", "Con chỉ nhắc những quả khách mua và số lượng.", "One apple and two bananas.", "Nghe từ phủ định để bỏ món khách không lấy."]
    ]
  },
  { // 8. Khách đổi ý
    meaning: ["no apples", "Quả nào đã hết?", "Táo", "Lê", "Từ đầu cho biết loại quả này không còn.", ["🍎","🍐"]],
    reason: ["Trong hai món này con còn mua được gì?", "Chuối", "Táo", "Sau lời xin lỗi, Cú kể hai món vẫn còn.", ["🍌","🍎"]],
    hint: "Con nghe loại còn bán ở câu thứ hai.",
    ask: ["Our little fruit shop is nearly empty.", "Hỏi Cú còn lê không.", "Do you have any pears?", "Hỏi về loại quả con muốn mua trước."],
    verify: ["No pears. We have bananas.", "You can buy bananas.", "You can buy pears.", "Con gọi hai quả còn bán.", "Two bananas, please.", "Tên quả còn nằm trong câu thứ hai."],
    later: [
      ["Sorry, no bananas today. We have pears. You need four.", "Con mua bốn quả mà quầy còn bán.", "Four pears, please.", "Giữ số bốn, đổi sang loại quả còn hàng."],
      ["We have oranges and apples, but no grapes. Buy two of one kind.", "Con chọn một loại còn bán và gọi hai quả.", "Two oranges, please.", "Chọn một trong hai loại ở đầu lời người bán."]
    ]
  },
  { // 9. Tìm áo thất lạc
    meaning: ["green", "Áo khoác màu gì?", "Xanh lá", "Xanh dương", "Nghe màu ở cuối câu đầu.", ["🟢","🔵"]],
    reason: ["Cả hai áo đều xanh lá. Con cần chọn áo có mấy túi?", "Hai túi", "Một túi", "Con đếm số túi trong câu thứ hai.", ["🟢②","🟢①"]],
    hint: "Con có thể chọn màu hoặc đếm túi.",
    ask: ["We found two yellow jackets. One has a pocket, one has two.", "Con hỏi áo của Cú có mấy túi.", "How many pockets does yours have?", "Hai áo giống màu nên con hỏi số túi."],
    verify: ["Mine has one pocket.", "It’s the one with one pocket.", "It’s the one with two pockets.", "Chỉ áo đúng bằng số túi.", "It has one pocket.", "Con giơ đúng số ngón tay theo câu đầu."],
    later: [
      ["My bag is purple. It has two stars. How can we spot it?", "Con nói một dấu hiệu để tìm túi.", "It has two stars.", "Chọn màu túi hoặc số ngôi sao."],
      ["Both hats are red. Mine has a blue ribbon.", "Nói dấu hiệu giúp tìm đúng mũ.", "It has a blue ribbon.", "Màu mũ giống nhau, con nhìn thứ buộc trên mũ."]
    ]
  },
  { // 10. Quầy đồ thất lạc
    meaning: ["blue", "Cặp của bạn màu gì?", "Xanh dương", "Xanh lá", "Từ cuối cùng cho biết màu.", ["🔵🎒","🟢🎒"]],
    reason: ["Con thấy một chiếc cặp xanh giống lời tả. Con làm gì trước khi đưa?", "Hỏi có phải của bạn không", "Cho rằng chắc chắn là của bạn", "Nhiều người có cặp giống màu. Con hỏi để chắc hơn."],
    hint: "Cùng màu chưa chắc cùng chủ, con hỏi lại nhé.",
    ask: ["There’s a green bag by my chair.", "Hỏi xem đó có phải cặp của Cú không.", "Is this your bag?", "Con nói tên đồ vật và hỏi có phải của bạn."],
    verify: ["No, it’s Mai’s.", "Give it to Mai.", "Give it to me.", "Nói tên người có cặp.", "It’s Mai’s bag.", "Cú từ chối nhận và nhắc tên chủ cặp."],
    later: [
      ["Ben lost a yellow pencil. You found one. Ask Ben about it.", "Hỏi Ben xem bút chì này có phải của bạn không.", "Ben, is this your pencil?", "Con gọi bạn rồi kiểm tra chủ của chiếc bút."],
      ["The scarf is blue like Jo’s. Check before giving it back.", "Hỏi Jo về chiếc khăn con tìm được.", "Is this your scarf, Jo?", "Con chưa biết chiếc khăn thuộc về ai, hãy hỏi trực tiếp."]
    ]
  },
  { // 11. Chân dung con vật
    meaning: ["long ears", "Đặc điểm nào vừa được nhắc?", "Tai dài", "Tai nhỏ", "Con nhìn tai thỏ vươn lên cao.", ["🐰","🐱"]],
    reason: ["Tai dài rồi. Đuôi của bạn này thế nào?", "Ngắn", "Dài", "Con nghe tính từ ngay trước từ chỉ đuôi."],
    hint: "Chọn một bộ phận và nói dài hay nhỏ.",
    ask: ["Let’s draw a rabbit. I can see its tail in a photo.", "Con hỏi Cú đuôi thỏ dài hay ngắn.", "Is its tail long or short?", "Hỏi về đuôi, con cho Cú hai cách chọn."],
    verify: ["It’s short.", "Draw a short tail.", "Draw a long tail.", "Tả lại đuôi cho Cú vẽ.", "It has a short tail.", "Con nghe độ dài ở câu đầu."],
    later: [
      ["An elephant has big ears and a long trunk. Tell me about its ears.", "Nói đặc điểm của tai voi.", "It has big ears.", "Con tìm tính từ đi cùng tai."],
      ["The puppy has a black nose and a short tail. Tell me about its nose.", "Con tả mũi của cún.", "It has a black nose.", "Màu nằm trước tên bộ phận con cần."]
    ]
  },
  { // 12. Đố bạn trong chuồng
    meaning: ["green", "Con vật có màu gì?", "Xanh lá", "Vàng", "Con chọn màu giống chiếc lá.", ["🟢","🟡"]],
    reason: ["Bạn nhỏ di chuyển vào ao bằng cách nào?", "Nhảy", "Bay", "Câu sau cho biết động tác của bạn ấy.", ["🦘","🐦"]],
    hint: "Con không cần đoán tên, chỉ nói màu và động tác.",
    ask: ["My mystery animal is small and brown.", "Hỏi xem con vật làm được gì.", "What can it do?", "Cú đã cho biết màu, giờ mình hỏi động tác."],
    verify: ["It can climb trees.", "It’s brown and it can climb.", "It’s green and it can swim.", "Con ghép màu với khả năng vừa biết.", "It’s brown. It can climb trees.", "Con tìm màu ở lời đầu, việc làm ở lời sau."],
    later: [
      ["A little bird is blue. It can sing. Give two clues without its name.", "Con giấu tên, chỉ nói màu và khả năng của chim.", "It’s blue. It can sing.", "Màu đi với câu tả, tiếng hót đi với việc làm được."],
      ["My animal is white. It hops across the garden. Can you give both clues?", "Nhắc lại màu và cách di chuyển.", "It’s white. It can hop.", "Câu một cho màu, câu hai cho động tác."]
    ]
  },
  { // 13. Bản đồ phòng ngủ
    meaning: ["next to the bed", "Cụm vừa nghe nói đến đồ vật nào?", "Giường", "Ghế", "Con nghe tên đồ ở cuối cụm.", ["🛏️","🪑"]],
    reason: ["Món nào ở bên cạnh giường?", "Đèn", "Sách", "Con ghép đèn với giường, sách với ghế.", ["💡","📘"]],
    hint: "Con chỉ nghe câu có tên chiếc đèn.",
    ask: ["My room has a desk and a bed. I’ve just found my book.", "Con hỏi Cú quyển sách ở đâu.", "Where’s the book?", "Con hỏi vị trí của thứ mình muốn đọc."],
    verify: ["It’s under the desk.", "Look below the desk.", "Look on the bed.", "Nói lại chỗ tìm sách.", "It’s under the desk.", "Cú vừa tìm ở phía dưới đồ vật nào?"],
    later: [
      ["A doll is on the shelf. A ball is under the bed. Where is the doll?", "Chỉ chỗ búp bê cho bạn.", "On the shelf.", "Chọn câu có búp bê thôi nhé."],
      ["The clock is by the door. The lamp is next to the chair. Find the lamp.", "Con nói chỗ đèn ở phòng mới.", "It’s next to the chair.", "Đèn nằm cạnh một món đồ để ngồi."]
    ]
  },
  { // 14. Tìm kho báu ở nhà
    meaning: ["the door", "Con nghe tên vật nào?", "Cửa ra vào", "Giường", "Con nghe tên đồ vật đứng bên cạnh kho báu.", ["🚪","🛏️"]],
    reason: ["Kho báu có nằm dưới giường như câu hỏi đầu không?", "Không, nó ở cạnh cửa", "Có, nó dưới giường", "Câu trả lời đầu tiên bác bỏ nơi vừa đoán."],
    hint: "Con bỏ nơi đã bị từ chối nhé.",
    ask: ["There’s a star hidden in the room.", "Con hỏi ngôi sao có ở dưới ghế không.", "Is it under the chair?", "Con đoán một chỗ rồi hỏi lại Cú nhé."],
    verify: ["No, it’s by the window.", "Look next to the window.", "Look under the chair.", "Chỉ chỗ thật của ngôi sao.", "It’s by the window.", "Con nghe chỗ mới sau lời từ chối."],
    later: [
      ["Is the coin in the bag? No, it’s under the rug.", "Con báo chỗ đồng xu.", "It’s under the rug.", "Chiếc cặp chỉ là nơi bạn đoán."],
      ["Is the key on the bed? No, it’s behind the door.", "Nói chỗ bạn cần tìm chìa khóa.", "Behind the door.", "Lắng nghe vị trí ở câu sau cùng."]
    ]
  },
  { // 15. Đi một đoạn phố
    meaning: ["Turn left", "Bạn rẽ hướng nào?", "Trái", "Phải", "Con chỉ theo mũi tên sang bên trái.", ["⬅️","➡️"]],
    reason: ["Chưa đến cây. Con đi thế nào trước?", "Đi thẳng", "Rẽ ngay", "Con đi thẳng tới mốc rồi mới rẽ.", ["⬆️","⬅️"]],
    hint: "Đường đầu vẫn thẳng, chỉ hướng rẽ thay đổi.",
    ask: ["Walk straight to the school. There’s a turn there.", "Con hỏi đến trường thì rẽ hướng nào.", "Which way do I turn?", "Mốc rẽ có rồi, con hỏi bên nào nhé."],
    verify: ["Turn right at the school.", "Go straight, then right.", "Go straight, then left.", "Nhắc lại hai lệnh cho bạn.", "Go straight. Turn right at the school.", "Ghép hướng đi ban đầu với lệnh mới nghe."],
    later: [
      ["Go straight to the park. Turn left there. Guide the puppet.", "Con chỉ đường cho rối và nhắc mốc công viên.", "Go straight to the park. Turn left.", "Con nói đường đi, nơi đến rồi hướng rẽ."],
      ["Walk to the shop. Turn right at the shop. Give both steps.", "Con nhắc hai bước đến chỗ bạn.", "Walk to the shop. Turn right.", "Đến cửa hàng rồi mới đổi hướng nhé."]
    ]
  },
  { // 16. Đưa thư
    meaning: ["turn right", "Đến chỗ rẽ, bạn đi hướng nào?", "Phải", "Trái", "Con đưa ngón tay theo mũi tên bên phải.", ["➡️","⬅️"]],
    reason: ["Bạn phải đi tới đâu rồi mới rẽ?", "Cửa hàng", "Trường học", "Câu đầu cho mốc, câu sau cho bên phải.", ["🏪","🏫"]],
    hint: "Đích đầu là cây cầu, hướng rẽ nằm cuối.",
    ask: ["Go straight and turn left at a building.", "Con hỏi phải rẽ ở tòa nhà nào.", "Where do I turn left?", "Đã biết bên rẽ, con hỏi địa điểm."],
    verify: ["At the library.", "Turn left at the library.", "Turn left at the shop.", "Chỉ lại nơi rẽ và hướng rẽ.", "Turn left at the library.", "Giữ hướng ban đầu, thêm tên nơi có sách."],
    later: [
      ["Go straight to the farm. Turn right to reach the gate.", "Con hướng dẫn rối tới cổng bằng hai lệnh.", "Go straight to the farm. Turn right.", "Con nêu trang trại trước khi rẽ."],
      ["Walk straight to the park. Turn left, not right.", "Con chỉ đường và chọn hướng đúng.", "Walk straight to the park. Turn left.", "Hướng đứng sau từ phủ định là hướng cần bỏ."]
    ]
  },
  { // 17. Túi đồ ngày mưa
    meaning: ["rainy", "Con nghe kiểu thời tiết nào?", "Mưa", "Nắng", "Có nước từ trên trời rơi xuống.", ["🌧️","☀️"]],
    reason: ["Trời còn có gió. Mặc gì để khỏi ướt?", "Áo mưa", "Kính râm", "Con cần đồ che được cả người khỏi mưa.", ["🧥","🕶️"]],
    hint: "Chọn món đội lên đầu khi nắng.",
    ask: ["I’m going outside. Can you help me choose clothes?", "Con hỏi Cú ngoài trời thế nào.", "What’s the weather like?", "Biết thời tiết rồi mình mới chọn áo."],
    verify: ["It’s cold and snowy.", "I need a warm coat.", "I only need a sun hat.", "Con chọn một món giữ ấm cho Cú.", "A warm coat.", "Con nghĩ tới cảm giác lạnh khi có tuyết."],
    later: [
      ["The sun is bright. Your eyes need shade. What will you wear?", "Con nói món giúp che nắng cho mắt.", "My sunglasses.", "Con cần món đeo lên mặt."],
      ["There are puddles on the path. Keep your feet dry.", "Con chọn đồ đi ở chân để tránh ướt.", "My boots.", "Con cần thứ cao hơn giày vải."]
    ]
  },
  { // 18. Dự báo hai ngày
    meaning: ["Tomorrow it will rain", "Ngày mai thời tiết ra sao?", "Mưa", "Nắng", "Câu có từ chỉ ngày mai nói về mưa.", ["🌧️","☀️"]],
    reason: ["Con kể từ hôm nay đến ngày mai. Thứ tự nào đúng?", "Nắng rồi mưa", "Mưa rồi nắng", "Con đặt hôm nay trước, ngày mai sau.", ["☀️🌧️","🌧️☀️"]],
    hint: "Hai kiểu thời tiết đã đổi ngày cho nhau.",
    ask: ["It’s windy today. I know tomorrow’s weather too.", "Hỏi Cú thời tiết ngày mai.", "What will the weather be like tomorrow?", "Chỉ còn thiếu ngày sau hôm nay."],
    verify: ["It will be sunny.", "Wind today, sun tomorrow.", "Sun today, wind tomorrow.", "Nói lại cả hai ngày theo đúng thứ tự.", "It’s windy today and sunny tomorrow.", "Đặt gió vào ngày đầu rồi thêm ngày Cú vừa báo."],
    later: [
      ["Today we have snow. Tomorrow we’ll have rain. Tell Mum.", "Báo cho mẹ thời tiết của hai ngày.", "It’s snowy today and rainy tomorrow.", "Tuyết và mưa rơi vào hai ngày khác nhau."],
      ["It’ll be windy tomorrow. Today the sun is out.", "Sắp lại lời dự báo từ hôm nay đến ngày mai.", "It’s sunny today and windy tomorrow.", "Con nghe ngày mai trước, nhưng kể ngày hôm nay trước nhé."]
    ]
  },
  { // 19. Lịch tập của Ben
    meaning: ["swim", "Ben tập môn gì vào thứ Hai?", "Bơi", "Chơi bóng", "Con tìm hoạt động ở dưới nước.", ["🏊","⚽"]],
    reason: ["Ben chơi bóng vào thứ Sáu. Vậy thứ Hai bạn làm gì?", "Bơi", "Chơi bóng", "Con nghe lại việc gắn với thứ Hai ở câu đầu."],
    hint: "Tìm ngày đi ngay sau hoạt động bơi.",
    ask: ["Ben plays a game on Saturday.", "Hỏi Cú Ben chơi gì hôm đó.", "What does Ben play on Saturday?", "Con biết ngày, chỉ cần hỏi môn chơi."],
    verify: ["He plays tennis.", "Tennis is on Saturday.", "Tennis is on Monday.", "Con nhắc lại môn chơi và ngày.", "Ben plays tennis on Saturday.", "Ghép tên môn vừa nghe với ngày biết từ đầu."],
    later: [
      ["Mai runs on Tuesday. She swims on Sunday. When does she run?", "Nói cả hoạt động chạy và ngày Mai chạy.", "She runs on Tuesday.", "Chọn ngày ở cùng câu với động tác chạy."],
      ["Leo plays ball on Thursday and reads on Friday. What does he do on Friday?", "Nói lịch thứ Sáu của Leo.", "He reads on Friday.", "Con ghép ngày thứ hai được nhắc với việc làm ngay trước đó."]
    ]
  },
  { // 20. Hẹn giờ ra sân
    meaning: ["I’m busy", "Thứ Ba bạn bận hay rảnh?", "Bận", "Rảnh", "Bạn đang có việc nên chưa chơi được.", ["📚","⚽"]],
    reason: ["Bạn từ chối thứ Ba. Ngày nào bạn có thể chơi?", "Thứ Sáu", "Thứ Ba", "Con nghe tên ngày sau khi bạn nói mình rảnh."],
    hint: "Ngày cuối tuần nào con không bận?",
    ask: ["I’d like to play, but I’m busy on Monday.", "Hỏi Cú ngày nào rảnh.", "When are you free?", "Con cần tìm một ngày ngoài thứ Hai."],
    verify: ["I’m free on Wednesday.", "Let’s play on Wednesday.", "Let’s play on Monday.", "Hẹn chơi vào ngày rảnh.", "How about Wednesday?", "Cú đã đổi ngày từ thứ Hai sang ngày nào?"],
    later: [
      ["You have music on Monday and nothing on Thursday. Play on Monday?", "Con từ chối lịch trùng giờ nhạc và hẹn ngày khác.", "Sorry, I can’t. How about Thursday?", "Ngày nào không có lịch học nhạc?"],
      ["You’re busy on Saturday but free on Tuesday. Meet on Saturday?", "Con trả lời bạn và đề nghị lịch hợp hơn.", "No. Let’s meet on Tuesday.", "Giữ ngày rảnh cho lời đề nghị."]
    ]
  },
  { // 21. Vali đi biển
    meaning: ["Leave the boots", "Món nào cần để lại?", "Ủng", "Mũ", "Con nghe lệnh để lại trước tên đôi ủng.", ["🥾","🧢"]],
    reason: ["Không mang ủng. Ngoài chiếc mũ, con xếp thêm gì?", "Khăn tắm", "Ủng", "Câu đầu cho biết đủ hai món cần xếp.", ["🧣","🥾"]],
    hint: "Món phải để ở nhà nằm ở câu cuối.",
    ask: ["I’ve packed my hat. One thing is missing.", "Hỏi Cú còn thiếu gì.", "What’s missing?", "Mũ có rồi, hỏi về món chưa có nhé."],
    verify: ["I need a towel.", "I’ll pack a towel too.", "I’ll leave the towel at home.", "Con nói thêm món cần mang cùng mũ.", "A towel too.", "Con nghe xem Cú cần món nào để lau khô."],
    later: [
      ["Take a book and a pencil to class. Leave the ball here.", "Con nhắc hai đồ cần mang vào lớp.", "A book and a pencil.", "Bóng ở lại. Hai món nào dùng trong lớp?"],
      ["Bring water and a cap on the walk. Leave your toys.", "Con nhắc hai món cần cho buổi đi bộ.", "Water and a cap.", "Có một thứ để uống và một thứ để đội."]
    ]
  },
  { // 22. Quên đồ khi đi chơi
    meaning: ["forgot the hat", "Nhóm quên món nào?", "Mũ", "Khăn", "Con nghe tên món ở cuối câu.", ["🧢","🧣"]],
    reason: ["Nhóm đã có gì nên không phải xin thêm?", "Khăn", "Mũ", "Câu mở đầu kể thứ đã có trong túi.", ["🧣","🧢"]],
    hint: "Thứ cần xin ở sau từ nối hai ý trái nhau.",
    ask: ["I packed a bottle. I may have forgotten something.", "Hỏi Cú đã mang mũ chưa.", "Did you pack a hat?", "Con hỏi xem mũ đã ở trong túi chưa."],
    verify: ["No. I left it at home.", "I need a hat.", "I have my hat with me.", "Con nhờ bạn mang mũ giúp.", "Bring a hat, please.", "Cú để mũ ở nhà, vậy có cần thêm mũ không?"],
    later: [
      ["We brought the pencils but forgot the paper. Ask Jo for help.", "Con xin Jo món còn thiếu.", "Some paper, please, Jo.", "Có bút rồi, con cần gì để viết lên?"],
      ["We have bread but no water. Ask the shopkeeper.", "Con xin món còn thiếu cho chuyến đi.", "Water, please.", "Bánh đã có, còn thiếu thứ gì để uống?"]
    ]
  },
  { // 23. Đường qua rừng
    meaning: ["the fox", "Con cần tìm bạn nào?", "Cáo", "Thỏ", "Con nghe tên bạn ở cuối lời dặn.", ["🦊","🐰"]],
    reason: ["Trước khi tìm cáo, con phải làm gì?", "Qua cầu", "Tìm cáo ngay", "Từ đầu tiên báo việc cần làm trước.", ["🌉","🦊"]],
    hint: "Lần này con gặp bạn gấu trước khi qua cầu.",
    ask: ["First, walk to the river. I know the next step.", "Hỏi Cú tiếp theo phải làm gì.", "What comes next?", "Đã tới sông rồi, con hỏi bước kế."],
    verify: ["Then find the rabbit.", "River first, rabbit next.", "Rabbit first, river next.", "Con kể lại hai bước.", "Go to the river. Then find the rabbit.", "Ghép bước đi tới sông với bạn cần tìm."],
    later: [
      ["Open the gate first. Then follow the fox. Tell me the plan.", "Kể hai việc theo thứ tự.", "Open the gate. Then follow the fox.", "Phải mở lối đi trước khi bước theo bạn."],
      ["First pick up the map. Then find the bridge.", "Con kể lại hành trình của rối.", "Pick up the map. Then find the bridge.", "Con mang theo gì trước khi đi tìm cầu?"]
    ]
  },
  { // 24. Chọn phép thuật
    meaning: ["a bridge", "Con nghe tên thứ gì bắc qua sông?", "Cây cầu", "Thuyền", "Cây cầu nối bờ này với bờ kia.", ["🌉","⛵"]],
    reason: ["Sông rộng. Rối đề nghị làm gì để qua sông?", "Làm cầu", "Xây lâu đài", "Nghe lời rủ làm thứ nối hai bờ.", ["🌉","🏰"]],
    hint: "Con nhìn xem còn phương tiện nào trên nước.",
    ask: ["Our toy animals need to cross. I see something on the water.", "Hỏi Cú có thấy thuyền không.", "Is there a boat?", "Con hỏi có phương tiện nổi trên nước không."],
    verify: ["Yes, there’s a toy boat.", "Let’s use the boat.", "There’s no boat.", "Con đề nghị cách đưa thú đồ chơi qua.", "Let’s use the boat!", "Cú nói có hay không có thuyền?"],
    later: [
      ["A toy car needs to cross a gap. You have blocks to build a bridge.", "Rủ bạn làm lối cho xe đồ chơi.", "Let’s build a bridge!", "Mình xếp các khối để nối hai bên thế nào?"],
      ["The dolls need to cross a toy lake. There’s a little raft.", "Con đề nghị cách đưa búp bê qua hồ đồ chơi.", "Let’s use the raft!", "Tên thứ có thể nổi nằm ở cuối đề."]
    ]
  }
]);
