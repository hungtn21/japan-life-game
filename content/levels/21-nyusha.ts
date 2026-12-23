import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const hr = '松本さん', kacho = '中村課長', senpai = '田中さん';
export default level({
  id: '21-nyusha', chapter: 5, rate: 1.25, timer: 24, title: 'Ngày đầu đi làm', titleJa: '入社初日',
  intro: 'Hôm nay là 1/10. Bạn chính thức thành 正社員 của さくら商事. Giờ làm bắt đầu lúc 9:00. Buổi sáng làm giấy tờ với phòng nhân sự, sau đó ra mắt phòng kinh doanh. Từ màn này trở đi không còn gợi ý.',
  missions: [main('docs', 'Nộp đủ giấy tờ nhập công ty'), main('contract', 'Hiểu đúng hợp đồng trước khi ký'), side('kotei', 'Hỏi rõ về tiền làm thêm cố định'), side('hello', 'Tự giới thiệu trước phòng'), side('phone', 'Nhờ người khác chỉ việc đúng cách')],
  places: {
    entrance: { theme: 'office', width: 2100, props: [prop('counter', 760, '受付', { w: 340 }), prop('sofa', 1140, '', { c: '#7b9fb8', id: 'sofa', label: 'Ghế chờ' }), prop('elevator', 1500, '', { id: 'lift', label: 'Thang máy lên phòng làm việc' }), prop('plant', 1340), prop('clock', 1000)], npcs: [npc(hr, 'suitF', 760, { behind: true, id: 'hr', label: 'Phòng nhân sự đón ở quầy' })] },
    meeting: { theme: 'office', width: 1900, props: [prop('desk', 1080, '契約書', { c: '#5b9a74' }), prop('window', 560), prop('poster', 1420, '就業規則\n閲覧できます', { id: 'kisoku', label: 'Bảng về nội quy', w: 170, c: '#5b9a74' }), prop('door', 1660, '', { id: 'out', label: 'Cửa ra' })], npcs: [npc(hr, 'suitF', 900)] },
    floor: { theme: 'office', width: 2400, props: [prop('desk', 620, ''), prop('desk', 1240, '', { id: 'mydesk', label: 'Bàn của bạn' }), prop('board', 900, '営業二課', { w: 240, c: '#2f6fb5' }), prop('plant', 1480), prop('desk', 1900, ''), prop('window', 1660), prop('clock', 2100)], npcs: [npc(kacho, 'suit', 860), npc(senpai, 'suitF', 1700)] },
  },
  signs: { kisoku: { title: 'Bảng về nội quy', ja: '就業規則は、社員がいつでも閲覧できます。\n始業　9時　　終業　18時（休憩1時間）\n遅刻・欠勤の連絡は、始業15分前までに電話で。', narr: 'Muộn hoặc nghỉ thì gọi điện trước 8:45. Nội quy lúc nào cũng được xem.', notes: ['v-kisoku'] } },
  start: 'arrive',
  scenes: {
    arrive: scene('entrance', 260, '', '', '', { narr: '8:40. Sảnh công ty. Bạn mang theo tập giấy tờ đã được dặn trong mail.', ...walk('Báo với người đón ở quầy.', { hr: 'greet' }, { blocked: { sofa: 'Báo tên trước rồi hãy ngồi.', lift: 'Chưa biết phải lên tầng mấy.' } }) }),
    greet: scene('entrance', 625, hr, 'おはようございます。どちら様でしょうか。', 'Chào buổi sáng. Anh/chị là ai ạ?', order('Báo tên ngày đầu tiên.', '本日付で/営業二課に/配属になりました/グエンと申します。/よろしくお願いいたします', [],
      good('*Gọn gàng, đúng vị thế người mới', 'bring', '本日付で〜に配属になりました: từ hôm nay tôi được phân về ... Câu chuẩn của ngày đầu.', { notes: ['p-haizoku'] }), miss('*Đảo lộn thứ tự', 'bring', '本日付で → 営業二課に → 配属になりました → tên → よろしく.', { notes: ['p-haizoku'] }))),
    bring: scene('meeting', 760, hr, 'では、書類を確認しますね。基礎年金番号が分かるもの、マイナンバー、給与の振込先、それと、前の会社を今年お辞めになっていれば、源泉徴収票もお願いします。', 'Vậy tôi kiểm tra giấy tờ nhé. Thứ ghi 基礎年金番号, My Number, tài khoản nhận lương, và nếu trong năm nay bạn nghỉ ở công ty trước thì cho tôi cả 源泉徴収票.', { narr: 'Bạn mới tốt nghiệp trường nghề tháng 9. Cả năm nay chỉ làm thêm ở khách sạn tới cuối tháng 8, đã nghỉ.', ...ask('Bạn đưa gì, nói gì?', [], [
      good('8月までアルバイトをしていたので、そちらの源泉徴収票をお渡しすればよろしいでしょうか。', 'fuyo', 'Lương làm thêm cũng là 給与. Công ty mới cần tờ này để gộp vào 年末調整 cuối năm.', { notes: ['v-gensen'] }),
      odd('アルバイトでしたので、源泉徴収票は関係ないと思いますが。', 'gensen', '前の会社 tính cả chỗ làm thêm. Thiếu tờ này thì không quyết toán gộp được.', { notes: ['v-gensen'] }),
      miss('給与明細を8月分だけ持ってきました。これで大丈夫ですよね。', 'gensen', '給与明細 là phiếu lương từng tháng, không thay được 源泉徴収票 tổng kết cả năm.', { notes: ['v-gensen'] })]) }),
    gensen: scene('meeting', 760, hr, 'アルバイトでも必要なんです。年末調整のときに合算しますので、前の勤務先に発行を頼んで、今月中に出してください。', 'Làm thêm cũng cần đấy ạ. Cuối năm phải cộng gộp khi 年末調整, nên bạn nhờ chỗ cũ cấp rồi nộp trong tháng này nhé.', { next: 'fuyo' }),
    fuyo: scene('meeting', 760, hr, 'こちらが扶養控除等申告書です。ご家族を扶養していなくても、全員に出していただいています。当社は末日締めの翌月25日払いですので、法律上は最初のお給料日の前日までですが、うちでは来週の金曜までにお願いします。', 'Đây là 扶養控除等申告書. Dù không nuôi người thân, ai cũng phải nộp. Công ty chốt lương cuối tháng, trả ngày 25 tháng sau, nên theo luật là trước ngày lương đầu tiên, nhưng ở đây xin nộp trước thứ Sáu tuần sau.', form('Ghi lại cho đúng.', [['提出する人', '扶養家族がいる人だけ/全員', 1], ['最初の給料日', '10月25日/11月25日/10月31日', 1], ['会社の締め切り', '来週の金曜日/給料日の前日/今月末', 0]], [],
      good('*Ghi đúng cả ba', 'terms', 'Tháng 10 chốt ngày 31/10, trả ngày 25/11. Hạn của luật là 24/11, nhưng hạn công ty đặt sớm hơn thì theo công ty.', { completes: ['docs'], notes: ['l-fuyo', 'v-shime'] }),
      miss('*Ghi nhầm một ô', 'terms', 'Ai cũng nộp; 末日締め翌月25日払い nên lương tháng 10 trả ngày 25/11; hạn công ty là thứ Sáu tuần sau.', { completes: ['docs'], notes: ['l-fuyo', 'v-shime'] }))),
    terms: scene('meeting', 760, hr, '続いて雇用契約書です。基本給が24万円、固定残業手当が3万7500円で、こちらは残業20時間分に当たります。残業がない月も満額お支払いしますので、ご安心ください。', 'Tiếp theo là hợp đồng lao động. Lương cơ bản 240.000 yên, phụ cấp làm thêm cố định 37.500 yên, tương ứng 20 giờ làm thêm. Tháng không làm thêm vẫn trả đủ, bạn yên tâm.', { narr: 'Có một điều người ta chưa nói ra.', ...ask('Bạn hỏi lại điểm nào?', [], [
      good('20時間を超えた分は、別途お支払いいただけるという理解でよろしいでしょうか。', 'over', 'Đúng chỗ cần hỏi. 固定残業 không phải "làm bao nhiêu cũng chừng đó tiền".', { completes: ['kotei'], notes: ['l-kotei', 'p-rikai'] }),
      odd('残業は毎月20時間しなければならない、ということですか。', 'over', 'Không hẳn. 20 giờ là phần đã trả trước, không phải chỉ tiêu phải làm đủ.', { notes: ['l-kotei', 'p-rikai'] }),
      miss('残業代込みで27万7500円、残業は何時間でも同じということですね。', 'over', 'Hiểu vậy là tự bỏ tiền của mình. Quá 20 giờ công ty phải trả thêm.', { notes: ['l-kotei', 'p-rikai'] })]) }),
    over: scene('meeting', 760, hr, 'はい、超過分は翌月の給与に上乗せします。契約書の5番に書いてあります。それから、入社後3か月は試用期間ですが、給与や社会保険などの条件は本採用後と変わりません。', 'Vâng, phần vượt sẽ cộng vào lương tháng sau. Có ghi ở mục 5 hợp đồng. Ngoài ra, 3 tháng đầu là thử việc, nhưng lương, bảo hiểm xã hội và các điều kiện khác không khác gì sau khi nhận chính thức.', cloze('Xác nhận lại.', 'では、12月末までが試用期間で、＿＿社会保険には今日から加入する、ということですね。', [], [
      good('その間も', 'sign', 'その間も = trong thời gian đó cũng vẫn. Thử việc vẫn là nhân viên, vẫn vào bảo hiểm.', { notes: ['v-shiyo'] }),
      miss('その代わり', 'sign', 'その代わり = đổi lại. Ở đây không có gì để đổi.', { notes: ['v-shiyo'] }),
      miss('そのくせ', 'sign', 'そのくせ = vậy mà lại, mang giọng trách móc.', { notes: ['v-shiyo'] })])),
    sign: scene('meeting', 760, hr, '内容にご納得いただけましたら、2部ともご署名ください。1部は会社、もう1部はグエンさんの控えです。お急ぎでなければ、持ち帰って読んでいただいても構いませんよ。', 'Nếu đồng ý với nội dung, mời bạn ký cả hai bản. Một bản của công ty, một bản bạn giữ. Nếu không gấp, bạn mang về đọc cũng được.', { narr: 'Mục 7 viết: 「勤務地：本社。ただし、業務の都合により変更することがある。」', ...ask('Bạn làm gì?', [], [
      good('一点だけ、7番の勤務地の変更は、どのくらいの範囲を想定されていますか。', 'range', 'Hỏi trước khi ký, và hỏi vào đúng điều khoản. 想定されていますか là cách hỏi rất mềm.', { completes: ['contract'], notes: ['p-sotei'] }),
      odd('では、家で読んで、来週お持ちします。', 'range', 'Được phép, nhưng điều chưa hiểu thì hỏi luôn khi người phụ trách đang ngồi đây sẽ nhanh hơn.', { completes: ['contract'], notes: ['p-sotei'] }),
      miss('はい、大丈夫です。すぐに署名します。', 'range', 'Ký rồi mới hỏi thì đã muộn. ただし chính là chữ báo có ngoại lệ, đọc kỹ phần sau nó.', { notes: ['p-sotei'] })]) }),
    range: scene('meeting', 760, hr, '全国に支店が4か所ありますので、転勤の可能性はゼロではありません。ただ、最初の3年は本社という運用ですし、事情がある場合は事前に伺っています。', 'Công ty có 4 chi nhánh toàn quốc nên khả năng chuyển công tác không phải là không. Nhưng thông lệ 3 năm đầu ở trụ sở chính, và nếu có hoàn cảnh riêng thì chúng tôi sẽ hỏi trước.', ask('Điều nào đúng với lời giải thích này?', [], [
      good('*Về sau có thể bị chuyển đi chi nhánh, dù ba năm đầu thường ở trụ sở', 'leave', 'ゼロではありません = có thể xảy ra. 〜という運用 là cách làm hiện tại, không phải cam kết trong hợp đồng.', { notes: ['v-tenkin'] }),
      miss('*Công ty cam kết không chuyển bạn đi trong ba năm', 'leave', '運用 chỉ là thông lệ. Muốn chắc thì điều đó phải nằm trong hợp đồng.', { notes: ['v-tenkin'] }),
      miss('*Chỉ người xin đi mới bị chuyển', 'leave', 'Họ nói sẽ hỏi hoàn cảnh trước, không nói là phải tự nguyện.', { notes: ['v-tenkin'] })])),
    leave: scene('meeting', 760, '', '', '', { narr: 'Giấy tờ xong. Còn vài phút trước khi ra mắt phòng.', ...walk('Đi ra cửa. Trên tường có bảng nội quy.', { out: 'intro' }) }),
    intro: scene('floor', 725, kacho, 'みんな、ちょっと手を止めて。今日からうちの課に入るグエンさんです。じゃあ、一言、簡単にお願いします。', 'Mọi người dừng tay chút. Đây là Nguyễn, từ hôm nay vào phòng mình. Nào, vài lời ngắn gọn nhé.', ask('Bạn nói gì trước cả phòng?', [], [
      good('グエンと申します。前職では接客をしておりました。一日も早く戦力になれるよう努めますので、ご指導のほど、よろしくお願いいたします。', 'lunch', 'Tên, một nét về mình, quyết tâm, nhờ chỉ bảo. 一言 là chừng 15 giây.', { completes: ['hello'], notes: ['p-senryoku'] }),
      odd('グエンです。日本語がまだ下手なので、迷惑をかけると思います。すみません。', 'lunch', 'Khiêm tốn quá thành ra báo trước rủi ro. Nói mình sẽ cố gì thì hơn.', { completes: ['hello'], notes: ['p-senryoku'] }),
      miss('グエンです。皆さん、ご苦労様です。何でも聞いてください。', 'lunch', 'ご苦労様 là trên nói với dưới, còn người cần hỏi là bạn.', { notes: ['p-senryoku'] })])),
    lunch: scene('floor', 1565, senpai, 'グエンさん、代表電話、慣れるまでは取らなくてもいいけど、早めに出られるようになると助かるな。やり方は、そこのマニュアルに一応書いてあるから。', 'Nguyễn này, điện thoại chung thì chưa quen chưa cần nghe cũng được, nhưng sớm nghe được thì đỡ cho mọi người lắm. Cách làm thì cũng có ghi trong cuốn hướng dẫn kia rồi.', { narr: 'Buổi chiều. Tanaka vừa nói vừa gõ máy, có vẻ bận.', ...ask('Bạn nghe ra điều gì và đáp sao?', [], [
      good('ありがとうございます。まずマニュアルを読んで、分からない点をまとめてからお聞きします。何時ごろならお手すきでしょうか。', 'end', '早めに〜と助かる là lời giục nhẹ. Tự đọc trước, gom câu hỏi, hỏi giờ rảnh: tiết kiệm thời gian cho đàn anh.', { completes: ['phone'], notes: ['p-otesuki'] }),
      odd('取らなくていいんですね。では、しばらくお任せします。', 'end', 'Chỉ nghe nửa đầu câu. Trọng tâm nằm sau けど: họ mong bạn sớm nghe được.', { notes: ['p-otesuki'] }),
      miss('マニュアルは漢字が多いので、今、全部教えてもらえますか。', 'end', 'Chưa đọc đã nhờ, lại đúng lúc người ta đang bận.', { notes: ['p-otesuki'] })]) }),
    end: scene('floor', 1105, '', '', '', { narr: '18:00. Bạn đọc xong cuốn hướng dẫn, kín đặc giấy nhớ. Trước khi về, bạn nói お先に失礼します, và lần đầu tiên cả phòng đáp lại: お疲れ様でした.', end: true }),
  },
  notes: {
    'v-kisoku': vocab('就業規則／始業／欠勤', 'Nội quy lao động / giờ bắt đầu làm / nghỉ làm. Nơi có từ 10 lao động thường xuyên phải có 就業規則.'),
    'p-haizoku': phrase('本日付で〇〇課に配属になりました', 'Chào khi mới về một bộ phận.'),
    'v-gensen': vocab('源泉徴収票／年末調整', 'Phiếu tổng kết lương và thuế của năm / quyết toán thuế cuối năm do công ty làm.'),
    'v-shime': vocab('末日締め翌月25日払い', 'Chốt công cuối tháng, trả ngày 25 tháng sau.'),
    'l-fuyo': { ...life('扶養控除等申告書', 'Nộp trước ngày nhận lương đầu tiên, kể cả khi không nuôi ai. Không nộp thì bị trừ thuế theo cột 乙 (cao hơn) và không được làm 年末調整. Làm hai nơi thì chỉ nộp ở nơi chính.', 'https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/gensen/annai/1648_01.htm'), checkedAt: '2026-12-23' },
    'l-kotei': { ...life('固定残業代', 'Tin tuyển dụng phải ghi rõ ba điều: lương cơ bản không gồm khoản này, số giờ và số tiền cố định, và việc trả thêm cho phần vượt giờ. Vượt giờ là phải được trả thêm.', 'https://www.mhlw.go.jp/content/11600000/000498453.pdf'), checkedAt: '2026-12-23' },
    'p-rikai': phrase('〜という理解でよろしいでしょうか', 'Kiểm tra lại cách hiểu của mình, lịch sự mà chặt chẽ.'),
    'v-shiyo': vocab('試用期間／本採用', 'Thử việc / nhận chính thức. Hợp đồng lao động đã có hiệu lực ngay từ khi thử việc.'),
    'p-sotei': phrase('どのくらいの範囲を想定されていますか', 'Hỏi mức độ thực tế của một điều khoản mơ hồ.'),
    'v-tenkin': vocab('転勤／〜という運用', 'Chuyển nơi làm việc / cách làm thực tế hiện nay, khác với điều đã cam kết.'),
    'p-senryoku': phrase('一日も早く戦力になれるよう努めます', 'Hứa sẽ sớm góp sức được. ご指導のほど = mong được chỉ bảo.'),
    'p-otesuki': phrase('お手すきでしょうか', 'Hỏi khi nào người kia rảnh tay.'),
  },
});
