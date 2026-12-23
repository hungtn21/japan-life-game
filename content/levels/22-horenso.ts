import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const ogawa = '小川様', kacho = '中村課長', soko = '倉庫係', senpai = '田中さん';
export default level({
  id: '22-horenso', chapter: 5, rate: 1.25, timer: 23, title: 'Giao nhầm hàng', titleJa: '誤配送と報連相',
  intro: 'Ba tuần sau. 14:10, khách みどり電機 vừa gọi: hàng nhận được không phải thứ họ đặt. Bạn là người nhập phiếu xuất. Sếp đang họp tới 15:00.',
  missions: [main('report', 'Báo cáo kịp thời và trung thực'), main('fix', 'Có hàng đúng cho khách trước giờ cần'), side('first', 'Không hứa bừa qua điện thoại'), side('sorry', 'Xin lỗi khách đúng mực'), side('again', 'Viết biện pháp chống tái phạm thật sự')],
  places: {
    office: { theme: 'office', width: 2400, props: [prop('desk', 560, '', { id: 'pc', label: 'Máy tính, phiếu xuất hàng' }), prop('phone', 860, '', { id: 'tel', label: 'Điện thoại' }), prop('desk', 1360, ''), prop('window', 1120), prop('plant', 1620), prop('door', 1960, '会議室', { id: 'kaigi', label: 'Phòng họp của sếp' }), prop('clock', 1360)], npcs: [npc(senpai, 'suitF', 1220, { id: 'tanaka', label: 'Tanaka' })] },
    room: { theme: 'office', width: 1900, props: [prop('desk', 1160, ''), prop('window', 640), prop('plant', 1500), prop('board', 1200, '第一会議室', { w: 240, c: '#36456f' })], npcs: [npc(kacho, 'suit', 960)] },
    souko: { theme: 'shelter', width: 2200, props: [prop('boxes', 420, 'A-210'), prop('boxes', 700, 'A-120', { id: 'right', label: 'Thùng A-120' }), prop('boxes', 1560, 'A-210', { id: 'wrong', label: 'Thùng A-210' }), prop('desk', 1200, '出荷'), prop('locker', 1880, '工具')], npcs: [npc(soko, 'uncle', 1000)] },
  },
  signs: { pc: { title: 'Phiếu xuất hàng', ja: '出荷先：みどり電機\n品番：A-210　数量：50\n入力者：グエン　確認者：（空欄）', narr: 'Đơn khách đặt là A-120. Bạn đã gõ A-210, và ô người kiểm tra để trống.', notes: ['v-hinban'] } },
  start: 'claim',
  scenes: {
    claim: scene('office', 700, ogawa, 'みどり電機の小川です。先ほど50箱届いたんですが、注文したのはA-120なのに、中身がA-210なんですよ。明日の朝9時から使う予定で、正直、かなり困っています。', 'Tôi là Ogawa bên Midori Denki. Vừa rồi nhận được 50 thùng, nhưng tôi đặt A-120 mà bên trong lại là A-210. Dự định dùng từ 9 giờ sáng mai, nói thật là chúng tôi rất kẹt.', ask('Bạn nói gì ngay lúc này?', [], [
      good('ご迷惑をおかけして、誠に申し訳ございません。至急、状況を確認し、30分以内に私から折り返しご連絡いたします。', 'think', 'Xin lỗi vì đã gây phiền, hẹn mốc thời gian mình giữ được. Chưa rõ nguyên nhân, chưa rõ tồn kho thì chưa hứa giao.', { completes: ['first'], notes: ['p-shikyu'] }),
      odd('申し訳ございません。明日の朝9時までに、必ず50箱お届けします。', 'think', 'Nghe đẹp, nhưng bạn chưa biết kho còn bao nhiêu. Hứa 必ず rồi lỡ thì mất tín nhiệm lần hai.', { notes: ['p-shikyu'] }),
      miss('そうですか。倉庫のミスかもしれませんので、倉庫に確認していただけますか。', 'think', 'Đổ cho nội bộ trước mặt khách, lại đẩy việc cho khách làm.', { notes: ['p-shikyu'] })])),
    think: scene('office', 700, '', '', '', { narr: '14:15. Sếp đang họp tới 15:00. Tim bạn đập thình thịch.', ...walk('Việc này không thể tự ôm. Xem phiếu, rồi đi tìm người.', { tanaka: 'senior', kaigi: 'senior2' }, { blocked: { tel: 'Chưa có gì để nói với khách đâu.' } }) }),
    senior: scene('office', 1085, senpai, 'あー、それは今すぐ課長に言ったほうがいい。会議中でも、メモを入れれば大丈夫。悪い知らせほど早く、って課長いつも言ってるでしょ。', 'À, cái đó nên báo sếp ngay. Đang họp cũng được, đưa mẩu giấy vào là ổn. Sếp vẫn hay nói tin xấu càng phải báo sớm mà.', ask('Bạn viết gì lên mẩu giấy đưa vào?', [], [
      good('*「みどり電機様へ誤配送。明朝9時に必要。5分だけご相談させてください　グエン」', 'boss', 'Chuyện gì, gấp tới đâu, cần gì ở sếp. Đọc ba giây là hiểu.', { notes: ['p-memo'] }),
      odd('*「至急お願いします　グエン」', 'boss', 'Gấp chuyện gì? Sếp không cân được có nên bỏ họp hay không.', { notes: ['p-memo'] }),
      miss('*「会議が終わったら、お話があります」', 'boss', 'Chờ tới 15:00 là mất 45 phút, và lỡ luôn hẹn 30 phút với khách.', { notes: ['p-memo'] })])),
    senior2: scene('office', 1825, '', '', '', { narr: 'Bạn đứng trước cửa phòng họp, tay giơ lên định gõ. Tanaka chạy theo, dúi cho mẩu giấy: "Viết vào đây rồi đưa, đừng xông vào."', next: 'senior' }),
    boss: scene('room', 825, kacho, 'どうした。手短に頼む。', 'Có chuyện gì? Nói ngắn thôi.', order('Báo cáo theo thứ tự.', '申し訳ありません。/みどり電機様に、違う商品を50箱お送りしてしまいました。/原因は、私の品番の入力ミスです。/先方は、明日の朝9時に必要だそうです。/今から倉庫の在庫を確認してもよろしいでしょうか', [],
      good('*Kết quả trước, nguyên nhân sau, rồi đề xuất', 'askboss', 'Kết luận → nguyên nhân → mức độ gấp → việc mình định làm. Sếp chỉ còn việc quyết.', { completes: ['report'], notes: ['v-horenso', 'p-ketsuron'] }),
      miss('*Kể lan man từ đầu', 'askboss', 'Trình tự: xin lỗi, chuyện gì xảy ra, vì sao, hạn của khách, rồi mới xin làm gì.', { notes: ['v-horenso', 'p-ketsuron'] }))),
    askboss: scene('room', 825, kacho, '入力したあと、誰かに確認してもらったのか。', 'Nhập xong có nhờ ai kiểm tra không?', { narr: 'Ô 確認者 để trống. Hôm đó ai cũng bận nên bạn gửi luôn.', ...ask('Bạn trả lời thế nào?', [], [
      good('いいえ、確認をお願いせずに、そのまま出してしまいました。', 'truth', 'Đau nhưng đúng. Biết sự thật thì sếp mới xử lý đúng chỗ.', { notes: ['p-shiteshimau'] }),
      odd('皆さんお忙しそうだったので、その…。', 'truth', 'Nghe như viện cớ. Trả lời có hay không trước, hoàn cảnh nói sau.', { notes: ['p-shiteshimau'] }),
      miss('はい、田中さんに見てもらったと思います。', 'lie', 'Nói dối là lỗi nặng hơn gõ nhầm. Và ô trống vẫn nằm đó.', { notes: ['p-shiteshimau'] })]) }),
    lie: scene('room', 825, kacho, 'じゃあ、どうして確認者の欄が空いてるんだ。いいか、ミスは直せる。だが、隠されたら、こっちは打つ手を間違えるんだ。', 'Vậy sao ô người kiểm tra lại trống? Nghe này, lỗi thì sửa được. Nhưng bị giấu thì bên này sẽ xử lý sai nước.', { next: 'truth' }),
    truth: scene('room', 825, kacho, '分かった。まず在庫だ。千葉の倉庫にあるだけ押さえて、足りない分は埼玉から回してもらえ。先方には、数がはっきりしてから君が電話して、そのあと私からも一本入れる。', 'Hiểu rồi. Trước hết là tồn kho. Kho Chiba có bao nhiêu giữ hết, thiếu thì xin điều từ Saitama sang. Với khách, rõ số lượng rồi cậu gọi, sau đó tôi cũng gọi một cuộc.', ask('Việc đầu tiên bạn phải làm là gì?', [], [
      good('*Xác nhận tồn kho ở Chiba, giữ hàng lại', 'soko', '押さえる = giữ chỗ, giữ hàng. Có con số rồi mới gọi khách.', { notes: ['v-osaeru'] }),
      miss('*Gọi khách xin lỗi thêm lần nữa', 'soko', '数がはっきりしてから: rõ số lượng rồi mới gọi.', { notes: ['v-osaeru'] }),
      miss('*Chờ sếp gọi khách xong', 'soko', 'Sếp gọi SAU bạn: そのあと私からも一本入れる.', { notes: ['v-osaeru'] })])),
    soko: scene('souko', 865, soko, 'A-120ね、ここには30しかないよ。埼玉には60あるけど、向こうの便は16時で締め切りだから、今日中に出すなら急いでね。両方とも、明日の朝8時には先方に着けられるよ。', 'A-120 hả, ở đây chỉ còn 30. Saitama có 60, nhưng chuyến xe bên đó chốt lúc 16 giờ, muốn đi trong hôm nay thì nhanh lên. Cả hai đều tới chỗ khách được lúc 8 giờ sáng mai.', form('Điền phiếu xuất khẩn.', [['品番', 'A-120/A-210', 0], ['千葉から', '30箱/50箱/20箱', 0], ['埼玉から', '20箱/60箱/30箱', 0], ['埼玉の締め切り', '今日16時/明日8時/明日9時', 0]], [],
      good('*Đúng cả bốn dòng', 'pick', 'Khách cần 50. Chiba 30 + Saitama 20, Saitama chốt xe 16:00, tới nơi 8:00, kịp trước 9:00.', { notes: ['v-bin'] }),
      miss('*Sai một dòng, may mà người kho đọc lại', 'pick', 'A-120; 30 + 20 = 50; Saitama chốt lúc 16:00 hôm nay.', { notes: ['v-bin'] }))),
    pick: scene('souko', 865, soko, 'じゃ、こっちの30箱、積む前に現物を見て。さっきの誤配も、箱が似てるからこっちも気づかなかったんだよ。', 'Vậy 30 thùng bên này, trước khi chất lên xe cậu xem tận mắt đi. Vụ nhầm lúc nãy, thùng giống nhau nên bên này cũng không để ý ra.', ask('Chọn đúng thùng để xuất.', [], [
      good('*Thùng A-120', 'call', '現物 = hàng thật. Đối chiếu bằng mắt, đừng chỉ tin giấy.', { spot: 'right', completes: ['fix'], notes: ['v-genbutsu'] }),
      miss('*Thùng A-210', 'stopbox', 'Lại đúng mã vừa giao nhầm. May là chưa lên xe.', { spot: 'wrong', completes: ['fix'], notes: ['v-genbutsu'] })])),
    stopbox: scene('souko', 1425, soko, 'おいおい、それがさっきの間違いのやつだよ。番号、声に出して読んでごらん。', 'Này này, đó chính là thứ nhầm lúc nãy đấy. Đọc to mã số lên xem nào.', { next: 'call' }),
    call: scene('office', 700, ogawa, 'はい、小川です。それで、間に合うんですか。それと、間違って届いた50箱、うちの入口をふさいでいるんですが。', 'Vâng, Ogawa đây. Vậy có kịp không? Với lại 50 thùng giao nhầm đang chắn lối vào bên tôi.', { narr: '14:40. Vừa kịp hẹn 30 phút. Xe giao hàng có thể chở hàng nhầm về luôn.', ...ask('Trả lời cả hai việc.', [], [
      good('明朝8時に、正しい商品を50箱お届けします。誤ってお送りした分は、その際に引き取らせていただきます。費用は弊社で負担いたします。', 'cause', 'Đủ giờ, số lượng, cách xử lý hàng nhầm, ai chịu phí. Khách không phải hỏi lại câu nào.', { completes: ['sorry'], notes: ['p-hikitori'] }),
      odd('明朝8時にお届けします。間違った分は、着払いで送り返していただけますか。', 'cause', 'Lỗi của mình mà bắt khách đóng gói gửi trả. Đúng ra phải tới lấy.', { completes: ['sorry'], notes: ['p-hikitori'] }),
      miss('明日の午前中には届くと思います。', 'cause', '午前中 có thể là 11 giờ, trong khi khách cần lúc 9 giờ. Và chưa trả lời chuyện 50 thùng.', { notes: ['p-hikitori'] })]) }),
    cause: scene('office', 700, ogawa, '分かりました。ただ、どうしてこんなことになったのか、そこは一度きちんと伺いたいですね。', 'Tôi hiểu rồi. Nhưng vì sao lại ra thế này thì tôi muốn được nghe cho đàng hoàng.', cloze('Đáp lại lời trách khéo.', '私どもの確認が＿＿、このような事態を招いてしまいました。再発防止策をまとめ、改めてご報告に伺います。', [], [
      good('行き届かず', 'paper', '確認が行き届かず = khâu kiểm tra của chúng tôi chưa chu đáo. Nhận về phía công ty, không nêu tên ai.', { notes: ['p-yukitodokazu'] }),
      miss('行き過ぎて', 'paper', '行き過ぎる = quá đà. Kiểm tra quá kỹ thì đâu có sai.', { notes: ['p-yukitodokazu'] }),
      miss('行き違いで', 'paper', '行き違い = lệch thông tin giữa hai bên, nghe như khách cũng có lỗi.', { notes: ['p-yukitodokazu'] })])),
    paper: scene('room', 825, kacho, '電話、落ち着いてたな。じゃあ、明日の昼までに報告書を出してくれ。反省文はいらない。同じことが、別の人でも起きないようにするには、どうするかだ。', 'Gọi điện bình tĩnh đấy. Vậy trưa mai nộp tôi bản báo cáo. Không cần văn kiểm điểm. Cái cần là làm sao để người khác cũng không mắc lại lỗi y như vậy.', ask('Viết gì vào mục 再発防止策?', [], [
      good('確認者の欄が空いたままでは、出荷データを送信できないようにする。', 'fee', 'Sửa hệ thống, không trông vào sự cẩn thận của từng người. Đúng ý 別の人でも.', { completes: ['again'], notes: ['v-saihatsu'] }),
      odd('今後は、二度と間違えないよう、十分に注意します。', 'fee', 'Câu quen thuộc nhưng rỗng. 注意する không phải là biện pháp.', { notes: ['v-saihatsu'] }),
      miss('私は出荷の入力を担当しないことにする。', 'fee', 'Người khác vẫn sẽ nhầm. Nguyên nhân còn nguyên.', { notes: ['v-saihatsu'] })])),
    fee: scene('office', 1085, senpai, 'お疲れ。運送費、結構かかったけど、給料から引かれたりしないから安心して。前にいた会社は「ミス1回5000円」って決めてたけど、あれ、本当はまずいんだよね。', 'Vất vả rồi. Phí vận chuyển cũng khá tốn, nhưng không bị trừ vào lương đâu, yên tâm. Công ty trước tôi làm quy định "mỗi lỗi 5.000 yên", cái đó thật ra là không ổn.', ask('Vì sao "mỗi lỗi 5.000 yên" lại không ổn?', [], [
      good('*Luật cấm định sẵn số tiền phạt cho lỗi khi làm việc', 'fin', '労働基準法 điều 16 cấm định trước tiền phạt hay bồi thường. Thiệt hại thật do lỗi thì là chuyện khác, xét theo từng vụ.', { notes: ['l-bakkin'] }),
      miss('*Vì 5.000 yên là quá cao, 1.000 yên thì được', 'fin', 'Bao nhiêu không quan trọng. Định sẵn số tiền là đã bị cấm.', { notes: ['l-bakkin'] }),
      miss('*Vì phải thu bằng tiền mặt, không được trừ lương', 'fin', 'Thu kiểu nào cũng vướng, vì chính quy định định sẵn tiền phạt đã trái luật.', { notes: ['l-bakkin'] })])),
    fin: scene('office', 1085, '', '', '', { narr: '8:10 sáng hôm sau, có mail từ Ogawa: 「無事に届きました。迅速なご対応に感謝します。」 Lỗi thì vẫn là lỗi, nhưng lần này nó thành lòng tin.', end: true }),
  },
  notes: {
    'v-hinban': vocab('品番／出荷／確認者', 'Mã hàng / xuất hàng / người kiểm tra.'),
    'p-shikyu': phrase('至急確認し、30分以内に折り返します', 'Khi chưa rõ: xin lỗi, hẹn mốc giờ chắc chắn giữ được, không hứa kết quả.'),
    'p-memo': phrase('5分だけご相談させてください', 'Xin thời gian ngắn khi sếp đang bận. Ghi kèm chuyện gì và gấp tới đâu.'),
    'v-horenso': vocab('報連相（報告・連絡・相談）', 'Báo cáo, thông báo, xin ý kiến. Đồng âm với ほうれん草 (rau chân vịt) nên ai cũng nhớ.'),
    'p-ketsuron': phrase('原因は〜です。先方は〜だそうです', 'Báo tin xấu: kết quả trước, nguyên nhân, mức gấp, rồi đề xuất.'),
    'p-shiteshimau': phrase('確認せずに、出してしまいました', '〜てしまいました: thừa nhận việc không nên xảy ra. Có/không trước, hoàn cảnh sau.'),
    'v-osaeru': vocab('在庫を押さえる／先方', 'Giữ hàng tồn lại / phía đối tác.'),
    'v-bin': vocab('便／締め切り／今日中', 'Chuyến xe, chuyến giao / hạn chốt / trong hôm nay.'),
    'v-genbutsu': vocab('現物', 'Hàng thật, vật thật (không phải ảnh hay giấy tờ).'),
    'p-hikitori': phrase('その際に引き取らせていただきます', 'Nhân dịp đó chúng tôi xin nhận lại. 弊社で負担いたします = công ty tôi chịu phí.'),
    'p-yukitodokazu': phrase('確認が行き届かず', 'Kiểm tra chưa chu đáo. Câu nhận lỗi trang trọng.'),
    'v-saihatsu': vocab('再発防止策／反省文', 'Biện pháp chống tái diễn / bản kiểm điểm.'),
    'l-bakkin': { ...life('Phạt tiền khi mắc lỗi', 'Công ty không được định sẵn "mỗi lỗi phạt bao nhiêu" (労基法 điều 16), cũng không được tự ý trừ tiền bồi thường vào lương. Kỷ luật giảm lương là chuyện khác: phải có trong 就業規則 và có giới hạn.', 'https://www.check-roudou.mhlw.go.jp/qa/roudousya/koyou/q6.html'), checkedAt: '2026-12-23' },
  },
});
