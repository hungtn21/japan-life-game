import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const sensei = '担任の先生', hokenshitsu = '養護教諭', yakuin = 'PTA役員', haha = '田村さん';
export default level({
  id: '34-gakko', chapter: 7, rate: 1.3, timer: 16, title: 'Họp phụ huynh', titleJa: '小学校の個人面談',
  intro: 'Bé An đã vào lớp 2. Trong cặp con là một xấp giấy của trường. Tháng sau có buổi gặp riêng cô chủ nhiệm. Bé vừa được chẩn đoán dị ứng trứng tháng trước.',
  missions: [main('mendan', 'Hiểu đúng điều cô giáo thật sự muốn nói'), main('arerugi', 'Lo được suất ăn an toàn cho con'), side('tayori', 'Đọc đúng thư nhà trường'), side('owabi', 'Xin lỗi gia đình bạn của con'), side('pta', 'Trả lời khéo chuyện PTA')],
  places: {
    room: { theme: 'room', width: 2000, props: [prop('window', 480), prop('table', 860, '', { id: 'tayori', label: 'Thư của trường' }), prop('phone', 1260, '', { id: 'phone', label: 'Điện thoại' }), prop('door', 1640, '', { id: 'door', label: 'Cửa ra vào' })] },
    class: { theme: 'corridor', width: 2200, props: [prop('board', 520, '2年1組', { c: '#1c8c78', w: 220 }), prop('desk', 1080, '', { c: '#a07a5c' }), prop('window', 700), prop('shelf', 1520, '学級文庫', { c: '#a07a5c' }), prop('door', 1980, '廊下')], npcs: [npc(sensei, 'suitF', 960)] },
    hoken: { theme: 'clinic', width: 2100, props: [prop('bed', 420, '', { c: '#6cc0b8' }), prop('desk', 1000, '', { c: '#6cc0b8' }), prop('poster', 1290, '今週の\n給食', { id: 'kondate', label: 'Thực đơn tuần', c: '#e0a020' }), prop('plant', 1540), prop('door', 1800, '出口', { id: 'exit', label: 'Cửa ra' })], npcs: [npc(hokenshitsu, 'nurse', 850, { id: 'hs', label: 'Cô phụ trách y tế' })] },
    gate: { theme: 'street', width: 2100, props: [prop('building', 480, '小学校', { c: '#c9b38f', w: 460 }), prop('tree', 860), prop('tree', 1500), prop('lamp', 1720)], npcs: [npc(yakuin, 'neighbor', 1180)] },
  },
  signs: {
    tayori: { title: 'Thư về buổi gặp riêng', ja: '個人面談のお知らせ\n期間：12月8日(火)〜11日(金)\n希望調査票は 11月27日(金)までに担任へ\n当日は上履きをご持参ください', narr: 'Phiếu chọn ngày nộp cho cô chủ nhiệm trước 27/11. Hôm đó nhớ mang giày đi trong nhà.', notes: ['v-tayori'] },
    kondate: { title: 'Thực đơn tuần', ja: '月曜：カレーライス\n火曜：親子丼\n水曜：焼き魚\n木曜：かきたま汁\n金曜：肉じゃが', narr: 'Món nào có trứng? 親子丼 là cơm gà với trứng, かきたま汁 là canh trứng.', notes: ['v-kondate'] },
  },
  start: 'home',
  scenes: {
    home: scene('room', 600, '', '', '', walk('Đọc thư của trường trên bàn, rồi ra cửa.', { door: 'chosa' }, { blocked: { phone: 'Chưa có ai để gọi. Đọc thư đã.' } })),
    chosa: scene('room', 1500, '', '', '', { narr: 'Bạn dừng ở cửa, ghi nhanh vào lịch.', ...form('Ghi theo thư.', [['調査票の締め切り', '11月27日/12月8日/12月11日', 0], ['提出先', '担任/職員室/PTA', 0], ['当日の持ち物', '上履き/印鑑/体操服', 0]], [],
      good('*Ghi đúng', 'genki', 'Trong thư có hai mốc: hạn nộp phiếu và kỳ gặp mặt. Lỡ hạn phiếu thì trường xếp giờ hộ bạn.', { completes: ['tayori'], notes: ['v-tayori'] }), miss('*Ghi nhầm', 'genki', '27/11 là hạn nộp phiếu cho cô. 8 đến 11/12 là kỳ gặp mặt. Mang 上履き.', { notes: ['v-tayori'] })) }),
    genki: scene('class', 825, sensei, 'アンさんは、本当に元気がよくて、クラスのムードメーカーなんです。休み時間はもちろん、授業中も、気になることがあると、すぐ体が動くといいますか…。', 'Bé An thật sự rất năng nổ, là người khuấy động không khí của lớp. Giờ ra chơi thì khỏi nói, trong giờ học cũng vậy, có gì tò mò là người đã động đậy ngay rồi, nói thế nào nhỉ...', { narr: 'Ngày 9/12, lớp 2-1. Bạn đã thay giày đi trong nhà.', ...ask('Bạn đáp thế nào?', [], [
      good('授業中に席を立ってしまうことがある、ということでしょうか。', 'wasure', 'Khen trước, ý chính nằm ở câu bỏ lửng. Hỏi thẳng mà nhẹ nhàng thì cô mới dám nói rõ.', { completes: ['mendan'], notes: ['p-genki'] }),
      odd('ありがとうございます。元気なのが取り柄です。', 'wasure', 'Bạn vừa nhận một lời khen vốn không hẳn là lời khen.', { notes: ['p-genki'] }),
      miss('先生の授業が退屈なのかもしれませんね。', 'wasure', 'Có thể bạn chỉ đùa, nhưng nghe như đổ lỗi cho cô.', { notes: ['p-genki'] })]) }),
    wasure: scene('class', 825, sensei, 'ええ、最近少し増えていまして。声をかければ戻れるので、大きな問題ではないんです。ただ、忘れ物もたまにありますので、寝る前に、おうちの方と一緒に時間割を見ていただけると。', 'Vâng, gần đây hơi nhiều lên. Nhắc thì bé về chỗ nên cũng không phải vấn đề lớn. Chỉ là thỉnh thoảng bé quên đồ, nên trước khi ngủ nếu gia đình cùng bé xem thời khóa biểu thì...', cloze('Đáp lại cô.', '家でもよく＿＿、寝る前に一緒に準備するようにします。', [], [
      good('言い聞かせて', 'mondai', '言い聞かせる = khuyên bảo cho con hiểu. Rồi nêu việc mình sẽ làm: câu trả lời cô giáo chờ.', { notes: ['p-iikikase'] }), miss('言い張って', 'mondai', '言い張る = khăng khăng cãi.', { notes: ['p-iikikase'] }), miss('言い逃れて', 'mondai', '言い逃れる = chống chế cho qua.', { notes: ['p-iikikase'] })])),
    mondai: scene('class', 825, sensei, 'それから、ちょっとお伝えしづらいのですが、先週、田村さんとボールの取り合いになりまして。アンさんの手が当たって、田村さんが少し口を切ったんです。その場で謝って、二人は仲直りしています。', 'Còn chuyện này hơi khó nói, tuần trước bé giành bóng với bé Tamura. Tay An va vào nên Tamura bị rách môi một chút. Ngay lúc đó bé đã xin lỗi và hai bé làm lành rồi.', ask('Bạn phản ứng thế nào?', [], [
      good('申し訳ありません。田村さんのお怪我の具合はいかがですか。ご家庭にもお詫びしたいのですが。', 'renraku', 'Hỏi vết thương trước, xin lỗi gia đình sau. Trẻ đã làm lành, nhưng người lớn cũng cần một lời.', { completes: ['mendan'], notes: ['p-oshirase'] }),
      odd('仲直りしたなら、よかったです。', 'renraku', 'Cô đã rào お伝えしづらい, tức là chuyện không nhỏ. Dừng ở đây nghe vô tâm.', { notes: ['p-oshirase'] }),
      miss('どちらが先に手を出したんですか。', 'renraku', 'Muốn biết rõ thì chính đáng, nhưng hỏi câu này đầu tiên nghe như đang tìm cớ.', { notes: ['p-oshirase'] })])),
    renraku: scene('class', 825, sensei, '今は跡も残っていませんので、ご安心ください。連絡先は私からはお教えできないのですが、田村さんに伺って、よろしければおつなぎします。お子さんのことは、しばらく様子を見ましょうか。', 'Giờ không còn dấu vết gì, anh/chị yên tâm. Số liên lạc thì tôi không cho được, nhưng để tôi hỏi nhà Tamura, nếu họ đồng ý tôi sẽ kết nối. Còn chuyện của bé, ta cứ theo dõi một thời gian nhé.', ask('"様子を見ましょう" hơi mơ hồ.', [], [
      good('では、冬休み明けにもう一度、様子を伺ってもよろしいでしょうか。', 'owabi', 'Đặt một mốc cụ thể, để "theo dõi" không thành "bỏ quên".', { notes: ['p-yousu'] }),
      odd('はい、お任せします。', 'owabi', 'Lịch sự, nhưng không ai biết khi nào nhìn lại chuyện này.', { notes: ['p-yousu'] }),
      miss('それより、田村さんの電話番号を今教えてください。', 'owabi', '私からはお教えできない: cô không được phép cho. Ép thêm chỉ làm cô khó xử.', { notes: ['p-yousu'] })])),
    owabi: scene('room', 1130, haha, 'はい、田村です。先生から伺っています。わざわざすみません、お電話いただいてしまって。うちの子も、もうけろっとしていますから。', 'Vâng, Tamura đây ạ. Tôi có nghe cô giáo nói. Ngại quá, để anh/chị phải gọi. Con tôi cũng tỉnh bơ rồi ấy mà.', { narr: 'Tối hôm sau, nhà Tamura đồng ý nhận điện thoại.', ...order('Nói lời xin lỗi.', '先日は/うちの子が/お怪我をさせてしまい、/本当に/申し訳ありませんでした', [],
      good('*Trọn vẹn, chân thành', 'otagai', '〜させてしまい: nhận phần lỗi về mình. Dù bên kia bảo không sao, câu này vẫn cần nói trọn.', { completes: ['owabi'], notes: ['p-saseteshimai'] }), miss('*Lộn xộn', 'otagai', '先日は → うちの子が → お怪我をさせてしまい → 申し訳ありませんでした.', { notes: ['p-saseteshimai'] })) }),
    otagai: scene('room', 1130, haha, 'いえいえ、子ども同士のことですから、お互い様ですよ。それより、アンちゃんとまた遊びたいって、毎日言っているんです。今度、うちにも遊びに来てくださいね。', 'Không sao, chuyện trẻ con với nhau, ai cũng có lúc mà. Với lại ngày nào con tôi cũng đòi chơi với An tiếp. Bữa nào bé sang nhà chơi nhé.', ask('Bạn đáp thế nào?', [], [
      good('ありがとうございます。そう言っていただけると、救われます。これからも仲良くしてやってください。', 'hoken', 'お互い様 là lời tha thứ. Nhận lấy, cảm ơn, không xin lỗi tới lần thứ năm.', { notes: ['p-otagai'] }),
      odd('では、明日の三時に伺います。', 'hoken', '今度…来てください thường là lời xã giao. Chờ họ hẹn ngày cụ thể.', { notes: ['p-otagai'] }),
      miss('お互い様なら、田村さんも謝ってください。', 'hoken', 'お互い様 là họ rộng lòng, không phải nhận lỗi một nửa.', { notes: ['p-otagai'] })])),
    hoken: scene('hoken', 715, hokenshitsu, '卵アレルギーとのことですね。口頭で伺っただけでは、給食での対応ができないんです。学校生活管理指導表という用紙を、主治医の先生に書いていただいてから、栄養士も交えて面談、という流れになります。', 'Bé dị ứng trứng đúng không ạ. Chỉ nghe nói miệng thì trường không thể điều chỉnh suất ăn được. Quy trình là nhờ bác sĩ điều trị điền tờ "bảng hướng dẫn quản lý sinh hoạt ở trường", rồi họp có cả chuyên viên dinh dưỡng.', { narr: 'Hôm sau, phòng y tế của trường.', ...ask('Việc đầu tiên cần làm?', [], [
      good('*Mang tờ mẫu tới bác sĩ của bé để điền', 'soremade', '主治医 = bác sĩ đang theo dõi bé. Phải có tờ này thì mới tới bước họp.', { notes: ['l-kyushoku', 'v-shujii'] }),
      miss('*Tự điền tờ mẫu vì mình biết rõ con nhất', 'soremade', '主治医の先生に書いていただいて: bác sĩ điền, không phải phụ huynh.', { notes: ['l-kyushoku', 'v-shujii'] }),
      odd('*Họp với chuyên viên dinh dưỡng trước', 'soremade', '書いていただいてから: điền xong rồi mới họp.', { notes: ['l-kyushoku', 'v-shujii'] })]) }),
    soremade: scene('hoken', 715, hokenshitsu, '書類が揃うまでの間は、申し訳ないのですが、卵の出る日だけ、お弁当をお持ちいただけますか。献立はあちらに貼ってありますので、ご覧になってからお帰りください。', 'Trong lúc chờ đủ giấy tờ, xin lỗi anh/chị, những ngày có món trứng thì mang cơm hộp cho bé được không ạ? Thực đơn dán đằng kia, anh/chị xem rồi hẵng về nhé.', { next: 'miru' }),
    miru: scene('hoken', 1000, '', '', '', walk('Xem thực đơn tuần, rồi ra cửa.', { exit: 'obento' })),
    obento: scene('hoken', 1640, '', '', '', { narr: 'Bạn mở lịch trên điện thoại.', ...ask('Ngày nào phải mang cơm hộp?', [], [
      good('*Thứ Ba và thứ Năm', 'pta', '親子丼 có gà và trứng, かきたま汁 là canh trứng đánh. Tên món không ghi chữ 卵, phải biết.', { completes: ['arerugi'], notes: ['v-kondate'] }),
      miss('*Chỉ thứ Ba', 'pta', 'かきたま汁 ngày thứ Năm cũng có trứng.', { completes: ['arerugi'], notes: ['v-kondate'] }),
      miss('*Thứ Tư và thứ Sáu', 'pta', 'Đó là cá nướng và thịt hầm khoai. Trứng nằm ở thứ Ba và thứ Năm.', { completes: ['arerugi'], notes: ['v-kondate'] })]) }),
    pta: scene('gate', 1045, yakuin, 'アンちゃんのお宅ですよね。PTAのことなんですけど、任意ではあるんですが、皆さん一応入ってくださっていて…。お仕事も、一人一つだけ、本当に簡単なものですので。', 'Nhà bé An phải không ạ? Về chuyện PTA, thì cũng là tự nguyện thôi, nhưng mọi người ai cũng tham gia cả... Việc thì mỗi người chỉ một việc, đơn giản lắm ạ.', { narr: 'Cổng trường. Bạn đi làm từ thứ Hai tới thứ Sáu, nhưng tối thì có thời gian.', ...ask('Bạn đáp thế nào?', [], [
      good('平日の集まりは難しいのですが、広報など、家でできる係があればお手伝いします。', 'kakari', 'Nói rõ điều không làm được, rồi đưa ra điều làm được.', { completes: ['pta'], notes: ['l-pta', 'p-heijitsu'] }),
      good('申し訳ないのですが、今年度は仕事の都合で、入会は見送らせてください。', 'fin', 'Từ chối hẳn cũng hoàn toàn được, vì 任意. 見送る = để lần khác.', { completes: ['pta'], notes: ['l-pta', 'p-heijitsu'] }),
      odd('皆さんが入っているなら、入らないといけませんね。', 'kakari', '任意 là tự nguyện. Vào vì muốn thì tốt, vào vì tưởng bắt buộc thì không.', { notes: ['l-pta', 'p-heijitsu'] }),
      miss('任意なら入りません。さようなら。', 'fin', 'Đúng quyền của bạn, nhưng ngày nào cũng gặp nhau ở cổng trường.', { notes: ['l-pta', 'p-heijitsu'] })]) }),
    kakari: scene('gate', 1045, yakuin, '助かります。では、広報係でお名前を入れておきますね。会合は年に三回ですが、オンラインでも結構です。原稿だけ、二月の十日までに送っていただければ。', 'Tốt quá. Vậy tôi ghi tên anh/chị vào ban bản tin nhé. Mỗi năm họp ba lần nhưng tham gia trực tuyến cũng được. Chỉ cần gửi bài trước ngày 10/2 là được ạ.', ask('Việc bắt buộc là gì?', [], [
      good('*Gửi bài trước 10/2', 'fin', '〜だけ…いただければ = chỉ cần bấy nhiêu là đủ.', { notes: ['v-kouhou'] }),
      miss('*Tới trường họp ba lần một năm', 'fin', 'オンラインでも結構です: họp trực tuyến cũng được.', { notes: ['v-kouhou'] }),
      miss('*Gửi bài vào ngày 20/2', 'fin', '十日 là ngày 10, đọc là とおか. Ngày 20 là 二十日 (はつか).', { notes: ['v-kouhou'] })])),
    fin: scene('room', 860, '', '', '', { narr: 'Tối đó, An tự xếp cặp theo thời khóa biểu, miệng lẩm nhẩm từng môn. Cuối danh sách, bé viết thêm: "xin lỗi Tamura lần nữa".', end: true }),
  },
  notes: {
    'v-tayori': vocab('希望調査票／上履き／持参', 'Phiếu hỏi nguyện vọng / giày đi trong nhà / mang theo.'),
    'p-genki': phrase('元気がいい／活発／マイペース', 'Lời khen của giáo viên có khi là nhắc khéo: hiếu động / khó ngồi yên / hay chậm hơn lớp.'),
    'p-iikikase': phrase('家でもよく言い聞かせます', 'Ở nhà tôi cũng sẽ dạy bảo cháu. Nói kèm việc cụ thể sẽ làm.'),
    'p-oshirase': phrase('お伝えしづらいのですが', 'Chuyện này hơi khó nói. Nghe câu này thì chú ý vế sau.'),
    'p-yousu': phrase('しばらく様子を見ましょう', 'Cứ theo dõi đã. Nên hẹn luôn một mốc để nhìn lại.'),
    'p-saseteshimai': phrase('お怪我をさせてしまい、申し訳ありません', 'Xin lỗi vì con mình làm bạn bị thương.'),
    'p-otagai': phrase('お互い様ですよ', 'Ai cũng có lúc như thế. Lời bỏ qua rất đẹp của người Nhật.'),
    'v-shujii': vocab('主治医／口頭／栄養士', 'Bác sĩ điều trị / bằng lời nói / chuyên viên dinh dưỡng.'),
    'v-kondate': vocab('献立／親子丼／かきたま汁', 'Thực đơn / cơm gà trứng / canh trứng. Trứng hay "trốn" trong tên món.'),
    'p-heijitsu': phrase('今回は見送らせてください', 'Từ chối nhẹ nhàng: xin phép bỏ qua lần này.'),
    'v-kouhou': vocab('広報係／原稿／会合', 'Ban bản tin / bản thảo / buổi họp.'),
    'l-kyushoku': { ...life('Dị ứng thực phẩm và suất ăn ở trường', 'Bộ Giáo dục có hướng dẫn chung cho các trường: dựa trên 学校生活管理指導表 do bác sĩ ghi, rồi họp với gia đình để quyết định cách xử lý. Chi tiết tùy địa phương, tùy bếp ăn.', 'https://www.mext.go.jp/a_menu/sports/syokuiku/1355536.htm'), checkedAt: '2026-12-23' },
    'l-pta': { ...life('PTA là tự nguyện', 'PTA là tổ chức riêng, không phải bộ phận của trường, vào hay ra là tùy mỗi người. Có nơi phát đơn hỏi ý, có nơi mặc định là tham gia, nên cứ hỏi lại nếu không rõ.', 'https://www.city.machida.tokyo.jp/bunka/syakai/pta-shien.files/dousurumachidanoPTA2024.pdf'), checkedAt: '2026-12-23' },
  },
});
