import { ask, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const gyo = '行員', otoko = '知らない男';
export default level({
  id: '09-ginko', chapter: 2, rate: 1.05, title: 'Mở tài khoản ngân hàng', titleJa: '口座開設',
  intro: 'Công ty chuyển lương qua ngân hàng nên bạn cần tài khoản. Bạn sang Nhật được 8 tháng, và đã đặt lịch hẹn 10:00.',
  missions: [main('open', 'Mở được tài khoản'), main('safe', 'Đặt mã PIN an toàn'), side('sit', 'Hiểu đúng lời mời chờ'), side('card', 'Biết thẻ sẽ tới thế nào'), side('refuse', 'Tránh được một cái bẫy')],
  places: {
    main: { theme: 'office', width: 2300,
      props: [prop('machine', 420, 'ATM', { c: '#2f6fb5' }), prop('machine', 580, 'ATM', { c: '#2f6fb5' }), prop('seats', 940, '', { c: '#2f6fb5', id: 'sofa', label: 'Ghế chờ', w: 190 }), prop('phone', 1180, '', { id: 'phone', label: 'Điện thoại bàn' }), prop('counter', 1620, '口座開設', { w: 420, c: '#2f6fb5' }), prop('plant', 1960), prop('poster', 760, '口座の売買は\n犯罪です！', { id: 'poster', label: 'Tờ cảnh báo', c: '#c0392b', w: 150 }), prop('clock', 1400)],
      npcs: [npc(gyo, 'suitF', 1620, { behind: true, id: 'gyoin', label: 'Nhân viên ngân hàng' })] },
    out: { theme: 'street', width: 2000, props: [prop('building', 420, '銀行', { c: '#7f93b8' }), prop('tree', 820), prop('vending', 1500), prop('building', 1800, 'カフェ', { c: '#c98f6a', w: 280 })], npcs: [npc(otoko, 'uncle', 1160)] },
  },
  signs: { poster: { title: 'Tờ cảnh báo', ja: '口座の売買は犯罪です！', narr: 'Chữ đỏ, dấu chấm than. Chắc có lý do.', notes: ['l-baibai'] } },
  start: 'enter',
  scenes: {
    enter: scene('main', 240, '', '', '', walk('Tới quầy 口座開設.', { gyoin: 'purpose' }, { blocked: { sofa: 'Báo với quầy trước đã.', phone: 'Bạn không cần gọi ai cả.' } })),
    purpose: scene('main', 1475, gyo, 'いらっしゃいませ。ご予約のお客様ですね。本日はどのようなご用件でしょうか。', 'Kính chào quý khách. Quý khách có đặt lịch phải không ạ? Hôm nay quý khách cần gì ạ?', order('Nói mục đích.', '給料の/振り込みに/使いたいので/口座を/開設したいんですが', ['Lý do nói trước: 〜ので.', '振り込み = chuyển khoản', '口座を開設する = mở tài khoản.'],
      good('*Nói rõ lý do và việc cần làm', 'months', 'Nói sẵn 利用目的 thì đỡ bị hỏi lại. Ngân hàng luôn hỏi mục đích mở tài khoản.', { notes: ['v-kaisetsu'] }), miss('*Nói lộn xộn', 'months', 'Lý do + ので, rồi mới tới việc muốn làm + んですが.', { notes: ['v-kaisetsu'] }))),
    months: scene('main', 1475, gyo, '失礼ですが、日本にいらっしゃってから、六か月以上経っていらっしゃいますか。', 'Xin lỗi, quý khách sang Nhật đã được hơn 6 tháng chưa ạ?', ask('Bạn đáp thế nào?', ['経つ = (thời gian) trôi qua', 'いらっしゃる ở đây là kính ngữ của 来る', 'Bạn sang được 8 tháng.'], [
      good('はい、八か月になります。', 'papers', '〜になります = tính tới nay được ... Câu trả lời trọn vẹn, tự nhiên.', { notes: ['p-ninarimasu', 'l-6months'] }),
      odd('はい、八か月いらっしゃいました。', 'papers', 'Không dùng kính ngữ cho chính mình. Nói 八か月になります.', { notes: ['p-ninarimasu', 'l-6months'] }),
      miss('はい、八月に来ました。', 'papers', '八か月 (8 tháng) khác 八月 (tháng Tám). Họ tưởng bạn mới sang bốn tháng.', { notes: ['p-ninarimasu', 'l-6months'] })])),
    papers: scene('main', 1475, gyo, 'ありがとうございます。では、書類を確認いたしますので、あちらにおかけになってお待ちください。', 'Cảm ơn quý khách. Tôi sẽ kiểm tra giấy tờ, mời quý khách ngồi đằng kia đợi ạ.', ask('Bạn làm gì?', ['かける có nhiều nghĩa: gọi điện, ngồi, treo...', 'おかけになって không có 電話.', 'おかけください = mời ngồi.'], [
      good('*Ngồi xuống ghế chờ', 'form', '(椅子に)かける = ngồi. おかけください = mời ngồi.', { spot: 'sofa', completes: ['sit'], notes: ['p-okake'] }),
      miss('*Ra chỗ điện thoại bàn', 'phone', 'かける ở đây là ngồi, không phải 電話をかける.', { spot: 'phone', notes: ['p-okake'] })])),
    phone: scene('main', 1180, gyo, 'あの、お客様。お電話ではなく、お席のほうで…。', 'Dạ thưa quý khách, không phải điện thoại, mà là ghế ạ...', { next: 'form' }),
    form: scene('main', 940, '', '', '', { narr: 'Họ đưa bạn tờ đơn.', ...form('Điền đơn mở tài khoản.', [['フリガナ', 'グエン　アン/Nguyen An/阮　安', 0], ['ご職業', '会社員/無職/自営業', 0], ['ご利用目的', '給与受取/事業費決済', 0], ['お届け印', 'サイン（署名）/家族の印鑑', 0]], ['フリガナ viết bằng katakana', '給与受取 = nhận lương'],
      good('*Đơn hoàn chỉnh', 'pin', 'フリガナ luôn viết bằng katakana. Nhiều ngân hàng nhận chữ ký thay 印鑑.', { notes: ['v-furigana'] }), miss('*Đơn phải sửa', 'pin', 'フリガナ: katakana. Mục đích: 給与受取. Chữ ký phải là của chính bạn.', { notes: ['v-furigana'] })) }),
    pin: scene('main', 1475, gyo, '暗証番号を四桁でお決めください。生年月日や電話番号など、推測されやすい番号はお避けください。', 'Mời quý khách chọn mã PIN 4 số. Xin tránh những số dễ đoán như ngày sinh hay số điện thoại ạ.', { narr: 'Bạn sinh ngày 15/4/1998. Số điện thoại có đuôi 6620.', ...ask('Chọn mã PIN.', ['避ける = tránh', '推測 = đoán', 'Không dùng ngày sinh, năm sinh, đuôi số điện thoại.'], [
      good('7302', 'deliver', 'Không dính tới thông tin cá nhân.', { completes: ['safe'], notes: ['v-ansho'] }),
      miss('0415', 'deliver', 'Đây là ngày sinh, đúng thứ họ bảo tránh.', { notes: ['v-ansho'] }),
      miss('1998', 'deliver', 'Đây là năm sinh, rất dễ đoán.', { notes: ['v-ansho'] }),
      miss('6620', 'deliver', 'Đây là đuôi số điện thoại của bạn.', { notes: ['v-ansho'] })]) }),
    deliver: scene('main', 1475, gyo, 'キャッシュカードは、一週間から十日ほどで、簡易書留にてご自宅にお届けします。ご不在ですとお受け取りになれませんので、ご注意ください。', 'Thẻ ATM sẽ được gửi về nhà bằng thư bảo đảm sau khoảng một tuần tới mười ngày. Nếu vắng nhà thì không nhận được, xin quý khách lưu ý.', ask('Nghĩa là sao?', ['簡易書留 = thư bảo đảm', 'ご不在 = vắng nhà', 'Phải có người nhận tận tay.'], [
      good('*Thẻ gửi về nhà, phải có mặt để nhận', 'bye', '簡易書留 giao tận tay, không bỏ hộp thư. Vắng nhà thì hẹn giao lại.', { completes: ['card', 'open'], notes: ['v-kakitome'] }),
      miss('*Một tuần sau quay lại ngân hàng lấy thẻ', 'bye', 'ご自宅にお届けします = giao tới nhà.', { completes: ['open'], notes: ['v-kakitome'] }),
      miss('*Thẻ sẽ nằm trong hộp thư, lúc nào lấy cũng được', 'bye', '簡易書留 cần người nhận, không bỏ vào hộp thư.', { completes: ['open'], notes: ['v-kakitome'] })])),
    bye: scene('main', 1475, gyo, '本日はご来店ありがとうございました。', 'Cảm ơn quý khách đã tới hôm nay.', { narr: 'Bạn cầm cuốn sổ 通帳 mới tinh bước ra ngoài.', next: 'scam' }),
    scam: scene('out', 1010, otoko, 'ねえ、君。使ってない口座ない？一つ三万円で買い取るよ。みんなやってるから、大丈夫だって。', 'Này em, có tài khoản nào không dùng không? Anh mua lại 3 vạn một cái. Ai cũng làm mà, không sao đâu.', ask('Bạn làm gì?', ['買い取る = mua lại', 'Nhớ tờ cảnh báo màu đỏ trong ngân hàng.', 'Đây là phạm pháp.'], [
      good('お断りします。', 'fin', 'お断りします = tôi từ chối. Dứt khoát, không cần giải thích, rồi đi ngay.', { completes: ['refuse'], notes: ['l-baibai', 'p-okotowari'] }),
      miss('五万円なら考えます。', 'fin', 'Bán tài khoản là phạm pháp, có thể bị phạt và trục xuất. Đừng đùa với lời này.', { notes: ['l-baibai', 'p-okotowari'] }),
      odd('今日はちょっと…。', 'fin', 'Từ chối vòng với kiểu người này thì họ còn bám theo. Cần nói dứt khoát.', { completes: ['refuse'], notes: ['l-baibai', 'p-okotowari'] })])),
    fin: scene('out', 700, '', '', '', { narr: 'Bạn bước nhanh về phía ga, tay giữ chặt túi. Lương tháng này sẽ có chỗ để về.', end: true }),
  },
  notes: {
    'v-kaisetsu': vocab('口座を開設する／振り込み', 'Mở tài khoản / chuyển khoản. 利用目的 = mục đích dùng.'),
    'p-ninarimasu': phrase('八か月になります', 'Tính tới nay được 8 tháng. Phân biệt 八か月 (8 tháng) và 八月 (tháng Tám).'),
    'p-okake': phrase('おかけになってお待ちください', 'Mời ngồi đợi. (椅子に)かける = ngồi.'),
    'v-furigana': vocab('フリガナ／ふりがな', 'Viết katakana thì điền katakana, viết hiragana thì điền hiragana.'),
    'v-ansho': vocab('暗証番号', 'Mã PIN. 推測されやすい = dễ bị đoán.'),
    'v-kakitome': vocab('簡易書留／不在', 'Thư bảo đảm, giao tận tay / vắng nhà.'),
    'p-okotowari': phrase('お断りします', 'Từ chối dứt khoát. Dùng với người mời chào đáng ngờ.'),
    'l-6months': life('Sang Nhật chưa đủ 6 tháng', 'Thường bị coi là 非居住者, tài khoản bị hạn chế chuyển tiền. Đủ 6 tháng phải mang 在留カード tới ngân hàng để đổi, không tự động đổi.', 'https://www.ms.u-tokyo.ac.jp/kyoumu/af0e09fda625f72d752576c7d8df81efc92655e2.pdf'),
    'l-baibai': life('Bán tài khoản là phạm pháp', 'Bán hoặc cho người khác dùng tài khoản là tội phạm, có thể bị phạt, trục xuất, cấm nhập cảnh. Về nước thì nhớ đóng tài khoản.', 'https://www.fsa.go.jp/user/02.pdf'),
  },
});
