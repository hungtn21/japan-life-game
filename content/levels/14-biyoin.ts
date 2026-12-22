import { ask, cloze, form, good, level, main, miss, npc, odd, phrase, prop, scene, side, vocab, walk } from './_dsl';

const bi = '美容師';
export default level({
  id: '14-biyoin', chapter: 3, rate: 1.15, title: 'Cắt tóc không hối hận', titleJa: '美容院',
  intro: 'Tuần sau bạn có buổi chụp ảnh. Bạn muốn: ngắn đi 2cm, tóc mái không che mắt, tỉa bớt cho nhẹ. Không uốn, không nhuộm, về trước 18:00.',
  missions: [main('cut', 'Ra đúng kiểu tóc mong muốn'), main('length', 'Nói đúng độ dài'), side('book', 'Xác nhận lịch hẹn'), side('wash', 'Sống sót qua màn gội đầu'), side('upsell', 'Không bị mời thêm dịch vụ'), side('fix', 'Dám nói khi chưa ưng')],
  bill: 4400, billLabel: 'Tiền cắt tóc',
  places: { main: { theme: 'salon', width: 2300,
    props: [prop('door', 180, '入口'), prop('counter', 520, '受付', { w: 300, c: '#7b6aa8' }), prop('sofa', 880, '', { c: '#b9a5d6', id: 'sofa', label: 'Sofa chờ' }), prop('mirror', 1240, '', { id: 'mirror', label: 'Ghế cắt tóc' }), prop('mirror', 1460), prop('bed', 1830, '', { c: '#7b6aa8', id: 'wash', label: 'Ghế gội đầu' }), prop('plant', 2110)],
    npcs: [npc('受付の人', 'suitF', 520, { behind: true, id: 'uke', label: 'Lễ tân' }), npc(bi, 'barber', 1480)] } },
  start: 'enter',
  scenes: {
    enter: scene('main', 260, '', '', '', walk('Tới quầy lễ tân.', { uke: 'book' }, { blocked: { mirror: 'Phải báo tên trước đã.', wash: 'Chưa tới lượt gội đầu.', sofa: 'Báo với lễ tân rồi hãy ngồi.' } })),
    book: scene('main', 370, '受付の人', 'いらっしゃいませ。ご予約はされていますか。', 'Kính chào quý khách. Quý khách có đặt lịch trước không ạ?', cloze('Bạn đặt lịch 16:30 tên Nguyen.', 'はい、四時半に予約＿＿グエンです。', ['Mệnh đề bổ nghĩa cho tên mình.', '予約した / 予約している グエンです'], [
      good('した', 'consult', '〜に予約したグエンです: giờ hẹn + tên. Câu chuẩn khi tới nơi.', { completes: ['book'], notes: ['p-yoyaku'] }), miss('された', 'consult', '予約された là kính ngữ hoặc bị động, không dùng cho chính mình.', { notes: ['p-yoyaku'] }), miss('したい', 'consult', '予約したい = muốn đặt lịch, tức là chưa đặt.', { notes: ['p-yoyaku'] })])),
    consult: scene('main', 1335, bi, '今日はどんな感じにしましょうか。', 'Hôm nay mình làm kiểu thế nào nhỉ?', { narr: 'Bạn muốn ngắn đi 2cm.', ...ask('Nói về độ dài.', ['に và くらい tạo khác biệt rất lớn.', '2cmに = còn lại 2cm!'], [
      good('全体的に二センチくらい切ってください。', 'bangs', '二センチ切る = cắt đi 2cm. 全体的に = đều cả đầu.', { completes: ['length'], notes: ['p-nisenchi'] }),
      miss('全体を二センチにしてください。', 'panic', '二センチにする = làm cho CÒN 2cm. Gần như húi cua!', { notes: ['p-nisenchi'] }),
      odd('短くしてください。', 'bangs', 'Ngắn cỡ nào? Mỗi người hiểu một kiểu, nên nói số cm.', { completes: ['length'], notes: ['p-nisenchi'] })]) }),
    panic: scene('main', 1335, bi, 'えっ、二センチに？ かなり短くなりますけど、本当によろしいですか。', 'Ơ, còn 2 phân ạ? Sẽ ngắn lắm đấy, thật sự được chứ ạ?', { narr: 'Tay kéo dừng lại giữa không trung.', ...ask('Cứu lấy mái tóc!', ['切る chứ không phải にする'], [
      good('あ、違います！二センチだけ切ってください。', 'bangs', 'だけ giúp nói rõ: chỉ cắt đi 2cm thôi.', { completes: ['length'], notes: ['p-nisenchi'] }), miss('はい、よろしいです。', 'bangs', 'Bạn vừa đồng ý để tóc còn 2cm...', { notes: ['p-nisenchi'] })]) }),
    bangs: scene('main', 1335, bi, '前髪はどうされます？ 眉にかかるくらいか、目にかからないくらいか。', 'Tóc mái thì sao ạ? Chạm lông mày, hay chỉ cần không che mắt?', form('Chốt các chi tiết.', [['前髪', '目にかからないくらい/目が隠れるくらい', 0], ['量', '軽くすいてください/増やしてください', 0], ['カラー', 'なし/明るめ', 0], ['パーマ', 'なし/ゆるめ', 0]], ['かかる = chạm vào, che', 'すく = tỉa bớt cho mỏng'],
      good('*Chốt xong', 'gowash', 'すく = tỉa mỏng. 〜くらい để nói độ dài theo mốc trên mặt.', { notes: ['v-suku'] }), miss('*Có chỗ nói nhầm', 'gowash', 'Bạn cần: mái không che mắt, tỉa bớt, không nhuộm, không uốn.', { notes: ['v-suku'] }))),
    gowash: scene('main', 1335, bi, 'では、先にシャンプーしますので、奥の台へどうぞ。', 'Vậy mình gội trước nhé, mời ra ghế phía trong.', ask('Đi đâu?', ['奥 = phía trong'], [good('*Ghế gội đầu phía trong', 'temp', '奥の台 = ghế gội ở phía trong.', { spot: 'wash' }), miss('*Ngồi yên ở ghế cắt', 'temp', '奥の台へどうぞ là mời bạn di chuyển.', { spot: 'mirror' })])),
    temp: scene('main', 1700, bi, 'お湯加減はいかがですか。かゆいところはございませんか。', 'Nước vừa chưa ạ? Có chỗ nào ngứa không ạ?', { narr: 'Mặt bạn đang bị che khăn. Nước vừa đẹp.', ...ask('Bạn đáp thế nào?', ['Hai câu hỏi thủ tục, hầu như ai cũng trả lời giống nhau.'], [
      good('ちょうどいいです。大丈夫です。', 'cutting', 'ちょうどいい = vừa đẹp. Với câu かゆいところ, đa số khách chỉ đáp 大丈夫です.', { completes: ['wash'], notes: ['p-yukagen'] }),
      miss('お湯が好きです。', 'cutting', 'お湯加減 là độ nóng của nước.', { notes: ['p-yukagen'] }),
      odd('背中がかゆいです。', 'cutting', 'Họ hỏi về da đầu thôi... Cả tiệm cười.', { completes: ['wash'], notes: ['p-yukagen'] })]) }),
    cutting: scene('main', 1335, bi, 'お仕事帰りですか。お休みの日は何されてるんですか。', 'Anh/chị đi làm về ạ? Ngày nghỉ thường làm gì ạ?', ask('Bắt chuyện nhẹ nhàng.', ['Câu xã giao, đáp ngắn cũng được.'], [
      good('最近は、日本語の勉強がてら、映画を見てます。', 'treatment', '〜がてら = tiện thể. Kể một chi tiết nhỏ là câu chuyện tự chạy.', { notes: ['p-gatera'] }), odd('寝てます。', 'treatment', 'Thật thà, nhưng câu chuyện dừng ở đó.', { notes: ['p-gatera'] }), miss('それは個人情報です。', 'treatment', 'Chỉ là chuyện phiếm thôi, không ai điều tra bạn cả.', { notes: ['p-gatera'] })])),
    treatment: scene('main', 1335, bi, '毛先がだいぶ傷んでますね。今日ならトリートメントが半額ですけど、されていかれますか。三十分ほどでできますよ。', 'Đuôi tóc hư khá nhiều rồi. Hôm nay dưỡng tóc giảm nửa giá, anh/chị làm luôn không? Khoảng 30 phút là xong.', { narr: 'Đã 17:40. Bạn cần về trước 18:00.', ...ask('Bạn đáp thế nào?', ['Từ chối kèm lý do thật.'], [
      good('この後予定があるので、また次回お願いします。', 'mirror', 'Lý do + また次回: từ chối mà vẫn vui vẻ.', { completes: ['upsell'], notes: ['p-jikai'] }), miss('半額なら…はい。', 'mirror', 'Bạn sẽ trễ hẹn. Giảm giá không có nghĩa là cần.', { notes: ['p-jikai'] }), odd('結構です。', 'mirror', 'Ổn, nhưng với người đang cầm kéo, thêm lý do sẽ thân thiện hơn.', { completes: ['upsell'], notes: ['p-jikai'] })]) }),
    mirror: scene('main', 1335, bi, '後ろはこんな感じですが、いかがでしょうか。', 'Phía sau như thế này ạ, anh/chị thấy sao?', { narr: 'Trong gương, hai bên mai vẫn còn hơi dài so với ý bạn.', ...ask('Nói thật hay im lặng?', ['Đây là lúc để nói.', 'もう少し〜'], [
      good('横をもう少しだけ短くしてもらえますか。', 'fin', 'Hỏi いかがでしょうか là để bạn góp ý. もう少しだけ giúp lời nhờ nhẹ nhàng.', { completes: ['fix', 'cut'], notes: ['p-mosukoshi'] }),
      miss('はい、いいです…', 'fin', 'Về nhà mới tiếc thì muộn. Góp ý lúc này hoàn toàn bình thường.', { completes: ['cut'], notes: ['p-mosukoshi'] })], { pays: true }) }),
    fin: scene('main', 370, '受付の人', 'お疲れ様でした。とてもお似合いですよ。', 'Xong rồi ạ. Hợp với anh/chị lắm.', { narr: 'Gió lùa sau gáy, nhẹ hẳn đầu. Buổi chụp ảnh tuần sau yên tâm rồi.', end: true }),
  },
  notes: {
    'p-yoyaku': phrase('四時半に予約したグエンです', 'Giờ + に予約した + tên. Dùng ở tiệm tóc, nhà hàng, phòng khám.'),
    'p-nisenchi': phrase('二センチ切る／二センチにする', 'Cắt đi 2cm / làm cho còn 2cm. Nhầm một chữ là đội mũ cả tháng.'),
    'v-suku': vocab('すく／前髪／〜にかからない', 'Tỉa mỏng / tóc mái / không chạm tới. Mang theo ảnh mẫu là chắc nhất.'),
    'p-yukagen': phrase('お湯加減はいかがですか', 'Nước nóng vừa chưa. Đáp ちょうどいいです, もう少しぬるめで = cho nguội bớt.'),
    'p-gatera': phrase('〜がてら', 'Tiện thể, vừa ... vừa. 散歩がてら買い物に行く.'),
    'p-jikai': phrase('また次回お願いします', 'Hẹn lần sau. Từ chối mời thêm dịch vụ rất êm.'),
    'p-mosukoshi': phrase('もう少しだけ短くしてもらえますか', '"Ngắn thêm chút xíu nữa được không". Góp ý khi được hỏi いかがでしょうか.'),
  },
});
