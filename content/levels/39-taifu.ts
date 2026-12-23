import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const eki = '駅員', news = 'ニュース', sato = '佐藤さん', bosai = '防災無線', kakari = '避難所の係員', shiyaku = '市役所職員', gyosha = '修理業者', tomo = 'マイ';
const checkedAt = '2026-12-23';
export default level({
  id: '39-taifu', chapter: 8, rate: 1.33, timer: 14, title: 'Bão đổ bộ', titleJa: '台風と浸水',
  intro: 'Tháng 10, một cơn bão lớn sắp vào. Bạn ở phòng 202, tầng hai một nhà gỗ hai tầng tại 緑町二丁目, ngay cạnh sông. Bà Sato ở phòng 101 tầng dưới, đầu gối yếu.',
  missions: [main('evacuate', 'Sơ tán đúng lúc, đúng chỗ'), main('proof', 'Giúp bà Sato xin 罹災証明書'), side('train', 'Nắm lịch tàu ngừng chạy'), side('map', 'Đọc được bản đồ nguy cơ ngập'), side('rumor', 'Không phát tán tin đồn')],
  places: {
    station: { theme: 'station', width: 2300, props: [prop('board', 520, '計画運休のお知らせ', { id: 'board', label: 'Thông báo ngừng chạy tàu' }), prop('gate', 1120), prop('counter', 1680, 'きっぷうりば', { w: 360 })], npcs: [npc(eki, 'station', 1680, { behind: true, id: 'eki', label: 'Nhân viên nhà ga' })] },
    room: { theme: 'room', width: 2000, props: [prop('window', 420, 'night'), prop('sofa', 760, ''), prop('poster', 1080, '洪水\nハザードマップ', { id: 'map', label: 'Bản đồ nguy cơ ngập', w: 170, c: '#2f6fb5' }), prop('phone', 1330), prop('door', 1660, '玄関', { id: 'door', label: 'Cửa ra vào' })] },
    hall: { theme: 'corridor', width: 1900, props: [prop('door', 520, '101'), prop('door', 1240, '102'), prop('stairs', 1620)], npcs: [npc(sato, 'grandma', 850)] },
    road: { theme: 'street', width: 2600, props: [prop('house', 320, '', { c: '#b89b7a' }), prop('water', 760, '冠水'), prop('poster', 1080, '↓ 地下道（近道）\n→ 坂道（遠回り）', { id: 'sign', label: 'Biển chỉ đường', w: 170 }), prop('lamp', 1360), prop('tree', 1650), prop('building', 2200, '中央体育館', { c: '#7f93b8', w: 400, id: 'gym', label: 'Nhà thi đấu trung tâm' })] },
    shelter: { theme: 'shelter', width: 2200, props: [prop('counter', 620, '受付', { w: 340 }), prop('boxes', 1040, '毛布'), prop('board', 1540, 'お知らせ')], npcs: [npc(kakari, 'rescue', 620, { behind: true }), npc(tomo, 'friend', 1250)] },
    flat: { theme: 'room', width: 2000, props: [prop('door', 380, '101'), prop('sofa', 760, '浸水', { c: '#8a7b66' }), prop('boxes', 1500, '濡れた家財'), prop('window', 1760)], npcs: [npc(sato, 'grandma', 1130), npc(gyosha, 'uncle', 1300)] },
    city: { theme: 'office', width: 2100, props: [prop('machine', 460, '番号札'), prop('seats', 800, '', { w: 190 }), prop('counter', 1340, '罹災証明 受付', { w: 420 }), prop('plant', 1720)], npcs: [npc(shiyaku, 'suitF', 1340, { behind: true })] },
  },
  signs: {
    board: { title: 'Thông báo trước cổng soát vé', ja: '台風接近のため、明日は\n午後八時ごろから順次運転を取りやめ\n明後日は始発から正午ごろまで運休の見込み', narr: '見込み = dự kiến, còn có thể đổi.', notes: ['v-unkyu'] },
    map: { title: 'Bản đồ nguy cơ ngập của thành phố', ja: '緑町二丁目：想定される浸水の深さ 3.0〜5.0m\n家屋倒壊等氾濫想定区域\n\n緑町小学校：洪水のときは使用できません\n中央体育館：洪水・地震とも使用できます', narr: '3 đến 5 mét là ngập tới tầng hai. Trường tiểu học gần nhà lại không dùng được khi lũ.', notes: ['v-shinsui', 'l-level'] },
    sign: { title: 'Biển ở ngã ba', ja: '大雨のとき、地下道は冠水します\n通行しないでください', narr: 'Đường tắt là đường hầm.', notes: ['v-kansui'] },
  },
  start: 'station',
  scenes: {
    station: scene('station', 300, '', '', '', { narr: 'Chiều thứ Sáu. Ngày mai bạn định đi tàu 特急 lúc 19:30 về thăm bạn.', ...walk('Hỏi nhân viên nhà ga.', { eki: 'eki1' }) }),
    eki1: scene('station', 1545, eki, '明日の夜から計画運休を行います。午後六時ごろから本数を減らし、八時ごろには全線で運転を取りやめます。お持ちの十九時三十分発の特急は、途中で打ち切りになるおそれがあるため、始発駅から運休となります。', 'Từ tối mai chúng tôi ngừng chạy tàu theo kế hoạch. Khoảng 6 giờ chiều bắt đầu giảm chuyến, tầm 8 giờ ngừng toàn tuyến. Chuyến tốc hành 19:30 của anh/chị có nguy cơ phải dừng giữa chừng nên sẽ hủy ngay từ ga đầu.', form('Nắm lại lịch tàu.', [
      ['十九時三十分の特急', '運休する/予定どおり走る/途中の駅まで走る', 0], ['十八時ごろから', '本数が減る/全線で止まる/通常どおり走る', 0], ['二十時ごろ', '全線で運転を取りやめる/本数が減る/運転を再開する', 0]], [],
      good('*Nắm đúng', 'ticket', '19:30 vẫn trước 20:00, nhưng chuyến này bị hủy riêng. 運転を取りやめる = ngừng chạy.', { completes: ['train'], notes: ['v-unkyu'] }),
      miss('*Nhầm mốc giờ', 'ticket', '18 giờ giảm chuyến, 20 giờ ngừng hẳn, còn chuyến 19:30 bị hủy ngay từ đầu.', { notes: ['v-unkyu'] }))),
    ticket: scene('station', 1545, eki, '運休する列車の切符ですので、手数料はいただかずに払い戻しいたします。明後日以降の列車に変更することもできますが、台風の進み方によっては、そちらも運休になる可能性がございます。いかがなさいますか。', 'Vì là vé của chuyến bị hủy nên chúng tôi hoàn tiền không thu phí. Cũng đổi được sang chuyến từ ngày kia trở đi, nhưng tùy đường đi của bão mà chuyến đó cũng có thể bị hủy. Anh/chị chọn thế nào ạ?', ask('Bạn chưa chắc bao giờ đi lại được. Đáp thế nào?', [], [
      good('予定が立たないので、今回は払い戻しでお願いします。', 'home', 'Chưa biết bao giờ đi được thì hoàn tiền là gọn nhất. 予定が立たない = chưa định được lịch.', { notes: ['p-yotei'] }),
      odd('では、明後日の始発に変更してください。', 'home', 'Bảng thông báo ghi ngày kia ngừng chạy tới khoảng trưa. Chuyến đầu gần như chắc chắn bị hủy.', { notes: ['p-yotei'] }),
      miss('明日の二十時半の列車に変えてください。', 'home', 'Khoảng 20 giờ là toàn tuyến đã ngừng.', { notes: ['p-yotei'] })])),
    home: scene('room', 600, '', '', '', { narr: 'Trưa thứ Bảy. Mưa chưa to. Bản đồ nguy cơ ngập thành phố phát vẫn dán trên tường.', ...walk('Xem bản đồ rồi hãy ra cửa.', { door: 'hazard' }) }),
    hazard: scene('room', 1300, tomo, '今、電話大丈夫？そっちは川の近くだよね。二階だから、もし水が来ても部屋にいれば平気じゃない？どうしてもっていうなら、すぐ裏の緑町小学校に行けばいいし。地震の訓練のとき、あそこに集まったよね。', 'Giờ nói chuyện được không? Chỗ cậu gần sông nhỉ. Tầng hai thì nước có tới cứ ở trong phòng cũng ổn chứ? Cùng lắm thì sang trường tiểu học 緑町 ngay phía sau. Hôm tập động đất tụi mình tập trung ở đó mà.', { narr: 'Mai gọi tới. Bạn nhìn lại bản đồ: ngập dự kiến 3 đến 5 mét, nhà nằm trong vùng nhà có thể bị cuốn sập.', ...ask('Bạn đáp thế nào?', [], [
      good('ここは二階まで浸水する想定で、小学校も洪水のときは使えないの。早めに中央体育館へ行くよ。', 'level3', 'Nơi sơ tán khác nhau theo loại thiên tai. Trường dùng được khi động đất chưa chắc dùng được khi lũ.', { completes: ['map'], notes: ['v-shinsui'] }),
      miss('そうだね、二階だから部屋で様子を見るよ。', 'level3', 'Dự kiến 3 đến 5 mét là tới tầng hai, lại là vùng nhà có thể sập. Ở lại không an toàn.', { notes: ['v-shinsui'] }),
      miss('じゃあ、危なくなったら小学校へ行くね。', 'level3', 'Bản đồ ghi rõ: 洪水のときは使用できません.', { notes: ['v-shinsui'] })]) }),
    level3: scene('room', 900, news, '桜市にレベル3大雨警報が発表されました。これを受けて桜市は、午後三時、緑町一丁目から三丁目に、警戒レベル3、高齢者等避難を発令しました。避難に時間のかかる方は危険な場所から避難し、それ以外の方も、避難の準備を進めてください。', 'Thành phố Sakura đã có cảnh báo mưa lớn cấp 3. Trước tình hình này, lúc 15 giờ thành phố ban bố cảnh giới cấp 3 "người cao tuổi sơ tán" cho 緑町 khu 1 tới khu 3. Người cần nhiều thời gian hãy rời nơi nguy hiểm, những người còn lại cũng chuẩn bị sơ tán.', ask('Việc hợp lý nhất lúc này?', [], [
      good('*Xuống báo bà Sato đi ngay, và mình cũng chuẩn bị đi cùng', 'sato1', 'Cấp 3 là lúc người già, người đi lại khó phải rời đi. Người khác chuẩn bị, thấy nguy hiểm thì đi luôn.', { notes: ['v-hatsurei'] }),
      odd('*Chuẩn bị đồ và chờ cấp 4', 'sato1', 'Với riêng bạn thì chưa sai, nhưng bà Sato ở tầng một cần đi ngay từ bây giờ.', { notes: ['v-hatsurei'] }),
      miss('*Không liên quan, vì mình không phải người cao tuổi', 'sato1', '高齢者等 có chữ 等. Và それ以外の方も準備を: người khác cũng phải chuẩn bị.', { notes: ['v-hatsurei'] })])),
    sato1: scene('hall', 700, sato, '避難って言われてもねえ。まだ小雨だし、この年で体育館の床に寝るのはつらいのよ。四十年住んでるけど、水が来たことなんて一度もないの。もう少し様子を見て、ひどくなったら考えるわ。', 'Bảo sơ tán thì... Mưa còn nhỏ, tuổi này nằm sàn nhà thi đấu khổ lắm. Tôi ở đây bốn mươi năm, chưa lần nào nước vào. Để xem thêm chút nữa, nặng lên rồi tính.', ask('Bạn thuyết phục thế nào?', [], [
      good('暗くなって雨が強まると、歩くのも危なくなります。私も一緒に行きますから、明るいうちに出ませんか。', 'pack', 'Không cãi về kinh nghiệm của bà. Đưa lý do cụ thể, và "tôi đi cùng" là điều có sức nặng nhất.', { notes: ['p-uchini'] }),
      miss('そうですね。ひどくなったら、また声をかけます。', 'pack', 'Lúc "nặng lên" thì đường đã ngập, bà lại đi chậm.', { notes: ['p-uchini'] }),
      odd('避難しないと、法律違反になりますよ。', 'pack', 'Không đúng. Dọa sai thì lần sau bà không tin nữa.', { notes: ['p-uchini'] })])),
    pack: scene('hall', 700, sato, '分かったわ、あなたが一緒なら。じゃあ、何を持っていけばいいかしら。毎日飲んでる薬と、お薬手帳は当然として、アルバムも、お米も、それから長靴のほうがいいわよね、水が出るんだから。', 'Thôi được, có cháu đi cùng thì đi. Vậy mang gì đây? Thuốc uống hằng ngày với sổ thuốc thì đương nhiên rồi, còn album, gạo, với lại đi ủng thì hơn nhỉ, vì có nước mà.', form('Giúp bà quyết định.', [
      ['薬とお薬手帳', '持っていく/置いていく', 0], ['お米とアルバム', '二階の部屋へ上げておく/全部背負っていく/玄関の床に置く', 0], ['靴', '履き慣れた運動靴/長靴/サンダル', 0], ['荷物の持ち方', 'リュックで両手を空ける/両手に手提げ袋', 0]], [],
      good('*Gọn và an toàn', 'level4', 'Ủng mà nước tràn vào thì nặng, dễ ngã. Giày thể thao quen chân an toàn hơn.', { notes: ['v-kicho'] }),
      miss('*Có chỗ chưa ổn', 'level4', 'Thuốc phải mang. Đồ quý cất lên cao. Giày thể thao, ba lô để rảnh hai tay.', { notes: ['v-kicho'] }))),
    level4: scene('hall', 700, bosai, 'こちらは、桜市です。警戒レベル4、避難指示。桜川が氾濫するおそれがあるため、午後四時二十分、緑町一丁目から三丁目に避難指示を発令しました。対象地域の方は、速やかに危険な場所から全員避難してください。なお、駅前地区は引き続きレベル3です。', 'Đây là thành phố Sakura. Cảnh giới cấp 4, chỉ thị sơ tán. Do sông Sakura có nguy cơ tràn bờ, lúc 16 giờ 20 đã ban bố chỉ thị sơ tán cho 緑町 khu 1 đến khu 3. Người trong khu vực hãy nhanh chóng rời khỏi nơi nguy hiểm, tất cả mọi người. Khu trước ga vẫn ở cấp 3.', ask('Bà Sato hỏi: "Còn cấp 5 nữa mà, chờ tới đó được không?" Bạn đáp?', [], [
      good('レベル5は、もう災害が起きているか、目前の状態です。レベル4までに全員避難、なんですよ。', 'road', 'Cấp 5 緊急安全確保 không phải tín hiệu để bắt đầu đi, vì khi đó có thể đã không đi được nữa.', { notes: ['l-level', 'v-shiji'] }),
      miss('そうですね。避難するのは、レベル5が出てからで間に合います。', 'road', 'Hiểu lầm nguy hiểm nhất. Lên cấp 5 thì có thể đã không an toàn để ra ngoài.', { notes: ['l-level', 'v-shiji'] }),
      miss('駅前がレベル3だから、うちもまだ大丈夫です。', 'road', 'Mỗi khu một cấp. 緑町二丁目 đang ở cấp 4.', { notes: ['l-level', 'v-shiji'] })])),
    road: scene('road', 600, '', '', '', { narr: 'Mưa nặng hạt. Bà Sato vịn tay bạn. Có biển chỉ đường ở ngã ba.', ...walk('Đưa bà tới nhà thi đấu trung tâm.', { gym: 'route' }) }),
    route: scene('road', 1230, sato, 'こっちの地下道を通れば五分よね。坂のほうは十五分もかかるし、足が痛くて。水だって、まだ足首くらいまでしか来てないみたいよ。急いで渡っちゃえば平気じゃないかしら。', 'Đi đường hầm này thì năm phút thôi nhỉ. Đường dốc kia mất tận mười lăm phút, chân tôi đau. Nước hình như mới tới mắt cá. Đi nhanh qua thì chắc không sao đâu?', ask('Bạn đáp thế nào?', [], [
      good('地下道は一気に水がたまるので、通れません。ゆっくりでいいので、坂道から行きましょう。', 'uketsuke', 'Chỗ trũng ngập rất nhanh, và nước đục che mất nắp cống hay rãnh nước.', { notes: ['v-kansui'] }),
      miss('足首までなら、急いで渡りましょう。', 'uketsuke', 'Hai người đi chậm trong hầm khi nước đang dâng. Biển đã ghi không được đi qua.', { notes: ['v-kansui'] }),
      odd('では、ここで雨がやむのを待ちましょう。', 'uketsuke', 'Khu này đang có chỉ thị sơ tán, dừng lại giữa đường không an toàn.', { notes: ['v-kansui'] })])),
    uketsuke: scene('shelter', 485, kakari, 'こちらの用紙に、世帯ごとにご記入をお願いします。お二人は別のお部屋にお住まいですね。それでしたら一枚ずつです。持病やアレルギーのある方、階段がつらい方は、備考欄に書いていただければ、一階の出入口に近い場所をご案内します。', 'Xin điền vào tờ này theo từng hộ. Hai vị ở hai phòng khác nhau đúng không ạ? Vậy mỗi người một tờ. Ai có bệnh nền, dị ứng hay khó leo cầu thang thì ghi vào ô ghi chú, chúng tôi sẽ xếp chỗ tầng một gần cửa ra vào.', form('Điền giúp bà Sato.', [
      ['用紙の枚数（二人分）', '二枚/一枚', 0], ['佐藤さんの住所', '緑町二丁目　101号室/緑町二丁目　202号室', 0], ['備考', '膝が悪く、階段がつらい。毎日飲む薬がある/特になし/近所の人と同居している', 0]], [],
      good('*Đủ thông tin', 'rumor', '世帯ごと = theo từng hộ. Ghi chú không phải làm phiền, mà để họ xếp chỗ đúng.', { completes: ['evacuate'], notes: ['v-setai'] }),
      miss('*Phải điền lại', 'rumor', 'Hai hộ thì hai tờ. Bà ở 101. Đầu gối yếu và thuốc hằng ngày phải ghi vào 備考.', { completes: ['evacuate'], notes: ['v-setai'] }))),
    rumor: scene('shelter', 1115, tomo, 'ねえ、これ見て。「上流のダムが決壊した。あと三十分でこの体育館も沈む」だって。もう二万回もシェアされてるよ。写真もついてるし、早くみんなに知らせたほうがよくない？', 'Này, xem đi. "Đập ở thượng nguồn vỡ rồi. 30 phút nữa nhà thi đấu này cũng chìm". Đã được chia sẻ 20.000 lần rồi đấy. Có cả ảnh, mau báo cho mọi người đi chứ?', { narr: 'Mai cũng vừa tới nơi.', ...ask('Bạn đáp thế nào?', [], [
      good('待って。市や気象庁の発表にあるか確かめて、係の人にも聞いてみよう。それまでは広めないで。', 'fukkyu', 'Số lượt chia sẻ không phải bằng chứng, ảnh có thể là ảnh cũ hoặc ảnh giả. Kiểm tra nguồn chính thức trước.', { completes: ['rumor'], notes: ['v-dema'] }),
      miss('大変だ、すぐみんなに送ろう。', 'fukkyu', 'Tin giả trong lúc bão có thể làm người ta chạy ra ngoài và gặp nạn.', { notes: ['v-dema'] }),
      odd('どうせうそだよ。無視しよう。', 'fukkyu', 'Có thể là tin giả thật, nhưng vẫn nên hỏi người phụ trách. Lỡ là thật thì sao?', { notes: ['v-dema'] })]) }),
    fukkyu: scene('shelter', 1115, kakari, '雨はやみましたが、桜川の水位は、上流に降った雨の影響で、これからさらに上がる見込みです。避難指示もまだ解除されていません。ご自宅が気になるとは思いますが、解除の発表があるまでは、お戻りにならないようお願いします。', 'Mưa đã tạnh, nhưng mực nước sông Sakura dự kiến còn dâng nữa do mưa ở thượng nguồn. Chỉ thị sơ tán cũng chưa được dỡ bỏ. Chúng tôi hiểu mọi người lo cho nhà cửa, nhưng xin đừng quay về cho tới khi có thông báo dỡ bỏ.', { narr: '5 giờ sáng. Trời quang.', ...ask('Bà Sato muốn về xem nhà ngay. Vì sao chưa được?', [], [
      good('*Nước sông còn dâng do mưa ở thượng nguồn, và lệnh chưa được dỡ', 'damage', 'Tạnh mưa chưa phải là an toàn. Đợi 解除 = dỡ bỏ.', { notes: ['v-kaijo'] }),
      miss('*Vì dự báo chiều nay lại có mưa lớn', 'damage', 'Không ai nói thế. Lý do là 上流に降った雨.', { notes: ['v-kaijo'] }),
      miss('*Vì tàu vẫn chưa chạy lại', 'damage', 'Đó là chuyện khác. Đây là nước sông và lệnh sơ tán.', { notes: ['v-kaijo'] })]) }),
    damage: scene('flat', 975, sato, 'まあ…、畳の上まで泥だらけ。早く片付けないと臭くなっちゃうわ。グエンさん、悪いけど、濡れた家具を外に出して、壁を水で流すのを手伝ってもらえないかしら。写真なんて撮ってる場合じゃないわよね。', 'Trời ơi... bùn lên tận mặt chiếu. Không dọn nhanh là bốc mùi mất. Nguyễn này, phiền cháu giúp tôi khiêng đồ ướt ra ngoài với xối nước rửa tường được không? Giờ đâu phải lúc chụp ảnh nhỉ.', { narr: 'Lệnh sơ tán được dỡ vào buổi trưa. Phòng 101 ngập quá sàn khoảng 40 cm, phòng bạn ở tầng hai không sao.', ...ask('Bạn đề nghị gì?', [], [
      good('片付ける前に写真を残しましょう。家の外を四方向から、部屋は、水の跡にメジャーを当てて撮ります。', 'gyosha', 'Rửa tường là mất vệt nước, thứ cho biết ngập sâu bao nhiêu. Chụp trước, dọn sau.', { notes: ['l-risai'] }),
      miss('そうですね。まず全部きれいにしてから、写真を撮りましょう。', 'gyosha', 'Ảnh phòng sạch không chứng minh được gì cho khảo sát hay bảo hiểm.', { notes: ['l-risai'] }),
      odd('部屋全体の写真を一枚だけ撮って、すぐ始めましょう。', 'gyosha', 'Có còn hơn không, nhưng cần cả ảnh xa, ảnh gần và độ sâu đo bằng thước.', { notes: ['l-risai'] })]) }),
    gyosha: scene('flat', 975, gyosha, 'この辺りを無料で点検して回っている者です。火災保険を使えば、自己負担ゼロで直せますよ。古くて傷んでいたところも、台風のせいということで申請しておきますから、今日中にこちらの書類にサインだけお願いします。', 'Tôi đang đi kiểm tra miễn phí quanh khu này. Dùng bảo hiểm hỏa hoạn thì sửa được mà không tốn đồng nào. Chỗ cũ hỏng từ trước tôi cũng khai là do bão luôn cho, nên bà chỉ cần ký giấy này trong hôm nay thôi.', ask('Bà Sato nhìn bạn. Bạn nói gì?', [], [
      good('サインはしません。保険のことは、まず佐藤さんご本人から保険会社に確認します。', 'city', 'Khai hỏng cũ thành do bão là khai gian, người chịu trách nhiệm là chủ hợp đồng. Luôn gọi công ty bảo hiểm trước.', { notes: ['l-shuri'] }),
      miss('無料なら助かりますね。佐藤さん、お願いしましょう。', 'city', 'Hủy sau đó có thể bị đòi phí phạt cao. Và khai gian bảo hiểm có thể thành tội lừa đảo.', { notes: ['l-shuri'] }),
      odd('今日は忙しいので、明日また来てください。', 'city', 'Họ sẽ quay lại đúng lúc bà ở nhà một mình.', { notes: ['l-shuri'] })])),
    city: scene('city', 500, '', '', '', { narr: 'Hôm sau, bạn đi cùng bà Sato tới tòa thị chính.', ...cloze('Nói mục đích ở quầy.', '台風で部屋が床上浸水したので、＿＿の申請に来ました。', [], [
      good('罹災証明書', 'city2', 'りさいしょうめいしょ: giấy chứng nhận mức độ thiệt hại của nhà ở, do thành phố khảo sát rồi cấp.', { notes: ['v-risai'] }),
      miss('交通事故証明書', 'city2', 'Đó là giấy cho tai nạn giao thông.', { notes: ['v-risai'] }),
      miss('在留資格認定証明書', 'city2', 'Đó là giấy để xin visa, không liên quan tới thiên tai.', { notes: ['v-risai'] }),
      miss('印鑑登録証明書', 'city2', 'Đó là giấy chứng nhận con dấu đã đăng ký.', { notes: ['v-risai'] })]) }),
    city2: scene('city', 1190, shiyaku, '申請はお受けしました。後日、職員が伺って被害の程度を調査し、その結果をもとに証明書をお出しします。混み合っておりますので、二、三週間はみてください。修理を急がれる場合は、調査の前でも構いませんが、直す前の写真と見積書を必ず残しておいてください。', 'Chúng tôi đã nhận đơn. Sau này nhân viên sẽ tới khảo sát mức độ thiệt hại, rồi dựa vào kết quả để cấp giấy. Đang đông nên xin tính khoảng hai, ba tuần. Nếu cần sửa gấp thì trước khảo sát cũng được, nhưng nhất định phải giữ ảnh trước khi sửa và báo giá.', form('Tóm lại cho bà Sato.', [
      ['証明書が出るのは', '調査の後/申請したその日/修理が終わった後', 0], ['かかる期間の目安', '二、三週間/二、三日/二、三か月', 0], ['調査の前に修理すること', '写真と見積書を残せばよい/絶対にしてはいけない/何も残さなくてよい', 0]], [],
      good('*Tóm đúng', 'thanks', '〜はみてください = hãy tính dư ra chừng đó. Thời gian và thủ tục mỗi nơi một khác.', { notes: ['p-mite'] }),
      miss('*Nhầm vài chỗ', 'thanks', 'Khảo sát xong mới cấp, khoảng hai ba tuần. Sửa trước được nếu giữ ảnh và báo giá.', { notes: ['p-mite'] }))),
    thanks: scene('city', 1190, '', '', '', { narr: 'Trước khi về, bạn hỏi thêm cho bà.', ...order('Hỏi về các hỗ trợ.', '証明書が出たら、/どのような支援を/受けられるか、/一覧になったものが/あれば/いただけますか', [],
      good('*Hỏi gọn mà được nhiều', 'fin', 'Xin một tờ danh sách thì không sót khoản nào, và bà đọc lại được ở nhà.', { completes: ['proof'], notes: ['p-ichiran'] }),
      miss('*Nhân viên phải đoán ý', 'fin', '証明書が出たら → どのような支援を → 受けられるか → 一覧になったものが → あれば → いただけますか.', { completes: ['proof'], notes: ['p-ichiran'] })) }),
    fin: scene('hall', 700, sato, '四十年大丈夫だったから、今度も大丈夫。あのとき、本気でそう思ってたのよ。あなたが「一緒に行きます」って言ってくれなかったら、私、あの部屋にいたわ。本当にありがとうね。', 'Bốn mươi năm không sao nên lần này cũng không sao. Lúc đó tôi nghĩ thế thật. Nếu cháu không nói "cháu đi cùng" thì tôi đã ở trong căn phòng ấy rồi. Cảm ơn cháu nhiều lắm.', { narr: 'Một tháng sau. Trên cửa phòng 101 dán tờ bản đồ nguy cơ ngập, khoanh đỏ chữ 中央体育館.', end: true }),
  },
  notes: {
    'v-unkyu': vocab('計画運休／運転を取りやめる', 'Ngừng chạy tàu có báo trước / hủy chạy. Thường ngừng sớm hơn lúc bão vào.'),
    'p-yotei': phrase('予定が立たないので、払い戻しでお願いします', 'Chưa định được lịch nên xin hoàn tiền.'),
    'v-shinsui': vocab('浸水／想定／家屋倒壊等氾濫想定区域', 'Ngập nước / dự kiến / vùng nhà có thể sập hoặc bị cuốn khi sông tràn.'),
    'v-hatsurei': vocab('高齢者等避難／発令', 'Người cao tuổi và người cần thời gian sơ tán (cấp 3) / ban bố.'),
    'p-uchini': phrase('明るいうちに出ませんか', 'Rủ đi khi trời còn sáng. 〜うちに = tranh thủ lúc còn.'),
    'v-kicho': vocab('お薬手帳／履き慣れた靴／両手を空ける', 'Sổ thuốc / giày quen chân / để rảnh hai tay.'),
    'v-shiji': vocab('避難指示／緊急安全確保', 'Chỉ thị sơ tán (cấp 4, tất cả rời đi) / bảo vệ tính mạng ngay (cấp 5).'),
    'v-kansui': vocab('冠水／地下道', 'Đường bị ngập / đường hầm. Không đi, không lái xe qua.'),
    'v-setai': vocab('世帯ごと／備考／持病', 'Theo từng hộ / ghi chú / bệnh nền.'),
    'v-dema': vocab('デマ／決壊／広める', 'Tin đồn thất thiệt / vỡ đê, vỡ đập / phát tán.'),
    'v-kaijo': vocab('解除／水位／上流', 'Dỡ bỏ / mực nước / thượng nguồn.'),
    'v-risai': vocab('罹災証明書／床上浸水', 'Giấy chứng nhận thiệt hại nhà ở / ngập quá sàn nhà.'),
    'p-mite': phrase('二、三週間はみてください', 'Hãy tính dư ra chừng hai ba tuần.'),
    'p-ichiran': phrase('一覧になったものがあれば、いただけますか', 'Xin tờ danh sách tổng hợp, nếu có.'),
    'l-level': { ...life('Cấp 4 là mọi người phải đi', 'Cấp 3 高齢者等避難, cấp 4 避難指示, cấp 5 緊急安全確保 do thành phố ban bố. Từ tháng 5/2026 tin của 気象庁 cũng ghi kèm số cấp, ví dụ レベル4大雨危険警報. Tới cấp 4 là phải rời nơi nguy hiểm, đừng chờ cấp 5.', 'https://www.jma.go.jp/jma/press/2512/16a/20251216_taikeiseiri.html'), checkedAt },
    'l-risai': { ...life('Chụp ảnh trước khi dọn', 'Muốn nhận hỗ trợ sau thiên tai thường cần 罹災証明書. Chụp nhà và vệt nước trước khi dọn hay sửa, vì dọn rồi thì khó khảo sát.', 'https://www.city.setagaya.lg.jp/mokuji/kurashi/005/003/006/d00193215.html'), checkedAt },
    'l-shuri': { ...life('"Sửa nhà miễn phí bằng tiền bảo hiểm"', 'Trước khi ký với người chào mời, hãy gọi công ty bảo hiểm của mình. Việc xin tiền bảo hiểm là do chính người mua làm.', 'https://www.kokusen.go.jp/news/data/n-20210902_2.html'), checkedAt },
  },
});
