import { ask, cloze, good, level, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const sato = '佐藤さん', kanri = '管理会社', yamada = '山田さん';
export default level({
  id: '15-gokinjo', chapter: 3, rate: 1.15, title: 'Hàng xóm nói gì thế?', titleJa: 'ご近所付き合い',
  intro: 'Bạn mua hộp bánh nhỏ để chào hàng xóm. Người ở đây rất lịch sự. Lịch sự tới mức đôi khi bạn không nhận ra là mình vừa bị nhắc.',
  missions: [main('greet', 'Chào hàng xóm đúng kiểu'), main('hint', 'Nhận ra lời nhắc khéo'), side('kairan', 'Xử lý tờ 回覧板'), side('noise', 'Báo tiếng ồn đúng cách'), side('invite', 'Đáp lại lời mời xã giao')],
  places: {
    main: { theme: 'corridor', width: 2300, props: [prop('door', 380, '201 自室', { id: 'mine', label: 'Phòng của bạn' }), prop('door', 860, '202 佐藤', { id: 'satoDoor', label: 'Nhà Sato' }), prop('door', 1440, '203 山田', { id: 'yamadaDoor', label: 'Nhà Yamada' }), prop('poster', 1150, '廊下では\nお静かに', { id: 'poster', label: 'Tờ thông báo' }), prop('plant', 620), prop('window', 1900)], npcs: [npc(sato, 'neighbor', 1010)] },
    yam: { theme: 'corridor', width: 2000, props: [prop('door', 700, '203 山田'), prop('plant', 1240), prop('window', 1520)], npcs: [npc(yamada, 'uncle', 860)] },
    room: { theme: 'room', width: 1900, props: [prop('window', 540, 'night'), prop('sofa', 880, '', { c: '#d98a9a' }), prop('clock', 1130), prop('phone', 1300)] },
  },
  signs: { poster: { title: 'Tờ thông báo', ja: '夜間の生活音に関するご意見が寄せられております。ご配慮をお願いいたします。', narr: '"Có ý kiến gửi về tiếng ồn ban đêm." Không ghi tên ai. Nhưng ai cũng đọc.', notes: ['p-yoserarete'] } },
  start: 'enter',
  scenes: {
    enter: scene('main', 520, '', '', '', walk('Mang bánh sang chào nhà Sato ở phòng 202.', { satoDoor: 'greet' }, { blocked: { yamadaDoor: 'Chào nhà sát bên trước đã.', mine: 'Mang bánh trong tay mà về thì hơi phí.' } })),
    greet: scene('main', 860, sato, 'はーい。あら、どちら様？', 'Vâng. Ồ, ai đấy nhỉ?', order('Tự giới thiệu.', '隣に/引っ越してきた/グエンと/申します。/これから/お世話になります', ['Ở đâu, là ai, rồi câu chào.', '〜と申します = tên tôi là'],
      good('*Chào trọn vẹn', 'gift', '申します là khiêm nhường của 言います. これからお世話になります: mong được giúp đỡ từ nay.', { completes: ['greet'], notes: ['p-osewa'] }), miss('*Chào lộn xộn', 'gift', '隣に引っ越してきた bổ nghĩa cho グエン, câu chào để cuối.', { completes: ['greet'], notes: ['p-osewa'] }))),
    gift: scene('main', 860, '', '', '', { narr: 'Bạn đưa hộp bánh.', ...ask('Nói câu gì?', ['Người Nhật hay hạ thấp món quà của mình.'], [
      good('ほんの気持ちですが、よかったらどうぞ。', 'hint', 'ほんの気持ち = chỉ là chút lòng thành. Khiêm tốn, ấm áp.', { notes: ['p-kimochi'] }), odd('とても高いお菓子です。どうぞ。', 'hint', 'Khoe giá làm người nhận áp lực phải đáp lễ.', { notes: ['p-kimochi'] }), odd('つまらないものですが、本当につまらないです。', 'hint', 'つまらないものですが là câu quen thuộc, nhưng nhấn thêm lần nữa thì thành chê thật.', { notes: ['p-kimochi'] })]) }),
    hint: scene('main', 860, sato, 'まあ、ご丁寧に。…そういえば、夜遅くまで、お友達とにぎやかで楽しそうねえ。若いっていいわねえ。', 'Ôi, chu đáo quá. ...À mà này, đêm khuya vẫn vui vẻ rôm rả với bạn bè nhỉ. Tuổi trẻ thích thật đấy.', ask('Ý của Sato là gì?', ['Nụ cười vẫn đó, nhưng để ý chữ 夜遅くまで.'], [
      good('*Đêm bạn ồn quá', 'apologize', '夜遅くまでにぎやか = khuya rồi mà vẫn ồn. Khen để nhắc: kiểu nói vòng kinh điển.', { completes: ['hint'], notes: ['p-nigiyaka'] }),
      miss('*Muốn được mời tới chơi cùng', 'invited', 'Bạn mời Sato tới dự tiệc. Nụ cười của Sato cứng lại.', { notes: ['p-nigiyaka'] }),
      miss('*Khen bạn trẻ trung', 'invited', 'Nghe như khen, nhưng trọng tâm là 夜遅くまで.', { notes: ['p-nigiyaka'] })])),
    invited: scene('main', 860, sato, 'ええ、まあ…。うちは、朝が早いものですから。', 'Ừm, cũng... Nhà tôi thì sáng phải dậy sớm mà.', { narr: 'À. Giờ thì bạn hiểu rồi.', next: 'apologize' }),
    apologize: scene('main', 860, '', '', '', ask('Bạn nói gì?', ['Xin lỗi và hứa cụ thể.'], [
      good('うるさくしてしまって、すみません。これから気をつけます。', 'kairan', '〜てしまって、すみません: xin lỗi vì lỡ gây phiền. Kèm lời hứa là đủ.', { notes: ['p-teshimatte'] }), miss('でも、十時には終わりましたよ。', 'kairan', 'Phân trần lúc này chỉ làm căng thêm.', { notes: ['p-teshimatte'] }), odd('じゃあ、耳栓を買ってきましょうか。', 'kairan', 'Có ý tốt, nhưng nghe như trêu.', { notes: ['p-teshimatte'] })])),
    kairan: scene('main', 860, sato, 'あ、これ、回覧板。見たらハンコかサインして、次の山田さんに回してくださいね。急がないけど、なるべく早めに。', 'À, đây là tập thông báo chuyền tay. Xem xong thì đóng dấu hoặc ký rồi chuyển cho nhà Yamada kế tiếp nhé. Không gấp, nhưng càng sớm càng tốt.', ask('Khi nào chuyển?', ['急がないけど、なるべく早めに', 'Phần sau けど mới là ý chính.'], [
      good('*Xem, ký rồi chuyển ngay trong hôm nay', 'pass', 'AけどB: ý chính nằm ở B. Tức là: sớm nhé.', { completes: ['kairan'], notes: ['v-kairan'] }), miss('*Không gấp, tuần sau tính', 'pass', '急がないけど chỉ là đưa đẩy. なるべく早めに mới là yêu cầu.', { notes: ['v-kairan'] }), miss('*Giữ lại làm kỷ niệm', 'pass', '回覧板 phải chuyền cho nhà kế tiếp.', { notes: ['v-kairan'] })])),
    pass: scene('main', 1100, '', '', '', walk('Mang 回覧板 sang nhà Yamada ở phòng 203.', { yamadaDoor: 'yamada' }, { blocked: { satoDoor: 'Bạn vừa ở đó ra.', mine: 'Chuyển 回覧板 xong đã.' } })),
    yamada: scene('yam', 720, yamada, 'おお、ご苦労さん。町内会、強制じゃないんだけどね、まあ皆さん入ってもらってるんで。月三百円。', 'Ồ, cảm ơn nhé. Hội khu phố thì không bắt buộc đâu, có điều mọi người đều tham gia cả. Mỗi tháng 300 yên.', ask('Ý của Yamada là gì?', ['Lại là けど', '皆さん入ってもらってる'], [
      good('*Không bắt buộc, nhưng mong bạn tham gia', 'kaihi', 'Đúng: từ chối cũng được, nhưng đây là lời mời khá mạnh. Hỏi thêm hoạt động rồi quyết định.', { notes: ['v-chonaikai'] }), miss('*Bắt buộc phải vào', 'kaihi', '強制じゃない = không bắt buộc. Bạn có quyền chọn.', { notes: ['v-chonaikai'] }), miss('*Khuyên bạn đừng vào', 'kaihi', '皆さん入ってもらってる là đang rủ.', { notes: ['v-chonaikai'] })])),
    kaihi: scene('yam', 720, yamada, '今度、うちで鍋でもどう？ まあ、そのうちにね。', 'Hôm nào qua nhà tôi ăn lẩu nhé? Ừ thì, lúc nào đó.', ask('Bạn đáp thế nào?', ['そのうちに = lúc nào đó, chưa hẹn cụ thể'], [
      good('いいですね。ぜひ、楽しみにしています。', 'night', 'Đáp vui vẻ mà không ép ngày giờ. Nếu họ mời thật, họ sẽ hẹn cụ thể.', { completes: ['invite'], notes: ['p-sonouchi'] }), odd('はい、では土曜日の六時に伺います。', 'night', 'そのうちに là lời xã giao. Tự chốt giờ khiến họ lúng túng.', { completes: ['invite'], notes: ['p-sonouchi'] }), miss('鍋はあまり好きじゃないです。', 'night', 'Người ta mời cho thân, từ chối món ăn nghe hơi phũ.', { notes: ['p-sonouchi'] })])),
    night: scene('room', 900, '', '', '', { narr: '1 giờ sáng. Tầng trên nhảy dây. Đêm thứ tư liên tiếp.', ...ask('Làm gì?', ['Tự lên gõ cửa dễ thành cãi nhau.', 'Có 管理会社.'], [
      good('*Ghi lại ngày giờ, sáng mai gọi công ty quản lý', 'kanri', 'Ở chung cư Nhật, đi qua 管理会社 là cách an toàn và thường gặp nhất.', { notes: ['v-kanri'] }), miss('*Lên tầng trên gõ cửa ngay', 'kanri', '1 giờ sáng gõ cửa người lạ rất dễ thành chuyện lớn.', { notes: ['v-kanri'] }), miss('*Lấy chổi gõ lên trần', 'kanri', 'Giờ thì có hai người gây ồn. Hàng xóm khác cũng thức luôn.', { notes: ['v-kanri'] })]) }),
    kanri: scene('room', 1100, kanri, 'はい、さくら管理でございます。いかがなさいましたか。', 'Vâng, công ty quản lý Sakura xin nghe. Có chuyện gì vậy ạ?', cloze('Trình bày mà không buộc tội.', '上の階の方の足音が、夜中に＿＿、少し困っているんですが。', ['Tiếng vọng xuống: 響く', '響いて = vang xuống'], [
      good('響いて', 'reply', '音が響く = tiếng vang. 少し困っている đủ để họ hiểu là nghiêm trọng.', { completes: ['noise'], notes: ['p-komatte'] }), miss('叫んで', 'reply', '叫ぶ = la hét. Tiếng chân thì không la hét.', { notes: ['p-komatte'] }), miss('届けて', 'reply', '届ける = mang tới, giao tới.', { notes: ['p-komatte'] })])),
    reply: scene('room', 1100, kanri, 'ご不便をおかけしております。では、お部屋番号は伏せたうえで、全戸に注意喚起の文書をお配りいたします。', 'Xin lỗi vì sự bất tiện. Vậy chúng tôi sẽ phát thông báo nhắc nhở tới tất cả các căn hộ, không nêu số phòng của anh/chị.', ask('Nghĩa là sao?', ['伏せる = giấu đi', '全戸 = mọi căn hộ'], [
      good('*Nhắc chung cả tòa nhà, không để lộ là ai phản ánh', 'fin', '伏せる = không nêu ra. 注意喚起 = nhắc nhở. Đúng kiểu tờ giấy dán ngoài hành lang.', { notes: ['p-fuseta'] }), miss('*Báo với tầng trên rằng bạn phàn nàn', 'fin', '伏せたうえで = giấu số phòng rồi mới làm.', { notes: ['p-fuseta'] }), miss('*Từ chối giải quyết', 'fin', 'お配りいたします = chúng tôi sẽ phát thông báo.', { notes: ['p-fuseta'] })])),
    fin: scene('main', 860, sato, 'おはよう。昨日はよく眠れた？ これ、煮物、作りすぎちゃったから。', 'Chào buổi sáng. Hôm qua ngủ ngon không? Cái này, món kho, tôi lỡ nấu nhiều quá.', { narr: '"Lỡ nấu nhiều quá". Bạn mỉm cười. Lần này thì bạn hiểu ngay.', end: true }),
  },
  notes: {
    'p-yoserarete': phrase('ご意見が寄せられております', 'Có người phàn nàn. Câu mở đầu quen thuộc của thông báo trong tòa nhà.'),
    'p-osewa': phrase('これからお世話になります', 'Câu chào khi mới chuyển tới, mới vào công ty.'),
    'p-kimochi': phrase('ほんの気持ちですが', 'Khi tặng quà nhỏ. Tự nhiên hơn つまらないものですが trong đời thường.'),
    'p-nigiyaka': phrase('にぎやかでいいですね', 'Tùy ngữ cảnh có thể là lời nhắc "ồn quá". Để ý thời gian đi kèm: 夜遅くまで.'),
    'p-teshimatte': phrase('〜てしまって、すみません', 'Xin lỗi vì việc lỡ làm. Không cần thanh minh dài.'),
    'v-kairan': vocab('回覧板', 'Tập thông báo khu phố chuyền tay từng nhà. なるべく早めに = càng sớm càng tốt.'),
    'v-chonaikai': vocab('町内会／自治会', 'Hội khu phố: lo dọn dẹp, lễ hội, phòng tai họa. Tham gia tự nguyện.'),
    'p-sonouchi': phrase('そのうちに／今度ぜひ', 'Lời mời xã giao, chưa hẹn cụ thể. Đáp vui vẻ là đủ.'),
    'v-kanri': vocab('管理会社／大家さん', 'Công ty quản lý / chủ nhà. Gọi họ khi ồn, hỏng hóc, rò nước.'),
    'p-komatte': phrase('少し困っているんですが', 'Phàn nàn lịch sự: nêu tình trạng, để bên kia tự đề nghị giải pháp.'),
    'p-fuseta': phrase('〜を伏せたうえで', 'Giấu thông tin đó rồi mới làm. 名前を伏せる = ẩn tên.'),
  },
});
