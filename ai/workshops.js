"use strict";

// These IDs are also used in bookmarks and family backups.
const aiWorkshops = {
  "thiet-ke-giao-dien": {
    preparation: "Figma AI: người từ 18 tuổi thao tác.",
    tool: "Figma Make", title: "Thiết kế giao diện app đổi sách",
    idea: "Bạn muốn đọc giới thiệu sách trước khi hẹn đổi. Em hãy thiết kế hai nút để bạn biết lần bấm nào tạo phiếu hẹn.",
    material: "Ngày hội đổi sách giả định diễn ra tại Thư viện Mây, thứ Bảy từ 8 đến 10 giờ. Trên kệ có hai cuốn: “Cá voi xanh” và “Khu vườn nhỏ”. Người tham dự muốn xem sách trước rồi mới hẹn đổi. Hẹn trên app chỉ là bước chuẩn bị; đến ngày hội, bạn vẫn mang sách tới bàn Nhận sách để lấy phiếu.",
    steps: [
      "Vẽ ba khung điện thoại trên giấy, đặt tên Tìm sách, Chi tiết và Hẹn đổi. Cho người lớn dùng lời nhờ mẫu trong một tệp Figma Make mới để dựng ba màn hình.",
      "Mở phần xem thử. Chọn “Cá voi xanh”, kiểm tra trang chi tiết và xem tên sách có được giữ đúng đến màn hẹn hay không. Quay lại và thử với “Khu vườn nhỏ”.",
      "Đưa bản mẫu cho bạn với nhiệm vụ “Hẹn đổi cuốn Khu vườn nhỏ”. Để bạn tự bấm. Ghi nơi bạn chần chừ, đổi nhãn ở đó rồi cho bạn thử lại. Có thể thực hiện lượt thử này ngay trong khung K12 bên dưới."
    ],
    prompt: "Tạo bản mẫu app tiếng Việt cho Ngày hội đổi sách tại Thư viện Mây. Có ba màn hình điện thoại: danh sách hai cuốn “Cá voi xanh” và “Khu vườn nhỏ”, chi tiết cuốn vừa chọn, và phiếu hẹn ghi đúng tên cuốn cùng thời gian thứ Bảy 8–10 giờ. Cho phép quay lại chọn cuốn khác. Dùng dữ liệu giả định, không yêu cầu đăng nhập hay số điện thoại. Mỗi nút ghi rõ hành động.",
    sample: "Hai nút liên tiếp đều ghi “Chọn”. Mây định xem thêm về “Cá voi xanh” nhưng ngại bấm vì sợ đặt hẹn ngay.",
    question: "Em đặt tên hai nút theo thứ tự nào?",
    options: ["“Xem chi tiết” rồi “Hẹn đổi cuốn này”", "“Chọn cuốn này” rồi “Chọn sách khác”", "“Hẹn đổi cuốn này” rồi “Xem chi tiết”"],
    reason: "“Xem chi tiết” cho bạn đọc thêm trước khi quyết định. Nút hẹn đổi nêu rõ việc sẽ xảy ra ở bước tiếp theo.",
    task: "Đặt tên nút rồi nhờ bạn hẹn đổi “Khu vườn nhỏ”. Quan sát lần bấm đầu. Nếu bạn do dự, sửa một nhãn. Thử lại với “Cá voi xanh”.",
    worksheet: {kind:"prototype", fields:[
      {id:"details",label:"Nhãn nút trên danh sách",hint:"Ví dụ: Xem chi tiết",limit:48},
      {id:"booking",label:"Nhãn nút trên trang chi tiết",hint:"Ví dụ: Hẹn đổi cuốn này",limit:48}
    ]},
    access: "Theo điều khoản Figma, người dùng Figma AI phải từ 18 tuổi. Khi dạy trẻ, người lớn đủ điều kiện trực tiếp dùng Make, học sinh vẽ, đặt nhãn và thử bản mẫu trên K12. Người lớn dùng Uizard Autodesigner cũng có thể dựng ba màn hình từ cùng đề bài.",
    site:"https://www.figma.com/make/", sources:[
      ["Tạo tệp Figma Make","https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file"],
      ["Điều khoản Figma, mục 2.1","https://www.figma.com/legal/tos/"],
      ["Cách dựng nhiều màn hình bằng Uizard","https://uizard.io/autodesigner/"]
    ]
  },
  "viet-bao-truong": {
    preparation: "Gemini trong Docs: cần tài khoản có tính năng AI.",
    tool: "Google Docs với Gemini", title: "Viết bài cho báo trường",
    idea: "Em là phóng viên ngày hội đổi sách. Từ ghi chép tại chỗ, hãy viết bản tin để bạn đọc hình dung được một lượt đổi sách diễn ra thế nào.",
    material: "Sổ tay phóng viên · Tình huống hư cấu\nLịch và địa điểm: thứ Bảy, 8–10 giờ, Thư viện Mây.\nQuan sát: ở bàn Nhận sách, người trực kiểm tra sách sạch và đủ trang rồi phát phiếu. Nhãn trên kệ giúp bạn đọc tìm sách trước khi tới bàn Đổi sách.\nSổ cuối buổi: ban tổ chức tiếp nhận 32 cuốn sách, ghi nhận 26 lượt đổi. Sổ không đếm số người tham dự.\nPhỏng vấn: bạn An (nhân vật hư cấu) nói: “Mình tìm được cuốn Cá voi xanh nhờ tấm nhãn trên kệ.”",
    steps: [
      "Tạo tài liệu mới, dán sổ tay ở phần Dữ liệu mẫu rồi mở Gemini trong Docs bằng tài khoản có tính năng này. Dùng lời nhờ dưới đây để lấy ba tiêu đề và một gợi ý mở bài.",
      "Chọn góc kể: đường đi của một cuốn sách hoặc trải nghiệm tìm sách của bạn An. Tự viết đoạn dẫn trả lời việc gì, ở đâu, khi nào. Trong thân bài, dùng một chi tiết quan sát, hai con số có đơn vị và lời phỏng vấn.",
      "Đọc bản thảo với vai trò biên tập viên. So 32 với dòng ghi số cuốn, 26 với dòng ghi lượt đổi; dò từng chữ trong ngoặc kép với sổ tay. Gạch bỏ nhận xét hoặc con số chưa có nguồn rồi đọc cho một bạn nghe."
    ],
    prompt: "Chỉ dùng sổ tay phóng viên đã dán trong tài liệu. Gợi ý ba tiêu đề cho báo trường và một cách mở bài. Phân biệt số cuốn tiếp nhận với số lượt đổi. Giữ nguyên lời phỏng vấn nếu trích, đánh dấu điều chưa biết và để em tự viết phần thân bài.",
    sample: "Trợ lý đặt tiêu đề “32 học sinh đổi sách ở Thư viện Mây”. Biên tập viên nhờ em kiểm tra con số trước khi đăng.",
    question: "Tiêu đề nào khớp với sổ cuối buổi?",
    options: ["Thư viện Mây ghi nhận 26 lượt đổi sách", "Thư viện Mây đón 32 bạn đọc đến đổi sách", "Thư viện Mây đã trao 26 phiếu nhận sách"],
    reason: "Sổ ghi 32 cuốn được tiếp nhận và 26 lượt đổi. Cùng một bạn có thể đổi nhiều lượt. Sổ cũng chưa ghi số phiếu đã phát.",
    task: "Viết bản tin khoảng 200 chữ gồm tiêu đề, đoạn dẫn và thân bài. Dùng cả hai con số và trích nguyên lời An. Nhờ bạn dò ba chi tiết ấy trong sổ.",
    worksheet: {kind:"article", fields:[
      {id:"headline",label:"Tiêu đề",hint:"Chi tiết nào đáng đưa lên đầu trang?",limit:120},
      {id:"lead",label:"Đoạn dẫn",hint:"Tóm tắt sự kiện trong một hoặc hai câu.",limit:600},
      {id:"body",label:"Thân bài",hint:"Kể điều phóng viên quan sát, đối chiếu số liệu và dẫn lời An.",limit:4000}
    ]},
    access: "Gemini trong Docs cần gói Google Workspace hoặc Google AI đủ điều kiện và quyền do trường hoặc gia đình cấp. Nếu tài khoản không có tính năng này, em có thể viết và duyệt bản tin ngay trên K12 từ cùng sổ tay hư cấu.",
    site:"https://docs.google.com/document/", sources:[
      ["Viết và biên tập với Gemini trong Docs","https://support.google.com/docs/answer/13447609?hl=vi"],
      ["Gemini trong Google Tài liệu","https://workspace.google.com/products/docs/ai/"]
    ]
  },
  "lam-infographic": {
    preparation: "Napkin: người lớn phụ trách tài khoản khi học cùng trẻ nhỏ.",
    tool: "Napkin AI", title: "Làm infographic hướng dẫn đổi sách",
    idea: "Một bạn lần đầu đến ngày hội chỉ có vài giây để xem bảng hướng dẫn. Em sẽ giúp bạn biết mang gì và đi tới đâu trước.",
    material: "Nội quy giả định của Thư viện Mây · Thứ Bảy, 8–10 giờ\nChuẩn bị một cuốn sách sạch, đủ trang.\nTại bàn Nhận sách, đưa sách để người trực kiểm tra. Mỗi cuốn đạt yêu cầu được một phiếu.\nChọn sách trên kệ rồi nộp một phiếu ở bàn Đổi sách để nhận một cuốn.",
    steps: [
      "Tạo một Napkin mới, dán nội quy trong phần Dữ liệu mẫu. Chọn đoạn vừa dán và dùng biểu tượng tạo hình (AutoSpark) để xem các cách biểu diễn.",
      "Chọn sơ đồ quy trình ba bước. Rút mỗi bước còn một câu có động từ; dùng số hoặc mũi tên để thể hiện thứ tự. Giữ nguyên tên hai bàn và quy tắc một phiếu đổi một cuốn.",
      "Xem sơ đồ ở kích thước điện thoại hoặc in một trang. Đưa cho một bạn chưa đọc nội quy, hỏi bạn mang gì và đưa phiếu ở đâu. Sửa đúng nhãn làm bạn hiểu nhầm rồi thử lại."
    ],
    promptTitle:"Văn bản để tạo sơ đồ", copyLabel:"Sao chép nội quy",
    prompt: "Ngày hội đổi sách tại Thư viện Mây, thứ Bảy từ 8 đến 10 giờ. Bước 1: Mang một cuốn sạch, đủ trang. Bước 2: Đưa sách ở bàn Nhận sách để được kiểm tra; mỗi cuốn đạt yêu cầu nhận một phiếu. Bước 3: Chọn sách trên kệ và nộp một phiếu ở bàn Đổi sách để nhận một cuốn.",
    sample: "Sơ đồ AI vẽ một mũi tên từ cửa vào thẳng bàn Đổi sách. Mây tới đó với một cuốn sách trên tay và được hỏi “Phiếu của bạn đâu?”.",
    question: "Em sửa phần đầu sơ đồ thế nào?",
    options: ["Đến bàn Nhận sách, kiểm tra sách rồi lấy phiếu.", "Đến bàn Đổi sách, lấy sách mới rồi xin phiếu.", "Đến kệ chọn sách, lấy phiếu rồi mang sách đi kiểm tra."],
    reason: "Người trực bàn Nhận sách kiểm tra sách trước khi phát phiếu. Nếu bỏ qua bàn này, người tới đổi sẽ thiếu phiếu.",
    task: "Làm sơ đồ từ lúc chuẩn bị ở nhà tới lúc nhận sách mới. Che nội quy, nhờ bạn chỉ đường theo sơ đồ và sửa chỗ bạn còn phải hỏi.",
    worksheet: {kind:"flow", fields:[
      {id:"bring",label:"Bước 1 · Chuẩn bị",hint:"Mang sách như thế nào?",limit:140},
      {id:"ticket",label:"Bước 2 · Nhận phiếu",hint:"Đưa sách ở đâu, nhận được gì?",limit:140},
      {id:"exchange",label:"Bước 3 · Đổi sách",hint:"Chọn sách và dùng phiếu ở đâu?",limit:140}
    ]},
    access: "Napkin quy định điều kiện độ tuổi và khả năng giao kết hợp đồng khi đăng ký. Với trẻ nhỏ, người lớn đủ điều kiện thao tác trên Napkin, em sắp xếp và kiểm tra thông tin bằng sơ đồ trên K12.",
    site:"https://www.napkin.ai/", sources:[
      ["Tạo hình từ văn bản trong Napkin","https://help.napkin.ai/en/articles/15923699-visuals-generation"],
      ["Điều kiện sử dụng Napkin","https://www.napkin.ai/terms-conditions/"]
    ]
  },
  chatgpt: {
    preparation: "ChatGPT: dưới 13 tuổi, người lớn thao tác. Dưới 18 tuổi cần sự đồng ý của cha mẹ hoặc người giám hộ.",
    tool: "ChatGPT", title: "Xin một gợi ý để tự giải toán",
    idea: "Em muốn tự giải bài toán vườn hoa. Thử nhờ AI hỏi từng câu để em tự tìm cách vẽ sơ đồ.",
    material: "Một vườn hoa hình chữ nhật có chu vi 24 m. Chiều dài hơn chiều rộng 2 m. Tìm chiều dài và chiều rộng.",
    steps: [
      "Người đủ điều kiện sử dụng mở cuộc trò chuyện, chép đề rồi gửi lời nhờ mẫu. Nếu em dưới 13 tuổi, người lớn trực tiếp thao tác suốt bài.",
      "Thử trả lời câu hỏi của trợ lý trên giấy. Nếu câu hỏi quá khó, nhờ trợ lý dùng hình vẽ hoặc chia thành một bước nhỏ hơn.",
      "Khi đã có hai số, nhờ trợ lý hỏi cách kiểm tra. Tự thay hai số vào cả điều kiện chu vi và điều kiện hiệu."
    ],
    prompt: "Hãy làm bạn luyện toán. Hỏi mình đúng một câu về nửa chu vi, chờ mình trả lời rồi mới gợi ý tiếp. Hãy giữ đáp số đến khi mình tự tìm ra.",
    sample: "Trợ lý hỏi “Vườn có chu vi 24 m. Tổng chiều dài và chiều rộng là bao nhiêu mét?”",
    question: "Em trả lời thế nào để tiếp tục tự giải?",
    options: ["“Tổng là 12 m. Gợi ý cách dùng hiệu 2 m nhé.”", "“Tổng là 24 m. Gợi ý cách dùng hiệu 2 m nhé.”", "“Tổng là 12 m. Hãy tính cả hai cạnh giúp mình.”"],
    reason: "Chu vi gồm hai lần tổng chiều dài và chiều rộng. Chia 24 cho 2 được 12 m. Em vẫn cần tìm cách dùng phần hơn 2 m.",
    task: "Vẽ hai đoạn có tổng 12 m, một đoạn dài hơn 2 m. Tìm hai kích thước. Kiểm tra cả chu vi lẫn hiệu rồi đánh dấu bước em tự nghĩ ra.",
    access: "Trong hoạt động giáo dục cho trẻ dưới 13 tuổi, người lớn trực tiếp trò chuyện với ChatGPT. Người dùng chưa đủ 18 tuổi cần sự đồng ý của cha mẹ hoặc người giám hộ. Chỉ gửi đề giả định.",
    site: "https://chatgpt.com/", sources: [
      ["Cách viết và sửa lời nhờ", "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt"],
      ["Hướng dẫn độ tuổi của OpenAI", "https://help.openai.com/en/articles/8313401-is-chatgpt-safe-for-all-ages"]
    ]
  },
  gemini: {
    preparation: "Gemini: cần tài khoản được phép đính kèm ảnh.",
    tool: "Google Gemini", title: "Đọc biểu đồ từ một bức ảnh",
    idea: "Khi AI đọc biểu đồ thành bảng, một ô chép sai có thể làm sai cả tổng. Em thử tìm ô cần sửa trước khi tính.",
    material: "Biểu đồ mẫu ghi số cây mới trồng ở ba vườn: Vườn Mây 8 cây, Vườn Nắng 12 cây, Vườn Gió 10 cây.",
    file: ["Tải ảnh biểu đồ để thực hành", "materials/bieu-do-vuon-cay.png"],
    steps: [
      "Tải ảnh biểu đồ của bài. Trong Gemini, mở cuộc trò chuyện và dùng nút thêm tệp để đính kèm ảnh.",
      "Gửi lời nhờ mẫu. Đọc từng hàng của bảng trả về, đối chiếu với tên vườn và số trên đỉnh mỗi cột.",
      "Nếu phát hiện sai, chỉ rõ tên vườn cần đọc lại. Tự tính tổng từ các số đã kiểm rồi so với lời đáp mới."
    ],
    prompt: "Hãy đọc biểu đồ đính kèm thành bảng gồm tên vườn và số cây. Ghi “chưa đọc rõ” nếu thiếu số. Sau bảng, viết phép cộng để tính tổng.",
    sample: "Máy ghi Mây 8 cây, Nắng 12 cây, Gió 16 cây, tổng 36 cây. Các số cộng lại vừa khớp.",
    question: "Đối chiếu với biểu đồ gốc, em sửa thế nào?",
    options: ["Sửa Gió thành 10 cây và tính lại được 30 cây.", "Giữ số của từng vườn và sửa tổng thành 30 cây.", "Sửa Nắng thành 6 cây để tổng còn đúng 30 cây."],
    reason: "Cột Gió ghi 10 cây. Sau khi sửa ô đó, em cộng 8, 12 và 10 được 30. Chỉ sửa tổng sẽ khiến bảng tự mâu thuẫn.",
    task: "Lập lại bảng ba hàng từ biểu đồ. Viết một câu so sánh hai vườn, nêu mức chênh lệch và chỉ hai cột em đã dùng.",
    access: "Việc đính kèm tệp phụ thuộc vào tài khoản Gemini. Gia đình kiểm tra quyền trong Family Link, trường kiểm tra quyền do quản trị viên cấp. Chỉ dùng ảnh mẫu, tránh ảnh có thông tin lớp hoặc khuôn mặt.",
    site: "https://gemini.google.com/", sources: [
      ["Thêm và phân tích tệp", "https://support.google.com/gemini/answer/14903178?hl=vi"],
      ["Điều kiện truy cập Gemini", "https://support.google.com/gemini/answer/13278668?hl=vi"]
    ]
  },
  notebooklm: {
    preparation: "Sổ tay Google: kiểm tra quyền tài khoản trường hoặc gia đình.",
    tool: "Gemini Notebook (NotebookLM)", title: "Tạo thẻ ôn từ tài liệu có sẵn",
    idea: "Em sẽ làm bộ thẻ để bạn ôn nội quy thư viện. Bạn cần lật thẻ là tìm được dòng làm căn cứ cho câu trả lời.",
    material: "Phiếu A · Thư viện Mây mở từ 8 giờ đến 11 giờ thứ bảy. Bạn đọc dùng sách tại chỗ.\nPhiếu B · Mỗi bàn đọc có bốn chỗ ngồi. Bạn đọc trả sách vào xe đẩy trước khi ra về.",
    steps: [
      "Tạo sổ tay mới. Chọn thêm nguồn dạng văn bản, dán riêng Phiếu A và Phiếu B thành hai nguồn có tên tương ứng.",
      "Chọn hai nguồn vừa tạo rồi gửi yêu cầu mẫu trong phần trò chuyện của sổ tay.",
      "Mở từng trích dẫn và dò câu gốc. Sửa thẻ nào suy diễn vượt tài liệu. Đảo mặt thẻ rồi tự trả lời."
    ],
    prompt: "Tạo hai thẻ hỏi đáp ngắn về thư viện, mỗi thẻ dựa vào một phiếu. Ghi nguồn cho từng đáp án. Có được mang sách về nhà không? Hãy dẫn câu làm căn cứ.",
    sample: "Thẻ do AI tạo ghi “Sau 11 giờ được mang sách về” và dẫn Phiếu A. Bạn đọc không tìm thấy câu ấy.",
    question: "Cách sửa nào bám sát tài liệu?",
    options: ["Ghi “Bạn đọc dùng sách tại chỗ” và dẫn Phiếu A.", "Ghi “Sau 11 giờ được mượn về” và dẫn Phiếu B.", "Ghi “Được mang về bốn cuốn” và dẫn Phiếu B."],
    reason: "Phiếu A nói rõ nơi dùng sách. Con số bốn ở Phiếu B chỉ chỗ ngồi. Nhãn nguồn chỉ hữu ích khi nội dung thẻ khớp với nguồn.",
    task: "Làm hai thẻ, mỗi thẻ dùng một phiếu. Ghi câu hỏi ở mặt trước, đáp án và cụm từ làm căn cứ ở mặt sau. Thêm một câu mà cả hai phiếu đều chưa trả lời.",
    access: "Với tài khoản trường học, quản trị viên cần bật dịch vụ. Theo hướng dẫn của Google, tại Việt Nam người dùng cần từ 15 tuổi để tự quản lý tài khoản Google cá nhân. Chỉ thêm tài liệu được phép chia sẻ.",
    site: "https://notebook.google.com/", sources: [
      ["Dùng nguồn và trích dẫn trong sổ tay", "https://support.google.com/gemininotebook/answer/16164461?hl=vi"],
      ["Độ tuổi tự quản lý tài khoản Google", "https://support.google.com/accounts/answer/1350409?hl=vi"]
    ]
  },
  perplexity: {
    preparation: "Perplexity: người từ 18 tuổi và đã thành niên thao tác.",
    tool: "Perplexity", title: "Kiểm chứng một câu trả lời trên web",
    idea: "Một câu trả lời có thể dẫn đúng tên tài liệu nhưng giải thích sai ý trong đó. Em hãy kiểm tra lời giải về các pha của Mặt Trăng.",
    material: "Em cần giải thích cho bạn vì sao hình dạng phần sáng của Mặt Trăng thay đổi khi nhìn từ Trái Đất. Trong mục thông tin về Mặt Trăng, NASA mô tả rằng khi Mặt Trăng quay quanh Trái Đất, ta thấy những phần được chiếu sáng khác nhau.",
    steps: [
      "Người lớn mở Perplexity và nhập câu hỏi mẫu. Học sinh dự đoán câu trả lời trước khi xem kết quả.",
      "Chọn trích dẫn sau câu nói về nguyên nhân các pha. Mở trang gốc, kiểm tra cơ quan xuất bản và tìm đoạn giải thích.",
      "Ghi lại lời khẳng định, địa chỉ nguồn và bằng chứng. Nếu đoạn trích chỉ nhắc đến nguyệt thực, tìm lại đoạn nói về các pha trong tháng."
    ],
    prompt: "Vì sao ta thấy các pha khác nhau của Mặt Trăng trong một tháng? Giải thích trong hai câu. Dẫn nguồn từ NASA và chỉ rõ đoạn giúp phân biệt pha Mặt Trăng với nguyệt thực.",
    sample: "Trợ lý viết “Mọi pha của Mặt Trăng đều do bóng Trái Đất” rồi dẫn tới tài liệu của NASA. Em đọc đoạn tóm lược ở trên.",
    question: "Cách giải thích nào phù hợp với đoạn em vừa đọc?",
    options: ["Ta nhìn thấy phần được chiếu sáng từ những góc khác nhau.", "Trái Đất che khuất một phần Mặt Trăng vào mỗi đêm.", "Mặt Trăng tự phát ra lượng ánh sáng khác nhau mỗi tối."],
    reason: "Khi Mặt Trăng chuyển động quanh Trái Đất, phần sáng ta nhìn thấy thay đổi. Đường dẫn kèm câu trả lời chưa đủ để chứng minh câu đó đúng.",
    task: "Ghi lại ý máy nói sai. Dựa vào đoạn về Mặt Trăng, viết lời giải thích cho bạn cùng lớp bằng lời em và ghi tên nguồn.",
    access: "Điều khoản Perplexity dành dịch vụ cho người từ 18 tuổi và đã thành niên tại nơi cư trú. Trong hoạt động cùng trẻ, giáo viên hoặc phụ huynh đủ điều kiện tự thao tác và cho em xem nguồn.",
    site: "https://www.perplexity.ai/", sources: [
      ["Cách Perplexity hiển thị trích dẫn", "https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work"],
      ["Điều khoản Perplexity, mục 1.1", "https://www.perplexity.ai/hub/legal/terms-of-service"],
      ["Nguồn để đối chiếu · NASA Moon Facts", "https://science.nasa.gov/moon/facts/"]
    ]
  },
  "bing-image-creator": {
    preparation: "Bing: gia đình kiểm tra quyền tạo ảnh của tài khoản.",
    tool: "Bing Image Creator", title: "Vẽ minh họa cho áp phích tiết kiệm nước",
    idea: "Em phụ trách áp phích cạnh bồn rửa tay. Một bạn đi ngang cần nhìn ra ngay việc phải làm sau khi rửa tay.",
    material: "Lớp cần một áp phích dọc nhắc khóa vòi sau khi rửa tay. Hình phải đọc được từ xa và chừa chỗ cho một dòng chữ do em viết.",
    steps: [
      "Mở Bing Image Creator ở chế độ tạo hình. Chọn khung dọc nếu giao diện có tùy chọn, rồi nhập mô tả mẫu.",
      "Chọn một bản nháp. Kiểm tra vòi đã đóng chưa, hình có đúng một vòi và có khoảng trống phía trên không.",
      "Nếu ảnh vẫn vẽ nước chảy, sửa mô tả chi tiết đó và tạo lại. Đưa ảnh đã chọn vào trang trình chiếu hoặc vẽ lại trên giấy, tự thêm dòng nhắc."
    ],
    prompt: "Minh họa phẳng khổ dọc cho sân trường. Một bàn tay vừa khóa một vòi nước, bên dưới vòi khô ráo. Nền sáng, hai màu tương phản, chừa khoảng trống phía trên để thêm tiêu đề. Không vẽ chữ hay logo.",
    sample: "Máy đưa hai bản. A vẽ vòi đang chảy, chữ phủ lên hình. B vẽ tay đang khóa vòi, phía trên còn một khoảng trống.",
    question: "Em chọn cách nào để cả hình lẫn chữ cùng nhắc đúng việc?",
    options: ["Dùng B, thêm lời nhắc rồi thử nhìn từ xa.", "Dùng A, phóng to chữ che phần vòi nước.", "Dùng B, viết tên lớp vào chỗ dành cho lời nhắc."],
    reason: "B cho thấy động tác cần làm và có chỗ đặt lời nhắc. Nhìn từ xa giúp em phát hiện chữ quá nhỏ hoặc khó đọc.",
    task: "Dựa vào mô tả bản B, em tự vẽ áp phích dọc hoặc dùng ảnh vừa tạo. Thêm lời nhắc tối đa sáu từ và ghi ai tạo hình. Lùi vài bước, nhờ bạn nói việc cần làm.",
    access: "Người lớn có thể nhập mô tả và cho trẻ chọn bản nháp. Khi dịch vụ hỏi đăng nhập, dùng tài khoản đủ điều kiện. Với bài này chỉ cần văn bản và hình tưởng tượng.",
    site: "https://www.bing.com/images/create", sources: [
      ["Cách tạo hình trên Bing", "https://www.bing.com/images/create/ai-image-generator"],
      ["Điều khoản của Bing Image Creator", "https://www.bing.com/new/termsofuseimagecreator"]
    ]
  },
  "teachable-machine": {
    preparation: "Công cụ thật: dùng máy tính và bộ ảnh mẫu.",
    tool: "Google Teachable Machine", title: "Dạy máy phân biệt hình tròn và hình vuông",
    idea: "Một hình vuông vẫn có bốn góc vuông khi xoay nghiêng. Em hãy thử xem máy còn nhận ra hình đó ở góc mới không.",
    material: "Bộ ảnh mẫu có hai thư mục huấn luyện, mỗi thư mục 30 ảnh. Thư mục test chứa sáu ảnh riêng để kiểm tra.",
    file: ["Tải bộ ảnh hình học (.zip)", "materials/hinh-hoc.zip"],
    steps: [
      "Giải nén bộ ảnh. Trên máy tính, mở Teachable Machine, chọn Image Project và Standard image model. Đổi tên hai nhóm thành Tròn và Vuông.",
      "Dùng Upload để thêm ảnh từ train/tron và train/vuong vào đúng nhóm. Chọn Train Model và chờ trình duyệt báo đã huấn luyện xong.",
      "Trong Preview, đổi đầu vào sang File. Thử lần lượt sáu ảnh trong test. Ghi tên ảnh, nhãn em nhìn thấy và nhãn máy dự đoán. Giữ riêng sáu ảnh này nếu thử huấn luyện lại."
    ],
    prompt: "",
    sample: "Trong sáu ảnh để kiểm tra, máy đoán đúng năm ảnh. Ảnh thứ sáu là hình vuông xoay nghiêng, máy lại gọi là hình tròn.",
    question: "Em làm gì để máy học thêm mà vẫn kiểm tra được trên ảnh lạ?",
    options: ["Thêm ảnh xoay khi học, dùng ảnh mới để thử.", "Cho máy học sáu ảnh thử rồi chấm lại sáu ảnh đó.", "Đổi tên hình vuông thành hình tròn theo lời máy."],
    reason: "Khi máy đã học từ một ảnh, đoán đúng ảnh ấy chưa cho biết máy xử lý ảnh lạ ra sao. Em cần một bộ thử riêng.",
    task: "Kẻ sáu hàng để ghi hình thật, lời máy đoán và kết quả. Dùng ảnh thử hoặc vẽ lại năm lượt đúng, một lượt sai như trên. Đề xuất một góc xoay mới để thử.",
    access: "Người lớn có thể thao tác trên máy tính trong lúc trẻ phân nhóm và đoán nhãn. Dùng chế độ nhập tệp với bộ hình học của bài. Bài thực hành kết thúc ở phần xem thử mô hình.",
    site: "https://teachablemachine.withgoogle.com/train/image", sources: [
      ["Giới thiệu của Google Creative Lab", "https://experiments.withgoogle.com/teachable-machine"],
      ["Hỏi đáp về dữ liệu và cách huấn luyện", "https://teachablemachine.withgoogle.com/faq"]
    ]
  },
  "google-translate": {
    preparation: "Công cụ thật: chỉ cần hai câu mẫu và trình duyệt.",
    tool: "Google Dịch", title: "Chọn nghĩa của từ qua cả câu",
    idea: "Cùng một từ tiếng Anh có thể chỉ con vật trong câu này và đồ vật trong câu khác. Em sẽ giúp máy dịch chọn nghĩa của từ “bat”.",
    material: "Câu A: A bat flew out of the cave.\nCâu B: I hit the ball with a bat.",
    steps: [
      "Mở Google Dịch, chọn tiếng Anh sang tiếng Việt. Nhập riêng từ bat rồi đoán hai hình em có thể vẽ cho từ đó.",
      "Thay từ đơn bằng cả câu A, sau đó thử câu B. So hai bản dịch và chỉ vào những từ giúp em phân biệt nghĩa.",
      "Nhấn biểu tượng loa cạnh câu tiếng Anh để nghe mẫu. Đọc lại hoặc vẽ vật được nói đến trong từng câu."
    ],
    prompt: "",
    sample: "Máy dịch câu A là “Một con dơi bay ra khỏi hang” và câu B là “Tôi đánh bóng bằng một con dơi”.",
    question: "Cách sửa nào phù hợp với hành động trong câu B?",
    options: ["Dùng “gậy” vì nhân vật đang đánh bóng.", "Dùng “dơi” vì cả hai câu có từ “bat”.", "Dùng “bóng” vì trong câu có từ “ball”."],
    reason: "Trong câu B, “hit the ball with” cho biết nhân vật dùng một vật để đánh bóng. Câu A có hành động bay ra khỏi hang nên “bat” mang nghĩa khác.",
    task: "Làm hai thẻ cho từ “bat”. Chép mỗi câu lên một thẻ, gạch chân cụm từ giúp em chọn nghĩa rồi vẽ minh họa ở mặt sau.",
    access: "Hai câu mẫu dùng được ở chế độ dịch văn bản trên web. Trẻ nhỏ có thể chỉ vào hình và nghe người lớn đọc. Dùng câu mẫu khi thử dịch, giữ tin nhắn riêng của gia đình ngoài bài tập.",
    site: "https://translate.google.com/", sources: [
      ["Dịch văn bản và nghe bản dịch", "https://support.google.com/translate/answer/6142478?hl=vi&co=GENIE.Platform%3DDesktop"]
    ]
  },
  "quick-draw": {
    preparation: "Chơi trực tuyến: nét vẽ có thể vào bộ dữ liệu công khai.",
    tool: "Quick, Draw!", title: "Vẽ vài nét để máy đoán",
    idea: "Em có thể khiến bạn đổi lời đoán khi em thêm một chi tiết không? Thử đóng vai máy đoán hình với một bạn.",
    material: "Chuẩn bị giấy bút. Vẽ một vòng tròn trước. Với một nét ngắn và một nét dài bên trong, em có thể biến nó thành mặt đồng hồ.",
    steps: [
      "Mở Quick, Draw! và bắt đầu một lượt chơi. Nhờ người lớn đọc tên đồ vật mà trò chơi yêu cầu vẽ trong 20 giây.",
      "Vẽ đường bao trước, nghe lời máy đoán, rồi thêm chi tiết đặc trưng. Ghi nhớ nét em vừa thêm lúc máy đổi lời đoán.",
      "Cuối lượt, xem lại một hình. So hình của em với một ví dụ cùng loại trong bộ sưu tập bản vẽ của trò chơi."
    ],
    prompt: "",
    sample: "Mây vẽ một vòng tròn. Máy đoán là bánh xe. Khi Mây thêm hai kim ở giữa, máy đoán là đồng hồ.",
    question: "Muốn thử xem hai kim có làm máy đổi lời đoán, em so hai hình nào?",
    options: ["Hai vòng tròn cùng cỡ, chỉ một hình có kim.", "Hai đồng hồ khác màu và có kim dài khác nhau.", "Hai vòng tròn khác cỡ, cả hai cùng chưa có kim."],
    reason: "Hai hình chỉ khác nhau ở đôi kim nên em dễ tìm ra chi tiết có thể khiến lời đoán thay đổi.",
    task: "Vẽ một đồ vật khác, che một chi tiết rồi nhờ bạn đoán. Mở chi tiết đó ra, hỏi lại và ghi cả hai lần đoán, kể cả khi bạn giữ nguyên câu trả lời.",
    access: "Quick, Draw! cho biết nét vẽ được đóng góp vào bộ dữ liệu công khai. Khi chơi thật, chỉ vẽ đồ vật theo đề. Có thể dùng giấy nếu gia đình muốn giữ hình vẽ tại nhà.",
    site: "https://quickdraw.withgoogle.com/", sources: [
      ["Cách trò chơi nhận dạng nét vẽ", "https://experiments.withgoogle.com/quick-draw"],
      ["Bộ sưu tập nét vẽ công khai", "https://quickdraw.withgoogle.com/data"]
    ]
  },
  claude: {
    preparation: "Claude cá nhân: người lớn đủ điều kiện (từ 18 tuổi) thao tác.",
    tool: "Claude", title: "So sánh lượt mượn sách mỗi ngày",
    idea: "Góc sách mở nhiều ngày hơn có thể có nhiều lượt mượn hơn. Em sẽ kiểm tra xem thứ hạng có thay đổi khi tính theo ngày mở cửa.",
    material: "Góc Mây mở 3 ngày và có 18 lượt mượn. Góc Nắng mở 5 ngày và có 20 lượt. Góc Gió mở 2 ngày và có 12 lượt. Mỗi dòng trong tệp CSV bên dưới ứng với một góc sách.",
    file: ["Tải bảng mượn sách mẫu (.csv)", "materials/luot-muon-sach.csv"],
    steps: [
      "Người lớn tải tệp CSV, mở cuộc trò chuyện trong Claude rồi dùng nút thêm tệp để đính kèm bảng. Học sinh dự đoán góc sách nào đông nhất theo số lượt mỗi ngày.",
      "Người lớn gửi lời nhờ mẫu. Cùng xem trợ lý đã lấy đúng số lượt làm tử số và số ngày mở làm mẫu số ở từng dòng chưa.",
      "Tự chia lại ba phép tính. Nếu bản trả lời chỉ nêu một góc sách đứng đầu, yêu cầu trợ lý kiểm tra các trường hợp bằng nhau."
    ],
    prompt: "Dùng bảng mượn sách đính kèm. Với từng góc, ghi phép chia lượt mượn cho số ngày mở, kèm đơn vị. Góc nào có trung bình cao nhất? Liệt kê cả các góc bằng điểm.",
    sample: "Máy chọn Nắng vì có 20 lượt mượn. Lớp muốn biết góc nào có số lượt mượn trung bình cao nhất trong một ngày mở cửa.",
    question: "Kết quả nào trả lời đúng câu hỏi của lớp?",
    options: ["Mây và Gió cùng đạt 6 lượt mỗi ngày.", "Nắng đứng đầu với 20 lượt trong 5 ngày.", "Mây đứng đầu vì có nhiều lượt hơn Gió."],
    reason: "Mây có 18 chia 3 bằng 6. Gió có 12 chia 2 cũng bằng 6. Nắng có 20 chia 5 bằng 4 lượt mỗi ngày.",
    task: "Lập bảng có tên góc sách, tổng lượt, số ngày mở và số lượt trung bình mỗi ngày. Nêu nơi dẫn đầu theo tổng lượt rồi theo trung bình. Ghi đủ cả hai nơi nếu bằng nhau.",
    access: "Điều khoản tài khoản Claude cá nhân yêu cầu từ 18 tuổi, hoặc cao hơn nếu nơi cư trú yêu cầu. Trong buổi học cho trẻ, giáo viên hoặc phụ huynh đủ điều kiện trực tiếp dùng Claude. Tệp mẫu chỉ chứa số liệu giả định.",
    site: "https://claude.ai/", sources: [
      ["Đính kèm CSV vào cuộc trò chuyện", "https://support.claude.com/en/articles/8241126-upload-files-to-claude"],
      ["Điều kiện độ tuổi của Anthropic", "https://www.anthropic.com/legal/consumer-terms"]
    ]
  },
  gamma: {
    preparation: "Gamma: dùng tài khoản phù hợp cùng người lớn.",
    tool: "Gamma", title: "Biến ghi chú thành ba trang trình chiếu",
    idea: "Nhóm Giấy Xanh cần ba trang trình chiếu để các lớp khác biết cách tham gia. Em phải phân biệt kế hoạch sắp làm với kết quả đã đo.",
    material: "Kế hoạch giả định của nhóm Giấy Xanh: đặt hai thùng thu giấy vào thứ Hai; chỉ nhận giấy sạch và khô; cân giấy vào thứ Sáu. Nhóm chưa cân lần nào.",
    steps: [
      "Cùng người lớn mở Gamma và tạo một bài trình chiếu. Gửi lời nhờ mẫu. Nếu giao diện dùng bộ tạo cổ điển, chọn tạo từ văn bản rồi dán nội dung.",
      "Xem dàn ý trước hoặc đọc bản nháp vừa tạo. Kiểm tra ba trang lần lượt trả lời được nhóm chuẩn bị gì, thu loại giấy nào và đo kết quả ra sao.",
      "Sửa trực tiếp câu nào nhầm kế hoạch thành kết quả. Xem thử ở chế độ trình chiếu, nhờ bạn nhắc lại việc cần làm vào thứ Sáu."
    ],
    prompt: "Tạo ba trang trình chiếu ngắn từ ghi chú sau. Trang 1 nói về hai thùng thu giấy đặt vào thứ Hai. Trang 2 hướng dẫn chỉ bỏ giấy sạch, khô. Trang 3 nêu kế hoạch cân vào thứ Sáu. Nhóm chưa cân lần nào. Giữ đúng các dữ kiện và dùng một tiêu đề cho mỗi trang.",
    sample: "Bản nháp ghi “Chúng em đã tái chế 15 kg giấy”. Khi tìm lại trong ghi chú, em chỉ thấy lịch cân.",
    question: "Em thay câu trên bằng câu nào?",
    options: ["Thứ Sáu, nhóm sẽ cân và ghi lại khối lượng giấy.", "Thứ Sáu, nhóm sẽ cân đủ 15 kg như đã dự kiến.", "Nhóm đã thu được 15 kg và sẽ cân lại vào thứ Sáu."],
    reason: "Ghi chú xác nhận thời điểm cân. Chưa có số đo hay mục tiêu 15 kg, vì vậy thay chữ “đã” bằng “sẽ” vẫn chưa đủ.",
    task: "Làm ba trang về số thùng và ngày đặt thùng, loại giấy được nhận và việc cần làm vào thứ Sáu. Dưới mỗi trang ghi chi tiết gốc em đã dùng. Nhờ bạn tìm chỗ còn thiếu số liệu.",
    access: "Người lớn có thể mở Gamma bằng tài khoản phù hợp và cho trẻ duyệt dàn ý. Dùng ghi chú hư cấu của bài, kiểm tra quyền xem trước khi chia sẻ một bài trình chiếu.",
    site: "https://gamma.app/", sources: [
      ["Tạo nội dung với trợ lý Gamma", "https://help.gamma.app/en/articles/15002203-how-do-i-create-with-agent-in-gamma"],
      ["Tạo bản trình chiếu với bộ tạo cổ điển", "https://help.gamma.app/en/articles/7838093-how-do-i-create-a-new-presentation-document-or-webpage-in-gamma"],
      ["Quyền riêng tư trong Gamma", "https://help.gamma.app/en/articles/11048534-how-does-gamma-protect-my-data-and-privacy"]
    ]
  },
  clipchamp: {
    preparation: "Clipchamp: tài khoản được cấp quyền, dùng đoạn đọc mẫu.",
    tool: "Microsoft Clipchamp", title: "Nghe lại và sửa phụ đề tự động",
    idea: "Một từ nhận sai có thể khiến cả câu lạc bộ đến nhầm ngày. Em hãy đối chiếu phụ đề với lời mời trước khi gửi cho bạn đọc.",
    material: "Đoạn đọc mẫu bằng giọng tổng hợp: “The book club meets on Thursday at four. Bring two blue books.” Em có thể nghe tại đây hoặc tải tệp để thực hành.",
    file: ["Tải đoạn đọc câu lạc bộ sách (.wav)", "materials/book-club.wav"],
    steps: [
      "Mở một dự án Clipchamp, nhập tệp âm thanh mẫu rồi kéo xuống dòng thời gian. Có thể thêm một nền màu để chữ dễ đọc.",
      "Mở mục phụ đề (CC), chọn tạo phụ đề tự động và chọn tiếng Anh cho đoạn đọc. Chờ bản chép lời xuất hiện.",
      "Phát lại đoạn cuối, so từng từ với câu mẫu rồi sửa chỗ sai trong bản chép lời. Tắt tiếng và kiểm tra xem phụ đề đã đủ thông tin để bạn đến dự chưa."
    ],
    prompt: "",
    sample: "Phụ đề tự động ghi “The book club meets on Tuesday at four. Bring too blue books.” Em có thể nghe lại hoặc dùng bản lời đọc phía trên.",
    question: "Cần sửa những từ nào để giữ đúng cả ngày hẹn và số sách?",
    options: ["Đổi Tuesday thành Thursday và too thành two.", "Đổi Tuesday thành Thursday và four thành five.", "Đổi too thành two và giữ nguyên chữ Tuesday."],
    reason: "“Thursday” là thứ Năm, còn “two” cho biết cần mang hai cuốn. “Two” và “too” nghe giống nhau nên em cần đọc cả câu.",
    task: "Viết hai dòng phụ đề đã sửa. Tắt tiếng rồi nhờ bạn dựa vào hai dòng ấy để nêu ngày, giờ, số sách và màu sách.",
    access: "Clipchamp gửi âm thanh đến dịch vụ nhận dạng giọng nói của Microsoft khi bật phụ đề tự động. Hãy dùng bản thu tổng hợp đi kèm. Với tài khoản học sinh, người lớn kiểm tra quyền truy cập của gia đình hoặc nhà trường.",
    site: "https://app.clipchamp.com/", sources: [
      ["Tạo và sửa phụ đề tự động", "https://support.microsoft.com/en-us/clipchamp/how-to-use-autocaptions-in-clipchamp"],
      ["Quản lý sự đồng ý cho tài khoản trẻ em", "https://support.microsoft.com/en-us/family-safety/managing-parental-consent"]
    ]
  },
  "github-copilot": {
    preparation: "GitHub: từ 13 tuổi hoặc mức tối thiểu tại địa phương; cần quyền Copilot.",
    tool: "GitHub Copilot", title: "Đoán kết quả của một dòng Python",
    idea: "Trước khi tin lời AI giải thích một dòng Python, em hãy xếp thẻ số để dự đoán kết quả rồi kiểm tra bằng một ví dụ nhỏ.",
    material: "Dòng Python mẫu: print(list(range(1, 4))). Em xếp các thẻ số 1, 2, 3, 4 lên bàn và đoán thẻ nào sẽ xuất hiện.",
    steps: [
      "Ghi dự đoán của em trước. Mở Copilot Chat trên GitHub bằng tài khoản có quyền sử dụng, chọn trò chuyện rồi gửi lời nhờ có dòng mã mẫu.",
      "Kiểm tra xem câu trả lời có nhắc đến cả số bắt đầu và mốc dừng không. Dùng thẻ số diễn lại quy tắc.",
      "Thay mốc dừng 4 bằng 2. Tự đoán kết quả trước khi hỏi lại hoặc chạy dòng mới trong môi trường Python của lớp."
    ],
    prompt: "Với dòng Python print(list(range(1, 4))), hãy giải thích cách range chọn số bắt đầu và mốc dừng. Hỏi mình một câu để mình tự dự đoán kết quả khi thay 4 bằng 2.",
    sample: "Trợ lý bảo “range(1, 4) lấy cả số 4”. Với bước tăng mặc định là 1, Python bắt đầu ở số đầu và dừng trước mốc cuối.",
    question: "Để thử lời giải thích, em rút ngắn dãy. Lệnh print(list(range(1, 2))) in gì?",
    options: ["[1]", "[1, 2]", "[2]"],
    reason: "Dãy bắt đầu ở 1. Số tiếp theo đã chạm mốc 2 nên dãy chỉ có số 1. Tương tự, range(1, 4) dừng ở 3.",
    task: "Dự đoán kết quả của list(range(2, 5)) và list(range(3, 3)). Kiểm tra bằng thẻ hoặc Python, rồi giải thích vì sao một danh sách rỗng.",
    access: "GitHub yêu cầu người dùng từ 13 tuổi và đáp ứng mức tối thiểu cao hơn nếu địa phương quy định. Copilot cần được bật cho tài khoản. Trẻ nhỏ dùng thẻ số cùng người lớn. Chỉ dùng dòng mã mẫu trong bài.",
    site: "https://github.com/copilot", sources: [
      ["Đặt câu hỏi bằng Copilot Chat trên GitHub", "https://docs.github.com/en/copilot/how-tos/copilot-on-github/chat-with-copilot/chat-in-github"],
      ["Điều kiện tài khoản GitHub", "https://docs.github.com/en/site-policy/github-terms/github-terms-of-service"]
    ]
  }
};
