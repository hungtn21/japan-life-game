import { ask, cloze, form, good, item, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const soudan = '#8000相談員', rei = '119番', tai = '救急隊員', isha = '小児科医', yaku = '薬剤師';
export default level({
  id: '35-kodomo', chapter: 7, rate: 1.3, timer: 16, title: 'Đêm con sốt cao', titleJa: '夜中の熱性けいれん',
  intro: 'Mùa đông, 21:30. Bé Bin, em của An, 2 tuổi, sốt 39,4 độ từ chiều. Uống nước từng ngụm, tã ướt lần cuối lúc 19 giờ. Bé chưa co giật bao giờ. Nhà bạn ở 本町2-5-8 さくら荘 202号室.',
  missions: [main('inochi', 'Giữ an toàn cho con khi co giật'), main('kyukyu', 'Gọi cấp cứu đúng lúc, báo đúng tin'), side('sodan', 'Nhờ #8000 tư vấn trước khi hoảng'), side('nimotsu', 'Chuẩn bị đủ đồ đi viện'), side('kusuri', 'Dùng thuốc đúng thứ tự')],
  places: {
    room: { theme: 'room', width: 2300, props: [prop('window', 420, 'night'), prop('bed', 800, '', { c: '#8fb7d9' }), prop('phone', 1140, '', { id: 'phone', label: 'Điện thoại' }), prop('shelf', 1520, '引き出し', { id: 'tana', label: 'Ngăn tủ giấy tờ', c: '#a07a5c' }), prop('door', 1980, '', { id: 'door', label: 'Cửa ra vào' }), prop('clock', 1140)] },
    genkan: { theme: 'corridor', width: 1900, props: [prop('door', 520, '202'), prop('plant', 780), prop('elevator', 1500, '')], npcs: [npc(tai, 'rescue', 1040)] },
    er: { theme: 'clinic', width: 2300, props: [prop('board', 420, '夜間救急', { c: '#c0392b', w: 260 }), prop('bed', 560, '', { c: '#6cc0b8' }), prop('desk', 1220, '', { c: '#6cc0b8' }), prop('counter', 1840, 'お薬', { w: 320, c: '#5b9a74' })], npcs: [npc(isha, 'doctor', 960), npc(yaku, 'nurse', 1840, { behind: true })] },
  },
  items: {
    hoken: item('tana', 'paper', '#6cc0b8', '保険', '保険証類と医療証', '本人の保険資格が\n分かるもの、子どもの医療証', 'Giấy tờ bảo hiểm và thẻ trợ cấp y tế trẻ em.', 0, 'good', 'Tiếp nhận ở bệnh viện cần ngay. Thẻ trợ cấp trẻ em tùy địa phương.', { notes: ['v-nimotsu'] }),
    boshi: item('tana', 'paper', '#e05a7a', '母子手帳', '母子健康手帳', '予防接種と\n健診の記録', 'Sổ mẹ và bé, có lịch tiêm.', 0, 'good', 'Bác sĩ nhìn một cái là biết bé tiêm gì, từng bệnh gì.', { completes: ['nimotsu'], notes: ['v-nimotsu'] }),
    okusuri: item('tana', 'paper', '#5b9a74', 'お薬手帳', 'お薬手帳', '処方された薬の\n記録', 'Sổ ghi thuốc.', 0, 'good', 'Tránh kê trùng thuốc hạ sốt.', { notes: ['v-nimotsu'] }),
    renraku: item('tana', 'paper', '#8a78b8', '通信簿', '兄姉の通知表', '一学期の成績', 'Học bạ của An.', 0, 'miss', 'Điểm toán của An rất đẹp, nhưng để dịp khác.', { notes: ['v-nimotsu'] }),
  },
  start: 'hassen',
  scenes: {
    hassen: scene('room', 1010, soudan, 'はい、子ども医療電話相談です。お子さんの年齢と、いつからどんな症状か、それから水分が取れているかどうかを教えていただけますか。', 'Vâng, tổng đài tư vấn y tế trẻ em đây ạ. Cho tôi biết tuổi của bé, bị gì từ khi nào, và bé có uống được nước không ạ?', { narr: 'Phòng khám đã đóng cửa. Bạn bấm #8000.', ...order('Báo tình trạng của con.', '二歳の子が/夕方から/三十九度四分の/熱を出していて、/水分は少しずつ/取れています', [],
      good('*Đủ tuổi, thời điểm, nhiệt độ, uống nước', 'nurse', 'Trả lời đúng thứ tự được hỏi. Con số cụ thể giúp họ đánh giá nhanh.', { notes: ['l-8000'] }), miss('*Lộn xộn vì cuống', 'nurse', '年齢 → いつから → 症状 → 水分. Họ hỏi theo thứ tự nào, đáp theo thứ tự ấy.', { notes: ['l-8000'] })) }),
    nurse: scene('room', 1010, soudan, 'ぐったりして、呼んでも目が合わない、ということはありませんか。それと、最後におしっこが出たのは何時ごろでしょう。量が減っていないかも気になりますので。', 'Bé có lả đi, gọi mà không nhìn lại không ạ? Và lần tiểu gần nhất là khoảng mấy giờ? Tôi cũng muốn biết lượng có ít đi không.', ask('Bạn trả lời thế nào?', [], [
      good('呼べばこちらを見ます。おしっこは七時ごろに、いつもと同じくらい出ました。', 'handan', 'Hai câu hỏi, hai câu trả lời có mốc. Đây là hai dấu hiệu để biết có gấp hay không.', { completes: ['sodan'], notes: ['v-guttari'] }),
      odd('熱が高くて、とてもつらそうです。', 'handan', 'Họ hỏi về phản ứng và nước tiểu, bạn chưa trả lời ý nào.', { notes: ['v-guttari'] }),
      miss('はい、ありません。おしっこは分かりません。', 'handan', 'はい、ありません dễ gây hiểu nhầm. Còn giờ thay tã thì bạn biết: 19 giờ.', { notes: ['v-guttari'] })])),
    handan: scene('room', 1010, soudan, 'それでしたら、今夜はおうちで様子を見て、明日の朝に受診で差し支えないかと思います。ただし、水分を受けつけない、反応が鈍い、けいれんを起こした、そのどれか一つでもあれば、朝を待たないでください。', 'Nếu vậy thì tối nay theo dõi ở nhà, sáng mai đi khám cũng không sao. Tuy nhiên nếu bé không chịu uống, phản ứng chậm, hoặc co giật, chỉ cần một trong số đó thì đừng chờ tới sáng.', ask('Lời khuyên là gì?', [], [
      good('*Ở nhà theo dõi, có một dấu hiệu nguy hiểm là đi ngay', 'jumbi', 'どれか一つでも: chỉ cần một. #8000 không chẩn đoán mà giúp bạn cân nhắc.', { notes: ['p-sashitsukae'] }),
      miss('*Đi cấp cứu ngay bây giờ', 'jumbi', '差し支えない = không sao. Hiện giờ chưa cần.', { notes: ['p-sashitsukae'] }),
      miss('*Chỉ đi khi có đủ cả ba dấu hiệu', 'jumbi', 'そのどれか一つでも: một dấu hiệu là đủ. Hiểu nhầm chỗ này rất nguy hiểm.', { notes: ['p-sashitsukae'] })])),
    jumbi: scene('room', 1300, '', '', '', walk('Phòng khi phải đi gấp, gom sẵn giấy tờ của bé trong ngăn tủ. Xong thì để túi ở cửa.', { door: 'keiren' }, { shop: true, need: 'Túi còn trống. Mở ngăn tủ đi.' })),
    keiren: scene('room', 960, '', '', '', { narr: '23:41. Bé Bin đột nhiên trợn mắt, tay chân co cứng rồi giật liên hồi. Gọi không thưa. Miệng sùi bọt.', ...ask('Mười giây đầu tiên, làm gì?', [], [
      good('*Đặt bé nằm nghiêng chỗ phẳng, nới cổ áo, nhìn đồng hồ', 'gofun', 'Nằm nghiêng để không sặc, và ghi giờ bắt đầu. Hai việc quan trọng nhất.', { completes: ['inochi'], notes: ['l-keiren'] }),
      miss('*Nhét thìa quấn khăn vào miệng để bé không cắn lưỡi', 'kuchi', 'Tuyệt đối không. Có thể gãy răng, chặn đường thở hoặc làm bé nôn.', { notes: ['l-keiren'] }),
      miss('*Ôm chặt, lay mạnh và gọi thật to', 'kuchi', 'Lay và ghì không làm dừng cơn giật mà dễ gây chấn thương.', { notes: ['l-keiren'] })]) }),
    kuchi: scene('room', 960, '', '', '', { narr: 'Vợ/chồng bạn giữ tay bạn lại: "Đừng! Cho con nằm nghiêng!". Hai người đặt bé xuống tấm đệm phẳng, nghiêng người bé, nhìn đồng hồ.', next: 'gofun', completes: ['inochi'] }),
    gofun: scene('room', 960, '', '', '', { narr: '23:47. Đã sáu phút. Bé vẫn giật. Đây là lần đầu tiên trong đời bé.', ...ask('Bây giờ thì sao?', [], [
      good('*Gọi 119 ngay', 'call', 'Kéo dài từ 5 phút trở lên thì gọi 119. Lần đầu co giật cũng là lý do để gọi.', { spot: 'phone', notes: ['v-keiren'] }),
      odd('*Gọi lại #8000 để hỏi xem có gấp không', 'call', '#8000 dành cho lúc còn phân vân. Giật quá 5 phút thì không còn gì để phân vân.', { notes: ['v-keiren'] }),
      miss('*Bế bé ra cửa, tự lái xe đi viện', 'call', 'Đang giật mà bế đi xe thì không ai canh được đường thở. Xe cấp cứu có oxy và thuốc.', { spot: 'door', notes: ['v-keiren'] })]) }),
    call: scene('room', 1010, rei, '119番、消防です。火事ですか、救急ですか。救急でしたら、住所を、建物の名前と部屋番号まで、分かる範囲でゆっくり教えてください。', '119, cứu hỏa đây. Cháy hay cấp cứu? Nếu cấp cứu, cho biết địa chỉ, cả tên tòa nhà và số phòng, cứ nói chậm rãi những gì anh/chị biết.', ask('Câu đầu tiên bạn nói?', [], [
      good('救急です。本町二丁目五の八、さくら荘、二〇二号室です。', 'joho', 'Loại việc, rồi địa chỉ. Có địa chỉ là xe có thể xuất phát, chi tiết nói sau.', { notes: ['p-kyukyu'] }),
      odd('子どもがけいれんしています。早く来てください！', 'joho', 'Ai cũng sẽ hét lên như thế. Nhưng không có địa chỉ thì xe không biết đi đâu.', { notes: ['p-kyukyu'] }),
      miss('さくら荘です。すぐ分かると思います。', 'joho', 'Cả thành phố có thể có vài さくら荘. Cần 本町2-5-8 và số phòng.', { notes: ['p-kyukyu'] })])),
    joho: scene('room', 1010, rei, '救急車、もう向かっています。どなたが、どうされましたか。けいれんでしたら、始まった時刻と、今も続いているかどうか、これまでに同じことがあったかも教えてください。', 'Xe cấp cứu đang tới rồi. Ai bị, bị làm sao ạ? Nếu là co giật thì cho biết giờ bắt đầu, giờ còn tiếp diễn không, và trước đây đã từng bị chưa.', form('Báo tin cho tổng đài.', [['年齢', '2歳/12歳/2か月', 0], ['始まった時刻', '23時41分/23時47分/21時30分', 0], ['現在', '続いている/止まった', 0], ['これまで', '初めて/2回目', 0]], [],
      good('*Chính xác dù tay run', 'shiji', '23:41 là lúc bắt đầu, 23:47 là lúc bạn quyết định gọi. Nhầm hai mốc thì họ tưởng mới giật.', { completes: ['kyukyu'], notes: ['p-kyukyu'] }), miss('*Báo nhầm', 'shiji', '2 tuổi, bắt đầu 23:41, vẫn đang giật, lần đầu tiên.', { completes: ['kyukyu'], notes: ['p-kyukyu'] }))),
    shiji: scene('room', 1010, rei, '分かりました。体を横に向けたまま、吐いた物で喉が詰まらないように見ていてください。もうお一人いらっしゃれば、玄関の鍵を開けて、外で救急車を案内していただけますか。', 'Tôi hiểu rồi. Cứ để bé nằm nghiêng, canh sao cho chất nôn không làm nghẹt họng. Nếu có thêm một người lớn nữa thì nhờ mở khóa cửa và ra ngoài dẫn đường cho xe được không?', ask('Hai vợ chồng chia việc thế nào?', [], [
      good('*Một người canh bé nằm nghiêng, một người mở cửa ra đón xe', 'taiin', 'もうお一人いらっしゃれば: nếu còn một người nữa. Chia đôi là đúng ý.', { notes: ['v-mukau'] }),
      miss('*Cả hai xuống đường đón xe cho nhanh', 'taiin', '見ていてください: phải luôn có người nhìn bé.', { notes: ['v-mukau'] }),
      odd('*Cả hai ngồi cạnh bé, chờ chuông cửa', 'taiin', 'Bé có người canh là tốt, nhưng cửa khóa và không ai dẫn đường sẽ mất thêm vài phút.', { notes: ['v-mukau'] })])),
    taiin: scene('genkan', 905, tai, '救急隊です。今は止まっているようですね。何時何分ごろに止まりましたか。それから、手足の動きは左右同じでしたか、どちらか片方だけ強かった、ということは？', 'Đội cấp cứu đây. Có vẻ bé đã ngừng giật. Khoảng mấy giờ mấy phút thì ngừng ạ? Và tay chân hai bên giật như nhau, hay một bên mạnh hơn?', { narr: 'Cơn giật dừng lúc 23:49. Bé giật đều cả hai bên.', ...ask('Bạn báo thế nào?', [], [
      good('二十三時四十九分に止まりました。八分ほどです。左右とも同じように動いていました。', 'byouin', '41 tới 49 là 8 phút. 左右同じ hay lệch một bên là điều bác sĩ rất muốn biết.', { notes: ['v-sayu'] }),
      odd('十分くらい前に止まりました。左右は同じです。', 'byouin', 'Tạm được, nhưng bạn có giờ chính xác thì nên nói.', { notes: ['v-sayu'] }),
      miss('四十九分間続きました。', 'byouin', '49分 là phút của đồng hồ, không phải độ dài. Khác nhau một trời một vực.', { notes: ['v-sayu'] })]) }),
    byouin: scene('er', 825, isha, '診察と検査の結果から、熱性けいれんと考えられます。意識も戻っていますので、ひとまず安心してください。ただ、時間が長めでしたので、今夜は念のため、こちらで様子を見させてください。', 'Từ kết quả khám và xét nghiệm, có thể nghĩ là co giật do sốt. Bé đã tỉnh lại nên trước mắt anh/chị yên tâm. Tuy vậy cơn giật hơi dài nên đêm nay, để chắc chắn, xin cho bé ở lại đây theo dõi.', { narr: '1:10 sáng, phòng cấp cứu.', ...ask('Bạn muốn biết điều quan trọng nhất cho lần sau.', [], [
      good('また起きた場合、何分続いたら救急車を呼べばいいでしょうか。', 'mata', 'Xin một con số để lần sau không phải đoán. Câu hỏi đáng giá nhất đêm nay.', { notes: ['p-nanpun'] }),
      odd('もう大丈夫ということですね。帰ってもいいですか。', 'mata', 'ひとまず = tạm thời. Bác sĩ vừa xin cho bé ở lại.', { notes: ['p-nanpun'] }),
      miss('私が早く薬を飲ませなかったせいですか。', 'mata', 'Không phải lỗi của bạn, và thuốc hạ sốt cũng không ngăn được cơn giật. Hỏi về lần sau sẽ có ích hơn.', { notes: ['p-nanpun'] })]) }),
    mata: scene('er', 825, isha, '五分を超えたら、迷わず呼んでください。短く止まっても、意識がなかなか戻らないとか、何度も繰り返すときは同じです。余裕があれば、動画を撮っておいていただくと、診断の助けになります。', 'Quá 5 phút thì cứ gọi, đừng do dự. Dù ngừng nhanh nhưng mãi không tỉnh, hoặc giật đi giật lại nhiều lần thì cũng gọi. Nếu có người rảnh tay, quay video lại sẽ giúp chẩn đoán.', cloze('Nhắc lại cho chắc.', '五分以内に止まっても、意識が戻らなければ＿＿、ということですね。', [], [
      good('救急車を呼ぶ', 'yakkyoku', '同じです: trường hợp này cũng gọi 119. Nhắc lại để tránh hiểu nhầm.', { notes: ['l-keiren'] }), miss('朝まで待つ', 'yakkyoku', 'Ngược hẳn. Không tỉnh lại là dấu hiệu nguy hiểm.', { notes: ['l-keiren'] }), miss('動画を撮る', 'yakkyoku', 'Quay video là khi có người rảnh tay, không thay cho gọi cấp cứu.', { notes: ['l-keiren'] })])),
    yakkyoku: scene('er', 1710, yaku, '坐薬が二種類出ています。こちらのけいれん予防のほうを先に入れて、解熱剤は三十分以上空けてからお使いください。順番が逆になると、予防のお薬の吸収が悪くなってしまうんです。', 'Có hai loại thuốc đặt hậu môn. Loại phòng co giật này đặt trước, rồi cách từ 30 phút trở lên mới dùng thuốc hạ sốt. Nếu đảo thứ tự thì thuốc phòng co giật sẽ hấp thu kém đi.', { narr: 'Sáng hôm sau. Bé Bin đòi ăn chuối.', ...form('Ghi lên túi thuốc.', [['先に使う', 'けいれん予防の坐薬/解熱剤の坐薬', 0], ['間隔', '30分以上/30分以内/同時でよい', 0], ['使い方', 'お尻から入れる/水で飲む', 0]], [],
      good('*Ghi rõ, dán lên tủ lạnh', 'fin', '坐薬 viết là "thuốc ngồi" nhưng là thuốc đặt hậu môn. Thứ tự và khoảng cách luôn theo lời dược sĩ.', { completes: ['kusuri'], notes: ['v-zayaku'] }), miss('*Ghi nhầm', 'fin', 'Phòng co giật trước, cách ít nhất 30 phút rồi mới hạ sốt. Cả hai đều đặt hậu môn.', { notes: ['v-zayaku'] })) }),
    fin: scene('room', 960, '', '', '', { narr: 'Chiều. An ngồi cạnh giường, kể cho em nghe về chiếc xe cấp cứu. Trên tủ lạnh có tờ giấy: 23:41, 8 phút, 5 phút thì gọi.', end: true }),
  },
  notes: {
    'v-guttari': vocab('ぐったり／目が合う／反応が鈍い', 'Lả đi / nhìn lại khi gọi / phản ứng chậm.'),
    'p-sashitsukae': phrase('〜で差し支えないかと思います', 'Tôi nghĩ như vậy cũng không sao. Lời khuyên nhẹ của người có chuyên môn.'),
    'v-nimotsu': vocab('医療証／母子健康手帳／お薬手帳', 'Thẻ trợ cấp y tế / sổ mẹ và bé / sổ ghi thuốc. Ba thứ nên để sẵn một túi.'),
    'v-keiren': vocab('けいれん／白目をむく／ひきつけ', 'Co giật / trợn mắt / từ cũ chỉ trẻ co giật.'),
    'p-kyukyu': phrase('救急です。住所は〜です', 'Khi gọi 119: loại việc, địa chỉ, rồi mới tới tình trạng.'),
    'v-mukau': vocab('向かっています／喉が詰まる', 'Đang trên đường tới / nghẹt họng.'),
    'v-sayu': vocab('左右／片方', 'Hai bên trái phải / một bên.'),
    'p-nanpun': phrase('何分続いたら救急車を呼べばいいでしょうか', 'Xin bác sĩ một mốc cụ thể.'),
    'v-zayaku': vocab('坐薬／解熱剤／予防', 'Thuốc đặt hậu môn / thuốc hạ sốt / phòng ngừa.'),
    'l-8000': { ...life('Gọi #8000 khi con ốm ban đêm', 'Bác sĩ nhi hoặc y tá tư vấn nên theo dõi hay đi viện. Toàn quốc dùng chung số, nhưng giờ làm việc mỗi tỉnh một khác. Người lớn thì nhiều nơi có #7119. Rõ là nguy cấp thì gọi thẳng 119.', 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/newpage_55223.html'), checkedAt: '2026-12-23' },
    'l-keiren': { ...life('Trẻ co giật do sốt', 'Đặt nằm chỗ phẳng, nghiêng người, ghi giờ bắt đầu, không cho gì vào miệng, không lay. Gọi 119 khi kéo dài từ 5 phút, hoặc đã ngừng mà bé không tỉnh hẳn.', 'https://www.city.funabashi.lg.jp/kodomo/kenkou/003/p002560_d/fil/gaido19-20.pdf'), checkedAt: '2026-12-23' },
  },
});
