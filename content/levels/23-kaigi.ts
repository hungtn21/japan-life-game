import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const kacho = '中村課長', kyaku = '大野部長', senpai = '田中さん';
export default level({
  id: '23-kaigi', chapter: 5, rate: 1.25, timer: 22, title: 'Cuộc họp không ai nói "không"', titleJa: '会議と議事録',
  intro: 'Bạn được giao viết 議事録 cho buổi họp với あさひ食品: đề nghị họ mua thêm máy đóng gói. Hôm nay là thứ Hai, 9/11. Ở đây không ai nói "không" cả, nên phải nghe ra.',
  missions: [main('read', 'Nghe ra ý thật của khách'), main('minutes', 'Gửi biên bản đúng nội dung và hạn'), side('seat', 'Đón khách đúng chỗ ngồi'), side('ask', 'Hỏi lại đúng lúc trong cuộc họp'), side('homework', 'Nhận việc với hạn cụ thể')],
  places: {
    hall: { theme: 'office', width: 2000, props: [prop('elevator', 460, ''), prop('counter', 860, '受付', { w: 320 }), prop('plant', 1120), prop('poster', 1290, '応接室\n13時〜14時\nあさひ食品様', { id: 'yoyaku', label: 'Bảng đặt phòng', w: 170, c: '#2f6fb5' }), prop('door', 1600, '応接室', { id: 'door', label: 'Phòng tiếp khách' })], npcs: [npc(kyaku, 'uncle', 680)] },
    room: { theme: 'office', width: 2200, props: [prop('sofa', 520, '', { c: '#36456f', id: 'deep', label: 'Ghế phía trong, xa cửa' }), prop('window', 700), prop('desk', 1020, '資料', { c: '#2f6fb5' }), prop('sofa', 1540, '', { c: '#7b9fb8', id: 'near', label: 'Ghế gần cửa' }), prop('door', 1960, ''), prop('clock', 1260)], npcs: [npc(kyaku, 'uncle', 840), npc(kacho, 'suit', 1260)] },
    floor: { theme: 'office', width: 2100, props: [prop('desk', 620, '', { id: 'pc', label: 'Máy tính của bạn' }), prop('plant', 860), prop('desk', 1400, ''), prop('board', 1400, '営業二課', { w: 240, c: '#2f6fb5' }), prop('window', 1720)], npcs: [npc(kacho, 'suit', 1060), npc(senpai, 'suitF', 1600)] },
  },
  signs: { yoyaku: { title: 'Bảng đặt phòng', ja: '応接室　13時〜14時　あさひ食品様（2名）\n14時からは、別件で使用します', narr: 'Phòng chỉ dùng được tới 14:00, sau đó có nhóm khác.', notes: ['v-bekken'] } },
  start: 'welcome',
  scenes: {
    welcome: scene('hall', 545, kyaku, 'あさひ食品の大野です。1時にお約束をいただいているんですが、少し早く着いてしまいまして。', 'Tôi là Ono bên Asahi Shokuhin. Tôi có hẹn lúc 1 giờ, nhưng lỡ tới hơi sớm.', order('Đón và dẫn khách.', 'お待ちしておりました。/本日はお越しいただき、ありがとうございます。/お部屋のご用意ができておりますので、/ご案内いたします。/こちらへどうぞ', [],
      good('*Tự nhiên như lễ tân lâu năm', 'lead', 'お待ちしておりました làm khách tới sớm hết ngại. Rồi cảm ơn, rồi mời đi.', { notes: ['p-omachi'] }), miss('*Vấp thứ tự', 'lead', 'お待ちしておりました → cảm ơn → phòng đã sẵn sàng → dẫn đi → mời lối này.', { notes: ['p-omachi'] }))),
    lead: scene('hall', 545, '', '', '', walk('Đưa khách tới phòng tiếp khách. Nhớ để ý bảng đặt phòng.', { door: 'seat' })),
    seat: scene('room', 1500, '', '', '', { narr: 'Cửa ra vào ở bên phải. Khách đứng chờ bạn chỉ chỗ.', ...ask('Mời khách ngồi đâu?', [], [
      good('*Mời ngồi ghế phía trong', 'start', 'Chỗ xa cửa nhất là 上座, dành cho khách. Phe mình ngồi 下座, gần cửa.', { spot: 'deep', completes: ['seat'], notes: ['v-kamiza'] }),
      miss('*Mời ngồi ghế gần cửa cho tiện ra vào', 'start', 'Gần cửa là 下座, chỗ của chủ nhà. Khách không nói gì nhưng sếp bạn giật mình.', { spot: 'near', notes: ['v-kamiza'] })]) }),
    start: scene('room', 990, kyaku, 'ご提案は大変魅力的だと思います。ただ、来期の予算がまだ固まっておりませんで、現時点で台数まで申し上げるのは、ちょっと難しいところがありまして。', 'Tôi thấy đề xuất rất hấp dẫn. Có điều ngân sách kỳ tới vẫn chưa chốt, nên lúc này mà nói tới cả số lượng máy thì có phần hơi khó.', ask('Ông Ono đang nói gì?', [], [
      good('*Chưa thể chốt số lượng vì chưa có ngân sách, nhưng chưa từ chối', 'push', 'Lý do cụ thể (予算) và mốc 現時点で cho thấy cửa còn mở. Khác với 難しい trơ trọi.', { notes: ['v-genjiten'] }),
      odd('*Từ chối khéo, câu chuyện coi như xong', 'push', '難しい hay là từ chối thật, nhưng ở đây ông nêu điều kiện cụ thể còn thiếu.', { notes: ['v-genjiten'] }),
      miss('*Sẽ mua, chỉ là việc đếm số máy khá mất công', 'push', '難しい ở đây là khó trả lời, không phải khó làm.', { notes: ['v-genjiten'] })])),
    push: scene('room', 990, kacho, 'では、まず1台だけ試していただくというのは、いかがでしょう。導入費用は、こちらで勉強させていただきます。', 'Vậy trước tiên mời anh dùng thử một máy thì sao ạ? Phí lắp đặt, bên tôi xin "học hỏi thêm".', { narr: 'Bạn đang ghi biên bản. Tay bạn khựng lại ở chữ 勉強.', ...ask('Ghi vào biên bản thế nào?', [], [
      good('*「導入費用は値引きを検討」', 'reply', '勉強させていただきます trong buôn bán = xin giảm giá. Chưa có con số nên ghi 検討.', { notes: ['p-benkyo'] }),
      miss('*「導入方法について勉強会を開く」', 'reply', 'Không ai mở lớp học cả. Đây là tiếng lóng thương mại của việc bớt giá.', { notes: ['p-benkyo'] }),
      miss('*「導入費用は無料」', 'reply', 'Bớt chứ chưa miễn phí. Ghi sai là tới lúc báo giá sẽ cãi nhau.', { notes: ['p-benkyo'] })]) }),
    reply: scene('room', 990, kyaku, 'なるほど、1台からですか。それなら現場も納得しやすいですね。私の一存では決めかねますので、一度持ち帰って、金曜までに社内の意見をまとめます。', 'Ra vậy, từ một máy à. Thế thì bên xưởng cũng dễ đồng thuận. Một mình tôi không quyết được, nên xin mang về, trước thứ Sáu tôi sẽ gom ý kiến nội bộ.', cloze('Nghe đúng thái độ, đáp lại.', 'ありがとうございます。それでは、社内でご検討いただくうえで、＿＿資料がございましたら、すぐにご用意いたします。', [], [
      good('お役に立ちそうな', 'question', 'Giúp ông Ono có đồ thuyết phục nội bộ. Người quyết không ngồi trong phòng này.', { notes: ['p-mochikaeru'] }),
      miss('お手数をかけそうな', 'question', 'お手数をかける = làm phiền. Tài liệu gây phiền thì ai cần.', { notes: ['p-mochikaeru'] }),
      miss('お気に召さなかった', 'question', 'お気に召さない = không vừa ý. Đưa thứ không vừa ý thì ngược đời.', { notes: ['p-mochikaeru'] })])),
    question: scene('room', 990, kyaku, 'でしたら、電気代と、あとはメンテの頻度ですね、その辺が分かるものを、早めにいただけると。', 'Nếu vậy thì tiền điện, rồi tần suất bảo trì nữa, cho tôi thứ gì xem được mấy cái đó, sớm sớm thì tốt.', { narr: 'Ông Ono sẽ gom ý kiến trước thứ Sáu. 「早めに」 là khi nào?', ...ask('Bạn hỏi lại thế nào?', [], [
      good('社内でまとめられる前に、と考えますと、水曜の午前中にお送りすれば間に合いますでしょうか。', 'close', 'Biến 早めに thành ngày cụ thể, tính ngược từ hạn của khách. Đưa sẵn đề xuất để khách chỉ việc gật.', { completes: ['ask', 'homework'], notes: ['p-hayame'] }),
      odd('早めにというのは、いつですか。', 'close', 'Hỏi đúng điểm, nhưng cộc và bắt khách tự nghĩ. Đề xuất một ngày sẽ mềm hơn.', { completes: ['homework'], notes: ['p-hayame'] }),
      miss('かしこまりました。早めにお送りします。', 'close', 'Hai bên cùng gật mà mỗi người nghĩ một ngày. Rất dễ thành quên.', { notes: ['p-hayame'] })]) }),
    close: scene('room', 990, kyaku, '水曜で結構です。資料を拝見したうえで、前向きに検討させていただきます。では、次は来週の火曜、同じ時間に、今度はうちで、ということで。', 'Thứ Tư là được. Xem tài liệu xong, chúng tôi sẽ xem xét theo hướng tích cực. Vậy lần tới là thứ Ba tuần sau, cùng giờ, lần này ở bên tôi nhé.', form('Chốt lại lịch.', [['資料の送付', '11月11日（水）午前/11月13日（金）/11月17日（火）', 0], ['次回の日時', '11月17日（火）13時/11月10日（火）13時/11月17日（火）14時', 0], ['次回の場所', 'あさひ食品/当社の応接室', 0], ['先方の結論', '検討中/導入決定/お断り', 0]], [],
      good('*Chính xác từng ô', 'after', 'Hôm nay thứ Hai 9/11: thứ Tư là 11/11, thứ Ba tuần sau là 17/11, 13:00, ở công ty họ. 前向きに検討 vẫn chỉ là 検討.', { notes: ['p-maemuki'] }),
      miss('*Có ô ghi nhầm', 'after', 'Tài liệu 11/11 buổi sáng; họp 17/11 lúc 13:00 tại あさひ食品; kết luận vẫn là đang xem xét.', { notes: ['p-maemuki'] }))),
    after: scene('floor', 925, kacho, 'お疲れ。議事録、今日の定時までに送れるか。社外にも出すものだから、値引きの話の書き方だけは、送る前に一回見せてくれ。', 'Vất vả rồi. Biên bản gửi được trước giờ tan làm hôm nay không? Cái này gửi cả ra ngoài, nên riêng cách viết chuyện giảm giá, trước khi gửi cho tôi xem qua một lần.', { narr: 'Bây giờ là 14:20. Tan làm lúc 18:00.', ...ask('Bạn nhận việc thế nào?', [], [
      good('はい。16時までに下書きをお見せしますので、ご確認いただいてから、定時までに先方へお送りします。', 'write', 'Chèn mốc giữa để sếp còn thời gian sửa. Hai việc, hai giờ, rõ ràng.', { notes: ['p-shitagaki'] }),
      odd('はい、定時までに送っておきます。', 'write', 'Quên mất phần 一回見せてくれ. Sếp phải nhắc lại lần nữa.', { notes: ['p-shitagaki'] }),
      miss('値引きの話は書かないほうがいいですか。では、消しておきます。', 'write', 'Sếp muốn xem CÁCH viết, không bảo xóa. Xóa thì khách sẽ hỏi.', { notes: ['p-shitagaki'] })]) }),
    write: scene('floor', 925, '', '', '', walk('Về máy tính viết biên bản.', { pc: 'line' })),
    line: scene('floor', 485, '', '', '', { narr: 'Dòng khó nhất: kết luận của buổi họp.', ...ask('Viết dòng 決定事項 / 検討事項 thế nào?', [], [
      good('*「検討事項：1台の試験導入について、先方が社内で検討（13日まで）」', 'check', 'Tách rõ việc đã quyết và việc còn xem xét, ghi ai làm, tới bao giờ.', { completes: ['read'], notes: ['v-gijiroku'] }),
      odd('*「大野部長は、とても前向きな様子だった」', 'check', 'Cảm nhận không phải nội dung biên bản, nhất là khi khách cũng sẽ đọc.', { completes: ['read'], notes: ['v-gijiroku'] }),
      miss('*「決定事項：1台導入」', 'warn', 'Khách chưa hề quyết. Gửi dòng này đi là thành chuyện lớn.', { notes: ['v-gijiroku'] })]) }),
    warn: scene('floor', 1465, senpai, 'ちょっと待って、これ「決定」って書いてあるけど、大野部長、「持ち帰って」って言ってなかった？　このまま先方に届いたら、勝手に決めたって思われるよ。', 'Khoan đã, chỗ này ghi "quyết định", nhưng chẳng phải ông Ono nói "mang về" sao? Cứ thế gửi tới bên kia thì người ta sẽ nghĩ mình tự ý quyết đấy.', { next: 'check' }),
    check: scene('floor', 925, kacho, 'うん、いいね。値引きのところは「別途お見積もり」にしておいて。それと、宛先、先方の担当者もCCに入れておかないと、あとで言った言わないになるから。', 'Ừ, được đấy. Chỗ giảm giá thì sửa thành "báo giá riêng". Với lại phần người nhận, không cho người phụ trách bên kia vào CC là sau này thành chuyện có nói hay không nói đấy.', ask('Sếp nhờ bạn những gì?', [], [
      good('*Sửa cụm về giá, và thêm người phụ trách bên khách vào CC', 'mail', '入れておかないと… bỏ lửng = nhớ cho vào. 言った言わない: cãi nhau vì không có bằng chứng.', { notes: ['p-ittaiwanai'] }),
      miss('*Sửa cụm về giá, và không cho người bên khách vào CC', 'mail', '〜ないと、… = nếu không làm thì gay, tức là phải làm.', { notes: ['p-ittaiwanai'] }),
      miss('*Gửi báo giá mới cho khách ngay hôm nay', 'mail', '別途お見積もり chỉ là câu ghi trong biên bản. Báo giá là việc khác.', { notes: ['p-ittaiwanai'] })])),
    mail: scene('floor', 485, '', '', '', { narr: 'Mail gửi kèm biên bản. Câu cuối cùng.', ...ask('Viết câu nào?', [], [
      good('内容に相違がございましたら、12日までにお知らせいただけますと幸いです。', 'asa', '相違 = chỗ sai khác. Đặt hạn phản hồi để biên bản có hiệu lực, giọng vẫn mềm.', { completes: ['minutes'], notes: ['p-soi'] }),
      odd('間違いがあったら、すぐ言ってください。', 'asa', 'Hiểu được, nhưng quá suồng sã trong mail gửi khách.', { completes: ['minutes'], notes: ['p-soi'] }),
      miss('ご返信がない場合は、導入に同意したものとみなします。', 'asa', 'Nghe như ép. みなします là giọng hợp đồng, và khách chưa đồng ý gì.', { completes: ['minutes'], notes: ['p-soi'] })]) }),
    asa: scene('floor', 1465, senpai, 'そういえば、来週から朝8時に商品の勉強会が始まるの、聞いた？　一応「自由参加」なんだけど、出ないと評価に響くし、当番で発表もあるんだって。残業は付かないらしいけどね。', 'À này, nghe chuyện từ tuần sau có buổi học về sản phẩm lúc 8 giờ sáng chưa? Mang tiếng là "tự do tham gia", nhưng không tới thì ảnh hưởng đánh giá, lại còn luân phiên thuyết trình. Nghe đâu không được tính làm thêm.', ask('Bạn thấy sao về buổi học này?', [], [
      good('評価に関わるなら、実質は業務ですよね。労働時間の扱いを、総務に確認してみませんか。', 'fin', 'Tên gọi không quyết định, thực tế mới quyết định. Đi hỏi trước, chưa cần tố cáo ai.', { notes: ['l-kaigi'] }),
      odd('自由参加なら、私は出ません。', 'fin', 'Bạn có quyền, nhưng bỏ qua chi tiết 評価に響く: "tự do" này không tự do lắm.', { notes: ['l-kaigi'] }),
      miss('自由参加と書いてあれば、残業代が出ないのは当然ですね。', 'fin', 'Không đương nhiên. Vắng mà bị thiệt thì về nguyên tắc là giờ làm.', { notes: ['l-kaigi'] })])),
    fin: scene('floor', 1465, senpai, 'グエンさんの議事録、分かりやすいって課長が言ってたよ。…次の会議も、よろしくね。', 'Sếp khen biên bản của Nguyễn dễ hiểu đấy. ...Họp lần sau cũng nhờ nhé.', { narr: '17:40, còn hai mươi phút nữa mới hết giờ. Ở công ty, được khen thường nghĩa là có thêm việc.', end: true }),
  },
  notes: {
    'v-bekken': vocab('別件／応接室', 'Việc khác / phòng tiếp khách.'),
    'p-omachi': phrase('お待ちしておりました', 'Câu đón khách có hẹn. Khách tới sớm cũng không thấy ngại.'),
    'v-kamiza': vocab('上座／下座', 'Chỗ của khách và người trên (thường xa cửa nhất) / chỗ của chủ nhà, gần cửa.'),
    'v-genjiten': vocab('現時点で／予算が固まる', 'Tại thời điểm này / ngân sách được chốt. Có 現時点で tức là sau này có thể khác.'),
    'p-benkyo': phrase('勉強させていただきます', 'Trong mua bán: xin giảm giá cho quý khách.'),
    'p-mochikaeru': phrase('私の一存では決めかねますので、持ち帰ります', 'Một mình tôi không quyết được, xin mang về bàn. 〜かねます = không thể.'),
    'p-hayame': phrase('水曜の午前中で間に合いますでしょうか', 'Biến 早めに, なるべく早く thành ngày giờ cụ thể.'),
    'p-maemuki': phrase('前向きに検討させていただきます', 'Có thể thật lòng, cũng có thể là xã giao. Chưa phải lời đồng ý, đừng ghi là 決定.'),
    'p-shitagaki': phrase('16時までに下書きをお見せします', '下書き = bản nháp. Tự đặt mốc giữa để sếp kịp xem.'),
    'v-gijiroku': vocab('議事録／決定事項／検討事項', 'Biên bản họp / việc đã quyết / việc còn xem xét.'),
    'p-ittaiwanai': phrase('言った言わないになる', 'Thành cảnh cãi nhau có nói hay không nói. Vì thế phải lưu bằng chữ.'),
    'p-soi': phrase('内容に相違がございましたら', 'Nếu có chỗ nào khác với thực tế. 〜いただけますと幸いです = thì tôi rất biết ơn.'),
    'l-kaigi': { ...life('Buổi học ngoài giờ có tính công không?', 'Tự nguyện thật thì không tính. Nhưng nếu bị bắt buộc, hoặc vắng là bị trừ lương, bị đánh giá thấp thì về nguyên tắc là giờ làm việc, dù trên giấy ghi 自由参加.', 'https://www.mhlw.go.jp/content/11200000/001717823.pdf'), checkedAt: '2026-12-23' },
  },
});
