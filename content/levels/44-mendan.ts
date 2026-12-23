import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const kacho = '佐々木課長', kakari = '黒田係長', tanaka = '田中さん', mado = '相談窓口', soudan = '相談員';
export default level({
  id: '44-mendan', chapter: 9, rate: 1.36, timer: 12, title: 'Lương và lằn ranh', titleJa: '評価面談とハラスメント',
  intro: 'Tháng này có 評価面談: bạn muốn xin tăng lương. Nhưng cũng tháng này, 黒田係長 mới chuyển tới, và có những câu nói không giống góp ý chút nào. Cả hai chuyện đều cần cùng một thứ: sự việc cụ thể, có ghi chép.',
  missions: [main('raise', 'Xin tăng lương có căn cứ'), main('consult', 'Đưa chuyện tới đúng nơi'), side('hint', 'Hiểu lời góp ý vòng vo'), side('judge', 'Phân biệt góp ý và パワハラ'), side('record', 'Ghi chép dùng được')],
  places: {
    room: { theme: 'office', width: 2000, props: [prop('door', 260, '面談室'), prop('window', 660), prop('desk', 1130, '面談', { c: '#5b9a74' }), prop('plant', 1480), prop('clock', 960)], npcs: [npc(kacho, 'suit', 960)] },
    office: { theme: 'office', width: 2400, props: [prop('desk', 420, '', { id: 'desk', label: 'Bàn của bạn' }), prop('board', 880, '朝礼 9:00', { w: 220 }), prop('desk', 1200), prop('clock', 1500), prop('poster', 1780, 'ハラスメント\n相談窓口\n内線 2200', { id: 'poster', label: 'Tờ thông báo', c: '#c0392b', w: 170 }), prop('door', 2100, '人事部', { id: 'jinji', label: 'Phòng nhân sự' })], npcs: [npc(kakari, 'uncle', 760), npc(tanaka, 'suitF', 1440)] },
    jinji: { theme: 'office', width: 1900, props: [prop('door', 260, ''), prop('counter', 980, '相談窓口', { w: 340, c: '#7b6aa8' }), prop('plant', 1400), prop('window', 640)], npcs: [npc(mado, 'suitF', 980, { behind: true })] },
    kyoku: { theme: 'office', width: 2300, props: [prop('board', 420, '労働局', { w: 220, c: '#2f6fb5' }), prop('counter', 820, 'ハローワーク', { w: 300, c: '#5b9a74', id: 'hw', label: 'Quầy tìm việc' }), prop('counter', 1300, '労災保険', { w: 280, c: '#e0a020', id: 'rosai', label: 'Quầy tai nạn lao động' }), prop('counter', 1800, '総合労働相談', { w: 380, c: '#2f6fb5', id: 'sogo', label: 'Góc tư vấn lao động' }), prop('plant', 2100)], npcs: [npc(soudan, 'suitF', 1800, { behind: true })] },
  },
  signs: { poster: { title: 'Quầy tư vấn quấy rối', ja: '相談者のプライバシーは厳守します。相談したことを理由に、不利益な取り扱いを受けることは一切ありません。', narr: 'Giữ bí mật, và không ai bị thiệt vì đã nhờ tư vấn.', notes: ['v-furieki'] } },
  start: 'sheet',
  scenes: {
    sheet: scene('office', 560, '', '', '', { narr: 'Tối trước buổi đánh giá. Năm nay: phụ trách 12 khách (năm ngoái 8), doanh số 48 triệu yên so với mục tiêu 40 triệu, giữ được みどり電機, có một lần giao trễ.', ...form('Điền phiếu tự đánh giá.', [['売上達成率', '120%/108%/80%', 0], ['担当件数', '前年比1.5倍/前年比1.2倍/前年比4倍', 0], ['課題', '納期遅れ1件、再発防止策を実施済み/特になし/すべてが力不足', 0]], [],
      good('*Có số, có cả điểm yếu', 'start', '48 ÷ 40 = 120%, 12 ÷ 8 = 1,5 lần. Nêu một lỗi kèm cách đã sửa thì đáng tin hơn "không có gì".', { notes: ['v-jikohyoka'] }), miss('*Tính nhầm hoặc giấu lỗi', 'start', '120% và 1,5 lần. Phần 課題 để trống hoặc tự hạ mình quá mức đều mất điểm.', { notes: ['v-jikohyoka'] })) }),
    start: scene('room', 830, kacho, 'じゃあ、始めようか。シートは読ませてもらったけど、まずは君の口から聞きたいな。この一年、自分ではどう評価してる？日本人みたいに謙遜しなくていいから、率直にね。', 'Vậy bắt đầu nhé. Phiếu tôi đọc rồi, nhưng trước hết muốn nghe từ chính em. Một năm qua em tự đánh giá thế nào? Không cần khiêm tốn kiểu người Nhật, cứ thẳng thắn.', ask('Bạn nói gì?', [], [
      good('目標に対して百二十パーセントを達成できました。一方で、納期遅れを一件出してしまい、以後は週次で進捗を確認するようにしています。', 'feedback', 'Kết quả bằng số, lỗi, cách sửa: ba câu là đủ. 率直に không có nghĩa là khoe.', { notes: ['p-ippode'] }),
      odd('いえいえ、私などまだまだです。皆さんのおかげです。', 'feedback', 'Sếp đã bảo đừng khiêm tốn. Buổi này mà không nói thành tích thì không ai nói hộ.', { notes: ['p-ippode'] }),
      miss('課で一番頑張ったのは私だと思います。', 'feedback', 'So với đồng nghiệp mà không có căn cứ. So với mục tiêu mới đúng.', { notes: ['p-ippode'] })])),
    feedback: scene('room', 830, kacho, '数字は文句なしだよ。強いて言えば、何でも一人で抱え込んでしまうところがあるかな。もう少し周りを巻き込んでもらえると、次のステップも見えてくると思うんだけどね。', 'Con số thì không chê vào đâu được. Nếu cố mà nói thì em hay ôm hết việc một mình. Kéo thêm người xung quanh vào thì bước tiếp theo cũng sẽ rõ ra.', ask('Sếp muốn bạn làm gì?', [], [
      good('*Giao việc, phối hợp với người khác; làm được thì có cơ hội lên vị trí dẫn dắt', 'raise', '強いて言えば nghe nhẹ nhưng đó là điều chính. 巻き込む ở công sở = lôi kéo mọi người cùng làm. 次のステップ = thăng tiến.', { completes: ['hint'], notes: ['p-shiite'] }),
      miss('*Đừng gây rắc rối cho người khác nữa', 'raise', '巻き込む nghĩa gốc là kéo người khác vào rắc rối, nhưng 巻き込んでもらえると là mong muốn, nghĩa tích cực.', { notes: ['p-shiite'] }),
      odd('*Không có gì quan trọng, sếp chỉ nói cho có', 'raise', '強いて言えば là cách đưa góp ý thật một cách nhẹ nhàng.', { notes: ['p-shiite'] })])),
    raise: scene('room', 830, '', '', '', { narr: 'Tới lúc rồi. Bạn muốn nói chuyện lương.', ...order('Xin xem xét tăng lương.', '担当件数が一・五倍になり、/目標も二割上回ることができました。/この成果を踏まえて、/来期の給与について/ご検討いただくことは可能でしょうか', [],
      good('*Căn cứ trước, lời xin sau', 'balance', '〜を踏まえて = dựa trên. Xin vì đóng góp, không phải vì tiền nhà tăng.', { notes: ['p-fumaete'] }), miss('*Ý rời rạc', 'balance', 'Hai thành quả → この成果を踏まえて → 給与について → ご検討いただく.', { notes: ['p-fumaete'] })) }),
    balance: scene('room', 830, kacho, 'うん、気持ちはよく分かる。ただ、昇給は等級ごとに枠が決まっていてね、私の判断だけではどうにもならない部分もあるんだ。全体のバランスもあるし、前向きには考えておくよ。', 'Ừ, tôi hiểu lắm. Có điều mỗi bậc lương đều có mức định sẵn, có phần tôi tự quyết không được. Còn cân đối chung nữa, tôi sẽ suy nghĩ theo hướng tích cực.', ask('Làm sao để không kết thúc ở "sẽ suy nghĩ"?', [], [
      good('ありがとうございます。差し支えなければ、一つ上の等級に上がるための条件を、具体的に教えていただけますか。', 'goal', 'Không ép, nhưng biến lời mơ hồ thành điều kiện kiểm tra được. Năm sau có cái để đối chiếu.', { completes: ['raise'], notes: ['p-maemuki'] }),
      odd('前向きということは、上がるということですね。ありがとうございます。', 'goal', '前向きに考える không phải lời hứa. Mừng sớm quá.', { notes: ['p-maemuki'] }),
      miss('上げていただけないなら、辞めます。', 'goal', 'Lá bài cuối, chỉ dùng khi thật sự có chỗ khác.', { notes: ['p-maemuki'] })])),
    goal: scene('room', 830, kacho, 'いい質問だね。上の等級は、後輩の指導と、部署をまたぐ案件の取りまとめが条件なんだ。両方を半年続けられたら、十月の見直しで推薦できる。', 'Hỏi hay đấy. Bậc trên yêu cầu kèm cặp đàn em và điều phối một dự án liên phòng. Giữ được cả hai trong nửa năm thì kỳ xét tháng 10 tôi tiến cử được.', cloze('Chốt lại thành lời.', 'では、四月から後輩の指導と部署横断の案件を担当し、十月の見直しに＿＿ということで、よろしくお願いいたします。', [], [
      good('推薦していただける', 'shout', 'Nhắc lại điều kiện và mốc thời gian ngay tại chỗ, rồi gửi email tóm tắt. Tránh tháng 10 "ai nói thế nhỉ".', { notes: ['v-tokyu'] }),
      miss('推薦してさしあげる', 'shout', '〜てさしあげる là mình làm ơn cho người trên. Ở đây sếp tiến cử bạn.', { notes: ['v-tokyu'] }),
      miss('推薦させられる', 'shout', '使役受身: "bị bắt tiến cử". Sai cả người lẫn ý.', { notes: ['v-tokyu'] })])),
    shout: scene('office', 630, kakari, 'おい、グエン！この資料、三ページの数字が違うぞ。何年日本にいるんだ。小学生でもできることだろう。みんなも聞いてくれよ、こいつのせいで、うちの係がどれだけ迷惑してるか。もう明日から会議に出なくていいからな。', 'Này Nguyễn! Tài liệu này trang 3 sai số. Ở Nhật bao năm rồi hả? Việc học sinh tiểu học cũng làm được. Mọi người nghe này, vì nó mà tổ mình khổ thế nào. Từ mai khỏi dự họp nữa.', { narr: 'Hai tuần sau, giữa phòng làm việc. Đây là lần thứ tư trong tháng.', ...ask('Bạn đáp ngay lúc này thế nào?', [], [
      good('数字の誤りは、すぐに訂正いたします。会議への参加については、後ほど改めてお話しさせてください。', 'judge', 'Nhận đúng phần lỗi có thật, không tranh cãi trước đám đông, và không để chuyện bị loại khỏi họp trôi qua.', { notes: ['p-ayamari'] }),
      odd('*Cúi đầu im lặng', 'judge', 'An toàn lúc đó, nhưng chuyện cấm họp thành như đã đồng ý.', { notes: ['p-ayamari'] }),
      miss('係長こそ、先月間違えたじゃないですか。', 'judge', 'Có thể đúng, nhưng biến bạn thành một bên cãi nhau.', { notes: ['p-ayamari'] })]) }),
    judge: scene('office', 560, '', '', '', { narr: 'Về bàn, tay còn run. Bạn thử tách từng câu.', ...form('Câu nào là góp ý, câu nào vượt giới hạn?', [['「三ページの数字が違う」', '業務上の指摘/精神的な攻撃', 0], ['「小学生でもできる」と大勢の前で', '精神的な攻撃/業務上の指摘', 0], ['「明日から会議に出なくていい」', '人間関係からの切り離し/業務上の指摘/個の侵害', 0]], [],
      good('*Phân biệt được', 'record', 'Chỉ lỗi thì là công việc. Hạ nhục trước đám đông, cô lập khỏi họp thì là các kiểu パワハラ mà Bộ Lao động nêu. Kết luận cuối cùng còn xét hoàn cảnh, tần suất.', { completes: ['judge'], notes: ['l-pawahara'] }), miss('*Lẫn lộn', 'record', 'Chỉ ra số sai là góp ý. Hạ nhục = 精神的な攻撃; cấm họp = 人間関係からの切り離し.', { notes: ['l-pawahara'] })) }),
    record: scene('office', 560, '', '', '', ask('Ghi sổ thế nào cho có giá trị?', [], [
      good('*「1月19日 10:20 事務所。黒田係長：「小学生でもできることだろう」。田中さん、他3名が同席」', 'witness', 'Ngày giờ, nơi, ai, nguyên văn, ai chứng kiến. Ghi ngay hôm đó, giữ ở chỗ của riêng mình.', { completes: ['record'], notes: ['v-kiroku'] }),
      odd('*「黒田係長にまたひどいことを言われた。もう限界」', 'witness', 'Cảm xúc là thật, nhưng người đọc không biết chuyện gì, lúc nào.', { notes: ['v-kiroku'] }),
      miss('*Đăng nguyên chuyện lên mạng xã hội kèm tên thật', 'witness', 'Dễ thành chuyện bôi nhọ, lộ thông tin công ty, và bạn từ chỗ đúng thành sai.', { notes: ['v-kiroku'] })])),
    witness: scene('office', 1310, tanaka, '今朝のは、さすがにひどかったね…。私も見ていてつらかったよ。ただ、その、証言とか、そういうのは…ほら、私も来月、異動の希望を出してるところだから。', 'Chuyện sáng nay đúng là quá đáng... Tôi nhìn cũng khó chịu. Có điều, ờ, làm chứng hay gì đó thì... cậu biết đấy, tháng sau tôi đang xin chuyển bộ phận.', ask('Tanaka đang nói gì, và bạn đáp sao?', [], [
      good('気にかけてくれて、ありがとうございます。無理にお願いするつもりはありません。もし会社から事実確認があったら、見たままを話していただけると助かります。', 'poster', 'Chị ấy ngại liên lụy. Đừng ép, chỉ xin nói đúng điều đã thấy nếu được hỏi. Người khai sự thật cũng được luật bảo vệ.', { notes: ['p-mitamama'] }),
      odd('見ていたのに、どうして止めてくれなかったんですか。', 'poster', 'Bạn vừa đẩy người duy nhất đứng về phía mình ra xa.', { notes: ['p-mitamama'] }),
      miss('では、証人として名前を書いておきますね。', 'poster', 'Chị ấy vừa từ chối vòng. そういうのは… là "xin đừng".', { notes: ['p-mitamama'] })])),
    poster: scene('office', 1600, '', '', '', walk('Đọc tờ thông báo, rồi tới nơi tư vấn trong công ty.', { jinji: 'madoguchi' }, { blocked: { desk: 'Để thêm nữa cũng không tự hết đâu.' } })),
    madoguchi: scene('jinji', 850, mado, 'お話しくださってありがとうございます。今後ですが、事実確認のために、黒田さんと周囲の方に話を聞くことになります。その際、グエンさんのお名前を出してよいか、それとも、まずは記録だけ残すか、ご希望を伺えますか。', 'Cảm ơn bạn đã kể. Tiếp theo, để xác minh, chúng tôi sẽ phải hỏi anh Kuroda và người xung quanh. Khi đó có được nêu tên bạn không, hay trước mắt chỉ lưu lại hồ sơ, bạn muốn thế nào?', ask('Bạn muốn sự việc được xử lý.', [], [
      good('名前を出していただいて構いません。ただ、聞き取りの前に、席や担当を離すなどの配慮をお願いできますか。', 'reply', 'Đồng ý có điều kiện: bảo vệ mình trước lúc đối phương biết chuyện. Yêu cầu cụ thể thì công ty dễ làm.', { notes: ['v-hairyo'] }),
      odd('記録だけでお願いします。', 'reply', 'Hoàn toàn là quyền của bạn, nhưng chỉ lưu hồ sơ thì chưa ai làm gì cả.', { notes: ['v-hairyo'] }),
      miss('黒田さんをすぐに解雇してください。', 'reply', 'Quầy tư vấn chưa xác minh gì. Nêu điều bạn cần, đừng nêu bản án.', { notes: ['v-hairyo'] })])),
    reply: scene('jinji', 850, mado, '確認したところ、黒田さんは「指導の範囲だった」とおっしゃっていまして…。会社としては、しばらく様子を見るということで、グエンさんにも少しご理解いただけないかと。', 'Chúng tôi đã hỏi, anh Kuroda nói đó là "trong phạm vi hướng dẫn"... Về phía công ty thì tạm theo dõi thêm, mong bạn cũng thông cảm cho.', { narr: 'Ba tuần sau. Chuyện vẫn tiếp diễn.', ...ask('様子を見る ở đây nghĩa là gì? Bạn nói sao?', [], [
      good('同席していた方への確認は、されましたでしょうか。会社の判断とその理由を、文書でいただけますか。', 'where', '様子を見る = tạm thời không làm gì. Hỏi đúng chỗ hở: mới nghe một phía. Có văn bản thì mới đi tiếp được.', { notes: ['p-yosu'] }),
      odd('分かりました。様子を見ます。', 'where', 'Đồng ý là khép hồ sơ lại.', { notes: ['p-yosu'] }),
      miss('この会社は最低ですね。', 'where', 'Có thể đáng, nhưng không đưa bạn tới đâu.', { notes: ['p-yosu'] })]) }),
    where: scene('kyoku', 560, '', '', '', { narr: 'Công ty không trả lời thêm. Bạn mang sổ ghi chép tới 労働局.', ...ask('Quầy nào?', [], [
      good('*Góc tư vấn lao động tổng hợp', 'corner', '総合労働相談コーナー nhận mọi chuyện lao động, kể cả bắt nạt, パワハラ. Miễn phí, không cần hẹn, có ở 労働局 và nhiều 労働基準監督署.', { spot: 'sogo', completes: ['consult'], notes: ['l-sogo'] }),
      miss('*Quầy tìm việc', 'corner', 'Bạn chưa định nghỉ. Ít nhất là hôm nay.', { spot: 'hw', completes: ['consult'], notes: ['l-sogo'] }),
      miss('*Quầy bảo hiểm tai nạn lao động', 'corner', '労災 có thể liên quan khi đã phát bệnh vì công việc, nhưng đây chưa phải bước đầu.', { spot: 'rosai', completes: ['consult'], notes: ['l-sogo'] })]) }),
    corner: scene('kyoku', 1660, soudan, '記録がしっかりしていますね。労働局から会社へ助言や指導を行う方法と、専門家が間に入る「あっせん」があります。どちらも無料ですが、あっせんは、会社側が参加しないと言えば、そこで打ち切りになります。', 'Ghi chép của bạn rất chắc. Có hai cách: Cục Lao động góp ý, hướng dẫn công ty, hoặc "あっせん" có chuyên gia đứng giữa. Cả hai đều miễn phí, nhưng với あっせん, nếu công ty nói không tham gia thì dừng ở đó.', { ...ask('Bạn vẫn muốn làm tiếp ở công ty này. Chọn gì?', [], [
      good('まずは助言・指導をお願いしたいです。今の会社で働き続けたいので。', 'result', 'Muốn ở lại thì chọn cách ít đối đầu trước. あっせん hợp hơn khi cần dàn xếp, ví dụ chuyện tiền bồi thường.', { notes: ['v-assen'] }),
      odd('あっせんなら、会社は必ず出てくるんですね。', 'result', 'Ngược lại: không bắt buộc, công ty không tham gia là 打ち切り.', { notes: ['v-assen'] }),
      miss('お金がかかるなら、やめておきます。', 'result', 'どちらも無料. Cả hai đều miễn phí.', { notes: ['v-assen'] })]) }),
    result: scene('room', 830, kacho, '労働局から連絡があって、社長も事の重さが分かったみたいだ。黒田は来週から別の部署に移るし、田中さんも、見たままを話してくれたよ。もっと早く気づくべきだった。申し訳ない。', 'Cục Lao động liên hệ, giám đốc cũng hiểu ra mức nghiêm trọng rồi. Kuroda tuần sau chuyển sang bộ phận khác, Tanaka cũng đã kể đúng điều cô ấy thấy. Đáng lẽ tôi phải nhận ra sớm hơn. Xin lỗi em.', { ...ask('Đáp lại sếp.', [], [
      good('動いてくださって、ありがとうございます。同じ思いをする人が出ないよう、相談しやすい職場になればと思います。', 'fin', 'Nhận lời xin lỗi, nhìn về phía trước. Không cần nói "không sao đâu", vì đã có sao.', { notes: ['p-onajiomoi'] }),
      odd('いえいえ、全然気にしていませんから。', 'fin', 'Phủi đi thì mọi người lại tưởng chuyện nhỏ.', { notes: ['p-onajiomoi'] }),
      miss('謝罪は結構ですので、給料を倍にしてください。', 'fin', 'Hai chuyện khác nhau. Chuyện lương đã có mốc tháng 10.', { notes: ['p-onajiomoi'] })]) }),
    fin: scene('office', 1310, tanaka, '十月の等級の見直し、推薦が通ったんだって？おめでとう！…あの時、「無理にお願いしない」って言ってくれたの、ずっと覚えてたよ。', 'Nghe nói kỳ xét bậc tháng 10 cậu được duyệt rồi à? Chúc mừng! ...Lúc đó cậu bảo "không ép", tôi vẫn nhớ mãi đấy.', { narr: 'Cuốn sổ ghi chép nằm yên trong ngăn kéo. Mong là không phải dùng tới nữa.', end: true }),
  },
  notes: {
    'v-furieki': vocab('不利益な取り扱い', 'Đối xử bất lợi: sa thải, giáng chức, giảm lương... Luật cấm làm vậy vì người lao động đã nhờ tư vấn.'),
    'v-jikohyoka': vocab('自己評価／達成率／課題', 'Tự đánh giá / tỉ lệ đạt / điểm cần khắc phục.'),
    'p-ippode': phrase('一方で', 'Mặt khác. Nối thành quả với điểm yếu trong cùng một hơi.'),
    'p-shiite': phrase('強いて言えば／周りを巻き込む', 'Nếu cố phải nói thì... (thường là ý chính) / lôi kéo mọi người cùng làm.'),
    'p-fumaete': phrase('この成果を踏まえて', 'Dựa trên thành quả này. 〜を踏まえて rất hay dùng trong họp, văn bản.'),
    'p-maemuki': phrase('前向きに考えておくよ', 'Sẽ xem xét theo hướng tích cực. Chưa phải lời hứa, nên hỏi điều kiện cụ thể.'),
    'v-tokyu': vocab('等級／昇給／見直し', 'Bậc lương / tăng lương / xét lại định kỳ. Cách tính mỗi công ty một khác.'),
    'p-ayamari': phrase('誤りは訂正いたします', 'Nhận đúng phần sai có thật, không nhận thay phần còn lại.'),
    'v-kiroku': vocab('日時・場所・発言・同席者', 'Bốn điều phải ghi: ngày giờ, nơi, nguyên văn, ai có mặt.'),
    'p-mitamama': phrase('見たままを話していただけると助かります', 'Chỉ xin nói đúng điều đã thấy. Nhờ mà không ép.'),
    'v-hairyo': vocab('事実確認／聞き取り／配慮', 'Xác minh / hỏi chuyện từng người / sắp xếp để bảo vệ người liên quan.'),
    'p-yosu': phrase('しばらく様子を見る', 'Theo dõi thêm. Thường có nghĩa là tạm thời không làm gì.'),
    'v-assen': vocab('助言・指導／あっせん', 'Cục Lao động góp ý công ty / hòa giải có chuyên gia, công ty có quyền không tham gia.'),
    'p-onajiomoi': phrase('同じ思いをする人が出ないよう', 'Để không còn ai phải chịu như vậy.'),
    'l-pawahara': { ...life('Thế nào là パワハラ', 'Đủ ba điều: dựa vào vị thế hơn, vượt mức cần thiết của công việc, làm hại môi trường làm việc. Có 6 kiểu tiêu biểu. Góp ý đúng mức cho công việc thì không phải.', 'https://www.no-harassment.mhlw.go.jp/foundation/harassment_list/power-hara'), checkedAt: '2026-12-23' },
    'l-sogo': { ...life('Góc tư vấn lao động tổng hợp', 'Miễn phí, không cần hẹn, gặp trực tiếp hoặc gọi điện: sa thải, giảm lương, bắt nạt, パワハラ. Nghỉ thứ Bảy, Chủ nhật, ngày lễ và 29/12–3/1.', 'https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html'), checkedAt: '2026-12-23' },
  },
});
