import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const isha = '外科医', kango = '看護師', jimu = '入院係', masui = '麻酔科医';
export default level({
  id: '31-nyuin', chapter: 7, rate: 1.3, timer: 18, title: 'Mổ ruột thừa', titleJa: '入院と手術',
  intro: 'Đêm qua bạn đau vùng thượng vị, sáng nay cơn đau chuyển xuống bụng dưới bên phải. 7 giờ bạn ăn ít cháo, 10 giờ uống nước. Bạn từng nổi mẩn khi uống ロキソニン. Giờ là 13:30, bạn ở phòng khám ngoại.',
  missions: [main('ope', 'Chuẩn bị mổ an toàn'), main('taiin', 'Xuất viện, hiểu rõ hóa đơn'), side('shoujou', 'Kể triệu chứng theo diễn biến'), side('beddo', 'Không ký nhầm tiền phòng riêng'), side('itami', 'Báo đau đúng mức')],
  places: {
    exam: { theme: 'clinic', width: 2000, props: [prop('desk', 1180, '', { c: '#6cc0b8' }), prop('bed', 480, ''), prop('window', 820), prop('poster', 1500, '手術前の\n確認事項')], npcs: [npc(isha, 'doctor', 960), npc(kango, 'nurse', 1420)] },
    front: { theme: 'clinic', width: 2100, props: [prop('board', 620, '入退院受付', { w: 320, c: '#6cc0b8' }), prop('counter', 760, '入退院', { w: 360, c: '#6cc0b8' }), prop('seats', 1220, '', { c: '#6cc0b8' }), prop('plant', 1500), prop('elevator', 1780, '')], npcs: [npc(jimu, 'suitF', 760, { behind: true, id: 'jimu', label: 'Quầy nhập, ra viện' })] },
    ward: { theme: 'clinic', width: 2200, props: [prop('bed', 460, '', { c: '#6cc0b8' }), prop('poster', 760, '禁飲食\nうがい可', { id: 'fuda', label: 'Tấm biển đầu giường', c: '#c0392b' }), prop('window', 1080), prop('water', 1400, 'お水', { id: 'mizu', label: 'Bình nước' }), prop('door', 1860, '手術室', { id: 'ope', label: 'Lối sang phòng mổ' })], npcs: [npc(kango, 'nurse', 1130, { id: 'ns', label: 'Y tá' }), npc(masui, 'doctor', 1620)] },
  },
  signs: { fuda: { title: 'Tấm biển đầu giường', ja: '禁飲食\n（うがいは可）', narr: 'Không ăn, không uống, kể cả nước. Súc miệng thì được.', notes: ['v-zesshoku'] } },
  start: 'keika',
  scenes: {
    keika: scene('exam', 830, isha, '右の下のほうを押すと、だいぶ響くようですね。痛みは最初からそこでしたか。いつごろ、どの辺りから始まったか、順を追って教えてください。', 'Ấn vào phía dưới bên phải thì có vẻ đau dội nhiều. Ngay từ đầu đã đau ở đó à? Bắt đầu khi nào, từ chỗ nào, anh/chị kể theo thứ tự giúp tôi.', order('Kể diễn biến cơn đau.', '昨日の夜は/みぞおちの辺りが/痛かったのですが、/今朝から/右下のほうに/移ってきました', [],
      good('*Kể rõ trước và sau', 'saigo', 'Đau chuyển từ thượng vị xuống bên phải là thông tin rất có giá trị cho bác sĩ. Kể thứ tự, đừng chỉ nói chỗ đang đau.', { completes: ['shoujou'], notes: ['p-utsutte'] }), miss('*Kể lẫn lộn thời điểm', 'saigo', 'Mốc thời gian trước, rồi vị trí: 昨日の夜は… 今朝から…', { notes: ['p-utsutte'] }))),
    saigo: scene('exam', 830, isha, '検査の結果、虫垂炎、いわゆる盲腸ですね。できれば今夜のうちに手術をしたいのですが、その前に、最後に何か口にされたのはいつですか。お水も含めてです。', 'Theo kết quả xét nghiệm thì là viêm ruột thừa, hay gọi là "manh tràng". Nếu được tôi muốn mổ ngay trong tối nay, nhưng trước đó, lần cuối anh/chị cho gì vào miệng là khi nào? Tính cả nước.', ask('Bạn trả lời thế nào?', [], [
      good('七時におかゆを少しと、十時ごろに水を飲みました。', 'monshin', 'お水も含めて: tính cả nước. Bác sĩ gây mê dựa vào đây để chọn giờ mổ an toàn.', { notes: ['p-kuchi'] }),
      odd('七時におかゆを食べたのが最後です。', 'monshin', 'Còn thiếu cốc nước lúc 10 giờ. Bác sĩ đã dặn お水も含めて.', { notes: ['p-kuchi'] }),
      miss('昨日の夜から何も食べていません。', 'monshin', 'Khai sai giờ ăn trước khi gây mê rất nguy hiểm: thức ăn còn trong dạ dày có thể trào vào phổi.', { notes: ['p-kuchi'] })])),
    monshin: scene('exam', 830, kango, '手術前の問診票です。お薬で湿疹が出たり、息苦しくなったりしたことがあれば、市販のものでも必ず書いてくださいね。', 'Đây là phiếu hỏi bệnh trước mổ. Nếu từng nổi mẩn hay khó thở vì thuốc, kể cả thuốc mua ngoài tiệm, nhất định phải ghi nhé.', form('Điền phiếu.', [['最後の食事', '本日7時/昨日19時/本日10時', 0], ['最後の水分', '本日10時/本日7時/なし', 0], ['薬のアレルギー', 'あり（ロキソニンで湿疹）/なし/不明', 0]], [],
      good('*Đầy đủ, chính xác', 'doui', 'Thuốc không kê đơn cũng tính. Sau mổ người ta hay cho thuốc giảm đau, nên dòng này rất quan trọng.', { notes: ['v-monshin'] }), miss('*Có chỗ sai', 'doui', 'Cháo lúc 7 giờ, nước lúc 10 giờ, và từng nổi mẩn vì ロキソニン.', { notes: ['v-monshin'] }))),
    doui: scene('exam', 830, isha, '手術は腹腔鏡で、小さな穴を三か所開けて行います。ただ、炎症が強い場合は、途中で開腹に切り替えることもあります。ご納得いただけましたら、こちらの同意書にご署名ください。', 'Ca mổ làm bằng nội soi, mở ba lỗ nhỏ. Tuy nhiên nếu viêm nặng, giữa chừng có thể chuyển sang mổ mở. Nếu anh/chị đã đồng ý thì xin ký vào giấy đồng ý này.', ask('Trước khi ký, bạn nói gì?', [], [
      good('開腹に切り替わった場合、入院はどのくらい延びますか。', 'enki', 'ご納得いただけましたら: hiểu rồi mới ký. Hỏi về trường hợp xấu hơn là quyền của người bệnh, bác sĩ không phiền đâu.', { notes: ['v-doui'] }),
      odd('分かりました。ここに書けばいいですか。', 'enki', 'Ký được, nhưng bạn vừa bỏ qua đoạn "có thể chuyển sang mổ mở".', { notes: ['v-doui'] }),
      miss('途中でやめることもできる、ということですね。', 'enki', '切り替える là đổi sang cách khác, không phải dừng lại.', { notes: ['v-doui'] })])),
    enki: scene('exam', 830, isha, 'そうですね、順調なら四、五日で退院できますが、開腹になると、一週間から十日ほど見ていただくことになります。では、入院の手続きを一階でお願いします。', 'Nếu thuận lợi thì bốn, năm ngày là ra viện, còn mổ mở thì phải tính khoảng một tuần tới mười ngày. Vậy nhờ anh/chị làm thủ tục nhập viện ở tầng 1.', { next: 'heya' }),
    heya: scene('front', 630, jimu, 'あいにく大部屋が本日満床でして、個室のご案内になります。室料が一日八千八百円かかりますので、こちらの同意書にもご署名をお願いできますか。', 'Rất tiếc hôm nay phòng chung kín giường nên chúng tôi xếp phòng riêng. Tiền phòng là 8.800 yên một ngày, nhờ anh/chị ký luôn giấy đồng ý này được không?', ask('Bạn không hề yêu cầu phòng riêng.', [], [
      good('個室を希望したわけではないので、満床が理由の場合も室料がかかるのか、確認していただけますか。', 'gendo', 'Theo quy định, xếp phòng riêng vì phòng chung hết chỗ, không phải do người bệnh chọn, thì bệnh viện không được đòi tiền chênh lệch. Đừng ký vội.', { completes: ['beddo'], notes: ['l-sagaku', 'p-wake'] }),
      miss('分かりました。署名すれば手術が受けられるんですね。', 'gendo', 'Đây là giấy đồng ý trả tiền phòng, không phải giấy đồng ý mổ. Ký rồi thì khó đòi lại.', { notes: ['l-sagaku', 'p-wake'] }),
      odd('高いので、別の病院に行きます。', 'gendo', 'Bạn cần mổ ngay tối nay. Hỏi lại về tiền phòng là đủ, chưa cần bỏ đi.', { notes: ['l-sagaku', 'p-wake'] })])),
    gendo: scene('front', 630, jimu, '失礼いたしました。病棟の都合ですので、室料は頂きません。それと、マイナ保険証で受付されていますから、情報提供に同意いただければ、窓口でのお支払いは自己負担の上限額までになります。', 'Xin lỗi anh/chị. Đây là do phía bệnh viện nên chúng tôi không thu tiền phòng. Ngoài ra anh/chị đã đăng ký bằng thẻ My Number bảo hiểm, nên nếu đồng ý cung cấp thông tin thì tại quầy chỉ phải trả tới mức trần tự chi trả.', ask('Bạn cần làm gì để được áp mức trần?', [], [
      good('*Đồng ý cung cấp thông tin ngay tại máy đọc thẻ', 'junbi', '情報提供に同意いただければ là điều kiện. Không cần xin trước giấy 限度額適用認定証 nữa.', { notes: ['l-kogaku'] }),
      miss('*Trả đủ 30% rồi ra thành phố xin giấy', 'junbi', 'Đó là đường vòng: trả trước, xin hoàn sau vài tháng. Dùng マイナ保険証 thì áp trần ngay tại quầy.', { notes: ['l-kogaku'] }),
      miss('*Không cần làm gì, bệnh viện miễn phí', 'junbi', '上限額まで: trả tới mức trần, không phải miễn phí.', { notes: ['l-kogaku'] })])),
    junbi: scene('ward', 640, '', '', '', { narr: '17:00, phòng bệnh. Miệng bạn khô khốc.', ...walk('Xem biển đầu giường, rồi hỏi y tá.', { ns: 'nodo' }, { blocked: { mizu: 'Khoan. Xem biển đầu giường đã.', ope: 'Chưa tới giờ mổ.' } }) }),
    nodo: scene('ward', 1000, kango, '喉、渇きますよね。点滴で水分は入っていますので、もう少しの辛抱です。ご気分が悪いとか、何か気になることはありますか。', 'Khát nước lắm nhỉ. Nước đã vào qua dịch truyền rồi, ráng thêm chút nữa thôi. Anh/chị có thấy khó chịu hay lo điều gì không?', ask('Bạn muốn đỡ khô miệng.', [], [
      good('口が渇いてつらいので、うがいだけしてもいいですか。', 'hazusu', 'Biển ghi うがいは可. Hỏi một tiếng cho chắc, nhổ ra chứ không nuốt.', { notes: ['v-zesshoku'] }),
      miss('一口だけなら、飲んでも大丈夫ですよね。', 'hazusu', '禁飲食 là không một ngụm nào. Uống lén có thể khiến ca mổ bị hoãn.', { notes: ['v-zesshoku'] }),
      odd('いえ、特に何もありません。', 'hazusu', 'Chịu đựng không giúp gì. Súc miệng thì được phép mà.', { notes: ['v-zesshoku'] })])),
    hazusu: scene('ward', 1490, masui, '麻酔を担当いたします。全身麻酔ですので、入れ歯や、ぐらついている歯があれば教えてください。それから、コンタクトと指輪は、手術室に入る前に外しておいてくださいね。', 'Tôi phụ trách gây mê. Vì là gây mê toàn thân nên nếu có răng giả hay răng lung lay thì cho tôi biết. Còn kính áp tròng và nhẫn thì tháo ra trước khi vào phòng mổ nhé.', { narr: 'Bạn đang đeo kính áp tròng và nhẫn cưới. Có một chiếc răng hàm lung lay.', ...ask('Bạn nói và làm gì?', [], [
      good('*Tháo kính và nhẫn, báo 「奥歯が一本、少しぐらついています」', 'sugo', 'Răng lung lay có thể rơi khi đặt ống thở, nên phải báo. Nhẫn thì vì tay có thể sưng và vì dao điện.', { completes: ['ope'], notes: ['v-masui'] }),
      odd('*Tháo kính và nhẫn, không nhắc tới răng', 'sugo', 'Nghe sót ぐらついている歯: răng lung lay.', { completes: ['ope'], notes: ['v-masui'] }),
      miss('*Xin giữ nhẫn cưới vì là kỷ vật', 'sugo', 'Tháo ra đưa người nhà giữ. Nếu không tháo được thì phải báo ngay để họ xử lý.', { completes: ['ope'], notes: ['v-masui'] })]) }),
    sugo: scene('ward', 1000, kango, '手術、無事に終わりましたよ。お疲れさまでした。痛みを我慢すると動けなくて、かえって回復が遅れますので、十を一番ひどい痛みとしたら、今どのくらいか教えてください。', 'Ca mổ đã xong tốt đẹp rồi nhé. Vất vả cho anh/chị rồi. Cố chịu đau thì không cử động được, lại càng lâu hồi phục, nên nếu 10 là đau nhất thì giờ khoảng mấy, cho tôi biết nhé.', { narr: 'Nằm yên thì đỡ, nhưng cứ trở mình là đau điếng.', ...ask('Bạn trả lời thế nào?', [], [
      good('じっとしていれば三くらいですが、動くと七くらいです。', 'gasu', 'Tách lúc nằm yên và lúc cử động. Có con số, y tá mới chỉnh thuốc đúng.', { completes: ['itami'], notes: ['p-itami'] }),
      odd('大丈夫です。我慢できます。', 'gasu', 'Y tá vừa nói 我慢すると…回復が遅れます. Nhịn đau ở đây không phải là đức tính.', { notes: ['p-itami'] }),
      miss('とても痛いです。', 'gasu', 'Họ hỏi mức mấy trên 10 và đau lúc nào. Trả lời chung chung thì khó dùng thuốc.', { notes: ['p-itami'] })]) }),
    gasu: scene('ward', 1000, kango, '傷の痛みは落ち着いてきましたね。ところで、ガスは出ましたか。お腹が動き出したか確かめてから、先生の指示で、お食事を始めますので。', 'Vết mổ đỡ đau hơn rồi nhỉ. À mà đã xì hơi chưa ạ? Phải chắc là ruột bắt đầu hoạt động, rồi theo chỉ định của bác sĩ mới bắt đầu cho ăn.', { narr: 'Sáng hôm sau. Bạn vừa "đạt thành tích" lúc 6 giờ.', ...cloze('Trả lời y tá.', 'はい、今朝六時ごろに＿＿。', [], [
      good('出ました', 'kaikei', 'ガス ở đây là xì hơi. Câu hỏi hoàn toàn nghiêm túc, trả lời đúng giờ là được.', { notes: ['v-gasu'] }), miss('止めました', 'kaikei', '止めました = đã khóa. Y tá không hỏi về bếp ga.', { notes: ['v-gasu'] }), miss('入れました', 'kaikei', '入れました = đã cho vào. Ngược hẳn.', { notes: ['v-gasu'] })]) }),
    kaikei: scene('front', 630, jimu, '総医療費は五十八万六千円ですが、上限が適用されまして、医療費のご負担は八万八千八百円です。お食事代は上限の対象外で、一食五百五十円が六食分。室料は頂いておりません。', 'Tổng chi phí điều trị là 586.000 yên, nhưng đã áp mức trần nên phần anh/chị chịu là 88.800 yên. Tiền ăn không thuộc mức trần, 550 yên một bữa, sáu bữa. Tiền phòng thì không thu.', { narr: 'Ngày xuất viện.', ...form('Kiểm tra hóa đơn.', [['医療費の自己負担', '88,800円/175,800円/586,000円', 0], ['食事代', '3,300円/550円/0円（上限に含む）', 0], ['お支払い合計', '92,100円/88,800円/179,100円', 0]], [],
      good('*Khớp từng dòng', 'chui', '550 × 6 = 3.300, cộng 88.800 là 92.100. Nếu tính 30% thì đã là 175.800 yên.', { completes: ['taiin'], notes: ['v-kaikei', 'l-kogaku'] }), miss('*Cộng nhầm', 'chui', 'Trần chỉ áp cho chi phí điều trị. Tiền ăn cộng thêm: 3.300. Tổng 92.100 yên.', { completes: ['taiin'], notes: ['v-kaikei', 'l-kogaku'] })) }),
    chui: scene('exam', 830, isha, 'シャワーは今日から結構ですが、湯船は次の外来まで控えてください。重い物もしばらくは避けて、熱が三十八度以上出たり、傷が赤く腫れたりしたら、予約日を待たずにお電話ください。', 'Tắm vòi sen thì từ hôm nay được, nhưng ngâm bồn thì kiêng tới lần khám sau. Tạm thời tránh mang vật nặng, và nếu sốt từ 38 độ trở lên hoặc vết mổ sưng đỏ thì gọi điện ngay, đừng chờ tới ngày hẹn.', ask('Việc nào làm được ngay tối nay?', [], [
      good('*Tắm vòi sen', 'fin', '結構です ở đây là "được". 控える = hạn chế, tức là đừng làm.', { notes: ['p-hikaete'] }),
      miss('*Ngâm bồn cho thư giãn', 'fin', '湯船は…控えてください: chưa được ngâm bồn.', { notes: ['p-hikaete'] }),
      miss('*Cả hai đều không, vì bác sĩ nói 結構です', 'fin', '結構です có lúc là từ chối, nhưng 今日から結構です là "từ hôm nay được".', { notes: ['p-hikaete'] })])),
    fin: scene('front', 1100, '', '', '', { narr: 'Bạn bước ra cổng viện, chậm rãi, một tay ôm bụng. Trong túi là hóa đơn mà bạn hiểu từng dòng.', end: true }),
  },
  notes: {
    'p-utsutte': phrase('痛みが〜に移ってきました', 'Kể cơn đau di chuyển. Nói theo thứ tự thời gian.'),
    'p-kuchi': phrase('最後に口にされたのはいつですか', 'Lần cuối ăn uống bất cứ thứ gì. お水も含めて = tính cả nước.'),
    'v-monshin': vocab('湿疹／息苦しい', 'Nổi mẩn / khó thở. Hai dấu hiệu dị ứng thuốc cần khai.'),
    'v-doui': vocab('同意書／腹腔鏡／開腹', 'Giấy đồng ý / nội soi ổ bụng / mổ mở.'),
    'p-wake': phrase('〜を希望したわけではない', 'Tôi đâu có yêu cầu. Từ chối mềm mà rõ.'),
    'v-zesshoku': vocab('禁飲食／絶食／うがい', 'Cấm ăn uống / nhịn ăn / súc miệng.'),
    'v-masui': vocab('全身麻酔／入れ歯／ぐらつく', 'Gây mê toàn thân / răng giả / lung lay.'),
    'p-itami': phrase('動くと七くらいです', 'Báo đau bằng thang 10, tách lúc nằm yên và lúc cử động.'),
    'v-gasu': vocab('ガスが出る／お腹が張る', 'Xì hơi / chướng bụng. Y tá hỏi để biết ruột đã hoạt động.'),
    'v-kaikei': vocab('総医療費／自己負担／対象外', 'Tổng chi phí điều trị / phần tự trả / không được tính vào.'),
    'p-hikaete': phrase('〜は控えてください', 'Xin kiêng, đừng làm. Nghe nhẹ nhưng là lời dặn thật.'),
    'l-sagaku': { ...life('Tiền phòng riêng (差額ベッド代)', 'Bệnh viện không được thu nếu không có giấy đồng ý ghi rõ giá, nếu phòng riêng là do nhu cầu điều trị, hoặc do phòng chung hết chỗ chứ không phải bạn chọn. Đã ký đồng ý sau khi nghe giải thích thì họ được thu.', 'https://www.city.minato.tokyo.jp/kyufu/sagakubed.html'), checkedAt: '2026-12-23' },
    'l-kogaku': { ...life('Trần viện phí mỗi tháng (高額療養費)', 'Dùng マイナ保険証 ở nơi hỗ trợ và đồng ý cung cấp thông tin thì chỉ trả tới mức trần, không cần xin trước 限度額適用認定証. Nợ tiền bảo hiểm quốc dân thì có thể không áp được. Mức trần tùy thu nhập, tính theo từng tháng dương lịch. Tiền ăn và tiền phòng riêng không được tính.', 'https://www.city.ota.tokyo.jp/seikatsu/kokunen/kokuho/ukerareru/myna-hokenshou_iryou-kikan_gendo.html'), checkedAt: '2026-12-23' },
  },
});
