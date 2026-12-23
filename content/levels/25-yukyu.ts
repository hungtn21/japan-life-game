import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const senpai = '田中さん', kacho = '中村課長', hr = '松本さん';
export default level({
  id: '25-yukyu', chapter: 5, rate: 1.25, timer: 21, title: 'Quyền được nghỉ', titleJa: '有給と残業',
  intro: 'Tháng 6 năm 2027. Bạn vào công ty được tám tháng, có 10 ngày 有給 và chưa dùng ngày nào. Em gái sắp cưới ở Hà Nội, thứ Bảy 17/7. Sáng nay bạn thức dậy với cơn sốt 38,6 độ.',
  missions: [main('leave', 'Xin được phép về dự đám cưới'), main('pay', 'Đòi được tiền làm thêm bị thiếu'), side('sick', 'Báo ốm đúng cách'), side('count', 'Tính đúng số ngày phép'), side('law', 'Hiểu quyền của công ty và của mình')],
  places: {
    room: { theme: 'room', width: 1900, props: [prop('window', 520), prop('bed', 860, '', { c: '#7b9fb8', id: 'bed', label: 'Giường' }), prop('phone', 1200, '', { id: 'phone', label: 'Điện thoại' }), prop('clock', 1040), prop('door', 1580, '')] },
    office: { theme: 'office', width: 2500, props: [prop('desk', 520, ''), prop('window', 820), prop('desk', 1300, '', { id: 'mydesk', label: 'Bàn của bạn' }), prop('locker', 1640, 'タイムカード', { c: '#5a6f9c', id: 'card', label: 'Máy chấm công' }), prop('plant', 1420), prop('door', 2240, '人事部', { id: 'jinji', label: 'Phòng nhân sự' }), prop('clock', 1130)], npcs: [npc(kacho, 'suit', 760), npc(senpai, 'suitF', 1960)] },
    jinji: { theme: 'office', width: 2000, props: [prop('counter', 780, '人事部', { w: 360, c: '#5b9a74' }), prop('plant', 1040), prop('poster', 1240, '労働条件\n相談\nほっとライン', { id: 'hot', label: 'Tờ thông tin tư vấn', w: 170, c: '#5b9a74' }), prop('seats', 1560, '', { c: '#5b9a74', w: 190 })], npcs: [npc(hr, 'suitF', 780, { behind: true, id: 'matsu', label: 'Matsumoto phòng nhân sự' })] },
  },
  signs: { hot: { title: '労働条件相談ほっとライン', ja: '0120-531-406（通話無料）\n平日17時〜22時　土日祝9時〜21時\n外国語でも相談できます', narr: 'Đường dây miễn phí của Bộ Lao động, mở buổi tối và cuối tuần, có tiếng Việt theo ngày.', notes: ['l-hotline'] } },
  start: 'wake',
  scenes: {
    wake: scene('room', 960, '', '', '', { narr: '8:20. Công ty bắt đầu lúc 9:00, nội quy ghi nghỉ thì gọi điện trước giờ làm 15 phút.', ...ask('Bạn làm gì?', [], [
      good('*Gọi tới công ty ngay bây giờ', 'call', 'Hạn là 8:45. Nội quy ghi 電話 thì gọi, nhắn tin có thể không ai đọc kịp.', { notes: ['v-kekkin'] }),
      odd('*Nhắn cho Tanaka một tin rồi ngủ tiếp', 'late', 'Tanaka có thể đang trên tàu. Nội quy công ty này yêu cầu gọi điện.', { notes: ['v-kekkin'] }),
      miss('*Đợi 9 giờ sếp tới rồi gọi cho chắc', 'late', 'Tới 9:00 mà không liên lạc là 無断: vắng không báo.', { notes: ['v-kekkin'] })]) }),
    late: scene('room', 1065, senpai, 'もしもし、グエンさん？　9時過ぎても連絡がないから、課長が心配してるよ。事故にでも遭ったんじゃないかって。', 'A lô, Nguyễn à? Quá 9 giờ mà không thấy liên lạc nên sếp lo lắm. Sợ bạn gặp tai nạn gì.', { next: 'call' }),
    call: scene('room', 1065, senpai, 'はい、さくら商事、営業二課の田中です。', 'Vâng, Tanaka phòng kinh doanh 2, Sakura Shoji nghe đây ạ.', order('Báo nghỉ ốm.', 'おはようございます、グエンです。/昨夜から38度6分の熱がありまして、/本日はお休みをいただけますでしょうか。/午後の山本工業様の件だけ、/どなたかにお願いしたいのですが', [],
      good('*Tình trạng, xin nghỉ, bàn giao việc gấp', 'howlong', 'Không cần kể bệnh dài. Điều đồng nghiệp cần biết: nghỉ hôm nay, việc nào không thể bỏ.', { completes: ['sick'], notes: ['p-oyasumi'] }),
      miss('*Nói loạn vì sốt', 'howlong', 'Tên → tình trạng → xin nghỉ → việc cần nhờ.', { notes: ['p-oyasumi'] }))),
    howlong: scene('room', 1065, senpai, '分かった、山本工業は私が行く。課長にも伝えとくね。うちは3日以上続けて休むときだけ診断書が要るから、今日は病院の領収書だけ取っておいて。まずは寝て。', 'Hiểu rồi, Yamamoto Kogyo để tôi đi. Tôi sẽ báo sếp luôn. Công ty mình chỉ khi nghỉ liền từ 3 ngày trở lên mới cần giấy chẩn đoán, nên hôm nay chỉ cần giữ hóa đơn bệnh viện. Ngủ đi đã.', { narr: 'Hôm sau bạn vẫn còn sốt, nghỉ tiếp. Ngày thứ ba thì khỏe.', ...ask('Bạn có phải nộp 診断書 không?', [], [
      good('*Không, vì chỉ nghỉ liền hai ngày', 'furikae', '3日以上 = từ ba ngày trở lên. Giấy này tốn tiền, nên hỏi trước có cần không. Mỗi công ty một quy định.', { notes: ['v-shindansho'] }),
      miss('*Có, nghỉ ốm ngày nào cũng phải nộp', 'furikae', '3日以上続けて休むときだけ: chỉ khi nghỉ liền từ 3 ngày.', { notes: ['v-shindansho'] }),
      miss('*Có, vì đã nghỉ quá một ngày', 'furikae', 'Mốc là ba ngày, bạn nghỉ hai ngày.', { notes: ['v-shindansho'] })]) }),
    furikae: scene('jinji', 645, hr, 'お休みされた2日間ですが、出社した日のうちに申請すれば、有給に振り替えられます。そうしないと欠勤扱いで、その分お給料が減ります。ただ、7月にも休む予定があるなら、残りの日数も考えてくださいね。', 'Hai ngày bạn nghỉ, nếu làm đơn ngay trong ngày đi làm lại thì đổi sang phép có lương được. Không thì tính là vắng, lương bị giảm phần đó. Nhưng nếu tháng 7 cũng định nghỉ thì nhớ tính cả số ngày còn lại nhé.', { narr: 'Kế hoạch: bay thứ Năm 15/7, cưới 17/7, đi làm lại thứ Năm 22/7. Thứ Hai 19/7 là ngày lễ 海の日. Cuối tuần công ty nghỉ.', ...form('Tính ngày phép.', [['病気で使う有給', '2日/3日/0日', 0], ['7月に必要な有給', '4日/5日/7日', 0], ['そのあとの残り', '4日/3日/2日', 0]], [],
      good('*Khớp từng ngày', 'ask', '15, 16, 20, 21 là bốn ngày làm việc; 17–18 cuối tuần, 19 là lễ. 10 − 2 − 4 = 4.', { completes: ['count'], notes: ['v-furikae', 'l-yukyu'] }),
      miss('*Tính lệch', 'ask', 'Chỉ tính ngày phải đi làm: 15, 16, 20, 21. Vậy 10 − 2 − 4 = 4 ngày còn lại.', { notes: ['v-furikae', 'l-yukyu'] })) }),
    ask: scene('office', 625, '', '', '', { narr: 'Còn hơn một tháng nữa mới tới 15/7. Sếp đang rảnh.', ...cloze('Mở lời xin nghỉ.', '課長、今よろしいでしょうか。妹の結婚式に出席するため、7月15日から21日まで＿＿、ご相談に参りました。', [], [
      good('有給を取得したく', 'boss', '〜したく、ご相談に参りました: nêu rõ ý định mà vẫn mềm. 取得する = lấy phép.', { notes: ['p-shutoku'] }),
      miss('有給を差し上げたく', 'boss', '差し上げる = biếu. Bạn lấy phép chứ không biếu ai.', { notes: ['p-shutoku'] }),
      miss('有給を取らせたく', 'boss', '取らせる = cho người khác lấy. Câu này là của sếp nói.', { notes: ['p-shutoku'] })]) }),
    boss: scene('office', 625, kacho, 'うーん、7月の後半かあ。棚卸しもあるし、みんな忙しい時期なんだよな。だいたい、うちの課で一週間まとめて休んだ人なんて、今まで一人もいないし…。', 'Ừm, nửa sau tháng 7 à. Có kiểm kê kho, đang lúc ai cũng bận. Mà nói chung, phòng mình từ trước tới giờ chưa có ai nghỉ liền cả tuần...', { narr: 'Sếp chưa nói "không". Câu bỏ lửng đang chờ bạn tự rút.', ...ask('Bạn đáp thế nào?', [], [
      good('お忙しい時期に申し訳ありません。棚卸しの準備は14日までに終わらせ、担当先は田中さんに引き継ぎます。引き継ぎ表も作ってまいりました。', 'reason', 'Không cãi, không rút. Gỡ đúng nỗi lo của sếp: việc ai làm. Tới xin mà đã có sẵn bảng bàn giao.', { notes: ['p-hikitsugihyo'] }),
      odd('有給は労働者の権利ですから、理由も許可も要らないはずです。', 'reason', 'Về luật thì gần đúng, nhưng mở đầu bằng luật là đóng cửa nói chuyện. Để dành cho lúc cần.', { notes: ['p-hikitsugihyo'] }),
      miss('そうですよね。では、今回は諦めます。', 'reason', 'Sếp mới chỉ than. Em gái bạn chỉ cưới một lần.', { notes: ['p-hikitsugihyo'] })]) }),
    reason: scene('office', 625, kacho, '準備がいいな…。ただ、私の一存で前例を作るのもなあ。みんなが同じことを言い出したら困るだろう。結婚式なら、土日だけで帰ってこられないのか。', 'Chuẩn bị kỹ đấy... Nhưng tự tôi tạo tiền lệ thì cũng hơi... Ai cũng đòi vậy thì gay. Đám cưới thì về trong hai ngày cuối tuần không được à?', ask('Bạn làm gì tiếp?', [], [
      good('式の前日に両家の顔合わせがあり、長女の私は外せません。難しければ、日程をどう調整できるか、人事にも相談させてください。', 'togo', 'Nêu lý do thật, vẫn để ngỏ đối thoại, và báo trước sẽ hỏi nhân sự. Không ai bị bất ngờ.', { notes: ['p-hazusenai'] }),
      odd('分かりました。では、人事に言います。', 'togo', 'Đi hỏi nhân sự là đúng, nhưng nói cụt thế này nghe như dọa.', { notes: ['p-hazusenai'] }),
      miss('では、病気ということにして、その週は休みます。', 'togo', 'Nói dối là mất thế. Đang có quyền đàng hoàng lại tự biến thành người sai.', { notes: ['p-hazusenai'] })])),
    togo: scene('office', 1100, '', '', '', walk('Đi hỏi phòng nhân sự.', { jinji: 'law' }, { blocked: { card: 'Chưa tới giờ về.', mydesk: 'Hỏi cho rõ đã rồi hãy làm tiếp.' } })),
    law: scene('jinji', 645, hr, '前例がないとか、忙しいというだけでは、お断りする理由になりません。会社ができるのは、代わりの人がどうしても見つからないなど、事業の正常な運営を妨げる場合に、別の日に変えてもらうことだけなんです。', 'Chỉ vì chưa có tiền lệ, hay chỉ vì bận, thì không thành lý do từ chối được. Điều công ty làm được chỉ là: khi thực sự cản trở hoạt động bình thường, ví dụ không cách nào tìm được người thay, thì xin đổi sang ngày khác.', ask('Vậy công ty có quyền gì?', [], [
      good('*Trong trường hợp thật sự cản trở công việc thì được dời ngày, nhưng không được bác bỏ phép', 'handover', '時季変更権 là quyền ĐỔI ngày, không phải quyền từ chối. Bạn đã có người nhận bàn giao, nên lý do càng yếu.', { completes: ['law'], notes: ['v-jikihenko', 'l-jiki'] }),
      miss('*Cứ vào mùa bận là được quyền từ chối', 'handover', '忙しいというだけでは…なりません: chỉ bận thôi thì chưa đủ.', { notes: ['v-jikihenko', 'l-jiki'] }),
      miss('*Không có quyền gì cả, ngày nào cũng phải cho', 'handover', 'Vẫn có quyền dời ngày khi thật sự không vận hành được.', { notes: ['v-jikihenko', 'l-jiki'] })])),
    handover: scene('office', 625, kacho, '人事から聞いたよ。悪かったな、つい昔の感覚で言ってしまって。引き継ぎ表も見た。これなら問題ない。妹さんによろしくな。…で、土産は課の人数分、頼むぞ。', 'Tôi nghe bên nhân sự rồi. Xin lỗi nhé, tôi lỡ nói theo nếp cũ. Bảng bàn giao tôi cũng xem rồi. Thế này thì không vấn đề gì. Cho tôi gửi lời tới em gái. ...Còn quà thì đủ phần cho cả phòng đấy nhé.', ask('Bạn đáp thế nào?', [], [
      good('ありがとうございます。ご迷惑をおかけしないよう、しっかり引き継いでまいります。お土産も、楽しみにしていてください。', 'overtime', 'Đã được đồng ý thì khép lại cho đẹp. Đừng nhắc ai đúng ai sai.', { completes: ['leave'], notes: ['p-hikitsuide'] }),
      odd('はい、最初からそうおっしゃっていただければ…。', 'overtime', 'Thắng rồi còn châm thêm một câu. Sếp vừa xin lỗi xong mà.', { completes: ['leave'], notes: ['p-hikitsuide'] }),
      miss('いえ、お土産は法律上の義務ではありません。', 'overtime', 'Đúng luật tuyệt đối, và không ai cười.', { completes: ['leave'], notes: ['p-hikitsuide'] })])),
    overtime: scene('office', 1825, senpai, '月末だから、今日も遅くなりそうだね。あ、18時になったら、先にタイムカード押してきて。残業が多いと{上|うえ}がうるさいから、みんな押してから続きをやってるの。', 'Cuối tháng nên hôm nay chắc lại muộn. À, tới 18 giờ thì đi bấm thẻ trước đi. Làm thêm nhiều là cấp trên kêu, nên ai cũng bấm rồi mới làm tiếp.', { narr: 'Tanaka nói tự nhiên, như chỉ chỗ lấy cà phê.', ...ask('Bạn làm gì?', [], [
      good('すみません、実際に終わった時刻で押させてください。あとで、皆さんの分も含めて課長に相談しませんか。', 'slip', 'Bấm thẻ rồi làm tiếp là サービス残業: giờ làm bị xóa khỏi sổ. Từ chối phần mình mà không quay lưng với Tanaka.', { notes: ['v-service'] }),
      odd('*Bấm thẻ lúc 18:00 rồi về luôn, bỏ việc lại', 'slip', 'Không làm không công, nhưng việc dở dang mà không nói với ai thì mai cả nhóm lãnh.', { notes: ['v-service'] }),
      miss('*Bấm thẻ lúc 18:00 rồi làm tiếp tới 21:00', 'slip', 'Trên giấy tờ, ba tiếng đó không tồn tại. Ốm vì làm quá sức cũng khó chứng minh.', { notes: ['v-service'] })]) }),
    slip: scene('office', 1205, '', '', '', { narr: 'Phiếu lương nhận ngày 25/6, tính cho giờ làm tháng 5: 「固定残業手当 20時間分 37,500円」, không có dòng nào khác. Nhưng sổ tay của bạn, ghi từng ngày, cộng lại tháng 5 là 32 giờ làm thêm.', ...form('Tính phần còn thiếu.', [['超えた時間', '12時間/32時間/20時間', 0], ['1時間当たりの残業代', '1,875円/1,500円/2,400円', 0], ['足りない金額', '22,500円/60,000円/18,000円', 0]], [],
      good('*Ra đúng con số', 'claim', '37.500 ÷ 20 = 1.875 yên một giờ. Vượt 32 − 20 = 12 giờ. 1.875 × 12 = 22.500 yên.', { notes: ['v-meisai'] }),
      miss('*Nhầm phép tính', 'claim', 'Chỉ đòi phần vượt 20 giờ: 12 giờ × 1.875 yên = 22.500 yên.', { notes: ['v-meisai'] })) }),
    claim: scene('jinji', 645, hr, '20時間を超えた分ですか。…タイムカードでは、残業は19時間になっていますね。実際はもっとあった、ということでしょうか。', 'Phần vượt 20 giờ ạ? ...Theo thẻ chấm công thì làm thêm là 19 giờ. Ý bạn là thực tế nhiều hơn?', { narr: 'Hồi tháng 5, chưa hiểu chuyện, bạn cũng từng bấm thẻ sớm theo mọi người.', ...ask('Bạn trình bày thế nào?', [], [
      good('はい。打刻後も業務を続けておりました。日々の終業時刻の記録と、その時刻に送ったメールがこちらです。ご確認いただけますか。', 'result', 'Sự việc, bằng chứng, rồi nhờ kiểm tra. Mail có giờ gửi là thứ rất khó bác.', { completes: ['pay'], notes: ['p-dakoku'] }),
      odd('みんなやっていることなので、田中さんに聞いてください。', 'result', 'Đẩy Tanaka ra trước. Nói về phần của mình với giấy tờ của mình thì chắc hơn.', { notes: ['p-dakoku'] }),
      miss('タイムカードを押したのは私なので、仕方がないですね。', 'nudge', 'Giờ làm được tính theo thực tế, không phải theo giờ bấm thẻ.', { notes: ['p-dakoku'] })]) }),
    nudge: scene('jinji', 645, hr, 'いえ、待ってください。会社の指示や暗黙の了解で働いた時間なら、打刻がどうであれ労働時間です。何か、実際の時刻が分かるものはありませんか。', 'Không, khoan đã. Nếu là thời gian làm theo chỉ thị hay ngầm hiểu của công ty thì bấm thẻ thế nào cũng vẫn là giờ làm. Bạn có gì cho biết giờ thực tế không?', { narr: 'Bạn đưa ra cuốn sổ tay và những mail gửi lúc chín giờ tối.', next: 'result' }),
    result: scene('jinji', 645, hr, '確認しました。差額は、来月の給与で精算します。課全体の打刻についても、こちらで調査に入ります。言いにくいことを、よく言ってくださいましたね。', 'Tôi đã xác nhận. Phần chênh lệch sẽ thanh toán trong kỳ lương tháng sau. Việc bấm thẻ của cả phòng, chúng tôi cũng sẽ vào kiểm tra. Chuyện khó nói mà bạn đã nói ra, cảm ơn bạn.', { narr: 'Nếu công ty không chịu nghe thì sao? Trên tường có một tờ thông tin.', ...ask('Nếu nhân sự làm ngơ, bước tiếp theo là gì?', [], [
      good('*Gọi đường dây tư vấn hoặc tới 労働基準監督署, mang theo hợp đồng, phiếu lương và ghi chép', 'fin', 'Báo với 労基署 là miễn phí. Có giấy tờ thì họ mới vào việc được.', { notes: ['v-rokisho', 'l-hotline'] }),
      miss('*Tới đồn cảnh sát gần nhất trình báo', 'fin', 'Tiền lương, giờ làm là việc của 労働基準監督署.', { notes: ['v-rokisho', 'l-hotline'] }),
      miss('*Nghỉ làm không báo cho tới khi công ty trả tiền', 'fin', 'Vắng không báo chỉ làm yếu phần đúng của mình.', { notes: ['v-rokisho', 'l-hotline'] })]) }),
    fin: scene('office', 1825, senpai, '結婚式の写真、見せて見せて！　…実は私も、来月、有給申請したんだ。5日連続で。', 'Cho xem ảnh cưới đi, cho xem đi! ...Thật ra tháng sau tôi cũng nộp đơn nghỉ phép rồi. Năm ngày liền.', { narr: 'Thứ Năm, 22/7. Hộp kẹo dừa đi một vòng quanh phòng. Đồng hồ chỉ 18:00, và có ba người đứng dậy ra về.', end: true }),
  },
  notes: {
    'v-kekkin': vocab('欠勤／無断欠勤', 'Nghỉ làm / nghỉ không báo. Cách báo nghỉ theo 就業規則 của từng công ty.'),
    'p-oyasumi': phrase('本日はお休みをいただけますでしょうか', 'Xin nghỉ hôm nay. Kèm một câu bàn giao việc gấp.'),
    'v-shindansho': vocab('診断書／領収書', 'Giấy chẩn đoán của bác sĩ (mất phí) / hóa đơn. Khi nào cần nộp là do công ty quy định.'),
    'v-furikae': vocab('有給に振り替える／欠勤扱い', 'Đổi ngày ốm sang phép có lương / tính là vắng, giảm lương. Có đổi được không tùy công ty.'),
    'l-yukyu': { ...life('Phép năm có lương', 'Làm liên tục 6 tháng và đi làm từ 80% số ngày là có 10 ngày 有給, sau đó tăng dần, tối đa 20 ngày một năm. Người làm thêm cũng có, theo số ngày làm.', 'https://www.check-roudou.mhlw.go.jp/qa/roudousya/yukyu/q1.html'), checkedAt: '2026-12-23' },
    'p-shutoku': phrase('有給を取得したく、ご相談に参りました', 'Xin phép dài ngày: nói sớm, nêu ngày cụ thể.'),
    'p-hikitsugihyo': phrase('担当先は田中さんに引き継ぎます', 'Gỡ nỗi lo "việc ai làm" trước khi sếp hỏi. 引き継ぎ表 = bảng bàn giao.'),
    'p-hazusenai': phrase('どうしても外せません', 'Việc không thể vắng mặt được.'),
    'v-jikihenko': vocab('時季変更権', 'Quyền của công ty xin dời ngày phép, chỉ khi việc nghỉ cản trở hoạt động bình thường.'),
    'l-jiki': { ...life('Bận không phải lý do từ chối phép', 'Chỉ nói "đang bận" thì công ty không dời được ngày 有給. Phải xét cụ thể: quy mô, có người thay không, nhiều người nghỉ cùng lúc không.', 'https://jsite.mhlw.go.jp/chiba-roudoukyoku/content/contents/002809224.pdf'), checkedAt: '2026-12-23' },
    'p-hikitsuide': phrase('しっかり引き継いでまいります', 'Tôi sẽ bàn giao chu đáo rồi mới đi.'),
    'v-service': vocab('サービス残業／打刻', 'Làm thêm không công (trái luật) / bấm giờ chấm công.'),
    'v-meisai': vocab('給与明細／差額', 'Phiếu lương / phần chênh lệch. Tự ghi giờ làm mỗi ngày để đối chiếu.'),
    'p-dakoku': phrase('打刻後も業務を続けておりました', 'Nêu sự việc kèm ghi chép và mail có giờ gửi.'),
    'v-rokisho': vocab('労働基準監督署（労基署）', 'Cơ quan giám sát lương, giờ làm, an toàn lao động.'),
    'l-hotline': { ...life('Tư vấn lao động bằng tiếng Việt', 'Ngoài giờ hành chính: 0120-531-406, miễn phí. Ban ngày: 0570-001-706 (tiếng Việt, mất cước). Ngày có tiếng Việt có thể đổi, xem trang trước khi gọi.', 'https://www.check-roudou.mhlw.go.jp/soudan/foreigner.html'), checkedAt: '2026-12-23' },
  },
});
