import { ask, cloze, form, good, level, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const shika = '歯科受付', aite = '取引先', buka = '田中さん';
export default level({
  id: '18-denwa', chapter: 4, rate: 1.2, timer: 18, title: 'Ba cuộc điện thoại', titleJa: '電話対応',
  intro: 'Nghe điện thoại khó hơn gặp trực tiếp: không nhìn thấy mặt, không chỉ tay được. Hôm nay bạn có ba cuộc: đổi lịch nha sĩ, nghe hộ điện thoại công ty, và gọi cho khách hàng.',
  missions: [main('dentist', 'Đổi được lịch nha sĩ'), main('memo', 'Ghi đúng lời nhắn cho đồng nghiệp'), side('kenjo', 'Nói đúng về người công ty mình'), side('far', 'Xử lý khi nghe không rõ'), side('client', 'Để lại lời nhắn cho khách hàng')],
  places: {
    room: { theme: 'room', width: 1900, props: [prop('window', 540), prop('table', 860, ''), prop('phone', 1180, '', { id: 'phone', label: 'Điện thoại' }), prop('clock', 1000)] },
    office: { theme: 'office', width: 2300, props: [prop('desk', 620, '', { id: 'desk', label: 'Bàn của bạn' }), prop('phone', 860, '', { id: 'tel', label: 'Điện thoại công ty' }), prop('desk', 1180), prop('plant', 1420), prop('window', 1640), prop('clock', 1000), prop('board', 1920, '予定表', { w: 200, id: 'yotei', label: 'Bảng lịch làm việc' })], npcs: [npc(buka, 'suitF', 1340)] },
  },
  signs: { yotei: { title: 'Bảng lịch làm việc', ja: '田中：外出 → 15時帰社', narr: 'Tanaka ra ngoài, 15 giờ về công ty.', notes: ['p-hazushite'] } },
  start: 'call1',
  scenes: {
    call1: scene('room', 1030, shika, 'はい、あおば歯科でございます。', 'Vâng, nha khoa Aoba xin nghe.', { narr: 'Bạn hẹn khám ngày mai 14:00 nhưng có việc đột xuất.', ...order('Nói lý do gọi.', '明日の14時に/予約している/グエンですが、/日にちを/変更していただけますか', ['Lịch cũ + tên, rồi việc cần nhờ.'],
      good('*Đầy đủ trong một câu', 'slot', '変更していただけますか: nhờ đổi. Người nghe tra được lịch ngay.', { notes: ['p-henko'] }), miss('*Lộn xộn', 'slot', '明日の14時に予約しているグエンですが… rồi mới tới việc nhờ.', { notes: ['p-henko'] })) }),
    slot: scene('room', 1030, shika, 'でしたら、木曜の十六時半か、金曜の午前中はいかがでしょうか。ちなみに、来週は休診でして。', 'Vậy thứ Năm 16:30 hoặc sáng thứ Sáu thì sao ạ? Nhân tiện, tuần sau phòng khám nghỉ.', { narr: 'Lịch của bạn: thứ Năm tan làm 16:00, thứ Sáu họp cả buổi sáng.', ...ask('Chọn lịch.', [], [
      good('木曜の十六時半でお願いします。', 'confirm', '16 giờ tan làm, 16:30 vừa kịp. Sáng thứ Sáu thì bận.', { notes: ['v-kyushin'] }), miss('金曜の午前中でお願いします。', 'confirm', 'Sáng thứ Sáu bạn họp.', { notes: ['v-kyushin'] }), miss('来週の木曜でお願いします。', 'confirm', '来週は休診 = tuần sau nghỉ khám.', { notes: ['v-kyushin'] })]) }),
    confirm: scene('room', 1030, shika, 'では、木曜の十六時半でお取りしました。保険証類もお忘れなく。', 'Vậy tôi đã đặt thứ Năm lúc 16:30 ạ. Nhớ mang theo giấy tờ bảo hiểm nhé.', form('Ghi vào lịch.', [['曜日', '木曜日/金曜日/水曜日', 0], ['時間', '16:30/6:30/14:30', 0], ['持ち物', '保険証類/印鑑', 0]], [],
      good('*Ghi đúng', 'ring', '十六時半 = 16:30 = 4 rưỡi chiều.', { completes: ['dentist'], notes: ['v-jikan'] }), miss('*Ghi sai', 'ring', 'Lịch là thứ Năm, 十六時半 = 16:30.', { completes: ['dentist'], notes: ['v-jikan'] }))),
    ring: scene('office', 700, '', '', '', { narr: 'Hôm sau, ở công ty. Điện thoại đổ chuông hồi thứ ba, và mọi người nhìn bạn.', ...walk('Nghe máy.', { tel: 'pick' }, { blocked: { desk: 'Chuông đang reo kìa!' } }) }),
    pick: scene('office', 720, '', '', '', ask('Câu đầu tiên khi nhấc máy?', [], [
      good('お待たせいたしました。さくら商事でございます。', 'caller', 'Đổ từ ba hồi chuông trở lên thì mở đầu bằng お待たせいたしました.', { notes: ['p-omatase'] }), odd('もしもし、グエンです。', 'caller', 'もしもし không dùng khi nghe điện thoại công ty. Xưng tên công ty trước.', { notes: ['p-omatase'] }), miss('はい、何ですか。', 'caller', 'Khách sẽ giật mình đấy.', { notes: ['p-omatase'] })])),
    caller: scene('office', 720, aite, 'いつもお世話になっております。みどり電機の小川と申しますが、田中様はいらっしゃいますでしょうか。', 'Cảm ơn anh/chị luôn giúp đỡ. Tôi là Ogawa bên Midori Denki, có Tanaka ở đó không ạ?', { narr: 'Tanaka đang ra ngoài, 15 giờ mới về.', ...ask('Nói về người công ty mình với người ngoài.', [], [
      good('申し訳ございません。田中はただいま外出しておりまして、十五時に戻る予定です。', 'message', 'Với người ngoài, gọi đồng nghiệp là 田中, bỏ さん, dùng おります. Đây là quy tắc trong/ngoài.', { completes: ['kenjo'], notes: ['p-hazushite'] }), odd('田中さんは、今いらっしゃいません。', 'message', 'Nâng người mình lên trước khách: lỗi rất hay gặp.', { notes: ['p-hazushite'] }), miss('田中はもう会社を辞めました。', 'message', 'Tanaka chỉ ra ngoài thôi mà!', { notes: ['p-hazushite'] })]) }),
    message: scene('office', 720, aite, 'では、お戻りになりましたら、折り返しお電話いただけますか。明日の打ち合わせを、十時から十三時に変更したい件で。番号は、〇三の、四一二七の、八八…', 'Vậy khi về, nhờ gọi lại giúp tôi được không ạ. Về việc muốn dời buổi họp mai từ 10 giờ sang 13 giờ. Số của tôi là 03, 4127, 88...', { narr: 'Tiếng tàu chạy qua. Hai số cuối mất hút.', ...ask('Bạn nói gì?', [], [
      good('恐れ入ります、少々お電話が遠いようで、番号をもう一度お願いできますか。', 'number', 'お電話が遠い = nghe không rõ. Đổ lỗi cho đường dây, không trách người nói.', { completes: ['far'], notes: ['p-toi'] }), miss('声が小さいです。もっと大きく話してください。', 'number', 'Nghe như trách khách nói nhỏ. お電話が遠いようで mềm hơn.', { notes: ['p-toi'] }), miss('はい、承知しました。', 'number', 'Bạn chưa nghe được số! Vậy là Tanaka không gọi lại được.', { notes: ['p-toi'] })]) }),
    number: scene('office', 720, aite, '失礼いたしました。〇三の、四一二七の、八八〇六、みどり電機の小川です。', 'Xin lỗi ạ. 03, 4127, 8806, Ogawa của Midori Denki.', form('Viết giấy nhắn cho Tanaka.', [['相手', 'みどり電機　小川様/みどり電気　大川様', 0], ['電話番号', '03-4127-8806/03-4127-8860/03-4172-8806', 0], ['用件', '明日の打ち合わせ 10時→13時に変更希望/明日の打ち合わせ 13時→10時に変更希望', 0], ['対応', '折り返し電話をお願いします/また電話があります', 0]], [],
      good('*Giấy nhắn hoàn hảo', 'report', 'Ai, số mấy, việc gì, cần làm gì: đủ bốn ý.', { completes: ['memo'], notes: ['p-orikaeshi'] }), miss('*Giấy nhắn sai một chỗ', 'report', '小川様, 8806, từ 10 giờ sang 13 giờ, nhờ gọi lại.', { notes: ['p-orikaeshi'] }))),
    report: scene('office', 1180, buka, 'ただいま。留守中、何かあった？', 'Tôi về rồi. Lúc tôi đi có gì không?', cloze('Báo lại cho Tanaka.', 'みどり電機の小川様から、折り返しお電話が＿＿とのことです。', ['〜とのことです = người ta nhắn rằng'], [
      good('欲しい', 'call3', 'Lời nhắn + とのことです = "nhắn rằng ...". Cách truyền đạt chuẩn ở công ty.', { notes: ['p-tonokoto'] }), miss('嬉しい', 'call3', '嬉しい = vui. Ở đây Ogawa muốn được gọi lại: 欲しい.', { notes: ['p-tonokoto'] }), miss('正しい', 'call3', '正しい = đúng, không hợp nghĩa.', { notes: ['p-tonokoto'] })])),
    call3: scene('office', 720, aite, '申し訳ございません。担当の者は、ただいま別の電話に出ておりまして、終わり次第、こちらからおかけ直しいたしましょうか。', 'Thành thật xin lỗi. Người phụ trách đang nghe điện thoại khác, khi xong chúng tôi gọi lại cho anh/chị nhé?', { narr: 'Cuộc thứ ba: bạn gọi cho khách. Chiều nay bạn phải ra ngoài, khó nghe máy.', ...ask('Bạn đáp thế nào?', [], [
      good('いえ、この後外出しますので、またこちらからお電話いたします。', 'msg', 'Nêu lý do, rồi nhận phần gọi lại về mình. Rất chuyên nghiệp.', { notes: ['p-shidai'] }), odd('はい、お願いします。', 'msg', 'Bạn sắp ra ngoài, họ gọi lại cũng không gặp.', { notes: ['p-shidai'] }), miss('次第に終わりますか。', 'msg', '終わり次第 = ngay khi xong, khác 次第に = dần dần.', { notes: ['p-shidai'] })]) }),
    msg: scene('office', 720, aite, 'かしこまりました。何かご伝言がございましたら、承りますが。', 'Tôi hiểu rồi ạ. Nếu có lời nhắn, tôi xin ghi lại.', ask('Nhắn: báo giá đã gửi qua email.', [], [
      good('では、見積書をメールでお送りした旨、お伝えいただけますか。', 'bye', '〜旨、お伝えいただけますか: nhờ nhắn rằng ... Rất trang trọng, rất công sở.', { completes: ['client'], notes: ['p-mune'] }), odd('メール見てって言ってください。', 'bye', 'Kiểu nói với bạn bè.', { completes: ['client'], notes: ['p-mune'] }), miss('いいえ、伝言は食べません。', 'bye', '伝言 = lời nhắn. Có lẽ tới giờ ăn trưa rồi.', { notes: ['p-mune'] })])),
    bye: scene('office', 720, aite, '確かに承りました。では、失礼いたします。', 'Tôi đã ghi nhận ạ. Vậy tôi xin phép.', ask('Kết thúc cuộc gọi.', [], [
      good('*Nói 失礼いたします, đợi một nhịp rồi mới nhẹ nhàng gác máy', 'fin', 'Gác máy quá nhanh nghe như dập máy. Thường người gọi gác trước, nhưng với khách thì chờ họ.', { notes: ['p-shitsurei2'] }), odd('*Nói 失礼いたします rồi gác máy ngay', 'fin', 'Lời thì đúng, nhưng tiếng "cạch" làm hỏng ấn tượng.', { notes: ['p-shitsurei2'] }), miss('じゃあね。', 'fin', 'Không dùng với khách hàng.', { notes: ['p-shitsurei2'] })])),
    fin: scene('office', 1180, buka, '電話、もうばっちりだね。', 'Nghe điện thoại giờ chuẩn quá rồi.', { narr: 'Điện thoại lại reo. Lần này, tay bạn vươn ra trước tiên.', end: true }),
  },
  notes: {
    'p-henko': phrase('予約を変更していただけますか', 'Đổi lịch. Hủy: キャンセルしていただけますか.'),
    'v-kyushin': vocab('休診／午前中', 'Phòng khám nghỉ / trong buổi sáng.'),
    'v-jikan': vocab('十六時半', '16:30. Nghe giờ hệ 24 nên trừ 12 và nhắc lại để xác nhận.'),
    'p-omatase': phrase('お待たせいたしました。〇〇でございます。', 'Câu đầu khi nghe máy công ty sau ba hồi chuông.'),
    'p-hazushite': phrase('田中はただいま外出しております', 'Nói với người ngoài về đồng nghiệp: bỏ さん, dùng おります. 席を外しております = tạm rời chỗ.'),
    'p-toi': phrase('お電話が遠いようで', 'Cách lịch sự để nói "tôi nghe không rõ".'),
    'p-orikaeshi': phrase('折り返しお電話いただけますか', '折り返し = gọi lại. Giấy nhắn: ai, số, việc, cần làm gì.'),
    'p-tonokoto': phrase('〜とのことです', 'Truyền đạt lại lời nhắn.'),
    'p-shidai': phrase('終わり次第', 'Ngay khi xong. Động từ thể ます bỏ ます + 次第.'),
    'p-mune': phrase('〜旨、お伝えいただけますか', 'Nhờ nhắn lại nội dung. 旨 (むね) = ý, nội dung.'),
    'p-shitsurei2': phrase('失礼いたします', 'Câu chào kết thúc cuộc gọi. Đợi một nhịp rồi gác máy.'),
  },
});
