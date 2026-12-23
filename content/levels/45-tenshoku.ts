import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const kacho = '佐々木課長', jinji = '人事担当', tanaka = '田中さん', hello = 'ハローワーク職員', bucho = '購買部長';
export default level({
  id: '45-tenshoku', chapter: 9, rate: 1.36, timer: 12, title: 'Rời đi cho đẹp', titleJa: '退職と転職',
  intro: 'Bạn có tư cách 技術・人文知識・国際業務, làm ở さくら商事 đã lâu, còn 15 ngày phép. Một công ty khác vừa báo nhận bạn, vào làm từ 1/5. Hôm nay là 5/2. Nghỉ việc ở Nhật dễ, nghỉ cho gọn mới khó.',
  missions: [main('quit', 'Nghỉ đúng ngày đã chọn'), main('visa', 'Báo Cục Xuất nhập cảnh đúng hạn'), side('firm', 'Giữ vững ý định khi bị giữ lại'), side('leave', 'Dùng hết ngày phép'), side('gap', 'Lo đủ giấy tờ cho tháng trống')],
  places: {
    office: { theme: 'office', width: 2500, props: [prop('desk', 420, '', { id: 'desk', label: 'Bàn của bạn' }), prop('poster', 800, '就業規則\n（抜粋）', { id: 'kisoku', label: 'Nội quy lao động', c: '#5b9a74' }), prop('poster', 1060, '3月\n営業日\nカレンダー', { id: 'cal', label: 'Lịch tháng 3', c: '#e8643c' }), prop('desk', 1420), prop('plant', 1880), prop('door', 2200, '人事部', { id: 'jinji', label: 'Phòng nhân sự' })], npcs: [npc(kacho, 'suit', 1610), npc(tanaka, 'suitF', 620)] },
    room: { theme: 'office', width: 2000, props: [prop('door', 260, '会議室'), prop('window', 660), prop('desk', 1130, '', { c: '#5b9a74' }), prop('plant', 1480)], npcs: [npc(kacho, 'suit', 960)] },
    jinji: { theme: 'office', width: 2000, props: [prop('board', 380, '人事部', { w: 200 }), prop('counter', 980, '各種手続き', { w: 360, c: '#7b6aa8' }), prop('plant', 1400), prop('clock', 1300)], npcs: [npc(jinji, 'suitF', 980, { behind: true })] },
    hello: { theme: 'office', width: 2200, props: [prop('board', 460, 'ハローワーク', { w: 300, c: '#5b9a74' }), prop('seats', 860, '', { c: '#5b9a74', w: 280 }), prop('counter', 1400, '雇用保険', { w: 360, c: '#5b9a74' }), prop('plant', 1760)], npcs: [npc(hello, 'neighbor', 1400, { behind: true })] },
  },
  signs: {
    kisoku: { title: 'Nội quy lao động, điều 32', ja: '自己の都合により退職しようとする者は、退職を希望する日の少なくとも一か月前までに、会社に申し出なければならない。', narr: 'Muốn nghỉ vì lý do cá nhân thì báo trước ít nhất một tháng.', notes: ['v-shugyo'] },
    cal: { title: 'Lịch làm việc tháng 3', ja: '土日休み\n22日（月）振替休日\n31日（水）期末', narr: 'Nghỉ thứ Bảy, Chủ nhật. Ngày 22 nghỉ bù. Ngày 31 là thứ Tư.', notes: ['v-eigyobi'] },
  },
  start: 'before',
  scenes: {
    before: scene('office', 480, tanaka, 'え、内定出たの？おめでとう。でも、まだ課長には言わない方がいいんじゃない？前に、口約束だけで先に辞めちゃって、後から「給料はその額じゃない」って言われた人がいたんだよね。', 'Ơ, có kết quả nhận việc rồi à? Chúc mừng. Nhưng khoan nói với trưởng phòng thì hơn. Trước có người chỉ nghe hứa miệng đã nghỉ trước, rồi bị bảo "lương không phải mức đó".', ask('Trước khi báo nghỉ, bạn cần có gì?', [], [
      good('*Giấy 労働条件通知書 của công ty mới, ghi rõ lương, việc làm và ngày vào', 'read', '口約束 = hứa miệng. Có giấy, kiểm tra xong, rồi mới báo nghỉ: thứ tự này không đảo được.', { notes: ['v-naitei'] }),
      odd('*Chỉ cần email chúc mừng của bên tuyển dụng', 'read', 'Chưa đủ. Điều kiện làm việc phải được ghi rõ trên văn bản.', { notes: ['v-naitei'] }),
      miss('*Không cần gì, báo sớm cho phải phép', 'read', 'Nếu bên kia đổi điều kiện, bạn mất cả hai.', { notes: ['v-naitei'] })])),
    read: scene('office', 480, '', '', '', walk('Giấy tờ công ty mới đã đủ. Đọc nội quy và lịch, rồi về bàn.', { desk: 'dates' }, { blocked: { jinji: 'Phải báo sếp trực tiếp trước khi tới nhân sự.' } })),
    dates: scene('office', 560, '', '', '', { narr: 'Muốn nghỉ đúng 31/3 (thứ Tư) và dùng đủ 15 ngày phép ngay trước đó. Nghỉ thứ Bảy, Chủ nhật; thứ Hai 22/3 là ngày nghỉ bù.', ...form('Tính lịch.', [['退職日', '3月31日/3月9日/4月30日', 0], ['申し出の期限（就業規則）', '2月末ごろ/3月中旬/3月末', 0], ['最終出社日', '3月9日（火）/3月10日（水）/3月16日（火）', 0]], [],
      good('*Tính đúng', 'appoint', 'Đếm lùi 15 ngày làm việc từ 31/3, bỏ cuối tuần và ngày 22: phép bắt đầu 10/3, nên ngày đi làm cuối là 9/3.', { notes: ['v-eigyobi'] }), miss('*Đếm nhầm', 'appoint', '最終出社日 là 9/3, phép từ 10/3 tới 31/3. 退職日 vẫn là 31/3: tới hôm đó bạn vẫn là nhân viên.', { notes: ['v-eigyobi'] })) }),
    appoint: scene('office', 1480, '', '', '', { narr: 'Sếp đang gõ máy, xung quanh toàn người.', ...order('Xin gặp riêng.', 'お忙しいところ恐れ入ります。/折り入って/ご相談したいことがございまして、/三十分ほど/お時間をいただけないでしょうか', [],
      good('*Kín đáo, đủ ý', 'say', '折り入って = chuyện riêng, quan trọng. Sếp nghe hai chữ này là đoán được một nửa.', { notes: ['p-oriitte'] }), miss('*Nói lộn xộn, vài người quay lại nhìn', 'say', 'Mở lời → 折り入って → ご相談したいこと → 三十分ほど → お時間を.', { notes: ['p-oriitte'] })) }),
    say: scene('room', 830, kacho, '改まってどうしたの。まさかとは思うけど、辞めるなんて話じゃないよね。来期は君に新しいチームを任せようかと、ちょうど部長とも話してたところなんだけど。', 'Trịnh trọng thế, có chuyện gì? Tôi không nghĩ thế đâu, nhưng đừng nói là em xin nghỉ nhé? Tôi vừa bàn với trưởng ban định giao cho em nhóm mới kỳ tới.', ask('Nói ra thế nào?', [], [
      good('大変申し上げにくいのですが、三月末をもちまして退職させていただきたく、ご報告に参りました。', 'keep', '〜をもちまして nêu rõ mốc, ご報告 cho thấy đã quyết. Chữ "xin ý kiến" ở đây sẽ mở cửa cho việc níu kéo.', { notes: ['p-mochimashite'] }),
      odd('実は、辞めようかどうか迷っていまして…。', 'keep', 'Bạn đâu còn phân vân. Nói thế thì sếp sẽ dành cả tháng để thuyết phục.', { notes: ['p-mochimashite'] }),
      miss('この会社には将来性がないので、辞めます。', 'keep', 'Có thể nghĩ, đừng nói. Giới kinh doanh nhỏ lắm.', { notes: ['p-mochimashite'] })])),
    keep: scene('room', 830, kacho, 'そうか…。いや、でもね、四月からの昇給も考えていたんだよ。具体的に月三万は上げられると思う。君に抜けられると、みどり電機の件も回らなくなる。せめて夏まで、もう一度考え直してくれないかな。', 'Vậy à... Nhưng này, tôi đang tính tăng lương cho em từ tháng 4. Cụ thể chắc được ba vạn một tháng. Em đi thì vụ Midori Denki cũng không ai lo nổi. Ít nhất tới hè, em nghĩ lại được không?', ask('Bạn đã nhận lời công ty kia.', [], [
      good('そこまで評価していただき、大変ありがたく思っております。ただ、次の会社にもお返事をしており、気持ちは変わりません。その分、引き継ぎは責任を持って行います。', 'law', 'Cảm ơn → nói rõ đã quyết → đưa thứ họ thật sự lo: bàn giao. Ba bước để thoát êm.', { completes: ['firm'], notes: ['p-kimochi'] }),
      odd('三万円ですか。五万円なら考えます。', 'law', 'Biến việc nghỉ thành mặc cả. Ở lại sau đó, lòng tin cũng khó như cũ.', { notes: ['p-kimochi'] }),
      miss('分かりました。では、夏までいます。', 'law', 'Còn lời hứa vào làm ngày 1/5 thì sao?', { notes: ['p-kimochi'] })])),
    law: scene('room', 830, kacho, '気持ちは分かった。ただ、後任が見つかるまでは、さすがに認められないよ。採用には三か月はかかるし、勝手に辞められたら、損害賠償という話にもなりかねないからね。', 'Tôi hiểu ý em rồi. Nhưng chưa tìm được người thay thì tôi không thể cho được. Tuyển người mất ít nhất ba tháng, tự ý nghỉ thì có khi thành chuyện đòi bồi thường đấy.', { narr: 'Hợp đồng của bạn là 正社員, không thời hạn.', ...ask('Bạn đáp thế nào?', [], [
      good('就業規則では一か月前の申し出となっており、本日はそれより前です。後任の方が決まらなくても困らないよう、引き継ぎ資料を作成いたします。', 'form', 'Dựa vào nội quy công ty, không vung luật ngay. Với hợp đồng không thời hạn, luật dân sự nói báo nghỉ sau 2 tuần là kết thúc, nên "phải chờ người thay" không có căn cứ.', { notes: ['l-taishoku'] }),
      odd('民法では二週間で辞められますので、二週間後に辞めます。', 'form', 'Về luật thì có căn cứ, nhưng đây là lá bài cuối. Bạn cần giấy tờ và lời giới thiệu từ họ.', { notes: ['l-taishoku'] }),
      miss('承知しました。後任の方が見つかるまでお待ちします。', 'form', 'Người thay có thể không bao giờ tới. Bạn không có nghĩa vụ đó.', { notes: ['l-taishoku'] })]) }),
    form: scene('office', 560, '', '', '', { narr: 'Hôm sau sếp nói: 「分かった。三月末で進めよう。書類を出して」. Ý định đã chốt, hai bên đã đồng ý ngày.', ...ask('Viết giấy nào?', [], [
      good('*退職届: 「一身上の都合により、三月三十一日をもって退職いたします」', 'yukyu', '届 = thông báo điều đã quyết. Lý do cá nhân thì chỉ cần 一身上の都合, không phải kể chi tiết.', { notes: ['v-todoke'] }),
      odd('*退職願: 「退職いたしたく、お願い申し上げます」', 'yukyu', '{願|ねがい} = xin phép, còn chờ công ty chấp nhận. Dùng ở bước đầu thì được, giờ đã chốt thì nộp 届. Có công ty có mẫu riêng.', { notes: ['v-todoke'] }),
      miss('*辞表', 'yukyu', '辞表 thường dành cho giám đốc, thành viên ban quản trị, hoặc công chức.', { notes: ['v-todoke'] })]) }),
    yukyu: scene('jinji', 850, jinji, '退職届、確かにお預かりしました。それと有給の件ですが、課長から、引き継ぎがあるので全部は取らせられない、残りは辞めた後に回してほしいと聞いているんですけれども。', 'Tôi đã nhận đơn nghỉ việc. Còn chuyện phép, tôi nghe trưởng phòng nói vì còn bàn giao nên không cho nghỉ hết được, phần còn lại dời sang sau khi nghỉ việc.', ask('Có gì đó sai sai.', [], [
      good('退職日より後には有給を取れませんので、三月十日から三十一日までで申請いたします。引き継ぎは九日までに終えられるよう、日程表を作りました。', 'handover', 'Quyền phép mất đi khi nghỉ việc, nên công ty không thể dời sang sau ngày nghỉ. Nêu luật nhẹ nhàng, kèm kế hoạch bàn giao.', { completes: ['leave'], notes: ['l-yukyu', 'p-shinsei'] }),
      odd('では、五日だけ取って、あとは諦めます。', 'handover', 'Mười ngày phép bay mất, trong khi luật đứng về phía bạn.', { notes: ['l-yukyu', 'p-shinsei'] }),
      miss('分かりました。残りは四月に使います。', 'handover', 'Sang tháng 4 bạn không còn là nhân viên, phép không còn nữa.', { notes: ['l-yukyu', 'p-shinsei'] })])),
    handover: scene('office', 480, tanaka, '引き継ぎ、私が受けることになったよ。資料はすごく分かりやすいんだけど、みどり電機の部長さん、ここに「要注意」とだけ書いてあるのが気になってね。', 'Tôi được giao nhận phần của cậu. Tài liệu dễ hiểu lắm, chỉ có chỗ trưởng phòng bên Midori Denki, cậu ghi mỗi chữ "cần chú ý" làm tôi hơi lo.', ask('Bạn bổ sung gì?', [], [
      good('*Ghi cụ thể: từng gặp chuyện giao trễ, coi trọng phản hồi nhanh, trả lời trong ngày; tên đọc là しょうじ', 'client', 'Bàn giao tốt là truyền được thứ không có trong hồ sơ: bối cảnh và thói quen của người ta.', { notes: ['v-hikitsugi'] }),
      odd('*「気をつけて」 rồi cười', 'client', 'Người ta hỏi đúng chỗ mơ hồ, bạn lại trả lời mơ hồ hơn.', { notes: ['v-hikitsugi'] }),
      miss('*Xóa dòng đó đi cho gọn', 'client', 'Người nhận việc sẽ vấp đúng chỗ đó.', { notes: ['v-hikitsugi'] })])),
    client: scene('room', 830, bucho, '来月で退職されると伺って、驚きました。ところで、差し支えなければ、次はどちらへ？もし同じ業界なら、この案件、そのまま新しい会社の方でお願いできればと思うんですが。', 'Nghe tin tháng sau anh/chị nghỉ, tôi bất ngờ quá. Nhân tiện, nếu không phiền, chỗ tới là đâu vậy? Nếu cùng ngành thì vụ này tôi muốn nhờ luôn bên công ty mới.', { narr: 'Cuộc gọi trực tuyến chào khách. 東海林 ở đầu bên kia.', ...ask('Một lời mời hấp dẫn, và nguy hiểm.', [], [
      good('お気持ちは大変ありがたいのですが、本件は後任の田中が責任を持って担当いたします。今後とも、さくら商事をよろしくお願いいたします。', 'papers', 'Vẫn là nhân viên さくら商事 mà kéo khách đi là rủi ro lớn. Nơi tới cũng không cần nói ra.', { notes: ['p-konin'] }),
      odd('次の会社はまだ秘密ですが、落ち着いたらこっそりご連絡します。', 'papers', 'こっそり với khách của công ty cũ: đúng thứ dễ thành tranh chấp.', { notes: ['p-konin'] }),
      miss('ぜひお願いします。新しい名刺をお送りしますね。', 'papers', 'Kéo khách khi còn đang làm có thể bị công ty đòi trách nhiệm.', { notes: ['p-konin'] })]) }),
    papers: scene('jinji', 850, jinji, '最後に書類の確認です。社員証と健康保険の資格確認書は、三十一日までにお返しください。源泉徴収票は後日お送りします。離職票は、次が決まっている方には特にお出ししていないんですが、どうされますか。', 'Cuối cùng là giấy tờ. Thẻ nhân viên và giấy xác nhận bảo hiểm y tế thì trả lại trước ngày 31. Phiếu khấu trừ thuế sẽ gửi sau. Phiếu nghỉ việc thì người đã có chỗ mới chúng tôi thường không cấp, bạn tính sao?', { narr: 'Từ 1/4 tới 30/4 bạn không thuộc công ty nào.', ...form('Phân loại.', [['会社に返すもの', '社員証・資格確認書/源泉徴収票/在留カード', 0], ['次の会社に出すもの', '源泉徴収票/社員証/退職届の控え', 0], ['離職票', '発行をお願いする/不要と答える', 0]], [],
      good('*Rõ ràng, và xin luôn 離職票', 'hello', 'Có tháng trống thì cứ xin. 源泉徴収票 để công ty mới làm quyết toán thuế cuối năm. 在留カード thì không bao giờ nộp cho công ty.', { notes: ['v-rishoku'] }), miss('*Nhầm một món', 'hello', 'Trả: thẻ nhân viên, 資格確認書. Nộp công ty mới: 源泉徴収票. 離職票: cứ xin, phòng khi việc mới đổ bể.', { notes: ['v-rishoku'] })) }),
    hello: scene('hello', 1260, hello, '自己都合の場合、七日間の待期の後、原則一か月は給付が受けられません。それと、すでに就職先が決まっていて、求職活動をされない方は、失業の状態には当たらないんです。五月からの入社はもう確定ですか。', 'Trường hợp tự nghỉ, sau 7 ngày chờ thì theo nguyên tắc một tháng chưa được nhận trợ cấp. Ngoài ra, người đã có chỗ làm và không đi tìm việc thì không tính là đang thất nghiệp. Việc vào làm từ tháng 5 đã chắc chắn chưa?', { narr: '5/4, bạn cầm 離職票 tới hỏi.', ...ask('Trả lời thật.', [], [
      good('はい、五月一日入社で確定しています。受給はできないと理解しました。もし内定が取り消しになった場合は、改めて申請できますか。', 'health', 'Khai thật, và hỏi đúng phương án dự phòng. 離職票 giữ kỹ: thường phải nhận trợ cấp trong vòng 1 năm từ ngày nghỉ.', { notes: ['v-kyufu'] }),
      miss('いえ、まだ何も決まっていません。', 'health', 'Khai gian để lấy trợ cấp là 不正受給, phải trả lại và bị phạt thêm.', { notes: ['v-kyufu'] }),
      miss('では、七日後からもらえるんですね。', 'health', '7 ngày là 待期, sau đó còn 1 tháng 給付制限. Mà bạn đã có việc nên không thuộc diện.', { notes: ['v-kyufu'] })]) }),
    health: scene('hello', 1000, '', '', '', { narr: 'Tháng 4 không có công ty nào đóng bảo hiểm cho bạn. Hôm nay vẫn là 5/4.', ...cloze('Chọn cách giữ bảo hiểm y tế.', '会社の健康保険を続けたい場合は、退職日の翌日から＿＿以内に、任意継続の申し出が必要です。', [], [
      good('二十日', 'visa', '任意継続: xin trong 20 ngày, phải đóng bảo hiểm từ 2 tháng liên tục trở lên. Hoặc ra 市役所 vào 国民健康保険. So tiền hai bên rồi chọn.', { completes: ['gap'], notes: ['l-ninkei'] }),
      miss('三か月', 'visa', 'Muộn mất rồi. Hạn là 20 ngày, và đơn phải tới nơi trong hạn.', { notes: ['l-ninkei'] }),
      miss('一年', 'visa', 'Hạn là 20 ngày kể từ hôm sau ngày nghỉ việc.', { notes: ['l-ninkei'] })]) }),
    visa: scene('hello', 1000, tanaka, 'もしもし、元気？ねえ、うちの会社にいたミンさん、覚えてる？転職した時に入管に届け出るのを忘れてて、更新の時にすごく焦ったんだって。グエンさんは大丈夫？', 'Alo, khỏe không? Này, nhớ bạn Minh từng làm công ty mình không? Lúc chuyển việc quên báo Cục Xuất nhập cảnh, tới khi gia hạn thì cuống cả lên. Cậu ổn chứ?', { narr: 'Hôm nay 5/4. Bạn nghỉ việc ngày 31/3, vào công ty mới ngày 1/5.', ...form('Lên lịch thông báo 所属機関に関する届出.', [['さくら商事との契約終了', '4月14日までに届け出る/5月1日にまとめて届け出る/不要', 0], ['新しい会社との契約', '契約した日から14日以内に届け出る/在留期間の更新時に届け出る/会社がするので不要', 0], ['届け出る人', '本人/会社の人事/ハローワーク', 0]], [],
      good('*Hai lần báo, đều do chính mình', 'call', 'Nghỉ chỗ cũ và vào chỗ mới là hai việc, mỗi việc trong 14 ngày. Công ty có báo phần của họ thì bạn vẫn phải tự báo phần mình.', { completes: ['visa'], notes: ['l-todokede'] }), miss('*Suýt nữa thì trễ', 'call', '14 ngày từ khi kết thúc hợp đồng (tới 14/4), rồi 14 ngày từ khi ký với chỗ mới. Chính bạn phải báo.', { completes: ['visa'], notes: ['l-todokede'] })) }),
    call: scene('room', 830, kacho, '最後の日に渡しそびれたものがあってね。みんなからの寄せ書き。正直、引き止めた時は意地悪なことも言ったけど、君の引き継ぎ資料、今じゃ新人研修の見本になってるんだよ。', 'Có món hôm cuối tôi quên đưa. Thiệp mọi người cùng viết. Thật lòng, lúc giữ em lại tôi có nói mấy câu khó nghe, nhưng tài liệu bàn giao của em giờ thành mẫu cho lớp đào tạo người mới rồi.', { narr: 'Bạn ghé lại công ty cũ lấy giấy tờ.', ...ask('Đáp lại.', [], [
      good('在職中は大変お世話になりました。こちらで学んだことを、次の職場でも活かしてまいります。どうぞお元気で。', 'fin', '在職中はお世話になりました là câu chào khi nghỉ. 〜てまいります: khiêm nhường, hướng về phía trước.', { completes: ['quit'], notes: ['p-zaishoku'] }),
      odd('はい、お疲れ様でした。', 'fin', 'Không sai, nhưng với bao nhiêu năm thì hơi cụt.', { completes: ['quit'], notes: ['p-zaishoku'] }),
      miss('やっぱり、戻ってもいいですか。', 'fin', 'Khoan, còn ngày 1/5!', { completes: ['quit'], notes: ['p-zaishoku'] })]) }),
    fin: scene('office', 1480, '', '', '', { narr: '1/5, 8:55. Tòa nhà khác, thẻ nhân viên mới. Bạn hít một hơi: 「本日からお世話になります、グエンと申します」. Câu này, bạn từng nói rồi.', end: true }),
  },
  notes: {
    'v-shugyo': vocab('就業規則', 'Nội quy lao động của công ty. Hạn báo nghỉ mỗi nơi một khác, hay gặp nhất là một tháng.'),
    'v-eigyobi': vocab('営業日／退職日／最終出社日', 'Ngày làm việc / ngày chính thức nghỉ / ngày cuối tới công ty. Ở giữa hai ngày sau là 有給消化.'),
    'v-naitei': vocab('内定／口約束／労働条件通知書', 'Được nhận / hứa miệng / giấy ghi điều kiện làm việc.'),
    'p-oriitte': phrase('折り入ってご相談したいことがございまして', 'Mở lời chuyện riêng, quan trọng.'),
    'p-mochimashite': phrase('三月末をもちまして退職させていただきたく', '〜をもちまして = tính tới, vào mốc. Báo nghỉ như việc đã quyết.'),
    'p-kimochi': phrase('大変ありがたく思っております。ただ、気持ちは変わりません', 'Cảm ơn trước, rồi giữ vững ý định.'),
    'v-todoke': vocab('退職願／退職届／辞表', 'Đơn xin nghỉ, chờ chấp nhận / đơn báo nghỉ, đã quyết / đơn từ chức của ban lãnh đạo, công chức. 一身上の都合 = lý do cá nhân.'),
    'p-shinsei': phrase('三月十日から三十一日までで申請いたします', 'Xin phép kèm lịch cụ thể và kế hoạch bàn giao.'),
    'v-hikitsugi': vocab('引き継ぎ／後任', 'Bàn giao / người thay. Ghi cả bối cảnh, không chỉ ghi việc.'),
    'p-konin': phrase('後任の田中が責任を持って担当いたします', 'Giới thiệu người thay với khách, giữ khách lại cho công ty.'),
    'v-rishoku': vocab('離職票／源泉徴収票', 'Phiếu nghỉ việc, dùng ở ハローワーク / phiếu khấu trừ thuế, nộp công ty mới.'),
    'v-kyufu': vocab('待期／給付制限', '7 ngày chờ / thời gian chưa được nhận trợ cấp. Tự nghỉ từ 4/2025: theo nguyên tắc 1 tháng.'),
    'p-zaishoku': phrase('在職中は大変お世話になりました', 'Câu chào khi nghỉ việc.'),
    'l-taishoku': { ...life('Báo nghỉ trước bao lâu', 'Hợp đồng không thời hạn: theo điều 627 luật dân sự, báo nghỉ rồi qua 2 tuần là kết thúc. Công ty thường quy định 1 tháng, nên bàn cho êm. Hợp đồng có thời hạn thì khác.', 'https://www.pref.osaka.lg.jp/documents/6136/049.pdf'), checkedAt: '2026-12-23' },
    'l-yukyu': { ...life('Dùng phép trước khi nghỉ việc', 'Nghỉ việc là hết quyền phép, nên công ty không thể dời ngày phép sang sau ngày nghỉ. Tính lịch bàn giao sớm rồi xin.', 'https://www.check-roudou.mhlw.go.jp/study/roudousya_yukyu.html'), checkedAt: '2026-12-23' },
    'l-ninkei': { ...life('Bảo hiểm y tế khi nghỉ việc', 'Tiếp tục bảo hiểm công ty (任意継続): từng đóng liên tục 2 tháng trở lên, nộp đơn trong 20 ngày từ hôm sau ngày nghỉ, tối đa 2 năm.', 'https://www.kyoukaikenpo.or.jp/benefit/voluntary_continuation/index.html'), checkedAt: '2026-12-23' },
    'l-todokede': { ...life('Đổi công ty phải báo 入管', 'Người có tư cách như 技術・人文知識・国際業務 phải tự báo trong 14 ngày khi kết thúc hợp đồng với chỗ cũ, và khi ký với chỗ mới.', 'https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00015.html'), checkedAt: '2026-12-23' },
  },
});
