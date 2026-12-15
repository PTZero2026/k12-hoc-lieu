# PostHog cho Tiếng Anh

Mục tiêu là tìm bước học sinh hay dừng, bài cần giảng lại và tình huống học sinh tự làm được sau 48 giờ. Mỗi lượt mở hoạt động có một mã ngẫu nhiên mới. Các tỷ lệ dưới đây tính theo **lượt học**. Không dùng số người dùng của PostHog để đếm học sinh, xếp hạng cá nhân hoặc kết luận một em tiến bộ.

## Bật và dừng chia sẻ

Gia đình chọn hồ sơ ở **Bàn học → Dành cho phụ huynh → Chia sẻ số liệu Tiếng Anh**. Cũng có thể mở trên trang học English Studio trong phần dành cho người lớn. Sau khi đọc giải thích cùng con, phụ huynh đánh dấu xác nhận rồi bấm **Bật chia sẻ cho hồ sơ này**. Chọn **Dừng chia sẻ** tại cùng vị trí để ngừng gửi mới. Học sinh dùng được đầy đủ các hoạt động khi không chia sẻ.

- Mặc định từng hồ sơ đều tắt. Lựa chọn chỉ áp dụng trên trình duyệt đó. Ứng dụng chỉ lưu phiên bản đồng ý và thời điểm đồng ý ở thiết bị. Bản sao lưu không mang theo lựa chọn này. Đặt lại hồ sơ Tiếng Anh cũng xóa lựa chọn.
- Đổi hồ sơ, rút lại đồng ý hoặc xóa lựa chọn ở thẻ khác sẽ bỏ hàng chờ và yêu cầu hủy các lượt gửi đang chạy. Dữ liệu máy chủ đã nhận không thể thu hồi bằng nút này. Khi trình duyệt gửi tín hiệu Do Not Track hoặc Global Privacy Control, ứng dụng ngừng gửi.
- Chỉ các hoạt động Tiếng Anh phát sự kiện. Mở báo cáo, xem Bàn học hoặc khôi phục tiến độ không gửi lại dữ liệu học cũ. Việc tự chọn gửi bài cho AI độc lập với tùy chọn này.

## Chuẩn bị máy chủ

Hai biến trong `.env` ở gốc dự án đủ để chạy dịch vụ. Giữ nguyên các biến nhận xét AI. Dùng **Project token** của dự án, không dùng khóa API cá nhân. Ví dụ minh họa dùng tên miền giả.

```dotenv
posthog_endpoint=https://stats.example.org
posthog_key=phc_THAY_BANG_PROJECT_TOKEN
```

`posthog_endpoint` là địa chỉ **nhận sự kiện** HTTPS của PostHog hoặc đường dẫn gốc của proxy. Dịch vụ gửi đến `/batch/` bên dưới địa chỉ đó. Với Cloud, chọn `https://eu.i.posthog.com` hoặc `https://us.i.posthog.com` đúng dự án. Với địa chỉ riêng, cần xác nhận đường dẫn này nhận POST trực tiếp, không chuyển hướng. Không thêm đường dẫn trang quản lý dự án, tham số hay thông tin đăng nhập vào URL.

| Biến tùy chọn | Tác dụng |
| --- | --- |
| `posthog_enabled=false` | Dừng dịch vụ sau khi khởi động lại. Nếu không có biến này, dịch vụ dùng hai biến bắt buộc ở trên. |
| `posthog_site_origin` | Mặc định `https://k12.vnest.vn`. Phải khớp chính xác origin HTTPS của trang học, không có dấu `/` cuối. |
| `posthog_retention_days` | Số ngày lưu đã xác nhận với đơn vị vận hành, từ 1 đến 3650. Khi để trống, trang ghi rõ chưa công bố. Biến này chỉ dùng cho thông báo. Đặt chính sách xóa dữ liệu tại PostHog. |
| `posthog_consent_version` | Số nguyên từ 1 đến 99999, mặc định 1. Tăng khi đổi mục đích, loại dữ liệu hoặc điều kiện chia sẻ. |
| `posthog_release` | Mặc định `english-1`. Đặt mã mới khi thay nội dung cần so sánh, tối đa 40 chữ cái Latin không dấu, chữ số hoặc các dấu `-_.`. |

1. Dùng Node.js có `util.parseEnv`, ví dụ Node 22 LTS. Chạy `node server/posthog.mjs --check` từ gốc dự án để kiểm tra định dạng. Lệnh không in khóa, không kết nối đến PostHog và không xác nhận được quyền ghi của dự án.
2. Trước khi nhận dữ liệu học sinh, xác nhận nơi lưu trữ, thời hạn lưu thực tế, quyền xem của đội sản phẩm, đầu mối liên hệ để xử lý yêu cầu của gia đình và quy trình lấy đồng ý phù hợp. Ô xác nhận không xác minh được danh tính người giám hộ. Giữ `.env` ngoài Git, chỉ cho tài khoản dịch vụ cần thiết đọc. Không công khai `.env`, `server/` hay `nginx/` qua web.
3. Chạy `node server/posthog.mjs` như một tiến trình thường trực cùng máy với Nginx. Tiến trình chỉ nghe `127.0.0.1:8787`. Cần khởi động lại sau khi đổi `.env`. Dịch vụ này độc lập với `node server/prepare-client.mjs`. Không đưa khóa PostHog vào tệp cấu hình trình duyệt.
4. Dùng [cấu hình Nginx](../nginx/k12.vnest.vn.conf) trong khối `http`. Kiểm tra chứng thư, đường dẫn đang dùng, chạy `nginx -t` rồi nạp lại cấu hình khi triển khai. Hai đường dẫn cùng origin là `GET /assets/analytics-config.json` và `POST /api/english-events`. Với bản chỉ phục vụ tệp tĩnh hoặc khi không có tiến trình nhận, cấu hình trả về `{"enabled":false}`.
5. Với hồ sơ thử do người lớn tạo, kiểm tra trước khi bật không có POST. Bật chia sẻ, mở một buổi học, xin gợi ý rồi hoàn thành. Đối chiếu `lesson_started`, `help_requested`, `step_completed` và `lesson_completed` trong **Activity** của dự án thử. Kiểm tra lại sau khi dừng. HTTP 204 nghĩa là đầu nhận đã trả thành công. Cần kiểm tra cả sự kiện trong PostHog để xác nhận đã vào đúng dự án.
6. Để dừng nhanh, dừng tiến trình nhận. Có thể đặt `posthog_enabled=false` cho các lần khởi động sau. Nếu đổi dự án, địa chỉ nhận, thời hạn lưu hay phiên bản đồng ý, máy chủ từ chối lựa chọn cũ và yêu cầu gia đình đồng ý lại. Đổi riêng mã phiên bản bài không làm mất lựa chọn.

## Tạo bảng theo dõi

Trong PostHog, tạo bảng **Tiếng Anh · Chỗ cần cải thiện**. Mở từng tệp trong bảng sau, dán vào trình soạn SQL, chạy rồi lưu kết quả dạng bảng vào dashboard. Khóa nhận sự kiện không cấp quyền tạo dashboard. Tên chức năng có thể khác theo phiên bản PostHog.

| Câu hỏi và truy vấn | Cách đọc và hành động |
| --- | --- |
| [1. Có bao nhiêu lượt hoàn thành?](posthog/01-hoan-thanh.sql) | So `finished_pct` theo khối và hoạt động. Tách mở mới và tiếp tục qua `resumed_run`. Hoàn thành chỉ cho biết đã đi hết hoạt động. |
| [2. Các em thường dừng ở bước nào?](posthog/02-buoc-hoc.sql) | `unfinished_no_fault_pct` là số lượt chưa kết thúc bước và không ghi nhận lỗi, chia cho số lượt đã bắt đầu bước. Nếu `device_runs` cao, kiểm tra âm thanh, micro và dịch vụ trước khi sửa nội dung. |
| [3. Bài nào cần xem lại?](posthog/03-bai-can-xem.sql) | Trong cùng khối, bước và cách đánh giá, xem các bài có `independent_pct` thấp, nhiều `needs_help`. Kiểm tra lời hướng dẫn, từ khó và phương án dễ nhầm với giáo viên. |
| [4. Cách giảng nào giúp quay lại bài?](posthog/04-cach-giang.sql) | So `passed_quiz` với `tried_quiz` và `resolved_original` với `helped_steps`. Nếu câu thử làm được mà bài gốc vẫn khó, kiểm tra khoảng cách giữa hai câu. |
| [5. Sau 48 giờ có quay lại và tự làm được không?](posthog/05-hen-48-gio.sql) | `return_estimate_pct` là số lượt mở đề mới lần đầu trong 7 ngày từ hạn hẹn chia cho số lịch hẹn đầu. `solo_pct` là số tự làm chia cho số câu đã trả lời trong các lượt đó. |

Bốn truy vấn đầu xem 28 ngày gần đây. Các bảng tính lượt bỏ dở chờ ít nhất 30 phút sau thao tác gần nhất trong nhóm đang xét. Ngưỡng mặc định là 30 lượt cho mỗi nhóm báo cáo. Khi còn ít dữ liệu, ưu tiên xem toàn khối. Bảng trống có thể do chưa đủ mẫu. Một em có thể đóng góp nhiều lượt. Gia đình tự chọn tham gia nên mẫu có thể thiên lệch. Không diễn giải tương quan thành tác động của cách dạy.

Sau khi sửa một bài, đổi `posthog_release` rồi thêm điều kiện `AND properties.release = 'english-2'` vào phần `WHERE` của các truy vấn 1–4 để so riêng hai phiên bản. So các nhóm tương đương về khối, bước, loại đánh giá và thời lượng quan sát. Một tỷ lệ hoàn thành cao hơn cần được đối chiếu với tỷ lệ tự làm và lỗi thiết bị.

### Đọc đúng lịch hẹn

- `transfer_scheduled` chỉ phát khi lần vận dụng hoặc đổi vai tạo lịch đầu tiên cho bài. Luyện thêm không tạo thêm lịch đầu. `transfer_started` ghi khi mở đề đến hạn. `transfer_checked` chỉ ghi sau khi đã lưu kết quả.
- `exposure` tách `first` (đề đầu), `second` (đề khác lần hai), `practice` (đã mở hoặc luyện lại) và `prior` (lịch có trước lựa chọn chia sẻ hiện tại). Chỉ `first` được dùng ở truy vấn 5. `within_week` tính tại lúc mở đề.
- `cohort` là số tuần đến hạn, tuần bắt đầu từ thứ Hai theo UTC. Tuần số 1 bắt đầu ngày 05/01/1970. Không gửi giờ hẹn chính xác. Truy vấn lấy tối đa 10 tuần đã qua đủ thời gian quan sát. Chỉ đọc tuần có dữ liệu đầy đủ từ 48 giờ trước đầu tuần đến 7 ngày sau cuối tuần, trong phạm vi thời hạn lưu.
- Không có mã nối học sinh giữa các lần mở. Tỷ lệ quay lại là ước lượng theo nhóm. Chuyển máy, khôi phục bản sao, rút đồng ý hoặc mất gói có thể làm lệch hai vế. Nếu số mở vượt số lịch, kiểm tra độ đầy đủ của dữ liệu. Không lọc riêng theo `release` ở truy vấn này vì có thể thay phiên bản giữa hai lần học.

## Dữ liệu và giới hạn

[Danh sách trường hợp lệ](../assets/analytics-events.js) dùng chung cho trình duyệt và máy chủ. Không nạp SDK tự ghi thao tác hoặc phát lại màn hình. Trình duyệt không gửi cho PostHog tên, mã hồ sơ, URL, nội dung phím gõ, ảnh, tệp âm thanh, bản chép, câu trả lời hoặc lời AI. Máy chủ web vẫn xử lý kết nối mạng thông thường. Hai đường dẫn số liệu tắt nhật ký truy cập trong cấu hình mẫu. Dịch vụ không chuyển tiếp IP trình duyệt, cookie, Referer hay User-Agent của học sinh. Yêu cầu tắt định vị và tạo hồ sơ người dùng được gắn vào từng sự kiện.

- `subject=english`, `schema_version=1`, `release`, `grade` (0 là mẫu giáo lớn), `lesson` (1–24), `flow`, `step`, `turn` và `seq` mô tả bối cảnh. `distinct_id` là UUID mới cho từng lượt, gồm cả khi mở tiếp bài đang dở. Dùng `seq` để xem thứ tự khi các sự kiện cùng lô có chung thời gian nhận.
- `studio` là bài chính. `daily`, `quick`, `role`, `voice`, `listening`, `review`, `extra`, `coach`, `transfer`, `dialogue`, `mission`, `diagnostic` lần lượt là buổi học, luyện nhanh, đổi vai, phát âm, nghe riêng, ôn một thẻ, nói thêm, ôn riêng, bài hẹn, hội thoại, nhiệm vụ và làm quen. Khi làm quen, khối ghi theo nội dung câu hỏi. Nhiệm vụ có thêm `mission` từ 1 đến 6.
- `step_started` và `step_completed` đếm mỗi bước một lần trong lượt. `outcome` có thể là `independent`, `guided`, `needs_help`, `unheard`, `skipped` hoặc `completed`. Ba giá trị cuối không dùng để tính mức tự làm. `seen` đánh dấu bài hẹn hoặc bước nhiệm vụ đã xem theo quy tắc gia sư. `source` phân biệt chọn đáp án, tự đánh giá, người lớn xác nhận, AI, khớp mẫu trên máy, thu âm và bước không chấm. Khớp mẫu chưa đánh giá được phát âm.
- `help_menu_opened` ghi lúc bấm **Cú ơi, con chưa hiểu**. `help_requested` ghi cách giảng hoặc loại gợi ý. `help_checked` ghi kết quả câu thử. `help_resolved` ghi khi bước gốc được đánh giá làm được, tính cho cách hỗ trợ cuối cùng trong bước. Một bước có thể thử nhiều cách. Truy vấn 4 gộp các lần thử cùng cách trong một bước, tính đạt nếu có lần đúng. Các mã `hearing`, `words`, `grammar`, `fluency`, `reason` tương ứng nghe từng cụm, hiểu từ, ghép câu, mở lời và thử cách dễ hơn.
- `audio_played` ghi tối đa ba lần bắt đầu phát tiếng Anh mỗi bước, gồm cả lời đọc tự động. `microphone_started` chỉ ghi khi bắt đầu thu thành công. `device_error` ghi theo loại lỗi, tối đa một lần mỗi loại mỗi bước. `answer_retried` ghi thao tác thử lại. `dialogue_completed` và `mission_completed` ghi khi đi hết hội thoại và nhiệm vụ.
- Trong lúc học, ứng dụng chỉ xếp hàng trong RAM, gửi tối đa 20 sự kiện mỗi lô và bỏ gói lỗi. Mã lượt ngừng ghi sau 30 phút không thao tác hoặc 1.000 sự kiện. Mất kết nối hoặc đóng trang sớm có thể làm thiếu mốc kết thúc.

Chạy `node --test server/posthog.test.mjs server/english-analytics.test.mjs` để thử cục bộ bằng dữ liệu giả. Tham khảo [API thu nhận](https://posthog.com/docs/api/capture), [thu thập dữ liệu](https://posthog.com/docs/privacy/data-collection) và [SQL của PostHog](https://posthog.com/docs/sql).
