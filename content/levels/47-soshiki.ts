import { ask, cloze, form, good, item, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const soumu = '総務の山本さん', bucho = '石田部長', kyaku = '取引先', ten = '店員', uke = '受付の方', kakari = '式場係員', okusan = '部長の奥様', shinseki = '親族の方';
export default level({
  id: '47-soshiki', chapter: 10, rate: 1.4, timer: 11, title: 'Đêm viếng cha của sếp', titleJa: 'お通夜に参列する',
  intro: 'Sáng thứ Năm, tin buồn tới: cha của trưởng phòng Ishida qua đời. Bạn vừa phải lo việc sếp để lại, vừa phải đi viếng cho đúng phép.',
  missions: [main('work', 'Giữ việc của sếp không bị đứt'), main('okuyami', 'Chia buồn đúng lời'), side('koden', 'Chuẩn bị 香典 đúng phép'), side('shoko', 'Thắp hương đúng cách'), side('kenpai', 'Cư xử đúng ở bữa sau lễ')],
  places: {
    office: { theme: 'office', width: 2300, props: [prop('desk', 480, '', { id: 'desk', label: 'Bàn trưởng phòng' }), prop('window', 800), prop('phone', 1080, '', { id: 'tel', label: 'Điện thoại' }), prop('clock', 1300), prop('plant', 1880), prop('desk', 2060)], npcs: [npc(soumu, 'suitF', 1560), npc(bucho, 'uncle', 700)] },
    shop: { theme: 'shop', width: 2000, props: [prop('door', 240, '入口'), prop('shelf', 720, '慶弔用品', { id: 'fukuro', label: 'Kệ phong bì', c: '#5a6f9c' }), prop('counter', 1420, 'レジ', { w: 340, c: '#5a6f9c', id: 'reji', label: 'Quầy thu ngân' })], npcs: [npc(ten, 'clerkB', 1420, { behind: true })] },
    hall: { theme: 'corridor', width: 2500, props: [prop('counter', 520, '受付', { w: 340, c: '#4a4a5c', id: 'uketsuke', label: 'Bàn tiếp khách' }), prop('plant', 860), prop('poster', 1130, '一般\nご焼香列', { id: 'ippan', label: 'Hàng bên phải', c: '#4a4a5c', w: 150 }), prop('poster', 1560, 'ご親族\nご着席', { id: 'shinzoku', label: 'Hàng bên trái', c: '#4a4a5c', w: 150 }), prop('door', 1900, '出口', { id: 'exit', label: 'Lối ra' }), prop('plant', 2260)], npcs: [npc(uke, 'suitF', 520, { behind: true }), npc(kakari, 'suit', 1340), npc(okusan, 'neighbor', 2080)] },
    zashiki: { theme: 'shelter', width: 1900, props: [prop('window', 520, 'night'), prop('table', 860, ''), prop('table', 1420, ''), prop('clock', 1180)], npcs: [npc(shinseki, 'uncle', 1140)] },
  },
  start: 'news',
  scenes: {
    news: scene('office', 1425, soumu, '石田部長のお父様が、昨夜お亡くなりになったそうです。お通夜は明日の18時から、告別式はあさっての10時から、どちらも本町会館で。ご遺族のご意向で、お花やお供え物は辞退されるそうですが、香典はお受けになるとのことです。', 'Nghe nói cha của trưởng phòng Ishida mất tối qua. Lễ viếng từ 18 giờ mai, lễ tang từ 10 giờ ngày kia, đều ở Honmachi Kaikan. Theo ý gia đình thì xin miễn hoa và đồ lễ, nhưng vẫn nhận tiền phúng.', { narr: 'Hôm nay là thứ Năm.', ...form('Ghi lại thông tin.', [['お通夜', '金曜日 18時/土曜日 18時/木曜日 18時', 0], ['告別式', '土曜日 10時/金曜日 10時/日曜日 10時', 0], ['持っていくもの', '香典だけ/花と香典/何も持っていかない', 0]], [],
      good('*Ghi đủ', 'call', 'Mai là thứ Sáu, ngày kia là thứ Bảy. 辞退 chỉ áp dụng cho hoa và đồ lễ.', { notes: ['v-tsuya'] }), miss('*Có chỗ nhầm', 'call', '明日 = thứ Sáu, あさって = thứ Bảy. Hoa thì miễn, 香典 thì nhận.', { notes: ['v-tsuya'] })) }),
    call: scene('office', 1000, bucho, 'グエン{君|くん}か。急なことで、迷惑をかけてすまないね。ちょうど月末で忙しいところだろう。', 'Nguyễn đấy à. Chuyện đột ngột, làm phiền cậu quá. Đúng lúc cuối tháng bận rộn nhỉ.', { narr: 'Điện thoại reo. Là sếp.', ...ask('Câu đầu tiên bạn nói.', [], [
      good('このたびは、ご愁傷様でございます。仕事のことは、どうかご心配なさらないでください。', 'handover', 'Ngắn, trầm, không hỏi nguyên nhân. Rồi gỡ ngay điều sếp đang lo.', { completes: ['okuyami'], notes: ['p-goshusho'] }),
      odd('大変でしたね。ご病気だったんですか。', 'handover', 'Có lòng, nhưng hỏi nguyên nhân mất là điều nên tránh.', { completes: ['okuyami'], notes: ['p-goshusho'] }),
      miss('このたびは重ね重ね残念でした。くれぐれも元気を出してください。', 'handover', '重ね重ね, くれぐれも là từ lặp, gợi chuyện buồn nối tiếp. 元気を出して cũng quá nhẹ nhàng với người vừa mất cha.', { notes: ['p-goshusho'] })]) }),
    handover: scene('office', 1000, bucho, 'ありがとう。見積の資料は、僕の机の右側の引き出しに入っている。鍵は総務が持っているから。それと、あさひ電工さんには、忌引きで来週の水曜まで休むと伝えておいてくれないか。水曜の打ち合わせは、翌日の同じ時間に延ばしてもらえると助かる。', 'Cảm ơn cậu. Tài liệu báo giá nằm trong ngăn kéo bên phải bàn tôi. Chìa khóa bên tổng vụ giữ. Với lại, nhờ báo Asahi Denko là tôi nghỉ tang tới hết thứ Tư tuần sau. Cuộc họp thứ Tư mà dời sang cùng giờ hôm sau được thì tốt quá.',
      form('Ghi việc cần làm.', [['鍵を借りる相手', '総務/部長/あさひ電工', 0], ['部長の出社日', '木曜日/水曜日/火曜日', 0], ['打ち合わせの変更', '水曜 → 木曜/水曜 → 金曜/木曜 → 水曜', 0]], [],
        good('*Không sót việc nào', 'client', '水曜まで休む = nghỉ hết thứ Tư, thứ Năm mới đi làm.', { notes: ['v-kibiki'] }), miss('*Nhầm một chỗ', 'client', '水曜まで bao gồm cả thứ Tư. 翌日 = hôm sau = thứ Năm.', { notes: ['v-kibiki'] }))),
    client: scene('office', 1000, kyaku, 'いつもお世話になっております。あさひ電工の西村です。来週水曜の打ち合わせの件で、石田様に一点だけ確認したいことがございまして。何度かお電話したのですが、おつなぎいただけますでしょうか。', 'Cảm ơn anh/chị luôn giúp đỡ. Tôi là Nishimura bên Asahi Denko. Tôi muốn hỏi anh Ishida một điểm về cuộc họp thứ Tư tuần sau. Tôi gọi mấy lần rồi, anh/chị nối máy giúp được không ạ?',
      ask('Báo cho khách thế nào?', [], [
        good('申し訳ございません。石田は身内に不幸がございまして、来週の水曜日まで休みをいただいております。', 'move', '身内に不幸がありまして: đủ hiểu, không cần nói ai mất. Bỏ さん/部長 khi nói với người ngoài.', { completes: ['work'], notes: ['p-miuchi'] }),
        odd('石田部長は、お父様がお亡くなりになって、お休みされています。', 'move', 'Nâng sếp mình trước khách, và nói lộ chuyện riêng quá mức cần thiết.', { completes: ['work'], notes: ['p-miuchi'] }),
        miss('石田は今週は出社しませんので、来週の水曜日においでください。', 'move', 'Thứ Tư sếp vẫn nghỉ. Khách sẽ tới gặp chiếc ghế trống.', { notes: ['p-miuchi'] })])),
    move: scene('office', 1000, '', '', '', cloze('Xin dời lịch họp.', '誠に勝手ながら、お打ち合わせを翌日の同じ時間に＿＿いただくことは可能でしょうか。', [], [
      good('延期させて', 'soumu2', '延期させていただく: xin phép được dời sang sau.', { notes: ['p-katte'] }),
      miss('前倒しさせて', 'soumu2', '前倒し = đẩy lên sớm hơn. Ngược hướng.', { notes: ['p-katte'] }),
      miss('中止させて', 'soumu2', '中止 = hủy hẳn. Sếp chỉ muốn dời một ngày.', { notes: ['p-katte'] })])),
    soumu2: scene('office', 1425, soumu, 'グエンさんもお通夜に行かれるんですね。石田部長のお家は浄土真宗だそうで、亡くなるとすぐに仏様になるという教えなんです。だから、表書きは「霊」の字がないものを選んでくださいね。あと、お札は、うっかり新札を入れないように。', 'Nguyễn cũng đi viếng nhỉ. Nghe nói nhà trưởng phòng theo Tịnh độ Chân tông, giáo lý là mất xong thành Phật ngay. Nên phong bì hãy chọn loại không có chữ 霊. Với lại, đừng lỡ bỏ tiền mới vào.',
      ask('Chuẩn bị bao nhiêu, tiền thế nào?', [], [
        good('5000円にします。新札しかなければ、一度折り目をつけて入れます。', 'shop', 'Người nhà của đồng nghiệp, sếp: 5.000 yên là mức phổ biến nhất. Tiền mới tinh như thể đã chờ sẵn chuyện buồn.', { notes: ['l-koden', 'v-shinsatsu'] }),
        miss('4000円にします。きれいなお札を用意します。', 'shop', '4 gợi {死|し}, số chẵn cũng tránh. Còn tiền đẹp mới thì để dành cho đám cưới.', { notes: ['l-koden', 'v-shinsatsu'] }),
        odd('3万円にします。お世話になっている部長なので。', 'shop', 'Quá nhiều so với quan hệ công việc, gia đình lại phải lo đáp lễ tương xứng.', { notes: ['l-koden', 'v-shinsatsu'] })])),
    shop: scene('shop', 380, '', '', '', walk('Chọn phong bì phúng hợp với nhà Ishida.', { reji: 'pay' }, { shop: true, need: 'Bạn chưa chọn phong bì.' })),
    pay: scene('shop', 1280, ten, 'こちらの袋でございますね。お名前をお書きになる筆ペンは、薄墨のものでよろしいでしょうか。「涙で墨が薄まった」という意味があるそうで、お通夜でしたら、こちらをお求めになる方が多いです。', 'Quý khách lấy phong bì này ạ. Bút để ghi tên thì loại mực nhạt được không ạ? Người ta nói nó mang ý "nước mắt làm nhòe mực", đi viếng thì đa số khách chọn loại này.',
      ask('Bạn đáp thế nào?', [], [
        good('はい、薄墨のものをお願いします。', 'dress', '薄墨 cho lễ viếng và lễ tang là thói quen rộng rãi, dù có vùng vẫn dùng mực đậm.', { cost: 330, notes: ['v-usuzumi'] }),
        miss('いえ、濃いほうが読みやすいので、そちらを。', 'dress', 'Dễ đọc hơn thật, nhưng mực đậm nét là của việc vui.', { cost: 330, notes: ['v-usuzumi'] }),
        odd('いえ、結構です。鉛筆で書きますので。', 'dress', 'Tên viết bút chì trông sơ sài với gia chủ.', { notes: ['v-usuzumi'] })], { pays: true })),
    dress: scene('office', 1425, soumu, '明日は仕事のあと、そのまま会場に行きますよね。お通夜は「急いで駆けつけた」という気持ちなので、地味な色のスーツでも失礼にはなりません。ただ、光るものは外したほうがいいですよ。時計とか、ネクタイピンとか。', 'Mai làm xong là đi thẳng tới đó nhỉ. Lễ viếng mang ý "vội vã chạy tới" nên vest màu tối cũng không thất lễ. Nhưng đồ lấp lánh thì nên tháo ra. Đồng hồ, kẹp cà vạt chẳng hạn.',
      ask('Bạn mặc gì?', [], [
        good('*Vest đen trơn, cà vạt đen, tháo đồng hồ mạ vàng', 'arrive', 'Tối màu, không bóng, không trang sức sáng. An toàn ở mọi lễ viếng.', { notes: ['v-mofuku'] }),
        miss('*Vest đen, cà vạt trắng như hôm dự đám cưới Kimura', 'arrive', 'Cà vạt trắng là lễ phục của việc vui.', { notes: ['v-mofuku'] }),
        odd('*Vest xanh đậm, cà vạt đen, vẫn đeo đồng hồ vàng', 'arrive', 'Vest tạm ổn. Chiếc đồng hồ sẽ là thứ sáng nhất phòng.', { notes: ['v-mofuku'] })])),
    arrive: scene('hall', 180, '', '', '', walk('Hội trường yên lặng. Tới bàn tiếp khách.', { uketsuke: 'uke1' }, { blocked: { ippan: 'Phải qua bàn tiếp khách trước.', exit: 'Bạn vừa mới tới.' } })),
    uke1: scene('hall', 380, '', '', '', order('Đưa 香典 và nói nhỏ.', 'このたびは/ご愁傷様でございます。/心ばかりでは/ございますが、/お納め/ください', [],
      good('*Trầm, đủ ý', 'uke2', '心ばかり = chút lòng thành. お納めください = xin nhận cho.', { completes: ['koden'], notes: ['p-osame'] }), miss('*Vấp', 'uke2', 'Chia buồn trước, rồi 心ばかりではございますが、お納めください。', { notes: ['p-osame'] }))),
    uke2: scene('hall', 380, uke, 'ご丁寧に恐れ入ります。恐縮ですが、こちらにご記帳をお願いいたします。なお、香典返しは後日お送りするのではなく、本日お帰りの際に、皆様に同じ品をお渡ししております。こちらの引換券を、出口の係にお渡しくださいませ。', 'Cảm ơn anh/chị đã chu đáo. Xin phiền ghi tên vào sổ. Ngoài ra, quà đáp lễ không gửi sau mà trao luôn khi ra về, ai cũng như nhau. Xin đưa phiếu này cho người ở cửa ra.',
      ask('Tấm phiếu này để làm gì?', [], [
        good('*Lúc về đưa ở cửa để nhận quà đáp lễ', 'line', '香典返し: quà đáp lễ. Trao ngay trong ngày gọi là 即日返し, gửi sau 49 ngày cũng phổ biến.', { notes: ['v-kodengaeshi'] }),
        miss('*Giữ lại, họ sẽ gửi quà về nhà sau', 'line', '後日お送りするのではなく = KHÔNG phải gửi sau.', { notes: ['v-kodengaeshi'] }),
        miss('*Là biên nhận tiền, về nộp cho tổng vụ', 'line', '引換券 = phiếu đổi, không phải 領収書.', { notes: ['v-kodengaeshi'] })])),
    line: scene('hall', 1205, kakari, 'ご焼香のご案内を申し上げます。ご親族の皆様は左側のお席へ、一般の方は右側の列にお並びください。本日はご参列の方が多うございますので、ご焼香はお一人様一回でお願いいたします。お済みの方は、前の方に続いて、出口のほうへお進みください。', 'Xin hướng dẫn thắp hương. Thân tộc mời về ghế bên trái, khách thường xin xếp hàng bên phải. Hôm nay đông người dự nên xin mỗi người thắp một lần. Xong rồi mời đi tiếp theo người phía trước ra cửa.', ask('Bạn đứng vào đâu?', [], [
      good('*Vào hàng khách bên phải', 'shoko', 'Bạn là đồng nghiệp: 一般の方.', { spot: 'ippan', notes: ['v-ippan'] }),
      miss('*Vào khu bên trái', 'wrongline', '親族 là họ hàng. Bên đó dành cho gia đình.', { spot: 'shinzoku', notes: ['v-ippan'] })])),
    wrongline: scene('hall', 1205, kakari, '恐れ入ります。こちらはご親族様のお席でございまして。会社関係の方は、あちらの「一般」と書かれた列にお並びいただけますでしょうか。ただいま、ご案内いたします。', 'Xin lỗi, đây là chỗ của thân tộc ạ. Khách bên công ty xin mời xếp vào hàng có ghi 一般 đằng kia. Để tôi đưa anh/chị sang.', { next: 'shoko' }),
    shoko: scene('hall', 1205, '', '', '', { narr: 'Tới lượt bạn. Người trước chụm hương bỏ thẳng vào lò, không nâng lên trán.', ...ask('Bạn làm thế nào?', [], [
      good('*Cúi chào gia đình và di ảnh, chụm hương một lần bỏ vào lò, chắp tay, rồi cúi chào lần nữa', 'wife', 'Đã dặn một lần thì làm một lần. Số lần và việc nâng lên trán tùy tông phái, không chắc thì theo người trước.', { completes: ['shoko'], notes: ['p-shoko'] }),
      odd('*Nâng hương lên trán ba lần cho thật thành kính', 'wife', 'Có tông phái làm vậy, nhưng ở đây đã dặn một lần, và phía sau còn hàng dài.', { notes: ['p-shoko'] }),
      miss('*Vỗ tay hai cái rồi cúi đầu', 'wife', 'Vỗ tay là cách lễ ở đền Thần đạo.', { notes: ['p-shoko'] })]) }),
    wife: scene('hall', 1945, okusan, 'お忙しいところをありがとうございます。主人から、グエンさんのことは、かねがね伺っております。あちらにささやかですが食事をご用意しておりますので、一口だけでも召し上がって、故人をしのんでいただければと存じます。', 'Cảm ơn anh/chị đã tới dù bận rộn. Tôi nghe nhà tôi kể về Nguyễn từ lâu. Bên kia có chút đồ ăn, mong anh/chị dùng một miếng để tưởng nhớ người đã khuất.',
      ask('Bạn đáp thế nào?', [], [
        good('恐れ入ります。では、少しだけ頂戴して、失礼いたします。', 'table', '通夜振る舞い: ăn một chút cũng là cách tưởng nhớ. Nhận lời, nhưng đừng ngồi lâu.', { notes: ['v-tsuyaburumai'] }),
        odd('いえ、食事は済ませましたので、結構です。', 'table', 'Từ chối thẳng một lời mời mang ý tưởng nhớ. Có vùng còn coi việc động đũa là lễ.', { notes: ['v-tsuyaburumai'] }),
        miss('ありがとうございます。では、皆さんでゆっくり飲みましょう。', 'table', 'Đây không phải tiệc. Khoảng 30 phút là nên về để gia đình nghỉ.', { notes: ['v-tsuyaburumai'] })])),
    table: scene('zashiki', 1005, shinseki, '皆様、本日は兄のためにお集まりいただき、ありがとうございます。兄は、にぎやかなことが好きな人でした。湿っぽくならずに送ってやってください。それでは、ご唱和をお願いいたします。献杯。', 'Thưa mọi người, cảm ơn đã tới vì anh tôi hôm nay. Anh tôi là người thích vui vẻ. Xin đừng ủ dột quá mà tiễn anh ấy đi. Vậy xin cùng nói theo: kenpai.',
      ask('Bạn cầm ly lên.', [], [
        good('*Nói nhỏ 「献杯」, nâng ly thấp ngang ngực, không cụng', 'thursday', '献杯 = dâng ly cho người đã khuất. Không cụng, không vỗ tay, dù gia đình bảo cứ vui vẻ.', { completes: ['kenpai'], notes: ['v-kenpai'] }),
        miss('*Vui vẻ hô 「乾杯！」 và cụng ly với người bên cạnh', 'thursday', '湿っぽくならずに là lời của gia đình, không phải tín hiệu mở tiệc.', { notes: ['v-kenpai'] }),
        odd('*Im lặng uống luôn', 'thursday', 'Không ai trách, nhưng ご唱和ください là lời nhờ cùng nói theo.', { notes: ['v-kenpai'] })])),
    thursday: scene('office', 565, bucho, '先日は遠いところを来てくれて、ありがとう。あさひ電工さんのことも、助かったよ。まだ役所の手続きやら四十九日の準備やらで、落ち着かないんだがね。まあ、仕事をしているほうが気が紛れる。', 'Hôm trước cảm ơn cậu đã tới. Cả chuyện Asahi Denko nữa, đỡ cho tôi quá. Vẫn còn thủ tục hành chính rồi chuẩn bị lễ 49 ngày nên chưa yên được. Thôi, đi làm cho khuây khỏa.', { narr: 'Thứ Năm tuần sau, sếp đi làm lại.', ...ask('Bạn nói gì?', [], [
      good('お疲れが出ませんように。私にできることがあれば、何でもおっしゃってください。', 'fin', 'Lo cho sức khỏe của người ở lại, và để ngỏ sự giúp đỡ. Không giục, không hỏi thêm.', { notes: ['p-otsukare'] }),
      odd('お香典返し、ありがとうございました。おいしかったです。', 'fin', 'Quà đáp lễ thường không cảm ơn: nó gắn với việc buồn, chỉ báo là đã nhận.', { notes: ['p-otsukare'] }),
      miss('お仕事なら、たくさんたまっていますよ。', 'fin', 'Đùa hơi sớm. 気が紛れる là nén buồn lại, không phải đã nguôi.', { notes: ['p-otsukare'] })]) }),
    fin: scene('office', 565, bucho, 'ありがとう。…親父がね、よく言ってたんだ。困ったときに来てくれた人の顔は、一生忘れないもんだって。本当だな。', 'Cảm ơn cậu. ...Ông cụ hay nói, khuôn mặt những người tới lúc mình khốn khó thì cả đời không quên. Đúng thật.', { narr: 'Ông quay về bàn, mở ngăn kéo bên phải. Mọi giấy tờ đã được xếp sẵn theo thứ tự.', end: true }),
  },
  items: {
    gobutsuzen: item('fukuro', 'paper', '#5a6f9c', '御仏前', '御仏前の香典袋', '黒白・結び切り\n浄土真宗のお通夜・ご葬儀にも', 'Phong bì phúng ghi 御仏前', 220, 'good', 'Tịnh độ Chân tông: mất là thành Phật ngay nên dùng 御仏前, không dùng chữ 霊.', { one: true, notes: ['v-goreizen'] }),
    goreizen: item('fukuro', 'paper', '#4a4a5c', '御霊前', '御霊前の香典袋', '黒白・結び切り\nお通夜・ご葬儀に', 'Phong bì phúng ghi 御霊前', 220, 'miss', 'Dùng được cho nhiều nơi, nhưng Yamamoto vừa dặn tránh chữ 霊.', { one: true, notes: ['v-goreizen'] }),
    gokekkon: item('fukuro', 'paper', '#c93a3a', '御見舞', '御見舞の封筒', '紅白・水引なし\nご病気・おけがのお見舞いに', 'Phong bì thăm người ốm', 220, 'miss', '御見舞 dành cho người đang ốm.', { one: true, notes: ['v-goreizen'] }),
  },
  spare: 330,
  notes: {
    'v-tsuya': vocab('お通夜／告別式', 'Lễ viếng buổi tối / lễ tang hôm sau. Đồng nghiệp dự một trong hai là được.'),
    'p-goshusho': phrase('このたびは、ご愁傷様でございます', 'Lời chia buồn chuẩn. Nói nhỏ, không hỏi nguyên nhân, tránh từ lặp.'),
    'v-kibiki': vocab('忌引き', 'Nghỉ tang. Số ngày tùy quy định công ty.'),
    'p-miuchi': phrase('身内に不幸がございまして', 'Báo có tang trong nhà mà không nói rõ là ai.'),
    'p-katte': phrase('誠に勝手ながら', 'Mở đầu khi phải nhờ người khác chiều theo việc của mình.'),
    'l-koden': { ...life('Tiền phúng', 'Khảo sát toàn quốc: với người nhà của đồng nghiệp trong công ty, hàng xóm, mức phổ biến nhất là 5.000 yên. Tùy vùng và quan hệ.', 'https://www.zengokyo.or.jp/other-activity/report/funeral-gift/result/'), checkedAt: '2026-12-23' },
    'v-shinsatsu': vocab('新札は使わない', 'Phúng viếng tránh tiền mới, số 4, số 9 và số chẵn (riêng 2.000 và 2 man thì được).'),
    'v-goreizen': vocab('御霊前／御仏前', 'Thường: trước lễ 49 ngày / từ lễ 49 ngày. Tịnh độ Chân tông: 御仏前 ngay từ đầu. Không rõ thì 御香典.'),
    'v-usuzumi': vocab('薄墨', 'Mực nhạt, dùng ghi phong bì phúng.'),
    'v-mofuku': vocab('喪服', 'Đồ tang. Lễ viếng mặc vest tối màu cũng được.'),
    'p-osame': phrase('心ばかりではございますが、お納めください', 'Nói khi đưa quà, tiền phúng.'),
    'v-kodengaeshi': vocab('香典返し／引換券', 'Quà đáp lễ / phiếu đổi.'),
    'v-ippan': vocab('親族／一般', 'Họ hàng / khách thường.'),
    'p-shoko': { ...life('Thắp hương và lời chia buồn', 'Tránh từ lặp như 重ね重ね, đừng nói dài. Bọc phong bì bằng 袱紗, đồ trang sức giữ thật giản dị.', 'https://www.zengokyo.or.jp/manner/funeral/'), checkedAt: '2026-12-23' },
    'v-tsuyaburumai': vocab('通夜振る舞い', 'Bữa ăn nhẹ sau lễ viếng. Ăn một chút rồi về.'),
    'v-kenpai': vocab('献杯', 'Nâng ly tưởng nhớ. Không cụng ly.'),
    'p-otsukare': phrase('お疲れが出ませんように', 'Mong anh/chị giữ sức. Nói với gia đình có tang.'),
  },
});
