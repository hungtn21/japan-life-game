import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, walk } from './_dsl';

const tencho = '面接官', uke = '受付';
export default level({
  id: '19-mensetsu', chapter: 4, rate: 1.2, timer: 16, title: 'Phỏng vấn xin việc', titleJa: 'アルバイトの面接',
  intro: 'Trong màn này bạn là du học sinh, đã có 資格外活動許可 (28 giờ mỗi tuần). Phỏng vấn làm thêm tại một khách sạn lúc 14:00. Bạn rảnh thứ Ba, thứ Năm và thứ Bảy, đang làm thêm chỗ khác 10 giờ mỗi tuần.',
  missions: [main('pass', 'Để lại ấn tượng tốt'), main('law', 'Không vượt giới hạn giờ làm'), side('manner', 'Vào phòng đúng phép'), side('motive', 'Nói lý do ứng tuyển thuyết phục'), side('ask', 'Hỏi ngược lại một câu hay')],
  places: {
    lobby: { theme: 'office', width: 2100, props: [prop('counter', 620, 'FRONT', { w: 380, c: '#8a5a3c' }), prop('sofa', 1040, '', { c: '#8a5a3c' }), prop('plant', 850), prop('door', 1500, '面接室', { id: 'door', label: 'Phòng phỏng vấn' }), prop('clock', 1260)], npcs: [npc(uke, 'suitF', 620, { behind: true, id: 'uke', label: 'Lễ tân' })] },
    room: { theme: 'office', width: 1900, props: [prop('desk', 1120, '', { c: '#8a5a3c' }), prop('window', 640), prop('plant', 1460), prop('door', 340, '')], npcs: [npc(tencho, 'suit', 1010)] },
  },
  start: 'arrive',
  scenes: {
    arrive: scene('lobby', 260, '', '', '', { narr: '13:50. Bạn đứng trước sảnh khách sạn.', ...walk('Báo tên ở quầy lễ tân.', { uke: 'uke' }, { blocked: { door: 'Phải báo lễ tân trước.' } }) }),
    uke: scene('lobby', 465, uke, 'いらっしゃいませ。ご宿泊でいらっしゃいますか。', 'Kính chào quý khách. Quý khách nghỉ lại phải không ạ?', order('Nói lý do tới.', '本日/14時から/面接の/お約束をいただいている/グエンと申します', [],
      good('*Trang trọng, gọn', 'knock', '面接のお約束をいただいている: "được hẹn phỏng vấn". Khiêm nhường và rõ ràng.', { notes: ['p-oyakusoku'] }), miss('*Lộn xộn', 'knock', '本日14時から → 面接の → お約束をいただいている → 名前.', { notes: ['p-oyakusoku'] }))),
    knock: scene('lobby', 1360, '', '', '', { narr: 'Trước cửa phòng phỏng vấn.', ...ask('Vào phòng thế nào?', [], [
      good('*Gõ ba lần, nghe どうぞ rồi nói 失礼します và bước vào', 'seat', 'Gõ cửa, chờ mời, chào, rồi mới vào. Bước vào nhớ đóng cửa nhẹ.', { completes: ['manner'], notes: ['p-shitsurei3'] }), odd('*Gõ cửa rồi mở vào luôn', 'seat', 'Nên chờ tiếng どうぞ.', { notes: ['p-shitsurei3'] }), miss('*Mở cửa, nói ただいま', 'seat', 'ただいま là khi về nhà mình.', { notes: ['p-shitsurei3'] })]) }),
    seat: scene('room', 850, tencho, 'はい、どうぞおかけください。では、簡単に自己紹介をお願いします。', 'Vâng, mời ngồi. Vậy bạn giới thiệu ngắn gọn về mình nhé.', ask('Bạn nói gì?', [], [
      good('グエンと申します。専門学校で観光を学んでおります。本日はよろしくお願いいたします。', 'motive', 'Tên, đang làm gì, lời chào. 簡単に tức là khoảng ba câu.', { notes: ['p-jikoshokai'] }), odd('グエンだよ。よろしくね。', 'motive', 'Thân mật quá mức trong phỏng vấn.', { notes: ['p-jikoshokai'] }), miss('私は1998年にハノイで生まれて、小学校は…', 'motive', '簡単に = ngắn gọn. Kể từ lúc sinh ra thì hết giờ mất.', { notes: ['p-jikoshokai'] })])),
    motive: scene('room', 850, tencho, '数あるホテルの中で、なぜ当館を志望されたんですか。', 'Giữa bao nhiêu khách sạn, vì sao bạn lại chọn chỗ chúng tôi?', ask('Lý do ứng tuyển.', [], [
      good('海外のお客様が多い御社で、語学力を活かしながら、接客を学びたいと考えたからです。', 'strength', 'Nói về họ trước, rồi điều mình đóng góp, rồi điều muốn học. 御社 = quý công ty.', { completes: ['motive'], notes: ['p-shibou'] }), miss('家から近くて、時給が高いからです。', 'strength', 'Thật lòng, nhưng khách sạn bên cạnh cũng thế thì sao?', { notes: ['p-shibou'] }), odd('弊社で働くのが夢でした。', 'strength', '弊社 là "công ty chúng tôi". Nói về công ty họ phải là 御社.', { completes: ['motive'], notes: ['p-shibou'] })])),
    strength: scene('room', 850, '', '', '', { narr: 'Họ hỏi về điểm mạnh.', ...cloze('Nói điểm mạnh kèm ví dụ.', '最後までやり抜く力があります。＿＿、独学で一年でN3に合格しました。', [], [
      good('例えば', 'weak', 'Điểm mạnh + 例えば + ví dụ có số liệu. Đơn giản mà hiệu quả.', { notes: ['p-tatoeba'] }), miss('ところが', 'weak', 'ところが = thế nhưng. Ngược ý.', { notes: ['p-tatoeba'] }), miss('それとも', 'weak', 'それとも = hay là, dùng trong câu hỏi lựa chọn.', { notes: ['p-tatoeba'] })]) }),
    weak: scene('room', 850, tencho, 'お客様から、分からない日本語で強く言われた場合、どうされますか。', 'Nếu khách nói gay gắt bằng tiếng Nhật mà bạn không hiểu, bạn sẽ làm gì?', ask('Bạn đáp thế nào?', [], [
      good('まずお詫びして、すぐに上の者に引き継ぎます。曖昧なままお答えしないようにします。', 'shift', '上の者 = cấp trên, 引き継ぐ = bàn giao. Không trả lời bừa là điểm cộng lớn.', { notes: ['p-hikitsugu'] }), miss('笑って「はい」と言います。', 'shift', 'はい khi chưa hiểu là cách khiến chuyện nhỏ thành chuyện lớn.', { notes: ['p-hikitsugu'] }), miss('私も強く言い返します。', 'shift', 'Buổi phỏng vấn vừa lạnh đi vài độ.', { notes: ['p-hikitsugu'] })])),
    shift: scene('room', 850, tencho, 'シフトのご希望を伺います。週に何日、何曜日に入れますか。', 'Cho tôi hỏi nguyện vọng ca làm. Một tuần bạn làm được mấy ngày, thứ mấy?', form('Điền nguyện vọng.', [['週', '3日/5日/2日', 0], ['曜日', '火・木・土/月・水・金/土・日', 0], ['他のアルバイト', 'あり（週10時間）/なし', 0], ['ここで働ける上限', '週18時間/週28時間/週38時間', 0]], [],
      good('*Trung thực và chính xác', 'over', '28 giờ là tổng của mọi chỗ làm. 28 − 10 = 18 giờ.', { notes: ['l-28h'] }), miss('*Có chỗ chưa đúng', 'over', 'Bạn rảnh ba, năm, bảy. Đang làm 10 giờ chỗ khác nên chỉ còn 18 giờ.', { notes: ['l-28h'] }))),
    over: scene('room', 850, tencho, '繁忙期だけでも、週二十五時間くらい入ってもらえると助かるんだけどなあ。学校がある時期でも、ばれないと思うよ。', 'Chỉ mùa cao điểm thôi, bạn làm được khoảng 25 giờ một tuần thì tốt quá. Kể cả lúc đang có lịch học, chắc không ai biết đâu.', ask('Bạn đáp thế nào?', [], [
      good('申し訳ありませんが、合計で週二十八時間までと決まっておりますので、十八時間以内でお願いいたします。', 'ask', 'Nêu quy định, đưa con số cụ thể. Vượt giờ thì visa của bạn là thứ bị ảnh hưởng.', { completes: ['law'], notes: ['l-28h', 'p-kimatte'] }), miss('分かりました。内緒でお願いします。', 'ask', 'Tổng 35 giờ là vượt luật. Rủi ro là tư cách lưu trú của bạn.', { notes: ['l-28h', 'p-kimatte'] }), miss('二十五時間は二十八時間より少ないので、大丈夫です。', 'ask', 'Quên cộng 10 giờ ở chỗ làm kia. Tổng là 35 giờ.', { notes: ['l-28h', 'p-kimatte'] })])),
    ask: scene('room', 850, tencho, 'しっかりしてますね。では、最後に何かご質問はありますか。', 'Bạn chững chạc đấy. Vậy cuối cùng, bạn có câu hỏi gì không?', ask('Bạn hỏi gì?', [], [
      good('勤務開始までに、準備しておくとよいことはありますか。', 'result', 'Thể hiện bạn đã hình dung mình làm ở đây.', { completes: ['ask'], notes: ['p-shitsumon'] }), odd('特にありません。', 'result', 'Không sai, nhưng bỏ phí cơ hội cuối.', { notes: ['p-shitsumon'] }), miss('いつ休めますか。', 'result', 'Chuyện nghỉ nên hỏi khéo hơn, và không phải câu duy nhất.', { notes: ['p-shitsumon'] })])),
    result: scene('room', 850, tencho, '結果は、一週間以内に、採用の場合のみお電話でご連絡いたします。', 'Kết quả thì trong vòng một tuần, chúng tôi chỉ gọi điện trong trường hợp nhận.', ask('Nghĩa là sao?', [], [
      good('*Một tuần không thấy gọi thì là trượt', 'leave', '〜の場合のみ = chỉ khi. Không gọi = không nhận.', { notes: ['p-nomi'] }), miss('*Dù đậu hay trượt cũng sẽ gọi', 'leave', '採用の場合のみ = chỉ khi được nhận.', { notes: ['p-nomi'] }), miss('*Tôi phải gọi hỏi sau một tuần', 'leave', 'ご連絡いたします: họ gọi.', { notes: ['p-nomi'] })])),
    leave: scene('room', 850, '', '', '', ask('Bạn đứng dậy ra về.', [], [
      good('本日はお時間をいただき、ありがとうございました。失礼いたします。', 'fin', 'Cảm ơn vì thời gian, cúi chào, ra tới cửa thì 失礼いたします lần nữa.', { completes: ['pass'], notes: ['p-ojikan'] }), odd('お疲れ様でした。', 'fin', 'お疲れ様 dành cho đồng nghiệp. Bạn chưa là đồng nghiệp.', { completes: ['pass'], notes: ['p-ojikan'] }), miss('ご苦労様でした。', 'fin', 'ご苦労様 là bề trên nói với người dưới.', { notes: ['p-ojikan'] })])),
    fin: scene('lobby', 900, tencho, 'もしもし、グエンさんですか。ぜひ、来週からお願いします。', 'A lô, bạn Nguyễn phải không? Rất mong bạn bắt đầu từ tuần sau.', { narr: 'Ba ngày sau, điện thoại rung.', end: true }),
  },
  notes: {
    'p-oyakusoku': phrase('〜のお約束をいただいている〇〇と申します', 'Báo tên khi tới nơi có hẹn.'),
    'p-shitsurei3': phrase('失礼します', 'Nói khi vào và khi ra khỏi phòng.'),
    'p-jikoshokai': phrase('〜を学んでおります', 'おります: khiêm nhường của います. Tự giới thiệu khoảng ba câu.'),
    'p-shibou': phrase('御社で〜を活かしたい', '御社 (nói) / 貴社 (viết) = quý công ty. 弊社 = công ty chúng tôi.'),
    'p-tatoeba': phrase('例えば', 'Điểm mạnh luôn đi kèm ví dụ cụ thể.'),
    'p-hikitsugu': phrase('上の者に引き継ぎます', 'Chuyển cho cấp trên xử lý.'),
    'p-kimatte': phrase('〜までと決まっておりますので', 'Từ chối bằng quy định, không phải bằng ý thích.'),
    'p-shitsumon': phrase('準備しておくとよいことはありますか', 'Câu hỏi ngược lại an toàn và ghi điểm.'),
    'p-nomi': phrase('採用の場合のみご連絡します', '〜のみ = chỉ. Không liên lạc nghĩa là không được nhận.'),
    'p-ojikan': phrase('お時間をいただき、ありがとうございました', 'Câu kết cho phỏng vấn, họp với khách.'),
    'l-28h': life('Du học sinh làm thêm', 'Tối đa 28 giờ mỗi tuần, tính tổng mọi chỗ làm. Kỳ nghỉ dài theo quy định của trường thì tối đa 8 giờ mỗi ngày. Phải có 資格外活動許可.', 'https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri07_00003.html'),
  },
});
