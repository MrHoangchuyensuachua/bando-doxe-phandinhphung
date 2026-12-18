# Duyệt bản nháp

Bản nháp: CÓ THAY ĐỔI CHỜ DUYỆT
Xem bản nháp: https://raw.githack.com/MrHoangchuyensuachua/bando-doxe-phandinhphung/ban-nhap/index.html

## Thay đổi đang chờ

- 2026-12-15 14:17 · Hoàng: bỏ tab "Hẹn hò" ở thanh trên; đổi "Hôm nay đi đâu?" thành "Hôm nay Chơi zì"; thêm lửa nhỏ bập bùng cạnh tab đó
- 2026-12-15 14:37 · Hoàng: sửa lỗi theo báo cáo kiểm thử: đổi tab không còn kẹt/mất ghim; "Hiện lại mọi địa điểm" và rời tab thoát hẳn Hành trình; thông báo không bị bảng che, báo đỏ khi chưa chọn điểm xuất phát; Esc đóng vòng quay/popup/bảng; nút nổi trên điện thoại ẩn khi bảng mở; số chỗ đỗ trong Hành trình hết hiện "–" và bỏ danh sách 245 nơi bên dưới; tìm kiếm bỏ qua số nhà; nhãn tiếng Việt, favicon
- 2026-12-15 15:06 · Hoàng: sắp lại bố cục cho màn nhỏ, không đổi nội dung: laptop nhỏ (thanh giờ không đè "Chú giải"/nút phóng to, bảng trái dài theo màn, thanh nút trên có mũi tên báo kéo ngang được); điện thoại (thanh chọn giờ thành một hàng riêng rộng hết màn, hiện nhãn "giờ cao điểm"); điện thoại xoay ngang (ô tìm và thanh nút chung một hàng, các nút không đè nhau)
- 2026-12-15 17:41 · Hoàng: màu theo "Đi với ai" (Gia đình xanh lá, Bạn bè cam vàng); tim hồng bay khi Hẹn hò; Một mình có gợi ý bạn đi cùng (dữ liệu mẫu), đồng ý thì chuyển sang Hẹn hò; thông báo gọi Kniucute
- 2026-12-15 21:26 · Kniusocute: thiệp mời hẹn hò online – cá nhân hoá lời mời (giọng văn, xưng hô), link thiệp có trái tim 3D, người nhận Đồng ý mới thấy chi tiết buổi hẹn + Google Calendar, người gửi xem trạng thái/thu hồi; máy chủ lời mời (Apps Script) chưa cài
- 2026-12-15 22:00 · Kniusocute: chia sẻ hành trình cho người thân – link xem đường đi, điểm đến, vị trí; nút "Đã tới nơi an toàn"; giấu vị trí nhà mặc định; vị trí trực tiếp cần máy chủ Apps Script
- 2026-12-15 22:12 · Kniusocute: quy tắc phiên bản – mỗi lần xuất bản tăng số phiên bản, bản cũ lưu vào thư mục "kỳ lân tái sinh" (CLAUDE.md mục 1c, tools/luu-ban.py)
- 2026-12-15 23:05 · Kniusocute: giao diện điện thoại mới (kính mờ, thanh điều hướng dưới, nút Hôm nay chơi gì mới, bảng thông tin thu gọn/mở, hết chồng lấn) + sửa chế độ Vệ tinh không hiện ảnh
- 2026-12-15 22:58 · Kniusocute: thu gọn giao diện điện thoại, nút Hôm nay chơi gì màu cực quang có hiệu ứng, bỏ chữ Mới
- 2026-12-15 23:20 · Kniusocute: tái cấu trúc điện thoại – bỏ thanh tab trên, bỏ nút nổi Hôm nay chơi gì (chuyển vào bảng Chơi zì), chip giờ thu gọn, nút Lớp bản đồ
- 2026-12-15 23:25 · Kniusocute: làm lại nút Hôm nay chơi gì trong bảng Chơi zì – theo màu chế độ Đi với ai, hiệu ứng nhẹ, đáy bảng mỏng hơn
- 2026-12-16 08:25 · Hoàng: địa điểm chỉ hiện khi phóng to từ 150% (rõ trong 2 km quanh chỗ phóng to, ngoài 2 km chấm nhỏ 30%), thêm ô % zoom; nút nổi "Hôm nay Chơi zì" có lửa ở mép phải (máy tính), bỏ khỏi thanh trên; bảng số chỗ đỗ ẩn khi mở web, bỏ bảng tổng
- 2026-12-16 09:00 · Hoàng: thêm chọn ngày/giờ/phút trong Chơi zì; nút nổi Chơi zì theo kiểu nút của Kniusocute + vầng sáng nhấp nháy, dời lên trên gần giữa; cần quay luôn đỏ, quay 3 giây; địa điểm: dưới 400% ẩn, 400–499% chấm trong 2 km, từ 500% rõ trong 1,5 km; Tổng quan ẩn hẳn bảng trái
- 2026-12-16 09:45 · Hoàng: vầng sáng nút Chơi zì sáng hơn, nhấp nháy liên tục
- 2026-12-16 09:50 · Hoàng: dời nút Chơi zì xuống thấp và sang phải; địa điểm chỉ hiện từ zoom 1000% trong 2 km
- 2026-12-16 09:52 · Hoàng: Hẹn hò – mục phạm vi dời xuống dưới Điểm xuất phát (A), đổi tên "Phạm vi hẹn hò"
- 2026-12-16 10:05 · Hoàng: đổi "Đi với ai?" thì xoá mọi điểm đã chọn trên bản đồ, chọn mới hoàn toàn
- 2026-12-16 10:23 · Hoàng: Hẹn hò chia 2 bước người gửi tạo link / người nhận chọn món và quay, loại món cả 2 không ăn được (9a07e26)
- 2026-12-16 10:38 · Hoàng: Nút cuối Hẹn hò – bỏ tự quay, link jackpot nhấp nháy hồng + tim, lịch hẹn cho bạn và người ấy màu tím (2d379fa)
- 2026-12-16 10:45 · Hoàng: Nút nổi Hôm nay Chơi zì – bỏ chữ nhỏ, mũi tên, sao, lửa; 2 dấu hỏi vàng lắc lư đối xứng (fc29c29)
- 2026-12-16 11:32 · Hoàng: Link thư mời Hẹn hò rút gọn (#h=, ~45–60 ký tự sau #), hiện gọn "Thư mời gửi người ấy"; link cũ vẫn mở được (ed2ae49)
- 2026-12-16 14:37 · Hoàng: thư mời Hẹn hò bên người nhận làm lại theo yêu cầu (8ae1311)
- 2026-12-16 14:55 · Hoàng: Rà soát thao tác, dọn chế độ cũ khi chuyển, sửa ghim chồng và giảm lag (5e69a9c)
- 2026-12-16 15:15 · Hoàng: Chơi zì: Điểm xuất phát lên đầu, ẩn Địa điểm đã lưu, Chi phí/người có >500k (88e06ab)
- 2026-12-16 15:20 · Hoàng: điểm đến không có chỗ đỗ trong 200 m thì mặc định đỗ tại điểm đến (3642ff3)
- 2026-12-17 11:19 · Hoàng: lớp Đường cấm, đường đóng (OpenStreetMap, TomTom chờ key) (5bf1093)
- 2026-12-17 13:38 · Hoàng: link thư mời ngắn (5a54630)
- 2026-12-17 13:44 · Hoàng: 54 nghệ sĩ cho chế độ Một mình, nghề và sở thích hư cấu (e35f454)
- 2026-12-17 14:10 · Hoàng: Hẹn hò có thư đồng ý gửi lại qua link, thống nhất danh xưng (5939c4b)
- 2026-12-17 14:35 · Kniusocute: máy tính – hàng nút đáy căn thẳng ở mọi cỡ màn, Chú giải không nhảy lên trên nữa
- 2026-12-17 14:58 · Hoàng: rà lỗi và độ lag 3 vòng – nhẹ hơn khi phóng/kéo, sửa 6 lỗi (e81af21)
- 2026-12-17 15:40 · Kniusocute: Được đỗ / Cấm đỗ – làm nổi tuyến/khu vực được chọn, làm mờ phần còn lại; bảng Cấm đỗ gọn lại, gộp theo loại quy định, đồng bộ hai chiều với bản đồ
- 2026-12-18 11:17 · Hoàng: nút Đường cấm không còn báo lỗi khi máy chủ OSM hỏng, có bản lưu sẵn (96fafad)
- 2026-12-18 11:27 · Hoàng: làm nổi đoạn đường cấm, hạn chế (viền trắng, vầng sáng, biển giữa đoạn) (480afa6)

## Duyệt

- Hoàng: ✅ đồng ý · 2026-12-18 16:13
- Kniusocute: ✅ đồng ý · 2026-12-18 16:42

<!--
Quy tắc (xem CLAUDE.md mục 1b):
- Khi nháp có thay đổi: "Bản nháp: CÓ THAY ĐỔI CHỜ DUYỆT", liệt kê thay đổi, đưa cả 2 dòng duyệt về "⏳ chưa duyệt".
- Người dùng đồng ý: "✅ đồng ý · <giờ>"; không đồng ý: "❌ <lý do>". Chỉ Claude của chính người đó được sửa dòng của họ.
- Cả 2 cùng ✅ → Claude của người duyệt sau cùng xuất bản, rồi đưa file này về "Bản nháp: TRỐNG".
-->
