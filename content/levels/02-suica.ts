import { ask, good, level, life, main, miss, npc, odd, phrase, prop, scene, side, vocab, walk } from './_dsl';

const ekiin = '駅員', kikai = '精算機';
export default level({
  id: '02-suica', chapter: 1, rate: 0.95, title: 'Kẹt ở cổng soát vé', titleJa: 'Suicaのチャージ',
  intro: 'Tàu vừa tới ga. Bạn đi công việc cho công ty nên cần biên nhận để được hoàn tiền. Chỉ còn mỗi việc quẹt thẻ ra cổng...',
  missions: [main('out', 'Ra được khỏi ga'), main('charge', 'Nạp 1.000 yên'), side('receipt', 'Lấy biên nhận'), side('help', 'Giúp một người khác')],
  spare: 5000,
  places: { main: { theme: 'station', width: 2300,
    props: [prop('board', 560, '3番線　南口方面'), prop('poster', 330, 'お忘れ物に\nご注意\nください', { id: 'poster', label: 'Tờ áp phích', c: '#e8643c' }), prop('machine', 960, '精算機', { id: 'adjust', label: 'Máy 精算機', c: '#e0a020' }), prop('phone', 1190, '', { id: 'sos', label: 'Điện thoại nội bộ' }), prop('gate', 1530, '', { id: 'gate', label: 'Cổng soát vé', stand: 1400 }), prop('counter', 1950, '改札窓口', { w: 300, c: '#2f6fb5' }), prop('board', 1530, '南口　出口', { c: '#e0a020' })],
    npcs: [npc(ekiin, 'station', 1950, { behind: true, id: 'staff', label: 'Nhân viên ga' }), npc('おばあさん', 'grandma', 700, { right: true })] } },
  signs: { poster: { title: 'Áp phích', ja: 'お忘れ物にご注意ください', narr: 'Ga nào cũng có câu này, cả trên loa lẫn trên tường.', notes: ['p-gochui'] } },
  start: 'arrive',
  scenes: {
    arrive: scene('main', 420, '', '', '', walk('Quẹt thẻ ra cổng ở bên phải.', { gate: 'beep' }, { blocked: { adjust: 'Chưa biết máy này để làm gì.', staff: 'Cứ thử ra cổng trước đã.' } })),
    beep: scene('main', 1400, '改札機', '残高が不足しています。精算機で精算してください。', 'Số dư không đủ. Vui lòng thanh toán bù ở máy 精算機.', { narr: 'Ping! Cổng đóng sập trước mặt bạn. Phía sau có người đang chờ.',
      ...ask('Bạn đi đâu?', ['残高 = số tiền còn lại trong thẻ', '不足 = thiếu. 精算 = trả bù phần thiếu.', 'Máy tên là 精算機, màu vàng, ở phía trong cổng.'], [
        good('*Tới máy 精算機', 'menu', '残高不足 là thẻ không đủ tiền. 精算機 đặt phía trong cổng, đúng cho trường hợp này.', { spot: 'adjust', notes: ['v-zandaka'] }),
        miss('*Quẹt lại lần nữa', 'again', 'Thẻ thiếu tiền thì quẹt bao nhiêu lần cũng vậy.', { spot: 'gate', notes: ['v-zandaka'] }),
        odd('*Hỏi nhân viên', 'staffsay', 'Được thôi, nhưng loa đã chỉ rõ là tới 精算機.', { spot: 'staff', notes: ['v-zandaka'] })]) }),
    again: scene('main', 1400, 'おばあさん', 'すみません、ちょっと通してもらえますか。', 'Xin lỗi, cho tôi qua một chút được không?', { narr: 'Ping! Cổng lại đóng. Bạn né sang một bên, rồi nhìn thấy cái máy màu vàng.', next: 'menu' }),
    staffsay: scene('main', 1790, ekiin, 'チャージでしたら、あちらの黄色い機械でお願いします。', 'Nếu nạp tiền thì mời quý khách dùng máy màu vàng đằng kia ạ.', { next: 'menu' }),
    menu: scene('main', 960, kikai, 'カードを入れて、ご希望のボタンを押してください。', 'Hãy đưa thẻ vào và bấm nút mong muốn.', { narr: 'Màn hình: số dư 120円, còn thiếu 90円.',
      ...ask('Bạn cần nạp 1.000 yên. Bấm nút nào?', ['チャージ, 精算, 履歴 là ba việc khác nhau.', '精算 chỉ trả đúng phần thiếu. 履歴 là lịch sử.', 'Nạp thêm tiền vào thẻ là チャージ.'], [
        good('チャージ（入金）', 'amount', '入金 = cho tiền vào. Trên máy, チャージ và 入金 là một.', { notes: ['v-nyukin'] }),
        odd('不足分のみ精算', 'onlyfare', '不足分のみ = chỉ phần còn thiếu. Ra được cổng, nhưng thẻ vẫn hết tiền.', { notes: ['v-nyukin'] }),
        miss('利用履歴の表示', 'onlyfare', '利用履歴 = lịch sử sử dụng. Chỉ để xem đã đi những đâu.', { notes: ['v-nyukin'] })]) }),
    onlyfare: scene('main', 960, '', '', '', { narr: 'Không phải thứ bạn cần. Bạn bấm 「戻る」 để quay lại rồi chọn 「チャージ」.', next: 'amount' }),
    amount: scene('main', 960, '', '', '', { narr: 'Màn hình hiện các mức tiền. Công ty chỉ hoàn 1.000 yên.',
      ...ask('Chọn mức nào?', ['Nhiệm vụ là nạp 1.000 yên.', 'Đọc kỹ số 0.', 'Chọn 1,000円.'], [
        good('1,000円', 'bill', 'Vừa đủ theo yêu cầu.', { cost: 1000, completes: ['charge'] }),
        odd('5,000円', 'bill', 'Cũng nạp được, nhưng nhiều hơn mức được hoàn.', { cost: 5000, completes: ['charge'], notes: ['l-cap'] })]) }),
    bill: scene('main', 960, kikai, 'お札は向きをそろえて、一枚ずつお入れください。', 'Hãy xếp tiền giấy cùng chiều và cho vào từng tờ một.', ask('Bạn làm thế nào?', ['お札 = tiền giấy', '向き = chiều, そろえる = làm cho đều nhau', '一枚ずつ = từng tờ một.'], [
      good('*Xoay tiền cho đúng chiều, đút từng tờ', 'receipt', '〜ずつ = từng ... một. 一枚ずつ = từng tờ.', { notes: ['p-zutsu', 'l-cap'] }),
      miss('*Đút cả xấp vào cho nhanh', 'spit', '一枚ずつ là từng tờ một. Máy nhả lại hết.', { notes: ['p-zutsu', 'l-cap'] }),
      miss('*Cho thẻ tín dụng vào', 'spit', 'お札 là tiền giấy. Máy này chỉ nhận tiền mặt.', { notes: ['p-zutsu', 'l-cap'] })])),
    spit: scene('main', 960, '', '', '', { narr: 'Rè rè... Máy nhả ra. Bạn vuốt phẳng tờ 1.000 yên rồi đút lại từ từ.', next: 'receipt' }),
    receipt: scene('main', 960, kikai, '領収書が必要な方は、発行ボタンを押してください。', 'Quý khách cần biên nhận, vui lòng bấm nút phát hành.', ask('Bạn làm gì?', ['領収書 = giấy biên nhận', '発行 = in ra, cấp ra', 'Công ty cần biên nhận để hoàn tiền.'], [
      good('*Bấm 「発行」', 'granny', '領収書 dùng để thanh toán với công ty. 発行する = phát hành, in ra.', { completes: ['receipt'], notes: ['v-ryoshu'] }),
      miss('*Rút thẻ rồi đi luôn', 'granny', 'Không có 領収書 thì công ty không hoàn tiền.', { notes: ['v-ryoshu'] })])),
    granny: scene('main', 850, 'おばあさん', 'あの、すみません。これ、どうやって入金するのかしら。', 'Xin lỗi, cái này nạp tiền thế nào nhỉ?', { narr: 'Một bà cụ đứng sau bạn, tay cầm thẻ, vẻ bối rối.',
      ...ask('Bạn trả lời thế nào?', ['Bạn vừa tự làm xong việc này.', 'Bà hỏi cách nạp tiền.', '〜だけですよ = chỉ cần ... thôi ạ.'], [
        good('ここにカードを入れて、金額を選ぶだけですよ。', 'togate', 'AてBだけですよ: chỉ cần A rồi B thôi. Ngắn gọn, thân thiện.', { completes: ['help'], notes: ['p-dake'] }),
        odd('カードを入れろ。金額を選べ。', 'togate', 'Đúng nội dung nhưng là thể mệnh lệnh, nghe như quát.', { completes: ['help'], notes: ['p-dake'] }),
        miss('私は外国人なので、分かりません。', 'togate', 'Bạn vừa làm xong mà. Thử giúp, dù chỉ một câu ngắn.', { notes: ['p-dake'] })]) }),
    togate: scene('main', 960, '', '', '', walk('Thẻ có tiền rồi. Ra cổng thôi.', { gate: 'done' }, { blocked: { adjust: 'Bạn nạp xong rồi.' } })),
    done: scene('main', 1400, ekiin, 'ご利用ありがとうございました。', 'Cảm ơn quý khách đã sử dụng dịch vụ.', { narr: 'Pi! Cổng mở. Nghe đã tai thật.', completes: ['out'], next: 'fin' }),
    fin: scene('main', 1720, '', '', '', { narr: 'Bạn bước ra cửa nam, trong túi có thẻ đầy tiền và biên nhận gọn gàng.', end: true }),
  },
  notes: {
    'p-gochui': phrase('〜にご注意ください', '"Xin lưu ý ...". 足元にご注意ください = coi chừng dưới chân.'),
    'v-zandaka': vocab('残高不足', '残高 = số dư, 不足 = thiếu. Thấy chữ này ở cổng thì tới 精算機 (phía trong cổng).'),
    'v-nyukin': vocab('入金／精算／履歴', 'Nạp tiền / trả bù phần thiếu / lịch sử.'),
    'p-zutsu': phrase('一枚ずつ', '〜ずつ = từng ... một. 一人ずつ = từng người, 少しずつ = từng chút.'),
    'v-ryoshu': vocab('領収書を発行する', '領収書 = biên nhận dùng để thanh toán công việc. Mua hàng muốn lấy thì nói: 領収書をお願いします.'),
    'p-dake': phrase('〜だけですよ', '"Chỉ cần ... thôi". Cách chỉ dẫn nhẹ nhàng cho người lạ.'),
    'l-cap': life('Nạp thẻ Suica', 'Số dư tối đa là 20.000 yên. Máy bán vé và 精算機 của JR East nạp bằng tiền mặt.', 'https://www.jreast.co.jp/suica/ic/use/chrg/index.html'),
  },
});
