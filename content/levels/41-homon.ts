import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const uke = '受付', bucho = '購買部長', kacho = '佐々木課長';
export default level({
  id: '41-homon', chapter: 9, rate: 1.36, timer: 13, title: 'Thăm khách hàng', titleJa: '取引先への訪問',
  intro: 'Bạn đã làm ở さくら商事 vài năm. Hôm nay 14:00, bạn cùng 佐々木課長 tới みどり電機 gặp trưởng phòng mua hàng mới nhậm chức. Đây là lần đầu gặp mặt, và bạn là người nói chính.',
  missions: [main('need', 'Nắm đúng nhu cầu của khách'), main('promise', 'Không hứa điều chưa chắc'), side('card', 'Trao danh thiếp đúng phép'), side('seat', 'Ngồi đúng chỗ'), side('past', 'Gỡ được khúc mắc cũ')],
  places: {
    street: { theme: 'street', width: 2200, props: [prop('building', 420, 'カフェ', { c: '#c98f6a', w: 300 }), prop('tree', 800), prop('building', 1360, 'みどり電機', { c: '#5b9a74', w: 460, id: 'hq', label: 'Trụ sở みどり電機' }), prop('tree', 1800)], npcs: [npc(kacho, 'suit', 980)] },
    lobby: { theme: 'office', width: 2300, props: [prop('poster', 420, '入館の際は\n入館証を\nご着用ください', { id: 'rule', label: 'Bảng nội quy', c: '#5b9a74', w: 170 }), prop('counter', 880, '総合受付', { w: 380, c: '#5b9a74' }), prop('sofa', 1330, '', { c: '#7b9fb8' }), prop('elevator', 1720, '', { id: 'lift', label: 'Thang máy' }), prop('plant', 1960)], npcs: [npc(uke, 'suitF', 880, { behind: true, id: 'uke', label: 'Lễ tân' })] },
    room: { theme: 'office', width: 2100, props: [prop('door', 260, '応接室'), prop('seats', 620, '', { c: '#8a5a3c', w: 100, id: 'near', label: 'Ghế sát cửa' }), prop('table', 1080, ''), prop('sofa', 1500, '', { c: '#8a5a3c', id: 'far', label: 'Sofa phía trong' }), prop('window', 1300), prop('plant', 1880)], npcs: [npc(bucho, 'uncle', 900)] },
  },
  signs: { rule: { title: 'Nội quy vào tòa nhà', ja: 'ご来館の方は、受付にて入館票をご記入のうえ、入館証をお受け取りください。お帰りの際は必ずご返却ください。', narr: 'Ghi phiếu trước, nhận thẻ sau, lúc về phải trả thẻ.', notes: ['v-nyukan'] } },
  start: 'early',
  scenes: {
    early: scene('street', 850, kacho, '今、十三時四十分か。少し早いね。先方も準備があるだろうし、あまり早く押しかけても、かえって気を遣わせてしまうからなあ。', 'Giờ là 13:40 à. Hơi sớm nhỉ. Bên đó chắc cũng đang chuẩn bị, tới sớm quá lại làm họ phải bận tâm.', ask('Bạn làm gì?', [], [
      good('*Đợi bên ngoài, cởi áo khoác và tắt chuông, khoảng 5 phút trước giờ hẹn mới vào quầy', 'enter', 'Tới sớm quá cũng là làm phiền. Áo khoác thường cởi trước khi bước vào tòa nhà.', { notes: ['p-kiozukau'] }),
      odd('*Vào quầy lễ tân ngay để chứng tỏ mình đúng giờ', 'enter', 'かえって = ngược lại. Sếp vừa nói tới sớm quá thì khách phải bận tâm.', { notes: ['p-kiozukau'] }),
      miss('*Gọi cho khách, xin gặp sớm 15 phút', 'enter', 'Đẩy sự bất tiện sang phía khách, đúng điều sếp muốn tránh.', { notes: ['p-kiozukau'] })])),
    enter: scene('lobby', 260, '', '', '', walk('13:55. Tới báo ở quầy lễ tân.', { uke: 'uke' }, { blocked: { lift: 'Chưa có thẻ vào cửa, phải qua lễ tân trước.' } })),
    uke: scene('lobby', 740, uke, 'いらっしゃいませ。恐れ入りますが、御社名とお名前、それから、お約束の時間と弊社の担当者の名前を、お伺いしてもよろしいでしょうか。', 'Kính chào quý khách. Xin lỗi, cho tôi hỏi tên công ty, tên quý khách, giờ hẹn và người phụ trách bên tôi được không ạ?', order('Báo tên cho đủ ý.', 'お世話になっております。/さくら商事の佐々木とグエンと申します。/十四時に/購買部の部長様と/お約束をいただいております', [],
      good('*Đủ bốn ý, đúng thứ tự', 'slip', 'Chào, công ty và tên, giờ, người gặp. Lễ tân nối máy được ngay.', { notes: ['p-oyakusoku9'] }), miss('*Thứ tự lộn xộn', 'slip', 'Trình tự: chào → công ty, tên → giờ → người gặp → có hẹn.', { notes: ['p-oyakusoku9'] }))),
    slip: scene('lobby', 740, uke, '承っております。ただ、あいにく前の会議が長引いておりまして、五分ほどお待たせするかと存じます。先にこちらの入館票に、代表の方のお名前と人数、入館時刻をご記入いただけますか。', 'Tôi đã nhận thông tin ạ. Có điều cuộc họp trước đang kéo dài, chắc quý vị phải đợi khoảng 5 phút. Trước hết xin ghi tên người đại diện, số người và giờ vào vào phiếu này.', { narr: 'Đồng hồ sau quầy chỉ 13:56. Hôm nay bạn đi cùng sếp.', ...form('Điền phiếu vào tòa nhà.', [['代表者名', 'さくら商事　佐々木/さくら商事　グエン/みどり電機　佐々木', 0], ['人数', '2名/1名/3名', 0], ['入館時刻', '13:56/14:00/14:05', 0]], [],
      good('*Ghi đúng', 'up', '代表 là người có chức vụ cao nhất trong đoàn. Giờ vào là giờ thực tế, không phải giờ hẹn.', { notes: ['v-nyukan'] }), miss('*Ghi sai một chỗ', 'up', 'Người đại diện là 課長, hai người, và giờ vào thực tế là 13:56.', { notes: ['v-nyukan'] })) }),
    up: scene('lobby', 1100, '', '', '', walk('Đeo thẻ rồi lên tầng 8.', { lift: 'guide' }, { blocked: { uke: 'Xong thủ tục rồi, lên thôi.' } })),
    guide: scene('room', 900, uke, 'こちらでございます。間もなく参りますので、どうぞ奥のお席にお掛けになってお待ちください。', 'Đây ạ. Người phụ trách sẽ tới ngay, xin mời ngồi ghế phía trong đợi.', { ...ask('Sếp ra hiệu bạn ngồi cùng. Ngồi đâu?', [], [
      good('*Ngồi sofa phía trong, xa cửa', 'rise', 'Chỗ xa cửa là 上座, dành cho khách. Đã được mời 奥の席 thì cứ ngồi, từ chối mới là khó xử.', { spot: 'far', completes: ['seat'], notes: ['v-kamiza'] }),
      miss('*Ngồi ghế sát cửa cho khiêm tốn', 'moved', 'Sát cửa là 下座, chỗ của chủ nhà. Ngồi đó thì trưởng phòng không biết ngồi đâu.', { spot: 'near', notes: ['v-kamiza'] })]) }),
    moved: scene('room', 700, uke, '恐れ入ります、お客様にそちらのお席では申し訳ございませんので、どうぞご遠慮なさらず、奥の方へお移りください。', 'Xin lỗi, để quý khách ngồi đó thì ngại quá, xin đừng khách sáo, mời chuyển vào phía trong.', { next: 'rise' }),
    rise: scene('room', 770, bucho, 'いやあ、すっかりお待たせしてしまって。会議がなかなか終わらなくて、本当に失礼いたしました。先月、小川の後任として着任した者です。', 'Ôi, để quý vị đợi lâu quá. Họp mãi không xong, thật thất lễ. Tôi mới nhận chức tháng trước, thay cho Ogawa.', { narr: 'Ông ấy vừa vào vừa lấy hộp danh thiếp. Sếp bạn đứng cạnh.', ...ask('Trao danh thiếp thế nào?', [], [
      good('*Đứng dậy, để 課長 trao trước, rồi bạn đưa bằng hai tay, xưng công ty và tên', 'yomi', 'Bên tới thăm đưa trước, và trong đoàn thì người chức cao trước. Không trao qua mặt bàn.', { completes: ['card'], notes: ['p-meishi'] }),
      odd('*Bạn nhanh nhẹn trao trước, rồi mới tới 課長', 'yomi', 'Nhiệt tình nhưng vượt mặt sếp. Thứ tự đi từ người chức cao xuống.', { notes: ['p-meishi'] }),
      miss('*Ngồi yên, đẩy danh thiếp qua mặt bàn', 'yomi', 'Danh thiếp coi như thay mặt người. Phải đứng, dùng hai tay.', { notes: ['p-meishi'] })]) }),
    yomi: scene('room', 770, '', '', '', { narr: 'Danh thiếp ghi 「{東海林|？？？}」. Đọc là とうかいりん hay しょうじ? Cả hai đều có thật.', ...cloze('Hỏi cách đọc tên, ngay lúc nhận.', '頂戴いたします。失礼ですが、お名前は何と＿＿よろしいでしょうか。', [], [
      good('お読みすれば', 'desk', 'お + ます bỏ ます + する là khiêm nhường: tôi đọc. Hỏi lúc nhận thì không ai phiền, để cuối buổi mới hỏi mới ngại.', { notes: ['p-oyomi'] }),
      miss('お読みになれば', 'desk', 'お〜になる là tôn kính, dùng cho hành động của khách. Người đọc ở đây là bạn.', { notes: ['p-oyomi'] }),
      miss('読ませられれば', 'desk', '読ませられる là "bị bắt đọc". Nghe như bạn không muốn đọc.', { notes: ['p-oyomi'] })]) }),
    desk: scene('room', 1200, bucho, 'しょうじ、と読みます。よく間違えられるので、聞いていただけると助かります。さあさあ、どうぞお掛けになって。今、お茶を持ってこさせますから。', 'Đọc là Shōji. Hay bị đọc nhầm lắm nên hỏi thế này là tốt. Nào, mời ngồi. Tôi gọi người mang trà ra.', ask('Danh thiếp vừa nhận để đâu?', [], [
      good('*Đặt trên hộp danh thiếp, trước mặt mình, tới khi xong buổi gặp', 'talk', 'Vừa giữ phép vừa nhìn được tên. Cất vào túi khi buổi gặp kết thúc.', { notes: ['v-meishiire'] }),
      miss('*Viết luôn cách đọc しょうじ lên danh thiếp', 'talk', 'Ghi chú lên danh thiếp trước mặt họ là thất lễ. Về rồi hẵng ghi.', { notes: ['v-meishiire'] }),
      odd('*Cất ngay vào túi áo ngực để khỏi làm mất', 'talk', 'Cẩn thận thật, nhưng trông như không còn quan tâm tới người ta.', { notes: ['v-meishiire'] })])),
    talk: scene('room', 1200, bucho, 'お足元の悪い中、わざわざお越しいただいて恐縮です。実は当社も、先月このビルに移ってきたばかりでしてね。私なんか、いまだに会議室の場所を間違えるんですよ。', 'Trời mưa thế này mà quý vị cất công tới, tôi ngại quá. Thật ra công ty tôi cũng mới chuyển tới tòa nhà này tháng trước. Tôi tới giờ vẫn đi nhầm phòng họp đấy.', ask('Đáp lại câu chuyện mở đầu.', [], [
      good('とんでもないです。明るくて素敵なオフィスですね。移転のご準備も大変だったのではないですか。', 'need', 'Khiêm tốn, khen một điều cụ thể, rồi hỏi tiếp để họ nói. Câu chuyện mở đầu là để đối phương thoải mái.', { notes: ['p-ashimoto'] }),
      odd('そうですか。では、早速ですが、資料の三ページをご覧ください。', 'need', '早速ですが là câu đúng, nhưng cắt ngang lúc họ đang mở lòng thì hơi lạnh.', { notes: ['p-ashimoto'] }),
      miss('足元は大丈夫です。新しい靴ですので。', 'need', 'お足元の悪い中 là cách nói "trời mưa/tuyết thế này", không phải hỏi giày của bạn.', { notes: ['p-ashimoto'] })])),
    need: scene('room', 1200, bucho, '本題ですが、今の照明、来年三月末で保守が切れるんです。三フロア合わせて二百四十台。ただ、予算が付くのは来期なので、発注は四月以降、社内の決裁に二か月はかかります。逆算すると、お見積もりは一月末までに頂けるとありがたいですね。', 'Vào việc chính: hệ thống đèn hiện tại hết bảo trì cuối tháng 3 năm sau. Ba tầng cộng lại 240 bộ. Có điều ngân sách kỳ sau mới có, nên từ tháng 4 mới đặt hàng được, mà duyệt nội bộ mất ít nhất hai tháng. Tính ngược lại thì mong nhận báo giá trước cuối tháng 1.', form('Ghi vào sổ tay.', [['台数', '全部で240台/1フロア240台/全部で720台', 0], ['見積もりの期限', '1月末/3月末/4月以降', 0], ['発注の時期', '4月以降/1月末/3月末', 0], ['保守切れとの間', '空白期間あり→つなぎ保守を提案/空白期間なし', 0]], [],
      good('*Nắm đủ, còn thấy được khoảng trống', 'past', 'Bảo trì hết cuối tháng 3 mà tháng 4 mới đặt được: có khoảng trống. Người bán giỏi đề xuất trước khi khách hỏi.', { completes: ['need'], notes: ['v-kessai'] }), miss('*Ghi sai một mốc', 'past', '240 là tổng ba tầng; báo giá cuối tháng 1, đặt hàng từ tháng 4, bảo trì hết cuối tháng 3.', { notes: ['v-kessai'] }))),
    past: scene('room', 1200, bucho, '製品がいいのは存じ上げているんです。ただ、まあ、小川の時に、納期のことで少々行き違いがあったとは聞いておりまして…。いえ、今さらどうこうという話ではないんですけれどもね。', 'Tôi biết sản phẩm bên anh/chị tốt. Có điều, hồi Ogawa còn phụ trách, nghe nói có chút trục trặc về thời hạn giao hàng... À không, tôi không có ý bới lại chuyện cũ đâu.', ask('Ông ấy đang nói gì thật sự?', [], [
      good('その節はご迷惑をおかけいたしました。差し支えなければ、当時の状況を詳しくお聞かせいただけますか。今回の進め方に活かしたいと存じます。', 'rush', '"Không có ý bới lại" chính là vẫn còn lo. Xin lỗi, hỏi thật kỹ, nối sang lần này: gỡ được nút thắt.', { completes: ['past'], notes: ['p-sonosetsu'] }),
      odd('そうおっしゃっていただけると助かります。では、製品の説明に移ります。', 'rush', 'Tin vào nghĩa đen. Mối lo vẫn nằm đó, và sẽ hiện ra lúc duyệt.', { notes: ['p-sonosetsu'] }),
      miss('小川様からは、特に何も伺っておりませんが。', 'rush', 'Nghe như bảo ông ấy nói sai. Người bán không nên phủ nhận trước khi tìm hiểu.', { notes: ['p-sonosetsu'] })])),
    rush: scene('room', 1200, bucho, 'ちなみに、これは仮の話ですが、もし役員会で前倒しと言われた場合、二百四十台を二週間で納めていただくことは可能なんでしょうか。だいたいの感触で結構ですので。', 'Nhân tiện, đây chỉ là giả định: nếu ban giám đốc bảo làm sớm lên thì giao 240 bộ trong hai tuần được không? Áng chừng thôi cũng được.', ask('Bạn không biết chắc. Trả lời sao?', [], [
      good('この場で確かなことは申し上げられませんので、工場に確認のうえ、{明日|みょうにち}の午前中までにご連絡いたします。', 'wrap', 'Không biết thì nói không biết, kèm hạn trả lời cụ thể. Với người từng bị trễ hàng, một lời hứa bừa là chí mạng.', { completes: ['promise'], notes: ['p-konoba'] }),
      miss('おそらく大丈夫だと思います。頑張ります。', 'wrap', '"Áng chừng" của người bán sẽ được khách ghi vào tờ trình thành "được".', { notes: ['p-konoba'] }),
      odd('それは無理だと思います。', 'wrap', 'Chưa hỏi nhà máy đã từ chối. Cũng là đoán bừa, chỉ khác chiều.', { notes: ['p-konoba'] })])),
    wrap: scene('room', 1200, bucho, 'いやあ、よく分かりました。今日はいろいろとお話を伺えてよかったです。社内でも共有しておきますので、また何かありましたら、ぜひ。', 'Ồ, tôi hiểu rồi. Hôm nay nghe được nhiều điều, tốt quá. Tôi sẽ chia sẻ lại trong công ty, có gì thì lại trao đổi nhé.', { narr: 'Ông ấy gấp sổ tay lại, liếc đồng hồ.', ...ask('Bạn làm gì?', [], [
      good('では、お見積もりは一月末までに、納期の件は{明日|みょうにち}の午前中にご連絡いたします。本日は貴重なお時間をいただき、ありがとうございました。', 'lift', 'Gấp sổ + cảm ơn = hết giờ. Nhắc lại việc mình phải làm và hạn, rồi cảm ơn. Người tới thăm nên chủ động kết thúc.', { notes: ['p-kichona'] }),
      odd('ありがとうございます。では、最後に会社案内の動画を十五分ほどご覧ください。', 'lift', 'Tín hiệu kết thúc đã rất rõ. 15 phút nữa sẽ xóa hết ấn tượng tốt.', { notes: ['p-kichona'] }),
      miss('「また何か」とは、具体的にいつでしょうか。', 'lift', 'また何かありましたら chỉ là câu chào. Truy hỏi thành ra ép.', { notes: ['p-kichona'] })]) }),
    lift: scene('lobby', 1580, bucho, 'では、下までお送りしますよ。いやいや、外は雨ですし、どうせ私も一階に用がありますので。', 'Để tôi tiễn xuống tận dưới. Không không, ngoài trời mưa mà, đằng nào tôi cũng có việc ở tầng 1.', { narr: 'Trước thang máy tầng 8.', ...ask('Bạn đáp thế nào?', [], [
      good('恐れ入ります。では、お言葉に甘えて、一階までご一緒させていただきます。', 'mail', 'Thường thì từ chối nhẹ một lần: こちらで結構です. Nhưng họ đã nói cả lý do rồi thì nhận lời mới là nhã.', { notes: ['p-okotoba'] }),
      odd('いえ、本当に結構です。絶対にここまででお願いします。', 'mail', 'Khách sáo một lần là đủ. Khăng khăng thì thành gạt đi lòng tốt.', { notes: ['p-okotoba'] }),
      miss('はい、お願いします。傘も貸してもらえますか。', 'mail', 'お言葉に甘えて có giới hạn của nó.', { notes: ['p-okotoba'] })]) }),
    mail: scene('street', 850, kacho, 'お疲れさま。悪くなかったと思うよ。ああいうタイプは、口では何も言わないけど、対応の早さを一番よく見てるからね。戻ったら、まず何をする？', 'Vất vả rồi. Tôi thấy không tệ đâu. Kiểu người như vậy miệng không nói gì, nhưng để ý nhất là mình phản hồi nhanh hay chậm. Về công ty thì làm gì trước?', ask('Trả lời sếp.', [], [
      good('今日中にお礼のメールをお送りし、工場に納期を確認します。議事録も添えて、認識のずれがないようにします。', 'fin', 'Cảm ơn trong ngày, kèm tóm tắt nội dung: vừa lễ phép, vừa có bằng chứng bằng chữ.', { notes: ['v-ninshiki'] }),
      odd('一月末までに見積もりを作ります。', 'fin', 'Đúng việc, sai thứ tự. Sếp vừa nói họ để ý tốc độ phản hồi, mà hạn gần nhất là sáng mai.', { notes: ['v-ninshiki'] }),
      miss('先方から連絡が来るのを待ちます。', 'fin', 'Hai việc đang nằm ở phía bạn. Đợi là trễ.', { notes: ['v-ninshiki'] })])),
    fin: scene('street', 850, kacho, '「前の担当の頃とは、ずいぶん印象が違いますね」だってさ。さっき、エレベーターの中でこっそり言われたよ。', '"Ấn tượng khác hẳn hồi trước nhỉ." Lúc nãy trong thang máy ông ấy nói nhỏ với tôi thế đấy.', { narr: 'Mưa vừa tạnh. Bạn trả thẻ ra vào từ lúc nào, tay vẫn cầm hộp danh thiếp.', end: true, notes: ['l-meishi'] }),
  },
  notes: {
    'v-nyukan': vocab('入館票／入館証', 'Phiếu ghi khi vào tòa nhà / thẻ đeo. Lúc về phải trả thẻ.'),
    'p-kiozukau': phrase('かえって気を遣わせてしまう', 'Lại làm người ta phải bận tâm. かえって = ngược với ý định.'),
    'p-oyakusoku9': phrase('〇〇様と十四時にお約束をいただいております', 'Báo ở lễ tân: chào, công ty và tên, giờ, người gặp.'),
    'v-kamiza': vocab('上座／下座', 'Chỗ trên, xa cửa, cho khách / chỗ dưới, gần cửa, cho chủ nhà và cấp dưới.'),
    'p-meishi': phrase('さくら商事のグエンと申します。よろしくお願いいたします。', 'Câu nói khi trao danh thiếp. Đứng dậy, hai tay, bên tới thăm đưa trước, chức cao đi trước.'),
    'p-oyomi': phrase('お名前は何とお読みすればよろしいでしょうか', 'Hỏi cách đọc tên khi nhận danh thiếp.'),
    'v-meishiire': vocab('名刺入れ', 'Hộp danh thiếp. Danh thiếp nhận được đặt lên trên, để trước mặt.'),
    'p-ashimoto': phrase('お足元の悪い中、お越しいただき', 'Lời cảm ơn khách tới lúc mưa, tuyết.'),
    'v-kessai': vocab('決裁／保守／逆算', 'Duyệt của cấp có thẩm quyền / bảo trì / tính ngược từ hạn chót.'),
    'p-sonosetsu': phrase('その節はご迷惑をおかけいたしました', 'その節 = dạo đó, dùng nhắc lại việc cũ, cả khi cảm ơn lẫn xin lỗi.'),
    'p-konoba': phrase('この場で確かなことは申し上げられませんので', 'Từ chối trả lời ngay, luôn kèm hạn sẽ trả lời: 確認のうえ、{明日|みょうにち}の午前中までに.'),
    'p-kichona': phrase('貴重なお時間をいただき、ありがとうございました', 'Khép lại buổi gặp. Nói sau khi đã nhắc lại các việc phải làm.'),
    'p-okotoba': phrase('お言葉に甘えて', 'Nhận lời một đề nghị tử tế, thường sau khi đã khách sáo một lần.'),
    'v-ninshiki': vocab('認識のずれ／議事録', 'Hai bên hiểu lệch nhau / biên bản họp.'),
    'l-meishi': { ...life('Phép tắc danh thiếp', 'Thường người dưới đưa trước, nhưng đi thăm thì bên tới thăm đưa trước. Trung tâm tuyển dụng nhân lực nước ngoài Tokyo có trang giải thích phép tắc công sở bằng tiếng Nhật dễ hiểu.', 'https://tir-navicenter.metro.tokyo.lg.jp/student/syukatsu/no-15/'), checkedAt: '2026-12-23' },
  },
});
