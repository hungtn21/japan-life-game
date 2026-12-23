# Kế hoạch thực hiện

## 1. Quyết định đề xuất

| Hạng mục | Chọn | Lý do |
|---|---|---|
| Nền tảng | Web | Mở link là chơi, không cần cài |
| Thể loại | Phiêu lưu nhìn ngang: tự đi lại, tương tác đồ vật, hội thoại | Hành động làm trong cảnh, chỉ lời nói mới chọn trong khung thoại |
| Công nghệ | React + TypeScript + Vite | Game chủ yếu là giao diện và chữ, chưa cần game engine |
| Nội dung | Mỗi màn một file trong `content/levels/`, viết bằng các hàm ngắn của `_dsl.ts`, kiểm tra bằng Zod | Thêm màn không sửa code, sai cấu trúc báo lỗi ngay |
| Lưu trữ | localStorage | Dữ liệu nhỏ, không cần máy chủ |
| Giọng đọc | Web Speech API | Miễn phí; chất lượng tùy thiết bị, máy không có giọng Nhật thì ẩn nút |
| Hình ảnh | Cảnh 3D dựng từ khối đơn giản bằng three.js; món đồ và bản đồ chọn màn vẽ bằng SVG | Không cần file ảnh hay mô hình, dùng lại nhân vật và đồ vật cho màn mới |

Lưu ý: máy đang có Node 20.18.3. Vite 7 trở lên cần Node 20.19+, nên dự án đang dùng Vite 6.

## 2. Cấu trúc thư mục

```
japan-life-game/
├─ docs/
├─ content/
│  ├─ levels/          # nội dung 50 màn, _dsl.ts là các hàm viết tắt
│  ├─ furigana.ts      # từ điển furigana dùng chung
│  └─ index.ts         # nạp mọi màn theo thứ tự tên file
└─ src/
   ├─ schema.ts        # định nghĩa và kiểm tra cấu trúc màn
   ├─ engine.ts        # chạy cảnh, rẽ nhánh, tính sao (không dính giao diện)
   ├─ world.tsx        # nhân vật, món đồ, cảnh conbini
   ├─ three/           # cảnh 3D (three.js): kit = ghép khối, figure = nhân vật, props = đồ vật,
   │                   #   shops = conbini và phòng trọ, world = dựng bối cảnh, view = camera, đi lại, bấm chọn
   ├─ LevelMap.tsx     # bản đồ chọn màn; map-scenery.tsx là hình nền từng chương
   ├─ ja.tsx           # hiện chữ Nhật kèm furigana
   ├─ Stage.tsx        # nối React với cảnh 3D: nhãn, phím
   ├─ App.tsx          # các màn hình
   ├─ store.ts         # lưu/đọc tiến độ
   └─ speech.ts        # giọng đọc
```

Chạy: `npm run dev` · Kiểm tra: `npm test` · Đóng gói: `npm run build`

## 3. Cấu trúc dữ liệu một màn

Định nghĩa: `src/schema.ts`. Ví dụ thật: `content/levels/06-tennyu.ts`.

- Mỗi cảnh có đúng một lối ra: `explore` (đi lại tự do), `challenge` (người chơi chọn; lựa chọn có `spot` thì phải bấm vào vật trong cảnh), `next` (tiếp tục), `branch` (rẽ theo nhiệm vụ) hoặc `end`.
- Mỗi lựa chọn có `quality`: `good` (ổn), `odd` (hiểu được, chưa tự nhiên), `miss` (lệch ý), và `why` để giải thích sau màn.
- Dạng thử thách: `ask` (chọn), `cloze` (đục lỗ), `order` (ghép câu), `form` (điền phiếu), `walk` (đi lại tự do).
- Furigana lấy từ `content/furigana.ts`; test báo chữ nào còn thiếu. `{漢字|かな}` để ghi cách đọc riêng trong câu.
- Mẹo đời sống (`kind: "life"`) bắt buộc có `source` và `checkedAt`, thiếu là báo lỗi.

## 4. Các giai đoạn

### GĐ 0: Thử nghiệm ý tưởng
- [x] Dựng dự án, viết schema
- [x] Trình chạy cảnh + dạng C1, C2
- [x] Màn 1 Conbini chơi được từ đầu đến cuối
- [x] Làm sớm từ GĐ 1: furigana, gợi ý, giọng đọc, chấm sao, tổng kết, sổ tay, tự lưu
- [ ] Người giỏi tiếng Nhật đọc lại câu thoại cả 50 màn
- [ ] Cho 2–3 người chơi thử

**Xong khi:** 2–3 người chơi thử hết màn 1, và kể lại được vì sao 「いいです」 làm cơm nguội.
**Nếu chưa vui:** sửa vòng lặp ở đây, chưa làm thêm màn.

### GĐ 1: MVP (toàn bộ P0, màn 1–5)
- [x] Bản đồ, mở khóa màn
- [x] Dạng C3 (bấm vật trong cảnh), C5 (nghe rồi phản ứng), đi lại tự do, giỏ hàng, ví tiền
- [x] Nội dung màn 2–5
- [ ] Đưa lên mạng (GitHub Pages hoặc tương tự)

**Xong khi:** chơi hết Chương 1 trên điện thoại, tắt mở lại không mất tiến độ.

### GĐ 2: Chương 2 và học sâu hơn
- [x] Dạng C4, C5, C6 (biểu mẫu là trọng tâm của màn 市役所)
- [ ] Giấy tờ mang sang màn sau, tiền, trạng thái nhân vật
- [ ] Ôn tập ngắt quãng, tìm kiếm sổ tay, "phao cứu sinh"
- [x] Nội dung màn 6–10

**Xong khi:** hoàn thành chuỗi đăng ký địa chỉ → xin 住民票 → SIM → ngân hàng.

### GĐ 3: Hoàn thiện
- [ ] Các mục P1 còn lại (C7, tra từ, chế độ khó, biến thể, PWA, xuất/nhập file lưu)
- [x] Nội dung màn 11–20, giới hạn giờ ở chương 4
- [x] Nội dung màn 21–50 (chương 5–10), màn 50 là màn trùm
- [ ] Hình ảnh và âm thanh thống nhất phong cách

### GĐ 4: Mở rộng (P2)
- [ ] Chọn theo phản hồi người chơi: micro, NPC AI, xuất Anki...

## 5. Quy trình làm một màn mới

1. Viết nhiệm vụ và 4–7 cảnh theo bảng như kịch bản mẫu trong `02-LEVELS.md`.
2. Với mỗi lựa chọn khác, nghĩ ra **hậu quả có thật** ngoài đời.
3. Tra mẹo đời sống từ nguồn chính thức (trang của 市役所, JR, nhà mạng, 出入国在留管理庁), ghi `source` và `checkedAt`.
4. Nhờ người Nhật hoặc người giỏi tiếng Nhật đọc lại câu thoại.
5. Tạo file `NN-ten.ts` trong `content/levels/`, chạy `npm test` (cảnh cụt, `next` trỏ sai, chơi chuẩn đủ 3 sao, không âm tiền, đủ furigana).
6. Cho một người chưa biết nội dung chơi thử.

## 6. Rủi ro

| Rủi ro | Cách xử lý |
|---|---|
| Thành ứng dụng làm bài tập, không còn là game | Mọi thử thách phải gắn với hành động trong cảnh; chơi thử ngay từ GĐ 0 |
| Tiếng Nhật sai hoặc thiếu tự nhiên | Bước 4 của quy trình là bắt buộc |
| Thủ tục, giá cả lỗi thời | Lưu nguồn và ngày kiểm tra, rà soát định kỳ |
| Làm nội dung lâu hơn viết code | Giữ mỗi màn 4–7 cảnh, làm trọn từng chương rồi mới sang chương sau |
| Người chơi nản vì quá khó | Gợi ý luôn có sẵn, chọn sai vẫn đi tiếp được câu chuyện |

## 7. Đã chốt (22/12/2026)

1. **Người chơi**: người Việt, trình độ khoảng N3.
2. **Nền tảng**: web.
3. **Phong cách hình**: đã thử pixel art, chuyển sang minh họa phẳng. Bản pixel cũ lưu ở `archive/pixel-ui/`. Ngày 23/12/2026 đổi cảnh trong màn sang 3D (three.js) và làm lại màn chọn level thành bản đồ đường đi.
4. **Độ khó**: lời nhân viên chỉ nghe, không hiện chữ. Nghe lại tốn tiền.
