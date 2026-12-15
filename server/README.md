# Nhận xét bài làm qua LLM proxy

[Gia sư Tiếng Anh từ mẫu giáo lớn đến lớp 9](../docs/Gia-su-Tieng-Anh.md) dùng cùng cấu hình nhận xét cho 240 bài. Mã khối 0 là mẫu giáo lớn. Nhiệm vụ gọi tên có thể chỉ cần một từ. Các bài phản hồi lớp 8–9 cho phép học sinh bảo vệ cách hiểu khác mẫu bằng dữ kiện. Khi học sinh bấm gửi, trang chuyển riêng câu trả lời hiện tại (tối đa 600 ký tự), lớp, tình huống, nhiệm vụ, mẫu, mức hỗ trợ, kỹ năng cần luyện nếu có và dấu hiệu đang thử lại. AI trả về ý kiến tiếng Việt và một lời đáp tiếng Anh. Ở lượt vận dụng hoặc lượt cuối của câu chuyện nhiều lượt, AI có thể kèm một câu hỏi tiếp theo trong tình huống giả định. Ứng dụng không gửi tệp ghi âm, tên hồ sơ hay lịch sử hội thoại. Nội dung do học sinh gõ được gửi theo lựa chọn của em. Bản chép được tạo tại thiết bị bằng bộ nhận dạng hiện có.

Trong **Giao tiếp** và **Nhiệm vụ**, chế độ giọng nói tự chép và so khớp trên thiết bị. Chỉ nút gửi AI mới tạo yêu cầu nhận xét. Ngữ cảnh câu chuyện gồm lời mở đầu, nhãn nhánh đã chọn và các lời Cú soạn sẵn đến lượt hiện tại. Nhiệm vụ dùng mục tiêu và các lời dẫn đến bước hiện tại. Những câu do học sinh tự nói hoặc gõ ở lượt trước không đi kèm. Lượt tự đối chiếu, người lớn xác nhận, khớp mẫu và AI được ghi riêng. Không cần AI để học, xem bản đồ hoặc khôi phục tiến độ.

Có thể kiểm tra dữ liệu và quy tắc trong PowerShell ở thư mục dự án bằng `node --test --test-reporter=spec (Get-ChildItem -Path server/*.test.mjs).FullName`. Bộ thử dùng dữ liệu giả lập, bao gồm 240 câu kiểm tra có hỗ trợ, 480 nhánh hội thoại, 60 nhiệm vụ, bản đồ kỹ năng, lịch hẹn và bản sao lưu. Khi thử giao diện, dùng một hồ sơ thử nghiệm và [hướng dẫn học cùng gia sư](../docs/Gia-su-Tieng-Anh.md).

Trong bài tập viết, học sinh bấm **Gửi câu trả lời để AI nhận xét** để gửi câu tiếng Anh đã gõ hoặc sửa từ bản nhận dạng trong English Studio, hoặc câu trả lời ở các tiết 1–34 trong Pixel Lab. Yêu cầu gồm môn, lớp, tiết, nhiệm vụ, tiêu chí và bài làm tối đa 4.000 ký tự. Môn tiếng Anh gửi thêm lời thoại mẫu và nội dung bài nghe bằng chữ. Tên hồ sơ và bản thu âm ở lại trên thiết bị. Nội dung học sinh tự nhập sẽ được gửi nguyên văn.

Trong bài kiểm tra Pixel Lab, **Nộp bài và xem điểm** kích hoạt nhận xét AI tự động sau khi trình duyệt đã lưu điểm. Proxy nhận khối lớp, chủ đề, câu hỏi của lượt thi, câu học sinh trả lời, đáp án và kết quả đúng/sai. Ở bài thi giai đoạn 6, AI còn nhận tóm tắt lần nộp gần nhất của từng giai đoạn tính đến lượt thi cuối khóa đang xem. Giai đoạn còn thiếu được đánh dấu riêng. Nhận xét và gợi ý ôn tập được lưu theo lượt thi trong hồ sơ cục bộ. Khi mở kết quả cũ chưa có nhận xét, trang cũng tự lấy nhận xét. Nếu proxy tạm ngừng, trang vẫn hiện điểm và cho thử nhận xét lại.

## Số liệu Tiếng Anh qua PostHog

Xem [hướng dẫn cấu hình và 5 truy vấn theo dõi](../docs/PostHog-Tieng-Anh.md). Dịch vụ tùy chọn `node server/posthog.mjs` đọc `posthog_endpoint` và `posthog_key` trong `.env`. Dùng `node server/posthog.mjs --check` để kiểm tra tại chỗ. Khi sử dụng, tiến trình này cần chạy sau Nginx trên cùng máy. Không đưa hai biến vào tệp cấu hình nhận xét AI.

## Triển khai trên k12.vnest.vn

1. Đặt dự án ở `/var/www/k12`. Đặt `.env` ở gốc dự án với các trường `base_url`, `wire_api=responses`, `model`, `experimental_bearer_token` và tùy chọn `model_reasoning_effort`. `base_url` là URL gốc HTTPS của API, ví dụ `https://proxy.example/v1`. Giới hạn quyền đọc tệp gốc cho người triển khai.
2. Chạy lệnh sau ở gốc dự án với Node.js 20.18+ hoặc 22 LTS trở lên.

   ```sh
   node server/prepare-client.mjs
   ```

   Lệnh sinh `assets/assessment-config.json` cho trình duyệt và `nginx/assessment-upstream.inc` cho Nginx. Hai tệp này và `.env` đã được loại khỏi Git. Có thể tạo chúng trước rồi chuyển cùng bản triển khai. Riêng phần nhận xét AI chỉ dùng Node lúc tạo cấu hình.
3. Nạp `nginx/k12.vnest.vn.conf` trong khối `http` của Nginx trên **máy chủ triển khai**. Nếu dùng thư mục web khác, sửa cả `root` và đường dẫn `include`. Kiểm tra đường dẫn chứng thư của domain và gói CA hệ thống dùng để xác minh TLS của proxy. Kiểm tra cấu hình rồi reload Nginx trên máy chủ.
4. Mở một tiết học, gửi câu trả lời mẫu và kiểm tra nhận xét trong hồ sơ sau khi tải lại trang. Nếu từng triển khai dịch vụ systemd `k12-assessment`, có thể dừng dịch vụ đó sau khi xác nhận luồng mới hoạt động.

**Quyền sử dụng khóa.** Trình duyệt nhận Bearer token để tự gắn vào yêu cầu. Bất kỳ ai truy cập được trang đều có thể đọc và dùng lại token, kể cả khi tệp `.env` bị chặn qua HTTP. Với trang công khai, dùng token riêng cho K12 với hạn mức và quyền truy cập model phù hợp ở phía proxy. Giới hạn theo IP của Nginx chỉ áp dụng cho yêu cầu qua domain K12.

## Đường đi của yêu cầu

Mặc định, trình duyệt gửi `POST /api/assess` cùng origin, với header `Authorization: Bearer …` và nội dung theo Responses API. Nginx chuyển tiếp đến đúng `{base_url}/responses` qua HTTPS. Chế độ này dùng được khi proxy chưa hỗ trợ CORS. Bài tập viết nhận mức đạt, nhận xét và gợi ý. Bài kiểm tra nhận nhận xét, gợi ý và liên kết tới tiết nên luyện. Trình duyệt lưu kết quả cùng bài làm trong hồ sơ cục bộ. Khi AI gián đoạn, học sinh vẫn có thể hoàn thành bài.

Để trình duyệt gọi thẳng domain proxy, bật CORS ở proxy cho origin `https://k12.vnest.vn`. Proxy cần trả thành công cho preflight `OPTIONS`, cho phép `POST` và hai header `Authorization`, `Content-Type`, đồng thời trả `Access-Control-Allow-Origin` trên phản hồi thực tế. Sau đó chạy:

```sh
node server/prepare-client.mjs --direct
```

Triển khai hai tệp vừa tạo và reload Nginx. Lúc này frontend dùng URL HTTPS của proxy và đường chuyển tiếp trên K12 trả 404. Để quay về đường cùng origin, chạy lại lệnh mặc định rồi reload Nginx. Khi thay khóa hoặc model, chạy lại lệnh đúng chế độ và cập nhật tệp cấu hình. Frontend đọc cấu hình mới ở lần gửi tiếp theo. Khi đổi đích proxy, thay cả hai tệp và reload Nginx trong cùng lần triển khai.

Nếu gặp lỗi 401 hoặc 403, kiểm tra hiệu lực và quyền của khóa. Mã 429 cho biết đã chạm hạn mức. Nếu trình duyệt báo lỗi kết nối ở chế độ trực tiếp, kiểm tra CORS cho cả preflight và POST. Ứng dụng gửi `store: false` trong mỗi yêu cầu. Thời gian lưu nhật ký ở dịch vụ proxy do bên vận hành dịch vụ quản lý.

## Đọc chữ từ ảnh chụp

Nút **Nhập từ ảnh** ở các ô viết mở hai lựa chọn. **Chụp bài** mở khung ngắm trong trang qua HTTPS, ưu tiên camera sau bằng `facingMode: {ideal: "environment"}`. Khi trình duyệt thiếu quyền hoặc không có khung ngắm, bộ chọn ảnh chụp dùng `capture="environment"` để gợi ý camera sau của thiết bị. **Chọn ảnh có sẵn** mở thư viện. Học sinh xem trước, bấm **Đọc chữ từ ảnh**, sửa bản chép rồi chọn **Chèn vào bài**. Bản chép đi qua cùng cơ chế lưu với nội dung gõ tay.

Chế độ cùng origin dùng `POST /api/ocr`, cho phép JSON tối đa 2 MiB. Chế độ trực tiếp dùng URL Responses đã cấu hình. Model và proxy cần nhận được `input_image` dạng data URL. Mỗi yêu cầu mang một ảnh JPEG đã thu nhỏ trong trình duyệt, cạnh dài tối đa 2.048 px. Ứng dụng gửi `store: false`, giữ ảnh trong bộ nhớ khi hộp thoại mở. Hồ sơ và bản sao lưu chỉ chứa phần chữ đã chèn.

Khi triển khai, chép cả `nginx/assessment-relay.inc` cùng `nginx/k12.vnest.vn.conf` mới rồi kiểm tra và reload Nginx **trên máy chủ**. Include dùng chung chuyển hai đường dẫn tới cùng proxy và giữ mức 32 KiB cho bài chấm chữ. Tệp cấu hình client hiện có vẫn dùng được nếu đích proxy và thông tin xác thực giữ nguyên.

## Độ trễ và lỗi 504

Khi tạo cấu hình, các mức suy luận chung `medium`, `high`, `xhigh` và `ultra` được hạ xuống `low` cho tác vụ nhận xét ngắn. Nếu model có quy ước riêng, đặt `assessment_reasoning_effort` trong `.env` để chọn mức model hỗ trợ. Model chưa cấu hình mức suy luận tiếp tục dùng mặc định của proxy. Sau khi cập nhật phiên bản này, chạy lại `node server/prepare-client.mjs` trên máy chủ để tệp cấu hình nhận giá trị mới. Nếu đang dùng chế độ trực tiếp, thêm `--direct` như lúc triển khai ban đầu.

Khi dịch vụ trả HTTP 504, trình duyệt tự gửi lại cùng nội dung một lần. Mỗi lượt có tối đa 95 giây chờ. Nếu lượt thứ hai cũng lỗi, học sinh có thể gửi lại thủ công. Điểm thi được lưu ngay khi nộp. Trình duyệt giữ bản viết còn đang luyện theo hồ sơ.

Với đường chuyển tiếp cùng origin, sau khi nạp cấu hình Nginx mới, tra `/var/log/nginx/k12-assessment.log` theo giờ và mã `X-Request-ID` của phản hồi. Mã này cũng được gửi tới proxy phía sau để ghép hai nhật ký. So sánh `total`, `upstream_time`, `upstream_status` và error log của Nginx để xác định tầng trả 504. Nhật ký thời gian chỉ ghi mã yêu cầu, trạng thái và thời lượng.
