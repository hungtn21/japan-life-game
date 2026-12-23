import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab } from './_dsl';

const tv = '防災放送', rei = '119番', sato = '佐藤さん', tai = '救急隊員', kakari = '避難所係';
export default level({
  id: '20-jishin', chapter: 4, rate: 1.25, timer: 12, title: 'Đêm động đất', titleJa: '地震と119番',
  intro: '22:14, bạn đang rửa bát thì điện thoại rú lên. Không có gợi ý, thời gian rất ngắn. Bạn ở 本町2-5-8 さくら荘 202号室, gần công viên Honmachi.',
  missions: [main('safe', 'Bảo vệ được bản thân'), main('call', 'Gọi được cấp cứu cho hàng xóm'), side('evac', 'Sơ tán đúng cách'), side('help', 'Giúp được người khác'), side('rule', 'Hiểu quy tắc nơi trú ẩn'), side('contact', 'Báo tin cho gia đình')],
  places: {
    room: { theme: 'room', width: 2000, props: [prop('window', 480, 'night', { id: 'window', label: 'Cửa sổ' }), prop('shelf', 760, '本', { id: 'shelf', label: 'Kệ sách', c: '#a07a5c' }), prop('table', 1080, '', { id: 'table', label: 'Bàn' }), prop('door', 1600, '', { id: 'door', label: 'Cửa ra vào' }), prop('clock', 1340)] },
    hall: { theme: 'corridor', width: 2100, props: [prop('door', 420, '202'), prop('door', 800, '201 佐藤'), prop('elevator', 1240, '', { id: 'elevator', label: 'Thang máy' }), prop('stairs', 1650, '非常階段', { id: 'stairs', label: 'Cầu thang bộ' })], npcs: [npc(sato, 'neighbor', 940)] },
    street: { theme: 'street', width: 2100, props: [prop('house', 420, 'さくら荘', { c: '#a07a5c' }), prop('lamp', 760), prop('locker', 1240, 'AED', { c: '#e8643c' }), prop('tree', 1500), prop('tree', 1750)], npcs: [npc(sato, 'neighbor', 980), npc(tai, 'rescue', 1360)] },
    shelter: { theme: 'shelter', width: 2300, props: [prop('counter', 560, '受付', { w: 280, c: '#e0a020' }), prop('boxes', 960, '毛布'), prop('poster', 1180, '土足厳禁\n消灯22時', { id: 'poster', label: 'Nội quy', w: 150 }), prop('phone', 1480, '', { id: 'phone', label: 'Điện thoại công cộng' }), prop('boxes', 1760, '水')], npcs: [npc(kakari, 'uncle', 560, { behind: true })] },
  },
  signs: { poster: { title: 'Nội quy nơi trú ẩn', ja: '土足厳禁・消灯22時・携帯電話はマナーモードで', narr: 'Cởi giày, tắt đèn 22 giờ, điện thoại để im lặng.', notes: ['v-hinanjo'] } },
  start: 'alert',
  scenes: {
    alert: scene('room', 1330, tv, '緊急地震速報です。強い揺れに警戒してください。', 'Cảnh báo động đất khẩn cấp. Hãy đề phòng rung lắc mạnh.', { narr: 'Điện thoại rú lên. Sàn nhà bắt đầu rung.', ...ask('Làm gì ngay lúc này?', [], [
      good('*Chui xuống gầm bàn, che đầu', 'shake', 'Che đầu trước, chui xuống bàn chắc chắn, giữ chân bàn, chờ hết rung.', { spot: 'table', completes: ['safe'], notes: ['v-sokuho'] }), miss('*Chạy ra khỏi nhà', 'shake', 'Đang rung mà chạy dễ ngã, dễ bị vật rơi trúng.', { spot: 'door', notes: ['v-sokuho'] }), miss('*Chạy lại giữ kệ sách', 'shake', 'Kệ đổ là nguyên nhân bị thương hàng đầu. Tránh xa ra.', { spot: 'shelf', notes: ['v-sokuho'] }), miss('*Ra cửa sổ xem', 'shake', 'Kính vỡ rất nguy hiểm.', { spot: 'window', notes: ['v-sokuho'] })]) }),
    shake: scene('room', 1080, tv, '先ほどの地震で、本町では震度五強を観測しました。この地震による津波の心配はありません。今後の余震にご注意ください。', 'Trận động đất vừa rồi, khu Honmachi ghi nhận cường độ 5 trên. Không lo sóng thần. Xin chú ý dư chấn sắp tới.', { narr: 'Im lặng. Sách nằm khắp sàn. Bạn không sao.', ...ask('Bản tin nói gì?', [], [
      good('*Không có sóng thần, nhưng sẽ có thể rung tiếp', 'exit', '〜の心配はありません = không lo. 余震 = dư chấn.', { notes: ['v-yoshin'] }), miss('*Sóng thần đang tới', 'exit', '津波の心配はありません = không lo sóng thần. Nghe hết câu, từ khóa thôi chưa đủ.', { notes: ['v-yoshin'] }), miss('*Mọi thứ đã xong, không còn rung nữa', 'exit', '今後の余震にご注意ください = còn dư chấn.', { notes: ['v-yoshin'] })]) }),
    exit: scene('room', 1400, '', '', '', { narr: 'Tòa nhà có vết nứt lớn. Bạn quyết định ra ngoài.', ...ask('Trước khi đi?', [], [
      good('*Khóa gas, ngắt cầu dao, mang giày rồi mới ra', 'hall', 'Ngắt điện để tránh cháy khi có điện lại (通電火災). Mang giày vì sàn đầy mảnh vỡ.', { spot: 'door', notes: ['v-motosen'] }), miss('*Chạy chân trần ra luôn', 'hall', 'Mảnh kính khắp nơi. Giày trước đã.', { spot: 'door', notes: ['v-motosen'] })]) }),
    hall: scene('hall', 800, sato, '痛っ…。足をくじいちゃって、立てないの。胸も、なんだか苦しくて…。', 'Đau... Tôi bị trẹo chân, không đứng được. Ngực cũng thấy khó thở sao ấy...', { narr: 'Sato ngồi bệt dưới sàn, mặt tái nhợt.', ...ask('Số nào?', [], [
      good('*Gọi 119', 'c119', '119: cứu hỏa và cấp cứu. 110: cảnh sát. Đau ngực thì không chần chừ.', { completes: ['help'], notes: ['v-119'] }), miss('*Gọi 110', 'c119', '110 là cảnh sát. Họ chuyển máy, mất thêm thời gian.', { completes: ['help'], notes: ['v-119'] }), miss('大丈夫ですか。お大事に。', 'c119', 'Đừng bỏ đi! Sato đang khó thở. Bạn quay lại và gọi 119.', { notes: ['v-119'] })]) }),
    c119: scene('hall', 800, rei, '119番、消防です。火事ですか、救急ですか。', '119, cứu hỏa đây. Cháy hay cấp cứu?', ask('Trả lời!', [], [
      good('救急です。', 'addr', 'Hai chữ là đủ. Họ hỏi từng câu, mình đáp từng câu.', { notes: ['p-kyukyu', 'l-119'] }), odd('えっと、地震があって、隣の人が転んで…', 'addr', 'Kể dài làm chậm. Đáp đúng câu được hỏi: 救急です.', { notes: ['p-kyukyu', 'l-119'] }), miss('火事です。', 'addr', 'Xe cứu hỏa sẽ tới thay vì xe cấp cứu.', { notes: ['p-kyukyu', 'l-119'] })])),
    addr: scene('hall', 800, rei, '救急車が向かう住所を教えてください。近くに目印はありますか。', 'Xin cho biết địa chỉ để xe tới. Gần đó có gì dễ nhận ra không?', form('Báo địa chỉ.', [['住所', '本町2-5-8/本町2-8-5/本町5-2-8', 0], ['建物', 'さくら荘 2階/さくら荘 5階', 0], ['目印', '本町公園の近く/駅の東口の近く', 0]], [],
      good('*Địa chỉ chính xác', 'symptom', '目印 = mốc dễ nhận ra. Dán địa chỉ nhà cạnh cửa để lúc hoảng vẫn đọc được.', { notes: ['v-mejirushi'] }), miss('*Địa chỉ sai', 'symptom', 'Bạn hoảng quá, đọc nhầm, phải nói lại. Địa chỉ là thứ đáng luyện nhất.', { notes: ['v-mejirushi'] }))),
    symptom: scene('hall', 800, rei, 'どなたが、どうされましたか。意識はありますか。', 'Ai bị sao? Có tỉnh không?', order('Báo tình trạng.', '近所の人が/足をけがして、/胸も苦しいと/言っています。/意識はあります', [],
      good('*Rõ từng ý', 'move', 'Ai → bị gì → tỉnh hay không. 意識はあります = còn tỉnh.', { completes: ['call'], notes: ['v-ishiki'] }), miss('*Lộn xộn', 'move', 'Thứ tự: ai, bị gì, còn tỉnh không. Người trực phải hỏi lại.', { completes: ['call'], notes: ['v-ishiki'] }))),
    move: scene('hall', 1080, rei, '下まで降りられそうですか。エレベーターは絶対に使わないでください。', 'Có xuống được dưới không? Tuyệt đối không dùng thang máy.', { narr: 'Bạn dìu Sato.', ...ask('Đi lối nào?', [], [
      good('*Cầu thang bộ', 'street', 'Thang máy có thể dừng giữa chừng vì dư chấn hoặc mất điện.', { spot: 'stairs', completes: ['evac'], notes: ['v-hijo'] }), miss('*Thang máy', 'stuck', '絶対に使わないでください = tuyệt đối không dùng.', { spot: 'elevator', notes: ['v-hijo'] })]) }),
    stuck: scene('hall', 1240, '', '', '', { narr: 'Cửa vừa mở thì đèn trong thang tắt phụt. May mà chưa ai bước vào. Bạn dìu Sato sang cầu thang bộ.', next: 'street' }),
    street: scene('street', 1200, tai, '通報された方ですね。この方に、持病やアレルギー、普段飲んでいる薬はありますか。', 'Bạn là người gọi đúng không? Người này có bệnh nền, dị ứng, hay thuốc đang dùng thường xuyên không?', { narr: 'Còi xe cấp cứu. Sato thì thào: "血圧の薬を…飲んでるの".', ...ask('Truyền lại lời Sato.', [], [
      good('血圧の薬を飲んでいるそうです。アレルギーは分かりません。', 'aftershock', '〜そうです = nghe nói. Cái gì không biết thì nói 分かりません, đừng đoán.', { notes: ['v-jibyo'] }), miss('病気はないと思います。', 'aftershock', 'Đoán bừa lúc này rất nguy hiểm. Sato vừa nói đang uống thuốc huyết áp.', { notes: ['v-jibyo'] }), odd('血圧です。', 'aftershock', 'Thiếu: huyết áp làm sao? 血圧の薬を飲んでいるそうです.', { notes: ['v-jibyo'] })]) }),
    aftershock: scene('street', 1200, tai, '余震が来ます！ ブロック塀から離れて！ 頭を守って！', 'Dư chấn tới! Tránh xa tường gạch! Che đầu!', ask('Làm gì?', [], [
      good('*Lùi ra chỗ trống, che đầu', 'shelter', '離れて = tránh xa. Thể て của lệnh khẩn, nghe là phải làm ngay.', { notes: ['p-hanarete'] }), miss('*Bám vào tường gạch cho vững', 'shelter', 'Tường gạch đổ từng gây chết người. 離れて = tránh ra!', { notes: ['p-hanarete'] })])),
    shelter: scene('shelter', 410, kakari, 'お名前とご住所をこちらに。物資には限りがありますので、毛布はお一人様一枚、お水は二本まででお願いします。', 'Tên và địa chỉ viết vào đây. Vật tư có hạn, nên chăn mỗi người một chiếc, nước tối đa hai chai.', { narr: 'Trường tiểu học Honmachi, 23:30.', ...ask('Bạn đi một mình. Lấy gì?', [], [
      good('*Một chăn, một chai nước, còn thì để người sau', 'rule', '二本まで = tối đa hai, không nhất thiết lấy đủ.', { notes: ['v-hinanjo'] }), odd('*Một chăn, hai chai nước', 'rule', 'Đúng quy định, không ai trách.', { notes: ['v-hinanjo'] }), miss('*Hai chăn cho ấm', 'rule', 'お一人様一枚 = mỗi người một chiếc.', { notes: ['v-hinanjo'] })]) }),
    rule: scene('shelter', 900, kakari, '体育館は土足厳禁です。ペットをお連れの方は校舎側へ。消灯は過ぎておりますので、通話は外でお願いします。', 'Nhà thể chất cấm đi giày. Ai mang thú cưng thì sang bên tòa nhà học. Đã qua giờ tắt đèn nên xin gọi điện ở bên ngoài.', ask('Hiểu thế nào?', [], [
      good('*Cởi giày, muốn gọi điện thì ra ngoài', 'dengon', '土足厳禁 = cấm đi giày vào. 通話は外で = gọi thì ra ngoài.', { completes: ['rule'], notes: ['v-hinanjo'] }), miss('*Phải đi giày, không được gọi điện', 'dengon', '土足 = để nguyên giày, 厳禁 = cấm tuyệt đối.', { notes: ['v-hinanjo'] }), miss('*Tắt điện thoại, sang tòa nhà học', 'dengon', 'Tòa nhà học dành cho người mang thú cưng.', { notes: ['v-hinanjo'] })])),
    dengon: scene('shelter', 1350, '', '', '', { narr: 'Mạng nghẽn, gọi không ai được. Trên tường ghi: 災害用伝言ダイヤル 171.', ...ask('171 dùng thế nào?', [], [
      good('*Bấm 171, rồi 1 để thu lời nhắn, nhập số điện thoại', 'record', '1 = 録音 (thu), 2 = 再生 (nghe). Người nhà nghe bằng cách nhập cùng số đó.', { spot: 'phone', completes: ['contact'], notes: ['l-171'] }), miss('*Bấm 171, rồi 2 để thu lời nhắn', 'record', '2 là nghe lại (再生). Thu là 1 (録音).', { spot: 'phone', notes: ['l-171'] }), miss('*Gọi 119 nhờ nhắn hộ', 'record', '119 chỉ dành cho cấp cứu. Lúc này họ đang quá tải.', { notes: ['l-171'] })]) }),
    record: scene('shelter', 1350, '', '', '', { narr: 'Bạn có 30 giây để thu âm.', ...cloze('Nhắn lại.', 'グエンです。＿＿です。本町小学校に避難しています。', [], [
      good('無事', 'fin', '無事 (ぶじ) = bình an. Tên, tình trạng, đang ở đâu: ba điều người nhà cần nhất.', { notes: ['p-buji'] }), miss('有事', 'fin', '有事 = lúc có biến. Ngược hẳn ý!', { notes: ['p-buji'] }), miss('大事', 'fin', '大事 = quan trọng / nghiêm trọng. Người nhà sẽ hoảng.', { notes: ['p-buji'] })]) }),
    fin: scene('shelter', 900, sato, 'あなたがいてくれて、本当によかった。…もう、立派なここの住人ね。', 'May mà có cậu ở đó. ...Giờ thì đúng là người của khu này rồi.', { narr: 'Hai ngày sau, Sato từ bệnh viện về, chống nạng, cười. Bạn nhớ lại đêm đầu tiên ở conbini, khi còn chưa nghe ra câu "温めますか". Bạn không còn là người mới nữa rồi. Và chuyện sống ở đây thì vẫn còn dài.', end: true }),
  },
  notes: {
    'v-sokuho': vocab('緊急地震速報／揺れ', 'Cảnh báo động đất khẩn / rung lắc. Nghe là che đầu ngay.'),
    'v-yoshin': vocab('震度／余震／津波の心配はありません', 'Cường độ rung / dư chấn / không lo sóng thần.'),
    'v-motosen': vocab('元栓を閉める／ブレーカーを落とす', 'Khóa van gas / ngắt cầu dao.'),
    'v-119': vocab('119番／110番', 'Cứu hỏa, cấp cứu / cảnh sát.'),
    'p-kyukyu': phrase('救急です', 'Trả lời cho 火事ですか、救急ですか. Ngắn gọn, bình tĩnh.'),
    'v-mejirushi': vocab('目印', 'Mốc dễ nhận ra: công viên, trường học, conbini.'),
    'v-ishiki': vocab('意識がある／呼吸', 'Còn tỉnh / hô hấp. 意識がありません = bất tỉnh.'),
    'v-hijo': vocab('非常階段／避難', 'Thang thoát hiểm / sơ tán.'),
    'v-jibyo': vocab('持病／血圧／普段飲んでいる薬', 'Bệnh nền / huyết áp / thuốc uống thường xuyên.'),
    'p-hanarete': phrase('離れて！／逃げて！／伏せて！', 'Tránh ra! / Chạy đi! / Nằm xuống! Lệnh khẩn dùng thể て hoặc mệnh lệnh.'),
    'v-hinanjo': vocab('避難所／土足厳禁／消灯', 'Nơi trú ẩn / cấm đi giày / tắt đèn.'),
    'p-buji': phrase('無事です', 'Tôi bình an. Câu quan trọng nhất để nhắn về nhà.'),
    'l-119': life('Gọi 119', 'Người trực hỏi lần lượt: cháy hay cấp cứu, địa chỉ, ai bị gì. Nhiều nơi có phiên dịch qua điện thoại ba bên, cứ nói "ベトナム語でお願いします".', 'https://www.city.yokohama.lg.jp/bousai-kyukyu-bohan/shobo/kasaisonae/119/call119.html'),
    'l-171': life('Tổng đài nhắn tin thiên tai 171', 'Bấm 171, rồi 1 để thu, 2 để nghe, sau đó nhập số điện thoại. Mỗi lời nhắn tối đa 30 giây.', 'https://www.soumu.go.jp/menu_seisaku/ictseisaku/net_anzen/hijyo/dengon.html'),
  },
});
