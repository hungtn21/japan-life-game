import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const auto = '自動音声', nise = '「警察官」', nyukan = '「入管職員」', sato = '佐藤さん', gyoin = '銀行員', sodan = '相談員';
const checkedAt = '2026-12-23';
export default level({
  id: '36-sagi', chapter: 8, rate: 1.33, timer: 15, title: 'Cuộc gọi từ "cảnh sát"', titleJa: '特殊詐欺を見抜く',
  intro: 'Sáng nay bạn được nghỉ. Điện thoại reo liên tục, và ai ở đầu dây cũng tự xưng là cơ quan nhà nước. Không phải ai cũng nói thật.',
  missions: [main('police', 'Không mắc bẫy "cảnh sát"'), main('sato', 'Giữ được tiền cho bà Sato'), side('sms', 'Xử lý đúng các tin nhắn lạ'), side('nyukan', 'Nhận ra "nhân viên 入管" giả'), side('where', 'Biết gọi đúng số khi cần giúp')],
  places: {
    room: { theme: 'room', width: 1900, props: [prop('window', 420), prop('sofa', 760, '', { c: '#7b9fb8' }), prop('phone', 1080, '', { id: 'phone', label: 'Điện thoại' }), prop('table', 1400, '', { id: 'table', label: 'Tin nhắn trên bàn' })] },
    bank: { theme: 'office', width: 2300, props: [prop('machine', 520, 'ATM', { c: '#2f6fb5' }), prop('machine', 700, 'ATM', { c: '#2f6fb5' }), prop('poster', 1080, 'その電話、\n詐欺かも！', { id: 'poster', label: 'Áp phích cảnh báo', c: '#c0392b', w: 160 }), prop('counter', 1620, '窓口', { w: 380, c: '#2f6fb5' }), prop('plant', 1960)], npcs: [npc(sato, 'grandma', 860, { id: 'sato', label: 'Bà Sato' }), npc(gyoin, 'suitF', 1620, { behind: true, id: 'gyoin', label: 'Nhân viên ngân hàng' })] },
  },
  signs: { poster: { title: 'Áp phích ở ngân hàng', ja: 'ATMで還付金は受け取れません。\n携帯電話で話しながらの操作は、お声がけします。', narr: 'Dòng đầu tiên là điều quan trọng nhất hôm nay.', notes: ['l-atm'] } },
  start: 'wake',
  scenes: {
    wake: scene('room', 700, '', '', '', { narr: '9:10. Điện thoại đổ chuông, số lạ.', ...walk('Ra nghe điện thoại.', { phone: 'auto' }, { blocked: { table: 'Chuông đang reo, tin nhắn để sau.' } }) }),
    auto: scene('room', 940, auto, 'こちらは総務省です。お使いの電話は、未納料金があるため、あと二時間で利用できなくなります。詳しい内容の確認をご希望の方は、一番を押してください。', 'Đây là Bộ Nội vụ và Truyền thông. Do có cước chưa thanh toán, điện thoại quý khách sẽ ngừng sử dụng được sau hai tiếng nữa. Muốn xác nhận chi tiết, xin bấm phím 1.', ask('Bạn làm gì?', [], [
      good('*Cúp máy, không bấm gì cả', 'police1', 'Bộ không gọi tự động để dọa cắt điện thoại. Bấm phím là nối thẳng tới kẻ lừa đảo.', { notes: ['v-kataru'] }),
      miss('*Bấm phím 1 để hỏi cho rõ', 'pressed', 'Bấm phím là bạn báo cho chúng biết: số này có người nghe, và đang lo.', { notes: ['v-kataru'] }),
      odd('*Giữ máy nghe hết xem sao', 'police1', 'Không mất gì, nhưng càng nghe càng dễ bị cuốn theo.', { notes: ['v-kataru'] })])),
    pressed: scene('room', 940, auto, 'お電話ありがとうございます。未納の確認には、お名前と生年月日、それからご利用中の銀行名が必要です。順番にお答えください。', 'Cảm ơn quý khách đã gọi. Để xác nhận khoản nợ, cần họ tên, ngày sinh và tên ngân hàng đang dùng. Xin trả lời lần lượt.', { narr: 'Hỏi cước điện thoại mà cần tên ngân hàng? Bạn cúp máy.', next: 'police1' }),
    police1: scene('room', 940, nise, '県警本部の者ですが、先日逮捕した犯人の自宅から、あなた名義のキャッシュカードが見つかりました。このままですと、あなたも共犯として逮捕されます。今から電話で取り調べを行いますので、周りに人がいない場所へ移動してください。', 'Tôi ở trụ sở cảnh sát tỉnh. Tại nhà nghi phạm bị bắt hôm trước, chúng tôi tìm thấy thẻ rút tiền mang tên bạn. Cứ thế này bạn cũng sẽ bị bắt vì đồng phạm. Tôi sẽ lấy lời khai qua điện thoại ngay bây giờ, hãy tới chỗ không có người xung quanh.', { narr: 'Cuộc gọi thứ hai. Màn hình hiện một số có đuôi 0110, giống số của sở cảnh sát.', ...ask('Dấu hiệu nào chắc chắn cho thấy đây là lừa đảo?', [], [
      good('*Lấy lời khai qua điện thoại và bảo tránh xa người khác', 'police2', 'Cảnh sát không lấy lời khai qua điện thoại. Bảo bạn ở một mình là để không ai kịp can bạn.', { notes: ['v-torishirabe'] }),
      miss('*Họ xưng là 県警 mà không phải 警察署', 'police2', '県警本部 là nơi có thật. Tên cơ quan không nói lên điều gì, cách làm việc mới nói.', { notes: ['v-torishirabe'] }),
      miss('*Số gọi đến có đuôi 0110', 'police2', 'Đuôi 0110 đúng là kiểu số của cảnh sát. Nhưng số hiển thị có thể bị làm giả.', { notes: ['v-torishirabe'] })]) }),
    police2: scene('room', 940, nise, '疑っているんですか。では、画面に出ている番号を検索してみてください。県警の代表番号でしょう。確認できたら、こちらのアカウントを追加してください。ビデオ通話で警察手帳と逮捕状をお見せしますので。', 'Bạn nghi ngờ à? Vậy cứ tra số trên màn hình đi. Là số tổng đài của cảnh sát tỉnh đúng không? Xác nhận xong thì kết bạn tài khoản này. Tôi sẽ cho xem thẻ cảnh sát và lệnh bắt qua gọi video.', { narr: 'Bạn tra thử. Đúng là số thật của cảnh sát tỉnh.', ...ask('Bạn đáp thế nào?', [], [
      good('番号は偽装できると聞いています。いったん切って、自分で調べた番号に、こちらからかけ直します。', 'police3', 'Số hiển thị có thể giả. Tự tra số rồi gọi lại là cách kiểm tra duy nhất đáng tin.', { notes: ['p-kakenaoshi'] }),
      miss('確かに本物の番号ですね。では、手帳を見せていただけますか。', 'video', 'Đã có người bị lừa đúng kiểu này: hiện số thật, rồi cho xem thẻ giả qua video.', { notes: ['p-kakenaoshi'] }),
      miss('では、折り返しますので、直通の番号を教えてください。', 'police3', 'Gọi vào số họ đưa thì vẫn là họ nghe. Phải tự tra số.', { notes: ['p-kakenaoshi'] })]) }),
    video: scene('room', 940, nise, 'ご覧のとおり、裁判所が出した逮捕状です。ただ、口座のお金が犯罪と無関係だと証明できれば、逮捕は避けられます。資産を保護するため、全額をこちらの指定する口座に移してください。', 'Như bạn thấy, đây là lệnh bắt do tòa án cấp. Nhưng nếu chứng minh được tiền trong tài khoản không liên quan tới tội phạm thì sẽ tránh được. Để bảo vệ tài sản, hãy chuyển toàn bộ sang tài khoản chúng tôi chỉ định.', { narr: 'Trên màn hình là bộ đồng phục và tờ lệnh đóng dấu đỏ, trông rất thật. Tới chữ "chuyển toàn bộ", bạn giật mình tỉnh ra.', next: 'police3' }),
    police3: scene('room', 940, nise, '今切ったら、逃亡のおそれがあると判断します。それから、この捜査は極秘ですので、ご家族にも会社にも、絶対に話さないでください。話せば、その方も罪に問われますよ。', 'Nếu bạn cúp bây giờ, chúng tôi sẽ coi là có nguy cơ bỏ trốn. Ngoài ra cuộc điều tra này tuyệt mật, tuyệt đối không nói với gia đình hay công ty. Nói ra thì người đó cũng bị kết tội đấy.', ask('Bạn làm gì?', [], [
      good('*Cúp máy, kể ngay cho người quen và gọi cảnh sát theo số tự tra', 'sms', '"Đừng nói với ai" là câu của kẻ lừa đảo. Kể ra cho một người nghe là bẫy hỏng.', { completes: ['police'], notes: ['p-gokuhi', 'l-police'] }),
      miss('*Hứa giữ bí mật rồi xin thêm thời gian suy nghĩ', 'sms', 'Chúng sẽ gọi lại, ngày càng gấp. Bí mật chính là thứ giúp chúng.', { completes: ['police'], notes: ['p-gokuhi', 'l-police'] }),
      miss('*Giải thích thật kỹ rằng mình chưa từng cho ai mượn thẻ', 'sms', 'Càng giải thích càng lộ thêm thông tin: ngân hàng nào, bao nhiêu thẻ.', { completes: ['police'], notes: ['p-gokuhi', 'l-police'] })])),
    sms: scene('room', 1250, '', '', '', { narr: 'Trong lúc đó có ba tin nhắn. Bạn đúng là đang chờ một gói hàng.', ...form('Xử lý từng tin.', [
      ['「お荷物をお届けしましたが不在のため持ち帰りました」＋見慣れないURL', 'URLは開かず、公式アプリで確認する/URLを開いて住所を入れる/「届けてください」と返信する', 0],
      ['「カードの利用を停止しました。24時間以内にご確認を」＋URL', 'カード裏面の番号に電話する/URLからカード番号を入れて解除する/メールの番号に電話する', 0],
      ['「認証コード：482913　他人に教えないでください」（申請した覚えなし）', '誰にも教えず、パスワードを変更する/送り主に「違います」と返信する', 0]], [],
      good('*Không bấm link nào', 'nyukan', 'Quy tắc chung: không vào từ link trong tin, mà vào từ app hoặc số bạn đã biết. Có mã xác thực lạ nghĩa là ai đó đang thử đăng nhập.', { completes: ['sms'], notes: ['v-ninsho'] }),
      miss('*Có tin xử lý chưa an toàn', 'nyukan', 'Đang chờ hàng thật cũng đừng bấm link. Thẻ thì gọi số in ở mặt sau. Mã xác thực không đưa cho ai.', { notes: ['v-ninsho'] })) }),
    nyukan: scene('room', 940, nyukan, '入国管理局の者です。在留期間更新の書類に不備が見つかりました。本日の十五時までに手数料三万円をお振り込みいただかないと、在留資格が取り消しになります。振込先を申し上げますので、メモのご用意をお願いします。', 'Tôi ở Cục quản lý nhập cảnh. Hồ sơ gia hạn lưu trú của bạn có thiếu sót. Nếu trước 15 giờ hôm nay không chuyển 30.000 yên lệ phí thì tư cách lưu trú sẽ bị hủy. Tôi đọc tài khoản, bạn chuẩn bị giấy ghi nhé.', { narr: 'Cuộc thứ ba. Lần này họ đánh vào đúng chỗ người nước ngoài sợ nhất.', ...ask('Bạn đáp thế nào?', [], [
      good('入管の職員が電話でお金を求めることはないと聞いています。失礼します。', 'bank', 'Đúng vậy, 入管 không đòi tiền qua điện thoại hay email. Thêm một dấu hiệu: từ năm 2019 cơ quan này là 出入国在留管理庁, không còn tên 入国管理局.', { completes: ['nyukan'], notes: ['l-nyukan', 'v-fubi'] }),
      miss('三万円は高いので、分割で払えますか。', 'bank', 'Bạn đang mặc cả với kẻ lừa đảo. Lệ phí thật không thu kiểu này.', { notes: ['l-nyukan', 'v-fubi'] }),
      odd('分かりました。会社と相談してから、明日お振り込みします。', 'bank', 'Hoãn lại là tốt, nhưng họ sẽ gọi tiếp. Nói thẳng rồi cúp máy.', { notes: ['l-nyukan', 'v-fubi'] })]) }),
    bank: scene('bank', 300, '', '', '', { narr: 'Buổi chiều, bạn ra ngân hàng. Bà Sato hàng xóm đang đứng trước ATM, tay cầm máy, tai áp điện thoại.', ...walk('Có gì đó không ổn. Lại gần bà Sato.', { sato: 'sato1' }, { blocked: { gyoin: 'Hỏi bà Sato xem có chuyện gì trước đã.' } }) }),
    sato1: scene('bank', 725, sato, 'あら、グエンさん。市役所の方がね、医療費が二万三千円戻ってくるから、今日の四時までにATMで手続きしてくださいって。窓口は混むから機械のほうが早いんですって。今、電話で操作を教えてもらってるところなの。', 'Ồ, Nguyễn đấy à. Người của tòa thị chính bảo tôi được hoàn 23.000 yên tiền khám, phải làm thủ tục ở ATM trước 4 giờ hôm nay. Họ nói quầy đông nên dùng máy nhanh hơn. Giờ họ đang chỉ cách bấm qua điện thoại đây.', ask('Bạn nói gì?', [], [
      good('佐藤さん、ATMでお金が戻ってくることはありません。まず、その電話を切りましょう。', 'sato2', 'Nói rõ một sự thật ngắn gọn và một việc cần làm ngay: cúp máy.', { notes: ['l-atm'] }),
      odd('よかったですね。でも、念のため、画面をよく見てくださいね。', 'sato2', 'Quá nhẹ. Bà sẽ vẫn bấm theo lời người trong điện thoại.', { notes: ['l-atm'] }),
      miss('四時までなら急いだほうがいいですね。操作、手伝いますよ。', 'sato2', 'ATM chỉ có gửi, rút và chuyển đi. Bạn vừa suýt giúp nhầm người.', { notes: ['l-atm'] })])),
    sato2: scene('bank', 725, sato, 'でも、係の人はとても丁寧でね。暗証番号は絶対に言わないでくださいって、心配までしてくれたのよ。あとは「お客様番号」の四九九八〇〇を入れて、確認を押すだけなんだけど。', 'Nhưng người phụ trách lịch sự lắm. Còn lo cho tôi, dặn tuyệt đối đừng nói mật khẩu. Giờ chỉ cần nhập "mã khách hàng" 499800 rồi bấm xác nhận thôi.', { narr: 'Màn hình ATM đang ở mục お振込み.', ...cloze('Chỉ cho bà thấy điều thật sự đang xảy ra.', 'それはお客様番号ではなくて、これから佐藤さんが＿＿金額ですよ。49万9800円です。', [], [
      good('振り込む', 'staff', 'Đây là thủ thuật điển hình: gọi số tiền là "mã số" để nạn nhân tự tay chuyển đi.', { notes: ['v-furikomu'] }),
      miss('受け取る', 'staff', '受け取る = nhận. Màn hình お振込み là chuyển tiền đi.', { notes: ['v-furikomu'] }),
      miss('引き出す', 'staff', '引き出す = rút tiền mặt. Ở đây tiền sẽ sang tài khoản người khác.', { notes: ['v-furikomu'] })]) }),
    staff: scene('bank', 1485, '', '', '', { narr: 'Bà Sato vẫn chưa chịu cúp máy. Bạn chạy ra quầy.', ...order('Nhờ nhân viên ngân hàng thật nhanh.', 'すみません、/あちらの方が、/還付金があるという電話を受けて、/ATMで振り込みを/しそうになっているんです', [],
      good('*Rõ ai, chuyện gì, nguy cấp thế nào', 'staff2', '〜しそうになっている = sắp sửa làm. Nghe là hiểu phải chạy ra ngay.', { completes: ['sato'], notes: ['p-shiso'] }),
      miss('*Rối quá, nhân viên hỏi lại', 'staff2', 'あちらの方が → 還付金があるという電話を受けて → ATMで振り込みを → しそうになっている.', { completes: ['sato'], notes: ['p-shiso'] })) }),
    staff2: scene('bank', 1485, gyoin, '教えてくださって助かりました。今回は未然に防げましたが、もし振り込んでしまった場合でも、すぐに警察と銀行へご連絡いただければ、相手の口座を止めて、残っているお金が戻る可能性がございます。時間との勝負ですので、恥ずかしいと思わずにご相談ください。', 'Cảm ơn anh/chị đã báo. Lần này chặn được kịp, nhưng lỡ chuyển rồi thì nếu liên hệ ngay cảnh sát và ngân hàng, có thể khóa tài khoản đối phương và lấy lại phần tiền còn sót. Quan trọng là thời gian, xin đừng ngại mà hãy trình báo.', ask('Nếu người quen lỡ chuyển tiền rồi, bạn khuyên gì?', [], [
      good('*Gọi ngay cảnh sát và ngân hàng, có thể lấy lại phần còn trong tài khoản', 'where', '未然に防ぐ = chặn trước khi xảy ra. Còn chuyện đã xảy ra thì 時間との勝負: càng nhanh càng còn tiền.', { notes: ['v-mizen'] }),
      miss('*Đã chuyển thì mất hẳn, báo cũng vô ích', 'where', '戻る可能性がございます: vẫn có thể lấy lại phần còn sót.', { notes: ['v-mizen'] }),
      miss('*Yên tâm, báo ngân hàng là được hoàn đủ', 'where', 'Chỉ là "có khả năng", và chỉ với 残っているお金. Kẻ gian thường rút rất nhanh.', { notes: ['v-mizen'] })])),
    where: scene('bank', 1485, gyoin, '念のため、番号も覚えておいてください。目の前に犯人が来ているような緊急のときは110番。詐欺かどうか分からなくて警察に相談したいときは、シャープ9110。契約や買い物のトラブルは、消費者ホットラインの188です。', 'Phòng khi cần, anh/chị nhớ luôn mấy số này. Khẩn cấp, như thủ phạm đang ở ngay trước mặt thì 110. Không rõ có phải lừa đảo không, muốn hỏi cảnh sát thì #9110. Rắc rối hợp đồng, mua bán thì đường dây người tiêu dùng 188.', form('Chọn số cho từng trường hợp.', [
      ['「カードを受け取りに行く」と言う男が、玄関の前にいる', '110/#9110/188', 0],
      ['昨日の電話が詐欺だったのか、確かめたい', '#9110/110/188', 0],
      ['ネットで買った品が届かず、店と連絡が取れない', '188/110/#9110', 0]], [],
      good('*Đúng cả ba', 'sodan', '110 cho lúc khẩn cấp, #9110 để hỏi ý kiến cảnh sát, 188 cho hợp đồng và mua bán.', { completes: ['where'], notes: ['v-bango'] }),
      miss('*Có số chưa hợp', 'sodan', 'Người đang đứng trước cửa: 110. Hỏi ý kiến: #9110. Mua hàng: 188.', { notes: ['v-bango'] }))),
    sodan: scene('room', 940, sodan, '今後は、知らない番号には出ずに、留守番電話で用件を確かめるようにしてください。海外からの電話を止める無料のサービスもありますが、これは固定電話が対象です。携帯電話の場合は、着信をブロックする設定やアプリをご利用ください。', 'Từ nay với số lạ, bạn đừng bắt máy mà để hộp thư thoại rồi kiểm tra nội dung. Có dịch vụ miễn phí chặn cuộc gọi từ nước ngoài, nhưng chỉ dành cho điện thoại cố định. Với di động thì hãy dùng cài đặt hoặc ứng dụng chặn cuộc gọi.', { narr: 'Tối đó bạn gọi #9110 kể lại mọi chuyện. Bạn chỉ dùng điện thoại di động.', ...ask('Bạn nên làm gì?', [], [
      good('*Bật hộp thư thoại và cài chế độ chặn số lạ trên máy', 'fin', 'これは固定電話が対象: dịch vụ kia chỉ cho máy bàn. Với di động thì chặn bằng cài đặt hoặc app.', { notes: ['v-rusuden'] }),
      miss('*Đăng ký dịch vụ ngừng cuộc gọi quốc tế miễn phí', 'fin', 'Dịch vụ đó dành cho 固定電話 (máy bàn). Bạn chỉ có di động.', { notes: ['v-rusuden'] }),
      miss('*Bắt máy số lạ nhưng không nói gì', 'fin', 'Lời khuyên là 出ずに: không bắt máy.', { notes: ['v-rusuden'] })]) }),
    fin: scene('bank', 725, sato, 'あの後、娘にも叱られちゃった。でもね、「自分はだまされない」って思ってる人ほど危ないんですって。次に変な電話が来たら、切って、まずあなたに相談するわね。', 'Sau hôm đó tôi còn bị con gái mắng. Nhưng nghe nói càng nghĩ "mình không bị lừa đâu" thì càng nguy hiểm. Lần sau có cuộc gọi lạ, tôi sẽ cúp máy rồi hỏi cháu trước.', { narr: 'Điện thoại trong túi bạn rung lên. Số lạ. Bạn để nó rung.', end: true }),
  },
  notes: {
    'v-kataru': vocab('〜をかたる／未納料金', 'Mạo danh ai đó / cước chưa trả. 警察をかたる詐欺 = lừa đảo giả danh cảnh sát.'),
    'v-torishirabe': vocab('取り調べ／逮捕状／共犯', 'Lấy lời khai / lệnh bắt / đồng phạm. Không việc nào trong số này làm qua điện thoại hay mạng xã hội.'),
    'p-kakenaoshi': phrase('いったん切って、こちらからかけ直します', 'Câu tự vệ tốt nhất. Gọi lại bằng số tự tra, không dùng số họ đưa.'),
    'p-gokuhi': phrase('誰にも話さないでください', 'Nghe câu này qua điện thoại từ "cảnh sát" thì gần như chắc chắn là lừa đảo.'),
    'v-ninsho': vocab('認証コード／不在／公式アプリ', 'Mã xác thực / vắng nhà / app chính thức. Không đưa mã cho bất kỳ ai.'),
    'v-fubi': vocab('不備／取り消し', 'Thiếu sót trong hồ sơ / hủy bỏ.'),
    'v-furikomu': vocab('振り込む／引き出す／還付金', 'Chuyển khoản đi / rút tiền / tiền hoàn lại.'),
    'p-shiso': phrase('〜しそうになっている', 'Sắp sửa làm việc gì đó (không hay). Dùng để báo tình huống cấp bách.'),
    'v-mizen': vocab('未然に防ぐ／時間との勝負', 'Chặn trước khi xảy ra / phải chạy đua với thời gian.'),
    'v-bango': vocab('110／#9110／188', 'Khẩn cấp / hỏi ý kiến cảnh sát / tư vấn người tiêu dùng.'),
    'v-rusuden': vocab('留守番電話／固定電話／着信', 'Hộp thư thoại / điện thoại cố định / cuộc gọi đến.'),
    'l-police': { ...life('Cảnh sát không làm những việc này', 'Cảnh sát không gọi từ số quốc tế bắt đầu bằng "+", không liên lạc qua mạng xã hội, không cho xem thẻ hay lấy lời khai qua gọi video, không gửi ảnh lệnh bắt. Số hiển thị có thể là số thật bị giả mạo.', 'https://www.npa.go.jp/bureau/safetylife/sos47/new-topics/241218/02.html'), checkedAt },
    'l-nyukan': { ...life('入管 không đòi tiền qua điện thoại', 'Nhân viên 出入国在留管理庁 và các cục địa phương không bao giờ đòi tiền qua điện thoại hay email. Nghi ngờ thì hỏi cảnh sát hoặc 消費生活センター.', 'https://www.moj.go.jp/isa/publications/others/nyuukokukanri01_00142.html'), checkedAt },
    'l-atm': { ...life('ATM không trả tiền hoàn', 'Không có chuyện nhận tiền hoàn thuế, tiền khám bệnh hay lương hưu bằng cách bấm ATM. Ai bảo thế là lừa đảo.', 'https://www.npa.go.jp/bureau/safetylife/sos47/case/refund/'), checkedAt },
  },
});
