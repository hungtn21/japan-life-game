import { ask, good, level, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const omawari = 'おまわりさん', uke = '受付';
export default level({
  id: '05-michi', chapter: 1, rate: 1, title: 'Lạc đường giữa phố', titleJa: '道を聞く',
  intro: 'Buổi giao lưu quốc tế bắt đầu lúc 14:00 ở 市民ホール. Điện thoại vừa hết pin. Chỉ còn cách hỏi người đi đường.',
  missions: [main('hall', 'Tới được 市民ホール'), main('room', 'Lên đúng phòng'), side('ask', 'Hỏi đường lịch sự'), side('confirm', 'Xác nhận lại đường đi')],
  places: {
    main: { theme: 'street', width: 2300, props: [prop('building', 300, 'さくら書店', { c: '#c98f6a' }), prop('tree', 640), prop('vending', 820), prop('koban', 1460, '', { id: 'koban', label: 'Đồn cảnh sát nhỏ', stand: 1300 }), prop('tree', 1800), prop('building', 2060, '花屋', { c: '#7fae8a', w: 260 })],
      npcs: [npc('通りがかりの人', 'suitF', 1000, { id: 'lady', label: 'Người đi đường' }), npc(omawari, 'police', 1560)] },
    road: { theme: 'street', width: 2500, props: [prop('building', 260, 'くすり', { c: '#8fb7c9', w: 300 }), prop('lamp', 520), prop('house', 760, 'さくら荘', { w: 280, c: '#a07a5c' }), prop('poster', 1130, '← 川沿い\n遊歩道', { id: 'corner', label: 'Góc rẽ trước bưu điện', w: 170, stand: 1130 }), prop('building', 1500, '郵便局', { c: '#d9603f', id: 'post', label: 'Bưu điện', w: 380 }), prop('tree', 1830), prop('house', 2160, '', { w: 300, c: '#5a7f8c', id: 'past', label: 'Góc rẽ sau bưu điện' })] },
    river: { theme: 'street', width: 2300, props: [prop('river', 500), prop('tree', 200), prop('building', 1240, '市民会館', { c: '#b0a48e', id: 'kaikan', label: 'Tòa nhà cũ' }), prop('building', 1840, '市民ホール', { c: '#5b9a74', id: 'hall', label: 'Tòa nhà mới', w: 460 })] },
    lobby: { theme: 'office', width: 2100, props: [prop('counter', 760, '受付', { w: 340 }), prop('elevator', 1240, '', { id: 'lift', label: 'Thang máy' }), prop('poster', 1420, '点検中', { c: '#e8643c' }), prop('stairs', 1740, '階段', { id: 'stairs', label: 'Cầu thang' }), prop('plant', 1000)], npcs: [npc(uke, 'suitF', 760, { behind: true })] },
  },
  signs: { kaikan: { title: 'Giấy dán trước cửa', ja: '本日休館。ホールへお越しの方は隣の建物へ', narr: 'Tên giống nhau quá: 会館 và ホール.', notes: ['v-kyukan'] } },
  start: 'begin',
  scenes: {
    begin: scene('main', 560, '', '', '', walk('Hỏi thử ai đó.', { lady: 'askLady' }, { blocked: { koban: 'Có người đi đường gần hơn, hỏi thử họ trước.' } })),
    askLady: scene('main', 865, '', '', '', order('Ghép câu hỏi đường thật lịch sự.', 'すみません/市民ホールに/行きたいんですが/道を/教えていただけませんか', ['Mở đầu bằng lời gọi.', 'Nêu nơi muốn tới, rồi mới nhờ.', '教えていただけませんか = chỉ giúp tôi được không ạ.'],
      good('*Hỏi trôi chảy', 'dunno', '〜ていただけませんか là lời nhờ lịch sự, hợp khi bắt chuyện với người lạ.', { completes: ['ask'], notes: ['p-itadake'] }), miss('*Nói lộn xộn', 'dunno', 'Gọi trước, nêu nơi đến, rồi nhờ chỉ đường.', { notes: ['p-itadake'] }))),
    dunno: scene('main', 865, '通りがかりの人', 'ごめんなさい、私、この辺の者じゃないので…。', 'Xin lỗi, tôi không phải người vùng này nên...', ask('Bạn đáp thế nào?', ['この辺の者 = người ở khu này', 'Câu bỏ lửng: họ không biết đường.', 'Cảm ơn rồi để họ đi.'], [
      good('そうですか。ありがとうございます。', 'toKoban', 'この辺の者じゃないので = tôi không phải người ở đây, tức là không biết. Cảm ơn là đủ.', { notes: ['p-hennomono'] }),
      miss('じゃあ、誰に聞けばいいですか。', 'toKoban', 'Họ đã từ chối khéo. Hỏi dồn sẽ làm họ khó xử.', { notes: ['p-hennomono'] }),
      miss('では、どちらの国の方ですか。', 'toKoban', '者 ở đây là người vùng này, không phải nói về quốc tịch.', { notes: ['p-hennomono'] })])),
    toKoban: scene('main', 865, '', '', '', walk('Chỗ hỏi đường chắc chắn nhất: 交番 ở bên phải.', { koban: 'direct' }, { blocked: { lady: 'Người ấy không biết đường.' } })),
    direct: scene('main', 1420, omawari, '市民ホールですね。この道をまっすぐ行くと、郵便局があります。その手前の角を左に曲がって、川沿いに五分ほど歩くと、右手に見えてきますよ。', 'Nhà văn hóa phải không? Đi thẳng đường này sẽ có bưu điện. Rẽ trái ở góc ngay trước bưu điện, đi dọc bờ sông khoảng 5 phút thì sẽ thấy bên tay phải.',
      ask('Xác nhận lại cho chắc.', ['手前 = phía trước, chưa tới', '川沿いに = dọc theo sông', 'Rẽ trước khi tới bưu điện.'], [
        good('郵便局の手前を左、ということですね。', 'thanks', '〜ということですね: nhắc lại để xác nhận. Thói quen rất tốt khi nghe chỉ dẫn.', { completes: ['confirm'], notes: ['p-iukoto', 'v-temae'] }),
        miss('郵便局を過ぎて左、ということですね。', 'fixed', '手前 là trước khi tới, không phải đi quá.', { notes: ['p-iukoto', 'v-temae'] }),
        odd('はい、分かりました。', 'thanks', 'Không sai, nhưng đường dài thế này nên nhắc lại để kiểm tra.', { notes: ['p-iukoto', 'v-temae'] })])),
    fixed: scene('main', 1420, omawari, 'いえいえ、郵便局まで行かないで、一つ手前の角です。', 'Không không, đừng đi tới bưu điện, góc ngay trước đó cơ.', { next: 'thanks' }),
    thanks: scene('main', 1420, omawari, '気をつけて行ってくださいね。', 'Đi cẩn thận nhé.', { next: 'turn' }),
    turn: scene('road', 420, '', '', '', { narr: 'Bạn đi thẳng. Trước mặt là bưu điện màu đỏ.', ...ask('Rẽ ở đâu?', ['Nhớ lại chữ 手前.', 'Rẽ trái trước khi tới 郵便局.', 'Góc có biển chỉ 川沿い.'], [
      good('*Rẽ ở góc trước bưu điện', 'riverside', '手前の角 = góc ngay trước nơi đó.', { spot: 'corner' }),
      miss('*Vào bưu điện', 'lost', 'Bưu điện chỉ là mốc, rẽ trước khi tới đó.', { spot: 'post' }),
      miss('*Đi qua bưu điện rồi rẽ', 'lost', 'Quá mất rồi. 手前 là phía bên này của mốc.', { spot: 'past' })]) }),
    lost: scene('road', 1130, '', '', '', { narr: 'Không thấy sông đâu cả. Bạn quay lại, tìm ra tấm biển 「川沿い」.', next: 'riverside' }),
    riverside: scene('river', 300, '', '', '', walk('Đi dọc sông. "Bên tay phải" có hai tòa nhà tên gần giống nhau.', { hall: 'reception' })),
    reception: scene('lobby', 600, uke, '交流会は、三階の第二会議室でございます。エレベーターは点検中ですので、奥の階段をご利用ください。', 'Buổi giao lưu ở phòng họp số 2 tầng 3 ạ. Thang máy đang kiểm tra định kỳ nên mời quý khách dùng cầu thang phía trong.', { ...ask('Bạn đi lối nào?', ['点検中 = đang kiểm tra', '奥 = phía sâu bên trong', 'Thang máy không dùng được.'], [
      good('*Đi cầu thang', 'fin', '点検中 = đang bảo trì. 奥の = ở phía trong.', { spot: 'stairs', completes: ['hall', 'room'], notes: ['v-tenken'] }),
      miss('*Đứng chờ thang máy', 'waitlift', 'エレベーターは点検中: thang máy đang tạm dừng.', { spot: 'lift', completes: ['hall', 'room'], notes: ['v-tenken'] })]) }),
    waitlift: scene('lobby', 1110, '', '', '', { narr: 'Năm phút trôi qua, thang không nhúc nhích. Bạn đọc tờ giấy: 点検中. À...', next: 'fin' }),
    fin: scene('lobby', 1600, '', '', '', { narr: 'Phòng họp đầy tiếng cười. Bạn tới vừa kịp giờ và có luôn một câu chuyện để kể.', end: true }),
  },
  notes: {
    'v-kyukan': vocab('休館／休業／定休日', 'Nghỉ (tòa nhà, bảo tàng) / nghỉ bán / ngày nghỉ cố định.'),
    'p-itadake': phrase('教えていただけませんか', '"Chỉ giúp tôi được không ạ?". Lịch sự hơn 教えてください.'),
    'p-hennomono': phrase('この辺の者じゃないので…', 'Cách từ chối chỉ đường: tôi không phải người ở đây. 者 là cách nói khiêm tốn của 人.'),
    'p-iukoto': phrase('〜ということですね', 'Nhắc lại ý chính để xác nhận. Nghe sai thì người ta sửa ngay.'),
    'v-temae': vocab('手前／突き当たり／〜沿い', 'Ngay trước / cuối đường / dọc theo.'),
    'v-tenken': vocab('点検中／故障中／準備中', 'Đang kiểm tra / đang hỏng / chưa mở cửa.'),
  },
});
