import { ask, cloze, good, level, life, main, miss, npc, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const ekiin = '駅員', hoso = 'アナウンス';
export default level({
  id: '03-train', chapter: 1, rate: 1, title: 'Tàu dừng giữa chừng', titleJa: '運転見合わせ',
  intro: '18:20. Bạn hẹn ăn tối với Mai lúc 19:00 ở ga さくら台. Vừa xuống sân ga thì thấy ai cũng nhìn lên bảng điện.',
  missions: [main('reach', 'Tới ga さくら台'), main('route', 'Tìm được tuyến thay thế'), side('tell', 'Báo trễ cho Mai tử tế'), side('cert', 'Lấy giấy chứng nhận trễ tàu')],
  spare: 220,
  places: {
    main: { theme: 'platform', width: 2300,
      props: [prop('board', 620, '1番線　中央線　運転見合わせ', { w: 480, c: '#1d1d2e', id: 'led', label: 'Bảng điện' }), prop('train', 900, '回送', { c: '#e8643c' }), prop('seats', 1540, '', { c: '#5aa7e0', w: 190 }), prop('vending', 1720), prop('stairs', 2080, '地下鉄', { id: 'subway', label: 'Lối sang tàu điện ngầm' })],
      npcs: [npc(ekiin, 'station', 1400, { id: 'staff', label: 'Nhân viên ga' })] },
    metro: { theme: 'platform', width: 2300,
      props: [prop('board', 520, '急行　18:41', { c: '#c0392b' }), prop('train', 800, '急行　みなと行き', { c: '#c0392b', id: 'express', label: 'Tàu đang đỗ', w: 900 }), prop('board', 1720, '各駅停車　18:46', { c: '#2f6fb5' }), prop('seats', 1620, '', { c: '#5aa7e0', id: 'bench', label: 'Ghế chờ chuyến sau' }), prop('clock', 1360)] },
    exit: { theme: 'station', width: 2000, props: [prop('board', 1000, 'さくら台駅'), prop('gate', 760), prop('counter', 1260, '改札窓口', { w: 300, c: '#2f6fb5' }), prop('plant', 1560)], npcs: [npc(ekiin, 'station', 1260, { behind: true, id: 'staff2', label: 'Nhân viên ga' }), npc('マイ', 'friend', 1760)] },
  },
  signs: { led: { title: 'Bảng điện', ja: '中央線　信号トラブルの影響で運転見合わせ', narr: 'Dòng chữ chạy qua rồi lặp lại. Ai cũng thở dài.', notes: ['v-miawase'] } },
  start: 'announce',
  scenes: {
    announce: scene('main', 700, hoso, 'お知らせいたします。信号トラブルの影響で、中央線は現在、運転を見合わせております。運転再開は、二十時ごろの見込みです。', 'Xin thông báo: do sự cố tín hiệu, tuyến Chuo hiện đang tạm ngừng chạy. Dự kiến chạy lại vào khoảng 20 giờ.',
      ask('Bây giờ là 18:20. Bạn hiểu là...', ['運転を見合わせる là cụm hay gặp nhất khi tàu có sự cố.', '再開 = bắt đầu lại, 見込み = dự kiến', '見合わせる = tạm ngừng.'], [
        good('*Tàu ngừng, khoảng 20 giờ mới chạy lại', 'findstaff', '見合わせる = tạm ngừng, 〜の見込み = dự kiến.', { notes: ['v-miawase'] }),
        miss('*Tàu trễ khoảng 20 phút', 'findstaff', '二十時 là 20 giờ, không phải 20 phút (二十分).', { notes: ['v-miawase'] }),
        miss('*Tàu đổi sang sân ga khác', 'findstaff', 'Không nhắc gì tới 番線. 見合わせる = tạm ngừng.', { notes: ['v-miawase'] })])),
    findstaff: scene('main', 700, '', '', '', walk('Chờ tới 20 giờ thì trễ hẹn mất. Tìm nhân viên ga để hỏi.', { staff: 'askway' }, { blocked: { subway: 'Chưa chắc tuyến này có tới さくら台 không. Hỏi đã.' } })),
    askway: scene('main', 1265, '', '', '', { narr: 'Nhân viên đang bị nhiều người vây quanh. Tới lượt bạn.', ...order('Ghép câu để hỏi đường tới さくら台.', 'さくら台まで/行きたいんですが/どうやって/行けば/いいですか', ['Bắt đầu bằng nơi muốn tới.', '〜たいんですが mở lời trước, câu hỏi để sau.', 'どうやって行けばいいですか = đi thế nào thì được?'],
      good('*Hỏi trôi chảy', 'transfer', '〜んですが + câu hỏi: nêu hoàn cảnh trước, hỏi sau. Rất tự nhiên.', { notes: ['p-ba'] }), miss('*Nói lộn xộn', 'transfer', 'Trật tự: nơi đến, mong muốn, rồi câu hỏi.', { notes: ['p-ba'] })) }),
    transfer: scene('main', 1265, ekiin, 'でしたら、地下鉄で振替輸送を行っております。定期券か切符はお持ちですか。', 'Vậy thì hiện có chuyển khách sang tàu điện ngầm. Quý khách có vé tháng hoặc vé giấy không ạ?', { narr: 'Bạn vào ga bằng tiền nạp sẵn trong Suica.',
      ...ask('Bạn đáp thế nào?', ['振替輸送 = chở khách sang tuyến khác thay thế', '定期券 = vé tháng, 切符 = vé giấy', 'Bạn chỉ dùng tiền nạp trong thẻ.'], [
        good('いえ、Suicaのチャージで入りました。', 'nofree', 'Nói đúng loại vé thì họ mới hướng dẫn đúng.', { notes: ['v-furikae'] }),
        miss('はい、持っています。', 'nofree', 'Thẻ Suica chỉ có tiền nạp không phải 定期券.', { notes: ['v-furikae'] })]) }),
    nofree: scene('main', 1265, ekiin, '申し訳ございません。チャージでのご利用は、振替の対象外となっておりまして…。', 'Xin lỗi quý khách, dùng tiền nạp thì không thuộc diện được chuyển tuyến ạ...', ask('Nghĩa là sao?', ['対象 = đối tượng', '〜外 = ngoài. 対象外 = không thuộc diện.', 'Vẫn đi được tàu điện ngầm, chỉ là không miễn phí.'], [
      good('*Vẫn đi được, nhưng tự trả tiền tuyến kia', 'line', '対象外 = không áp dụng. Bạn đi tàu điện ngầm và trả tiền như bình thường.', { completes: ['route'], notes: ['l-furikae'] }),
      miss('*Được đi miễn phí', 'line', '対象外 là không thuộc diện, tức là không miễn phí.', { completes: ['route'], notes: ['l-furikae'] }),
      miss('*Không được đi tàu điện ngầm', 'line', 'Chỉ là không được miễn phí. Mua vé như thường thì vẫn đi được.', { completes: ['route'], notes: ['l-furikae'] })])),
    line: scene('main', 1500, '', '', '', { narr: 'Trước khi đi, bạn nhắn cho Mai.', ...ask('Chọn tin nhắn.', ['Để ý 止まる và 止める.', '遅れそう = có vẻ sẽ trễ. 遅れるそう = nghe nói sẽ trễ.', 'Tàu tự nó dừng: 止まる.'], [
      good('電車が止まってて、30分くらい遅れそう。ごめん！', 'gosub', '止まっている: tàu đang dừng. 遅れそう: có vẻ sẽ trễ.', { completes: ['tell'], notes: ['p-souda'] }),
      miss('電車を止めてて、30分くらい遅れそう。ごめん！', 'gosub', '止める là chủ động làm cho dừng. Nghe như chính bạn chặn tàu.', { notes: ['p-souda'] }),
      miss('電車が止まってて、30分くらい遅れるそう。ごめん！', 'gosub', '遅れるそう = nghe nói (ai đó) sẽ trễ. Nói về mình thì dùng 遅れそう.', { notes: ['p-souda'] })]) }),
    gosub: scene('main', 1500, '', '', '', walk('Đi sang tàu điện ngầm ở bên phải.', { subway: 'choose' }, { blocked: { staff: 'Bạn hỏi xong rồi.' } })),
    choose: scene('metro', 1240, hoso, '停車中の電車は、急行、みなと行きです。急行は、さくら台には停まりません。さくら台へお越しの方は、次の各駅停車をご利用ください。', 'Tàu đang đỗ là tàu nhanh đi Minato. Tàu nhanh không dừng ở Sakuradai. Quý khách đi Sakuradai vui lòng dùng chuyến tàu chậm kế tiếp.',
      ask('Bạn làm gì?', ['急行 = tàu nhanh, bỏ qua một số ga', '各駅停車 = dừng ở mọi ga', 'Tàu đang đỗ không dừng ở さくら台.'], [
        good('*Ngồi chờ chuyến sau', 'arrive', '急行 bỏ qua ga nhỏ. 各駅停車 (gọi tắt 各停) dừng mọi ga.', { spot: 'bench', cost: 220, completes: ['reach'], notes: ['v-kakutei'] }),
        miss('*Lên ngay tàu đang đỗ', 'passed', 'Tàu này là 急行, không dừng ở さくら台.', { spot: 'express', cost: 220, completes: ['reach'], notes: ['v-kakutei'] })])),
    passed: scene('metro', 1240, '', '', '', { narr: 'Ga さくら台 vụt qua cửa sổ. Bạn xuống ga sau, đi ngược lại, mất thêm 15 phút.', next: 'arrive' }),
    arrive: scene('exit', 900, '', '', '', walk('Tới nơi rồi. Sếp dặn khi trễ tàu nhớ xin giấy. Hỏi nhân viên ở cửa soát vé.', { staff2: 'cert' })),
    cert: scene('exit', 1110, ekiin, 'はい、どうされましたか。', 'Vâng, quý khách cần gì ạ?', cloze('Điền từ đúng.', 'すみません、中央線の＿＿をいただけますか。', ['Giấy chứng minh tàu bị trễ.', '遅延 = chậm trễ, 証明 = chứng nhận', '定期券 là vé tháng, 領収書 là biên nhận.'], [
      good('遅延証明書', 'meet', '遅延証明書 nộp cho công ty hoặc trường khi đi muộn vì tàu.', { completes: ['cert'], notes: ['v-chien'] }),
      miss('領収書', 'meet', '領収書 là biên nhận tiền, không chứng minh việc trễ tàu.', { notes: ['v-chien'] }),
      miss('定期券', 'meet', '定期券 là vé tháng.', { notes: ['v-chien'] })])),
    meet: scene('exit', 1620, 'マイ', '全然大丈夫。私も今来たところ！', 'Không sao đâu. Mình cũng vừa mới tới!', { ...ask('Bạn đáp lại...', ['Mai nói nhẹ đi cho bạn đỡ ngại.', '今来たところ = vừa mới tới', 'Cảm ơn vì đã chờ.'], [
      good('待っててくれてありがとう。行こっか。', 'fin', '〜てくれてありがとう: cảm ơn vì ai đó đã làm gì cho mình.', { notes: ['p-tokoro'] }),
      miss('え、じゃあ私のほうが早い？', 'fin', '今来たところ là câu lịch sự quen thuộc, không cần hiểu theo nghĩa đen.', { notes: ['p-tokoro'] })]) }),
    fin: scene('exit', 1620, '', '', '', { narr: 'Hai người đi ăn mì. Trễ 25 phút, nhưng bữa tối vẫn vui.', end: true }),
  },
  notes: {
    'v-miawase': vocab('運転を見合わせる', 'Tạm ngừng chạy tàu. Đi kèm: 運転再開 (chạy lại), 〜の見込み (dự kiến).'),
    'p-ba': phrase('どうやって行けばいいですか', '〜ばいいですか = làm thế nào thì được. Dùng để xin chỉ dẫn.'),
    'v-furikae': vocab('振替輸送', 'Chuyển khách sang tuyến khác khi tàu dừng vì sự cố.'),
    'p-souda': phrase('遅れそう／遅れるそう', 'Bỏ ます + そう = có vẻ sẽ. Thể thường + そう = nghe nói. 止まる (tự dừng) khác 止める (làm cho dừng).'),
    'v-kakutei': vocab('各駅停車／急行／快速／特急', 'Dừng mọi ga / nhanh / khá nhanh / tốc hành (thường thu thêm tiền).'),
    'v-chien': vocab('遅延証明書', 'Giấy chứng nhận tàu trễ. Nhiều hãng cho tải trên trang web.'),
    'p-tokoro': phrase('今来たところ', '〜たところ = vừa mới. Câu cửa miệng để người đến muộn đỡ ngại.'),
    'l-furikae': life('Tàu dừng mà dùng tiền nạp Suica', 'Vé tháng, vé giấy trong đoạn hiệu lực được đi tuyến thay thế miễn phí. Tiền nạp trong thẻ IC thì không, phải tự trả.', 'https://www.jreast.co.jp/en/suica/ic/use/attention_use/'),
  },
});
