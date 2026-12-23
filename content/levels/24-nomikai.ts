import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const senpai = '田中さん', kacho = '中村課長', mori = '森さん', ten = '店員';
export default level({
  id: '24-nomikai', chapter: 5, rate: 1.25, timer: 22, title: 'Tiệc chào mừng', titleJa: '歓迎会',
  intro: 'Tối thứ Sáu, phòng tổ chức 歓迎会 cho bạn ở quán nhậu gần ga. Bạn uống rượu là đỏ mặt, chóng mặt. Chuyến tàu cuối về nhà lúc 23:40.',
  missions: [main('decline', 'Từ chối rượu mà không mất vui'), main('home', 'Về nhà an toàn'), side('seat', 'Ngồi đúng chỗ'), side('bureiko', 'Không mắc bẫy 無礼講'), side('order', 'Gọi đồ uống đủ cho cả bàn'), side('thanks', 'Cảm ơn vào sáng thứ Hai')],
  spare: 3000, minMoney: 8000,
  places: {
    izakaya: { theme: 'diner', width: 2500, props: [prop('door', 240, '入口'), prop('poster', 460, '本日貸切\n営業二課様', { c: '#b3392d', w: 150 }), prop('table', 780, '', { id: 'near', label: 'Chỗ cuối bàn, cạnh cửa' }), prop('table', 1560, '', { id: 'mid', label: 'Chỗ giữa, cạnh sếp' }), prop('window', 1240, 'night'), prop('counter', 2120, '厨房', { w: 360, c: '#b3392d' }), prop('clock', 1760)], npcs: [npc(senpai, 'suitF', 1000), npc(kacho, 'suit', 1330), npc(mori, 'student', 1800), npc(ten, 'chef', 2120, { behind: true })] },
    street: { theme: 'street', width: 2400, props: [prop('building', 360, '居酒屋', { c: '#b3392d', w: 340 }), prop('lamp', 700), prop('building', 1040, 'カラオケ', { c: '#7b6aa8', id: 'karaoke', label: 'Quán karaoke' }), prop('tree', 1400), prop('building', 2060, '駅', { c: '#7f93b8', id: 'eki', label: 'Nhà ga', w: 340 }), prop('lamp', 1700)], npcs: [npc(kacho, 'suit', 820), npc(mori, 'student', 1540)] },
    office: { theme: 'office', width: 2100, props: [prop('desk', 560, ''), prop('window', 860), prop('desk', 1400, '', { id: 'mydesk', label: 'Bàn của bạn' }), prop('plant', 1700), prop('clock', 1160)], npcs: [npc(kacho, 'suit', 780), npc(senpai, 'suitF', 1240)] },
  },
  start: 'fee',
  scenes: {
    fee: scene('izakaya', 870, senpai, 'あ、グエンさん、こっちこっち。会費は一人4500円なんだけど、主役からはいただかないことになってるから、お財布はしまっておいて。', 'A, Nguyễn, đây đây. Tiền góp là 4.500 yên một người, nhưng lệ là không thu của nhân vật chính, nên cất ví đi nhé.', ask('Bạn đáp thế nào?', [], [
      good('ありがとうございます。では、お言葉に甘えて、ごちそうになります。', 'seat', 'Nhân vật chính của 歓迎会 thường được miễn. お言葉に甘えて = tôi xin nhận lòng tốt ấy.', { notes: ['p-okotoba'] }),
      odd('いえ、それは困ります。どうしても払わせてください。', 'seat', 'Từ chối một lần là khiêm tốn, 困ります thì làm người đứng ra tổ chức khó xử.', { notes: ['p-okotoba'] }),
      miss('そうですか。では、次の飲み会も無料ですか。', 'seat', 'Chỉ hôm nay thôi, vì bạn là 主役.', { notes: ['p-okotoba'] })])),
    seat: scene('izakaya', 870, senpai, '新人だからって端っこに行かなくていいからね。今日ばかりは、課長の隣に座ってもらわないと、始まらないから。', 'Đừng vì là người mới mà ra ngồi mép nhé. Riêng hôm nay, bạn mà không ngồi cạnh sếp thì chưa bắt đầu được đâu.', ask('Ngồi vào đâu?', [], [
      good('*Ngồi chỗ giữa, cạnh sếp', 'drinks', '今日ばかりは = riêng hôm nay. Bình thường người mới ngồi gần cửa, nhưng hôm nay bạn là khách chính.', { spot: 'mid', completes: ['seat'], notes: ['v-shuyaku'] }),
      miss('*Ngồi cuối bàn, cạnh cửa', 'moved', 'Đúng lệ thường, sai với hôm nay. Tanaka vừa nói đừng ngồi mép mà.', { spot: 'near', notes: ['v-shuyaku'] })])),
    moved: scene('izakaya', 910, kacho, 'おいおい、主役がそんな所にいたら、みんなどっちを向いて乾杯すればいいんだ。ほら、ここ、ここ。', 'Này này, nhân vật chính ngồi chỗ đó thì mọi người quay về đâu mà cụng ly. Nào, đây, đây.', { next: 'drinks' }),
    drinks: scene('izakaya', 1935, senpai, '全部で8人ね。えっと、とりあえず生の人…5人か。あ、課長は明日健康診断だからウーロン茶に変更で、佐々木さんも車だからウーロン茶。森くんはハイボール。残りはグエンさんだけど、どうする？', 'Tất cả 8 người. Ờ, ai uống bia tươi trước nào... 5 người à. À, sếp mai khám sức khỏe nên đổi sang trà ô long, Sasaki lái xe nên cũng trà ô long. Mori thì highball. Còn lại Nguyễn, bạn uống gì?', { narr: 'Sếp lúc nãy có giơ tay gọi bia. Bạn chọn ウーロン茶 và ra quầy gọi hộ cả bàn.', ...form('Gọi đủ 8 phần.', [['生ビール', '4/5/3', 0], ['ウーロン茶', '3/2/4', 0], ['ハイボール', '1/2/0', 0]], [],
      good('*Đủ 8, không thừa không thiếu', 'toast', '5 bia trừ sếp còn 4. Trà: sếp + Sasaki + bạn = 3. Highball 1. Cộng lại 8.', { completes: ['order'], notes: ['v-toriaezu'] }),
      miss('*Thừa một cốc bia', 'toast', 'Sếp đã đổi từ bia sang trà, nên bia còn 4, trà là 3 kể cả bạn.', { notes: ['v-toriaezu'] })) }),
    toast: scene('izakaya', 1465, kacho, 'なんだ、グエンくん、ウーロン茶か。一杯くらい付き合ってくれよ。最初の一杯だけは、みんなビールって決まってるんだから。', 'Gì thế, Nguyễn uống ô long à. Uống với tôi một ly thôi chứ. Ly đầu thì lệ là ai cũng bia mà.', { narr: 'Sếp cười, không có ác ý. Chính sếp cũng đang cầm trà.', ...ask('Từ chối sao cho vẫn vui?', [], [
      good('すみません、体質的に受け付けなくて。その代わり、今日はとことんお付き合いしますので、これで乾杯させてください。', 'pour', '体質的に受け付けない: cơ địa không chịu được, không ai ép thêm. Vế sau giữ lại không khí.', { completes: ['decline'], notes: ['p-taishitsu', 'l-alhara'] }),
      odd('お酒は飲みません。ウーロン茶で結構です。', 'pour', 'Đúng ý nhưng cụt. Thêm lý do và một câu góp vui thì không ai thấy bị gạt đi.', { completes: ['decline'], notes: ['p-taishitsu', 'l-alhara'] }),
      miss('分かりました。では、一杯だけいただきます。', 'dizzy', 'Biết mình không uống được mà vẫn nể. Không ai có quyền ép, kể cả "chỉ một ly".', { notes: ['p-taishitsu', 'l-alhara'] })]) }),
    dizzy: scene('izakaya', 1465, senpai, 'ちょっと、顔真っ赤だよ。すみません、お水ください。…課長、飲めない人に勧めるのは、もうなしにしましょうよ。', 'Này, mặt đỏ bừng rồi. Cho xin cốc nước ạ. ...Sếp ơi, từ nay thôi mời người không uống được nhé.', { narr: 'Bốn ngụm bia. Tai bạn ù đi, tim đập nhanh. Mười lăm phút sau mới đỡ.', next: 'pour' }),
    pour: scene('izakaya', 1465, '', '', '', { narr: 'Cốc trà của sếp còn một phần ba. Bình trà ở ngay trước mặt bạn.', ...cloze('Mời sếp thêm trà.', '課長、グラスが空きそうですね。もう一杯、＿＿。', [], [
      good('いかがですか', 'bureiko', 'Hỏi trước rồi mới rót. Không rót khi người ta chưa muốn, ở đâu cũng dễ chịu.', { notes: ['p-ikaga'] }),
      miss('飲みたいですか', 'bureiko', 'Hỏi thẳng ý muốn 〜たいですか với người trên là thất lễ.', { notes: ['p-ikaga'] }),
      miss('飲ませましょうか', 'bureiko', '飲ませる = cho uống, bắt uống. Nghe như chăm trẻ hoặc ép rượu.', { notes: ['p-ikaga'] })]) }),
    bureiko: scene('izakaya', 1465, kacho, '今日は無礼講だ。仕事のことでも、私のことでも、日ごろ言いにくいことがあったら、遠慮なく言ってくれ。グエンくん、二か月いて、どうだ。', 'Hôm nay không phân trên dưới. Chuyện công việc hay chuyện về tôi, bình thường có gì khó nói thì cứ nói, đừng ngại. Nguyễn này, ở đây hai tháng rồi, thấy sao?', ask('Bạn nói gì?', [], [
      good('では一つだけ。課長の指示はいつも的確なんですが、早くてメモが追いつかないので、最後に一言まとめていただけると助かります。', 'story', 'Khen thật, nêu một điều nhỏ, kèm cách giải quyết. 無礼講 là thoải mái hơn, không phải hết phép tắc.', { completes: ['bureiko'], notes: ['v-bureiko'] }),
      odd('いえいえ、何もありません。すべて完璧です。', 'story', 'An toàn, nhưng ai cũng biết là không thật. Người ta đã mở lời thì góp một ý nhẹ.', { completes: ['bureiko'], notes: ['v-bureiko'] }),
      miss('正直に言うと、課長は話が長いし、機嫌で態度が変わりますよね。', 'silence', 'Có thể đúng cả, nhưng trước mặt cả phòng thì không. Thứ Hai vẫn gặp nhau.', { notes: ['v-bureiko'] })])),
    silence: scene('izakaya', 1465, senpai, 'ちょっ…あ、ほら、焼き鳥来たよ！　グエンさん、面白いこと言うなあ。はい、皆さん、熱いうちに食べましょう、食べましょう。', 'Khoan... à, kìa, gà nướng ra rồi! Nguyễn nói đùa vui ghê. Nào, mọi người ăn đi lúc còn nóng, ăn đi.', { narr: 'Bàn tiệc lặng đi hai giây. Tanaka vừa cứu bạn.', next: 'story' }),
    story: scene('izakaya', 1665, mori, 'ここだけの話だけど、俺、来年の春で辞めようと思っててさ。まだ課長には言ってないんだ。まあ、酒の席の話ってことで。', 'Chuyện này chỉ nói ở đây thôi nhé, tớ định mùa xuân sang năm nghỉ. Vẫn chưa nói với sếp. Thôi, coi như chuyện trên bàn nhậu.', ask('Bạn đáp thế nào?', [], [
      good('そうだったんですね。もちろん、誰にも言いません。何かあったら、話くらいは聞きますよ。', 'shime', 'ここだけの話 = giữ kín giúp. Nghe, giữ, và không hỏi dồn.', { notes: ['p-kokodake'] }),
      odd('早く課長に言ったほうがいいですよ。私から伝えましょうか。', 'shime', 'Có ý giúp, nhưng việc báo nghỉ phải do chính người đó nói, vào lúc người đó chọn.', { notes: ['p-kokodake'] }),
      miss('えっ、森さん、辞めるんですか！', 'shime', 'Hét lên giữa quán thì hết là chuyện riêng.', { notes: ['p-kokodake'] })])),
    shime: scene('izakaya', 1465, senpai, '宴もたけなわではございますが、お店のお時間もありますので、この辺りで中締めとさせていただきます。では課長、一本締めをお願いします。', 'Tiệc đang vui nhưng quán cũng có giờ, nên chúng tôi xin tạm khép lại ở đây. Mời sếp bắt nhịp 一本締め ạ.', { narr: 'Cả bàn đứng dậy, dang hai tay ra.', ...ask('Chuyện gì sắp xảy ra?', [], [
      good('*Tiệc sắp tan: đứng dậy, vỗ tay theo nhịp của sếp rồi thu dọn đồ', 'niji', '宴もたけなわ nghe như "đang cao trào", nhưng gần như luôn là câu báo sắp kết thúc.', { notes: ['v-takenawa'] }),
      miss('*Tiệc sang phần hay nhất: gọi thêm một lượt đồ uống', 'niji', '中締めとさせていただきます = xin khép lại. Gọi thêm lúc này thì quán cũng khổ.', { notes: ['v-takenawa'] }),
      miss('*Từng người lần lượt lên phát biểu một câu', 'niji', '一本締め là vỗ tay cùng nhau, không phải phát biểu.', { notes: ['v-takenawa'] })]) }),
    niji: scene('street', 690, kacho, 'いやあ、楽しかった。もう一軒、カラオケでもどうだ。一人3000円くらいかな。まあ、明日もあるし、無理にとは言わないけど。', 'Chà, vui quá. Thêm chỗ nữa, karaoke chẳng hạn, thế nào? Chắc khoảng 3.000 yên một người. Mà thôi, mai còn có việc, tôi không ép đâu.', { narr: '21:50. Bạn đang mệt, chuyến cuối là 23:40.', ...ask('Đi tiếp hay về?', [], [
      good('*「今日は本当にありがとうございました。電車がありますので、お先に失礼いたします」 rồi về', 'bike', '無理にとは言わない là thật. 二次会 là tùy ý, về sau tiệc chính không ai trách.', { notes: ['p-nijikai'] }),
      good('*「では、1時間だけご一緒させてください」 và báo trước giờ tàu', 'karaoke', 'Đi cũng được, miễn nói trước giờ về. Lần này tự trả phần mình.', { cost: 3000, notes: ['p-nijikai'] }),
      miss('*Lặng lẽ tách nhóm đi về, không nói ai', 'bike', 'Mọi người sẽ đi tìm. Một câu お先に失礼します là đủ.', { notes: ['p-nijikai'] })]) }),
    karaoke: scene('street', 1180, kacho, 'おっ、もう11時か。グエンくん、電車、大丈夫か。遠慮しないで、先に帰りなさい。今日はよく付き合ってくれた。', 'Ồ, đã 11 giờ rồi à. Nguyễn, tàu còn kịp không? Đừng ngại, về trước đi. Hôm nay cảm ơn đã đi cùng.', { next: 'bike' }),
    bike: scene('street', 1405, mori, 'あれ、グエンさんも帰るの？　俺、自転車で来たからさ、後ろ乗ってく？　ハイボール3杯しか飲んでないし、駅まで5分だから平気平気。', 'Ơ, Nguyễn cũng về à? Tớ đi xe đạp tới, ngồi sau tớ chở không? Uống có 3 ly highball thôi, ra ga 5 phút, không sao đâu.', ask('Bạn làm gì?', [], [
      good('*Can: 「自転車でも飲酒運転ですよ」, rồi cùng dắt xe đi bộ ra ga', 'station', 'Xe đạp cũng bị phạt về nồng độ cồn, người ngồi sau cũng có thể bị phạt. Dắt bộ thì không sao.', { completes: ['home'], notes: ['l-jitensha'] }),
      odd('*「私は歩きます」 rồi để Mori đạp xe đi một mình', 'station', 'Bạn thì an toàn, còn Mori vẫn đang vi phạm và có thể ngã.', { completes: ['home'], notes: ['l-jitensha'] }),
      miss('*Ngồi lên sau xe, chỉ có 5 phút', 'police', 'Uống rượu đạp xe, lại chở hai. Đường ngắn không phải lý do.', { notes: ['l-jitensha'] })])),
    police: scene('street', 1405, mori, 'うわ、前にお巡りさんがいる。降りて、降りて！　…はあ、危なかった。やっぱり押して歩こう。ごめん、酔ってたわ。', 'Ối, phía trước có cảnh sát. Xuống, xuống! ...Phù, suýt nữa. Thôi dắt bộ vậy. Xin lỗi, tớ say rồi.', { narr: 'Mới đi được mười mét. Lần này là may.', next: 'station' }),
    station: scene('street', 1405, '', '', '', walk('Đi bộ ra ga, về nhà.', { eki: 'monday' }, { blocked: { karaoke: 'Hôm nay vậy là đủ rồi.' } })),
    monday: scene('office', 1110, '', '', '', { narr: 'Sáng thứ Hai, 8:45. Sếp vừa ngồi xuống bàn.', ...order('Cảm ơn sếp trước giờ làm.', 'おはようございます。/金曜日は、歓迎会を開いていただき、/ありがとうございました。/おかげさまで、皆さんとゆっくりお話しできました。/本日もよろしくお願いいたします', [],
      good('*Ngắn, đúng lúc, có một ý riêng', 'hush', 'Cảm ơn ngay khi gặp lại là phép tối thiểu. Thêm một chi tiết thật thì không còn là câu khuôn.', { completes: ['thanks'], notes: ['p-kinyo'] }),
      miss('*Nói lẫn lộn', 'hush', 'Chào → chuyện hôm thứ Sáu → cảm ơn → điều mình thấy vui → hôm nay nhờ sếp.', { completes: ['thanks'], notes: ['p-kinyo'] })) }),
    hush: scene('office', 1110, senpai, 'ねえ、金曜、森くんと二人で話し込んでたけど、何の話してたの？　なんか深刻そうだったから、ちょっと気になって。', 'Này, thứ Sáu thấy bạn với Mori nói chuyện riêng lâu lắm, chuyện gì thế? Trông có vẻ nghiêm trọng nên tôi hơi để ý.', ask('Bạn nói gì?', [], [
      good('たいした話じゃないですよ。自転車で帰るって言うので、止めていたんです。', 'fin', 'Không nói dối, cũng không lộ. Đưa một chuyện có thật khác ra thay.', { notes: ['p-taishita'] }),
      odd('すみません、それは言えません。', 'fin', 'Giữ được lời, nhưng 言えません lại xác nhận là có chuyện lớn.', { notes: ['p-taishita'] }),
      miss('実は、森さん、春に辞めるらしいですよ。ここだけの話ですけど。', 'fin', 'ここだけの話 cứ thế đi hết một vòng văn phòng trước giờ ăn trưa.', { notes: ['p-taishita'] })])),
    fin: scene('office', 1110, '', '', '', { narr: 'Mori đi ngang qua, đặt lên bàn bạn một lon ウーロン茶 mà không nói gì. Họp xong, sếp dừng lại một nhịp rồi tóm tắt bằng đúng một câu.', end: true }),
  },
  notes: {
    'p-okotoba': phrase('お言葉に甘えて', 'Nhận lời mời, nhận lòng tốt một cách lịch sự. ごちそうになります = xin được mời.'),
    'v-shuyaku': vocab('主役／幹事／会費', 'Nhân vật chính / người đứng ra tổ chức / tiền góp mỗi người.'),
    'v-toriaezu': vocab('とりあえず生', 'Cứ gọi bia tươi trước đã. Muốn thứ khác thì cứ nói, không ai bắt.'),
    'p-taishitsu': phrase('体質的に受け付けなくて', 'Từ chối rượu vì cơ địa. Cách nói ít bị nài nhất.'),
    'l-alhara': { ...life('Ép rượu', 'Bộ Y tế Nhật cảnh báo: ép người không uống được, hay bắt uống cạn một hơi, có thể gây chết người. Khi đó người ép có thể bị truy tội gây thương tích dẫn tới chết người. Bạn có quyền từ chối.', 'https://kennet.mhlw.go.jp/slp/pdf/binge_drinking/binge_drinking_poster.pdf'), checkedAt: '2026-12-23' },
    'p-ikaga': phrase('もう一杯、いかがですか', 'Mời thêm. Tránh 〜たいですか với người trên.'),
    'v-bureiko': vocab('無礼講', 'Tiệc không phân trên dưới. Thoải mái hơn thật, nhưng lời nói ra vẫn được nhớ.'),
    'p-kokodake': phrase('ここだけの話だけど', 'Chuyện này đừng kể ai nhé.'),
    'v-takenawa': vocab('宴もたけなわ／中締め／一本締め', 'Câu mở đầu để kết thúc tiệc / khép lại phần chính / cùng vỗ tay kết tiệc (cách vỗ mỗi nơi một khác).'),
    'p-nijikai': phrase('お先に失礼いたします', 'Xin về trước. 二次会 = chỗ thứ hai sau tiệc chính, đi hay không tùy mình.'),
    'l-jitensha': { ...life('Uống rượu rồi đạp xe', 'Từ 1/11/2024, đạp xe khi có nồng độ cồn (酒気帯び) bị phạt tới 3 năm tù hoặc 500.000 yên. Người đưa xe, người mời rượu, người ngồi cùng cũng có thể bị phạt.', 'https://www.gov-online.go.jp/useful/202410/video-288714.html'), checkedAt: '2026-12-23' },
    'p-kinyo': phrase('金曜日はありがとうございました', 'Gặp lại là cảm ơn ngay, trước khi vào việc.'),
    'p-taishita': phrase('たいした話じゃないですよ', 'Lảng chuyện nhẹ nhàng, không xác nhận có bí mật.'),
  },
});
