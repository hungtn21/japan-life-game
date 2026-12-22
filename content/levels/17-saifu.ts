import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const omawari = '警察官', card = 'カード会社';
export default level({
  id: '17-saifu', chapter: 4, rate: 1.15, timer: 22, title: 'Mất ví', titleJa: '財布をなくした',
  intro: '19:20. Bạn ăn tối ở quán gần cổng Đông tới 18:30, mua trà ở máy bán hàng lúc 18:40, và giờ thì túi áo trống không. Ví da nâu gập đôi, bên trong có khoảng 8.000 yên, thẻ tín dụng và 在留カード.',
  missions: [main('stop', 'Khóa thẻ tín dụng'), main('report', 'Nộp giấy báo mất'), side('retrace', 'Tìm ở đúng nơi trước'), side('detail', 'Mô tả ví chính xác'), side('verify', 'Chứng minh ví là của mình')],
  places: {
    main: { theme: 'street', width: 2500, props: [prop('building', 420, '食堂', { c: '#c98f6a', id: 'diner', label: 'Quán ăn lúc nãy', w: 320 }), prop('vending', 860, '', { id: 'vending', label: 'Máy bán hàng' }), prop('lamp', 1060), prop('koban', 1480, '交番', { id: 'koban', label: 'Đồn cảnh sát' }), prop('tree', 1880), prop('building', 2200, '駅', { c: '#7f93b8', w: 320 })], npcs: [] },
    koban: { theme: 'office', width: 1900, props: [prop('counter', 960, '交番', { w: 420, c: '#3a5a94' }), prop('poster', 460, '落とし物は\n交番へ', { c: '#3a5a94' }), prop('clock', 1340), prop('phone', 1500)], npcs: [npc(omawari, 'police', 960, { behind: true })] },
    room: { theme: 'room', width: 1900, props: [prop('window', 540, 'night'), prop('sofa', 900, ''), prop('phone', 1240)] },
  },
  start: 'panic',
  scenes: {
    panic: scene('main', 1180, '', '', '', walk('Bạn nhớ lần cuối mình cầm ví là lúc nào? Quay lại đó trước.', { vending: 'vend', diner: 'diner', koban: 'toEarly' })),
    diner: scene('main', 560, '店員', 'お財布ですか。いえ、こちらにはございませんでした。お会計の後、お持ちになっていましたよ。', 'Ví ạ? Không, ở đây không có. Sau khi thanh toán tôi thấy anh/chị vẫn cầm mà.', { next: 'vend' }),
    toEarly: scene('main', 1480, omawari, 'なるほど。最後にお財布を使ったのは、どちらですか。', 'Ra vậy. Lần cuối anh/chị dùng ví là ở đâu?', { narr: 'À đúng rồi, máy bán hàng. Bạn chạy đi xem trước.', next: 'vend2' }),
    vend: scene('main', 860, '', '', '', { narr: 'Lần cuối cầm ví là ở đây, lúc 18:40. Không có gì trên nóc máy, dưới đất cũng không.', completes: ['retrace'], next: 'first' }),
    vend2: scene('main', 860, '', '', '', { narr: 'Không thấy ví đâu cả.', next: 'first' }),
    first: scene('main', 960, '', '', '', ask('Trong ví có thẻ tín dụng. Việc gấp nhất lúc này?', ['Việc nào chậm một phút là có thể mất tiền?'], [
      good('*Gọi công ty thẻ để khóa thẻ', 'card', 'Khóa thẻ trước, vì kẻ xấu có thể dùng ngay. Các hãng thẻ nhận báo mất 24/24.', { notes: ['v-teishi'] }), miss('*Đăng lên mạng xã hội hỏi có ai nhặt được không', 'card', 'Có thể làm sau. Khóa thẻ là việc không chờ được.', { notes: ['v-teishi'] }), miss('*Về nhà ngủ, mai tính', 'card', 'Mỗi giờ trôi qua thẻ vẫn dùng được.', { notes: ['v-teishi'] })])),
    card: scene('main', 960, card, '紛失・盗難デスクでございます。いつ、どちらで紛失されたか、お分かりになりますか。', 'Bộ phận tiếp nhận mất, trộm thẻ xin nghe. Anh/chị có biết mất khi nào, ở đâu không ạ?', order('Trả lời.', '今日の/18時40分ごろ/駅の近くで財布ごと/なくしました', ['財布ごと = mất luôn cả ví'],
      good('*Rõ thời gian, địa điểm', 'cardcheck', '〜ごと = cùng với cả. 財布ごと = mất nguyên cả ví.', { notes: ['p-goto'] }), miss('*Nói lộn xộn', 'cardcheck', 'Thời gian → địa điểm → mất cái gì → なくしました.', { notes: ['p-goto'] }))),
    cardcheck: scene('main', 960, card, 'ただいま、カードのご利用を停止いたしました。なお、十八時四十分以降のご利用は確認されておりません。再発行をご希望でしょうか。', 'Chúng tôi vừa khóa thẻ. Từ 18:40 trở đi không ghi nhận giao dịch nào. Anh/chị có muốn cấp lại thẻ không ạ?', ask('Bạn đáp thế nào?', ['再発行 = cấp lại'], [
      good('はい、再発行をお願いします。', 'goKoban', 'Thẻ đã khóa, chưa ai dùng. Thở được rồi.', { completes: ['stop'], notes: ['v-saihakko'] }), miss('えっ、誰かが使ったんですか？', 'goKoban', '確認されておりません = không ghi nhận. Tức là chưa ai dùng.', { completes: ['stop'], notes: ['v-saihakko'] })])),
    goKoban: scene('main', 960, '', '', '', walk('Giờ tới đồn cảnh sát.', { koban: 'koban' }, { blocked: { diner: 'Quán không có ví của bạn.', vending: 'Đã tìm ở đây rồi.' } })),
    koban: scene('koban', 800, omawari, 'どうされました？', 'Có chuyện gì vậy?', cloze('Nói ngay việc chính.', '財布を＿＿しまったんですが、届いていませんか。', ['Đánh rơi / làm mất.'], [
      good('落として', 'form', '落としてしまった = lỡ đánh rơi. 届いていませんか = có ai mang tới không.', { notes: ['p-otoshite'] }), miss('落ちて', 'form', '落ちる là tự động từ (vật tự rơi). Có を thì phải là 落とす.', { notes: ['p-otoshite'] }), miss('落とされて', 'form', 'Bị động: nghe như ai đó làm rơi ví của bạn.', { notes: ['p-otoshite'] })])),
    form: scene('koban', 800, omawari, '今のところ、届いていませんね。遺失届を出しておきましょう。こちらにご記入ください。', 'Hiện giờ thì chưa có ai mang tới. Ta cứ nộp giấy báo mất nhé. Anh/chị điền vào đây.', form('Điền 遺失届.', [['日時', '18:40〜19:20の間/18:00〜18:30の間', 0], ['場所', '駅東口の自動販売機付近/食堂の店内', 0], ['特徴', '茶色・革・二つ折り/黒・布・長財布', 0], ['現金', '約8,000円/約18,000円', 0], ['在中品', 'クレジットカード、在留カード/運転免許証、鍵', 0]], ['二つ折り = gập đôi, 革 = da', '在中品 = đồ bên trong'],
      good('*Giấy báo chính xác', 'number', 'Càng cụ thể thì càng dễ khớp với đồ nhặt được.', { completes: ['detail', 'report'], notes: ['v-ishitsu', 'l-otoshimono'] }), miss('*Có chỗ sai', 'number', 'Lần cuối thấy ví là ở máy bán hàng. Ví nâu, da, gập đôi, khoảng 8.000 yên.', { completes: ['report'], notes: ['v-ishitsu', 'l-otoshimono'] }))),
    number: scene('koban', 800, omawari, 'こちらが受理番号です。見つかりましたら、こちらからお電話します。あと、在留カードは、見つからなければ入管で再交付の手続きが必要になりますからね。', 'Đây là số tiếp nhận. Tìm thấy tôi sẽ gọi. Với lại, thẻ cư trú nếu không tìm thấy thì phải làm thủ tục cấp lại ở cục nhập cảnh nhé.', ask('Bạn hiểu là phải làm gì?', ['〜なければ = nếu không', '入管 = cục xuất nhập cảnh'], [
      good('*Giữ số này. Không tìm thấy thẻ cư trú thì ra 入管 làm lại', 'wait', '受理番号 cũng cần khi làm lại giấy tờ, nên chụp ảnh lại.', { notes: ['v-nyukan'] }), miss('*Cảnh sát sẽ làm lại thẻ cư trú cho tôi', 'wait', 'Thẻ cư trú do 入管 cấp lại, tự mình phải tới.', { notes: ['v-nyukan'] }), miss('*Phải gọi lại cho đồn mỗi ngày', 'wait', 'こちらからお電話します = phía họ sẽ gọi.', { notes: ['v-nyukan'] })])),
    wait: scene('room', 1100, omawari, '東口交番です。お財布らしきものが届いているんですが、確認のため、中に何が入っていたか、教えていただけますか。', 'Đồn cổng Đông đây. Có người mang tới một thứ có vẻ là ví của anh/chị. Để xác nhận, anh/chị cho biết trong đó có gì được không?', { narr: '21:05. Điện thoại reo. Số lạ.', ...ask('Bạn đáp thế nào?', ['〜らしきもの = thứ có vẻ là', 'Họ đang kiểm tra bạn có đúng là chủ không.'], [
      good('現金約八千円と、クレジットカード、それからグエンの名前の在留カードです。', 'pickup', 'Nêu đồ có tên mình là bằng chứng mạnh nhất.', { completes: ['verify'], notes: ['p-rashiki'] }), miss('はい、私のです！今すぐ行きます！', 'pickup', 'Vui quá quên trả lời. Họ hỏi bên trong có gì.', { notes: ['p-rashiki'] }), miss('分かりません。開けてみてください。', 'pickup', 'Nói vậy thì khó chứng minh ví là của bạn.', { notes: ['p-rashiki'] })]) }),
    pickup: scene('koban', 800, omawari, '近くの高校生が届けてくれましてね。お礼は結構ですって、名前も言わずに帰りましたよ。', 'Một học sinh cấp ba gần đây mang tới. Bảo không cần cảm ơn, rồi về luôn không để lại tên.', ask('Bạn nói gì?', ['お伝えください thì họ đã về rồi. Cảm ơn người trước mặt vậy.'], [
      good('本当に助かりました。いろいろとありがとうございました。', 'fin', '助かりました = may quá, được cứu rồi. Mang nhiều cảm xúc hơn ありがとう.', { notes: ['p-tasukari'] }), miss('お礼は結構です。', 'fin', 'Đó là lời của em học sinh. Bạn thì phải cảm ơn chứ.', { notes: ['p-tasukari'] }), odd('お金はありますか。', 'fin', 'Hỏi được, nhưng cảm ơn trước đã.', { notes: ['p-tasukari'] })])),
    fin: scene('main', 1300, '', '', '', { narr: '8.000 yên còn nguyên. Kẹp trong ví có mảnh giấy nhỏ: "気をつけてね". Bạn đứng dưới đèn đường, đọc đi đọc lại.', end: true }),
  },
  notes: {
    'v-teishi': vocab('利用停止／紛失／盗難', 'Khóa thẻ / làm mất / bị trộm. Lưu sẵn số khẩn của hãng thẻ.'),
    'p-goto': phrase('財布ごとなくしました', '〜ごと = nguyên cả. 皮ごと食べる = ăn cả vỏ.'),
    'v-saihakko': vocab('再発行／再交付', 'Cấp lại (thẻ) / cấp lại (giấy tờ nhà nước).'),
    'p-otoshite': phrase('〜を落としてしまったんですが', 'Mẫu báo mất đồ. 落とす có を, 落ちる có が.'),
    'v-ishitsu': vocab('遺失届／特徴／二つ折り', 'Giấy báo mất / đặc điểm / gập đôi.'),
    'v-nyukan': vocab('入管／受理番号', 'Cục xuất nhập cảnh / số tiếp nhận.'),
    'p-rashiki': phrase('〜らしきもの', 'Thứ có vẻ là. Cách nói thận trọng của cảnh sát, tin tức.'),
    'p-tasukari': phrase('助かりました', 'Cảm ơn khi được giúp lúc khó khăn.'),
    'l-otoshimono': life('Đồ thất lạc ở Nhật', 'Báo ở đồn cảnh sát, 交番, hoặc qua điện thoại, trên mạng tùy tỉnh. Đồ nhặt được thường được giữ 3 tháng.', 'https://www.pref.ibaraki.jp/kenkei/a06_shinsei/lost_property/lost_property.html'),
  },
});
