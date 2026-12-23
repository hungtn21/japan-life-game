import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const kacho = '佐々木課長', yama = '山本さん';
export default level({
  id: '42-kosho', chapter: 9, rate: 1.36, timer: 13, title: 'Mặc cả cho đẹp', titleJa: '価格と納期の交渉',
  intro: 'Lần này bạn là bên mua: 500 linh kiện, phải có mặt ở kho trước 20/2, ngân sách 620.000 yên chưa thuế. Đối tác quen là xưởng nhỏ 山本製作所. Mua được giá tốt mà vẫn giữ được người bán mới là giỏi.',
  missions: [main('deal', 'Chốt đúng giá và đúng hạn'), main('fair', 'Không ép giá trái luật'), side('quote', 'So báo giá đúng cách'), side('bring', 'Không quyết vượt quyền'), side('paper', 'Phát hiện chỗ lệch trên giấy tờ')],
  places: {
    office: { theme: 'office', width: 2500, props: [prop('desk', 420, '', { id: 'desk', label: 'Bàn của bạn' }), prop('poster', 760, 'Ａ社\n御見積書', { id: 'qa', label: 'Báo giá công ty A', c: '#2f6fb5' }), prop('poster', 1000, 'Ｂ社\n御見積書', { id: 'qb', label: 'Báo giá công ty B', c: '#e0a020' }), prop('poster', 1240, '山本製作所\n御見積書', { id: 'qy', label: 'Báo giá xưởng Yamamoto', c: '#5b9a74' }), prop('desk', 1680), prop('plant', 1960), prop('phone', 2150, '', { id: 'tel', label: 'Điện thoại' })], npcs: [npc(kacho, 'suit', 1870)] },
    room: { theme: 'office', width: 2000, props: [prop('door', 260, '会議室'), prop('window', 640), prop('desk', 1130, '商談', { c: '#5b9a74' }), prop('plant', 1500), prop('clock', 960)], npcs: [npc(yama, 'uncle', 960)] },
  },
  signs: {
    qa: { title: 'Công ty A', ja: '単価 1,150円 × 500個\n金型費 70,000円\n納期：受注後5週間　※税別', narr: 'Có phí khuôn riêng. Hôm nay là 13/1.', notes: ['v-kanagata'] },
    qb: { title: 'Công ty B', ja: '単価 1,240円 × 500個\n送料 40,000円\n納期：受注後3週間　※税別', narr: 'Phí vận chuyển tính riêng.', notes: ['v-kanagata'] },
    qy: { title: 'Xưởng Yamamoto', ja: '単価 1,280円 × 500個\n送料・金型費込み\n納期：受注後4週間　※税別', narr: '込み = đã gồm.', notes: ['v-kanagata'] },
  },
  start: 'brief',
  scenes: {
    brief: scene('office', 1740, kacho, '例の部品の件、三社から相見積もりが揃ったよ。必着は二月二十日、予算は税別で六十二万。それと、六十万を超える場合は部長決裁になるから、そこだけ頭に入れておいて。', 'Vụ linh kiện đó, báo giá của ba công ty đủ rồi. Phải tới nơi trước 20/2, ngân sách 620.000 chưa thuế. À, vượt 600.000 là phải trưởng ban duyệt, nhớ điểm đó.', { next: 'read' }),
    read: scene('office', 1620, '', '', '', walk('Đọc cả ba báo giá, rồi về bàn.', { desk: 'compare' }, { blocked: { tel: 'So báo giá xong rồi hẵng gọi.' } })),
    compare: scene('office', 560, '', '', '', { narr: 'A: 1.150 × 500 + khuôn 70.000, 5 tuần. B: 1.240 × 500 + vận chuyển 40.000, 3 tuần. Yamamoto: 1.280 × 500, gồm hết, 4 tuần. Hôm nay 13/1.', ...form('Lập bảng so sánh.', [['Ａ社の総額', '645,000円/575,000円/715,000円', 0], ['Ｂ社の総額', '660,000円/620,000円/640,000円', 0], ['山本製作所の総額', '640,000円/680,000円/620,000円', 0], ['今日発注して必着に間に合う会社', '3社とも/Ｂ社のみ/Ｂ社と山本製作所のみ', 0]], [],
      good('*So bằng tổng, không so bằng đơn giá', 'open', 'Đơn giá A rẻ nhất, nhưng tổng rẻ nhất là Yamamoto. 13/1 + 5 tuần = 17/2, nên A cũng vừa kịp, chỉ là sát hạn.', { completes: ['quote'], notes: ['v-aimitsu'] }), miss('*Có ô tính nhầm', 'open', 'A 645.000, B 660.000, Yamamoto 640.000. Cả ba đều kịp nếu đặt ngay; A tới 17/2, sát nhất.', { notes: ['v-aimitsu'] })) }),
    open: scene('office', 2000, '', '', '', { narr: 'Yamamoto rẻ nhất tính theo tổng, nhưng vẫn quá ngân sách 20.000. Bạn gọi hẹn gặp.', ...order('Nhờ bàn lại giá, nói thật là có so báo giá.', 'お見積もりを拝見しました。/他社様からもお見積もりを頂いておりますが、/ぜひ御社にお願いしたいと考えております。/つきましては、/価格と納期についてご相談させていただけませんか', [],
      good('*Thẳng thắn mà vẫn nhã', 'cost', 'Nói có 相見積もり nhưng không khoe giá của ai. つきましては nối từ lý do sang lời nhờ, rất chuẩn thư công việc.', { notes: ['p-tsukimashite'] }), miss('*Ý lộn xộn', 'cost', 'Đã xem → có báo giá khác → vẫn muốn chọn anh/chị → つきましては → xin bàn.', { notes: ['p-tsukimashite'] })) }),
    cost: scene('room', 830, yama, 'お声がけいただいて、ありがたい限りです。ただ、正直に申し上げますとね、この一年で材料費が一割近く上がっておりまして、電気代もご存じの通りで。うちとしても、これでかなり勉強させていただいたつもりなんですよ。', 'Được anh/chị gọi, tôi mừng lắm. Có điều nói thật, một năm nay nguyên liệu tăng gần một phần mười, tiền điện thì anh/chị biết rồi đấy. Bên tôi tính giá này cũng là đã bớt nhiều lắm rồi.', ask('勉強させていただいた ở đây nghĩa là gì, và bạn đáp sao?', [], [
      good('ご事情はよく分かりました。単価だけではなく、数量や納品の仕方も含めて、お互いに無理のない形を探せないでしょうか。', 'boss', '勉強する trong buôn bán = giảm giá. Họ đã giảm rồi, nên mở thêm biến số khác thay vì chỉ đè đơn giá.', { notes: ['p-benkyo'] }),
      odd('勉強熱心でいらっしゃいますね。では、もう少しお願いします。', 'boss', '勉強 ở đây không phải học hành mà là bớt giá.', { notes: ['p-benkyo'] }),
      miss('材料費は御社の問題ですので、弊社には関係ありません。', 'boss', 'Vừa lạnh lùng vừa nguy hiểm: từ chối bàn khi bên nhận việc nêu chi phí tăng có thể phạm luật.', { notes: ['p-benkyo'] })])),
    boss: scene('office', 1740, kacho, '一割は下げてもらわないと困るなあ。材料費だの何だの言ってきても、いちいち協議しなくていいから、「この金額で決まりました」って書面だけ送っておけば、向こうは断れないよ。', 'Phải bắt họ giảm một phần mười mới được. Họ có kêu nguyên liệu này nọ thì khỏi bàn, cứ gửi giấy "đã chốt giá này" là bên đó không từ chối được đâu.', { narr: 'Giờ nghỉ. Sếp gọi bạn ra riêng.', ...ask('Bạn nói gì với sếp?', [], [
      good('協議に応じず一方的に代金を決めるのは、今年から取適法で禁止されています。きちんと話し合ったうえで、着地点を探らせてください。', 'offer', 'Đúng luật: từ 1/1/2026, 下請法 đổi thành 取適法, cấm phớt lờ yêu cầu bàn giá rồi tự quyết giá. Nêu luật, rồi đưa hướng đi.', { completes: ['fair'], notes: ['l-toriteki'] }),
      miss('承知しました。すぐに書面を送ります。', 'letter', 'Đây chính là hành vi bị cấm. Người chịu rủi ro là công ty bạn.', { notes: ['l-toriteki'] }),
      odd('それは、ちょっとかわいそうじゃないですか。', 'offer', 'Đúng cảm xúc nhưng không thuyết phục được sếp. Có luật thì nêu luật.', { notes: ['l-toriteki'] })]) }),
    letter: scene('office', 1740, kacho, 'あ、待った。今、法務から電話があって、取適法に引っかかるからやめろと言われたよ。もう送った？まだ？よかった。悪いけど、ちゃんと話し合ってきて。', 'À khoan. Phòng pháp chế vừa gọi, bảo dính luật 取適法 nên đừng làm. Gửi chưa? Chưa à? May quá. Xin lỗi nhé, quay lại bàn cho tử tế.', { next: 'offer' }),
    offer: scene('room', 830, yama, 'では、こういうのはいかがでしょう。六百個まとめていただけるなら、単価を千二百二十円まで下げます。ただし二回に分けて、初回の三百個が二月十五日、残りは三月末のお届けになりますが。', 'Vậy thế này thì sao. Nếu lấy gộp 600 cái, tôi hạ đơn giá còn 1.220 yên. Nhưng chia hai lần: 300 cái đầu ngày 15/2, còn lại cuối tháng 3.', form('Ghi ra để đánh giá đề nghị.', [['総額', '732,000円/610,000円/720,000円', 0], ['2月20日時点の数', '300個/500個/600個', 0], ['判断', '予算も必要数も合わない/予算内なので受ける/数は足りるが予算を超える', 0]], [],
      good('*Đơn giá giảm nhưng không nhận được', 'counter', '1.220 × 600 = 732.000, vượt ngân sách, mà tới 20/2 mới có 300 cái trong khi cần 500. Đơn giá đẹp rất hay che mất tổng tiền.', { notes: ['v-bunno'] }), miss('*Đánh giá nhầm', 'counter', '1.220 × 600 = 732.000 yên. Tới 20/2 chỉ có 300 cái, cần 500.', { notes: ['v-bunno'] }))),
    counter: scene('room', 830, '', '', '', { narr: 'Bạn cần 500 cái, 20/2, 620.000 yên. Công ty bạn đang trả tiền sau 60 ngày; kế toán bảo có thể rút ngắn còn 30.', ...ask('Đưa ra đề nghị ngược lại.', [], [
      good('五百個を二月二十日までに一括で、単価千二百四十円ではいかがでしょうか。その代わり、お支払いを三十日に早めさせていただきます。', 'vague', '1.240 × 500 = 620.000, đúng ngân sách. その代わり: xin một điều thì cho lại một điều, xưởng nhỏ rất cần tiền mặt sớm.', { notes: ['p-sonokawari'] }),
      odd('五百個で六十二万円にしてください。できないなら、他社に頼みます。', 'vague', 'Con số đúng, giọng đe dọa. Lần này có thể được, lần sau hết người giúp.', { notes: ['p-sonokawari'] }),
      miss('五百個で、単価千二百二十円でお願いします。お支払いは九十日後で。', 'vague', '1.220 là giá cho 600 cái. Còn hạn trả 90 ngày: với giao dịch thuộc 取適法, tối đa là 60 ngày từ khi nhận hàng.', { notes: ['p-sonokawari'] })]) }),
    vague: scene('room', 830, yama, 'うーん、三十日払いは正直助かります。単価の方は、まあ、何とかならないこともないんですが…。納期がねえ。工場長に聞いてみないことには、二十日と言い切るのは、ちょっと。', 'Ừm, trả sau 30 ngày thì thú thật là đỡ lắm. Còn đơn giá thì, ờ, cũng không phải là không xoay được... Kẹt cái thời hạn. Chưa hỏi quản đốc thì nói chắc ngày 20, hơi khó.', ask('Ông ấy vừa nói gì?', [], [
      good('*Giá: gần như đồng ý. Thời hạn: chưa biết, phải hỏi xưởng', 'press', '何とかならないこともない = phủ định hai lần = xoay được. 〜ないことには = nếu chưa... thì không thể.', { notes: ['p-nakotoniwa'] }),
      miss('*Giá: không được. Thời hạn: được', 'press', 'Ngược cả hai. ならないこともない là phủ định kép, nghĩa là được.', { notes: ['p-nakotoniwa'] }),
      miss('*Cả hai đều không được, ちょっと là từ chối', 'press', 'ちょっと ở đây chỉ gắn với việc nói chắc ngày 20, chưa phải từ chối.', { notes: ['p-nakotoniwa'] }),
      miss('*Cả hai đều được, chỉ là khách sáo', 'press', 'Phần giá thì gần đúng, nhưng thời hạn vẫn bỏ ngỏ. Hiểu thế này là rước họa giao trễ.', { notes: ['p-nakotoniwa'] })])),
    press: scene('room', 830, yama, '今、電話で確認しました。二十日着、何とかします。その代わりと言っては何ですが、材料の手配がありますので、できましたら今この場でご決定いただけませんでしょうか。', 'Tôi vừa gọi hỏi xong. Ngày 20 tới nơi, tôi sẽ lo được. Đổi lại thì, vì phải đặt nguyên liệu, mong anh/chị quyết luôn tại đây được không ạ?', { narr: 'Tổng 620.000 yên. Bạn nhớ lời sếp lúc đầu.', ...ask('Trả lời.', [], [
      good('大筋ではこの条件で進めたいのですが、決裁が必要な金額ですので、一度社に持ち帰り、{明日|みょうにち}の正午までに必ずお返事いたします。', 'report', 'Trên 600.000 phải có 部長決裁. Nói rõ ý hướng, lý do và hạn trả lời, để 持ち帰る không bị nghe thành từ chối.', { completes: ['bring'], notes: ['p-mochikaeru'] }),
      miss('分かりました。では、これで決定ということで。', 'report', 'Vượt quyền. Nếu trưởng ban không duyệt, bạn phải nuốt lời.', { notes: ['p-mochikaeru'] }),
      odd('検討させていただきます。', 'report', 'Câu này hay bị hiểu là "thôi vậy". Ông ấy sẽ không dám đặt nguyên liệu.', { notes: ['p-mochikaeru'] })]) }),
    report: scene('office', 1740, kacho, 'おお、ちょうど予算に収めてきたか。部長には私から話を通しておくけど、「なぜ一番安いＡ社じゃないんだ」とは絶対に聞かれるよ。単価だけ見る人だから。', 'Ồ, vừa khít ngân sách luôn. Tôi sẽ nói với trưởng ban, nhưng chắc chắn sẽ bị hỏi "sao không chọn A rẻ nhất". Ông ấy chỉ nhìn đơn giá thôi.', cloze('Viết một câu vào tờ trình.', 'Ａ社は単価こそ最安＿＿、金型費を含めた総額では山本製作所を上回ります。', [], [
      good('ですが', 'mail', '〜こそ…ですが: nhượng bộ một điểm rồi lật lại. Một câu trả lời trước câu hỏi của trưởng ban.', { notes: ['p-koso'] }),
      miss('ですので', 'mail', 'ですので = vì thế, làm hỏng logic: rẻ nhất nên tổng cao hơn?', { notes: ['p-koso'] }),
      miss('ですし', 'mail', 'ですし liệt kê cùng chiều, trong khi ở đây hai vế trái chiều.', { notes: ['p-koso'] })])),
    mail: scene('office', 560, '', '', '', { narr: 'Được duyệt. Yamamoto gửi email xác nhận: 「数量500個、単価1,240円（税別・送料込）、2月20日発送、お支払いは納品後30日」.', ...ask('Có chỗ nào lệch với điều đã thỏa thuận?', [], [
      good('*Ngày 20/2 là ngày gửi hàng đi, không phải ngày tới nơi', 'fix', '発送 = gửi đi, 必着 / 着 = phải tới nơi. Lệch một chữ là hàng tới trễ một hai ngày.', { completes: ['paper'], notes: ['v-hitchaku'] }),
      miss('*Đơn giá phải là 1.220 yên', 'missed', '1.220 là giá cho 600 cái. 1.240 là đúng.', { notes: ['v-hitchaku'] }),
      miss('*Không có, trả lời đồng ý luôn', 'missed', '2月20日発送: gửi ngày 20 thì không thể tới kho ngày 20.', { notes: ['v-hitchaku'] })]) }),
    missed: scene('office', 1740, kacho, 'ちょっと待って、このメール、「二十日発送」になってるじゃない。うちに届くのは二十一日以降だよ。倉庫の人が気づいてくれたからよかったけど、危ないところだった。', 'Khoan đã, email này ghi "gửi ngày 20" mà. Vậy thì từ 21 mới tới mình. May là người ở kho để ý, chứ suýt nữa thì nguy.', { next: 'fix' }),
    fix: scene('office', 2000, '', '', '', { narr: 'Gọi lại cho Yamamoto ngay.', ...ask('Nói sao để sửa mà không làm ông ấy mất mặt?', [], [
      good('一点だけ確認させてください。二月二十日は「発送」ではなく「弊社倉庫への到着日」という理解でよろしいでしょうか。', 'po', '〜という理解でよろしいでしょうか: xác nhận thay vì bắt lỗi. Chỉ rõ hai chữ khác nhau.', { notes: ['p-rikai'] }),
      odd('メールが間違っています。直してください。', 'po', 'Đúng việc, nhưng ông ấy vừa cố gắng hết sức vì bạn.', { notes: ['p-rikai'] }),
      miss('二十日の件、よろしくお願いします。', 'po', 'Mơ hồ, bên kia vẫn hiểu là 発送.', { notes: ['p-rikai'] })]) }),
    po: scene('office', 560, '', '', '', { narr: 'Ông ấy xin lỗi và sửa ngay. Giờ lập đơn đặt hàng, gửi bản PDF qua email.', ...form('Điền 発注書.', [['数量', '500個/600個', 0], ['単価（税別）', '1,240円/1,280円/1,220円', 0], ['合計（税別）', '620,000円/640,000円/732,000円', 0], ['納期', '2月20日 弊社倉庫必着/2月20日 発送/2月末日', 0], ['支払条件', '受領後30日以内/受領後60日以内/受領後90日以内', 0]], [],
      good('*Đơn hàng không còn chỗ mơ hồ', 'after', 'Số lượng, giá, hạn, nơi nhận, hạn trả tiền đều phải có trên giấy. Đặt miệng rồi bổ sung giấy sau là không được với giao dịch thuộc 取適法.', { completes: ['deal'], notes: ['v-hacchu'] }), miss('*Đơn hàng sai một dòng, may mà kế toán trả lại', 'after', '500 cái, 1.240 yên, 620.000 yên, 20/2 phải tới kho, trả trong 30 ngày.', { completes: ['deal'], notes: ['v-hacchu'] })) }),
    after: scene('office', 1740, kacho, '無事に届いたね。ところで、うちも今期の利益が厳しくてさ。支払いの時に、協力金ということで三パーセントだけ引いておいてくれる？長い付き合いなんだし、向こうも分かってくれるよ。', 'Hàng tới đủ rồi nhỉ. Mà này, kỳ này lợi nhuận bên mình căng quá. Lúc thanh toán trừ 3% gọi là "tiền hợp tác" được không? Làm ăn lâu rồi, bên đó hiểu mà.', { narr: 'Một tháng sau.', ...ask('Bạn đáp thế nào?', [], [
      good('発注後の減額は、名目を問わず禁止されています。次回の発注条件として、改めてご相談する形にしませんか。', 'fin', 'Trừ tiền sau khi đã đặt là vi phạm dù gọi là gì, kể cả hai bên đồng ý. Đưa lối thoát: bàn cho lần sau.', { notes: ['v-gengaku'] }),
      odd('山本さんに、三パーセント引いてもいいか聞いてみます。', 'fin', 'Kể cả ông ấy gật đầu thì vẫn là vi phạm, mà xưởng nhỏ thì khó nói không.', { notes: ['v-gengaku'] }),
      miss('分かりました。振込の時に引いておきます。', 'fin', '19.000 yên đổi lấy một vụ vi phạm luật và một đối tác tốt.', { notes: ['v-gengaku'] })]) }),
    fin: scene('room', 830, yama, 'いやあ、おたくみたいに、きちんと話を聞いてから決めてくれるところは、なかなかないんですよ。また急ぎの時は、遠慮なくおっしゃってください。何とかしますから。', 'Chà, hiếm có chỗ nào chịu nghe rồi mới quyết như bên anh/chị. Lúc nào gấp cứ nói đừng ngại, tôi sẽ xoay cho.', { narr: 'Có những khoản lời không nằm trên báo giá.', end: true }),
  },
  notes: {
    'v-kanagata': vocab('単価／金型費／送料込み', 'Đơn giá / phí khuôn / đã gồm vận chuyển. 税別 = chưa thuế, 税込 = gồm thuế.'),
    'v-aimitsu': vocab('相見積もり', 'Xin báo giá nhiều nơi để so. So tổng tiền và thời hạn, đừng so đơn giá.'),
    'p-tsukimashite': phrase('つきましては、〜についてご相談させていただけませんか', 'Vì vậy, xin được trao đổi về ... Nối từ lý do sang lời nhờ trong thư công việc.'),
    'p-benkyo': phrase('勉強させていただきました', 'Trong buôn bán: "tôi đã giảm giá rồi". 勉強する = bớt giá.'),
    'v-bunno': vocab('分納／一括', 'Giao nhiều lần / một lần.'),
    'p-sonokawari': phrase('その代わり、〜させていただきます', 'Đổi lại, tôi sẽ ... Xin một điều thì cho lại một điều.'),
    'p-nakotoniwa': phrase('聞いてみないことには、言い切れない', '〜ないことには = chưa ... thì không thể. ならないこともない = không phải là không được, tức là được.'),
    'p-mochikaeru': phrase('一度社に持ち帰り、{明日|みょうにち}の正午までにお返事いたします', 'Xin về bàn lại trong công ty. Thiếu hạn trả lời thì nghe như từ chối.'),
    'p-koso': phrase('単価こそ最安ですが', '〜こそ…が: thừa nhận một điểm rồi nêu điều quan trọng hơn.'),
    'v-hitchaku': vocab('発送／必着', 'Gửi đi / bắt buộc tới nơi trong ngày đó.'),
    'p-rikai': phrase('〜という理解でよろしいでしょうか', 'Tôi hiểu thế này có đúng không? Cách chỉ ra chỗ lệch mà không trách ai.'),
    'v-hacchu': vocab('発注書／受領', 'Đơn đặt hàng / nhận hàng. Hạn trả tiền tính từ ngày nhận.'),
    'v-gengaku': vocab('減額／名目を問わず', 'Trừ bớt tiền / bất kể gọi bằng tên gì.'),
    'l-toriteki': { ...life('取適法 (tên mới của 下請法)', 'Từ 1/1/2026: bên đặt hàng không được phớt lờ yêu cầu bàn giá rồi tự quyết giá, không trừ tiền sau khi đặt, phải trả trong 60 ngày từ khi nhận hàng. Có áp dụng hay không tùy loại giao dịch và quy mô hai bên.', 'https://www.gov-online.go.jp/article/202511/entry-9983.html'), checkedAt: '2026-12-23' },
  },
});
