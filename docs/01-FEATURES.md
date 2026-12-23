# Danh sách chức năng

> Tên tạm: **日本生活クエスト (Nihon Seikatsu Quest)**
> Phương châm: **Trải nghiệm trước, bài học sau.**

## 1. Ý tưởng cốt lõi

Người chơi là người Việt, trình độ khoảng **N3**, mới sang Nhật sống: đọc hiểu khá, nhưng hay khựng khi gặp kính ngữ và cách nói thực tế. Mỗi màn là một tình huống thật với một nhiệm vụ cụ thể (mua cơm ở conbini, nạp Suica, đăng ký địa chỉ ở 市役所...). Muốn qua màn thì phải *xử lý được tình huống*, không phải làm xong bài tập.

### Vòng lặp của một màn

| Bước | Diễn ra gì | Nguyên tắc |
|---|---|---|
| 1. Nhiệm vụ | "Bạn đói. Mua một hộp cơm và nhờ hâm nóng." | Chỉ nêu mục tiêu, **không dạy trước từ vựng** |
| 2. Trải nghiệm | Đi vào bối cảnh, nghe/đọc tiếng Nhật, tự chọn cách phản ứng | Được phép không hiểu, được phép đoán |
| 3. Hậu quả | Chọn sai thì câu chuyện rẽ theo hướng thực tế (nhận cơm nguội, đi nhầm tàu) | Không hiện "SAI" khô khan |
| 4. Bài học | Xem lại hội thoại: câu đó nghĩa là gì, vì sao, người Nhật thường nói sao | Chỉ giải thích điều **vừa gặp** |
| 5. Sổ tay | Câu mẫu, từ vựng, mẹo đời sống tự động lưu lại | Mở khóa khi đã trải nghiệm |
| 6. Ôn lại | Câu từng sai xuất hiện lại sau, trong bối cảnh khác | Lặp lại ngắt quãng |

## 2. Chức năng theo độ ưu tiên

**P0** = bản chơi được đầu tiên (MVP) · **P1** = bản hoàn chỉnh · **P2** = mở rộng

### 2.1. Màn chơi và cốt truyện

| ID | Chức năng | Ưu tiên |
|---|---|---|
| G1 | Bản đồ khu phố để chọn màn, màn sau mở khi qua màn trước | P0 |
| G2 | Bối cảnh 2D **minh họa phẳng**, nhân vật **tự đi lại**, tương tác với đồ vật, khung hội thoại khi nói chuyện | P0 |
| G3 | Checklist nhiệm vụ trong màn (chính / phụ) | P0 |
| G4 | Hội thoại rẽ nhánh theo lựa chọn | P0 |
| G5 | Chấm 1–3 sao theo: nhiệm vụ chính, nhiệm vụ phụ, độ tự nhiên (lệch ý, mua nhầm, gợi ý, nghe quá mức) | P0 |
| G6 | Chơi lại màn, có biến thể (đổi món, đổi câu hỏi của nhân viên) | P1 |
| G7 | Ví tiền: mua đồ và nghe lại đều tốn tiền, xong màn được trả lương theo số sao | P0 |
| G11 | Giỏ hàng: tự tới kệ, đọc nhãn, lấy hoặc trả lại món | P0 |
| G12 | Đồ vật khám phá (biển báo, giấy dán) mở thêm ghi chú trong sổ tay | P0 |
| G13 | Trạng thái khác: tự tin, giấy tờ đang có | P1 |
| G8 | Giấy tờ/đồ vật mang sang màn sau (có 在留カード mới đăng ký được SIM) | P1 |
| G9 | Sự kiện bất ngờ (tàu trễ, quên ô, động đất nhẹ) | P2 |
| G10 | Tạo nhân vật: tên, ngoại hình, du học sinh / người đi làm | P2 |

### 2.2. Thử thách tiếng Nhật (nằm trong tình huống)

| ID | Dạng | Ví dụ | Ưu tiên |
|---|---|---|---|
| C1 | Chọn câu trả lời | Nhân viên: 「温めますか？」→ chọn 1 trong 3 cách đáp | P0 |
| C2 | Đục lỗ | 「レジ袋は＿＿です」→ 大丈夫 / 大変 / 大切 | P0 |
| C3 | Chọn đúng vật/nút trong cảnh | Bấm đúng nút 「チャージ」 trên máy bán vé | P0 |
| C4 | Sắp xếp câu | [まで][新宿][いくら][ですか] | P1 |
| C10 | Giới hạn giờ trả lời (từ chương 4) | 10–25 giây sau khi nghe xong, ghép câu và điền phiếu được thêm giờ | P0 |
| C5 | Nghe rồi phản ứng. **Lời nhân viên mặc định không hiện chữ** | Nghe gọi rồi tự đi tới đúng quầy | P0 |
| C6 | Điền biểu mẫu | Điền 氏名, 住所, 生年月日 vào tờ khai | P1 |
| C7 | Chọn mức lịch sự | Cùng một ý, chọn câu hợp với sếp / bạn bè | P1 |
| C8 | Tự gõ câu trả lời | Chấp nhận nhiều đáp án tương đương | P2 |
| C9 | Nói bằng micro | Nhận dạng giọng nói | P2 |

### 2.3. Hỗ trợ người học

| ID | Chức năng | Ưu tiên |
|---|---|---|
| H1 | Bật/tắt furigana (**mặc định tắt**) | P0 |
| H2 | Gợi ý 3 nấc: từ khóa → nghĩa → gần như đáp án (dùng nhiều thì giảm sao) | P0 |
| H3 | Bản dịch tiếng Việt chỉ hiện ở phần bài học sau màn | P0 |
| H4 | Giọng đọc của trình duyệt. Nghe lại 100円/lần; từ lần 2 của cùng một câu bị giảm đánh giá. Xem chữ 300円 và giảm đánh giá | P0 |
| H5 | Chạm vào từ để tra nghĩa | P1 |
| H6 | Chế độ dễ / thường / "như thật" (không furigana, không gợi ý) | P1 |
| H7 | Âm thanh thu sẵn hoặc giọng AI chất lượng cao | P2 |

### 2.4. Bài học và sổ tay

| ID | Chức năng | Ưu tiên |
|---|---|---|
| N1 | Màn tổng kết: xem lại từng câu, lựa chọn của mình và cách nói tự nhiên | P0 |
| N2 | Sổ tay tự lưu theo màn, chia 3 mục: **Câu mẫu / Từ vựng / Mẹo đời sống** | P0 |
| N3 | Đánh dấu yêu thích, tìm kiếm | P1 |
| N4 | Ôn tập ngắt quãng từ câu đã sai | P1 |
| N5 | "Phao cứu sinh": xem nhanh câu mẫu theo địa điểm khi ra ngoài thật | P1 |
| N6 | Tự ghi chú: "Hôm nay mình gặp thật rồi!" | P2 |
| N7 | Xuất sang Anki (CSV) | P2 |

### 2.5. Hệ thống

| ID | Chức năng | Ưu tiên |
|---|---|---|
| S1 | Tự lưu tiến độ trên máy, không cần tài khoản | P0 |
| S2 | Game web, chơi được trên trình duyệt máy tính và điện thoại | P0 |
| S3 | Nội dung màn nằm trong file dữ liệu, thêm màn không phải sửa code | P0 |
| S4 | Xuất/nhập **mã lưu** để chuyển máy (đã làm) | P1 |
| S5 | Cài như app, chơi offline (PWA) | P1 |
| S6 | Huy hiệu, chuỗi ngày chơi | P2 |
| S7 | NPC trò chuyện tự do bằng AI | P2 |

## 3. Chưa làm ở bản đầu

- Đồ họa 3D: tốn công, không giúp học nhiều hơn.
- Tài khoản, bảng xếp hạng, nhiều người chơi.
- NPC dùng AI: cần máy chủ, phát sinh chi phí, khó kiểm soát độ đúng của câu nói.
