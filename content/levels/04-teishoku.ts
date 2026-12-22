import { ask, cloze, good, item, level, life, main, miss, npc, odd, phrase, prop, scene, side, vocab, walk } from './_dsl';

const ten = '店員';
export default level({
  id: '04-teishoku', chapter: 1, rate: 1, title: 'Quán cơm có máy bán vé', titleJa: '食券の定食屋',
  intro: 'Giờ nghỉ trưa, bạn vào một quán cơm nhỏ. Bạn không ăn được thịt lợn và chỉ có 40 phút.',
  missions: [main('eat', 'Ăn một suất đủ cơm, không có thịt lợn'), side('ask', 'Hỏi được về thành phần món ăn'), side('water', 'Tự lấy nước'), side('polite', 'Chào quán khi về')],
  places: { main: { theme: 'diner', width: 2300,
    props: [prop('door', 260, '出口', { id: 'door', label: 'Cửa ra' }), prop('machine', 620, '食券', { id: 'kenbai', label: 'Máy bán vé', c: '#b3392d', w: 170 }), prop('poster', 860, '本日の\n日替わり\n生姜焼き', { c: '#b3392d', id: 'menu', label: 'Tờ thực đơn' }), prop('table', 1120, '', { id: 'seat', label: 'Bàn trống' }), prop('counter', 1560, '返却口', { w: 420, c: '#b3392d' }), prop('water', 1930, 'お水', { id: 'water', label: 'Bình nước' }), prop('window', 1160)],
    npcs: [npc(ten, 'chef', 1500, { behind: true, id: 'chef', label: 'Nhân viên' })] } },
  items: {
    karaage: item('kenbai', 'ticket', '#e0a020', '唐揚げ', '鶏の唐揚げ定食', 'ご飯・味噌汁・小鉢付き', 'Suất gà rán, kèm cơm, súp miso và món nhỏ.', 880, 'good', '定食 là suất đủ cơm canh. 鶏 = gà.', { one: true, notes: ['v-teishoku'] }),
    shoga: item('kenbai', 'ticket', '#b3392d', '生姜焼き', '生姜焼き定食', '豚ロース使用　ご飯おかわり自由', 'Suất thịt lợn xào gừng. Dùng thịt thăn lợn, cơm thêm thoải mái.', 850, 'miss', '豚 = lợn. Bạn không ăn được thịt lợn.', { one: true, notes: ['v-teishoku'] }),
    tanpin: item('kenbai', 'ticket', '#5a7f8c', '単品', '唐揚げ（単品）', 'おかずのみ', 'Chỉ có món gà rán, không cơm canh.', 450, 'miss', '単品 = gọi riêng món. おかずのみ = chỉ có thức ăn, không cơm.', { one: true, notes: ['v-teishoku'] }),
  },
  signs: { menu: { title: 'Món trong ngày', ja: '本日の日替わり　生姜焼き（豚肉）', narr: '日替わり là món đổi mỗi ngày. Hôm nay có chữ 豚.', notes: ['v-higawari'] } },
  start: 'welcome',
  scenes: {
    welcome: scene('main', 400, ten, 'いらっしゃいませ。恐れ入りますが、先に食券をお買い求めください。', 'Kính chào quý khách. Xin lỗi, mời quý khách mua vé ăn trước ạ.', ask('Bạn đi đâu?', ['先に = trước tiên', 'お買い求めください = 買ってください (lịch sự)', '食券 = vé ăn, mua ở máy.'], [
      good('*Tới máy bán vé', 'buy', '食券 = vé đổi món. お買い求めください là cách nói lịch sự của 買ってください.', { spot: 'kenbai', notes: ['v-shokken'] }),
      miss('*Ngồi luôn vào bàn trống', 'sat', 'Quán dạng này phải mua vé trước rồi mới ngồi.', { spot: 'seat', notes: ['v-shokken'] })])),
    sat: scene('main', 990, ten, 'お客様、食券はあちらの機械でお願いします。', 'Thưa quý khách, vé ăn mua ở máy đằng kia ạ.', { narr: 'Bạn đợi hai phút mà không ai ra gọi món.', next: 'buy' }),
    buy: scene('main', 620, '', '', '', walk('Chọn món ở máy bán vé, rồi đưa vé cho nhân viên ở quầy.', { chef: 'ticket' }, { shop: true, need: 'Bạn chưa có vé ăn.', blocked: { door: 'Đói lắm rồi, ăn đã.', water: 'Mua vé đã rồi lấy nước sau.' } })),
    ticket: scene('main', 1365, ten, '食券お預かりします。ご飯は大盛り無料ですが、いかがなさいますか。', 'Tôi xin nhận vé ạ. Cơm được lấy suất lớn miễn phí, quý khách có dùng không ạ?', ask('Bạn đáp thế nào?', ['大盛り = suất lớn', '無料 = miễn phí', 'Lấy hay không đều được, miễn là trả lời rõ.'], [
      good('普通でお願いします。', 'ingredient', '普通で = suất thường. Rõ ràng, không gây hiểu lầm.', { notes: ['p-de2'] }),
      good('じゃあ、大盛りで。', 'ingredient', 'じゃあ、〜で: quyết định nhẹ nhàng, tự nhiên.', { notes: ['p-de2'] }),
      odd('大丈夫です。', 'ingredient', 'Nhân viên khựng lại: 大丈夫 là lấy hay không? Nên nói rõ 普通で.', { notes: ['p-de2'] })], { pays: true })),
    ingredient: scene('main', 1365, '', '', '', { narr: 'Để chắc chắn, bạn hỏi thêm về nước sốt.', ...cloze('Hỏi xem sốt có thịt lợn không.', 'すみません、このたれに豚肉は＿＿いますか。', ['Thịt "có ở trong" sốt: tự động từ.', '入る (nằm trong) và 入れる (cho vào).', 'Hỏi thành phần dùng 入っています.'], [
      good('入って', 'self', '〜が入っています = có trong đó. Câu hỏi thành phần quen thuộc nhất.', { completes: ['ask'], notes: ['p-haitte'] }),
      odd('入れて', 'self', '入れています = (ai đó) đang cho vào. Vẫn hiểu, nhưng hỏi thành phần thì dùng 入っています.', { completes: ['ask'], notes: ['p-haitte'] }),
      miss('入られて', 'self', 'Đây là thể bị động/kính ngữ của 入る. Thịt lợn không cần kính ngữ.', { notes: ['p-haitte'] })]) }),
    self: scene('main', 1365, ten, 'いえ、入っておりませんよ。お水とお箸はセルフサービスとなっております。', 'Không có đâu ạ. Nước và đũa quý khách tự phục vụ ạ.', ask('Bạn làm gì?', ['セルフサービス = tự phục vụ', 'Nước để ở đâu nhỉ?', 'Có bình nước ở bên phải.'], [
      good('*Tự đi lấy nước', 'served', 'セルフ = tự lấy. Nước lọc ở quán Nhật thường miễn phí.', { spot: 'water', completes: ['water'], notes: ['v-self'] }),
      miss('*Ngồi chờ nhân viên mang nước', 'served', 'セルフサービス là khách tự lấy.', { spot: 'seat', notes: ['v-self'] })])),
    served: scene('main', 990, '', '', '', { branch: { item: 'karaage', then: 'wrong', else: 'regret' } }),
    regret: scene('main', 990, ten, 'お待たせしました。ごゆっくりどうぞ。', 'Xin lỗi để quý khách đợi lâu. Mời quý khách dùng bữa thong thả.', { narr: 'Món ra rồi, nhưng nhìn kỹ thì... không phải suất bạn cần. Bạn nhìn lại cuống vé: đúng là mình bấm nhầm.', next: 'leave' }),
    wrong: scene('main', 990, ten, 'お待たせしました。生姜焼き定食です。', 'Xin lỗi để quý khách đợi lâu. Suất thịt lợn xào gừng đây ạ.', { ...ask('Bạn gọi món này à? Nói gì đây?', ['Nghe kỹ tên món.', '生姜焼き là thịt lợn. Bạn gọi 唐揚げ.', 'Nói nhẹ nhàng rằng món khác với món đã gọi.'], [
      good('すみません、頼んだものと違うみたいなんですが。', 'swap', '〜みたいなんですが: "hình như ... ạ". Báo lỗi mà không làm ai khó xử.', { completes: ['eat'], notes: ['p-mitai'] }),
      odd('違います。これは頼んでいません！', 'swap', 'Đúng ý nhưng gắt. Thêm すみません và 〜みたいなんですが sẽ êm hơn nhiều.', { completes: ['eat'], notes: ['p-mitai'] }),
      miss('*Im lặng, chắc họ đúng', 'swallow', '生姜焼き là thịt lợn. Nhầm món thì cứ nói, họ sẽ đổi.', { notes: ['p-mitai'] })]) }),
    swap: scene('main', 990, ten, '大変失礼いたしました。すぐにお取り替えいたします。', 'Thành thật xin lỗi. Tôi sẽ đổi ngay ạ.', { narr: 'Hai phút sau, đĩa gà rán nóng giòn được bưng ra.', next: 'leave' }),
    swallow: scene('main', 990, '', '', '', { narr: 'Bạn ăn hết cơm và súp, để nguyên đĩa thịt. Vẫn đói.', next: 'leave' }),
    leave: scene('main', 990, ten, 'お済みの食器は、返却口までお願いします。', 'Bát đĩa dùng xong, mời quý khách mang tới quầy trả ạ.', { narr: 'Bạn mang khay tới quầy 返却口.', ...ask('Trước khi ra về, bạn nói...', ['Tiền đã trả ở máy rồi.', 'Có một câu chào quen thuộc sau bữa ăn.', 'ごちそうさま...'], [
      good('ごちそうさまでした。', 'fin', 'Nói với quán khi ra về, vừa cảm ơn vừa chào.', { completes: ['polite'], notes: ['p-gochiso', 'l-tax'] }),
      miss('お会計お願いします。', 'fin', 'Bạn trả tiền ở máy bán vé rồi.', { notes: ['p-gochiso', 'l-tax'] }),
      miss('お疲れ様でした。', 'fin', 'Câu này nói với đồng nghiệp, không nói với quán ăn.', { notes: ['p-gochiso', 'l-tax'] })]) }),
    fin: scene('main', 400, ten, 'ありがとうございました。またお越しくださいませ。', 'Cảm ơn quý khách. Hẹn gặp lại quý khách.', { end: true }),
  },
  notes: {
    'v-teishoku': vocab('定食／単品', 'Suất đủ cơm canh / gọi riêng một món. 〜付き = kèm theo, 〜のみ = chỉ có.'),
    'v-higawari': vocab('日替わり', 'Đổi theo ngày. 日替わり定食 thường rẻ và ra món nhanh.'),
    'v-shokken': vocab('食券', 'Vé ăn mua ở máy, đưa cho nhân viên. Trả tiền trước, nên ăn xong là về.'),
    'p-de2': phrase('普通で／大盛りで', 'Trả lời bằng lựa chọn cụ thể + で. Tránh 大丈夫です khi người ta hỏi chọn cái nào.'),
    'p-haitte': phrase('〜は入っていますか', 'Hỏi thành phần. Người dị ứng nên thuộc câu này: 卵は入っていますか.'),
    'v-self': vocab('セルフサービス／返却口', 'Tự phục vụ / quầy trả bát đĩa.'),
    'p-mitai': phrase('頼んだものと違うみたいなんですが', '"Hình như khác món tôi gọi ạ". Dùng được ở mọi quán.'),
    'p-gochiso': phrase('ごちそうさまでした', 'Nói sau bữa ăn, và nói với quán khi về.'),
    'l-tax': life('Ăn tại chỗ hay mang về', 'Ăn tại quán chịu thuế 10%, mang về chịu 8%, nên nhân viên hay hỏi 店内でお召し上がりですか. Mức thuế có thể thay đổi.', 'https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/qa/02-02.pdf'),
  },
});
