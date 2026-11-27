# 🌿 CSS Forest — Hành Trình Chinh Phục CSS Từ Cơ Bản Đến Nâng Cao

**CSS Forest** là nền tảng học lập trình CSS tương tác được thiết kế theo chủ đề hệ sinh thái rừng nhiệt đới Việt Nam. Thay vì tiếp cận tài liệu khô khan, người học sẽ hóa thân thành một nhà thám hiểm rừng xanh, từng bước chinh phục **10 tầng sinh thái (50 bài học)** thông qua việc thực hành viết mã trực tiếp, giải cứu các giao diện lỗi và sưu tầm trọn bộ **50 loài thực vật bản địa quý hiếm**.

 **Trải nghiệm trực tiếp:** [https://ngockhanh21.github.io/css-forest/](https://ngockhanh21.github.io/css-forest/)

---

##  Tính Năng Nổi Bật

###  1. Lộ Trình 10 Chương — 50 Bài Học Toàn Diện

Giao diện Trang chủ trực quan với khối Hero thống kê tiến độ, hệ thống cấp bậc (*Hạt mầm → Mầm non → Kiểm lâm → Đại thụ*), điểm kinh nghiệm (**EXP**) và bộ lọc nhanh theo 3 cấp độ:

* **Cấp độ Cơ bản (Chương 1 – 3 | 15 bài):**
  * *Chương 1 — Tầng Thảm Mục:* Cú pháp CSS, Bộ chọn cơ bản, Bộ chọn tổ hợp (`>`, `+`, `~`), Độ ưu tiên (`Specificity`, `@layer`) và bài tập Debug xung đột ưu tiên.
  * *Chương 2 — Đất Mùn & Rễ Cây:* Hệ màu hiện đại (`HEX`, `RGB`, `HSL`, `OKLCH`), Đơn vị đo lường (`px`, `%`, `rem`, `em`, `vh/vw/dvh`), Box Model và Debug lỗi sập lề (Margin Collapse).
  * *Chương 3 — Suối Nguồn Văn Bản:* Typography, Nhịp điệu chữ, Xử lý tràn văn bản (`ellipsis`, `line-clamp`), Nghệ thuật Background/Gradients và Dự án thiết kế trang bìa tạp chí thực vật.
* **Cấp độ Trung cấp (Chương 4 – 7 | 20 bài):**
  * *Chương 4 — Rừng Tre Thẳng Tắp:* Flexbox toàn tập (trục chính/phụ, căn chỉnh, `flex-wrap`, `flex-grow/shrink/basis`) và Debug thanh điều hướng méo tỉ lệ.
  * *Chương 5 — Tán Rừng Đa Tầng:* CSS Grid cơ bản (`fr`, `repeat`, `span`, `grid-template-areas`, `place-items`) và Dự án dàn trang Dashboard Khu bảo tồn.
  * *Chương 6 — Mạng Lưới Cộng Sinh:* CSS Grid nâng cao (`auto-fit/auto-fill`, `minmax`, `dense`, `subgrid`), phối hợp thực chiến Grid & Flexbox và Debug vỡ cột lưới.
  * *Chương 7 — Dây Leo & Tầng Gió:* Định vị (`relative`, `absolute`, `fixed`, `sticky`), Quản lý lớp phủ (`z-index`), Cắt hình (`aspect-ratio`, `clip-path`) và Dự án thẻ sinh vật có huy hiệu nổi.
* **Cấp độ Nâng cao (Chương 8 – 10 | 15 bài):**
  * *Chương 8 — Hoa Lá Biến Sắc:* Pseudo-classes tương tác, Bộ chọn cấu trúc cây (`:nth-child`), Bộ chọn logic hiện đại (`:is()`, `:where()`, `:not()`, `:has()`), Phần tử giả (`::before`, `::after`) và Debug tooltip.
  * *Chương 9 — Thích Nghi Khí Hậu:* Mobile-First & `@media` Queries, Hàm co giãn mượt (`clamp()`, `min()`, `max()`), `@container` Queries, Biến CSS (`:root`, `light-dark()`) và Dự án bách khoa thực vật đa thiết bị.
  * *Chương 10 — Đỉnh Rừng Đại Thụ:* Biến hình 2D/3D (`transform`, `perspective`), Chuyển tiếp (`transition`, `cubic-bezier`), Hoạt ảnh `@keyframes`, Hiệu ứng kính mờ (`backdrop-filter`, `mix-blend-mode`) và Trùm cuối Thẻ sinh vật 3D toàn diện.

###  2. Phòng Thực Hành Cô Lập (Isolated Live Sandbox)

* **Môi trường `<iframe>` độc lập:** Mã CSS của người học được biên dịch theo thời gian thực bên trong khung xem trước cô lập, tuyệt đối không làm ảnh hưởng đến giao diện chính.
* **Hệ thống chấm bài tự động (Auto-Grader):** Phân tích trực tiếp DOM và `getComputedStyle()` để đối chiếu kết quả thực tế với yêu cầu đề bài.
* **Kính X-Quang Box Model:** Công tắc bật/tắt lưới hiển thị đường viền phần tử và vùng `margin` / `padding` ngay trên khung xem trước.
* **Thước đo Độ Tinh Khiết Mã Nguồn (Clean Code Meter):** Chấm điểm chất lượng code (tối đa 100 điểm), cảnh báo khi lạm dụng `!important`, lồng selector quá sâu hoặc để quy tắc rỗng.
* **Gợi ý 3 cấp độ & Xem lời giải mẫu:** Mở khóa dần gợi ý từ khái niệm đến cú pháp mẫu khi người học gặp khó khăn.

### 3. Gamification & Bộ Sưu Tập 50 Thực Vật Bản Địa

* **50 Minh họa SVG độc quyền:** Hoàn thành mỗi bài học để mở khóa một loài cây đặc trưng của Việt Nam (*Rêu đá Tam Đảo, Sâm Ngọc Linh, Sen hồng Đồng Tháp Mười, Trà Shan Tuyết, Đước Cần Giờ, Pơ Mu Hoàng Liên Sơn, Trầm Hương, Đại thụ Chò Chỉ Cúc Phương...*).
* **Xuất ảnh Chứng nhận Khu Vườn:** Tạo và tải về tấm thiệp tổng kết PNG (`1200x630px`) vẽ bằng HTML5 Canvas hiển thị tên người học, tiến độ và trọn bộ lưới **50 loài cây (`10×5`)** đã sưu tầm.
* **Đấu trường "Tưới Cây Thần Tốc":** Mini-game phản xạ 60 giây rèn luyện kỹ năng viết các bộ chọn CSS phức tạp (`:nth-child`, attribute selectors, combinators).

###  4. Trải Nghiệm Không Khí Rừng & Tiện Ích

* **Hai chế độ ánh sáng sống động:** Chuyển đổi mượt mà giữa **Nắng sớm** (hiệu ứng nắng xuyên tán lá kèm hạt nắng vàng óng) và **Đêm rừng** (nền xanh than thẫm kèm hiệu ứng đom đóm phát sáng bay lơ lửng bằng thuần CSS).
* **Âm thanh chim rừng tổng hợp:** Sử dụng thuần **Web Audio API** (tổng hợp sóng âm biến điệu tần số kết hợp Stereo Panning) để giả lập tiếng chim rừng hót líu lo tự nhiên mà không cần tải tệp âm thanh ngoài.
* **Trạm Khí Tượng & Sổ tay CSS:** Cho phép thay đổi hiệu ứng thời tiết (Nắng hanh, Sương mù, Mưa rào, Cầu vồng) và mở nhanh ngăn kéo tra cứu cú pháp CSS ngay trong trang.
* **Chia sẻ bài làm không cần Backend:** Đóng gói mã nguồn và bài học hiện tại thành chuỗi Base64 gắn trực tiếp vào URL Hash (`#share=...`) để gửi cho bạn bè xem ngay.

---

## Cấu Trúc Dự Án

Dự án được xây dựng hoàn toàn bằng **HTML5, CSS3 và Vanilla JavaScript (ES6+)** thuần túy, không phụ thuộc thư viện bên ngoài hay công cụ build phức tạp:

```text
css-forest/
├── index.html              # Khung giao diện SPA (Top Navbar, Trang chủ 10 chương & Phòng thực hành)
├── css/
│   └── style.css           # Design System (Nắng sớm / Đêm rừng), lưới thẻ, hiệu ứng thời tiết & responsive
├── js/
│   ├── app.js              # Điều phối trạng thái, bộ lọc chương, lưu trữ localStorage & chia sẻ URL
│   ├── sandbox.js          # Xử lý iframe Live Preview, Auto-Grader, Clean Code Meter & X-Ray Box Model
│   ├── plants.js           # Kho 50 minh họa SVG thực vật bản địa Việt Nam & xuất ảnh Canvas 10x5
│   ├── ambience.js         # Bộ tổng hợp âm thanh tiếng chim rừng hót bằng Web Audio API
│   └── speedrun.js         # Logic mini-game Đấu trường Selector 60 giây
└── data/
    └── curriculum.json     # Cơ sở dữ liệu nội dung 10 chương (50 bài học), đề bài, gợi ý và đáp án
```

---

## Hướng Dẫn Cài Đặt & Chạy Thử

### Chạy trên máy cá nhân (Local)

Do ứng dụng tải dữ liệu giáo trình thông qua `fetch('./data/curriculum.json')`, bạn cần chạy dự án thông qua một máy chủ HTTP cục bộ để tránh lỗi CORS của trình duyệt:

1. Clone repository về máy:

   ```bash
   git clone https://github.com/ngockhanh21/css-forest.git
   cd css-forest
   ```

2. Mở bằng **VS Code** và khởi chạy extension **Live Server**, hoặc chạy nhanh bằng Python:

   ```bash
   python -m http.server 8000
   ```

3. Truy cập địa chỉ `http://localhost:8000` trên trình duyệt.

### Triển khai lên GitHub Pages

1. Đẩy toàn bộ mã nguồn lên nhánh `main` của repository công khai trên GitHub.
2. Vào **Settings → Pages** trong repository.
3. Tại mục **Build and deployment**, chọn nguồn **Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)`, sau đó nhấn **Save**.

---

## Đóng Góp & Phát Triển Thêm

Mọi đóng góp về nội dung bài học mới, tối ưu hóa bộ chấm điểm CSS hoặc bổ sung thêm các loài thực vật bản địa vào `js/plants.js` đều được hoan nghênh. Hãy tạo một *Pull Request* hoặc mở *Issue* để thảo luận thêm.