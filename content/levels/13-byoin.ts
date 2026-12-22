import { ask, cloze, form, good, level, life, main, miss, npc, odd, phrase, prop, scene, side, vocab, walk } from './_dsl';

const uke = '受付', isha = '医師', kango = '看護師';
export default level({
  id: '13-byoin', chapter: 3, rate: 1.1, title: 'Đi khám bệnh', titleJa: '病院で診てもらう',
  intro: 'Từ tối hôm kia, bụng bạn đau âm ỉ, buồn nôn, không sốt. Bạn dị ứng tôm cua. Đây là lần đầu tới phòng khám này. Bạn chưa có マイナ保険証, nhưng có 資格確認書.',
  missions: [main('exam', 'Khám xong'), main('rx', 'Biết phải lấy thuốc ở đâu'), side('sheet', 'Điền đúng phiếu khám'), side('pain', 'Tả đúng kiểu đau'), side('follow', 'Làm theo lời bác sĩ')],
  bill: 2100, billLabel: 'Tiền khám (trả 30%)',
  places: {
    main: { theme: 'clinic', width: 2300, props: [prop('counter', 620, '受付', { w: 360, c: '#6cc0b8' }), prop('seats', 1040, '', { c: '#6cc0b8', w: 280 }), prop('plant', 840), prop('poster', 1290, 'マスク着用に\nご協力\nください', { c: '#6cc0b8' }), prop('door', 1500, '診察室1', { id: 'r1', label: 'Phòng khám 1' }), prop('door', 1760, '診察室2', { id: 'r2', label: 'Phòng khám 2' }), prop('door', 2020, '処置室', { id: 'r3', label: 'Phòng thủ thuật' })], npcs: [npc(uke, 'nurse', 620, { behind: true, id: 'uke', label: 'Lễ tân' })] },
    room: { theme: 'clinic', width: 2000, props: [prop('desk', 1180, '', { c: '#6cc0b8' }), prop('bed', 480, '', { id: 'bed', label: 'Giường khám', c: '#6cc0b8' }), prop('window', 820), prop('poster', 1480, '胃と腸の\nしくみ')], npcs: [npc(isha, 'doctor', 960), npc(kango, 'nurse', 1420)] },
    out: { theme: 'street', width: 2100, props: [prop('building', 420, 'クリニック', { c: '#8fc7c2' }), prop('tree', 760), prop('building', 1150, 'さくら薬局', { c: '#5b9a74', id: 'yakkyoku', label: 'Nhà thuốc theo đơn', w: 360 }), prop('building', 1700, 'コンビニ', { c: '#e0a020', id: 'konbini', label: 'Conbini', w: 320 })] },
  },
  start: 'enter',
  scenes: {
    enter: scene('main', 240, '', '', '', walk('Tới quầy lễ tân.', { uke: 'first' })),
    first: scene('main', 470, uke, 'こんにちは。初診でいらっしゃいますか。マイナ保険証か、資格確認書はお持ちでしょうか。', 'Xin chào. Anh/chị khám lần đầu phải không ạ? Có mang thẻ My Number dùng làm bảo hiểm hoặc giấy xác nhận tư cách không ạ?', ask('Bạn đáp thế nào?', ['初診 = khám lần đầu', 'Bạn có 資格確認書.'], [
      good('はい、初めてです。資格確認書があります。', 'sheet', 'Trả lời đủ hai ý. 初診 = khám lần đầu, 再診 = tái khám.', { notes: ['v-shoshin', 'l-hoken'] }),
      miss('いいえ、診察券は持っています。', 'sheet', '診察券 là thẻ khám của phòng khám. Lần đầu thì chưa thể có.', { notes: ['v-shoshin', 'l-hoken'] }),
      miss('はい、保険には入っていません。', 'sheet', 'Bạn có bảo hiểm mà. Nói vậy sẽ phải trả toàn bộ tiền khám.', { notes: ['v-shoshin', 'l-hoken'] })])),
    sheet: scene('main', 900, '', '', '', { narr: 'Lễ tân đưa bạn phiếu 問診票.', ...form('Điền 問診票.', [['いつからですか', 'おとといの夜から/昨日の朝から/一週間前から', 0], ['症状', '腹痛・吐き気/頭痛・めまい/発熱・咳', 0], ['熱', 'なし/あり', 0], ['アレルギー', 'えび・かに/なし/卵', 0]], ['おととい = hôm kia', '吐き気 = buồn nôn, めまい = chóng mặt'],
      good('*Phiếu đầy đủ', 'call', 'Điền kỹ thì vào khám rất nhanh.', { completes: ['sheet'], notes: ['v-monshin'] }), miss('*Phiếu sai vài chỗ', 'call', 'Từ tối hôm kia (おとといの夜), đau bụng và buồn nôn, không sốt, dị ứng tôm cua.', { notes: ['v-monshin'] })) }),
    call: scene('main', 1040, uke, 'グエン様、お待たせいたしました。中待合を通って、診察室二番へお入りください。', 'Anh/chị Nguyễn, xin lỗi đã để đợi lâu. Mời đi qua khu chờ trong, vào phòng khám số 2.', ask('Vào phòng nào?', ['Nghe con số.'], [
      good('*Phòng khám 2', 'doctor', '診察室二番 = phòng khám số 2.', { spot: 'r2' }), miss('*Phòng khám 1', 'oops', 'Họ nói 二番.', { spot: 'r1' }), miss('*Phòng thủ thuật', 'oops', '処置室 là nơi tiêm, băng bó.', { spot: 'r3' })])),
    oops: scene('main', 1600, uke, 'あ、グエン様、お隣の二番です。', 'À, anh/chị Nguyễn, phòng số 2 bên cạnh ạ.', { next: 'doctor' }),
    doctor: scene('room', 810, isha, '今日はどうされましたか。お腹のどの辺が、どんなふうに痛みますか。', 'Hôm nay anh/chị bị sao? Đau bụng chỗ nào, đau kiểu gì?', cloze('Bụng đau âm ỉ, dai dẳng.', 'おへその上あたりが、＿＿痛むんです。', ['Ba từ tượng thanh cho ba kiểu đau.', 'Âm ỉ: しくしく. Đau như búa bổ: ガンガン.'], [
      good('しくしく', 'history', 'しくしく: đau âm ỉ, kéo dài. Bác sĩ Nhật rất hay dựa vào từ này.', { completes: ['pain'], notes: ['v-itami'] }), miss('ガンガン', 'history', 'ガンガン dùng cho đau đầu như búa bổ.', { notes: ['v-itami'] }), miss('ひりひり', 'history', 'ひりひり là rát ngoài da, như bỏng hay cháy nắng.', { notes: ['v-itami'] })])),
    history: scene('room', 810, isha, '何か、心当たりはありますか。生ものを食べたとか、周りに同じ症状の方がいるとか。', 'Anh/chị có nghĩ ra nguyên nhân nào không? Như ăn đồ sống, hay xung quanh có ai bị giống vậy?', { narr: 'Tối hôm kia bạn ăn hàu sống với đồng nghiệp.', ...ask('Bạn đáp thế nào?', ['心当たり = điều mình nghĩ có thể là nguyên nhân', '生ガキ = hàu sống'], [
      good('おととい、生ガキを食べました。一緒に食べた同僚も具合が悪いそうです。', 'lie', 'Đúng điều bác sĩ cần. 〜そうです: nghe nói là.', { notes: ['v-kokoroatari'] }),
      miss('いえ、心は元気です。', 'lie', '心当たり không liên quan tới tâm trạng: là manh mối, nguyên nhân mình nghĩ tới.', { notes: ['v-kokoroatari'] }),
      odd('分かりません。', 'lie', 'Bạn có ăn hàu sống mà. Chi tiết nhỏ cũng nên kể.', { notes: ['v-kokoroatari'] })]) }),
    lie: scene('room', 810, isha, 'ではお腹を診ますので、上着を脱いで、あちらに仰向けになってください。', 'Vậy tôi khám bụng nhé, anh/chị cởi áo khoác rồi nằm ngửa ở đằng kia.', ask('Bạn làm gì?', ['仰向け = nằm ngửa. うつ伏せ = nằm sấp.'], [
      good('*Cởi áo khoác, nằm ngửa trên giường', 'press', '仰向け = ngửa. 上着 chỉ là áo khoác ngoài.', { spot: 'bed', completes: ['follow'], notes: ['v-aomuke'] }),
      miss('*Nằm sấp', 'press', 'Nằm sấp là うつ伏せ. Khám bụng thì phải nằm ngửa.', { notes: ['v-aomuke'] }),
      miss('*Ngẩng mặt nhìn trần nhà', 'press', '仰向けになる là nằm ngửa, không chỉ ngẩng mặt.', { notes: ['v-aomuke'] })])),
    press: scene('room', 640, isha, '押しますね。ここは？ 響く感じがあったら、すぐ教えてください。', 'Tôi ấn nhé. Chỗ này thì sao? Nếu có cảm giác đau nhói lan ra thì nói ngay.', ask('Bác sĩ ấn vào chỗ đau.', ['Nói ngay, ngắn gọn.'], [
      good('あ、そこ、痛いです。', 'diag', 'Ngắn và đúng lúc. そこ = đúng chỗ đó.', { notes: ['p-soko'] }), miss('大丈夫です、我慢できます。', 'diag', 'Đừng chịu đựng (我慢). Bác sĩ cần biết chỗ nào đau.', { notes: ['p-soko'] })])),
    diag: scene('room', 810, isha, '胃腸炎でしょう。整腸剤を五日分出しておきます。二、三日は消化のいいものを食べて、水分をこまめに取ってください。', 'Chắc là viêm dạ dày ruột. Tôi kê men tiêu hóa 5 ngày. Vài ba ngày tới ăn đồ dễ tiêu và uống nước thường xuyên nhé.', ask('Tối nay nên ăn gì?', ['消化のいいもの = đồ dễ tiêu', 'こまめに = từng ít một, thường xuyên'], [
      good('*Cháo, và uống nước từng ngụm nhiều lần', 'pay', '消化のいい: dễ tiêu, như お粥, うどん. こまめに = đều đặn, từng ít một.', { completes: ['exam'], notes: ['v-shoka'] }),
      miss('*Gà rán cho lại sức', 'pay', 'Đồ dầu mỡ rất khó tiêu.', { completes: ['exam'], notes: ['v-shoka'] }),
      miss('*Nhịn ăn, nhịn uống', 'pay', '水分を取ってください = phải bù nước.', { completes: ['exam'], notes: ['v-shoka'] })])),
    pay: scene('main', 470, uke, '本日は二千百円です。処方箋が出ておりますので、期限内にお近くの薬局にお持ちください。お大事になさってください。', 'Hôm nay hết 2.100 yên ạ. Có đơn thuốc nên anh/chị mang tới nhà thuốc gần đây trong thời hạn nhé. Giữ gìn sức khỏe ạ.', ask('Đáp lại lời chào.', ['お大事に nói với người bệnh.'], [
      good('ありがとうございました。', 'pharmacy', 'Người bệnh đáp lại bằng ありがとうございました.', { notes: ['p-odaiji'] }), miss('お大事に。', 'pharmacy', 'お大事に là nói với người bệnh. Ở đây bạn mới là người bệnh.', { notes: ['p-odaiji'] }), miss('いってきます。', 'pharmacy', 'いってきます nói khi rời nhà mình.', { notes: ['p-odaiji'] })], { pays: true })),
    pharmacy: scene('out', 640, '', '', '', { narr: 'Trong tay bạn là tờ 処方箋, chưa phải thuốc.', ...ask('Đi đâu?', ['処方箋 = đơn thuốc'], [
      good('*Nhà thuốc さくら薬局', 'fin', 'Phòng khám kê đơn, 薬局 bán thuốc theo đơn. Hai nơi khác nhau.', { spot: 'yakkyoku', completes: ['rx'], notes: ['v-shohosen'] }), miss('*Conbini', 'fin', 'Conbini không bán thuốc theo đơn. Phải tới 薬局 có 調剤.', { spot: 'konbini', notes: ['v-shohosen'] })]) }),
    fin: scene('out', 1000, '', '', '', { narr: 'Ba ngày cháo trắng. Bạn thề sẽ nghỉ chơi với hàu sống một thời gian.', end: true }),
  },
  notes: {
    'v-shoshin': vocab('初診／再診／診察券', 'Khám lần đầu / tái khám / thẻ khám của phòng khám.'),
    'v-monshin': vocab('問診票', 'Phiếu hỏi bệnh. 腹痛 đau bụng, 吐き気 buồn nôn, めまい chóng mặt, 咳 ho.'),
    'v-itami': vocab('しくしく／ズキズキ／キリキリ／ガンガン／ひりひり', 'Âm ỉ / nhói theo nhịp / quặn thắt / như búa bổ / rát da.'),
    'v-kokoroatari': vocab('心当たり', 'Điều mình nghĩ có thể là nguyên nhân, manh mối.'),
    'v-aomuke': vocab('仰向け／うつ伏せ', 'Nằm ngửa / nằm sấp.'),
    'p-soko': phrase('そこ、痛いです', 'Nói ngay khi bác sĩ chạm đúng chỗ. Đừng 我慢.'),
    'v-shoka': vocab('消化のいいもの／こまめに', 'Đồ dễ tiêu / thường xuyên, từng ít một.'),
    'p-odaiji': phrase('お大事に', 'Nói với người bệnh. Người bệnh đáp ありがとうございます.'),
    'v-shohosen': vocab('処方箋', 'Đơn thuốc, mang tới 薬局. Có thời hạn, nên đi lấy thuốc ngay trong ngày.'),
    'l-hoken': life('Giấy tờ bảo hiểm khi đi khám', 'Thẻ bảo hiểm kiểu cũ đã hết hiệu lực từ tháng 12/2025. Giờ dùng マイナ保険証, hoặc 資格確認書 nếu chưa đăng ký.', 'https://www.mhlw.go.jp/stf/web_magazine/closeup/50.html'),
  },
});
