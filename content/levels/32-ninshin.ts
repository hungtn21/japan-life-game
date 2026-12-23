import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const mado = '母子保健係', hoken = '保健師', josan = '助産師', koseki = '戸籍係', isha = '産科医';
export default level({
  id: '32-ninshin', chapter: 7, rate: 1.3, timer: 17, title: 'Nhà sắp có em bé', titleJa: '妊娠から出生届まで',
  intro: 'Hai vợ chồng bạn sắp có con. Bệnh viện vừa xác nhận thai 9 tuần, dự sinh 2/9. Cả hai đều quốc tịch Việt Nam. Hôm nay là thứ Sáu, hai người cùng ra 市役所.',
  missions: [main('techo', 'Nhận được sổ mẹ và bé'), main('todoke', 'Làm giấy tờ cho con đúng hạn'), side('soudan', 'Nói thật nỗi lo với chuyên viên'), side('okane', 'Tính đúng tiền sinh'), side('hasui', 'Xử lý đúng khi vỡ ối')],
  places: {
    office: { theme: 'office', width: 2400, props: [prop('counter', 620, '母子保健', { w: 340, c: '#e05a7a' }), prop('poster', 940, '両親学級\n参加者募集', { id: 'gakkyu', label: 'Tờ thông báo lớp cha mẹ', c: '#e05a7a', w: 160 }), prop('seats', 1230, '', { c: '#e0a020', w: 190 }), prop('counter', 1980, '戸籍', { w: 320, c: '#5b9a74' }), prop('plant', 2260)], npcs: [npc(mado, 'suitF', 620, { behind: true }), npc(hoken, 'nurse', 1500, { id: 'hoken', label: 'Chuyên viên y tế' }), npc(koseki, 'suit', 1980, { behind: true })] },
    clinic: { theme: 'clinic', width: 2100, props: [prop('counter', 560, '産科受付', { w: 340, c: '#e05a7a' }), prop('seats', 960, '', { c: '#e8a0b4', w: 190 }), prop('window', 1250), prop('desk', 1580, '')], npcs: [npc(josan, 'nurse', 560, { behind: true }), npc(isha, 'doctor', 1380)] },
    room: { theme: 'room', width: 1900, props: [prop('window', 520, 'night'), prop('sofa', 840, '', { c: '#d98a9a' }), prop('phone', 1200, '', { id: 'phone', label: 'Điện thoại' }), prop('door', 1560, '', { id: 'furo', label: 'Phòng tắm' })] },
  },
  signs: { gakkyu: { title: 'Lớp học cho cha mẹ', ja: '両親学級　第2土曜 10時〜12時\n定員12組・先着順\n申込：前月1日から電話で\n（平日 9時〜17時）', narr: '12 cặp, ai đăng ký trước được trước. Gọi điện từ ngày 1 của tháng trước, giờ hành chính.', notes: ['v-gakkyu'] } },
  start: 'todoke',
  scenes: {
    todoke: scene('office', 490, mado, 'おはようございます。本日はどういったご用件でしょうか。病院で予定日が決まってからのお手続きと、転入に伴うお手続きとで、窓口が分かれておりまして。', 'Xin chào. Hôm nay anh/chị cần gì ạ? Thủ tục sau khi bệnh viện cho biết ngày dự sinh và thủ tục khi chuyển đến là hai quầy khác nhau.', order('Nói việc cần làm.', '妊娠届を/出したいのですが、/母子健康手帳も/こちらで/いただけますか', [],
      good('*Gọn trong một câu', 'form', '妊娠届 nộp xong là được phát 母子健康手帳, cuốn sổ theo suốt tới lúc con đi học.', { notes: ['v-boshi'] }), miss('*Lộn xộn', 'form', '妊娠届を出したいのですが → 母子健康手帳も → いただけますか.', { notes: ['v-boshi'] }))),
    form: scene('office', 490, mado, 'おめでとうございます。では、届出書をお願いします。予定日と週数は、病院で言われたとおりにお書きください。里帰り出産のご予定がなければ、「なし」に丸で結構です。', 'Chúc mừng hai anh/chị. Vậy nhờ điền tờ khai. Ngày dự sinh và số tuần thì ghi đúng như bệnh viện nói. Nếu không định về quê sinh thì khoanh "không" là được.', { narr: 'Hai bạn định sinh ở bệnh viện gần nhà.', ...form('Điền 妊娠届.', [['出産予定日', '9月2日/2月9日/9月20日', 0], ['妊娠週数', '9週/9か月/19週', 0], ['里帰り出産', 'なし/あり', 0]], [],
      good('*Đúng hết', 'gengo', '里帰り出産 = về nhà cha mẹ để sinh. Phổ biến ở Nhật nên lúc nào họ cũng hỏi.', { completes: ['techo'], notes: ['v-satogaeri'] }), miss('*Có chỗ nhầm', 'gengo', 'Dự sinh 2/9 kiểu Việt là 9月2日. 9週 = 9 tuần. Sinh gần nhà nên なし.', { completes: ['techo'], notes: ['v-satogaeri'] })) }),
    gengo: scene('office', 490, mado, 'こちらが健診の受診票、十四回分です。検査の費用がこの券の金額を超えた分は、病院の窓口でご負担いただきます。すべて無料になるわけではありませんので、ご注意ください。', 'Đây là phiếu khám thai, 14 lần. Phần chi phí xét nghiệm vượt số tiền ghi trên phiếu thì anh/chị trả tại quầy bệnh viện. Không phải là miễn phí toàn bộ, xin lưu ý.', ask('Đi khám cần chuẩn bị gì?', [], [
      good('*Mang phiếu, sổ và cả tiền để trả phần vượt', 'walk1', '超えた分は…ご負担: phần vượt tự trả. Số tiền hỗ trợ mỗi nơi một khác.', { notes: ['v-kenshin'] }),
      miss('*Chỉ cần phiếu, 14 lần đầu miễn phí hết', 'walk1', 'すべて無料になるわけではありません: không phải miễn phí hết.', { notes: ['v-kenshin'] }),
      miss('*Trả hết rồi mang hóa đơn ra thành phố', 'walk1', 'Phiếu dùng trực tiếp tại bệnh viện. Chỉ khi khám ở nơi không nhận phiếu mới phải làm kiểu hoàn tiền.', { notes: ['v-kenshin'] })])),
    walk1: scene('office', 800, '', '', '', walk('Xem tờ thông báo, rồi gặp chuyên viên y tế.', { hoken: 'mendan' })),
    mendan: scene('office', 1370, hoken, 'こちらでは、皆さん全員にお話を伺っているんですよ。体調のことでも、お金や暮らしのことでも、差し支えなければ、今少しでも気になっていることを聞かせていただけますか。', 'Ở đây chúng tôi trò chuyện với tất cả mọi người. Chuyện sức khỏe, tiền bạc hay cuộc sống đều được, nếu không phiền thì hai anh/chị kể điều đang bận tâm, dù nhỏ, được không?', { narr: 'Ông bà hai bên đều ở Việt Nam. Hai bạn chưa biết nhờ ai sau khi sinh.', ...ask('Bạn đáp thế nào?', [], [
      good('近くに頼れる家族がいないので、産後の生活が少し不安です。', 'sango', 'Nói cụ thể thì họ mới giới thiệu được dịch vụ. 差し支えなければ là lời mời, không phải câu xã giao.', { completes: ['soudan'], notes: ['p-tayoreru'] }),
      odd('いえ、特に困っていることはありません。', 'sango', 'Phản xạ lịch sự, nhưng bạn vừa bỏ lỡ sự hỗ trợ dành sẵn cho mình.', { notes: ['p-tayoreru'] }),
      miss('それは、答えなければいけませんか。', 'sango', 'Họ đã nói 差し支えなければ rồi. Hỏi lại thế này nghe như bị tra hỏi.', { notes: ['p-tayoreru'] })]) }),
    sango: scene('office', 1370, hoken, 'でしたら、産後ケアという、助産師に相談しながら休める事業があります。それと、両親学級にもぜひ。ちょうど再来月の回が、来週の月曜から受付なんですが、毎回すぐ埋まってしまうんです。', 'Vậy thì có chương trình chăm sóc sau sinh, vừa nghỉ ngơi vừa được hộ sinh tư vấn. Và hai anh/chị nên học lớp cha mẹ nữa. Đúng lúc lớp của tháng sau nữa nhận đăng ký từ thứ Hai tuần tới, nhưng lần nào cũng kín chỗ rất nhanh.', ask('Đăng ký lớp thế nào?', [], [
      good('*Đặt báo thức, gọi lúc 9 giờ sáng thứ Hai', 'shinsatsu', 'Biển ghi 先着順 và 平日9時. すぐ埋まる = nhanh hết chỗ. Gọi ngay khi mở.', { notes: ['v-gakkyu'] }),
      miss('*Gọi vào thứ Bảy cho rảnh', 'shinsatsu', '平日 9時〜17時: thứ Bảy không ai nghe máy.', { notes: ['v-gakkyu'] }),
      odd('*Để cuối tuần sau rồi gọi', 'shinsatsu', '毎回すぐ埋まってしまう: tới lúc đó thường đã hết chỗ.', { notes: ['v-gakkyu'] })])),
    shinsatsu: scene('clinic', 1245, isha, '順調ですね。お腹の張りは、横になって休めば治まる程度なら様子を見て構いません。ただ、出血があるときや、休んでも規則的に張りが続くときは、夜中でも遠慮なく電話してください。', 'Tiến triển tốt. Nếu bụng căng mà nằm nghỉ thì hết thì cứ theo dõi, không sao. Nhưng khi ra máu, hoặc nghỉ rồi mà vẫn căng đều đặn, thì nửa đêm cũng cứ gọi, đừng ngại.', { narr: 'Mấy tháng sau, buổi khám thai.', ...ask('Trường hợp nào phải gọi ngay?', [], [
      good('*Nghỉ nửa tiếng rồi mà bụng vẫn căng đều 10 phút một lần', 'okane', '休んでも規則的に: nghỉ rồi vẫn đều đặn. Có thể là dấu hiệu sinh non.', { notes: ['v-hari'] }),
      miss('*Bụng căng khi đi bộ, nằm một lát thì hết', 'okane', '横になって休めば治まる程度なら様子を見て: loại này theo dõi được.', { notes: ['v-hari'] }),
      miss('*Ra máu một chút nhưng không đau, để sáng mai', 'okane', '出血があるとき…夜中でも: ra máu là gọi luôn, dù không đau.', { notes: ['v-hari'] })]) }),
    okane: scene('clinic', 430, josan, '当院の分娩費用は、目安で五十六万円です。直接支払制度をご利用なら、一時金の五十万円は当院が直接受け取ります。ご予約の際に五万円お預かりしていますので、退院時は残りだけで結構です。', 'Chi phí sinh ở viện chúng tôi ước chừng 560.000 yên. Nếu dùng chế độ chi trả trực tiếp thì khoản trợ cấp 500.000 yên viện nhận thẳng. Lúc đặt chỗ chúng tôi đã giữ 50.000 yên, nên khi ra viện chỉ trả phần còn lại.', form('Tính tiền phải mang.', [['一時金', '50万円/56万円/5万円', 0], ['予約金（支払い済み）', '5万円/6万円/なし', 0], ['退院時に払う額', '1万円/6万円/51万円', 0]], [],
      good('*Tính đúng', 'yoru', '56 − 50 − 5 = 1 vạn yên. Số thật còn đổi theo ngày giờ sinh và loại phòng.', { completes: ['okane'], notes: ['l-ichijikin'] }), miss('*Tính nhầm', 'yoru', '56 vạn trừ 50 vạn trợ cấp, trừ tiếp 5 vạn đã đặt cọc, còn 1 vạn yên.', { notes: ['l-ichijikin'] }))),
    yoru: scene('room', 700, '', '', '', { narr: 'Đêm 23/8, 23:20. Có nước chảy ra, không cầm lại được. Chưa hề đau bụng. Hai người nhìn nhau.', ...ask('Làm gì trước?', [], [
      good('*Gọi bệnh viện ngay', 'denwa', 'Vỡ ối (破水) thì gọi ngay dù chưa đau, vì có nguy cơ nhiễm trùng.', { spot: 'phone', completes: ['hasui'], notes: ['v-hasui'] }),
      miss('*Đi tắm cho sạch rồi tính', 'furo', 'Vỡ ối rồi thì không được tắm, dễ nhiễm trùng.', { spot: 'furo', notes: ['v-hasui'] }),
      odd('*Chờ tới khi đau đều 10 phút một lần', 'denwa', 'Mốc 10 phút là cho cơn đau chuyển dạ. Vỡ ối thì không chờ.', { notes: ['v-hasui'] })]) }),
    furo: scene('room', 1420, '', '', '', { narr: 'Vừa mở vòi nước, bạn sực nhớ lời cô hộ sinh: 「破水したら、お風呂には入らないで」. Hai người quay ra lấy điện thoại.', next: 'denwa' }),
    denwa: scene('room', 1070, josan, 'はい、産科病棟です。どうされましたか。落ち着いて、今の状態と、予定日を教えていただけますか。陣痛があるようでしたら、何分おきかもお願いします。', 'Vâng, khoa sản đây ạ. Có chuyện gì thế ạ? Cứ bình tĩnh cho tôi biết tình trạng bây giờ và ngày dự sinh. Nếu đã đau thì cho biết mấy phút một lần.', ask('Bạn báo thế nào?', [], [
      good('予定日は九月二日です。十分ほど前に破水したようです。陣痛はまだありません。', 'umareta', 'Ngày dự sinh, chuyện gì, từ khi nào, chưa có gì: đủ bốn ý trong ba câu.', { notes: ['p-yoda'] }),
      odd('水が出ました。どうすればいいですか。', 'umareta', '水が出ました nghe như hỏng ống nước. Từ cần nhớ: 破水.', { notes: ['p-yoda'] }),
      miss('陣痛が十分おきに来ています。', 'umareta', 'Chưa hề đau. Báo sai thì họ chuẩn bị sai.', { notes: ['p-yoda'] })])),
    umareta: scene('clinic', 430, josan, 'おめでとうございます、元気な赤ちゃんですよ。こちらが出生証明書で、出生届と一枚の用紙になっています。左側はご家族で記入して、市役所に出してくださいね。', 'Chúc mừng hai anh/chị, em bé khỏe lắm. Đây là giấy chứng sinh, nằm chung một tờ với tờ khai sinh. Phần bên trái gia đình điền rồi nộp cho 市役所 nhé.', { narr: 'Ngày 24/8, 5:42 sáng. Tiếng khóc đầu tiên.', next: 'koseki' }),
    koseki: scene('office', 1850, koseki, '出生届は、お生まれになった日を一日目と数えて、十四日以内です。それとは別に、ご両親とも外国籍ですので、お子さんの在留資格の取得申請を、三十日以内に入管でお願いいたします。', 'Khai sinh thì trong 14 ngày, tính ngày sinh là ngày thứ nhất. Ngoài ra vì cả bố mẹ đều quốc tịch nước ngoài nên xin anh/chị nộp đơn xin tư cách lưu trú cho bé ở Cục nhập cảnh trong vòng 30 ngày.', form('Ghi vào lịch.', [['出生届の期限', '9月6日/9月7日/9月23日', 0], ['在留資格取得の申請', '30日以内/14日以内/90日以内', 0], ['申請先', '入管/市役所/病院', 0]], [],
      good('*Ghi đúng cả hai hạn', 'rokuju', 'Ngày 24/8 là ngày thứ nhất nên ngày thứ 14 là 6/9. Hai việc, hai nơi, hai hạn khác nhau.', { completes: ['todoke'], notes: ['l-shussei'] }), miss('*Nhầm một chỗ', 'rokuju', '生まれた日を一日目と数えて: 24/8 là ngày 1, vậy ngày 14 là 6/9. Tư cách lưu trú: 30 ngày, ở 入管.', { completes: ['todoke'], notes: ['l-shussei'] }))),
    rokuju: scene('office', 1850, koseki, 'お子さんは、在留資格がなくても、お生まれから六十日までは日本にいられます。ただ、それを見越して申請を後回しにされる方がいらっしゃいまして。期限はあくまで三十日ですので。', 'Bé không có tư cách lưu trú vẫn được ở Nhật tới 60 ngày từ khi sinh. Nhưng có người ỷ vào đó mà để đơn lại sau. Hạn nộp vẫn cứ là 30 ngày ạ.', cloze('Nhắc lại cho chắc.', '六十日いられるとしても、申請は＿＿三十日以内ですね。', [], [
      good('あくまで', 'fin', 'あくまで = dù thế nào vẫn là. Nhấn đúng điều nhân viên muốn dặn.', { notes: ['p-akumade'] }), miss('たかだか', 'fin', 'たかだか = cùng lắm chỉ, nghe như coi nhẹ.', { notes: ['p-akumade'] }), miss('かろうじて', 'fin', 'かろうじて = suýt soát mới được. Không hợp với thời hạn.', { notes: ['p-akumade'] })])),
    fin: scene('room', 700, '', '', '', { narr: 'Ba giờ sáng, cả nhà cùng thức. Trên bàn là cuốn sổ mẹ và bé, trang đầu đã có tên.', end: true }),
  },
  notes: {
    'v-boshi': vocab('妊娠届／母子健康手帳', 'Tờ khai mang thai / sổ sức khỏe mẹ và bé. Nhiều nơi có bản tiếng Việt, cứ hỏi ở quầy.'),
    'v-satogaeri': vocab('里帰り出産／妊娠週数', 'Về nhà cha mẹ để sinh / số tuần thai.'),
    'v-kenshin': vocab('妊婦健診／受診票', 'Khám thai định kỳ / phiếu hỗ trợ tiền khám. Số tiền tùy địa phương.'),
    'v-gakkyu': vocab('両親学級／先着順／埋まる', 'Lớp cho cha mẹ / ai trước được trước / kín chỗ.'),
    'p-tayoreru': phrase('頼れる家族が近くにいない', 'Nói mình không có người giúp gần nhà. Câu mở ra nhiều hỗ trợ.'),
    'v-hari': vocab('お腹の張り／治まる／規則的に', 'Căng cứng bụng / dịu đi / đều đặn.'),
    'v-hasui': vocab('破水／陣痛', 'Vỡ ối / cơn đau chuyển dạ. Vỡ ối: gọi viện ngay, không tắm.'),
    'p-yoda': phrase('〜したようです', 'Hình như đã. Báo điều mình thấy mà chưa chắc.'),
    'p-akumade': phrase('あくまで〜', 'Dù sao vẫn là, không ngoại lệ.'),
    'l-ichijikin': { ...life('出産育児一時金', 'Bảo hiểm y tế chi 500.000 yên mỗi bé (một số trường hợp 488.000). Dùng 直接支払制度 thì viện nhận thẳng, bạn chỉ trả phần vượt. Nếu chi phí thấp hơn, làm đơn để nhận phần chênh lệch.', 'https://www.kyoukaikenpo.or.jp/benefit/childbirth/002/index.html'), checkedAt: '2026-12-23' },
    'l-shussei': { ...life('Con sinh ở Nhật, cha mẹ đều là người nước ngoài', 'Con không có quốc tịch Nhật. Ở lại quá 60 ngày thì phải xin 在留資格取得, nộp trong 30 ngày từ khi sinh. Nhớ làm cả giấy khai sinh và hộ chiếu với đại sứ quán.', 'https://www.moj.go.jp/isa/applications/procedures/16-10.html'), checkedAt: '2026-12-23' },
  },
});
