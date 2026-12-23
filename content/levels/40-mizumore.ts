import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const takagi = '高木さん', kanri = '管理会社', gyosha = '水道業者', shitei = '指定業者', hoken = '保険会社';
const checkedAt = '2026-12-23';
export default level({
  id: '40-mizumore', chapter: 8, rate: 1.33, timer: 14, title: 'Nước nhỏ từ trần nhà', titleJa: '上の階からの水漏れ',
  intro: '22:40, bạn đang ở phòng 205 của căn hộ mới thuê thì nghe tiếng tí tách. Nước nhỏ xuống từ chỗ đèn trần, trúng laptop và chăn. Phòng ngay phía trên là 305, nhà anh Takagi.',
  missions: [main('stop', 'Cầm được nước và báo đúng nơi'), main('claim', 'Được bồi thường đúng cách'), side('photo', 'Lưu lại bằng chứng'), side('rip', 'Chặn vụ chém giá'), side('neighbor', 'Giữ hòa khí với hàng xóm')],
  places: {
    room: { theme: 'room', width: 2100, props: [prop('window', 400, 'night'), prop('bed', 760, ''), prop('water', 1050, ''), prop('desk', 1330, 'PC'), prop('phone', 1590, '', { id: 'phone', label: 'Điện thoại' }), prop('door', 1850, '玄関', { id: 'door', label: 'Cửa ra vào' })] },
    hall: { theme: 'corridor', width: 2000, props: [prop('stairs', 340), prop('door', 820, '305', { id: 'd305', label: 'Phòng 305' }), prop('poster', 1180, '水のトラブル\n980円〜\n即対応！', { id: 'ad', label: 'Tờ quảng cáo thợ nước', c: '#d9a13b', w: 160 }), prop('door', 1560, '306')], npcs: [npc(takagi, 'uncle', 640)] },
    up: { theme: 'room', width: 2100, props: [prop('door', 360, '玄関'), prop('machine', 1500, '洗濯機', { c: '#cfd8dc', id: 'sentaku', label: 'Máy giặt' }), prop('water', 1260, ''), prop('mirror', 1760, '')], npcs: [npc(takagi, 'uncle', 700), npc(gyosha, 'courier', 940), npc(shitei, 'rescue', 1120)] },
    day: { theme: 'room', width: 2000, props: [prop('window', 420), prop('sofa', 780, ''), prop('phone', 1240), prop('boxes', 1500, '濡れた物', { id: 'wet', label: 'Đồ bị ướt' })], npcs: [npc(takagi, 'uncle', 1010)] },
  },
  signs: { ad: { title: 'Tờ quảng cáo dán ở hành lang', ja: '水のトラブル　980円〜！！\n24時間・最短十分で到着\n※作業料・部品代・出張費は別途', narr: 'Chữ 〜 và dòng chữ nhỏ cuối cùng mới là giá thật.', notes: ['v-betto'] } },
  start: 'drip',
  scenes: {
    drip: scene('room', 900, '', '', '', { narr: 'Nước chảy dọc theo dây đèn trần. Đèn chớp chớp.', ...ask('Làm gì trước tiên?', [], [
      good('*Không chạm vào đèn, ngắt cầu dao mạch đó, dời laptop rồi đặt xô hứng', 'photo', 'Nước gặp điện có thể gây giật hoặc cháy. Người trước, đồ sau.', { notes: ['v-kanden'] }),
      miss('*Trèo lên tháo đèn ra để nước chảy cho dễ', 'photo', 'Tay ướt chạm vào đèn đang có điện là nguy hiểm nhất.', { notes: ['v-kanden'] }),
      odd('*Lau khô sàn trước đã', 'photo', 'Nước vẫn chảy thì lau mãi không hết, và đèn vẫn đang có điện.', { notes: ['v-kanden'] })]) }),
    photo: scene('room', 1190, '', '', '', { narr: 'Đã ngắt điện. Bạn cầm đèn pin điện thoại.', ...ask('Trước khi dọn, bạn lưu lại gì?', [], [
      good('*Quay video chỗ nước chảy, chụp trần nhà và từng món đồ ướt, ghi giờ', 'go', 'Lát nữa nước ngừng là không ai thấy nữa. Video cho thấy nước đang chảy là bằng chứng mạnh nhất.', { completes: ['photo'], notes: ['p-photo'] }),
      odd('*Chụp một tấm cái xô', 'go', 'Cái xô không cho biết nước từ đâu, trúng cái gì.', { notes: ['p-photo'] }),
      miss('*Vứt luôn cái chăn ướt cho gọn', 'go', 'Vứt đi rồi thì không chứng minh được thiệt hại.', { notes: ['p-photo'] })]) }),
    go: scene('room', 1700, '', '', '', walk('Lên tầng ba gọi phòng 305.', { door: 'hall' }, { blocked: { phone: 'Lên nhờ tầng trên khóa nước trước đã, một phút cũng quý.' } })),
    hall: scene('hall', 460, '', '', '', { narr: 'Tầng ba. Phòng 305 còn sáng đèn.', ...walk('Bấm chuông phòng 305.', { d305: 'takagi1' }) }),
    takagi1: scene('hall', 510, takagi, 'こんな時間に何ですか。…水？いや、うちは今、水なんか使ってませんよ。風呂もとっくに出たし、洗濯機は回してるけど、床だって濡れてないし。うちじゃなくて、建物の配管が古いんじゃないですか。', 'Giờ này có chuyện gì? ...Nước à? Không, nhà tôi giờ có dùng nước đâu. Tắm cũng xong lâu rồi, máy giặt thì đang chạy nhưng sàn có ướt đâu. Không phải nhà tôi, chắc ống nước tòa nhà cũ quá thôi?', ask('Chọn cách nói để anh ấy chịu kiểm tra ngay.', [], [
      good('夜分にすみません。原因はまだ分かりませんが、下で水が止まらないので、洗濯機を止めて、元栓を閉めていただけませんか。', 'takagi2', 'Không đổ lỗi, chỉ nhờ hai việc cụ thể. Anh ấy vừa lỡ nói máy giặt đang chạy.', { notes: ['p-yabun', 'v-motosen'] }),
      miss('お宅の洗濯機のせいです。弁償してください。', 'takagi2', 'Chưa biết nguyên nhân mà đã buộc tội thì họ sẽ lo cãi, không lo khóa nước.', { notes: ['p-yabun', 'v-motosen'] }),
      odd('そうですか。失礼しました。', 'takagi2', 'Bạn vừa quay về với cái trần vẫn đang chảy.', { notes: ['p-yabun', 'v-motosen'] })])),
    takagi2: scene('hall', 510, takagi, '分かりました、止めてみます。…あれ、洗濯機の裏、びしょびしょだ。うわ、すみません、とりあえず元栓は閉めました。冷蔵庫に貼ってあるチラシの業者、すぐ来るみたいなんで、呼んじゃいますね。', 'Được rồi, để tôi tắt thử. ...Ơ, phía sau máy giặt ướt sũng. Ôi, xin lỗi, tạm thời tôi khóa van tổng rồi. Có thợ trên tờ rơi dán ở tủ lạnh, hình như tới ngay được, để tôi gọi nhé.', { narr: 'Nước ở phòng bạn bắt đầu chậm lại.', ...ask('Bạn đáp thế nào?', [], [
      good('水は止まりましたし、先に管理会社へ連絡しませんか。勝手に頼むと、費用でもめるかもしれません。', 'call', 'Đã khóa van thì hết gấp. Nhà thuê thì báo 管理会社 trước, họ có thợ quen và biết ai trả tiền.', { notes: ['v-kanri'] }),
      miss('そうですね、早いほうがいいので、お願いします。', 'call', 'Quảng cáo 980 yên rồi đòi vài trăm nghìn yên là vụ việc có thật và rất nhiều.', { notes: ['v-kanri'] }),
      odd('お任せします。私は部屋に戻ります。', 'call', 'Bạn cũng là người bị thiệt hại, cần biết ai sửa và ghi nhận gì.', { notes: ['v-kanri'] })]) }),
    call: scene('room', 1455, kanri, 'はい、管理会社の夜間受付です。水漏れでございますね。お部屋番号と、どこから、いつごろから漏れているか、それと、今も水が出ているかどうかを教えていただけますか。', 'Vâng, tổng đài đêm của công ty quản lý đây. Bị rò nước ạ? Xin cho biết số phòng, rò từ đâu, từ khoảng mấy giờ, và hiện nước còn chảy không.', order('Báo gọn đủ ý.', '205号室のグエンです。/22時40分ごろから、/天井の照明のところから/水が漏れてきました。/上の階の元栓を閉めて、/今はほぼ止まっています', [],
      good('*Đủ cả bốn điều họ hỏi', 'call2', 'Phòng, giờ, chỗ, tình trạng hiện tại.', { completes: ['stop'], notes: ['p-more'] }),
      miss('*Phải nói lại', 'call2', 'Tên phòng → giờ → chỗ rò → nước chảy → đã khóa van → giờ gần ngừng.', { completes: ['stop'], notes: ['p-more'] }))),
    call2: scene('room', 1455, kanri, '指定の業者を手配しますが、到着は零時半ごろになります。お急ぎでご自身で業者を呼ばれた場合、その費用は、原則としてこちらではお支払いできません。照明のブレーカーは、業者が確認するまで、上げないようにしてください。', 'Chúng tôi sẽ điều thợ được chỉ định, nhưng khoảng 0 giờ 30 mới tới. Nếu quý khách vội mà tự gọi thợ thì về nguyên tắc bên này không trả chi phí đó. Cầu dao đèn xin đừng bật lên cho tới khi thợ kiểm tra xong.', form('Ghi lại để báo anh Takagi.', [
      ['指定業者の到着', '零時半ごろ/二十二時半ごろ/一時半ごろ', 0], ['自分で業者を呼ぶと', '費用は原則、自己負担/後で全額戻る/管理会社が半分払う', 0], ['照明のブレーカー', '業者の確認まで上げない/水が止まったら上げる', 0]], [],
      good('*Ghi đúng', 'rip', '原則として = về nguyên tắc. Vậy tự gọi thợ là tự trả.', { notes: ['v-shitei'] }),
      miss('*Nhầm', 'rip', '零時半 = 0:30. Tự gọi thợ thì tự trả. Cầu dao chờ thợ kiểm tra.', { notes: ['v-shitei'] }))),
    rip: scene('up', 550, gyosha, '床下まで水が回ってますね。放っておくと、下の階の天井が落ちますよ。配管を全部交換して二十八万円ですが、今決めていただければ二十二万円にします。もう部品も開けちゃいましたから、キャンセル料は五万円です。', 'Nước ngấm xuống dưới sàn rồi. Để vậy là trần tầng dưới sập đấy. Thay toàn bộ ống là 280.000 yên, quyết ngay thì tôi để 220.000. Linh kiện cũng mở rồi, nên hủy thì phí là 50.000 yên.', { narr: '23:20. Bạn lên báo tin thì thợ theo tờ rơi đã đứng trong nhà anh Takagi: anh ấy lỡ gọi từ trước. Anh Takagi tái mặt.', ...ask('Bạn giúp anh Takagi nói gì?', [], [
      good('水は止まっているので、急ぎません。今日は作業を頼みません。管理会社の業者に見てもらいます。', 'rip2', 'Gỡ đúng chỗ họ đang ép: sự gấp gáp. Van đã khóa thì không có gì sập trong một tiếng nữa.', { notes: ['v-aori'] }),
      odd('二十二万円は高いので、十五万円になりませんか。', 'rip2', 'Mặc cả là đã nhận sẽ làm, mà nguyên nhân còn chưa ai xác định.', { notes: ['v-aori'] }),
      miss('天井が落ちたら困ります。高木さん、早く頼んでください。', 'rip2', 'Đây đúng là phản ứng họ muốn có.', { notes: ['v-aori'] })]) }),
    rip2: scene('up', 550, gyosha, 'じゃあ、キャンセル料の五万円だけ、今ここで払ってもらえますか。現金がなければ、コンビニまで一緒に行きますよ。電話でちゃんと説明しましたよね、来たら料金がかかるって。', 'Vậy trả ngay tại đây 50.000 yên phí hủy thôi. Không có tiền mặt thì tôi đi cùng ra cửa hàng tiện lợi. Qua điện thoại tôi nói rõ rồi mà, đã tới là mất phí.', { narr: 'Anh Takagi lắc đầu: qua điện thoại họ chỉ nói "980 yên". Chưa ký gì cả.', ...cloze('Chặn lại một cách lịch sự nhưng chắc chắn.', '広告と違う金額なので、この場では払いません。＿＿のある請求書をください。消費生活センターに確認します。', [], [
      good('内訳', 'shitei1', '内訳 = chi tiết từng khoản. Không trả ngay tại chỗ, xin giấy, rồi hỏi 188.', { completes: ['rip'], notes: ['l-suido'] }),
      miss('値引き', 'shitei1', '値引き = giảm giá. Bạn cần biết từng khoản là gì đã.', { notes: ['l-suido'] }),
      miss('保証人', 'shitei1', '保証人 = người bảo lãnh, không liên quan tới hóa đơn.', { notes: ['l-suido'] }),
      miss('領収印', 'shitei1', '領収印 là dấu đã nhận tiền. Xin cái này nghĩa là bạn đã trả.', { notes: ['l-suido'] })]) }),
    shitei1: scene('up', 550, shitei, '見たところ、床下の配管は古いですが、漏れはありません。原因は、洗濯機の給水ホースですね。接続部分の締め方が緩くて、回すたびに少しずつ漏れて、床の隙間から下へ落ちたんでしょう。ホースを付け直せば直ります。', 'Theo tôi xem thì ống dưới sàn cũ thật nhưng không rò. Nguyên nhân là ống cấp nước của máy giặt. Chỗ nối siết lỏng, mỗi lần chạy lại rỉ một ít rồi theo khe sàn chảy xuống dưới. Lắp lại ống là xong.', { narr: '0:35. Người thợ kia đã bỏ về, tay không.', ...ask('Vậy ai chịu trách nhiệm chính?', [], [
      good('*Anh Takagi, vì lỗi ở chỗ lắp máy giặt của anh ấy', 'morning', '配管は古いですが、漏れはありません: ống tòa nhà vô can. Nếu do ống tòa nhà thì mới là phía chủ nhà.', { notes: ['v-genin'] }),
      miss('*Chủ nhà, vì ống nước đã cũ', 'morning', 'Cũ nhưng không rò. Thợ nói rõ là do 給水ホース.', { notes: ['v-genin'] }),
      miss('*Không ai cả, vì là tai nạn', 'morning', 'Có nguyên nhân cụ thể: ống nối lỏng ở nhà anh Takagi.', { notes: ['v-genin'] })]) }),
    morning: scene('day', 865, takagi, '昨日は、本当に申し訳ありませんでした。これ、少ないですけど三万円です。これで何とか、ということにしていただけないでしょうか。保険とか、難しいことはよく分からなくて。大ごとにはしたくないんです。', 'Hôm qua thật sự xin lỗi. Đây, ít thôi nhưng là 30.000 yên. Mong anh/chị coi như xong được không? Bảo hiểm với mấy chuyện phức tạp tôi không rành. Tôi không muốn làm to chuyện.', { narr: 'Sáng hôm sau, anh Takagi xuống với hộp bánh. Laptop của bạn không lên nguồn.', ...ask('Bạn đáp thế nào?', [], [
      good('お気持ちはありがたいです。ただ、金額はまだ分かりませんので、火災保険に「個人賠償責任」の特約が付いていないか、見ていただけませんか。', 'list', 'Giữ thể diện cho anh ấy mà vẫn không chốt. Nhiều người có sẵn điều khoản này mà không biết, và nó trả thay anh ấy.', { completes: ['neighbor'], notes: ['v-kojin', 'p-okimochi'] }),
      miss('三万円では足りません。パソコン代、二十万円払ってください。', 'list', 'Có thể bạn đúng là thiệt hại hơn, nhưng đòi một con số chưa có căn cứ thì chỉ thêm căng.', { notes: ['v-kojin', 'p-okimochi'] }),
      odd('分かりました。三万円で終わりにしましょう。', 'list', 'Laptop còn chưa biết sửa được không. Nhận rồi khó nói lại.', { notes: ['v-kojin', 'p-okimochi'] })]) }),
    list: scene('day', 1105, hoken, '高木様の個人賠償責任保険で、お話を伺います。濡れた物の品名、買った時期と金額、それと状態が分かる一覧をお送りください。なお、賠償は新品の値段ではなく、原則として、使った年数を差し引いた今の価値、つまり時価での計算になります。', 'Tôi phụ trách bảo hiểm trách nhiệm cá nhân của anh Takagi. Xin gửi danh sách đồ bị ướt: tên, thời gian và giá mua, tình trạng. Lưu ý, bồi thường không theo giá đồ mới mà về nguyên tắc tính theo giá trị hiện tại đã trừ số năm sử dụng, tức là giá thời điểm.', { narr: 'Laptop mua 150.000 yên bốn năm trước, giờ không lên nguồn. Chăn mua 12.000 yên năm ngoái, giặt là dùng lại được.', ...form('Lập danh sách trung thực.', [
      ['パソコン', '四年前に15万円で購入・電源が入らない/昨年15万円で購入・電源が入らない/四年前に20万円で購入・画面が割れた', 0], ['布団', 'クリーニング代を請求/新品の代金を請求/もう捨てたと書く', 0], ['賠償される金額', '15万円より低くなる見込み/必ず15万円/15万円に慰謝料を足した額', 0]], [],
      good('*Rõ ràng, trung thực', 'own', '時価 = giá trị hiện tại. Khai trung thực thì xử lý nhanh, khai khống là gian lận.', { notes: ['v-jika'] }),
      miss('*Có dòng không đúng', 'own', 'Laptop bốn năm trước, 150.000 yên. Chăn giặt được thì xin tiền giặt. 時価 thấp hơn giá mua.', { notes: ['v-jika'] })) }),
    own: scene('day', 1105, hoken, 'お客様ご自身の家財保険にも、水濡れの補償が付いております。こちらは同じ品を新しく買う金額でのお支払いですが、自己負担が一万円ございます。ただし、同じ損害について、相手の方の保険と両方から重ねて受け取ることはできません。', 'Bảo hiểm tài sản trong nhà của chính anh/chị cũng có bồi thường do nước. Bên này trả theo giá mua mới món tương đương, nhưng có phần tự chịu 10.000 yên. Tuy nhiên với cùng một thiệt hại thì không nhận chồng từ cả bảo hiểm của phía bên kia được.', { narr: 'Buổi chiều, bạn gọi hãng bảo hiểm của mình.', ...ask('Bạn nên làm gì tiếp?', [], [
      good('相手の保険が出す金額が分かってから、どちらを使うか決めてもよろしいでしょうか。', 'ceiling', 'So hai con số rồi mới chọn: bên kia theo 時価, bên mình theo giá mới nhưng trừ 10.000 yên. Mỗi hợp đồng một khác.', { notes: ['l-kazai', 'v-jikofutan'] }),
      miss('では、両方に全額を請求して、多めに受け取ります。', 'ceiling', '重ねて受け取ることはできません: không nhận hai lần cho cùng một thiệt hại.', { notes: ['l-kazai', 'v-jikofutan'] }),
      odd('面倒なので、自分の保険は使いません。', 'ceiling', 'Có thể bạn đang bỏ qua phần có lợi hơn. Hỏi con số chưa mất gì.', { notes: ['l-kazai', 'v-jikofutan'] })]) }),
    ceiling: scene('day', 1105, kanri, '天井の張り替えは、来週の火曜から三日間を予定しております。その間、寝室はお使いになれません。お荷物は、リビングのほうへ動かしておいていただけますか。工事の費用は、もちろんご負担いただきません。ほかに、何かご要望はございますか。', 'Việc thay trần dự kiến ba ngày từ thứ Ba tuần sau. Trong thời gian đó không dùng được phòng ngủ. Anh/chị chuyển giúp đồ sang phòng khách được không ạ? Chi phí thi công đương nhiên anh/chị không phải trả. Còn yêu cầu gì khác không ạ?', { narr: 'Từ hôm rò nước tới lúc sửa xong, phòng ngủ bỏ không gần hai tuần.', ...ask('Bạn đề nghị thế nào?', [], [
      good('承知しました。寝室が使えない期間について、家賃の減額をご相談できますでしょうか。', 'money', 'Không do lỗi mình mà một phần nhà không dùng được thì tiền nhà được giảm theo phần đó (民法611条). Mức bao nhiêu thì thương lượng.', { notes: ['p-gengaku'] }),
      miss('では、今月の家賃は払いません。', 'money', 'Tự ý không trả là bạn thành người chậm tiền nhà. Phải thỏa thuận trước.', { notes: ['p-gengaku'] }),
      odd('特にありません。よろしくお願いします。', 'money', 'Họ đã hỏi mà bạn bỏ qua. Không ai nhắc hộ bạn chuyện này đâu.', { notes: ['p-gengaku'] })]) }),
    money: scene('day', 865, takagi, '保険の件、教えてもらって助かりました。家族の自動車保険に付いていて、こちらの負担はほとんどなしで済みそうです。それで、保険会社から示談書が届くと思うんですが、内容を見てもらって、問題なければサインをお願いできますか。', 'Chuyện bảo hiểm được anh/chị chỉ cho, may quá. Hóa ra có kèm trong bảo hiểm ô tô của người nhà, bên tôi gần như không phải trả gì. Chắc bên bảo hiểm sẽ gửi giấy thỏa thuận, anh/chị xem nội dung, nếu ổn thì ký giúp tôi được không?', { narr: 'Hai tuần sau.', ...ask('Trước khi ký, cần xem gì?', [], [
      good('*Đủ các món, số tiền, ngày trả, và câu "không đòi thêm gì nữa"', 'fin', 'Câu 今後一切請求しない có nghĩa là hết. Thiếu món nào thì nói trước khi ký.', { completes: ['claim'], notes: ['v-seisan'] }),
      miss('*Chỉ cần xem số tiền rồi ký ngay cho anh ấy yên tâm', 'fin', 'Nếu thiếu món nào thì ký rồi rất khó bổ sung.', { completes: ['claim'], notes: ['v-seisan'] }),
      miss('*Không ký giấy tờ gì, đòi nhận tiền mặt', 'fin', 'Bảo hiểm cần giấy này mới trả tiền.', { completes: ['claim'], notes: ['v-seisan'] })]) }),
    fin: scene('hall', 510, takagi, 'あの夜、怒鳴られると思ってドアを開けたんですよ。でも、最初に「原因はまだ分かりませんが」って言ってくれたでしょう。あれで、ちゃんと話せる人だなって。今度、よかったら食事でもどうですか。', 'Đêm đó tôi mở cửa mà nghĩ sẽ bị quát. Nhưng câu đầu tiên anh/chị nói là "chưa biết nguyên nhân". Nghe vậy tôi nghĩ, người này nói chuyện được. Hôm nào mình đi ăn nhé?', { narr: 'Tờ quảng cáo 980 yên ở hành lang đã bị ai đó gỡ mất. Thay vào đó là số tổng đài đêm của 管理会社.', end: true }),
  },
  notes: {
    'v-kanden': vocab('感電／ブレーカー', 'Điện giật / cầu dao. Nước rò gần đèn thì ngắt cầu dao trước.'),
    'p-photo': phrase('片付ける前に、写真と動画を撮る', 'Chụp chỗ rò, trần nhà, từng món ướt; ghi giờ; chưa vứt gì.'),
    'p-yabun': phrase('夜分にすみません。原因はまだ分かりませんが…', 'Mở lời ban đêm mà không buộc tội.'),
    'v-motosen': vocab('元栓／給水ホース', 'Van nước tổng / ống cấp nước.'),
    'v-betto': vocab('別途／〜円〜／出張費', 'Tính riêng / từ ... yên trở lên / phí tới nơi.'),
    'v-kanri': vocab('管理会社／夜間受付／もめる', 'Công ty quản lý / tổng đài đêm / cãi cọ, tranh chấp.'),
    'p-more': phrase('〜ごろから、〜のところから水が漏れてきました', 'Báo rò nước: từ mấy giờ, từ chỗ nào, giờ còn chảy không.'),
    'v-shitei': vocab('指定業者／原則として／自己負担', 'Thợ được chỉ định / về nguyên tắc / tự trả.'),
    'v-aori': vocab('放っておくと／今決めていただければ', 'Nếu để mặc thì... / nếu quyết ngay. Hai câu thường dùng để giục.'),
    'v-genin': vocab('原因／配管／接続部分', 'Nguyên nhân / đường ống / chỗ nối. Nguyên nhân quyết định ai trả tiền.'),
    'v-kojin': vocab('個人賠償責任保険', 'Bảo hiểm trả thay khi mình lỡ gây thiệt hại cho người khác. Hay đi kèm bảo hiểm nhà, xe, thẻ.'),
    'p-okimochi': phrase('お気持ちはありがたいです。ただ…', 'Ghi nhận thiện ý rồi mới nêu ý mình.'),
    'v-jika': vocab('時価／新品／慰謝料', 'Giá trị hiện tại / đồ mới / tiền bồi thường tinh thần.'),
    'v-jikofutan': vocab('家財保険／水濡れ／重ねて受け取る', 'Bảo hiểm tài sản trong nhà / hư hại do nước / nhận chồng hai nơi.'),
    'p-gengaku': phrase('家賃の減額をご相談できますでしょうか', 'Xin bàn chuyện giảm tiền nhà. Không tự ý trừ.'),
    'v-seisan': vocab('示談書／今後一切請求しない', 'Giấy thỏa thuận / từ nay không đòi thêm gì. Đọc kỹ rồi mới ký.'),
    'l-suido': { ...life('Thợ nước "từ vài trăm yên"', 'Nhiều vụ quảng cáo giá rất rẻ rồi đòi hàng trăm nghìn yên. Không đồng ý thì đừng trả ngay tại chỗ. Tùy trường hợp có thể cooling-off, hỏi số 188.', 'https://www.kokusen.go.jp/news/data/n-20211007_2.html'), checkedAt },
    'l-kazai': { ...life('Bảo hiểm hỏa hoạn không chỉ cho hỏa hoạn', 'Nhiều hợp đồng bồi thường cả đồ bị ướt do sự cố ống nước. Phạm vi mỗi hợp đồng một khác nên phải hỏi hãng.', 'https://soudanguide.sonpo.or.jp/home/q051.html'), checkedAt },
  },
});
