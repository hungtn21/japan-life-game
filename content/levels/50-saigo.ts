import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const hoso = '駅の放送', bucho = '石田部長', nishi = '西村様', zei = '納税課', sato = '佐藤さん', rei = '119番', gaku = '学生', tai = '救急隊員', musume = '佐藤さんの娘さん', ten = '店員', linh = 'リン';
export default level({
  id: '50-saigo', chapter: 10, rate: 1.4, timer: 10, title: 'Một ngày rất dài', titleJa: 'いちばん長い一日',
  intro: 'Thứ Tư, 19 tháng 1. Lịch hôm nay: 10:00 gặp khách ở あさひ電工, trưa ghé tòa thị chính vì một lá thư đòi thuế. Chỉ vậy thôi. Ít nhất là theo kế hoạch.',
  missions: [main('meeting', 'Giữ được cuộc hẹn với khách'), main('save', 'Cứu người'), main('linh', 'Giúp một người đang đứng ở chỗ bạn từng đứng'), side('tax', 'Giải quyết xong lá thư đòi thuế'), side('claim', 'Lấy lại lòng tin của khách')],
  places: {
    eki: { theme: 'platform', width: 2400, props: [prop('board', 560, '運転見合わせ', { w: 280, c: '#c9542b', id: 'keiji', label: 'Bảng điện tử' }), prop('seats', 980, '', { w: 180 }), prop('train', 1560, ''), prop('stairs', 2160, '', { id: 'kaisatsu', label: 'Cầu thang ra tàu điện ngầm' })], npcs: [] },
    yakusho: { theme: 'office', width: 2000, props: [prop('seats', 480, '', { c: '#3d6db5', w: 180 }), prop('counter', 1120, '納税課', { w: 400, c: '#3d6db5' }), prop('clock', 800), prop('plant', 1560)], npcs: [npc(zei, 'suit', 1120, { behind: true })] },
    michi: { theme: 'street', width: 2600, props: [prop('house', 340, ''), prop('tree', 700), prop('building', 1080, 'さくら公園前\n集会所', { id: 'shukaijo', label: 'Nhà sinh hoạt khu phố', w: 300 }), prop('vending', 1500, ''), prop('tree', 1780), prop('house', 2240, '')], npcs: [npc(sato, 'grandma', 850), npc(gaku, 'student', 1340), npc(tai, 'rescue', 1950)] },
    asahi: { theme: 'corridor', width: 2000, props: [prop('door', 320, '会議室'), prop('window', 660), prop('plant', 900), prop('table', 1300, ''), prop('clock', 1560)], npcs: [npc(nishi, 'suit', 1130)] },
    mise: { theme: 'shop', width: 2100, props: [prop('door', 260, '入口', { id: 'deguchi', label: 'Cửa ra' }), prop('shelf', 640, '日用品', { c: '#4f9a8a' }), prop('shelf', 960, 'お茶・お菓子', { c: '#d98a4a' }), prop('counter', 1500, 'レジ', { w: 360, c: '#4f9a8a', id: 'reji', label: 'Quầy thu ngân' })], npcs: [npc(ten, 'clerkA', 1500, { behind: true }), npc(linh, 'student', 1280)] },
  },
  signs: { keiji: { title: 'Bảng điện tử', ja: '中央線　信号設備の故障のため運転見合わせ\n運転再開見込み　9時40分ごろ\n地下鉄東西線で振替輸送を行っています', narr: 'Bây giờ là 8:50.', notes: ['v-miawase'] } },
  start: 'stop',
  scenes: {
    stop: scene('eki', 200, '', '', '', walk('8:50. Sân ga đông nghịt mà không có tàu nào chạy. Xem bảng điện tử, rồi tìm đường khác.', { kaisatsu: 'hoso' })),
    hoso: scene('eki', 1900, hoso, 'お急ぎのところ、大変ご迷惑をおかけしております。中央線は、信号設備の故障により、運転を見合わせております。再開は9時40分ごろの見込みですが、再開後も、しばらくは大幅な遅れが予想されます。定期券や乗車券をお持ちの方は、地下鉄東西線の振替輸送をご利用ください。', 'Rất xin lỗi quý khách đang vội. Tuyến Chuo ngừng chạy do hỏng thiết bị tín hiệu. Dự kiến chạy lại khoảng 9:40, nhưng sau đó vẫn sẽ trễ nhiều. Khách có vé tháng hoặc vé tàu xin dùng tuyến tàu điện ngầm Tozai thay thế.', { narr: 'Đi vòng bằng tàu điện ngầm mất 95 phút tới あさひ電工. Tuyến Chuo thì bình thường 35 phút.', ...ask('Đi đường nào, tới lúc mấy giờ?', [], [
      good('*Tàu điện ngầm ngay bây giờ, tới khoảng 10:25', 'boss', '8:50 + 95 phút = 10:25. Chờ 9:40 rồi thêm 35 phút là 10:15, nhưng họ đã báo trước là sau đó còn trễ nhiều.', { notes: ['v-miawase'] }),
      odd('*Chờ tàu chạy lại, tới đúng 10:15', 'boss', 'Con số 10:15 chỉ đúng nếu không trễ. Họ vừa nói 大幅な遅れが予想されます.', { notes: ['v-miawase'] }),
      miss('*Chờ tàu chạy lại, vẫn kịp 10:00', 'boss', '9:40 mới chạy lại, cộng 35 phút đã là 10:15.', { notes: ['v-miawase'] })]) }),
    boss: scene('eki', 1900, bucho, 'おはよう。ニュースで見たよ、止まってるんだって？実はね、西村様から昨日の夕方、うちに連絡があったんだ。納品した部品のことで話があるそうで、声の様子が、いつもと違ったんだよ。僕は午前中は動けないから、先方への連絡は君に任せる。', 'Chào cậu. Tôi xem tin tức rồi, tàu dừng à? Thật ra chiều qua anh Nishimura có gọi cho mình. Nghe nói muốn trao đổi về linh kiện đã giao, giọng khác mọi khi. Sáng nay tôi không đi được nên việc liên lạc với bên đó giao cho cậu.', { narr: 'Bạn gọi về công ty trước.', ...ask('Bạn báo lại thế nào?', [], [
      good('承知しました。到着は10時25分ごろの見込みです。先方にはすぐ連絡し、結果をまたご報告します。', 'client', 'Giờ tới dự kiến, việc sẽ làm ngay, và hứa báo lại. Sếp không phải hỏi thêm câu nào.', { notes: ['p-mikomi'] }),
      odd('電車が止まっているので、遅れます。すみません。', 'client', 'Thiếu con số và thiếu bước tiếp theo.', { notes: ['p-mikomi'] }),
      miss('では、部長から西村様に、お詫びのお電話をお願いします。', 'client', 'Sếp vừa nói 君に任せる.', { notes: ['p-mikomi'] })]) }),
    client: scene('eki', 1900, nishi, 'ああ、グエンさん。電車のことは仕方がないですよ。ただ、私、11時から別の会議が入っていましてね。30分では話が終わらないと思うんです。今日中には必ずお会いしたいので、15時以降で、出直していただくことはできますか。', 'À, Nguyễn đấy à. Chuyện tàu thì chịu thôi. Có điều 11 giờ tôi có cuộc họp khác. Tôi nghĩ 30 phút không nói hết được. Tôi nhất định muốn gặp trong hôm nay, anh/chị quay lại sau 15 giờ được không?',
      ask('Bạn trả lời.', [], [
        good('ご配慮ありがとうございます。では、本日15時にお伺いします。事前に準備すべき資料はございますか。', 'letter', 'Chốt giờ, và hỏi khéo để biết trước họ định nói chuyện gì.', { completes: ['meeting'], notes: ['p-denaosu'] }),
        miss('大丈夫です。30分で終わらせますので、10時半に伺います。', 'letter', 'Người ta vừa nói 30 phút không đủ. Tự quyết hộ khách là chọc vào chỗ đang nóng.', { notes: ['p-denaosu'] }),
        miss('では、明日の15時に改めて伺います。', 'letter', '今日中には必ず = nhất định trong hôm nay.', { notes: ['p-denaosu'] })])),
    letter: scene('yakusho', 965, zei, 'お持ちいただいたのは、固定資産税の督促状ですね。納期限は12月25日で、第3期分が確認できておりません。すでにお納めの場合は、行き違いということもございますので、領収証書を拝見できますでしょうか。', 'Anh/chị mang tới giấy đòi thuế tài sản cố định ạ. Hạn nộp là 25/12, chúng tôi chưa thấy khoản kỳ 3. Nếu đã nộp rồi thì có thể thư gửi chéo nhau, cho tôi xem biên lai được không ạ?', { narr: 'Được trống buổi sáng, bạn ghé tòa thị chính luôn. Tờ biên lai trong ví ghi: 「第2期分　領収日 7月30日」.', ...ask('Bạn nói gì?', [], [
      good('すみません、これは第2期の領収証書でした。第3期は納め忘れていたようです。今日ここで払えますか。', 'autopay', 'Đọc kỹ rồi nhận ngay. Biên lai kỳ 2 không chứng minh được kỳ 3.', { completes: ['tax'], notes: ['v-tokusoku'] }),
      odd('もう払ったはずなんですが…。これが領収証書です。', 'autopay', 'Biên lai trong tay bạn là của kỳ 2. Người ta sẽ phải chỉ ra giúp.', { completes: ['tax'], notes: ['v-tokusoku'] }),
      miss('行き違いですから、この督促状は捨てていいですね。', 'autopay', '行き違い là khi đã nộp mà thư vẫn tới. Kỳ 3 thì bạn chưa nộp.', { notes: ['v-tokusoku'] })]) }),
    autopay: scene('yakusho', 965, zei, '確かに頂戴しました。延滞金は、計算上千円に満たないため、今回はかかりません。口座振替も、こちらでお申し込みいただけます。ただ、手続きに1か月半ほどかかりますので、2月末が期限の第4期分は、お手元の納付書でお納めください。', 'Tôi đã nhận đủ. Tiền phạt trễ tính ra chưa tới 1.000 yên nên lần này không thu. Anh/chị cũng đăng ký trừ tự động được ở đây. Nhưng thủ tục mất khoảng một tháng rưỡi, nên kỳ 4 hạn cuối tháng 2 xin nộp bằng phiếu anh/chị đang có.', form('Ghi vào điện thoại.', [['今日の延滞金', 'かからない/千円かかる', 0], ['第4期（2月末）', '納付書で払う/口座から引き落とされる/払わなくていい', 0], ['口座振替が始まるのは', '第4期より後/第4期から/今日から', 0]], [],
      good('*Ghi đủ', 'sato', 'Bẫy lớn nhất của 口座振替: tưởng đã xong nên quên kỳ đang chuyển tiếp.', { notes: ['v-koza'] }), miss('*Ghi nhầm kỳ 4', 'sato', '19/1 cộng một tháng rưỡi là đầu tháng 3. Kỳ 4 hạn cuối tháng 2 phải tự nộp.', { notes: ['v-koza'] }))),
    sato: scene('michi', 705, sato, 'あら、グエンさんじゃない。引っ越してから、ずいぶん立派になって。…ごめんなさいね、さっきから、なんだか胸のあたりが重くて。年のせいかしらねえ。ちょっと休めば、大丈夫だと思うんだけど。', 'Ô, Nguyễn đấy à. Từ hồi chuyển đi trông chững chạc hẳn ra. ...Xin lỗi nhé, từ nãy tới giờ tôi cứ thấy nặng nặng ở ngực. Chắc tại tuổi già. Nghỉ một chút là ổn thôi mà.', { narr: 'Trên con phố cũ, bà Sato, người hàng xóm đầu tiên của bạn. Mặt bà tái nhợt, trán đẫm mồ hôi giữa tháng Giêng.', ...ask('Bạn làm gì?', [], [
      good('*Đỡ bà ngồi xuống, nói 「すぐ救急車を呼びます」 và lấy điện thoại', 'collapse', 'Nặng ngực kèm mồ hôi lạnh là dấu hiệu nguy hiểm. Người già hay nói 大丈夫 đúng lúc không ổn nhất.', { notes: ['v-hiyaase'] }),
      odd('*Hỏi 「病院までタクシーで行きましょうか」', 'collapse', 'Có lo, nhưng trên taxi không có ai cấp cứu được. Trường hợp này là 119.', { notes: ['v-hiyaase'] }),
      miss('*Nói 「お大事に」 rồi đi tiếp cho kịp cuộc hẹn', 'collapse', 'Bạn mới đi được ba bước thì nghe tiếng ngã sau lưng.', { notes: ['v-hiyaase'] })]) }),
    collapse: scene('michi', 960, rei, 'はい、119番です。火事ですか、救急ですか。救急車が向かう場所の、住所を教えてください。住所が分からなければ、近くの大きな建物や、交差点の名前、自動販売機に貼ってある住所でも構いません。', 'Vâng, 119 đây. Cháy hay cấp cứu ạ? Xin cho địa chỉ xe cần tới. Nếu không biết thì tòa nhà lớn gần đó, tên ngã tư, hay địa chỉ dán trên máy bán nước cũng được.', { narr: 'Bà Sato khuỵu xuống, nằm bất động.', ...order('Trả lời, ngắn và đúng thứ tự.', '救急です。/さくら公園前の/集会所の前で、/80代の女性が/急に/倒れました', [],
      good('*Rõ ràng dù tay run', 'breath', 'Loại sự việc, nơi, ai, chuyện gì. Có địa điểm là xe đã có thể xuất phát.', { notes: ['p-119'] }), miss('*Lộn xộn', 'breath', '救急です。さくら公園前の集会所の前で、80代の女性が急に倒れました。', { notes: ['p-119'] })) }),
    breath: scene('michi', 960, rei, '救急車はもう向かっています。電話は切らないで、スピーカーにしてください。肩をたたいて呼びかけて、反応はありますか。胸とおなかの動きを見て、普段どおりの息をしているか、10秒以内で確かめてください。', 'Xe cấp cứu đang tới rồi. Đừng cúp máy, bật loa ngoài lên. Vỗ vai gọi xem có phản ứng không? Nhìn ngực và bụng, kiểm tra trong vòng 10 giây xem có thở như bình thường không.', { narr: 'Bà không đáp. Thỉnh thoảng miệng há ra, giật lên như nấc, rồi lại im.', ...ask('Bạn báo lại.', [], [
      good('反応はありません。しゃくりあげるような息で、普段どおりの呼吸ではありません。', 'cpr', 'Kiểu thở nấc này không phải là đang thở. Tả đúng điều mình thấy để tổng đài quyết định.', { notes: ['l-shimpai'] }),
      miss('反応はありませんが、息はしています。大丈夫そうです。', 'breath2', 'Thở nấc ngắt quãng rất hay bị nhầm là còn thở, và mất đi những phút quý nhất.', { notes: ['l-shimpai'] }),
      odd('分かりません。私は医者じゃないので。', 'cpr', 'Không chắc thì nói "không rõ có thở bình thường không". Không rõ cũng xử lý như ngừng thở.', { notes: ['l-shimpai'] })]) }),
    breath2: scene('michi', 960, rei, '待ってください。その息は、規則正しく続いていますか。時々しゃくりあげるだけなら、それは呼吸ではありません。心臓が止まっている可能性があります。今から言うとおりにしてください。', 'Khoan đã. Hơi thở đó có đều đặn liên tục không? Nếu chỉ thỉnh thoảng nấc lên thì đó không phải là thở. Có thể tim đã ngừng. Làm theo lời tôi ngay bây giờ.', { next: 'cpr' }),
    cpr: scene('michi', 960, rei, '胸の真ん中に両手を重ねて、強く、速く、絶え間なく押してください。1分間に100回から120回です。私が数えますから、合わせてください。人工呼吸は、やり方に自信がなければ、しなくて構いません。周りに人はいますか。', 'Đặt chồng hai tay lên giữa ngực, ấn mạnh, nhanh, không ngừng. 100 đến 120 lần mỗi phút. Tôi đếm, anh/chị ấn theo. Hô hấp nhân tạo nếu không tự tin thì không cần làm. Xung quanh có ai không?', { narr: 'Một bạn học sinh đứng sững bên máy bán nước.', ...ask('Bạn vừa ấn vừa gọi.', [], [
      good('そこの制服の方、あの集会所からAEDを持ってきてください！', 'aed', 'Chỉ đích danh một người, một việc, một nơi. Gọi trống không "ai đó" thì ai cũng chờ người khác.', { notes: ['p-aed'] }),
      odd('誰か、助けてください！', 'aed', 'Có ích, nhưng người ta không biết phải làm gì. Chỉ thẳng một người.', { notes: ['p-aed'] }),
      miss('*Ngừng ấn, tự chạy đi tìm AED', 'aed', '絶え間なく = không ngừng. Bạn rời tay là máu ngừng lên não.', { notes: ['p-aed'] })]) }),
    aed: scene('michi', 1210, gaku, '持ってきました！でも、僕、使ったことなくて…。これ、電源を入れたら、勝手にしゃべるんですよね。「体から離れてください」って言ってますけど、押すのをやめても大丈夫なんですか。', 'Em mang tới rồi! Nhưng em chưa dùng bao giờ... Cái này bật lên là nó tự nói đúng không ạ? Nó đang bảo "hãy tránh xa cơ thể", mình ngừng ấn được không ạ?', ask('Bạn đáp.', [], [
      good('機械の指示どおりにしよう。みんな離れて！電気ショックが終わったら、すぐ押すのを再開する。', 'rescue', 'Máy phân tích và phóng điện thì tránh ra; xong là ấn tiếp ngay.', { completes: ['save'], notes: ['v-aed'] }),
      miss('気にしないで、押しながら電気を流そう。', 'rescue', 'Đang chạm vào người bệnh lúc phóng điện là bạn cũng bị giật.', { completes: ['save'], notes: ['v-aed'] }),
      miss('ショックが終わったら、あとは救急車を待つだけでいいよ。', 'rescue', 'Sau khi phóng điện phải ấn tiếp, cho tới khi thở lại bình thường hoặc đội cấp cứu thay tay.', { completes: ['save'], notes: ['v-aed'] })])),
    rescue: scene('michi', 1815, tai, '代わります！よく続けてくださいました。倒れたのは何時ごろですか。倒れる前に、何か訴えていましたか。それから、AEDのショックは何回でしたか。分かる範囲で構いません。', 'Để chúng tôi thay! Anh/chị đã làm rất tốt. Bà ngã lúc khoảng mấy giờ? Trước khi ngã có than phiền gì không? Còn AED phóng điện mấy lần? Biết tới đâu nói tới đó thôi ạ.', { narr: 'Trên điện thoại, cuộc gọi 119 bắt đầu lúc 11:52. Máy đã phóng điện một lần.', ...ask('Bạn kể lại.', [], [
      good('11時50分ごろです。直前に、胸が重いと言っていて、冷や汗もありました。ショックは1回です。', 'silence', 'Giờ giấc, triệu chứng trước đó, số lần sốc. Đúng ba thứ bệnh viện cần.', { notes: ['p-hikitsugi'] }),
      odd('お昼ごろです。急に倒れて、びっくりしました。', 'silence', 'Thiếu câu "nặng ngực". Chi tiết đó giúp bác sĩ biết phải nhìn vào đâu.', { notes: ['p-hikitsugi'] }),
      miss('元気だったのに、転んで頭を打ったみたいです。', 'silence', 'Bà ấy kêu nặng ngực trước rồi mới ngã. Kể sai là dẫn bệnh viện đi sai hướng.', { notes: ['p-hikitsugi'] })]) }),
    silence: scene('michi', 1815, '', '', '', { narr: 'Cửa xe đóng lại. Tiếng còi xa dần. Đầu gối bạn dính đầy đất, hai tay vẫn run. 12:20. Bạn còn cuộc hẹn lúc 15:00.', next: 'claim1' }),
    claim1: scene('asahi', 985, nishi, '単刀直入に申し上げます。先週納品された部品、120個のうち8個に、ひびが入っていました。それ自体は、まあ、あり得ることです。私が引っかかっているのは、水曜にメールでお知らせしたのに、昨日まで何のお返事もなかったことなんですよ。', 'Tôi nói thẳng nhé. Lô linh kiện giao tuần trước, 120 cái thì có 8 cái bị nứt. Bản thân chuyện đó thì cũng có thể xảy ra. Điều tôi vướng mắc là thứ Tư tôi đã báo bằng email mà tới hôm qua không có hồi âm nào.',
      ask('Khách giận vì điều gì?', [], [
        good('ご連絡に気づかず、一週間もお待たせしたこと、誠に申し訳ございませんでした。', 'claim2', 'Xin lỗi đúng chỗ đau: sự im lặng, không phải vết nứt.', { completes: ['claim'], notes: ['v-hikkakaru'] }),
        odd('8個の不良品につきまして、深くお詫び申し上げます。', 'claim2', 'Không sai, nhưng họ vừa bảo chuyện đó あり得る. Xin lỗi lệch chỗ là họ thấy mình không được nghe.', { completes: ['claim'], notes: ['v-hikkakaru'] }),
        miss('実は今日、人が倒れて大変だったんです。', 'claim2', 'Thật, nhưng không liên quan tới tuần im lặng vừa rồi. Nghe như lấy cớ.', { notes: ['v-hikkakaru'] })])),
    claim2: scene('asahi', 985, nishi, '分かっていただければ、それで結構です。うちとしては、金曜の昼から組み立てに入りますので、それに間に合えば、交換でも返金でも構いません。ただ、原因が分からないまま、同じものがまた届くのだけは、勘弁していただきたい。', 'Anh/chị hiểu cho là được rồi. Bên tôi trưa thứ Sáu bắt đầu lắp ráp, kịp trước đó thì đổi hàng hay hoàn tiền đều được. Chỉ có điều, nếu chưa rõ nguyên nhân mà lại giao tới đúng thứ như vậy thì xin miễn cho.', { narr: 'Kho báo: còn 8 cái đã kiểm tra, gửi sáng mai thì thứ Sáu 9 giờ tới. Báo cáo nguyên nhân cần tới thứ Hai.', ...ask('Bạn đề xuất gì?', [], [
      good('検品済みの8個を金曜の9時にお届けし、原因は月曜までに書面でご報告します。', 'daughter', 'Hàng kịp trước trưa thứ Sáu, nguyên nhân có hạn riêng. Hứa đúng thứ mình giữ được.', { notes: ['p-shomen'] }),
      miss('原因が分かり次第、来週の月曜に8個をお届けします。', 'daughter', 'Trễ mất giờ lắp ráp trưa thứ Sáu.', { notes: ['p-shomen'] }),
      miss('金曜に8個と、原因の報告書を、必ず一緒にお持ちします。', 'daughter', 'Báo cáo tới thứ Hai mới xong. Thêm một lời hứa hụt là hết đường nói.', { notes: ['p-shomen'] })]) }),
    daughter: scene('asahi', 985, musume, 'グエンさんでいらっしゃいますか。佐藤の娘です。母は、先ほど意識が戻りました。先生が、すぐに胸を押してくださった方がいたから助かったんですよ、と。…何とお礼を申し上げたらいいか、言葉が見つかりません。', 'Anh/chị Nguyễn phải không ạ? Tôi là con gái bà Sato. Mẹ tôi vừa tỉnh lại rồi. Bác sĩ nói mẹ tôi sống được là nhờ có người ấn ngực ngay lúc đó. ...Tôi không biết phải cảm ơn thế nào, không tìm được lời.', { narr: '16:10, hành lang あさひ電工. Một số lạ gọi tới.', ...cloze('Bạn đáp, giọng nghẹn lại.', '本当によかったです。日本に来たばかりの頃、佐藤さんには本当に＿＿。今度、お見舞いに伺わせてください。', [], [
      good('お世話になりました', 'store', 'お世話になる: được người khác chăm lo cho. Lần này là theo nghĩa đen.', { notes: ['p-osewa'] }),
      miss('お世話しました', 'store', 'お世話する = mình chăm lo cho người ta. Ngược mất rồi.', { notes: ['p-osewa'] }),
      miss('お世話様でした', 'store', 'お世話様でした là lời chào xã giao, hơi hờ hững với ơn nghĩa này.', { notes: ['p-osewa'] })]) }),
    store: scene('mise', 380, '', '', '', walk('19:40. Bạn ghé một cửa hàng nhỏ gần ga mua chai trà. Trước quầy có một cô gái đang đứng, balô còn dán nhãn hành lý máy bay.', { reji: 'iidesu' }, { blocked: { deguchi: 'Khoan, bạn còn chưa mua trà.' } })),
    iidesu: scene('mise', 1130, ten, 'レジ袋は1枚5円ですが、お付けしますか。…えっと、「いいです」というのは、お付けする、ということでよろしいでしょうか。それとも、なくて大丈夫、ということでしょうか。', 'Túi ni lông 5 yên một chiếc, em lấy kèm nhé? ...Ừm, "いいです" là có lấy, đúng không ạ? Hay là không cần cũng được?', { narr: 'Cô gái vừa nói: 「いいです」. Giờ cô đứng im, tai đỏ bừng. Trên móc khóa là lá cờ bạn quen lắm.', ...ask('Tim bạn khẽ thắt lại. Bạn làm gì?', [], [
      good('*Khẽ hỏi bằng tiếng Việt: "Em muốn lấy túi hay không? Để chị/anh chỉ em một câu"', 'teach', 'Không nói thay, không cười. Đưa cho em ấy đúng thứ mình từng cần.', { notes: ['v-iidesu'] }),
      odd('袋は要らないそうです。', 'teach', 'Nhanh, nhưng bạn đoán hộ. Em ấy còn chưa nói mình muốn gì.', { notes: ['v-iidesu'] }),
      miss('*Đứng chờ tới lượt mình', 'teach', 'Bạn chờ. Em ấy cúi đầu, để nguyên hàng trên quầy, định bỏ đi. Bạn gọi với theo.', { notes: ['v-iidesu'] })]) }),
    teach: scene('mise', 1130, '', '', '', { narr: 'Em tên Linh, sang được chín ngày. "Em có balô rồi, em không cần túi. Mà em nói いいです rồi, sao họ lại không hiểu ạ?"', ...ask('Bạn chỉ em câu nào?', [], [
      good('袋は要りません。ありがとうございます。', 'linh1', 'いいです có thể là "được đó" hoặc "thôi khỏi". Nói thẳng 要りません kèm lời cảm ơn thì không ai nhầm.', { completes: ['linh'], notes: ['p-irimasen'] }),
      odd('結構です。', 'linh1', 'Đúng là từ chối, nhưng hơi lạnh, và 結構です cũng có hai mặt y như いいです.', { completes: ['linh'], notes: ['p-irimasen'] }),
      miss('お願いします。', 'linh1', 'お願いします = cho em xin. Em ấy vừa bảo có balô, không cần túi.', { notes: ['p-irimasen'] })]) }),
    linh1: scene('mise', 1130, linh, '…袋は、要りません。ありがとう、ございます。…あ、通じた。先輩も、日本に来たばかりのときは、こういうこと、ありましたか。私、毎日まちがえてばかりで、もう、帰りたいって思っていたんです。', '...Em không cần túi ạ. Em cảm ơn ạ. ...A, họ hiểu rồi. Anh/chị hồi mới sang cũng từng như vậy ạ? Ngày nào em cũng sai, em đã nghĩ hay là về nước thôi.', { narr: 'Người bán hàng mỉm cười, gật đầu với em.', ...ask('Bạn trả lời em.', [], [
      good('ありましたよ。同じ「いいです」で、同じように固まりました。まちがえた分だけ、ちゃんと話せるようになります。', 'last', 'Không khuyên suông. Chỉ cần cho em biết đã có người đứng đúng chỗ đó, và đi tiếp được.', { notes: ['p-machigaeta'] }),
      odd('頑張ってください。日本語は、毎日勉強すれば上手になります。', 'last', 'Lời tốt. Nhưng em ấy hỏi "anh/chị có từng như vậy không".', { notes: ['p-machigaeta'] }),
      miss('私は、一度もありませんでした。', 'last', 'Bạn nhớ rất rõ tối hôm đó, 20:40, trong một cửa hàng tiện lợi.', { notes: ['p-machigaeta'] })]) }),
    last: scene('mise', 1130, ten, '次の方、お待たせいたしました。お茶が1点で、138円でございます。袋はご利用になりますか。…あ、今日は、いい一日でしたか。なんだか、とてもうれしそうなお顔をなさっているので。', 'Mời người tiếp theo, xin lỗi đã để chờ. Một chai trà, 138 yên ạ. Mình có dùng túi không ạ? ...À, hôm nay là một ngày tốt lành phải không ạ? Trông anh/chị vui quá.',
      ask('Bạn đáp.', [], [
        good('袋は大丈夫です。ええ、長くて、いい一日でした。', 'fin', '袋は大丈夫です: từ chối nhẹ, có chủ ngữ rõ ràng nên không nhầm. Còn いい ở đây chỉ có một nghĩa.', { notes: ['v-iidesu'] }),
        odd('いいです。', 'fin', 'Người bán hàng khựng lại nửa giây. Rồi cả ba người cùng bật cười.', { notes: ['v-iidesu'] }),
        miss('138円ですね。1000円でお願いします。', 'fin', 'Trả tiền đúng, nhưng hai câu hỏi của người ta rơi mất.', { notes: ['v-iidesu'] })])),
    fin: scene('mise', 1130, linh, 'あの…！いつか私も、先輩みたいに、誰かに教えられるようになりますか。', 'Anh/chị ơi...! Rồi sẽ có ngày em cũng chỉ lại được cho ai đó như anh/chị chứ?', { narr: 'Bạn quay lại, gật đầu. Ngoài kia tàu đã chạy lại, đúng giờ. Ngày đầu tiên của Linh vừa bắt đầu. Còn bạn thì đang trên đường về nhà.', end: true }),
  },
  notes: {
    'v-miawase': vocab('運転見合わせ／振替輸送', 'Tạm ngừng chạy / đi thay bằng tuyến khác. Vé tháng dùng được, trả bằng số dư IC thì thường không.'),
    'p-mikomi': phrase('〇時ごろ到着の見込みです', 'Dự kiến tới khoảng ... giờ.'),
    'p-denaosu': phrase('出直していただけますか', 'Mời quay lại lần khác. 改めて伺います = tôi sẽ tới lại.'),
    'v-tokusoku': vocab('督促状／行き違い', 'Giấy đòi nợ thuế / thư và tiền gửi chéo nhau.'),
    'v-koza': vocab('口座振替／延滞金', 'Trừ tự động qua tài khoản / tiền phạt nộp trễ.'),
    'v-hiyaase': vocab('冷や汗／胸が重い', 'Mồ hôi lạnh / nặng ngực. Kèm nhau thì gọi 119 ngay.'),
    'p-119': phrase('救急です。〜で、〜が倒れました', 'Loại sự việc, nơi, ai, chuyện gì. Địa chỉ có thể xem trên máy bán nước.'),
    'l-shimpai': { ...life('Khi có người ngã quỵ', 'Không thở như bình thường, hoặc không chắc, thì ấn giữa ngực: mạnh, nhanh 100–120 lần/phút, không ngừng. Không tự tin thì không cần thổi ngạt.', 'https://www.city.fukuoka.lg.jp/syobo/bousai_suishin/anzen-anshin/teate.html'), checkedAt: '2026-12-23' },
    'p-aed': phrase('AEDを持ってきてください', 'Chỉ đích danh một người khi nhờ.'),
    'v-aed': vocab('電気ショック', 'Máy AED tự hướng dẫn bằng giọng nói. Phóng điện xong thì ấn tiếp.'),
    'p-hikitsugi': phrase('直前に、〜と言っていました', 'Kể lại lời người bệnh cho đội cấp cứu.'),
    'v-hikkakaru': vocab('引っかかる', 'Vướng mắc trong lòng. Thứ khách vướng thường không phải thứ hỏng.'),
    'p-shomen': phrase('〇日までに書面でご報告します', 'Hẹn báo cáo bằng văn bản, có ngày cụ thể.'),
    'p-osewa': phrase('お世話になりました', 'Cảm ơn vì đã được chăm lo.'),
    'v-iidesu': vocab('いいです／大丈夫です', 'Đứng một mình thì có hai nghĩa. Thêm "袋は" và 要りません thì hết nhầm.'),
    'p-irimasen': phrase('袋は要りません。ありがとうございます', 'Từ chối rõ mà vẫn dễ nghe.'),
    'p-machigaeta': phrase('まちがえた分だけ、話せるようになる', 'Sai bao nhiêu, nói được bấy nhiêu.'),
  },
});
