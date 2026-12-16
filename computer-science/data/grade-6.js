window.courses[6] = {
  "stageExamples": [
    ["Dòng Python này làm việc gì?",
      "print(\"Vé\")", "Hiện chữ", "print đưa chữ Vé ra màn hình.",
      "gia = 15", "Gán giá trị", "Dấu bằng đặt số 15 vào biến gia. Chưa có lệnh in."],
    ["Biến ve đang bằng 8. Màn hình hiện gì?",
      "print(ve)", "8", "Không có dấu nháy, Python tra giá trị của biến.",
      "print(\"ve\")", "ve", "Dấu nháy giữ nguyên hai chữ v và e."],
    ["Với input(), chương trình nhận kiểu gì?",
      "Người dùng gõ 14.", "Chuỗi", "Các ký tự 1 và 4 đi vào dưới dạng chữ số trong chuỗi.",
      "Người dùng gõ mười bốn.", "Chuỗi", "Nội dung gõ khác đi, input vẫn trả về chuỗi.", "Số nguyên"],
    ["int có đổi được chuỗi này thành số nguyên không?",
      "int(\"09\")", "Được số 9", "Hai chữ số tạo thành một số nguyên, số 0 đầu không đổi giá trị.",
      "int(\"9a\")", "Báo lỗi", "Chữ a nằm trong chuỗi nên không thể đọc cả chuỗi thành số nguyên."],
    ["Kết quả của dấu cộng là gì?",
      "\"4\" + \"2\" dưới dạng hai chuỗi.", "42", "Cộng hai chuỗi nối ký tự theo đúng thứ tự.",
      "4 + 2 dưới dạng hai số.", "6", "Cộng số tạo tổng. Xem kiểu dữ liệu trước khi đoán kết quả."],

    ["Một vé giá 30 nghìn. Khách trả bao nhiêu?",
      "Khách được giảm một nửa.", "15 nghìn", "Chia 30 cho 2 được 15.",
      "Khách trả nguyên giá.", "30 nghìn", "Không có khoản giảm, giữ nguyên giá gốc."],
    ["Lệnh in gia_goc lấy giá ở đâu?",
      "gia_goc = 35000, gia_ban = 20000", "35.000 đồng", "Tên biến cần đọc là gia_goc, dù có biến khác đứng cạnh.",
      "gia_goc = 45000, gia_ban = 20000", "45.000 đồng", "Giá bán vẫn vậy, biến được in đã đổi."],
    ["Vé 40 nghìn giảm theo tỷ lệ. Còn trả bao nhiêu?",
      "Giảm 25%.", "30 nghìn", "Một phần tư của 40 là 10. Lấy 40 trừ 10.",
      "Giảm 50%.", "20 nghìn", "Giảm một nửa thì giữ lại một nửa."],
    ["Ba vé 10 nghìn, một vé 20 nghìn. Tổng máy in có khớp không?",
      "Máy in 50 nghìn.", "Khớp", "Ba lần 10 cộng 20 bằng 50.",
      "Máy in 60 nghìn.", "Lệch 10 nghìn", "Giá từng vé giữ nguyên. So 60 với tổng tính tay là 50."],
    ["Python tính được bao nhiêu nghìn?",
      "2 * (20 + 5)", "50", "Dấu ngoặc gộp 20 và 5 rồi nhân đôi.",
      "2 * 20 + 5", "45", "Phép nhân thực hiện trước nên chỉ cộng 5 một lần."],

    ["Dưới 6 miễn phí, từ 6 đến 11 nửa giá. Khách ở nhóm nào?",
      "Khách 5 tuổi.", "Miễn phí", "5 nằm bên trái mốc 6 trên trục tuổi.",
      "Khách 6 tuổi.", "Nửa giá", "Đúng mốc 6 đã ra khỏi nhóm dưới 6."],
    ["Nếu tuổi dưới 12 thì in “Nửa”, còn lại in “Đủ”. Máy in gì?",
      "tuoi = 11", "Nửa", "11 nhỏ hơn 12 nên nhánh if chạy.",
      "tuoi = 12", "Đủ", "12 không nhỏ hơn chính nó, nhánh else chạy."],
    ["Đã qua bước kiểm tra dưới 6. Tiếp theo xét dưới 12. Giá nào đúng?",
      "Khách 10 tuổi.", "20.000 đồng", "10 không dưới 6 nhưng dưới 12 nên nhận nửa giá.",
      "Khách 13 tuổi.", "40.000 đồng", "13 đi qua cả hai phép thử và nhận nguyên giá."],
    ["So sánh tuoi <= 11. Điều kiện đúng không?",
      "tuoi = 11", "Đúng", "Dấu bằng trong <= nhận cả 11.",
      "tuoi = 12", "Sai", "12 lớn hơn giới hạn trên là 11."],
    ["Luật “dưới 6, từ 7 đến 11, từ 12 trở lên” đã xếp được khách chưa?",
      "Khách 6 tuổi.", "Bị bỏ sót", "6 không nhỏ hơn 6 và chưa đạt 7. Nối lại khoảng giữa từ 6.",
      "Khách 7 tuổi.", "Được xếp nhóm", "7 nằm ở đầu khoảng thứ hai. Đúng với 7 chưa chứng minh luật đã kín."],

    ["Vé theo tuổi 5, 8, 14 lần lượt giá 0, 20, 40 nghìn. Tổng đoàn là bao nhiêu?",
      "Đoàn gồm 5, 8, 14 tuổi.", "60 nghìn", "Cộng từng vé 0 + 20 + 40.",
      "Đoàn gồm 8, 8, 14 tuổi.", "80 nghìn", "Vé đầu tăng từ 0 lên 20. Hai vé còn lại giữ nguyên."],
    ["Vòng for duyệt mỗi phần tử một lần. Có mấy lượt?",
      "Danh sách [7, 7, 12].", "3 lượt", "Hai khách cùng tuổi vẫn là hai vị trí riêng.",
      "Danh sách [7, 12].", "2 lượt", "Bớt một phần tử thì bớt một lượt."],
    ["Tổng đang 40 nghìn. Sau lệnh tong += gia là bao nhiêu?",
      "gia = 20 nghìn", "60 nghìn", "Lấy tổng cũ cộng thêm 20.",
      "gia = 0 nghìn", "40 nghìn", "Vé miễn phí vẫn được xử lý, cộng 0 giữ nguyên tổng."],
    ["Hai vé 20 và 40 nghìn, lần lượt cộng vào tổng. Cuối cùng còn bao nhiêu?",
      "Đặt tổng về 0 một lần trước vòng lặp.", "60 nghìn", "Sau vé đầu còn 20 để cộng tiếp 40.",
      "Đặt tổng về 0 trước mỗi lần cộng.", "40 nghìn", "Lượt thứ hai xóa mất 20, chỉ còn tiền vé cuối."],
    ["Tổng khởi đầu bằng 0. Vòng lặp cộng giá vé chạy mấy lượt?",
      "Đoàn trống [].", "0 lượt", "Không có phần tử để vòng lặp đọc.",
      "Đoàn có một vé miễn phí [0].", "1 lượt", "Vẫn có một khách dù tổng cuối cùng cũng là 0."],

    ["Dòng cuối thông báo lỗi gợi ý xem điều gì?",
      "ValueError khi gọi int(\"ba\").", "Nội dung cần đổi sang số", "Chuỗi “ba” chưa phải cách ghi số bằng chữ số.",
      "NameError khi in biến chưa được gán.", "Tên biến", "Dò tên trong thông báo với tên đã gán ở phía trên."],
    ["Cả hai biến dùng để cộng số tiền. Biến nào còn là chuỗi?",
      "gia = \"20\", phi = 5", "gia", "Nhìn cặp dấu nháy quanh 20 trước khi thử cộng.",
      "gia = 20, phi = \"5\"", "phi", "Bây giờ số 5 được bọc trong dấu nháy."],
    ["Muốn tự gỡ lỗi, lời nhờ nào cho máy biết chỗ vướng?",
      "“Chương trình sai rồi.”", "Thiếu lần thử", "Máy chưa biết đầu vào nào gây ra điều bất ngờ.",
      "“Tuổi 6 in miễn phí, cần nửa giá. Gợi ý phép so cần xem.”", "Có tình huống cụ thể", "Đã nêu đầu vào, kết quả thật và điều mong đợi, vẫn để em tự sửa."],
    ["So hai luật “dưới 10” và “đến hết 10”. Tuổi này có phân biệt được hai luật không?",
      "Thử tuổi 9.", "Chưa phân biệt", "Cả 9 < 10 và 9 <= 10 đều đúng.",
      "Thử tuổi 10.", "Phân biệt được", "10 < 10 sai, còn 10 <= 10 đúng. Chỉ một lượt đã thấy khác biệt."],
    ["AI đoán chương trình chỉ lỗi khi đoàn có nhiều người. Lần thử có bác được không?",
      "Đoàn ba người có lỗi.", "Chưa bác được", "Lỗi ở nhóm đông vẫn phù hợp với giả thuyết. Thử thêm một người đi riêng.",
      "Đoàn một người cũng có lỗi.", "Bác được", "Một phản ví dụ đã đủ để loại từ “chỉ”. Ghi kết quả thật vào sổ."],

    ["Hóa đơn đã giúp kiểm tra từng vé chưa?",
      "Chỉ ghi tổng 60 nghìn cho hai người.", "Cần chi tiết", "Không thể biết mỗi người đã được áp giá nào.",
      "Ghi tuổi 9 trả 20 nghìn, tuổi 13 trả 40 nghìn, tổng 60 nghìn.", "Kiểm từng vé được", "So từng tuổi với bảng giá rồi mới cộng hai dòng."],
    ["Tuổi 6 đi qua nút quyết định nào?",
      "Nút hỏi “tuổi dưới 6?”.", "Nhánh sai", "6 < 6 là sai, em sang kiểm tra mức tiếp theo.",
      "Nút hỏi “tuổi dưới 12?”.", "Nhánh đúng", "6 < 12 là đúng. Đi theo nhánh trả nửa giá."],
    ["Hàm tính một vé theo bảng 0, 20, 40 nghìn. Hàm trả gì?",
      "Khách 4 tuổi.", "0 đồng", "Tuổi 4 nằm trong vùng miễn phí.",
      "Khách 9 tuổi.", "20.000 đồng", "Tuổi 9 ở giữa hai mốc 6 và 12."],
    ["Hai vé đầu giá 40 và 20 nghìn. Tổng lúc này là bao nhiêu?",
      "Sau khi cộng vé thứ nhất.", "40 nghìn", "Tổng mới có một vé.",
      "Sau khi cộng vé thứ hai.", "60 nghìn", "Giữ 40 nghìn đã có rồi cộng 20 nghìn tiếp theo."],
    ["Nên báo gì khi tuổi phải là số nguyên không âm?",
      "Danh sách không có ai.", "Tổng 0, không có khách", "Đoàn rỗng không có mục nào nhập sai.",
      "Danh sách có một người tuổi −1.", "Báo tuổi không hợp lệ", "Đã có dữ liệu nhưng giá trị nằm ngoài miền tuổi. Không tính như vé miễn phí."],

    ["Lời nhắc giúp người dùng sửa được ngay chưa?",
      "Nhập “tám”, màn hình báo “Sai”.", "Cần chỉ rõ cách sửa", "Người gõ chưa biết cần đổi điều gì.",
      "Nhập “tám”, màn hình báo “Gõ tuổi bằng chữ số, ví dụ 8”.", "Có cách sửa", "Mẫu 8 giúp người dùng thử lại đúng dạng."],
    ["Dùng lệnh gán tổng bằng vé hiện tại thay vì cộng. Kết quả có lộ lỗi không?",
      "Một vé 20 nghìn, máy in 20.", "Chưa lộ", "Chỉ một vé nên giá cuối cũng là tổng đúng.",
      "Hai vé 20 và 40 nghìn, máy in 40.", "Đã lộ", "Tổng đúng là 60. Lệnh gán đã bỏ mất tiền vé đầu."],
    ["Bộ thử đã có cả dữ liệu hợp lệ và sai chưa?",
      "Thử tuổi 5, 6 và 12.", "Thiếu tuổi sai", "Ba tuổi đều hợp lệ dù thuộc ba mức giá.",
      "Thử tuổi 5, 6, 12 và −2.", "Đủ hai loại", "Các tuổi đầu cần có giá, tuổi cuối cần lời nhắc sửa."],
    ["Dấu < và <= ở mốc 12 có làm đổi nhánh không?",
      "Thử tuổi 12.", "Có", "Bằng 12 chỉ thỏa điều kiện <= 12.",
      "Thử tuổi 13.", "Không", "Cả 13 < 12 và 13 <= 12 đều sai."],
  ],
  "practicePairs": {
    "1": [
      ["Khối “hiện chữ Vé sáng” tương ứng lệnh Python nào?","print(\"Vé sáng\")","input()","int(0)","print đưa dữ liệu ra màn hình; input đọc một dòng vào chương trình."],
      ["Muốn nhận một dòng chữ người dùng gõ vào thay cho khối hỏi, dùng gì?","input()","print(\"Vé sáng\")","int(0)","print đưa dữ liệu ra màn hình; input đọc một dòng vào chương trình."]
    ],
    "2": [
      ["print(\"A\", 4) in ra gì?","A 4","A4","4A","print ngăn hai đối số bằng khoảng trắng mặc định, còn phép cộng hai chuỗi ghép sát chúng."],
      ["print(\"A\" + \"4\") in ra gì?","A4","A 4","4A","print ngăn hai đối số bằng khoảng trắng mặc định, còn phép cộng hai chuỗi ghép sát chúng."]
    ],
    "3": [
      ["Gõ 015 cho input(). Giá trị nhận được trước khi đổi kiểu là gì?","Chuỗi \"015\"","Số nguyên 15","Số nguyên 150","input giữ ký tự, int chuyển chuỗi số sang giá trị nguyên."],
      ["Trong Python, int(\"015\") trả về giá trị nào?","Số nguyên 15","Chuỗi \"015\"","Số nguyên 150","input giữ ký tự, int chuyển chuỗi số sang giá trị nguyên."]
    ],
    "4": [
      ["int(\"004\") + 1 cho bao nhiêu?","5","6","42","Đổi chuỗi thành số trước, sau đó thực hiện phép toán."],
      ["int(\"008\") - 2 cho bao nhiêu?","6","5","42","Đổi chuỗi thành số trước, sau đó thực hiện phép toán."]
    ],
    "5": [
      ["age là chuỗi \"9\", cần so với số nguyên 12. Nên đổi biến nào?","Đổi age sang số nguyên","Đổi ngưỡng sang số nguyên","So hai chuỗi theo bảng chữ cái","So tuổi theo giá trị số đòi hỏi cả hai toán hạng đều là số."],
      ["Đã có age là số nguyên 9 nhưng ngưỡng do input đọc được là chuỗi \"12\". Nên sửa gì?","Đổi ngưỡng sang số nguyên","Đổi age sang số nguyên","So hai chuỗi theo bảng chữ cái","So tuổi theo giá trị số đòi hỏi cả hai toán hạng đều là số."]
    ],
    "6": [
      ["Một khách mua vé nguyên giá 35.000 đồng. Tiền của khách là bao nhiêu?","35.000 đồng","70.000 đồng","17.500 đồng","Nhân số vé nguyên giá với giá mỗi vé."],
      ["Hai khách đều mua vé nguyên giá 35.000 đồng. Tổng là bao nhiêu?","70.000 đồng","35.000 đồng","17.500 đồng","Nhân số vé nguyên giá với giá mỗi vé."]
    ],
    "7": [
      ["gia_goc = 50000. Biểu thức lấy đúng một nửa giá hiện tại là gì?","gia_goc / 2","gia_goc * 2","gia_goc - 2","Dùng tên biến để phép tính tự theo giá gốc khi giá thay đổi."],
      ["Biến gia_goc giữ giá một vé. Muốn tính tiền hai vé nguyên giá, dùng biểu thức nào?","gia_goc * 2","gia_goc / 2","gia_goc - 2","Dùng tên biến để phép tính tự theo giá gốc khi giá thay đổi."]
    ],
    "8": [
      ["Vé 60.000 đồng, giảm 50%. Khách trả bao nhiêu?","30.000 đồng","45.000 đồng","15.000 đồng","Tiền phải trả bằng giá gốc nhân phần trăm còn lại sau giảm."],
      ["Vé vẫn 60.000 đồng, giảm 25%. Khách trả bao nhiêu?","45.000 đồng","30.000 đồng","15.000 đồng","Tiền phải trả bằng giá gốc nhân phần trăm còn lại sau giảm."]
    ],
    "9": [
      ["Tính tay: một vé 0 và hai vé 15.000 đồng có tổng bao nhiêu?","30.000 đồng","40.000 đồng","25.000 đồng","Cộng từng giá vé độc lập rồi đối chiếu với kết quả chương trình."],
      ["Một vé 15.000 và một vé 25.000 đồng có tổng bao nhiêu?","40.000 đồng","30.000 đồng","25.000 đồng","Cộng từng giá vé độc lập rồi đối chiếu với kết quả chương trình."]
    ],
    "10": [
      ["a=8, b=4. (a+b)/2 cho giá trị nào?","6","10","12","Có ngoặc thì cộng trước; không có ngoặc thì chia trước."],
      ["a=8 và b=4. Biểu thức a+b/2 cho giá trị nào?","10","6","12","Có ngoặc thì cộng trước; không có ngoặc thì chia trước."]
    ],
    "11": [
      ["Các khoảng là dưới 5, từ 5 tới 9, từ 10 trở lên. Tuổi 5 vào đâu?","Từ 5 tới 9","Từ 10 trở lên","Dưới 5","Kiểm xem mỗi đầu mút có nằm trong khoảng hay không."],
      ["Có ba nhóm tuổi: dưới 5, từ 5 tới 9 và từ 10 trở lên. Tuổi 10 thuộc nhóm nào?","Từ 10 trở lên","Từ 5 tới 9","Dưới 5","Kiểm xem mỗi đầu mút có nằm trong khoảng hay không."]
    ],
    "12": [
      ["if tuoi < 8 thì in A, else in B. tuoi=7 in gì?","A","B","Cả A lẫn B","Điều kiện nhỏ hơn không bao gồm trường hợp bằng."],
      ["Nếu tuoi < 8 thì in A, còn lại in B. Khi tuoi=8, máy in gì?","B","A","Cả A lẫn B","Điều kiện nhỏ hơn không bao gồm trường hợp bằng."]
    ],
    "13": [
      ["Miễn phí dưới 4, giảm giá từ 4 đến dưới 10. Sau nhánh miễn phí, elif nào bắt nhóm giảm?","tuoi < 10","tuoi <= 10","tuoi < 4","Nhánh trước đã loại tuổi nhỏ; dấu bằng quyết định tuổi ở mép trên."],
      ["Thay quy định giảm đến hết 10 tuổi. Sau nhánh miễn phí, elif nào đúng?","tuoi <= 10","tuoi < 10","tuoi < 4","Nhánh trước đã loại tuổi nhỏ; dấu bằng quyết định tuổi ở mép trên."]
    ],
    "14": [
      ["Vé 30.000, dưới 10 tuổi nửa giá, từ 10 nguyên giá. Khách đúng 10 trả bao nhiêu?","30.000 đồng","15.000 đồng","0 đồng","Thử hai số nguyên sát nhau ở hai phía của ngưỡng."],
      ["Vé 30.000 đồng, khách dưới 10 tuổi trả nửa giá. Khách 9 tuổi trả bao nhiêu?","15.000 đồng","30.000 đồng","0 đồng","Thử hai số nguyên sát nhau ở hai phía của ngưỡng."]
    ],
    "15": [
      ["Hai nhánh n < 8 và n > 8 bỏ sót số nguyên nào?","8","11","0","Cả hai bất đẳng thức chặt đều bỏ trường hợp bằng ngưỡng."],
      ["Đổi ngưỡng thành n < 11 và n > 11. Bỏ sót số nào?","11","8","0","Cả hai bất đẳng thức chặt đều bỏ trường hợp bằng ngưỡng."]
    ],
    "16": [
      ["Ba vé 10, 20, 15 nghìn. Tổng bao nhiêu nghìn?","45","35","30","Chỉ thay số hạng của khách vừa đổi vé rồi cộng lại."],
      ["Ba khách lần lượt mua vé 10, 20 và 5 nghìn đồng. Tổng là bao nhiêu nghìn?","35","45","30","Chỉ thay số hạng của khách vừa đổi vé rồi cộng lại."]
    ],
    "17": [
      ["for x in [4, 9, 2]: giá trị đầu tiên của x là gì?","4","2","9","Vòng for lấy từng phần tử theo thứ tự trong danh sách."],
      ["Duyệt for x in [4, 9, 2]. Ở lượt cuối, x bằng bao nhiêu?","2","4","9","Vòng for lấy từng phần tử theo thứ tự trong danh sách."]
    ],
    "18": [
      ["tong=12, sau tong += 8 thì tổng là gì?","20","23","11","Phép += giữ phần đã tích lũy rồi cộng thêm giá trị mới."],
      ["tong đang bằng 20. Chạy tong += 3. Giá trị mới là gì?","23","20","11","Phép += giữ phần đã tích lũy rồi cộng thêm giá trị mới."]
    ],
    "19": [
      ["Trong mỗi vòng lại gán tong=0 trước khi cộng. Duyệt [3,7] xong còn gì?","7","10","3","Khởi tạo trong vòng xóa tổng cũ mỗi lượt."],
      ["Đặt tong=0 trước vòng lặp. Mỗi lượt cộng một số trong [3,7]. Tổng cuối là gì?","10","7","3","Khởi tạo trong vòng xóa tổng cũ mỗi lượt."]
    ],
    "20": [
      ["Danh sách rỗng, tong ban đầu là 0. Lệnh trong thân vòng chạy bao nhiêu lượt?","0","1","2","Không có khách khác với có một khách giá vé bằng 0."],
      ["Danh sách [0] chỉ có một vé miễn phí. Thân vòng chạy bao nhiêu lượt?","1","0","2","Không có khách khác với có một khách giá vé bằng 0."]
    ],
    "21": [
      ["int(\"bảy\") báo ValueError. Trước hết kiểm phần nào?","Nội dung chữ đưa vào int","Tên biến và nơi gán","Màu chữ màn hình","Loại lỗi và dòng được chỉ ra giúp chọn đúng dữ liệu cần xem."],
      ["Dòng dùng tên giaa chưa khai báo báo NameError. Kiểm phần nào?","Tên biến và nơi gán","Nội dung chữ đưa vào int","Màu chữ màn hình","Loại lỗi và dòng được chỉ ra giúp chọn đúng dữ liệu cần xem."]
    ],
    "22": [
      ["int(s) lỗi khi s là \"9x\". Giá trị nào cần xem ngay trước lệnh?","s","so_ve","Tên người bán","Xem toán hạng có thể trực tiếp gây ra lỗi được báo."],
      ["phep_chia = tong / so_ve báo chia cho 0. Biến nào kiểm trước?","so_ve","s","Tên người bán","Xem toán hạng có thể trực tiếp gây ra lỗi được báo."]
    ],
    "23": [
      ["Kết quả sai ở tuổi 8. Thông tin nào giúp AI gợi ý một bước kiểm?","Tuổi 8, giá mong đợi và giá thực tế","Chạy lại tuổi 8 và ghi nhánh được chọn","Thay toàn bộ mã ngay","Đưa bằng chứng khi xin gợi ý rồi kiểm từng giả thuyết bằng lần chạy."],
      ["Ca tuổi 8 cho giá sai. AI đoán chương trình đã chọn nhầm nhánh. Thử thế nào để kiểm?","Chạy lại tuổi 8 và ghi nhánh được chọn","Tuổi 8, giá mong đợi và giá thực tế","Thay toàn bộ mã ngay","Đưa bằng chứng khi xin gợi ý rồi kiểm từng giả thuyết bằng lần chạy."]
    ],
    "24": [
      ["Nghi cách xử lý sai chỉ khi tuổi đúng 4. Ca thử nào nhắm vào giả thuyết?","Tuổi 4","Danh sách không có khách","Danh sách một khách 9 tuổi","Chọn đầu vào mà các giả thuyết dự đoán kết quả khác nhau."],
      ["Giả thuyết khác nói lỗi chỉ xuất hiện với danh sách rỗng. Ca nào phân biệt?","Danh sách không có khách","Tuổi 4","Danh sách một khách 9 tuổi","Chọn đầu vào mà các giả thuyết dự đoán kết quả khác nhau."]
    ],
    "25": [
      ["AI nói mọi khách 7 tuổi bị miễn phí. Chạy tuổi 7 thấy trả đúng nửa giá. Kết luận về lời đó?","Có bằng chứng bác bỏ","Chưa đủ bằng chứng","Chắc chắn đúng cho mọi tuổi","Ghi đầu vào và đầu ra thực tế làm bằng chứng cho kết luận."],
      ["Chưa hề chạy tuổi 7, chỉ thấy mã có vẻ hợp lý. Kết luận gì?","Chưa đủ bằng chứng","Có bằng chứng bác bỏ","Chắc chắn đúng cho mọi tuổi","Ghi đầu vào và đầu ra thực tế làm bằng chứng cho kết luận."]
    ],
    "30": [
      ["Hai giá dự kiến 10 và 30 nghìn, máy in 20 và 20. Đại lượng nào vẫn đúng?","Tổng tiền","Giá từng vé","Số vé được in","Các sai số có thể bù nhau nên cần so cả từng vé lẫn tổng."],
      ["Hai vé dự kiến 10 và 30 nghìn nhưng chương trình in 20 và 20. Phần nào sai?","Giá từng vé","Tổng tiền","Số vé được in","Các sai số có thể bù nhau nên cần so cả từng vé lẫn tổng."]
    ],
    "33": [
      ["Chỉ chấp nhận tuổi nguyên không âm. Đầu vào −2 phải dẫn đến gì?","Báo tuổi không hợp lệ","Xuất vé giá 0","Xuất vé nguyên giá","Tách ca dữ liệu không hợp lệ khỏi ca hợp lệ có giá bằng không."],
      ["Theo cùng quy tắc, tuổi 0 hợp lệ và được miễn phí. Kết quả nào đúng?","Xuất vé giá 0","Báo tuổi không hợp lệ","Xuất vé nguyên giá","Tách ca dữ liệu không hợp lệ khỏi ca hợp lệ có giá bằng không."]
    ]
  },
  "examPairs": [
    [
      [3,"Nhập 09 qua input() trong Python, chưa đổi kiểu. Dữ liệu ban đầu là gì?","Chuỗi gồm hai ký tự 0 và 9","Số nguyên 9","Số nguyên 90"],
      [5,"#Biểu thức int(\"08\") + 2 cho số nào?","10"]
    ],
    [
      [8,"#Vé gốc 36.000 đồng. Hai khách đều trả nửa giá. Tổng số đồng phải trả là bao nhiêu?","36000"],
      [10,"Giá gốc 50.000, giảm 10.000 mỗi vé. Công thức nào tính đúng cho 3 vé?","3 × (50.000 − 10.000)","3 × 50.000 − 10.000","50.000 − 3 × 10.000"]
    ],
    [
      [12,"Luật vé miễn phí dưới 6 tuổi và nửa giá từ 6 đến 11. Khách vừa tròn 6 thuộc nhóm nào?","Nửa giá","Miễn phí","Nguyên giá"],
      [15,"Một chương trình chỉ xử lý tuổi < 12 và > 12. Tuổi hợp lệ nào bị bỏ sót?","12","11","13"]
    ],
    [
      [18,"#Tổng trước lượt là 20.000 đồng. Lượt kế cộng vé 40.000 rồi một vé 0 đồng. Tổng cuối bằng bao nhiêu đồng?","60000"],
      [20,"Đoàn rỗng và tổng được khởi tạo bằng 0 trước vòng lặp. Sau vòng lặp tổng là gì?","0","Giá một vé chuẩn","Số thành viên âm"]
    ],
    [
      [22,"int(\"tám\") gây lỗi chuyển kiểu. Dữ kiện nào giúp xác định nguyên nhân?","Giá trị chuỗi ngay trước lệnh int","Màu của màn hình","Tên người viết bài"],
      [24,"AI cho rằng giá ở tuổi 12 bị tính nửa thay vì nguyên. Kiểm nhanh nhất bằng gì?","Chạy tuổi 12 và so với vé nguyên giá tính tay","Đổi luôn luật giá","Chỉ thử tuổi 4"]
    ],
    [
      [30,"Vé dự kiến là 0 và 40.000, chương trình in hai vé 20.000. Vì sao tổng đúng vẫn chưa đủ?","Giá từng người sai nhưng bù trừ nhau","Tổng đúng chứng minh mọi nhánh đúng","Chỉ số người trong đoàn sai"],
      [33,"Đề yêu cầu báo lỗi cho tuổi âm. Ca nghiệm thu nào có ích nhất?","Gửi tuổi −1 và kiểm tra không xuất hóa đơn hoàn tất","Chỉ thử đoàn toàn tuổi 10","Chỉ đổi tên hàm tính vé"]
    ]
  ],
  "guides": [
    {
      "title": "Chuỗi nhập vào và số để tính",
      "example": "Trong Python, input() trả về chuỗi. Khi em nhập 07, chuỗi giữ cả ký tự 0 đầu tiên. int(\"07\") tạo ra số nguyên 7 để dùng trong phép tính.",
      "question": "Biểu thức int(\"07\") + 1 cho kết quả nào?",
      "answer": "8",
      "alternative": "071",
      "why": "Sau khi chuyển kiểu, dấu cộng thực hiện phép cộng số. Nối hai chuỗi sẽ là một phép toán khác."
    },
    {
      "title": "Tính giá trước khi nhân số vé",
      "example": "Một vé giảm còn nửa giá gốc 40.000 đồng. Với hai vé như vậy, em có thể tính giá một vé trước: 40.000 chia 2 được 20.000, rồi nhân số vé.",
      "question": "Ba vé cùng mức đó có tổng bao nhiêu?",
      "answer": "60.000 đồng",
      "alternative": "20.000 đồng",
      "why": "20.000 là giá của một vé. Tổng cho ba vé là 3 × 20.000."
    },
    {
      "title": "Ai được tính đúng ngay tại ngưỡng?",
      "example": "Quầy vé miễn phí cho tuổi dưới 6, nửa giá từ 6 đến hết 11, nguyên giá từ 12. Hãy đặt hai thẻ 11 và 12 cạnh nhau trên trục tuổi rồi xem nơi luật đổi nhánh.",
      "question": "Nếu viết “tuổi <= 12 thì nửa giá” sau nhánh miễn phí, thẻ nào bị tính sai?",
      "answer": "12",
      "alternative": "11",
      "why": "12 đã thuộc nhóm nguyên giá. Dấu bằng gộp nhầm đúng một giá trị ở ranh giới này."
    },
    {
      "title": "Tổng phải giữ được lượt trước",
      "example": "Em đặt tong = 0 trước khi duyệt đoàn. Hai vé lần lượt là 20.000 và 40.000 đồng. Sau lượt đầu tong là 20.000. Lượt thứ hai cộng thêm vào giá trị đang có.",
      "question": "Nếu đặt tong = 0 ở đầu mỗi lượt, kết quả cuối sẽ là bao nhiêu?",
      "answer": "40.000 đồng",
      "alternative": "60.000 đồng",
      "why": "Lượt thứ hai xóa tổng của lượt đầu. Với đoàn một người, lỗi này dễ bị che đi."
    },
    {
      "title": "Chọn phép thử phân biệt hai giả thuyết",
      "example": "Chương trình tính sai tiền. Một bạn nghi giá gốc bị sai, một bạn nghi nhánh nửa giá bị sai. Em thử riêng vé nguyên giá trước và ghi kết quả dự kiến.",
      "question": "Nếu vé nguyên giá đúng nhưng vé nửa giá sai, nên xem đâu tiếp theo?",
      "answer": "Điều kiện và biểu thức của nhánh nửa giá",
      "alternative": "Đổi ngay mọi giá trong chương trình",
      "why": "Ca nguyên giá giúp thu hẹp vùng nghi ngờ. Sau khi sửa, chạy lại cả hai ca để kiểm tra ảnh hưởng."
    },
    {
      "title": "Đừng để tổng đúng che mất vé sai",
      "example": "Trong một lần thử đoàn hai người, kết quả dự kiến từng vé là 0 và 40.000 đồng. Chương trình lại tính 20.000 và 20.000. Tổng vẫn giống nhau.",
      "question": "Bổ sung minh chứng nào để thấy lỗi?",
      "answer": "Ghi nhánh và giá của từng người",
      "alternative": "Chỉ in tổng đoàn thêm lần nữa",
      "why": "Hai sai số đã bù trừ. Bảng theo từng người cho thấy cả hai vé đều vào nhầm nhánh."
    }
  ],
 "name": "Lớp 6",
 "title": "Lập trình Python và kiểm thử biên",
 "goal": "Tính đúng cho đoàn nhiều người, có ca dưới ngưỡng, bằng ngưỡng và đầu vào sai.",
 "minutes": 45,
 "modules": [
  "Từ khối sang chữ",
  "Biểu thức",
  "Rẽ nhánh",
  "Lặp",
  "Gỡ lỗi cùng AI",
  "Đồ án và đánh giá cá nhân"
 ],
 "topicPractice": [
   {
     "question": "Python chạy print(\"4\" + \"2\"). Em thấy gì?",
     "correct": "42",
     "other": "6",
     "hint": "Hai vế nằm trong dấu nháy hay là số?",
     "why": "Hai chuỗi được nối lại thành “42”. Đổi cả hai sang số trước khi cộng mới được 6."
   },
   {
     "question": "Vé gốc 50.000 đồng. Một đơn gồm một vé nguyên giá và hai vé nửa giá. Tổng là bao nhiêu?",
     "correct": "100.000 đồng",
     "other": "75.000 đồng",
     "hint": "Gộp hai nửa vé trước.",
     "why": "Hai nửa giá tạo thành một giá đầy đủ. Cộng thêm vé nguyên giá được 100.000 đồng."
   },
   {
     "question": "Hai vé cho khách 6 và 11 tuổi có cùng mức giảm theo bảng ban đầu không?",
     "correct": "Có, đều nửa giá",
     "other": "Không, tuổi 6 miễn",
     "hint": "Đọc kỹ chữ “dưới 6”.",
     "why": "Từ đúng 6 tới hết 11 là một khoảng duy nhất nên hai khách cùng nhận vé nửa giá."
   },
   {
     "question": "Vòng lặp cộng tiền đúng nhưng in tổng trong từng lượt của đoàn ba người. Muốn chỉ in một tổng cuối thì đặt print ở đâu?",
     "correct": "Ngoài vòng, sau khi lặp",
     "other": "Ngay trước phép cộng trong vòng",
     "hint": "Một lệnh trong thân vòng sẽ chạy mấy lần?",
     "why": "Đặt print sau vòng và lùi phần thụt dòng để chỉ in một lần khi đã cộng xong."
   },
   {
     "question": "AI nói mọi vé nguyên giá đều bị sai. Em thử tuổi 15 và thấy đúng 40.000 đồng. Kết quả này cho biết gì?",
     "correct": "Có ít nhất một vé nguyên giá đúng",
     "other": "Mọi vé đều đúng",
     "hint": "Một phép thử cho biết bao nhiêu trường hợp?",
     "why": "Ca tuổi 15 bác bỏ chữ “mọi” trong nhận xét lỗi. Vẫn cần thử các tuổi khác."
   },
   {
     "question": "Hai đoàn [6, 12] và [12, 6] dùng cùng bảng giá. Tổng nào đúng?",
     "correct": "Hai tổng bằng nhau",
     "other": "Đoàn có tuổi 12 ở cuối đắt hơn",
     "hint": "Giá của từng người có phụ thuộc thứ tự không?",
     "why": "Đổi thứ tự hai số hạng giữ nguyên tổng. Nếu chương trình in khác nhau, em cần xem cách cộng dồn."
   }
 ],
 "lessons": [
  {
   "title": "Ghép khối với câu lệnh",
   "question": "Trong Scratch, nhân vật nói “Chào An”. Sang Python, làm cách nào hiện cùng lời ấy?",
   "example": "Viết print(\"Chào An\"). Tên print yêu cầu in ra, hai dấu nháy giới hạn phần chữ cần hiện. Màn hình sẽ chỉ hiện Chào An.",
   "choiceHints": ["input cũng có thể hiện lời nhắc, nhưng còn dừng để chờ em nhập. Ở đây em chỉ cần in.","int dùng để chuyển dữ liệu phù hợp thành số nguyên. Tìm lệnh xuất chữ ra màn hình."],
   "demo": "Chạy print(\"Xin chào\") và chỉ phần xuất hiện trên màn hình. Đối chiếu một khối với một dòng lệnh.",
   "task": "Ghép thẻ nhập tuổi, lưu giá, in tiền với input, phép gán và print. Chạy dòng in trước.",
   "criterion": "Em ghép đúng ba chức năng và chỉ được dữ liệu do người dùng cung cấp.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "In thông báo",
   "question": "Chạy print(\"Vé\") rồi print(2) ở dòng kế tiếp. Kết quả nằm trên mấy dòng?",
   "example": "Mỗi lệnh print mặc định xuống dòng khi in xong. Vì vậy “Vé” đứng ở dòng đầu, 2 ở dòng thứ hai.",
   "choiceHints": ["Trong cùng một print, dấu phẩy phân tách hai phần cần in. Mặc định Python chèn một khoảng trắng giữa chúng.","Đối số đầu “Vé” cũng được in. Đọc từ trái sang phải cả hai phần trong ngoặc."],
   "demo": "Chạy print(\"Quầy vé\") rồi print(\"Mời nhập tuổi\"). Chỉ vai trò dấu nháy.",
   "task": "Đổi thông báo thứ hai rồi bỏ một dấu nháy trên bản nháp để đọc lỗi.",
   "criterion": "Màn hình có hai dòng đúng thứ tự; em phục hồi cặp nháy để chạy được.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "Đọc dữ liệu nhập",
   "question": "Gõ 12 vào input(). Nếu nối thêm chữ “ tuổi”, máy sẽ hiện gì?",
   "example": "input() nhận các ký tự “1” và “2” thành chuỗi \"12\". Nối với \" tuổi\" được \"12 tuổi\". Để tính toán bằng số, em cần đổi kiểu.",
   "choiceHints": ["Hai ký tự trông giống số nhưng input() vẫn giữ như văn bản cho đến khi em chuyển kiểu.","Danh sách chứa các phần tử riêng. input() trả về cả dòng em gõ dưới dạng văn bản."],
   "demo": "Lưu vào tuoi_nhap và in repr(tuoi_nhap) để thấy chuỗi '12'.",
   "task": "Hai bạn thử nhập 7 và 07, đối chiếu cách hiển thị khi chưa đổi kiểu.",
   "criterion": "Hai chuỗi khác nhau; em xác định cần chuyển kiểu trước khi so tuổi.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "Đổi kiểu số nguyên",
   "question": "int(\"07\") và int(\"bảy\") khác nhau thế nào?",
   "example": "\"07\" gồm chữ số nên int đổi được thành số 7. \"bảy\" là từ viết bằng chữ, khiến int báo ValueError, tức giá trị không chuyển được.",
   "retryHint": "Bỏ dấu nháy sau khi đổi kiểu. Số 0 đứng đầu có làm thay đổi giá trị hàng đơn vị không?",
   "demo": "Chuyển chuỗi hợp lệ ra 7. Cho khung try/except ValueError để báo nhập lại.",
   "task": "Thử \"12\", \"07\", \"mười\"; ghi giá trị hoặc thông báo từng ca.",
   "criterion": "Hai giá trị số là 12 và 7; chữ bị báo không hợp lệ, không sinh vé.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "Giải thích một lỗi kiểu",
   "question": "Vì sao \"12\" + \"1\" không ra 13?",
   "example": "Với chuỗi, dấu + nối phần chữ nên \"12\" + \"1\" được \"121\". Với số nguyên, 12 + 1 mới cho 13. Nhìn dấu nháy để phân biệt.",
   "choiceHints": ["Đổi tên age thành tuoi vẫn giữ nguyên dữ liệu từ input(). Kiểm tra kiểu hai vế.","6 là mốc tính giá vé. Nếu thay bằng 0, phép so sánh có còn một vế là chữ không?"],
   "demo": "Đặt biểu thức nối chuỗi bên cạnh phép cộng hai số, kiểm kiểu bằng type.",
   "task": "Tìm lỗi khi so chuỗi tuổi với số 12. Sửa một dòng và thử lại với đầu vào 11.",
   "criterion": "Em giải thích nơi cần chuyển kiểu và đưa một kết quả trước/sau khi sửa.",
   "materials": "Python 3, giấy ghi vết và các chuỗi \"12\", \"07\", \"mười\".",
   "support": "In repr và type ngay sau input."
  },
  {
   "title": "Tính giá một vé",
   "question": "Một vé nguyên giá 40.000 đồng. Biến gia cần giữ giá trị nào để tính tiếp?",
   "example": "Viết gia = 40000. Biến gia giữ số tiền, còn chữ “đồng” có thể thêm lúc in bằng print(gia, \"đồng\").",
   "retryHint": "Theo bảng giá, từ 12 tuổi trả trọn giá. Nhập số tiền bằng chữ số, bỏ dấu tách hàng nghìn.",
   "demo": "Gán gia = 40000, chỉ thêm đơn vị ở phần hiển thị để còn tính được.",
   "task": "Em tính hai giao dịch một vé với hai giá gốc trên giấy rồi chạy.",
   "criterion": "Với giá 40.000 và 50.000, một vé nguyên giá nhận đúng hai số tương ứng.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "Đặt biến giá gốc",
   "question": "Nếu giá tăng, sửa ở mấy chỗ mới an toàn?",
   "example": "Nếu cả vé chuẩn lẫn vé nửa giá đều dùng biến gia_goc, em chỉ cần sửa giá trị của biến đó ở một nơi. Thử đổi 40000 thành 50000 rồi xem cả hai vé.",
   "choiceHints": ["Ba số đặt rời buộc em tìm ba chỗ để sửa. Cần một tên để mọi phép tính cùng dùng.","Tên tệp dùng để tìm chương trình. Muốn tính toán, em phải lưu giá trong chương trình."],
   "demo": "Đặt GIA_GOC = 40000 rồi dùng tên đó trong biểu thức tính.",
   "task": "Thay giá thành 50000, tìm các kết quả vẫn dùng số cũ và sửa tham chiếu.",
   "criterion": "Thay một giá trị gốc làm cả vé chuẩn và vé nửa giá đổi theo.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "Áp dụng giảm giá",
   "question": "Vé nửa giá của vé 40.000 thì khách trả bao nhiêu?",
   "example": "Chia đều 40.000 đồng thành hai phần, mỗi phần 20.000 đồng. Trong Python có thể viết 40000 // 2 vì số tiền này chia hết cho 2.",
   "retryHint": "8 tuổi thuộc nhóm nửa giá. Lấy giá gốc chia hai và nhập liền các chữ số.",
   "demo": "Tách số tiền giảm và số phải trả; với giá gốc chẵn dùng gia_goc // 2.",
   "task": "Thử hai giá gốc 40.000 và 50.000, tính tay trước khi chạy.",
   "criterion": "Vé nửa giá lần lượt 20.000 và 25.000 đồng.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "So kết quả với tính tay",
   "question": "Một vé chuẩn 40.000 và một vé nửa giá, máy in tổng 40.000. Kiểm thế nào?",
   "example": "Tính tay 40.000 + 20.000 = 60.000 đồng. In riêng từng vé để biết chương trình tính sai giá vé hay bỏ sót một khoản khi cộng.",
   "retryHint": "Viết hai khoản phải trả. Vé miễn phí đóng góp bao nhiêu vào tổng?",
   "demo": "Lập cột đơn giá, số vé, thành tiền rồi cộng độc lập.",
   "task": "Ghi dự kiến trước khi chạy hai lượt: hai vé nửa giá và một vé mỗi loại.",
   "criterion": "Kết quả là 40.000 và 60.000; chỉ hàng đầu tiên lệch nếu có.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "Sửa lỗi thứ tự phép tính",
   "question": "Hai vé 40.000 đồng được giảm chung 10.000 đồng cho cả đơn. Tính ra sao?",
   "example": "Cộng hai vé rồi trừ ưu đãi một lần. (40000 + 40000) - 10000 cho 70.000 đồng. Đặt ngoặc để người đọc thấy rõ khoản nào được giảm.",
   "choiceHints": ["Phép chia được tính trước phép cộng nên ở đây chỉ b giảm nửa. Em muốn chia cả tổng.","Trong biểu thức này b vẫn giữ nguyên. Hãy nhóm hai khoản lại trước khi chia."],
   "demo": "So (40000 + 40000) - 10000 với 2 * (40000 - 10000). Xác định giảm cho hóa đơn hay từng vé.",
   "task": "Đặt ngoặc cho đơn hai vé được giảm tổng cộng một lần, đổi sang ba vé.",
   "criterion": "Hai vé trả 70.000; ba vé trả 110.000. Em giải thích phạm vi phép trừ.",
   "materials": "Giá gốc giả định 40.000 đồng, thẻ vé chuẩn và vé nửa giá.",
   "support": "Viết kết quả tính tay trước khi chạy."
  },
  {
   "title": "Vẽ các khoảng tuổi",
   "question": "Dưới 6 miễn phí, từ 6 đến dưới 12 nửa giá, từ 12 nguyên giá. Tuổi 6 ở đâu?",
   "example": "6 không nhỏ hơn 6 nhưng vẫn nhỏ hơn 12. Vì vậy khách vừa tròn 6 tuổi chuyển sang vé nửa giá.",
   "choiceHints": ["11 lớn hơn 6. Hãy xem khoảng nào kết thúc ở ngay trước 12.","11 còn thiếu một tuổi mới chạm 12. Tìm nhóm đứng trước mức nguyên giá."],
   "demo": "Tô trục số nguyên không âm và đánh dấu 0, 5, 6, 11, 12.",
   "task": "Đặt năm thẻ tuổi lên ba vùng, tách tuổi âm ra khỏi trục hợp lệ.",
   "criterion": "0 và 5 miễn phí; 6 và 11 nửa giá; 12 nguyên giá.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Viết if và else",
   "question": "Nếu chương trình viết if age < 12 rồi đến else, tuổi 12 đi đâu?",
   "example": "Thay age bằng 12. Vì 12 < 12 sai, Python bỏ nhánh if (nếu đúng) và vào else (trường hợp còn lại).",
   "choiceHints": ["else chỉ chạy khi điều kiện sai. Thử đọc “5 nhỏ hơn 6” xem đúng hay sai.","Với một cặp if và else, mỗi lần chỉ một nhánh chạy. Kiểm điều kiện với tuổi 5 trước."],
   "demo": "Viết if tuoi < 12 trả nửa giá, else trả nguyên giá. Đây là bản thử trước khi thêm miễn phí.",
   "task": "Chạy 11,12,13 rồi đánh dấu nhánh thực thi.",
   "criterion": "Lần lượt 20.000, 40.000, 40.000; em chỉ được vì sao 12 vào else.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Thêm nhóm tuổi giữa",
   "question": "Trong một chuỗi if, elif, em xét dưới 6 trước hay dưới 12 trước để trẻ nhỏ được miễn?",
   "example": "Xét dưới 6 trước. Nếu đặt dưới 12 ở đầu, tuổi 5 cũng khớp và bị tính nửa giá. Python dừng ở nhánh đúng đầu tiên.",
   "choiceHints": ["Những tuổi nhỏ hơn 6 đã được xử lý. Cần chọn khoảng còn lại đến ngay trước 12.","Dấu > sẽ chọn người lớn hơn 12. Thử điều kiện với một người được nửa giá như 8 tuổi."],
   "demo": "Xét tuổi âm trước, rồi dưới 6, dưới 12, cuối cùng nguyên giá.",
   "task": "Viết if/elif/else, thử tuổi 4, 8, 16 và giải thích thứ tự.",
   "criterion": "4 miễn phí, 8 trả 20.000, 16 trả 40.000.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Chạy đúng tại ngưỡng",
   "question": "Tuổi đổi từ 11 thành 12 thì giá vé gốc 40.000 đồng thay đổi ra sao?",
   "example": "11 còn dưới 12 nên trả 20.000 đồng. 12 là tuổi đầu tiên trả đủ 40.000 đồng. Đó là một mốc đổi cách tính.",
   "retryHint": "“Từ 12” có tính cả ngày tròn 12 tuổi. Chọn giá theo đúng mốc ấy.",
   "demo": "Lập bảng tuổi – dự kiến – thực tế quanh từng ngưỡng.",
   "task": "Chạy 5,6,11,12 và giữ lại kết quả từng dòng.",
   "criterion": "Dãy đúng 0; 20.000; 20.000; 40.000 đồng.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Tìm một khoảng bị bỏ sót",
   "question": "Hai nhánh dùng “tuổi < 6” và “6 < tuổi < 12”. Số nào bị hở?",
   "example": "Thử tuổi 6. Cả 6 < 6 lẫn 6 < 6 < 12 đều sai. Viết 6 <= tuổi < 12 để nhận cả tuổi vừa tròn 6.",
   "choiceHints": ["5 nhỏ hơn 6 nên đã có nhánh nhận. Số nào bằng mốc nên không nhỏ hơn cũng không lớn hơn?","7 lớn hơn 6 nên đã có nhánh nhận. Hãy thử chính số mà hai nhánh đem ra so."],
   "demo": "Tô các khoảng đã xử lý trên trục rồi tìm ô chưa tô.",
   "task": "Sửa điều kiện nhận cả 6, thử thêm -1 và 12.",
   "criterion": "Tuổi 6 nửa giá, -1 báo lỗi, 12 nguyên giá.",
   "materials": "Bảng giá: tuổi nguyên không âm; dưới 6 miễn, 6–11 nửa giá, từ 12 nguyên giá.",
   "support": "Đánh dấu các mốc trên trục số nguyên."
  },
  {
   "title": "Tính tiền cho ba khách",
   "question": "Đoàn gồm 5, 6 và 12 tuổi có ba vé cùng giá không?",
   "example": "5 tuổi miễn, 6 tuổi nửa giá và 12 tuổi nguyên giá. Cùng một quy tắc cho ba số tiền khác nhau vì tuổi nằm ở ba khoảng.",
   "retryHint": "Cộng tiền vé theo thứ tự, bắt đầu từ 0. Đừng cộng các tuổi của khách.",
   "demo": "Tính từng vé trong ba hàng, thêm cột tổng sau từng người.",
   "task": "Hai bạn luân phiên tra và cộng, đổi vai với đoàn 6,11,12.",
   "criterion": "Đoàn đầu 60.000; đoàn sau 80.000 đồng.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Dùng vòng lặp",
   "question": "Nếu đoàn có 30 người, lặp phần việc nào?",
   "example": "Với mỗi người, đọc tuổi, tìm giá một vé rồi cộng vào tổng. Vòng lặp for lần lượt lấy từng tuổi trong danh sách để làm lại các bước ấy.",
   "choiceHints": ["for đọc từ trái sang phải theo thứ tự có sẵn. Chưa có lệnh đảo danh sách.","5 chỉ là lượt đầu. Sau mỗi lượt, for còn lấy giá trị kế tiếp nếu danh sách chưa hết."],
   "demo": "Thay ba lệnh riêng bằng for tuoi in danh_sach, giữ hàm tính một vé.",
   "task": "Chạy [5,6,12] rồi [12], đếm số vòng bằng dấu in.",
   "criterion": "Số vòng bằng số người; một khách có đúng một lượt.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Cộng dồn vào tổng",
   "question": "Vì sao đặt tổng bằng 0 trước vòng lặp?",
   "example": "Trước khách đầu tiên, chưa có tiền vé nào nên tổng là 0. Viết total = 0 một lần trước vòng để mỗi lượt có thể cộng tiếp vào số cũ.",
   "retryHint": "total += gia là cách viết gọn của total = total + gia. Thay hai số tiền vào hai vế bên phải.",
   "demo": "Lần vết ba giá 0, 20000, 40000 và viết tong += gia.",
   "task": "Dự đoán tổng ngay sau mỗi vòng rồi đối chiếu với bản chạy.",
   "criterion": "Vết tổng 0, 20.000, 60.000; mỗi người chỉ cộng một lần.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Tìm lỗi đặt tổng trong vòng lặp",
   "question": "Đoàn có hai vé 20.000 nhưng kết quả bằng 20.000. Tổng bị đặt lại ở đâu?",
   "example": "Nếu total = 0 nằm trong vòng lặp, khi sang khách thứ hai, tiền khách thứ nhất bị xóa. Đưa lệnh đặt tổng về 0 ra trước vòng lặp.",
   "choiceHints": ["Gán 0 là ghi đè số cũ. Lần sau có còn số cũ để nhân đôi không?","total giữ tiền vé. Đổi số trong biến này không đổi thứ tự khách. Hãy xem khoản tiền trước đó."],
   "demo": "Cho xem tong = 0 nằm trong thân lặp và lần vết lượt hai.",
   "task": "Di chuyển dòng khởi tạo, giữ nguyên các dòng khác rồi chạy lại.",
   "criterion": "Hai vé cho 40.000 sau sửa; em chỉ lần giá cũ bị xóa.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Thử nhóm rỗng",
   "question": "Đoàn rỗng có cần gọi hàm tính một vé không?",
   "example": "Danh sách rỗng không có tuổi nào để vòng lặp lấy ra. Hàm tính vé không được gọi và tổng giữ giá trị ban đầu.",
   "retryHint": "Với 0 lượt lặp, không có lệnh cộng nào chạy. Đọc số được gán lúc khởi tạo.",
   "demo": "Quy ước danh sách rỗng cho tổng 0 và thông báo chưa có khách.",
   "task": "Thử [] rồi [12], kiểm tổng và số lần gọi hàm.",
   "criterion": "Không gọi với đoàn rỗng; một khách 12 tuổi cho 40.000.",
   "materials": "Danh sách tuổi [5, 6, 12] và danh sách rỗng.",
   "support": "Thêm cột tổng trước và sau mỗi lượt."
  },
  {
   "title": "Đọc dòng lỗi",
   "question": "Khi int(\"mười\") báo lỗi, em tìm dòng nào trong thông báo Python?",
   "example": "Tìm dòng chứa int, đọc tên lỗi ValueError và xem lại giá trị \"mười\". Thử \"10\" để nhận ra khác biệt giữa chữ viết và chữ số.",
   "choiceHints": ["Đổi cách tô màu không làm “mười” chuyển thành số. Hãy xem giá trị được đưa vào int.","Chương trình đã chạy tới bước đổi kiểu. Tìm ngay phép chuyển và dữ liệu trên dòng đó."],
   "demo": "Đọc dòng cuối ValueError rồi tìm dòng int(gia_tri) trong đoạn của mình.",
   "task": "Tái hiện bằng chuỗi chữ, thử lại bằng \"10\" để phân biệt.",
   "criterion": "Em ghi loại lỗi, dữ liệu tạo lỗi và một đầu vào hợp lệ làm đối chứng.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Dự đoán biến gây lỗi",
   "question": "Nếu cộng hai khoản lại thấy \"020000\" thay vì số 20000, em kiểm gì?",
   "example": "Thử in type(total) và type(gia). Nếu cả hai là str, tức chuỗi, thì \"0\" + \"20000\" sẽ nối chữ. Kiểm kiểu trước khi cộng.",
   "choiceHints": ["print chỉ hiển thị. Giá trị nào đã đi vào int ngay trước khi lỗi xuất hiện?","Lỗi xảy ra ở bước đổi kiểu. Xem lại dữ liệu “6a” được giữ trong biến nào."],
   "demo": "So giả thuyết giá còn là chuỗi với tổng bắt đầu bằng chuỗi. In kiểu ngay trước phép cộng.",
   "task": "Chọn dữ liệu thử và ghi kiểu từng toán hạng trong bản ví dụ.",
   "criterion": "Giải thích dựa trên giá trị và kiểu quan sát được trước khi sửa.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Xin một gợi ý sau lần tự thử",
   "question": "Thử 11 và 12 đều ra 20.000 đồng. Em hỏi AI thế nào để tự tìm lỗi?",
   "example": "Nêu điều mong đợi rồi hỏi một bước, chẳng hạn “Tuổi 11 đúng giá, 12 vẫn bị nửa giá thay vì 40.000. Em nên dò dấu so sánh nào?”",
   "choiceHints": ["Có đáp án để chép chưa giúp em biết mình đi nhầm nhánh nào. Hãy hỏi cách kiểm một bước.","Kết quả đã thử cho biết lỗi xảy ra lúc nào. Giữ nó trong câu hỏi để nhận gợi ý sát hơn."],
   "demo": "Đưa gợi ý mẫu “hãy xem dấu bằng”. Chỉ dùng đoạn mã và ca thử giả.",
   "task": "Ghi giả thuyết riêng, đối chiếu gợi ý với bảng giá trước khi chọn sửa.",
   "criterion": "Nhật ký có ca tự thử, gợi ý và kết quả kiểm chứng.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Chạy ca phân biệt hai giả thuyết",
   "question": "Cả hai lỗi “dùng <= 12” và “ai cũng nửa giá” đều có thể làm vé tuổi 12 sai. Thử thêm tuổi nào để phân biệt?",
   "example": "Thử 13 tuổi. Nếu chỉ sai dấu ở 12, tuổi 13 vẫn trả đủ. Nếu 13 cũng trả nửa, cần xem lại giả thuyết thứ hai.",
   "choiceHints": ["2 và 3 cùng ở vùng miễn phí. Tìm đúng hai mốc đổi giá đang được hỏi.","18 và 19 đều nguyên giá, ở xa hai mốc. Thử ngay tại tuổi bắt đầu từng mức mới."],
   "demo": "Cả hai giả thuyết cùng sai ở 12; chọn tuổi 13 để phân biệt.",
   "task": "Viết dự đoán cho hai giả thuyết rồi chạy 13 trên bản lỗi.",
   "criterion": "13 nguyên giá phù hợp lỗi dấu bằng; nếu 13 cũng nửa giá phải tìm đường tính khác.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Ghi gợi ý nào bị bác bỏ",
   "question": "Gợi ý tăng giá gốc có giải thích được lỗi chỉ ở tuổi 6 không?",
   "example": "Nếu chỉ sai ở tuổi 6, đổi giá gốc sẽ ảnh hưởng cả vé khác. Giữ giá cũ, so tuổi 5, 6 và 7 để kiểm tra điều kiện quanh mốc.",
   "choiceHints": ["Kết quả đúng cũng là bằng chứng. Hãy giữ ca vừa thử và so với lời dự đoán của AI.","Gợi ý chỉ là giả thuyết. Ghi điều thực sự xảy ra ở 12 trước khi kết luận."],
   "demo": "So 5,6,7,12 với bảng chuẩn trước khi sửa giá.",
   "task": "Ghi một gợi ý đã bác, một bằng chứng và sửa điều kiện thích hợp.",
   "criterion": "7 và 12 đã đúng; đổi giá sẽ làm sai các ca đó. Em kiểm lại tuổi 6.",
   "materials": "Hai bản hàm giá vé sai ở dấu bằng hoặc đặt tổng; nhật ký thử và gợi ý AI mẫu.",
   "support": "Yêu cầu một ca làm hai giả thuyết cho kết quả khác nhau."
  },
  {
   "title": "Hóa đơn của một đoàn khách",
   "question": "Với ba khách 5, 6, 12 tuổi, người bán cần thấy gì để biết tổng được tính đúng?",
   "starter": "Vẽ hóa đơn ba dòng, mỗi dòng có tuổi và tiền vé. Thêm một ô cho lời nhắc nếu tuổi không hợp lệ.",
   "demo": "GV đóng vai người dùng, đưa một trường hợp thành công và một trường hợp dễ nhầm. Cả lớp chuyển mong muốn thành dấu hiệu quan sát được.",
   "task": "Đóng vai người bán vé, hỏi phải nhìn thấy gì với đoàn gồm 5,6,12 tuổi và với tuổi nhập sai.",
   "selfCheck": "Em đã ghi điều người bán vé cần thấy khi nhập đúng và khi nhập sai tuổi.",
   "criterion": "Có bảng quy tắc và tiêu chí: ca hợp lệ trả 60.000 đồng, ca sai được báo rõ.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Vẽ các nhánh tính giá",
   "question": "Trên sơ đồ, đường nào nhận người vừa đủ 6 tuổi?",
   "starter": "Thay số 6 vào từng điều kiện và ghi đúng hoặc sai trên đường đi. Dùng màu khác cho tuổi 12.",
   "demo": "Mỗi em phác riêng trước khi trao đổi. Người đọc chỉ theo dấu trên bản, tác giả ghi lại điểm người đọc cần hỏi.",
   "task": "Mỗi em vẽ sơ đồ kiểm tuổi, tính một vé và cộng dồn. Bạn lần qua tuổi 6 và 12, chỉ chỗ có thể bỏ biên.",
   "selfCheck": "Em đã thử đi theo sơ đồ với hai tuổi ở mốc đổi giá.",
   "criterion": "Sơ đồ nối cả nhánh miễn, nửa, nguyên giá và nhánh đầu vào sai.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Tính thử một vé",
   "question": "Với tuổi 6, hàm tính một vé cần trả ra giá trị nào?",
   "starter": "Viết trước “tuổi → nhóm vé → tiền”. Thử gọi hàm một lần và so với số em đã ghi.",
   "demo": "Chốt đầu vào và kết quả dự kiến trước khi tạo bản đầu. Chạy một lượt rồi đối chiếu từng bước.",
   "task": "Dựng hàm tính một vé, thử tuổi 6 trước. Ghi ca dự kiến vào phiếu trước khi chạy.",
   "selfCheck": "Em đã so giá vé tuổi 6 với dự đoán ghi trước khi chạy.",
   "criterion": "Giá 20.000 đồng ở tuổi 6 và có thể chạy lại riêng hàm.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Cộng tiền cho cả đoàn",
   "question": "Sau từng lượt của [5, 6, 12], tổng tạm thời là bao nhiêu?",
   "starter": "Kẻ bảng tuổi, giá vé, tổng trước và tổng sau. Điền từng hàng bằng tay rồi so với màn hình.",
   "demo": "GV cho một em làm người dùng, một em theo dấu dữ liệu hoặc động tác. Sau lượt đầu, đổi vai để cả hai giải thích được phần mình làm.",
   "task": "Mở rộng cho danh sách [5,6,12], hiển thị từng vé và tổng. Một bạn kiểm đầu vào, một bạn kiểm tổng rồi đổi vai.",
   "selfCheck": "Em đã cộng tay từng vé và đối chiếu tổng với chương trình.",
   "criterion": "Có ba dòng 0,20.000,40.000 và tổng 60.000.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Đoàn rỗng và tuổi nhập sai",
   "question": "Không có khách khác gì có một khách nhập tuổi sai?",
   "starter": "Đặt ba đầu vào cạnh nhau, [], [-1] và [\"mười\"]. Ghi trường hợp nào có thể in tổng, trường hợp nào cần sửa.",
   "demo": "Giữ bản đang chạy. Thay đúng một yếu tố trong ca thử, ghi dự đoán trước rồi khoanh vị trí đầu tiên có khác biệt.",
   "task": "Thử nhóm rỗng, tuổi âm và chuỗi không đổi được thành số. Nhóm thống nhất nếu có đầu vào sai thì hủy phép tính tổng và yêu cầu sửa.",
   "selfCheck": "Em đã thử danh sách rỗng, tuổi âm và tuổi nhập bằng chữ.",
   "criterion": "Rỗng cho 0 theo quy ước; sai được báo rõ và không xuất hóa đơn hoàn tất.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Mời bạn thử nhập tuổi",
   "question": "Một người gõ “mười” sẽ biết phải nhập lại như thế nào không?",
   "starter": "Để bạn tự đọc lời nhắc rồi thử lại. Chép nguyên lời nhắc và mô tả chỗ bạn dừng.",
   "demo": "Giao bạn thẻ nhiệm vụ và quan sát. Ghi nguyên thao tác cùng kết quả, rồi để tác giả tự tái hiện nhận xét trên chính phiên bản vừa dùng.",
   "task": "Bạn ngoài nhóm thử 11 và 12, sau đó nhập “mười”. Tái hiện nhận xét về ngưỡng hoặc thông báo.",
   "selfCheck": "Em đã ghi tuổi nhập, thông báo hiện ra và điều người thử mong đợi.",
   "criterion": "Có phiếu ghi giá trị nhập, thông báo thật và điều người dùng mong đợi.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Sửa lỗi mất tiền vé trước",
   "question": "Vì sao một vé có thể tính đúng dù tổng của hai vé bị sai?",
   "starter": "Chạy [12] rồi [12, 12]. Khoanh giá trị tổng ngay trước khi cộng vé thứ hai.",
   "demo": "Đặt tên hai phiên bản trước/sau. Dùng lại ca đã đạt và ca cần sửa, giữ cùng điều kiện xuất phát.",
   "task": "Sửa bản đã đặt tong = 0 bên trong vòng. Dùng cả đoàn một người và đoàn có hai vé trả tiền.",
   "selfCheck": "Em đã chạy lại cả đoàn một người và đoàn hai người sau khi sửa.",
   "criterion": "Một khách 12 vẫn 40.000, hai khách 11 là 40.000; bản cũ sai ở ca thứ hai.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Kiểm hóa đơn bằng phép tính tay",
   "question": "Cần so những kết quả nào khi thử cả đoàn hợp lệ lẫn tuổi sai?",
   "starter": "Lập một dòng cho mỗi đầu vào. Ghi giá dự kiến hoặc lời nhắc dự kiến trước khi chạy.",
   "demo": "Trao bộ ca và sản phẩm cho người kiểm. Với từng tiêu chí, yêu cầu chỉ đúng dòng dữ liệu, hành động hoặc kết quả nhìn thấy.",
   "task": "Nghiệm thu bằng [5,6,11,12], [], [-1] và một giá trị chữ. Đối chiếu sổ tính tay trước khi chấm.",
   "selfCheck": "Em đã so các hóa đơn với phép tính tay và kiểm tra khi nhập sai.",
   "criterion": "Đoàn đầu 80.000; đủ ca dưới/bằng ngưỡng và phản hồi đầu vào sai.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Giải thích mốc đổi giá",
   "question": "Với dấu < và <=, tuổi nào khiến hai phép so cho kết quả khác nhau?",
   "starter": "Chọn một mốc, viết hai biểu thức cạnh nhau rồi thay số bằng đúng mốc vào cả hai.",
   "demo": "GV gọi từng em trình diễn ngắn. Bạn cùng nhóm giữ vai người xem; GV hỏi thêm một câu về nguyên nhân và bằng chứng.",
   "task": "Từng em chọn một ca mà sai dấu < thành ≤ sẽ đổi kết quả. Trình diễn và lần vết tới nhánh trả tiền.",
   "selfCheck": "Em đã chỉ một tuổi mà đổi dấu so sánh sẽ làm đổi giá vé.",
   "criterion": "Chỉ được điều kiện, đầu vào sát mốc và giá bị thay đổi.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Tách hàm tính một vé khỏi phép cộng cả đoàn."
  },
  {
   "title": "Tự áp dụng bảng giá mới",
   "question": "Em dự đoán giá vé của những tuổi nào sẽ đổi theo bảng mới?",
   "demo": "GV giao bản đầu giống nhau và phiếu yêu cầu cho từng em. Học sinh tự dự đoán, thực hiện và kiểm tra trước khi nhận phản hồi. Không dùng AI trong lượt đánh giá độc lập.",
   "task": "Tự sửa chương trình bán vé 40.000 đồng. Theo bảng mới, dưới 7 tuổi miễn, từ 7 đến dưới 12 nửa giá, từ 12 nguyên giá. Thêm ca sát mốc, ghi dự đoán và kết quả chạy.",
   "selfCheck": "Em đã tự áp dụng bảng giá mới và thử các tuổi sát mốc.",
   "criterion": "Tuổi 6 cho 0, 7 cho 20.000 và 12 vẫn 40.000; nộp mã, dự đoán và kết quả chạy cá nhân.",
   "materials": "Python 3; bảng giá 0/20.000/40.000 đồng; ca biên 5,6,11,12 và dữ liệu sai.",
   "support": "Thu bản làm đầu tiên và lời giải thích của từng em trước khi chữa bài. Ghi riêng phần tự làm và phần cần gợi ý."
  }
 ],
 "cards": [
  [
   "Quy tắc bài toán để phát cho học sinh",
   "Tuổi là số nguyên không âm. Giá gốc 40.000 đồng. Dưới 6 miễn phí, từ 6 đến hết 11 nửa giá, từ 12 nguyên giá. Giá trị chữ không chuyển được thành tuổi phải báo nhập lại; nếu có dữ liệu sai thì chưa xuất hóa đơn hoàn tất."
  ],
  [
   "Phiếu điền vết",
   "Đoàn [5,6,12]: ghi tuổi, nhánh, giá một vé, tổng trước, tổng sau. Thử thêm [11,12], [], [-1] và đầu vào chữ “mười”. Học sinh che đáp án trước khi dự đoán."
  ],
  [
   "Đáp án tham chiếu",
   "Vết tổng của đoàn đầu: 0 → 0 → 20.000 → 60.000. Đoàn [11,12] là 60.000. Đoàn rỗng tổng 0. Lớp có thể thử biến đổi ngưỡng trên một bản sao để học sinh còn bản so sánh."
  ]
 ]
};
window.courses[6].activities = [
 [
  "Khối “nói Xin chào” tương ứng với lệnh Python nào?",
  "print(\"Xin chào\")",
  "input(\"Xin chào\")",
  "int(\"Xin chào\")"
 ],
 [
  "Lệnh print(\"Vé\", 2) hiện gì trên một dòng?",
  "Vé 2",
  "Vé2 không khoảng trắng",
  "Chỉ hiện 2"
 ],
 [
  "Người dùng gõ 12 vào input(). Kết quả ban đầu thuộc kiểu nào?",
  "Chuỗi",
  "Số nguyên",
  "Danh sách"
 ],
 [
  "#Giá trị số của int(\"07\") là bao nhiêu?",
  "7"
 ],
 [
  "Sau age = input(), vì sao so age < 6 có thể báo lỗi kiểu?",
  "Đang so chuỗi với số nguyên",
  "Tên age quá ngắn",
  "Số 6 luôn phải đổi thành 0"
 ],
 [
  "#Vé nguyên giá 40000 đồng. Một khách 14 tuổi trả bao nhiêu đồng?",
  "40000"
 ],
 [
  "Muốn đổi giá gốc một nơi, lưu vào đâu?",
  "Biến gia_goc",
  "Ba số rời ở ba nhánh",
  "Tên tệp"
 ],
 [
  "#Khách 8 tuổi được nửa giá của 40000 đồng. Vé bao nhiêu đồng?",
  "20000"
 ],
 [
  "#Một khách 5 tuổi miễn phí và một khách 13 tuổi nguyên giá 40000. Tổng bao nhiêu?",
  "40000"
 ],
 [
  "Muốn giảm nửa giá cho cả hai khoản a và b, dùng phép tính nào?",
  "(a + b) / 2",
  "a + b / 2",
  "a / 2 + b"
 ],
 [
  "Tuổi 11 nằm trong khoảng nào?",
  "6 đến hết 11",
  "Dưới 6",
  "Từ 12 trở lên"
 ],
 [
  "Nếu age < 6 thì giá 0. Với age = 5 chương trình đi đâu?",
  "Nhánh if",
  "Nhánh else",
  "Cả hai nhánh"
 ],
 [
  "Sau khi đã loại tuổi dưới 6, điều kiện nào nhận đúng nhóm nửa giá?",
  "age < 12",
  "age < 6",
  "age > 12"
 ],
 [
  "#Khách đúng 12 tuổi. Giá gốc 40000 đồng, từ 12 tuổi trả nguyên giá. Vé bao nhiêu?",
  "40000"
 ],
 [
  "Hai nhánh xử lý age < 6 và age > 6. Tuổi nào bị bỏ sót?",
  "6",
  "5",
  "7"
 ],
 [
  "#Ba khách 5, 6, 12 tuổi lần lượt trả 0, 20000, 40000 đồng. Tổng là bao nhiêu?",
  "60000"
 ],
 [
  "Vòng for age in [5, 6, 12] duyệt age theo dãy nào?",
  "5 rồi 6 rồi 12",
  "12 rồi 6 rồi 5",
  "Chỉ giá trị 5"
 ],
 [
  "#Tổng trước là 20000, vé tiếp theo là 40000. Sau total += gia, total bằng bao nhiêu?",
  "60000"
 ],
 [
  "Đặt total = 0 ở mỗi lượt lặp sẽ làm gì?",
  "Mất phần tổng các lượt trước",
  "Tăng gấp đôi tổng",
  "Tự sắp xếp tuổi"
 ],
 [
  "#Khởi tạo tổng bằng 0. Danh sách khách rỗng cho tổng bao nhiêu?",
  "0"
 ],
 [
  "Khi Python báo ValueError lúc int(\"mười\"), cần nhìn đâu trước?",
  "Dòng đổi kiểu và giá trị đầu vào",
  "Màu chữ trong trình sửa",
  "Tên thư mục"
 ],
 [
  "int(age_text) lỗi với đầu vào “6a”. Biến cần xem là gì?",
  "age_text trước khi đổi kiểu",
  "Tên hàm print",
  "Số vòng đã in"
 ],
 [
  "Sau khi tự thử mà vẫn sai, lời nhờ nào giúp học?",
  "Đưa ca lỗi và hỏi gợi ý kiểm một bước",
  "Xin đáp án để chép",
  "Bỏ kết quả đã thử"
 ],
 [
  "Để phân biệt sai tại ngưỡng 6 với sai tại ngưỡng 12, thử cặp nào?",
  "6 và 12 tuổi",
  "2 và 3 tuổi",
  "18 và 19 tuổi"
 ],
 [
  "AI bảo lỗi ở ngưỡng 12 nhưng ca 12 cho giá đúng. Em ghi gì?",
  "Ca 12 và kết quả bác bỏ giả thuyết này",
  "Xóa phép thử",
  "Chấp nhận mọi gợi ý"
 ]
];
