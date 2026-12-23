import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const okami = '旅館の女将', kacho = '佐々木課長', hin = '品質管理部', otoko = '来店客';
export default level({
  id: '43-kuremu', chapter: 9, rate: 1.36, timer: 13, title: 'Khách nổi giận', titleJa: 'クレーム対応',
  intro: 'Công ty bạn vừa giao 40 máy tạo ẩm cho một 旅館. Sáng nay điện thoại đổ chuông, và giọng bên kia không vui chút nào. Hôm nay có hai người tức giận, nhưng không phải cơn giận nào cũng giống nhau.',
  missions: [main('fact', 'Xác nhận đúng sự việc'), main('solve', 'Đưa được cách giải quyết'), side('listen', 'Để khách nói hết'), side('sorry', 'Xin lỗi đúng phạm vi'), side('line', 'Biết đặt giới hạn với カスハラ')],
  places: {
    office: { theme: 'office', width: 2400, props: [prop('desk', 420, '', { id: 'desk', label: 'Bàn của bạn' }), prop('phone', 720, '', { id: 'tel', label: 'Điện thoại' }), prop('board', 1060, '対応中：2件', { w: 260, c: '#c0392b' }), prop('desk', 1400), prop('plant', 1780), prop('door', 2100, '応接室', { id: 'door', label: 'Phòng tiếp khách' })], npcs: [npc(kacho, 'suit', 1580), npc(hin, 'suitF', 1200)] },
    ryokan: { theme: 'corridor', width: 2100, props: [prop('window', 420), prop('door', 780, '松の間', { id: 'matsu', label: 'Phòng bị ướt chiếu' }), prop('machine', 1240, '加湿器', { c: '#5aa7b8', id: 'kiki', label: 'Máy bị rò nước' }), prop('boxes', 1560, '新品', { id: 'spare', label: 'Máy thay thế' }), prop('plant', 1800)], npcs: [npc(okami, 'grandma', 980)] },
    shop: { theme: 'shop', width: 2100, props: [prop('door', 240, '出入口'), prop('shelf', 640, '展示品', { c: '#5b9a74' }), prop('counter', 1240, 'ご相談窓口', { w: 420, c: '#5b9a74' }), prop('poster', 1640, 'カスタマー\nハラスメントに\n対する基本方針', { id: 'policy', label: 'Phương châm của công ty', c: '#c0392b', w: 180 }), prop('plant', 1860)], npcs: [npc(otoko, 'uncle', 960)] },
  },
  signs: { policy: { title: 'Phương châm về カスハラ', ja: 'お客様のご意見には誠実に対応いたします。ただし、暴言、長時間の拘束、過度な要求などがあった場合は、対応をお断りすることがあります。', narr: 'Ý kiến thì nghe. Chửi mắng, giữ người lâu, đòi quá đáng thì có thể từ chối.', notes: ['v-kasuhara'] } },
  start: 'ring',
  scenes: {
    ring: scene('office', 590, okami, 'ちょっと、どうなってるんですか！お宅の加湿器、水が漏れてお部屋が水浸しですよ！昨日からもう三回も電話してるのに、担当者がいないの一点張りで、折り返しの一本もないじゃないですか！', 'Này, chuyện gì thế hả! Máy tạo ẩm của các vị rò nước, phòng lênh láng hết rồi! Từ hôm qua tôi gọi ba lần rồi, lần nào cũng chỉ một câu "phụ trách đi vắng", không ai gọi lại lấy một cuộc!', ask('Câu đầu tiên.', [], [
      good('ご不便をおかけしたうえ、何度もお電話をいただくことになり、大変申し訳ございません。担当のグエンが、責任を持ってお話を伺います。', 'hear', 'Xin lỗi về điều đã chắc chắn: sự bất tiện và việc phải gọi ba lần. Nguyên nhân rò nước thì chưa biết, chưa nhận.', { completes: ['sorry'], notes: ['p-gofuben'] }),
      odd('すべて弊社の責任です。全額弁償いたします。', 'hear', 'Chưa biết nguyên nhân đã nhận hết và hứa đền. Sau này rút lời thì còn tệ hơn.', { notes: ['p-gofuben'] }),
      miss('私は昨日お休みでしたので、存じ上げませんでした。', 'hear', 'Với khách, bạn là công ty. Chuyện ai nghỉ là chuyện nội bộ.', { notes: ['p-gofuben'] }),
      miss('恐れ入りますが、まず型番をお願いできますか。', 'hear', 'Câu hỏi đúng, sai lúc. Người đang giận cần được nghe trước.', { notes: ['p-gofuben'] })])),
    hear: scene('office', 590, okami, '年末で満室なんですよ、うちは。畳も二枚だめになって、お泊まりのお客様には夜中に別の部屋へ移っていただいて、私がどれだけ頭を下げたと思ってるんですか。こういう時のお宅の対応が、一番がっかりなんです。', 'Cuối năm nhà tôi kín phòng. Chiếu hỏng mất hai tấm, khách đang ở phải chuyển phòng giữa đêm, tôi phải cúi đầu xin lỗi bao nhiêu anh/chị biết không. Thất vọng nhất là cách các vị xử lý lúc thế này đấy.', ask('Bà ấy vẫn đang giận. Bạn làm gì?', [], [
      good('夜中にお部屋の移動まで…。お客様にも女将さんにも、大変なご負担をおかけしてしまったのですね。', 'facts', 'Nhắc lại đúng điều họ khổ sở. Người ta dịu lại khi thấy mình được hiểu, chứ không phải khi nghe thêm một câu xin lỗi.', { completes: ['listen'], notes: ['v-keicho'] }),
      odd('はい、はい、はい。', 'facts', 'はい liên tục nghe như giục cho xong.', { notes: ['v-keicho'] }),
      miss('ですが、取扱説明書はお読みになりましたか。', 'facts', 'ですが là đổ thêm dầu. Kể cả lỗi thật sự ở cách dùng thì cũng chưa phải lúc.', { notes: ['v-keicho'] })])),
    facts: scene('office', 590, '', '', '', { narr: 'Giọng bà ấy hạ xuống. Giờ mới tới lúc hỏi.', ...cloze('Mở đầu phần hỏi chi tiết.', '一刻も早く解決したいので、恐れ入りますが、状況を＿＿いただけますでしょうか。', [], [
      good('詳しくお聞かせ', 'detail', 'お聞かせいただく: xin được nghe. Nêu mục đích trước khi hỏi thì không giống tra khảo.', { notes: ['p-okikase'] }),
      miss('詳しくお聞き', 'detail', 'お聞きいただく = nhờ khách nghe. Đảo mất ai nghe ai nói.', { notes: ['p-okikase'] }),
      miss('詳しくご説得', 'detail', '説得 = thuyết phục. Cần 説明 mới đúng nghĩa.', { notes: ['p-okikase'] })]) }),
    detail: scene('office', 590, okami, '四十台のうち、漏れたのは三台です。松の間と竹の間、それと廊下に置いた一台。使い始めたのは二十日で、漏れたのは二十一日の夜。松の間だけは、棚の上に置いていたから、ひどくてね。', 'Trong 40 máy thì ba máy rò. Phòng Matsu, phòng Take, và một máy ngoài hành lang. Bắt đầu dùng ngày 20, rò đêm 21. Riêng phòng Matsu để máy trên kệ nên mới tệ thế.', form('Ghi phiếu tiếp nhận.', [['不具合の台数', '40台中3台/40台中2台/3台すべて', 0], ['発生日', '21日 夜/20日 夜/21日 朝', 0], ['被害', '畳2枚/畳3枚/棚2台', 0], ['設置場所', '1台は棚の上、詳細要確認/3台とも床/3台とも棚の上', 0]], [],
      good('*Phiếu ghi đủ, có cả chi tiết đáng ngờ', 'demand', 'Chi tiết "để trên kệ" lọt giữa câu, nhưng có thể là nguyên nhân. Ghi lại, chưa kết luận.', { completes: ['fact'], notes: ['v-fuguai'] }), miss('*Phiếu ghi sai một chỗ', 'demand', '3 trên 40 máy, đêm 21, hai tấm chiếu; một máy đặt trên kệ, hai máy kia chưa rõ.', { completes: ['fact'], notes: ['v-fuguai'] }))),
    demand: scene('office', 590, okami, 'とにかく、全台返品して、お金を返してください。畳代も、お客様へのお詫びの分も、もちろんお宅で持っていただけるんですよね。今ここで、はっきり返事をしてください。', 'Tóm lại trả hết máy, trả tiền lại cho tôi. Tiền chiếu, tiền xin lỗi khách, đương nhiên bên anh/chị chịu chứ? Trả lời dứt khoát ngay bây giờ đi.', ask('Bạn chưa có quyền quyết.', [], [
      good('お気持ちはごもっともです。私の一存ではお返事できませんので、原因を調べたうえで、本日十七時までに必ず私からご連絡いたします。まず、三台のご使用をお止めいただけますか。', 'report', 'Thừa nhận cảm xúc, nói rõ giới hạn, hẹn giờ và người gọi. Quan trọng nhất: dừng máy để không hỏng thêm.', { notes: ['p-ichizon'] }),
      odd('上司に確認して、後日ご連絡します。', 'report', '後日 với người đã chờ hai ngày là một cái tát nữa. Phải có giờ cụ thể.', { notes: ['p-ichizon'] }),
      miss('はい、全額お返しいたします。', 'report', 'Hứa ngoài quyền hạn. Có tới 37 máy vẫn chạy tốt.', { notes: ['p-ichizon'] })])),
    report: scene('office', 1450, kacho, 'だいぶ大きな声が聞こえてたけど、大丈夫？時間がないから、手短に頼むよ。何が起きて、先方は何を求めていて、こちらは何を約束したのか、順番にね。', 'Tôi nghe tiếng to lắm, ổn không? Không có thời gian, nói ngắn thôi. Chuyện gì xảy ra, bên đó đòi gì, mình đã hứa gì, theo thứ tự nhé.', order('Báo cáo cho sếp.', '納品した加湿器四十台のうち三台が水漏れし、/畳二枚が被害を受けました。/先方は全台返品と弁償をご希望ですが、/まだお約束はしておらず、/十七時までに回答するとお伝えしています', [],
      good('*Đúng trình tự sếp yêu cầu', 'qc', 'Sự việc → yêu cầu → đã hứa gì. Phân biệt rõ điều khách đòi với điều mình đã nhận.', { notes: ['v-ichiji'] }), miss('*Đảo lộn, sếp phải hỏi lại', 'qc', 'Sự việc → thiệt hại → yêu cầu → chưa hứa → hạn trả lời 17 giờ.', { notes: ['v-ichiji'] }))),
    qc: scene('office', 1070, hin, '写真と製造番号から見る限り、二台は部品の初期不良です。同じ製造日の在庫も調べましたが、他には見つかりませんでした。松の間の一台は、不良ではなく、傾いた棚に置かれていたのが原因と考えられます。', 'Theo ảnh và số sê-ri thì hai máy bị lỗi linh kiện từ đầu. Hàng tồn cùng ngày sản xuất cũng đã kiểm tra, không thấy thêm. Máy ở phòng Matsu thì không phải lỗi, có lẽ do đặt trên kệ bị nghiêng.', ask('Vậy phải nói với khách thế nào?', [], [
      good('*Nói thật cả hai nguyên nhân, nhưng bắt đầu từ phần lỗi của mình, và tới tận nơi', 'visit', 'Giấu phần lỗi do kệ thì mai lại rò. Nói phần đó trước thì thành đổ lỗi. Thứ tự là tất cả.', { notes: ['v-shoki'] }),
      odd('*Nhận hết ba máy là lỗi mình cho êm', 'visit', 'Êm hôm nay, nhưng máy mới đặt lên kệ nghiêng sẽ lại rò.', { notes: ['v-shoki'] }),
      miss('*Báo rằng máy gây hỏng chiếu là do khách đặt sai', 'visit', 'Đúng một nửa sự thật, và mất luôn khách hàng.', { notes: ['v-shoki'] })])),
    visit: scene('ryokan', 850, okami, 'わざわざお越しいただいたんですね。電話ではつい、きついことを申しまして。でも、うちもお正月のお客様をお迎えする前に、何としてもきれいにしておきたいんですよ。', 'Anh/chị cất công tới tận đây à. Trên điện thoại tôi lỡ lời nặng quá. Nhưng nhà tôi cũng muốn dọn cho sạch bằng mọi giá trước khi đón khách năm mới.', { narr: '15:30, tại 旅館.', ...ask('Trình bày kết quả kiểm tra.', [], [
      good('三台のうち二台は、弊社の部品の不良でした。誠に申し訳ございません。残る一台は、棚の傾きで水が漏れた可能性がございます。安全のため、置き場所も一緒に確認させていただけますか。', 'spot', 'Nhận phần mình trước, dùng 可能性がございます cho phần của khách, và lấy lý do an toàn thay vì trách.', { notes: ['p-kanosei'] }),
      miss('三台のうち一台は、お客様の置き方が悪かったようです。', 'spot', '悪かった là phán xét. Bà ấy vừa mới dịu xuống.', { notes: ['p-kanosei'] }),
      odd('原因は調査中です。', 'spot', 'Bạn đã biết rồi mà. Nói "đang điều tra" rồi bị phát hiện thì mất lòng tin.', { notes: ['p-kanosei'] })]) }),
    spot: scene('ryokan', 1000, '', '', '', { narr: 'Hôm nay còn bốn việc: xem phòng, đổi máy, thu máy hỏng, bàn tiền chiếu.', ...ask('Bắt tay vào việc nào trước?', [], [
      good('*Rút điện, dừng máy đang rò đã', 'offer', 'Nước gần điện. An toàn trước, chuyện tiền tính sau.', { spot: 'kiki', notes: ['v-anzen'] }),
      odd('*Khui máy mới ra lắp', 'offer', 'Cần làm, nhưng máy cũ vẫn đang cắm điện giữa vũng nước.', { spot: 'spare', notes: ['v-anzen'] }),
      odd('*Vào phòng Matsu chụp ảnh chiếu', 'offer', 'Ảnh rất cần cho bồi thường, nhưng ngắt điện trước.', { spot: 'matsu', notes: ['v-anzen'] })]) }),
    offer: scene('ryokan', 850, okami, 'それで、畳のことなんですけどね。出入りの畳屋さんに聞いたら、二枚で四万円くらいだろうって。年内に直してもらうには、今日中に頼まないと間に合わないそうなんですよ。', 'Còn chuyện chiếu. Tôi hỏi tiệm chiếu quen thì họ bảo hai tấm chừng bốn vạn. Muốn xong trong năm nay thì phải đặt ngay hôm nay mới kịp.', { narr: 'Sếp đã cho phép: đổi 2 máy lỗi, trả tiền sửa chiếu theo hóa đơn, tối đa 50.000 yên.', ...ask('Đề nghị của bạn?', [], [
      good('畳の修理代は、領収書の金額どおり弊社で負担いたします。どうぞ今日のうちにご手配ください。不良の二台は、今この場で新品と交換いたします。', 'thanks', 'Trong quyền hạn, theo chi phí thực, giải quyết đúng cái hạn làm bà ấy lo. Tiền theo hóa đơn thì cả hai bên đều minh bạch.', { completes: ['solve'], notes: ['p-futan'] }),
      odd('では、五万円お渡ししますので、これで終わりにしてください。', 'thanks', 'これで終わりに nghe như mua sự im lặng. Và phải theo chi phí thực tế.', { completes: ['solve'], notes: ['p-futan'] }),
      miss('一台は棚が原因ですので、畳代は半分だけお支払いします。', 'thanks', 'Có thể có lý, nhưng sếp đã duyệt trả đủ. Mặc cả bốn vạn để mất hợp đồng 40 máy?', { completes: ['solve'], notes: ['p-futan'] })]) }),
    thanks: scene('ryokan', 850, okami, '早く動いていただいて助かりました。正直、もう二度とお宅とは取引しないつもりだったんですけどね。残りの三十七台は、そのまま使わせていただきます。', 'Anh/chị xử lý nhanh, đỡ cho tôi quá. Thú thật tôi đã định không bao giờ mua bên anh/chị nữa. 37 máy còn lại tôi xin dùng tiếp.', { next: 'second' }),
    second: scene('shop', 1090, otoko, 'おい、いつまで待たせるんだよ。開けて使ったって返品くらいできるだろうが。お前じゃ話にならん。日本語も怪しいくせに。土下座しろ、土下座。ほら、動画撮ってネットに上げてやるからな。', 'Này, bắt đợi tới bao giờ. Khui ra dùng rồi thì trả hàng cũng được chứ gì. Nói với mày không ra chuyện. Tiếng Nhật còn không sõi. Quỳ xuống đi, quỳ. Đây, tao quay lại tung lên mạng cho.', { narr: 'Hôm sau, tại quầy tư vấn. Ông này đã đứng đây một tiếng rưỡi. Theo quy định, hàng đã dùng không được trả.', ...ask('Đây có còn là khiếu nại thông thường?', [], [
      good('*Không. Lời xúc phạm, đòi quỳ, quay phim dọa dẫm đã vượt mức chấp nhận được, dù có mua hàng thật', 'limit', 'Xét cả nội dung đòi hỏi lẫn cách đòi. Bà chủ 旅館 giận dữ nhưng đòi điều chính đáng; ông này thì khác hẳn.', { notes: ['v-kasuhara'] }),
      miss('*Vẫn là khách, khách luôn đúng, phải chịu', 'limit', 'Luật mới buộc công ty bảo vệ nhân viên trước đúng những việc này.', { notes: ['v-kasuhara'] }),
      miss('*Cứ ai lớn tiếng thì đều là カスハラ', 'limit', 'Lớn tiếng một chút vì bức xúc chính đáng thì chưa chắc. Phải xét cả nội dung, mức độ và cách thức.', { notes: ['v-kasuhara'] })]) }),
    limit: scene('shop', 1090, '', '', '', ask('Nói gì với ông ta?', [], [
      good('ご要望は承りましたが、ご使用後の返品はお受けできません。また、土下座や撮影には応じかねます。これ以上続くようでしたら、対応を終了させていただきます。', 'swap', 'Bình tĩnh, nêu từng điều không làm được, rồi cảnh báo trước khi dừng. 〜かねます = không thể, rất cứng mà vẫn lịch sự.', { completes: ['line'], notes: ['p-kanemasu'] }),
      odd('申し訳ございません、申し訳ございません。', 'swap', 'Xin lỗi mãi mà không nói giới hạn thì ông ta càng lấn tới.', { notes: ['p-kanemasu'] }),
      miss('うるさいですね。警察を呼びますよ。', 'swap', 'Gọi cảnh sát có thể là bước cuối, nhưng đừng cãi tay đôi, nhất là khi đang bị quay.', { notes: ['p-kanemasu'] })])),
    swap: scene('shop', 1090, otoko, 'なんだその言い方は。お前の名前、覚えたからな。会社の前で待っててやるよ。上のやつを出せ、上のやつを。出てくるまで、俺はここを一歩も動かないぞ。', 'Ăn nói kiểu gì đấy. Tao nhớ tên mày rồi. Tao sẽ đợi trước công ty mày. Gọi cấp trên ra đây. Chưa ra thì tao không nhúc nhích một bước.', ask('Bạn đang ở một mình tại quầy.', [], [
      good('*Lùi ra khoảng cách an toàn, gọi 課長 tới thay, không đối mặt một mình nữa', 'calm', 'Đe dọa đợi ngoài cổng là mức nguy hiểm. Đổi người, đủ hai người trở lên, và sẵn sàng báo 110.', { notes: ['p-kawaru'] }),
      miss('*Theo ông ta ra bãi đỗ xe nói chuyện cho vắng', 'calm', 'Tuyệt đối không ra chỗ vắng một mình.', { notes: ['p-kawaru'] }),
      odd('*Cố tự mình giải quyết để khỏi phiền sếp', 'calm', 'Đây không phải chuyện năng lực cá nhân. Tổ chức phải đứng ra.', { notes: ['p-kawaru'] })])),
    calm: scene('shop', 1090, kacho, 'ここからは私が代わります。お客様、先ほどからのご発言はすべて記録しております。お引き取りをお願いしておりますが、応じていただけない場合は、警察に連絡いたします。', 'Từ đây để tôi thay. Thưa quý khách, những lời quý khách nói nãy giờ chúng tôi đều đã ghi lại. Chúng tôi đang mời quý khách ra về; nếu không hợp tác, chúng tôi sẽ báo cảnh sát.', { narr: 'Ông ta lầm bầm rồi bỏ đi.', ...ask('お引き取りをお願いしております nghĩa là?', [], [
      good('*Mời ông rời khỏi đây', 'log', 'お引き取りください = xin mời về. Lịch sự ở vỏ, dứt khoát ở ruột. Mời về mà không về thì có thể thành tội không chịu rời đi.', { notes: ['p-ohikitori'] }),
      miss('*Chúng tôi sẽ nhận lại món hàng', 'log', '引き取る cũng có nghĩa là nhận lại hàng, nhưng お引き取り + お願い với người thì là mời về.', { notes: ['p-ohikitori'] }),
      miss('*Mời ông vào phòng tiếp khách', 'log', 'Đó là お通しします.', { notes: ['p-ohikitori'] })]) }),
    log: scene('office', 1450, kacho, 'お疲れさま。怖かっただろう。今日のことは、君の対応が悪かったわけじゃないからね。忘れないうちに記録を残して、つらかったら相談窓口も遠慮なく使って。会社にはその義務があるんだから。', 'Vất vả rồi. Chắc sợ lắm nhỉ. Chuyện hôm nay không phải do em xử lý kém đâu. Ghi lại khi còn nhớ, thấy nặng nề thì cứ dùng quầy tư vấn, đừng ngại. Công ty có nghĩa vụ đó mà.', ask('Viết biên bản thế nào?', [], [
      good('*Giờ giấc, nguyên văn lời ông ta, việc đã làm, ai có mặt; để riêng cảm nhận của mình', 'fin', 'Nguyên văn có sức nặng hơn "ông ta rất quá đáng". Tách sự thật và cảm nhận thì sau này dùng được.', { notes: ['l-kasuhara'] }),
      odd('*Viết ngắn: "Khách phàn nàn, đã xử lý xong"', 'fin', 'Lần sau ông ta quay lại, không ai biết đã có chuyện gì.', { notes: ['l-kasuhara'] }),
      miss('*Không ghi, vì ghi ra thì xấu hổ', 'fin', 'Người đáng xấu hổ không phải bạn.', { notes: ['l-kasuhara'] })])),
    fin: scene('office', 590, okami, 'あけましておめでとうございます。おかげさまで、お正月は満室でした。それでね、別館の分も、あと二十台お願いしようかと思って。', 'Chúc mừng năm mới. Nhờ anh/chị mà dịp Tết nhà tôi kín phòng. Này, tôi định đặt thêm 20 máy nữa cho khu nhà phụ.', { narr: 'Chiếc điện thoại từng hét vào tai bạn, giờ đang cười.', end: true }),
  },
  notes: {
    'p-gofuben': phrase('ご不便をおかけし、申し訳ございません', 'Xin lỗi có giới hạn: xin lỗi về sự bất tiện, chưa nhận nguyên nhân.'),
    'v-keicho': vocab('傾聴', 'Lắng nghe: không cắt lời, nhắc lại đúng điều người ta khổ sở.'),
    'p-okikase': phrase('詳しくお聞かせいただけますでしょうか', 'Xin được nghe chi tiết. Nói mục đích trước rồi mới hỏi.'),
    'v-fuguai': vocab('不具合／水漏れ', 'Trục trặc / rò nước. 不具合 nhẹ hơn 故障, chưa nói lỗi do ai.'),
    'p-ichizon': phrase('私の一存ではお返事できませんので', 'Tôi không thể tự ý quyết. Luôn kèm giờ sẽ trả lời.'),
    'v-ichiji': vocab('一次報告', 'Báo cáo ban đầu: sự việc, yêu cầu của khách, điều đã hứa.'),
    'v-shoki': vocab('初期不良／製造番号', 'Lỗi có từ khi xuất xưởng / số sê-ri.'),
    'p-kanosei': phrase('〜の可能性がございます', 'Nêu nguyên nhân phía khách mà không quy lỗi.'),
    'v-anzen': vocab('安全確保', 'Bảo đảm an toàn: luôn đi trước chuyện nguyên nhân và tiền.'),
    'p-futan': phrase('領収書の金額どおり、弊社で負担いたします', 'Bên tôi chịu, đúng số tiền trên hóa đơn.'),
    'v-kasuhara': vocab('カスハラ（カスタマーハラスメント）', 'Khách quấy rối: lời nói, đòi hỏi vượt mức xã hội chấp nhận, làm hại môi trường làm việc. Khiếu nại chính đáng thì không phải.'),
    'p-kanemasu': phrase('応じかねます', 'Không thể đáp ứng. Động từ thể ます bỏ ます + かねます: từ chối lịch sự nhưng dứt khoát.'),
    'p-kawaru': phrase('担当を代わらせていただきます', 'Xin đổi người tiếp. Một mình gặp khách đe dọa thì đổi người, tăng người.'),
    'p-ohikitori': phrase('お引き取りください', 'Xin mời về. Khác với 商品を引き取る = nhận lại hàng.'),
    'l-kasuhara': { ...life('Công ty phải chống カスハラ', 'Từ 1/10/2026, mọi chủ sử dụng lao động có nghĩa vụ phòng chống カスハラ: có phương châm, nơi tư vấn, xử lý nhanh. Không được đối xử bất lợi với người đã nhờ tư vấn.', 'https://www.mhlw.go.jp/stf/web_magazine/closeup/63.html'), checkedAt: '2026-12-23' },
  },
});
