import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const nishi = '西川さん', shirei = '110番', mita = '目撃者', omawari = '警察官', uke = '受付', isha = '医師', hoken = '保険担当者';
const checkedAt = '2026-12-23';
export default level({
  id: '37-jiko', chapter: 8, rate: 1.33, timer: 15, title: 'Hai chiếc xe đạp đâm nhau', titleJa: '自転車事故の対応',
  intro: 'Chiều thứ Bảy, bạn đạp xe đi chợ trên 桜通り, đi bên trái lòng đường, đèn xanh. Ngay ở ngã tư, một chiếc xe đạp đi ngược chiều lao thẳng vào bạn. Đầu gối bạn rớm máu.',
  missions: [main('report', 'Báo cảnh sát đúng cách'), main('settle', 'Không dàn xếp khi chưa biết hết thiệt hại'), side('evidence', 'Giữ được bằng chứng'), side('statement', 'Khai đúng những gì mình thấy'), side('hospital', 'Đi khám và lấy giấy chẩn đoán')],
  places: {
    street: { theme: 'street', width: 2500, props: [prop('building', 300, 'スーパー', { c: '#c98f6a' }), prop('tree', 640), prop('lamp', 1250), prop('poster', 1530, '自転車保険\n入っていますか\n県条例で義務', { id: 'poster', label: 'Biển về bảo hiểm xe đạp', w: 170, c: '#1c8c78' }), prop('building', 2120, '整形外科', { c: '#8fc7c2', id: 'clinic', label: 'Phòng khám chỉnh hình', w: 380 })], npcs: [npc(nishi, 'courier', 1060, { id: 'nishi', label: 'Người đi xe kia' }), npc(mita, 'grandma', 820, { right: true, id: 'mita', label: 'Người chứng kiến' })] },
    scene2: { theme: 'street', width: 2300, props: [prop('building', 300, 'スーパー', { c: '#c98f6a' }), prop('tree', 660), prop('lamp', 1500), prop('building', 1950, '花屋', { c: '#7fae8a' })], npcs: [npc(omawari, 'police', 1080), npc(nishi, 'courier', 1290)] },
    clinic: { theme: 'clinic', width: 2200, props: [prop('counter', 560, '受付', { w: 340, c: '#6cc0b8' }), prop('seats', 960, '', { c: '#6cc0b8', w: 190 }), prop('plant', 1160), prop('desk', 1640, '', { c: '#6cc0b8' })], npcs: [npc(uke, 'nurse', 560, { behind: true, id: 'uke', label: 'Lễ tân' }), npc(isha, 'doctor', 1450, { id: 'isha', label: 'Bác sĩ' })] },
    room: { theme: 'room', width: 1900, props: [prop('window', 500), prop('sofa', 820, ''), prop('phone', 1200), prop('clock', 1040)] },
  },
  signs: { poster: { title: 'Biển của tỉnh', ja: '自転車保険への加入は義務です（県条例）\n自動車保険や火災保険の特約で\n補償されている場合もあります', narr: 'Có thể bạn đã có sẵn trong bảo hiểm khác mà không biết.', notes: ['v-hoken'] } },
  start: 'crash',
  scenes: {
    crash: scene('street', 925, nishi, 'うわ、すみません！ちょっと急いでまして。血が出てますけど、歩けそうですし、大丈夫ですよね？ここに一万円ありますから、これで示談ということにして、警察は呼ばないでもらえませんか。', 'Ôi, xin lỗi! Tôi đang vội quá. Chảy máu thật nhưng trông vẫn đi được, chắc không sao nhỉ? Tôi có 10.000 yên đây, coi như mình dàn xếp xong, đừng gọi cảnh sát được không?', ask('Bạn đáp thế nào?', [], [
      good('お金は受け取れません。小さな事故でも届け出る決まりですので、警察を呼びます。', 'first', 'Báo cảnh sát là nghĩa vụ, kể cả tai nạn giữa hai xe đạp. Nêu quy định nên không thành cãi nhau.', { notes: ['v-jidan'] }),
      miss('分かりました。一万円で結構です。', 'money', 'Nhận tiền "示談" là coi như đã giải quyết xong. Sau này đau thêm thì rất khó đòi.', { notes: ['v-jidan'] }),
      odd('大丈夫です。気にしないでください。', 'first', 'Phản xạ lịch sự, nhưng nghe như bạn xác nhận mình không bị gì. Cứ để bác sĩ nói câu đó.', { notes: ['v-jidan'] })])),
    money: scene('street', 925, nishi, 'ありがとうございます。じゃあ、「今後一切請求しません」って、この紙に一筆だけもらえますか。名前と日付だけで結構ですので。', 'Cảm ơn nhé. Vậy anh/chị viết cho một dòng "từ nay không đòi hỏi gì nữa" vào tờ này được không? Chỉ cần tên và ngày thôi.', { narr: 'Đầu gối bắt đầu sưng lên. Bạn trả lại tờ tiền và không ký.', next: 'first' }),
    first: scene('street', 925, '', '', '', { narr: 'Xe đạp hai bên nằm giữa đường. Một chiếc ô tô bấm còi.', ...ask('Làm gì trước tiên?', [], [
      good('*Xem hai bên có ai bị thương nặng, dời vào lề, rồi gọi 110', 'call', 'Cứu người, tránh tai nạn thứ hai, rồi báo cảnh sát. Chụp hiện trường nếu làm được an toàn.', { notes: ['v-kyugo'] }),
      miss('*Đứng nguyên giữa đường để giữ hiện trường', 'call', 'Giữ hiện trường mà bị ô tô đâm thì còn tệ hơn. Vào chỗ an toàn trước.', { notes: ['v-kyugo'] }),
      miss('*Về nhà rửa vết thương, tối gọi cảnh sát', 'call', 'Rời hiện trường khi chưa báo là vi phạm nghĩa vụ, và khó chứng minh về sau.', { notes: ['v-kyugo'] })]) }),
    call: scene('street', 925, shirei, 'はい、110番、緊急電話です。事件ですか、事故ですか。今いる場所と、どのような状況か、怪我をした方がいるかどうかも、続けて教えてください。', 'Vâng, tổng đài khẩn cấp 110 đây. Vụ việc hay tai nạn ạ? Xin cho biết luôn bạn đang ở đâu, tình hình thế nào, có ai bị thương không.', order('Trả lời gọn trong một hơi.', '事故です。/桜通りの交差点で、/自転車同士がぶつかって、/私が膝を/怪我しています', [],
      good('*Đủ: loại, chỗ, chuyện gì, ai bị sao', 'names', 'Trả lời đúng thứ tự họ hỏi. 自転車同士 = giữa hai xe đạp.', { completes: ['report'], notes: ['p-110'] }),
      miss('*Phải nói lại', 'names', '事故です → 場所 → 何が起きたか → 怪我.', { completes: ['report'], notes: ['p-110'] }))),
    names: scene('street', 925, nishi, '西川拓也です。番号は、〇九〇の、三三一八の、七七四二。あ、家は隣の市なんですが、勤め先は緑町のひかり印刷で、今日はその配達の途中でした。保険は、たぶん会社のほうで入っていると思います。', 'Tôi là Nishikawa Takuya. Số 090-3318-7742. À, nhà tôi ở thành phố bên cạnh, còn chỗ làm là in ấn Hikari ở Midorimachi, hôm nay tôi đang giao hàng cho họ. Bảo hiểm thì chắc là công ty có mua.', { narr: 'Trong lúc chờ cảnh sát, bạn ghi lại thông tin đối phương.', ...form('Ghi vào điện thoại.', [
      ['電話番号', '090-3318-7742/090-3381-7742/090-3318-7724', 0],
      ['勤務先', '緑町のひかり印刷/隣の市のひかり印刷/緑町のひかり運送', 0],
      ['事故のとき', '仕事中/休みの日/通勤中', 0],
      ['保険', '会社に要確認/個人で加入済み/未加入', 0]], [],
      good('*Ghi đủ và đúng', 'witness', 'Họ đang làm việc lúc gây tai nạn thì chủ lao động cũng có thể phải bồi thường. Vì thế cần ghi cả nơi làm.', { notes: ['v-kinmu'] }),
      miss('*Có chỗ ghi sai', 'witness', '3318-7742, ひかり印刷 ở 緑町, 配達の途中 = đang làm việc. Bảo hiểm mới chỉ là "chắc là".', { notes: ['v-kinmu'] })) }),
    witness: scene('street', 955, mita, '私、そこのバス停から見てましたよ。あの人、スマホを見ながら反対側から走ってきてね。もうすぐバスが来ちゃうんだけど、何かお役に立てるかしら。', 'Tôi đứng ở trạm xe buýt kia nên nhìn thấy đấy. Người đó vừa xem điện thoại vừa chạy từ phía ngược lại. Xe buýt sắp tới rồi, tôi giúp gì được không?', ask('Bạn nói gì trước khi bà ấy lên xe?', [], [
      good('助かります。後でお話を伺うかもしれませんので、お名前とご連絡先だけ、教えていただけないでしょうか。', 'kakunin', 'Xin đúng thứ cần nhất trong ít thời gian nhất. Nhân chứng đi rồi là không tìm lại được.', { completes: ['evidence'], notes: ['p-mokugeki'] }),
      odd('ありがとうございます。お気持ちだけで十分です。', 'kakunin', 'Lịch sự, nhưng bạn vừa để nhân chứng duy nhất lên xe buýt.', { notes: ['p-mokugeki'] }),
      miss('警察が来るまで、絶対にここにいてください。', 'kakunin', 'Bà ấy không có nghĩa vụ ở lại. Xin liên lạc là đủ và lịch sự hơn.', { notes: ['p-mokugeki'] })])),
    kakunin: scene('scene2', 945, omawari, 'では、順番にお話を伺います。どちらからどちらへ、どのくらいの速さで走っていましたか。信号の色も含めて、覚えている範囲で結構ですから、推測は交えずに、はっきりしないことは「分からない」とおっしゃってください。', 'Giờ tôi hỏi lần lượt. Bạn đi từ đâu tới đâu, tốc độ khoảng bao nhiêu? Kể cả màu đèn, chỉ cần trong phạm vi bạn nhớ, đừng suy đoán, điều gì không chắc thì cứ nói là không rõ.', ask('Bạn khai thế nào?', [], [
      good('青信号で、車道の左側をまっすぐ走っていました。相手は正面から来ました。速さは、はっきり覚えていません。', 'law', 'Chỉ nói điều mình thấy, chỗ không nhớ thì nói không nhớ. Đúng yêu cầu 推測は交えずに.', { completes: ['statement'], notes: ['v-suisoku'] }),
      odd('時速三十キロくらいだったと思います。相手はたぶん、わざとぶつかってきました。', 'law', 'Con số đoán bừa có thể thành bất lợi cho bạn, còn "cố ý" là suy diễn.', { notes: ['v-suisoku'] }),
      miss('私も不注意だったので、全部私の責任です。', 'law', 'Đừng nhận hết lỗi cho lịch sự. Lời khai được ghi vào hồ sơ.', { notes: ['v-suisoku'] })])),
    law: scene('scene2', 945, omawari, '西川さん、携帯の画面を見ながら、右側を走っていたんですね。この四月から、十六歳以上の自転車の違反にも青切符が使われていて、携帯を手に持って走れば反則金は一万二千円です。ただ、今回は事故になっていますから、それだけでは済まない可能性があります。', 'Anh Nishikawa, anh vừa xem điện thoại vừa đi bên phải đúng không? Từ tháng 4 năm nay, vi phạm xe đạp từ 16 tuổi trở lên cũng áp dụng vé phạt xanh, cầm điện thoại khi chạy là phạt 12.000 yên. Nhưng lần này đã xảy ra tai nạn, nên có thể không chỉ dừng ở đó.', ask('Ý cảnh sát là gì?', [], [
      good('*Có thể bị xử lý hình sự chứ không chỉ nộp phạt là xong', 'jinshin', 'それだけでは済まない = không dừng ở mức đó. Dùng điện thoại mà gây nguy hiểm thì xử theo thủ tục hình sự.', { notes: ['l-aokippu', 'p-sumanai'] }),
      miss('*Nộp 12.000 yên là xong mọi chuyện', 'jinshin', '〜だけでは済まない là phủ định đúng ý này.', { notes: ['l-aokippu', 'p-sumanai'] }),
      miss('*Vì có tai nạn nên được miễn tiền phạt', 'jinshin', 'Ngược lại, có tai nạn thì nặng hơn.', { notes: ['l-aokippu', 'p-sumanai'] })])),
    jinshin: scene('scene2', 945, omawari, '今の時点では、物損事故として受け付けておきます。後から痛みが出ることも多いので、今日のうちに病院へ行ってください。医師の診断書を署に出していただければ、人身事故に切り替えます。日にちが経つと、事故との関係が分からなくなってしまいますからね。', 'Hiện giờ tôi ghi nhận là tai nạn chỉ hư hại tài sản. Nhiều người sau đó mới thấy đau, nên trong hôm nay hãy tới bệnh viện. Nộp giấy chẩn đoán của bác sĩ cho đồn thì chúng tôi sẽ đổi sang tai nạn có thương tích. Để lâu ngày thì không còn rõ liên quan với tai nạn đâu.', ask('Bạn cần làm gì?', [], [
      good('*Khám ngay hôm nay, xin 診断書 rồi nộp cho đồn cảnh sát', 'go', 'Đang là 物損. Muốn thành 人身事故 phải có 診断書. Không đổi thì hồ sơ ghi là không ai bị thương.', { notes: ['v-jinshin', 'l-shomei'] }),
      miss('*Chờ vài hôm, nếu đau thì mới đi khám', 'go', '日にちが経つと: để lâu thì khó chứng minh vết thương do tai nạn.', { notes: ['v-jinshin', 'l-shomei'] }),
      miss('*Không cần làm gì, cảnh sát đã ghi là có người bị thương', 'go', 'Họ mới ghi là 物損事故: chỉ hư hại đồ vật.', { notes: ['v-jinshin', 'l-shomei'] })])),
    go: scene('street', 1300, '', '', '', walk('Tới phòng khám chỉnh hình ở bên phải.', { clinic: 'uke' }, { blocked: { nishi: 'Đã đủ thông tin của anh ấy rồi.' } })),
    uke: scene('clinic', 425, uke, '交通事故でのお怪我ですね。健康保険もお使いになれますが、その場合は、ご加入の健康保険に「第三者行為による傷病届」を出していただく必要がございます。お使いにならない場合は、いったん全額をお支払いいただくことになります。', 'Bị thương do tai nạn giao thông đúng không ạ? Quý khách vẫn dùng được bảo hiểm y tế, nhưng khi đó phải nộp "giấy khai thương tích do bên thứ ba" cho nơi mình tham gia bảo hiểm. Nếu không dùng thì tạm thời phải trả toàn bộ.', { narr: 'Bạn chỉ mang theo 5.000 yên.', ...ask('Bạn đáp thế nào?', [], [
      good('健康保険を使います。届は、後で自分から加入先に連絡して出せばよろしいですか。', 'isha', 'Hiểu đúng: dùng được, nhưng tự mình phải nộp giấy để nơi bảo hiểm đòi lại từ người gây tai nạn.', { notes: ['v-daisansha'] }),
      miss('相手が悪いので、請求書は相手の会社に送ってください。', 'isha', 'Phòng khám thu tiền của người khám. Chuyện bồi thường là giữa bạn với bên kia.', { notes: ['v-daisansha'] }),
      odd('事故だと保険は使えないと聞いたので、全額払います。', 'isha', 'Đây là hiểu lầm phổ biến. Lễ tân vừa nói お使いになれます.', { notes: ['v-daisansha'] })]) }),
    isha: scene('clinic', 1315, isha, '骨に異常はありませんね。膝の打撲と、手首の捻挫で、全治二週間といったところです。ただ、転んだときに頭も打っているようなら、今日明日は一人で過ごさないようにして、吐き気や強い頭痛が出たら、夜中でも迷わず救急にかかってください。', 'Xương không có gì bất thường. Đầu gối bầm giập và bong gân cổ tay, chừng hai tuần là khỏi hẳn. Nhưng nếu lúc ngã có đập đầu thì hôm nay với ngày mai đừng ở một mình, thấy buồn nôn hay đau đầu dữ dội thì nửa đêm cũng phải đi cấp cứu ngay.', form('Ghi lại lời bác sĩ.', [
      ['膝', '打撲/骨折/捻挫', 0], ['手首', '捻挫/打撲/異常なし', 0], ['治るまで', '約二週間/約二か月/二、三日', 0], ['夜中でも救急へ行くのは', '吐き気や強い頭痛が出たとき/膝が腫れたとき/手首が動かしにくいとき', 0]], [],
      good('*Ghi đúng hết', 'shindan', '全治二週間 = hai tuần thì khỏi hẳn. Dấu hiệu nguy hiểm là ở đầu, không phải ở đầu gối.', { notes: ['v-dabo'] }),
      miss('*Nhầm vài chỗ', 'shindan', 'Đầu gối 打撲, cổ tay 捻挫, khoảng hai tuần. Buồn nôn, đau đầu dữ dội là đi cấp cứu.', { notes: ['v-dabo'] }))),
    shindan: scene('clinic', 1315, '', '', '', { narr: 'Khám xong. Còn một việc cảnh sát đã dặn.', ...cloze('Xin bác sĩ.', '警察に提出したいので、＿＿を一通書いていただけますか。', [], [
      good('診断書', 'phone', 'Giấy ghi chẩn đoán và thời gian điều trị. Thường mất phí, mỗi nơi một giá.', { completes: ['hospital'], notes: ['v-shindansho'] }),
      miss('処方箋', 'phone', '処方箋 là đơn thuốc, mang tới hiệu thuốc.', { notes: ['v-shindansho'] }),
      miss('領収書', 'phone', '領収書 là biên lai. Cũng nhớ giữ để đòi bồi thường, nhưng cảnh sát cần 診断書.', { notes: ['v-shindansho'] }),
      miss('紹介状', 'phone', '紹介状 là giấy giới thiệu sang bệnh viện khác.', { notes: ['v-shindansho'] })]) }),
    phone: scene('room', 1060, hoken, '治療中のところ恐れ入ります。ひかり印刷の保険を担当しております者です。長引くとお互いに大変ですので、今週中に示談書にご署名いただけましたら、治療費込みで五万円をすぐにお振り込みいたします。来週以降ですと、この金額は難しくなるかもしれません。', 'Xin lỗi làm phiền lúc anh/chị đang điều trị. Tôi phụ trách bảo hiểm của in ấn Hikari. Kéo dài thì cả hai bên đều mệt, nên nếu trong tuần này anh/chị ký giấy dàn xếp, chúng tôi chuyển ngay 50.000 yên gồm cả tiền chữa trị. Từ tuần sau thì e là khó giữ được mức này.', { narr: 'Ba ngày sau. Bạn vẫn đang đi khám, cổ tay chưa cầm được bút lâu.', ...ask('Bạn đáp thế nào?', [], [
      good('まだ治療中ですので、治療が終わって損害がはっきりしてから、お話しさせてください。', 'proof', 'Ký 示談書 rồi thì về nguyên tắc không đòi thêm được. Chưa khỏi thì chưa biết hết bao nhiêu.', { completes: ['settle'], notes: ['p-chiryochu'] }),
      miss('五万円なら十分です。すぐ署名します。', 'proof', 'Còn hơn một tuần điều trị, xe hỏng, tiền đi lại. Bạn chưa biết tổng là bao nhiêu.', { notes: ['p-chiryochu'] }),
      odd('十万円にしていただければ、今すぐ署名します。', 'proof', 'Số lớn hơn nhưng vẫn là ký khi chưa biết hết thiệt hại.', { notes: ['p-chiryochu'] })]) }),
    proof: scene('room', 1060, hoken, '承知いたしました。では、治療が終わりましたらご連絡ください。その際、病院の領収書と、自転車の修理の見積書、それから、警察に届けた事故であることを示す証明書が必要になります。通院のための交通費も、記録がございましたらお知らせください。', 'Tôi hiểu rồi ạ. Khi điều trị xong xin anh/chị liên lạc. Lúc đó cần biên lai bệnh viện, báo giá sửa xe đạp, và giấy chứng nhận đây là vụ tai nạn đã báo cảnh sát. Tiền đi lại khám bệnh nếu có ghi chép cũng xin cho biết.', ask('"Giấy chứng nhận" ở đây là gì, xin ở đâu?', [], [
      good('*交通事故証明書, xin ở 自動車安全運転センター', 'fin', 'Chỉ cấp cho vụ đã báo cảnh sát. Nếu hôm đó nhận 10.000 yên rồi về, giờ bạn không có tờ này.', { notes: ['l-shomei', 'v-ryoshusho'] }),
      miss('*診断書, xin ở phòng khám', 'fin', '診断書 chứng minh vết thương. Họ cần giấy chứng minh vụ tai nạn: 交通事故証明書.', { notes: ['l-shomei', 'v-ryoshusho'] }),
      miss('*罹災証明書, xin ở tòa thị chính', 'fin', '罹災証明書 dành cho nhà bị thiên tai.', { notes: ['l-shomei', 'v-ryoshusho'] })])),
    fin: scene('street', 925, nishi, 'その後、お怪我の具合はいかがですか。あのとき警察を呼んでもらって、正直、よかったと思っています。会社でも、配達中の携帯は禁止になりました。本当に申し訳ありませんでした。', 'Vết thương của anh/chị sao rồi ạ? Thật lòng, tôi thấy may vì hôm đó anh/chị gọi cảnh sát. Công ty tôi giờ cũng cấm dùng điện thoại khi giao hàng. Thật sự xin lỗi anh/chị.', { narr: 'Một tháng sau, ở đúng ngã tư ấy. Cả hai đều dắt xe đi bên trái.', end: true }),
  },
  notes: {
    'v-jidan': vocab('示談／届け出る', 'Dàn xếp riêng / khai báo với cơ quan. Đừng 示談 ngay tại chỗ.'),
    'v-kyugo': vocab('救護／二次被害', 'Cứu giúp người bị thương / thiệt hại tiếp theo. Hai điều nghĩ tới trước khi gọi điện.'),
    'p-110': phrase('事故です。〇〇の交差点で…', 'Gọi 110: vụ việc hay tai nạn, ở đâu, chuyện gì, ai bị thương.'),
    'v-kinmu': vocab('勤務先／配達の途中', 'Nơi làm việc / đang trên đường giao hàng.'),
    'p-mokugeki': phrase('ご連絡先だけ、教えていただけないでしょうか', 'Xin liên lạc của nhân chứng. だけ làm lời nhờ nhẹ đi.'),
    'v-suisoku': vocab('推測を交えずに', 'Không xen suy đoán. Khi khai, "không nhớ rõ" là câu trả lời hợp lệ.'),
    'p-sumanai': phrase('それだけでは済まない', 'Không dừng ở mức đó, hậu quả còn nặng hơn.'),
    'v-jinshin': vocab('物損事故／人身事故', 'Tai nạn chỉ hư hại đồ / tai nạn có người bị thương. Chuyển đổi bằng 診断書.'),
    'v-daisansha': vocab('第三者行為による傷病届', 'Giấy nộp cho nơi tham gia bảo hiểm y tế khi bị thương do người khác gây ra.'),
    'v-dabo': vocab('打撲／捻挫／全治二週間', 'Bầm giập / bong gân / hai tuần thì khỏi hẳn.'),
    'v-shindansho': vocab('診断書／処方箋／領収書', 'Giấy chẩn đoán / đơn thuốc / biên lai.'),
    'p-chiryochu': phrase('治療が終わってから、お話しさせてください', 'Hoãn bàn chuyện tiền tới khi biết hết thiệt hại.'),
    'v-ryoshusho': vocab('見積書／通院／交通費', 'Báo giá / đi khám / tiền đi lại. Giữ hết giấy tờ từ ngày đầu.'),
    'v-hoken': vocab('自転車保険／特約', 'Bảo hiểm xe đạp / điều khoản kèm thêm. Nhiều nơi bắt buộc theo điều lệ địa phương, hãy xem nơi mình ở.'),
    'l-aokippu': { ...life('Vé phạt xe đạp', 'Từ tháng 4/2026, người từ 16 tuổi đi xe đạp vi phạm có thể bị phạt tiền: cầm điện thoại 12.000 yên, vượt đèn đỏ hoặc đi ngược chiều 6.000 yên, không dừng ở biển dừng 5.000 yên.', 'https://www.city.yokohama.lg.jp/koyoko/2026/0930/0930-02/'), checkedAt },
    'l-shomei': { ...life('Tai nạn giao thông: luôn báo cảnh sát', 'Báo cảnh sát là nghĩa vụ. Không báo thì không xin được 交通事故証明書. Nên đi khám sớm, để muộn có thể không được công nhận là do tai nạn.', 'https://www.mlit.go.jp/jidosha/jibaiseki/accident/correspondence/index.html'), checkedAt },
  },
});
