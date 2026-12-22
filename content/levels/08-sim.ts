import { ask, form, good, item, level, life, main, miss, npc, odd, phrase, prop, scene, side, vocab, walk } from './_dsl';

const ten = '店員';
export default level({
  id: '08-sim', chapter: 2, rate: 1.05, title: 'Đăng ký số điện thoại', titleJa: 'スマホの契約',
  intro: 'Bạn cần số điện thoại Nhật. Mỗi tháng bạn dùng khoảng 15GB, hay gọi điện ngắn cho công ty, và có thể chuyển việc trong năm nên không muốn bị ràng buộc hợp đồng.',
  missions: [main('sim', 'Có số điện thoại'), main('plan', 'Chọn đúng gói'), side('opt', 'Không mua thêm thứ không cần'), side('law', 'Hiểu quyền hủy hợp đồng')],
  bill: 3300, billLabel: 'Phí làm hợp đồng', minMoney: 7000,
  places: { main: { theme: 'shop', width: 2300,
    props: [prop('shelf', 640, '料金プラン', { id: 'plans', label: 'Bảng giá các gói', c: '#e05a7a', w: 340 }), prop('poster', 940, '今だけ！\n端末\n実質0円', { id: 'ad', label: 'Tờ quảng cáo', c: '#e8643c' }), prop('counter', 1500, 'ご契約', { w: 460, c: '#e05a7a' }), prop('seats', 1160, '', { c: '#e05a7a', w: 100 }), prop('plant', 1880), prop('window', 2060)],
    npcs: [npc(ten, 'clerkB', 1500, { behind: true, id: 'clerk', label: 'Nhân viên' })] } },
  items: {
    light: item('plans', 'pack', '#5aa7b8', '3GB', 'ライトプラン', '月3GB　月額990円\n通話：30秒22円　契約期間なし', '3GB, 990 yên/tháng. Gọi 22 yên mỗi 30 giây, không ràng buộc thời hạn.', 0, 'miss', 'Chỉ có 3GB, trong khi bạn dùng 15GB.', { one: true, notes: ['v-plan'] }),
    std: item('plans', 'pack', '#1c8c78', '20GB', 'スタンダード', '月20GB　月額2,970円\n5分以内の通話かけ放題　契約期間なし', '20GB, 2.970 yên/tháng. Gọi dưới 5 phút không giới hạn, không ràng buộc.', 0, 'good', '20GB là đủ, gọi ngắn miễn phí, và 契約期間なし nên hủy lúc nào cũng được.', { one: true, completes: ['plan'], notes: ['v-plan'] }),
    max: item('plans', 'pack', '#e8643c', '無制限', 'マックス', 'データ無制限　月額4,980円\n2年契約　途中解約は違約金あり', 'Không giới hạn data, 4.980 yên/tháng. Hợp đồng 2 năm, hủy giữa chừng bị phạt.', 0, 'miss', '2年契約 và 違約金 là đúng thứ bạn muốn tránh.', { one: true, notes: ['v-plan'] }),
  },
  signs: { ad: { title: 'Quảng cáo', ja: '端末実質0円　※2年後に端末をご返却いただいた場合', narr: 'Chữ ※ nhỏ xíu bên dưới mới là phần quan trọng.', notes: ['v-jisshitsu'] } },
  start: 'enter',
  scenes: {
    enter: scene('main', 280, ten, 'いらっしゃいませ。料金プランをご覧になって、お決まりになりましたらお声がけください。', 'Kính chào quý khách. Mời quý khách xem các gói cước, chọn xong thì gọi tôi ạ.', walk('Xem bảng giá, chọn gói hợp với mình rồi tới quầy.', { clerk: 'newnum' }, { shop: true, need: 'Bạn chưa chọn gói nào.' })),
    newnum: scene('main', 1360, ten, 'ありがとうございます。新規のご契約でしょうか。それとも、今の番号をそのままお使いになるお乗り換えでしょうか。', 'Cảm ơn quý khách. Quý khách đăng ký số mới hay chuyển mạng giữ số hiện tại ạ?', ask('Bạn chưa có số Nhật.', ['新規 = mới', '乗り換え = chuyển mạng (cũng là đổi tàu)', 'Bạn làm số mới.'], [
      good('新規でお願いします。', 'id', '新規 = mới hoàn toàn. 乗り換え ở đây là chuyển nhà mạng.', { notes: ['v-shinki'] }),
      miss('乗り換えでお願いします。', 'id', '乗り換え là giữ số cũ, chuyển nhà mạng. Bạn chưa có số Nhật.', { notes: ['v-shinki'] }),
      miss('はい、お願いします。', 'id', 'Câu hỏi A それとも B thì phải chọn một, không trả lời はい.', { notes: ['v-shinki'] })])),
    id: scene('main', 1360, ten, 'では、ご本人様確認書類と、お支払い方法の分かるものをお願いいたします。', 'Vậy xin quý khách cho xem giấy tờ nhân thân và phương thức thanh toán ạ.', { narr: 'Bạn chưa có tài khoản ngân hàng ở Nhật, nhưng có thẻ tín dụng.', ...ask('Bạn đưa gì?', ['Cần hai thứ.', '在留カード và cách trả tiền.', 'Thẻ tín dụng.'], [
      good('*在留カード và thẻ tín dụng', 'form', 'Hai thứ: 本人確認書類 và phương thức trả tiền hằng tháng.', { notes: ['v-kouza'] }),
      miss('*Hộ chiếu và 10.000 yên tiền mặt', 'form', 'Cước trả hằng tháng nên họ cần thẻ hoặc tài khoản, không phải tiền mặt.', { notes: ['v-kouza'] })]) }),
    form: scene('main', 1360, '', '', '', { narr: 'Máy tính bảng hiện mẫu đăng ký.', ...form('Điền thông tin.', [['ご契約内容', '新規/乗り換え/機種変更', 0], ['お支払い', 'クレジットカード/口座振替/現金', 0], ['端末', '購入しない/分割で購入', 0], ['暗証番号（4桁）', '7302/1234/誕生日の4桁', 0]], ['口座振替 = trừ tiền tự động từ tài khoản ngân hàng', '端末 = máy điện thoại. Bạn đã có máy.'],
      good('*Điền đúng hết', 'option', 'Có máy rồi thì chỉ cần SIM. Mật mã đừng dùng 1234 hay ngày sinh.', { notes: ['v-tanmatsu'] }), miss('*Có chỗ chưa ổn', 'option', 'Bạn làm số mới, trả bằng thẻ, không mua máy, và không nên đặt mật mã dễ đoán.', { notes: ['v-tanmatsu'] })) }),
    option: scene('main', 1360, ten, 'ただいま、安心サポートと動画見放題が、初月無料でお付けできますが、いかがでしょうか。二か月目以降は、合わせて月額千四百円でございます。', 'Hiện tại quý khách có thể thêm gói hỗ trợ và xem phim không giới hạn, miễn phí tháng đầu. Từ tháng thứ hai, tổng cộng 1.400 yên mỗi tháng ạ.', ask('Bạn đáp thế nào?', ['初月無料 = miễn phí tháng đầu', '二か月目以降 = từ tháng thứ hai trở đi', 'Bạn không cần.'], [
      good('今回は結構です。', 'explain', '今回は giúp lời từ chối 結構です mềm hơn: "lần này thì thôi ạ".', { completes: ['opt'], notes: ['p-konkai'] }),
      miss('無料なら、お願いします。', 'explain', 'Chỉ tháng đầu miễn phí (初月無料). Từ tháng hai mất 1.400 yên mỗi tháng.', { notes: ['p-konkai'] }),
      odd('いりません。', 'explain', 'Rõ ràng nhưng cộc. 今回は結構です lịch sự hơn.', { completes: ['opt'], notes: ['p-konkai'] })])),
    explain: scene('main', 1360, ten, '最後に重要事項のご説明です。契約書面をお受け取りになった日から八日以内でしたら、お客様のご都合で契約を解除することができます。', 'Cuối cùng là phần giải thích quan trọng. Trong vòng 8 ngày kể từ ngày nhận hợp đồng, quý khách có thể hủy theo ý mình ạ.', ask('Nghĩa là sao?', ['〜以内 = trong vòng', '解除 = hủy', 'ご都合で = vì lý do của quý khách'], [
      good('*Trong 8 ngày, tôi được hủy dù không có lý do đặc biệt', 'pay', 'お客様のご都合で = vì lý do riêng của khách cũng được.', { completes: ['law'], notes: ['l-8days'] }),
      miss('*Sau 8 ngày tôi mới được hủy', 'pay', '八日以内 là trong vòng 8 ngày, không phải sau 8 ngày (八日後).', { notes: ['l-8days'] }),
      miss('*Cửa hàng có thể hủy hợp đồng của tôi trong 8 ngày', 'pay', 'Chủ thể là お客様: khách được hủy.', { notes: ['l-8days'] })])),
    pay: scene('main', 1360, ten, '以上でよろしければ、こちらにサインをお願いいたします。本日は事務手数料として、三千三百円を頂戴いたします。', 'Nếu quý khách đồng ý thì xin ký vào đây ạ. Hôm nay tôi xin thu phí làm thủ tục 3.300 yên.', ask('Bạn làm gì?', ['頂戴する = もらう (khiêm nhường)', '事務手数料 = phí thủ tục', 'Ký và trả 3.300 yên.'], [
      good('*Đọc lại tên gói, ký tên rồi trả 3.300 yên', 'fin', '頂戴いたします = xin nhận. Đọc lại tên gói trước khi ký là thói quen tốt.', { completes: ['sim'], notes: ['p-chodai'] }),
      odd('*Ký luôn không đọc, trả 3.300 yên', 'fin', 'Không sao lần này, nhưng hợp đồng thì luôn nên đọc lại tên gói và giá.', { completes: ['sim'], notes: ['p-chodai'] })], { pays: true })),
    fin: scene('main', 1360, ten, 'ご契約ありがとうございます。こちらが契約書の控えです。', 'Cảm ơn quý khách đã ký hợp đồng. Đây là bản lưu hợp đồng của quý khách ạ.', { narr: 'Điện thoại rung nhẹ, hiện vạch sóng đầu tiên. Bạn có số Nhật rồi!', end: true }),
  },
  notes: {
    'v-plan': vocab('月額／無制限／かけ放題／違約金', 'Giá mỗi tháng / không giới hạn / gọi thoải mái / tiền phạt hủy hợp đồng.'),
    'v-jisshitsu': vocab('実質0円', '"Thực chất 0 yên", luôn kèm điều kiện sau dấu ※, ví dụ phải trả lại máy.'),
    'v-shinki': vocab('新規／乗り換え／機種変更', 'Làm mới / chuyển mạng giữ số / đổi máy.'),
    'v-kouza': vocab('口座振替', 'Tự động trừ tiền từ tài khoản ngân hàng.'),
    'v-tanmatsu': vocab('端末', 'Thiết bị, ở đây là máy điện thoại. 暗証番号 = mã PIN.'),
    'p-konkai': phrase('今回は結構です', 'Từ chối mời mua thêm một cách lịch sự. 今回は = lần này.'),
    'p-chodai': phrase('〜円を頂戴いたします', 'Khiêm nhường của もらう: "tôi xin nhận ... yên".'),
    'l-8days': life('Hủy hợp đồng di động trong 8 ngày', 'Trong 8 ngày từ khi nhận giấy hợp đồng, hủy được không cần lý do. Vẫn phải trả cước đã dùng, và thường không hủy được phần mua máy.', 'https://www.pref.osaka.lg.jp/faq/o070120/faq_002119.html'),
  },
});
