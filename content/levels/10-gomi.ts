import { ask, form, good, level, life, main, miss, npc, order, phrase, prop, scene, side, vocab } from './_dsl';

const rinjin = '近所の人', uketsuke = '受付センター';
export default level({
  id: '10-gomi', chapter: 2, rate: 1.05, title: 'Phân loại rác', titleJa: 'ゴミの分別',
  intro: 'Sáng thứ Ba, 7:30. Sau khi chuyển nhà, bạn có cả đống rác: chai nhựa, hộp pizza dính dầu, sạc dự phòng hỏng, và một kệ sách cao 180cm.',
  missions: [main('sort', 'Phân loại đúng'), main('out', 'Đổ đúng loại của hôm nay'), side('neighbor', 'Giữ hòa khí với hàng xóm'), side('big', 'Đăng ký bỏ kệ sách'), side('battery', 'Bỏ sạc dự phòng an toàn')],
  bill: 800, billLabel: 'Phiếu xử lý rác cỡ lớn',
  places: {
    main: { theme: 'street', width: 2300, props: [prop('house', 420, 'さくら荘', { c: '#a07a5c' }), prop('poster', 760, '月木：燃える\n火：資源\n第2水：\n燃えない', { id: 'cal', label: 'Lịch đổ rác', w: 170, c: '#1c8c78' }), prop('bin', 1010, '燃える', { id: 'burn', label: 'Rác cháy được', c: '#e8643c' }), prop('bin', 1190, '資源', { id: 'recycle', label: 'Rác tái chế', c: '#1c8c78' }), prop('bin', 1370, '燃えない', { id: 'nonburn', label: 'Rác không cháy', c: '#5a6f9c' }), prop('tree', 1950), prop('lamp', 1520)], npcs: [npc(rinjin, 'neighbor', 1690)] },
    room: { theme: 'room', width: 1900, props: [prop('window', 520), prop('boxes', 860, '本'), prop('shelf', 1300, '本棚', { c: '#a07a5c' }), prop('table', 700, '')] },
    shop: { theme: 'shop', width: 2000, props: [prop('shelf', 480, '家電'), prop('bin', 1100, '電池\n回収', { id: 'box', label: 'Thùng thu hồi pin', c: '#e0a020' }), prop('counter', 1500, 'レジ', { w: 320, c: '#e05a7a', id: 'reji', label: 'Quầy thu ngân' })], npcs: [npc('店員', 'clerkA', 1500, { behind: true })] },
  },
  signs: { cal: { title: 'Lịch đổ rác', ja: '収集日の朝8時までに出してください。前日の夜には出さないでください。', narr: 'Thứ Hai và Năm: rác cháy được. Thứ Ba: rác tái chế. Thứ Tư tuần thứ hai: rác không cháy.', notes: ['p-madeni'] } },
  start: 'sort',
  scenes: {
    sort: scene('room', 620, '', '', '', { narr: 'Phân loại trước khi mang xuống.', ...form('Mỗi thứ thuộc loại nào?', [['ペットボトル（洗ったもの）', '資源/燃えるゴミ/粗大ゴミ', 0], ['ペットボトルのキャップ', '外して別にする/付けたまま出す', 0], ['油で汚れたピザの箱', '燃えるゴミ/資源（古紙）', 0], ['モバイルバッテリー', '回収ボックスへ/燃えないゴミ/燃えるゴミ', 0], ['高さ180cmの本棚', '粗大ゴミ/燃えないゴミ', 0]], ['粗大ゴミ = rác cỡ lớn, phải đăng ký', 'Giấy dính dầu không tái chế được.'],
      good('*Phân loại chuẩn', 'down', 'Chai rửa sạch, tháo nắp. Giấy dính dầu là rác cháy được. Pin thì tuyệt đối không bỏ chung.', { completes: ['sort'], notes: ['v-bunbetsu', 'l-battery'] }), miss('*Có món sai loại', 'mistake', 'Giấy dính dầu không tái chế được, pin phải bỏ thùng thu hồi, đồ lớn phải đăng ký.', { notes: ['v-bunbetsu', 'l-battery'] })) }),
    mistake: scene('room', 620, '', '', '', { narr: 'Bạn mở trang web của thành phố, dò từng món và xếp lại một túi.', next: 'down' }),
    down: scene('main', 560, '', '', '', { narr: '7:40. Bạn xuống điểm tập kết với ba túi: chai nhựa, hộp pizza, đồ không cháy.', ...ask('Hôm nay thứ Ba. Bỏ túi vào đâu?', ['Xem lịch trên tường.', '火 = thứ Ba', '火：資源.'], [
      good('*Chai nhựa, vào chỗ rác tái chế', 'talk', 'Thứ Ba (火) là ngày 資源. Các túi khác mang về chờ đúng ngày.', { spot: 'recycle', completes: ['out'], notes: ['p-madeni'] }),
      miss('*Hộp pizza, vào chỗ rác cháy được', 'sticker', 'Rác cháy được chỉ thu thứ Hai và thứ Năm.', { spot: 'burn', notes: ['p-madeni'] }),
      miss('*Đồ không cháy, vào chỗ rác không cháy', 'sticker', 'Rác không cháy chỉ thu thứ Tư tuần thứ hai.', { spot: 'nonburn', notes: ['p-madeni'] })]) }),
    sticker: scene('main', 1190, rinjin, 'あ、それ、今日は回収しない日ですよ。', 'À, loại đó hôm nay không thu đâu.', { narr: 'May mà có người nhắc, không thì túi sẽ bị dán giấy vàng và để lại. Bạn đổi sang túi chai nhựa.', completes: ['out'], next: 'talk' }),
    talk: scene('main', 1555, rinjin, '最近、前の日の夜に出す人がいるみたいでねえ。カラスが来ちゃって、困ってるのよ。', 'Dạo này hình như có người đem đổ từ tối hôm trước ấy. Quạ tới bới, khổ lắm.', { narr: 'Tối qua bạn có để tạm một túi ở đây...', ...ask('Bạn đáp thế nào?', ['Người Nhật ít khi nói thẳng "là bạn đấy".', '前の日の夜 = tối hôm trước', 'Nhận lỗi và hứa.'], [
      good('すみません、それ、私かもしれません。これから朝に出します。', 'call', 'Hiểu ý trong câu nói vòng và nhận lỗi. Hàng xóm sẽ quý bạn hơn hẳn.', { completes: ['neighbor'], notes: ['p-mitaide'] }),
      miss('へえ、ひどい人がいますね。', 'call', 'Rất có thể họ đang nói khéo về chính bạn.', { notes: ['p-mitaide'] }),
      miss('カラスはどこですか。', 'call', 'Vấn đề không phải con quạ, mà là túi rác để từ tối.', { notes: ['p-mitaide'] })]) }),
    call: scene('room', 1100, uketsuke, 'はい、粗大ゴミ受付センターです。品目と、おおよそのサイズをお願いします。', 'Vâng, trung tâm tiếp nhận rác cỡ lớn xin nghe. Xin cho biết món đồ và kích thước ước chừng ạ.', order('Ghép câu trả lời.', '本棚で/高さが/180センチ/幅が/80センチです', ['品目 = tên món', 'Món đồ nói trước, kích thước sau.', '高さ = cao, 幅 = rộng.'],
      good('*Trả lời gọn gàng', 'ticket', 'Món đồ + で, rồi từng kích thước. Đo sẵn trước khi gọi thì rất nhanh.', { notes: ['v-sodai'] }), miss('*Nói lộn xộn', 'ticket', 'Trình tự: món gì, cao bao nhiêu, rộng bao nhiêu.', { notes: ['v-sodai'] }))),
    ticket: scene('room', 1100, uketsuke, '八百円の処理券を、コンビニでお買い求めのうえ、お名前を書いて、見えるところに貼ってください。収集は、来週の金曜日、朝八時までにお出しください。', 'Quý khách mua phiếu xử lý 800 yên ở conbini, ghi tên, dán vào chỗ dễ thấy. Ngày thu là thứ Sáu tuần sau, xin đem ra trước 8 giờ sáng ạ.', form('Ghi lại cho đúng.', [['買うもの', '処理券 800円/処理券 300円', 0], ['買う場所', 'コンビニ/市役所', 0], ['貼る場所', '見えるところ/箱の中', 0], ['出す日', '来週の金曜日/今週の金曜日', 0]], ['処理券 = phiếu xử lý, 貼る = dán', '来週 = tuần sau'],
      good('*Ghi đúng hết', 'buy', 'Bốn ý trong một hơi. Vừa nghe vừa ghi là cách tốt nhất khi gọi điện.', { completes: ['big'], notes: ['v-shoriken'] }), miss('*Ghi sai vài chỗ', 'buy', 'Phiếu 800 yên, mua ở conbini, dán chỗ dễ thấy, thứ Sáu tuần sau.', { notes: ['v-shoriken'] }))),
    buy: scene('shop', 700, '', '', '', { narr: 'Bạn mua phiếu 800 yên. Sẵn tiện ghé cửa hàng điện máy với cục sạc dự phòng hỏng.', ...ask('Bỏ cục sạc ở đâu?', ['回収 = thu hồi', 'Tìm thùng ghi 電池.', 'Không phải thùng rác thường.'], [
      good('*Hỏi nhân viên, rồi bỏ vào thùng 電池回収', 'fin', 'Pin lithium dễ cháy khi bị ép trong xe rác. Cửa hàng điện máy và nhiều thành phố có chỗ thu riêng.', { spot: 'box', completes: ['battery'], notes: ['l-battery'] }),
      miss('*Mang về bỏ vào túi rác không cháy', 'fin', 'Rất nguy hiểm: pin bị ép có thể gây cháy xe rác.', { notes: ['l-battery'] })], { pays: true }) }),
    fin: scene('main', 1555, rinjin, 'あら、おはよう。今日もきれいに分けてあるわね。', 'Ồ, chào buổi sáng. Hôm nay cũng phân loại gọn gàng ghê.', { narr: 'Một tuần sau, kệ sách được mang đi, và bạn có một người hàng xóm hay cười.', end: true }),
  },
  notes: {
    'v-bunbetsu': vocab('燃えるゴミ／燃えないゴミ／資源／粗大ゴミ', 'Cháy được / không cháy / tái chế / cỡ lớn. Mỗi nơi chia một kiểu, luôn xem lịch của khu mình.'),
    'p-madeni': phrase('朝8時までに', 'までに = trước hạn đó. Khác まで (kéo dài đến).'),
    'p-mitaide': phrase('〜人がいるみたいでねえ…', 'Phàn nàn vòng: nói về "ai đó", nhưng có thể là bạn.'),
    'v-sodai': vocab('品目／高さ／幅／奥行き', 'Tên món / cao / rộng / sâu.'),
    'v-shoriken': vocab('処理券を貼る', 'Phiếu trả phí dán lên rác cỡ lớn. 貼る = dán.'),
    'l-battery': life('Pin và sạc dự phòng', 'Pin lithium bỏ lẫn vào rác thường gây cháy. Cách bỏ mỗi nơi một khác, nên xem trang của thành phố mình ở. Có nơi có thùng thu hồi riêng.', 'https://www.env.go.jp/guide/info/ecojin/eye/20240313.html'),
  },
});
