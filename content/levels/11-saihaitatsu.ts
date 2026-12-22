import { ask, cloze, form, good, level, life, main, miss, npc, odd, phrase, prop, scene, side, vocab, walk } from './_dsl';

const auto = '自動音声', driver = '配達員';
export default level({
  id: '11-saihaitatsu', chapter: 3, rate: 1.1, title: 'Hẹn giao lại hàng', titleJa: '再配達',
  intro: 'Về tới nhà lúc 18:30, bạn thấy tờ giấy trong hộp thư: 不在票. Dì ở Nagoya gửi đồ ăn Việt lên cho bạn, loại phải giữ lạnh. Mai bạn đi làm từ 9:00 tới 18:00.',
  missions: [main('get', 'Nhận được gói hàng'), main('time', 'Hẹn đúng giờ có mặt ở nhà'), side('read', 'Đọc đúng tờ 不在票'), side('cold', 'Hiểu vì sao không để trước cửa được'), side('thanks', 'Nói một câu tử tế với người giao hàng')],
  bill: 1200, billLabel: 'Tiền trả khi nhận hàng',
  places: {
    hall: { theme: 'corridor', width: 2100, props: [prop('door', 380, '101'), prop('locker', 760, '郵便受け', { id: 'post', label: 'Hộp thư' }), prop('locker', 1160, '宅配ボックス', { id: 'box', label: 'Tủ nhận hàng' }), prop('door', 1620, '203', { id: 'home', label: 'Phòng của bạn' }), prop('plant', 1400)] },
    room: { theme: 'room', width: 1900, props: [prop('window', 520, 'night'), prop('sofa', 760, '', { c: '#7b9fb8' }), prop('clock', 1000), prop('door', 1500, ''), prop('boxes', 1210)], npcs: [] },
    door: { theme: 'corridor', width: 1900, props: [prop('door', 620, '203'), prop('plant', 1300), prop('window', 1560)], npcs: [npc(driver, 'courier', 960)] },
  },
  signs: { post: { title: 'Tờ 不在票', ja: 'ご不在のため持ち帰りました。クール便（冷蔵）・着払い 1,200円・保管期限 7日間', narr: 'Ba chữ quan trọng: クール便, 着払い, 保管期限.', notes: ['v-fuzaihyo', 'l-7days'] } },
  start: 'find',
  scenes: {
    find: scene('hall', 520, '', '', '', walk('Xem tờ giấy trong hộp thư, rồi về phòng gọi điện.', { home: 'quiz' }, { blocked: { box: 'Tủ trống. Hàng chưa được để ở đây.' } })),
    quiz: scene('room', 700, '', '', '', { narr: 'Tờ giấy ghi: "クール便（冷蔵）・着払い 1,200円・保管期限 7日間".', ...form('Đọc tờ 不在票.', [['クール便', 'hàng giữ lạnh/hàng giao nhanh', 0], ['着払い', 'người nhận trả tiền/người gửi trả rồi', 0], ['保管期限 7日間', 'giữ hàng 7 ngày/giao sau 7 ngày', 0]], ['着 = tới nơi, 払い = trả', '保管 = giữ hộ, 期限 = hạn'],
      good('*Đọc đúng hết', 'auto', '着払い: tới nơi mới trả, tức người nhận trả. Ngược lại là 元払い.', { completes: ['read'], notes: ['v-chakubarai'] }), miss('*Hiểu nhầm một chỗ', 'auto', 'クール便 là hàng lạnh, 着払い là người nhận trả tiền, 保管期限 là hạn giữ hàng.', { notes: ['v-chakubarai'] })) }),
    auto: scene('room', 700, auto, '再配達のご希望は一を、集荷のご依頼は二を、オペレーターとのお話をご希望の方は、九を押してください。', 'Muốn giao lại xin bấm 1, muốn đặt lấy hàng xin bấm 2, muốn nói chuyện với tổng đài viên xin bấm 9.', { narr: 'Bạn muốn hẹn giao lại.', ...ask('Bấm phím nào?', ['集荷 = tới lấy hàng để gửi đi', '再 = lại'], [
      good('1', 'operator', '再配達 = giao lại.', { notes: ['v-shuka'] }), miss('2', 'operator', '集荷 là họ tới nhà lấy hàng bạn muốn gửi.', { notes: ['v-shuka'] }), odd('9', 'operator', 'Gặp người thật cũng được, nhưng phải chờ lâu.', { notes: ['v-shuka'] })]) }),
    operator: scene('room', 700, 'オペレーター', '本日分の受付は、あいにく締め切っておりまして、最短で明日の午前中、または十八時から二十時、十九時から二十一時でしたら承れます。', 'Rất tiếc đã hết giờ nhận đăng ký cho hôm nay. Sớm nhất là sáng mai, hoặc 18 đến 20 giờ, 19 đến 21 giờ thì chúng tôi nhận được ạ.', { narr: 'Mai bạn tan làm lúc 18:00, về tới nhà khoảng 18:45.', ...ask('Hẹn khung giờ nào?', ['18:45 mới về tới nhà', '承る = nhận (khiêm nhường của 引き受ける)'], [
      good('明日の十九時から二十一時でお願いします。', 'leave', '18:45 về tới nhà, nên khung 19 đến 21 giờ là an toàn.', { completes: ['time'], notes: ['p-shimekiri'] }),
      miss('明日の十八時から二十時でお願いします。', 'leave', 'Họ có thể tới lúc 18:05, khi bạn còn trên tàu.', { notes: ['p-shimekiri'] }),
      miss('今日の十九時でお願いします。', 'leave', '本日分は締め切っております = hôm nay hết nhận rồi.', { notes: ['p-shimekiri'] })]) }),
    leave: scene('room', 700, '', '', '', { narr: 'Nghĩ tới chuyện vắng nhà, bạn hỏi thêm về 置き配 (để hàng trước cửa).', ...cloze('Hỏi xin để trước cửa.', 'もし不在でしたら、玄関前に＿＿いただくことはできますか。', ['Để lại đó: 置く', '〜ておく / 置いて'], [
      good('置いて', 'dekikaneru', '〜ていただくことはできますか: hỏi xem có thể nhờ được không.', { notes: ['p-itadakukoto'] }), miss('置かれて', 'dekikaneru', '置かれて là bị động hoặc kính ngữ, không ghép với いただく.', { notes: ['p-itadakukoto'] }), miss('置けて', 'dekikaneru', '置ける là thể khả năng. Nhờ thì dùng 置いて いただく.', { notes: ['p-itadakukoto'] })]) }),
    dekikaneru: scene('room', 700, 'オペレーター', '申し訳ございません。クール便につきましては、玄関前へのお届けはいたしかねます。', 'Thành thật xin lỗi. Với hàng giữ lạnh, chúng tôi không thể để trước cửa ạ.', ask('Họ trả lời sao?', ['〜かねる nghe như khẳng định mà là phủ định.', 'いたしかねます = できません'], [
      good('*Không để trước cửa được', 'sleep', '〜かねます = không thể (lịch sự). Không có ない nhưng nghĩa là phủ định.', { completes: ['cold'], notes: ['p-kanemasu'] }),
      miss('*Để trước cửa được', 'sleep', 'いたしかねます nghĩa là không làm được. Đây là bẫy kinh điển.', { notes: ['p-kanemasu'] }),
      miss('*Phải trả thêm tiền', 'sleep', 'Họ không nhắc gì tới tiền.', { notes: ['p-kanemasu'] })])),
    sleep: scene('room', 700, '', '', '', { branch: { mission: 'time', then: 'pinpon', else: 'late' } }),
    late: scene('room', 1300, '', '', '', { narr: '18:45 hôm sau, bạn về tới nơi: lại một tờ 不在票 nữa. Gọi lại lần hai, hẹn 20 giờ. Lần này bạn chạy về thật nhanh.', next: 'pinpon' }),
    pinpon: scene('door', 820, driver, 'こんばんは、お荷物のお届けです。着払いで、千二百円になります。', 'Chào anh/chị, tôi giao hàng ạ. Hàng thu tiền khi nhận, 1.200 yên ạ.', { narr: 'Pính poong!', ...ask('Bạn làm gì?', ['着払い', 'Trả 1.200 yên.'], [
      good('はい、ちょうどでお願いします。', 'sign', 'ちょうど = vừa đủ, không cần thối.', { completes: ['get'], notes: ['p-choudo'] }),
      miss('え、おばがもう払ったはずですが。', 'sign', '着払い là người nhận trả. Tờ giấy đã ghi sẵn.', { completes: ['get'], notes: ['p-choudo'] })], { pays: true }) }),
    sign: scene('door', 820, driver, 'こちらに、サインかハンコをいただけますか。', 'Anh/chị ký hoặc đóng dấu vào đây giúp tôi được không ạ?', ask('Bạn không có con dấu.', ['A か B = A hoặc B'], [
      good('サインでもいいですか。', 'word', 'サインか ハンコ: một trong hai. Hỏi lại vậy vừa rõ vừa lịch sự.', { notes: ['v-hanko'] }),
      miss('すみません、ハンコがないので受け取れません。', 'word', 'サイン cũng được mà: サインか ハンコ.', { notes: ['v-hanko'] })])),
    word: scene('door', 820, driver, '中身が冷蔵ですので、お早めに冷蔵庫へお願いします。では、失礼します。', 'Bên trong là đồ lạnh nên anh/chị cho vào tủ lạnh sớm giúp ạ. Tôi xin phép.', ask('Bạn nói gì?', ['Trời tối, người ta vẫn đi giao.'], [
      good('遅い時間にありがとうございます。', 'fin', 'Cảm ơn kèm lý do cụ thể nghe chân thành hơn hẳn.', { completes: ['thanks'], notes: ['p-osoi'] }),
      odd('ありがとう。', 'fin', 'Với người lạ nên dùng ありがとうございます.', { completes: ['thanks'], notes: ['p-osoi'] }),
      miss('ご苦労。', 'fin', 'ご苦労 là cách nói của bề trên. Dễ gây khó chịu.', { notes: ['p-osoi'] })])),
    fin: scene('room', 1100, '', '', '', { narr: 'Mở thùng ra: giò, chả, và một mẩu giấy của dì. Tủ lạnh tối nay đầy ắp.', end: true }),
  },
  notes: {
    'v-fuzaihyo': vocab('不在票（ご不在連絡票）', 'Giấy báo đã giao nhưng vắng nhà. Có mã để hẹn lại qua điện thoại, web hoặc QR.'),
    'v-chakubarai': vocab('着払い／元払い／代引き', 'Người nhận trả phí gửi / người gửi trả / thu tiền hàng khi giao.'),
    'v-shuka': vocab('再配達／集荷', 'Giao lại / tới nhà lấy hàng gửi đi.'),
    'p-shimekiri': phrase('あいにく締め切っておりまして', 'あいにく = rất tiếc. 締め切る = hết hạn nhận.'),
    'p-itadakukoto': phrase('〜ていただくことはできますか', 'Hỏi khả năng nhờ vả, rất lịch sự.'),
    'p-kanemasu': phrase('〜かねます', 'Không thể ... (kinh doanh, lịch sự). いたしかねます = できません. Ngược lại 〜かねない = có nguy cơ.'),
    'p-choudo': phrase('ちょうどでお願いします', 'Đưa đúng số tiền.'),
    'v-hanko': vocab('サイン／ハンコ', 'Chữ ký / con dấu. Phần lớn nơi giao hàng nhận chữ ký.'),
    'p-osoi': phrase('遅い時間にありがとうございます', 'Cảm ơn vì đã tới dù muộn. Trời mưa: 雨の中ありがとうございます.'),
    'l-7days': life('Hàng bưu điện giữ 7 ngày', 'Bưu điện Nhật giữ 7 ngày kể từ lần giao đầu tiên, quá hạn sẽ trả lại người gửi.', 'https://www.post.japanpost.jp/question/66.html'),
  },
});
