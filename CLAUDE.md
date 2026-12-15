# Hướng dẫn cho Claude khi sửa kho này

Kho này là trang **Bản đồ đỗ xe phường Phan Đình Phùng, Thái Nguyên**
(web: https://mrhoangchuyensuachua.github.io/bando-doxe-phandinhphung/). Có **2 người cùng sửa**,
mỗi người dùng Claude của mình. Trả lời người dùng bằng tiếng Việt.

## 0. Mở đầu mỗi phiên – tự làm, không cần người dùng yêu cầu

1. `git pull origin main`.
2. Xác định người dùng hiện tại là ai trong `.github/thanh-vien.json` (dựa vào lời người dùng
   hoặc tên trong phiên trước). Chưa rõ thì hỏi 1 câu ngắn: "Bạn là Hoàng hay Kniusocute?".
   Nếu thành viên của người dùng còn để trống `github`: hỏi tên đăng nhập GitHub (không phải email; xem ở
   github.com → ảnh đại diện góc phải) rồi điền vào và commit – để người kia gắn tên báo được cho họ.
3. Đọc `NHAT-KY.md`. Các mục của **người kia** nằm phía trên mục gần nhất của người dùng hiện tại
   là những thay đổi người dùng chưa biết → **mở đầu câu trả lời** bằng 1 đoạn tóm tắt ngắn, dễ hiểu
   ("Từ lần trước, <tên> đã sửa: …"), rồi mới làm yêu cầu. Không có gì mới thì không nhắc.

## 1. Quy tắc báo "đang sửa" – BẮT BUỘC làm theo thứ tự

1. **Trước khi sửa bất cứ thứ gì:** `git pull origin main`, rồi đọc `DANG-SUA.md`.
2. Nếu `Trạng thái: ĐANG SỬA` và người sửa **không phải** người dùng hiện tại:
   - **Không sửa gì.** Báo ngay cho người dùng: ai đang sửa, từ lúc nào, phần nào; yêu cầu của
     người dùng được **giữ lại**, sẽ tự làm khi người kia xong.
   - Ghi dòng `Người chờ: <tên> · từ <giờ> · muốn sửa: <mô tả ngắn>` vào `DANG-SUA.md`, commit
     `Đang chờ sửa: <phần>` và push → GitHub tự gắn tên người đang sửa để họ biết có người chờ.
   - Chờ: cứ ~1 phút `git pull` và đọc lại `DANG-SUA.md` (tối đa ~30 phút, nói cho người dùng biết
     đang chờ). Khi thành `TRỐNG` → làm tiếp từ bước 3 với yêu cầu đã giữ (nhớ xoá dòng `Người chờ`).
     Quá 30 phút vẫn chưa xong → hỏi người dùng: chờ tiếp, bỏ, hay (nếu ghi chú đã quá 3 giờ) giành quyền sửa.
   - Nếu chính mình đang giữ `ĐANG SỬA` mà thấy có `Người chờ`: báo người dùng hiện tại biết người kia đang
     chờ, cố làm xong gọn rồi trả `TRỐNG`.
3. Nếu `TRỐNG`: ghi trạng thái `ĐANG SỬA` (tên người dùng, giờ bắt đầu, phần định sửa),
   commit riêng với thông điệp `Bắt đầu sửa: <phần>` và **push ngay** – để người kia thấy.
   Nếu push bị từ chối (người kia vừa giữ chỗ trước), `git pull` rồi quay lại bước 2.
4. Sửa trong `src/` (hoặc `tools/`), chạy `python3 build.py`, kiểm tra (mục 3).
5. Sửa xong: **thêm 1 mục vào đầu `NHAT-KY.md`** (ngay dưới dòng `<!-- MỤC MỚI ... -->`), dạng
   `## YYYY-MM-DD HH:MM · <tên người dùng>` + 1–4 gạch đầu dòng bằng lời thường, nói người dùng sẽ
   thấy gì khác trên bản đồ (không nói tên file, tên hàm). Tên phải đúng `ten` trong `.github/thanh-vien.json`.
   Khi đẩy lên, GitHub tự đăng tóm tắt vào issue "Nhật ký sửa bản đồ" và gắn tên người kia → người kia
   nhận thông báo (email / app GitHub).
   Đổi `DANG-SUA.md` về `Trạng thái: TRỐNG`, commit cùng bản sửa, rồi
   `git pull --rebase origin main` và đẩy lên **cả 2 nhánh**:
   `git push origin main main:gh-pages` (nhánh `gh-pages` là nhánh hiển thị web).
6. Nếu có xung đột khi rebase: **không** ghi đè phần của người kia; gộp cả hai thay đổi,
   nếu không chắc thì hỏi người dùng.
7. Commit nhỏ, mô tả bằng tiếng Việt, nói rõ đã sửa gì.

## 2. Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `src/tpl5.html` | Khung trang: HTML, CSS, toàn bộ logic bản đồ (Leaflet), bảng thông tin, chỗ đỗ |
| `src/trip.js` | Tính năng "Hôm nay đi đâu?": bảng tiêu chí, vòng quay 777, hành trình, kế hoạch gần nhất, địa điểm đã lưu |
| `src/refdata.js` | Cây xăng (`FUEL`), trạm sạc (`EV`), giá xăng (`FUEL_PRICE`), bãi đỗ… |
| `src/data2.json` | Đường, đoạn phố, ô đỗ, ranh giới phường (dữ liệu lớn, sinh từ OSM) |
| `src/pois.json` | Địa điểm đông người (trường, bệnh viện, chợ, quán nổi tiếng…) |
| `src/venues.json` | Quán ăn, cà phê, vui chơi, khách sạn dùng cho vòng quay (sinh bởi `tools/venues.py`) |
| `src/survey.json` | Kết quả khảo sát đoạn đường |
| `build.py` | Ghép `src/` → `index.html` (trang chính) |
| `NHAT-KY.md` | Nhật ký sửa, mục mới ở trên; dùng để báo cho người kia |
| `.github/thanh-vien.json` | Tên + tài khoản GitHub của 2 người |
| `.github/workflows/thong-bao.yml` | Tự đăng tóm tắt lên issue và gắn tên người kia khi `NHAT-KY.md` đổi; báo người đang sửa khi có `Người chờ` |
| `tools/` | Script & dữ liệu gốc để sinh `venues.json`, mã Apps Script giải link rút gọn |
| `index.html`, `venues.json`, `survey.json` ở gốc | **File sinh ra – không sửa tay**, luôn chạy `build.py` |

Trong `tpl5.html` có các chỗ giữ chỗ `/*REF*/`, `/*DATA*/`, `/*SURVEY*/`, `/*TRIP*/` – `build.py` thay chúng.

Sửa dữ liệu quán: sửa `tools/det_manual.py` (chi tiết từ trang Google Maps) hoặc
`tools/det_img.py` (món nổi bật từ ảnh), rồi `cd tools && python3 venues.py && cd .. && python3 build.py`.

## 3. Kiểm tra trước khi đẩy lên

- Kiểm tra cú pháp JS: `node -e "const s=require('fs').readFileSync('index.html','utf8');for(const x of s.matchAll(/<script>([\s\S]*?)<\/script>/g)){new Function(x[1])}"`
- Nếu có Playwright + Chrome: `npm pack leaflet@1.9.4 && mkdir -p .leaflet && tar xzf leaflet-1.9.4.tgz -C .leaflet`,
  `python3 build.py --test`, mở `test.html` ở cỡ 1440×900 và 390×844, xem không có lỗi `pageerror`.
  (Ảnh nền vệ tinh, chỉ đường OSRM, tìm địa chỉ có thể không chạy được trong máy thử – bình thường.)
- `test.html`, `.leaflet/` không được commit (đã có trong `.gitignore`).

## 4. Ghi nhớ về sản phẩm

- Người dùng muốn giao diện tối giản kiểu Apple, mượt, không lag; tránh hiệu ứng lặp vô hạn,
  tránh `filter: drop-shadow` trên nhiều ghim.
- Vòng quay: 3 lượt (9 lựa chọn), tìm từ 5 km, thiếu thì nới +1 km tới 10 km; **luôn giữ "Món muốn ăn"
  và "Không ăn được"** kể cả khi bù quán gợi ý; quán chuyên đúng món xếp trước.
- Dữ liệu lưu riêng từng máy (localStorage): `pdp_saved_places`, `pdp_last_plan`.
- Địa điểm muốn có sẵn cho mọi người: thêm vào `PLACES_EXTRA` trong `src/trip.js`.
