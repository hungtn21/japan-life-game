import { ask, cloze, form, good, item, level, life, main, miss, npc, odd, phrase, prop, scene, side, vocab, walk } from './_dsl';

const tan = '不動産屋';
export default level({
  id: '16-fudosan', chapter: 4, rate: 1.15, timer: 25, title: 'Thuê nhà', titleJa: '部屋探し',
  intro: 'Điều kiện của bạn: tổng tiền nhà không quá 75.000 yên mỗi tháng (gồm 管理費), ga trong 15 phút đi bộ, có thể sẽ chuyển đi sau khoảng một năm. Từ màn này có giờ: nghe xong phải đáp trong thời gian cho phép.',
  missions: [main('room', 'Tìm được phòng đúng điều kiện'), main('decide', 'Không ký vội'), side('fee', 'Hiểu các khoản tiền ban đầu'), side('kokuchi', 'Phát hiện điều người ta nói khéo'), side('clause', 'Hiểu điều khoản khi trả phòng')],
  places: {
    main: { theme: 'office', width: 2300, props: [prop('board', 640, '物件情報', { id: 'list', label: 'Bảng tin nhà cho thuê', w: 380, c: '#e8643c' }), prop('counter', 1500, 'ご相談', { w: 420, c: '#e8643c' }), prop('plant', 980), prop('seats', 1160, '', { c: '#e8643c', w: 100 }), prop('clock', 1820)], npcs: [npc(tan, 'suit', 1500, { behind: true, id: 'tan', label: 'Nhân viên môi giới' })] },
    room: { theme: 'room', width: 1900, props: [prop('window', 560, ''), prop('window', 1240, ''), prop('door', 1560, '')], npcs: [npc(tan, 'suit', 980)] },
  },
  items: {
    a: item('list', 'paper', '#5aa7b8', 'A', '物件A', '家賃6.8万　管理費5千円\n徒歩12分　普通借家\n敷1・礼1', 'Tiền nhà 68.000, phí quản lý 5.000. Đi bộ 12 phút. Hợp đồng thường. Cọc 1 tháng, lễ kim 1 tháng.', 0, 'good', '6.8万 + 5千円 = 73.000 yên, 12 phút, 普通借家. Khớp cả ba điều kiện.', { one: true, completes: ['room'], notes: ['v-kanrihi'] }),
    b: item('list', 'paper', '#e8643c', 'B', '物件B', '家賃6.5万　管理費1.5万\n徒歩5分　普通借家\n敷0・礼0', 'Tiền nhà 65.000, phí quản lý 15.000. Đi bộ 5 phút. Hợp đồng thường. Không cọc, không lễ kim.', 0, 'miss', 'Cộng 管理費 vào là 80.000 yên, vượt mức.', { one: true, notes: ['v-kanrihi'] }),
    c: item('list', 'paper', '#7b6aa8', 'C', '物件C', '家賃5.9万　管理費3千円\n徒歩8分　定期借家2年\n短期解約違約金：賃料2か月分', 'Tiền nhà 59.000, phí quản lý 3.000. Đi bộ 8 phút. Hợp đồng có thời hạn 2 năm. Trả sớm phạt 2 tháng tiền nhà.', 0, 'miss', 'Rẻ, nhưng 短期解約違約金: chuyển đi sau một năm sẽ mất 2 tháng tiền nhà.', { one: true, notes: ['v-kanrihi', 'v-teiki'] }),
  },
  start: 'enter',
  scenes: {
    enter: scene('main', 280, tan, 'いらっしゃいませ。よろしければ、あちらの物件をご覧になって、気になるものがございましたらお持ちください。', 'Kính chào quý khách. Mời xem các căn đằng kia, thấy căn nào ưng thì mang lại đây ạ.', walk('Đọc bảng tin, chọn một căn đúng điều kiện rồi tới gặp nhân viên.', { tan: 'joken' }, { shop: true, need: 'Bạn chưa chọn căn nào.' })),
    joken: scene('main', 1345, tan, 'こちらですね。ちなみに、ご入居の時期と、保証人になってくださる方はいらっしゃいますか。', 'Căn này ạ. Nhân tiện, quý khách định dọn vào khi nào, và có ai đứng ra bảo lãnh không ạ?', ask('Bạn không có người bảo lãnh.', ['保証会社 = công ty bảo lãnh, trả phí để họ đứng ra.'], [
      good('来月から入居希望です。保証人はいないので、保証会社を利用したいです。', 'shokihiyo', 'Trả lời đủ hai ý và tự đưa ra cách giải quyết.', { notes: ['v-hosho'] }), miss('はい、いらっしゃいます。', 'shokihiyo', 'Bạn không có người bảo lãnh, và いらっしゃる là kính ngữ, không dùng cho phía mình.', { notes: ['v-hosho'] }), odd('保証人がいません。だめですか。', 'shokihiyo', 'Được, nhưng còn thiếu thời điểm dọn vào. Nêu luôn 保証会社 thì chủ động hơn.', { notes: ['v-hosho'] })])),
    shokihiyo: scene('main', 1345, tan, '初期費用ですが、敷金と礼金が一か月分ずつ、それに仲介手数料と、保証会社の初回保証料がかかります。', 'Về chi phí ban đầu: tiền cọc và lễ kim mỗi thứ một tháng, thêm phí môi giới và phí bảo lãnh lần đầu ạ.', form('Khoản nào là khoản nào?', [['敷金', 'tiền cọc, có thể được trả lại/tiền biếu chủ nhà, không trả lại', 0], ['礼金', 'tiền biếu chủ nhà, không trả lại/tiền cọc, có thể được trả lại', 0], ['仲介手数料', 'trả cho bên môi giới/trả cho công ty bảo lãnh', 0]], ['礼 = lễ, cảm ơn'],
      good('*Hiểu đúng hết', 'naiken', '敷金 là cọc, trừ chi phí sửa rồi trả lại. 礼金 thì mất hẳn.', { completes: ['fee'], notes: ['v-shikikin'] }), miss('*Nhầm khoản', 'naiken', 'Nhớ: 礼 là lễ, cho đi không lấy lại. 敷金 là cọc.', { notes: ['v-shikikin'] }))),
    naiken: scene('room', 800, tan, '日当たりも良くて、人気のお部屋です。…一点だけ、告知事項がございまして。', 'Phòng nhiều nắng, được ưa chuộng lắm ạ. ...Chỉ có một điểm, là có mục cần thông báo.', { narr: 'Bạn đi xem phòng. Nhân viên hạ giọng.', ...ask('Bạn làm gì?', ['告知事項 = điều bắt buộc phải nói trước với người thuê'], [
      good('告知事項というのは、具体的にどういうことでしょうか。', 'jiko', '具体的に = cụ thể. Đã nghe 告知事項 thì nhất định phải hỏi cho rõ.', { completes: ['kokuchi'], notes: ['v-kokuchi'] }), miss('人気なんですね。よかったです。', 'jiko', 'Bỏ lỡ chi tiết quan trọng nhất câu.', { notes: ['v-kokuchi'] }), miss('一点なら、安いですね。', 'jiko', '一点だけ ở đây là "chỉ một điều", không phải giá.', { notes: ['v-kokuchi'] })]) }),
    jiko: scene('room', 800, tan, '以前、こちらで入居者様がお一人でお亡くなりになったことがございます。', 'Trước đây từng có người thuê qua đời một mình tại phòng này ạ.', ask('Bạn đáp thế nào?', ['Chưa cần quyết định ngay.'], [
      good('教えていただき、ありがとうございます。それも含めて検討します。', 'keiyaku', '〜も含めて検討します = sẽ cân nhắc cả điều đó. Bình tĩnh và lịch sự.', { notes: ['p-kento'] }), odd('えっ、怖い！帰ります！', 'keiyaku', 'Cảm xúc thật, nhưng nên nói lịch sự là muốn xem phòng khác.', { notes: ['p-kento'] }), miss('おめでとうございます。', 'keiyaku', 'お亡くなりになる = qua đời. Câu này là tai nạn lớn đấy.', { notes: ['p-kento'] })])),
    keiyaku: scene('main', 1345, tan, '解約の際は、一か月前までにご連絡ください。なお、退去時のクリーニング代は、特約により借主様のご負担となります。', 'Khi hủy hợp đồng xin báo trước một tháng. Ngoài ra, tiền vệ sinh khi trả phòng theo điều khoản đặc biệt sẽ do người thuê chịu ạ.', ask('Hiểu thế nào cho đúng?', ['借主 = người thuê. ご負担 = chịu chi phí.'], [
      good('*Báo trước 1 tháng, và tiền vệ sinh do tôi trả', 'tatami', '借主 = người thuê (bạn). 特約 là điều khoản thêm, nên hỏi số tiền cụ thể.', { completes: ['clause'], notes: ['v-tokuyaku'] }), miss('*Báo trước 1 tháng, và tiền vệ sinh do chủ nhà trả', 'tatami', 'Chủ nhà là 貸主. 借主 là người đi thuê.', { notes: ['v-tokuyaku'] }), miss('*Ở ít nhất 1 tháng, và phải tự dọn phòng', 'tatami', '一か月前までに = chậm nhất trước một tháng. ご負担 là chịu tiền.', { notes: ['v-tokuyaku'] })])),
    tatami: scene('main', 1345, '', '', '', { narr: 'Bạn muốn hỏi: tường ngả màu vì nắng, vết tủ lạnh trên sàn có bị trừ tiền không?', ...cloze('Hỏi về hao mòn tự nhiên.', '普通に生活していてできた傷や汚れも、借主の＿＿になりますか。', ['Chịu chi phí.'], [
      good('負担', 'push', '借主の負担になる = người thuê phải chịu. Hao mòn thông thường về nguyên tắc không phải do người thuê chịu.', { notes: ['l-genjo'] }), miss('担当', 'push', '担当 = người phụ trách.', { notes: ['l-genjo'] }), miss('負傷', 'push', '負傷 = bị thương.', { notes: ['l-genjo'] })]) }),
    push: scene('main', 1345, tan, '実は、今朝ほかのお客様からもお問い合わせがありまして。本日お申し込みいただければ、お部屋を押さえられますが、いかがなさいますか。', 'Thật ra sáng nay cũng có khách khác hỏi. Nếu hôm nay quý khách đăng ký thì tôi giữ phòng được, quý khách thấy sao ạ?', ask('Bạn bị giục. Làm gì?', ['Xin tài liệu, hẹn thời điểm trả lời cụ thể.'], [
      good('一度持ち帰って検討したいので、見積書をいただけますか。明日の昼までにご連絡します。', 'fin', '持ち帰って検討 = mang về cân nhắc. Có 見積書 và có hạn trả lời: vừa chắc vừa nghiêm túc.', { completes: ['decide'], notes: ['p-mochikaette'] }), miss('え、じゃあ、今すぐ申し込みます！', 'fin', 'Ký vì sợ mất là cách dễ hối hận nhất. Xin 見積書 về xem đã.', { notes: ['p-mochikaette'] }), odd('考えます。', 'fin', 'Không sai, nhưng nên nói khi nào trả lời.', { completes: ['decide'], notes: ['p-mochikaette'] })])),
    fin: scene('main', 1345, tan, 'かしこまりました。では、ご連絡をお待ちしております。', 'Tôi hiểu rồi ạ. Vậy tôi chờ liên lạc của quý khách.', { narr: 'Trên tàu về, bạn mở tờ giấy ra cộng lại từng dòng một. Cảm giác nắm được mọi thứ trong tay thật dễ chịu.', end: true }),
  },
  notes: {
    'v-kanrihi': vocab('家賃／管理費（共益費）', 'Tiền nhà / phí quản lý. Luôn cộng cả hai khi so sánh.'),
    'v-teiki': vocab('普通借家／定期借家／短期解約違約金', 'Hợp đồng thường / hợp đồng có thời hạn / phạt khi trả sớm.'),
    'v-hosho': vocab('保証人／保証会社', 'Người bảo lãnh / công ty bảo lãnh.'),
    'v-shikikin': vocab('敷金／礼金／仲介手数料', 'Tiền cọc / tiền biếu chủ nhà / phí môi giới.'),
    'v-kokuchi': vocab('告知事項', 'Điều phải báo trước về phòng, ví dụ từng có người qua đời. Thấy là phải hỏi.'),
    'p-kento': phrase('それも含めて検討します', 'Sẽ cân nhắc cả điều đó. Chưa hứa gì.'),
    'v-tokuyaku': vocab('特約／借主／貸主／負担', 'Điều khoản đặc biệt / người thuê / chủ nhà / chịu chi phí.'),
    'p-mochikaette': phrase('一度持ち帰って検討します', 'Câu tránh ký vội. Kèm 見積書をいただけますか và hạn trả lời.'),
    'l-genjo': life('Hao mòn tự nhiên khi trả phòng', 'Theo hướng dẫn của Bộ Đất đai, hao mòn do sinh hoạt bình thường về nguyên tắc không phải người thuê chịu, trừ khi hợp đồng có 特約. Chụp ảnh phòng ngay ngày dọn vào.', 'https://www.mlit.go.jp/common/001016469.pdf'),
  },
});
