import { ask, cloze, form, good, item, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const mado = '保育課', kacho = '課長', encho = '園長', sensei = '担任の先生', reji = '店員';
export default level({
  id: '33-hoikuen', chapter: 7, rate: 1.3, timer: 17, title: 'Gửi con đi nhà trẻ', titleJa: '保育園に入る',
  intro: 'Con bạn, bé An, sắp tròn 1 tuổi. Hai vợ chồng đều đi làm toàn thời gian ở hai công ty khác nhau. Mục tiêu: vào nhà trẻ từ tháng 4. Hôm nay là 5/11.',
  missions: [main('moushikomi', 'Nộp hồ sơ đủ và đúng hạn'), main('omukae', 'Đón con khi trường gọi'), side('shoumei', 'Xin giấy của công ty khéo léo'), side('junbi', 'Mua đúng đồ trường yêu cầu'), side('touen', 'Tính đúng ngày đi học lại')],
  places: {
    office: { theme: 'office', width: 2000, props: [prop('board', 520, '保育園・こども園', { w: 360, c: '#e0a020' }), prop('counter', 720, '保育課', { w: 360, c: '#e0a020' }), prop('seats', 1160, '', { c: '#e0a020' }), prop('plant', 1460), prop('clock', 1680)], npcs: [npc(mado, 'suitF', 720, { behind: true })] },
    work: { theme: 'office', width: 2100, props: [prop('desk', 540, '', { id: 'desk', label: 'Bàn của bạn' }), prop('phone', 820, '', { id: 'tel', label: 'Điện thoại di động đang rung' }), prop('desk', 1500, ''), prop('window', 1120), prop('plant', 1800)], npcs: [npc(kacho, 'suit', 1280, { id: 'kacho', label: 'Trưởng phòng' })] },
    en: { theme: 'shelter', width: 2200, props: [prop('door', 320, 'ひよこ組'), prop('poster', 640, '持ち物の\nお願い', { id: 'list', label: 'Bảng đồ dùng', c: '#e0a020' }), prop('locker', 1000, 'おしたく'), prop('window', 1400), prop('table', 1880, '')], npcs: [npc(encho, 'neighbor', 1240, { id: 'encho', label: 'Hiệu trưởng' }), npc(sensei, 'friend', 1640)] },
    shop: { theme: 'shop', width: 2000, props: [prop('shelf', 480, '入園準備', { id: 'tana', label: 'Kệ đồ nhà trẻ', c: '#e0a020' }), prop('plant', 860), prop('counter', 1400, 'レジ', { w: 320, c: '#e05a7a', id: 'reji', label: 'Quầy thu ngân' })], npcs: [npc(reji, 'clerkA', 1400, { behind: true })] },
  },
  signs: { list: { title: 'Lưu ý về đồ dùng', ja: '・持ち物すべてに名前を書く\n・ひも、フード付きの服は不可\n・コップは割れないもの', narr: 'Ghi tên lên mọi thứ. Áo có dây hoặc mũ trùm thì không được, vì dễ mắc vào đồ chơi. Cốc phải là loại không vỡ.', notes: ['v-mochimono'] } },
  items: {
    'uwagi-a': item('tana', 'pack', '#5aa7b8', '上着', '子ども用上着', 'フードなし\nファスナー式', 'Áo khoác không mũ, kéo khóa.', 1980, 'good', 'Không dây, không mũ: đúng yêu cầu của trường.', { one: false, notes: ['v-mochimono'] }),
    'uwagi-b': item('tana', 'pack', '#e8643c', 'パーカー', '子ども用パーカー', 'フード付き\n裏起毛であたたか', 'Áo có mũ trùm, lót nỉ.', 1680, 'miss', 'Rẻ và ấm, nhưng フード付き là loại trường cấm.', { notes: ['v-mochimono'] }),
    'stamp': item('tana', 'pack', '#e0a020', 'なまえ', 'お名前スタンプ', '布、プラスチック対応\n洗濯に強い', 'Dấu tên, đóng được lên vải và nhựa.', 1480, 'good', 'Phải ghi tên lên từng chiếc bỉm, từng chiếc tất. Con dấu cứu cả buổi tối.', { completes: ['junbi'], notes: ['v-mochimono'] }),
    'cup': item('tana', 'pack', '#d98a9a', 'コップ', '陶器のコップ', '電子レンジ可\n割れ物注意', 'Cốc gốm.', 780, 'miss', '陶器, 割れ物注意: đồ dễ vỡ. Trường dặn 割れないもの.', { notes: ['v-mochimono'] }),
  },
  start: 'mado',
  scenes: {
    mado: scene('office', 590, mado, '四月入園の一次募集は、十一月十四日必着です。郵送ですと消印ではなく到着日で見ますので、ご注意を。就労証明書は、お父様とお母様それぞれの勤務先で書いてもらってください。', 'Đợt 1 nhập học tháng 4 phải đến nơi trước ngày 14/11. Gửi bưu điện thì tính ngày đến chứ không tính dấu bưu điện, xin lưu ý. Giấy chứng nhận đi làm thì bố và mẹ mỗi người xin ở nơi làm của mình.', form('Ghi lại điều cần nhớ.', [['締め切り', '11月14日に到着/11月14日の消印まで/11月30日に到着', 0], ['就労証明書', '2人分（各勤務先）/1人分/2人分（同じ用紙）', 0]], [],
      good('*Ghi đúng', 'shimei', '必着 = phải tới nơi trong ngày đó. 消印有効 mới tính dấu bưu điện. Hạn của mỗi thành phố một khác.', { notes: ['v-hitchaku', 'v-shurou'] }), miss('*Ghi sai', 'shimei', '必着: tới nơi trước 14/11. Hai vợ chồng, hai công ty, hai tờ giấy.', { notes: ['v-hitchaku', 'v-shurou'] }))),
    shimei: scene('office', 590, mado, '選考は点数の高い世帯からになります。希望園を一つに絞ったほうが有利だと思われる方が多いのですが、そういうことはありません。通える範囲で、なるべく多く書いていただくのが現実的かと。', 'Việc xét chọn theo thứ tự từ hộ điểm cao. Nhiều người nghĩ chỉ ghi một trường thì lợi hơn, nhưng không phải vậy. Thực tế thì nên ghi càng nhiều càng tốt trong phạm vi đi lại được.', ask('Điền nguyện vọng thế nào?', [], [
      good('*Ghi năm trường đều đi lại được', 'shoumei', 'Ghi nhiều không bị trừ điểm. Nhưng đừng ghi trường quá xa: trúng rồi mà từ chối thì có nơi trừ điểm lần sau.', { notes: ['v-tensu'] }),
      miss('*Chỉ ghi trường thích nhất để tỏ quyết tâm', 'shoumei', 'そういうことはありません: không có chuyện đó. Xét theo điểm, không theo quyết tâm.', { notes: ['v-tensu'] }),
      odd('*Ghi thật nhiều, kể cả trường cách một tiếng rưỡi', 'shoumei', '通える範囲で: trong phạm vi đi được. Ngày nào cũng đưa đón đấy.', { notes: ['v-tensu'] })])),
    shoumei: scene('work', 1145, kacho, 'お、どうした。今日中の資料なら、机に置いといてくれればいいよ。来週は出張でずっといないから、何かあるなら今のうちに言ってくれると助かる。', 'Ồ, có gì thế? Tài liệu hôm nay thì cứ để trên bàn là được. Tuần sau tôi đi công tác suốt, có gì thì nói luôn bây giờ cho tiện.', order('Nhờ công ty làm giấy.', '保育園の申し込みで/就労証明書が必要なのですが、/十日までに/ご用意いただくことは/可能でしょうか', [],
      good('*Nêu lý do, giấy gì, hạn nào', 'kekka', 'Xin trước hạn nộp vài ngày. 可能でしょうか để người nghe còn đường xoay xở.', { completes: ['shoumei'], notes: ['p-kanou'] }), miss('*Lộn xộn', 'kekka', 'Lý do → tên giấy → hạn → ご用意いただくことは可能でしょうか.', { notes: ['p-kanou'] }))),
    kekka: scene('en', 1105, encho, '内定おめでとうございます。最初の一週間は慣らし保育で、お迎えは十一時です。二週目から少しずつ延ばしますが、泣き方によっては、もう少しお時間をいただくこともあります。お仕事の復帰は、いつからですか。', 'Chúc mừng bé được nhận. Tuần đầu là giai đoạn làm quen, đón lúc 11 giờ. Từ tuần thứ hai sẽ kéo dài dần, nhưng tùy bé khóc thế nào mà có khi cần thêm thời gian. Anh/chị khi nào đi làm lại?', { narr: 'Tháng 3. Hồ sơ đến nơi ngày 12/11, bé An đỗ nguyện vọng 2. Nhà trẻ bắt đầu ngày 1/4.', ...ask('Bạn đáp thế nào?', [], [
      good('余裕を見て、四月の後半から復帰する予定です。', 'walk1', '余裕を見て = chừa dư thời gian. Cô đã rào trước もう少しお時間を: có thể lâu hơn hai tuần.', { completes: ['moushikomi'], notes: ['v-narashi'] }),
      odd('四月一日からフルタイムで復帰します。', 'walk1', 'Tuần đầu phải đón lúc 11 giờ. Ai sẽ đón?', { completes: ['moushikomi'], notes: ['v-narashi'] }),
      miss('うちの子は泣かないので、慣らし保育はなくて大丈夫です。', 'walk1', '慣らし保育 là để bé quen dần, trường không bỏ qua vì phụ huynh bận.', { completes: ['moushikomi'], notes: ['v-narashi'] })]) }),
    walk1: scene('en', 1000, '', '', '', walk('Đọc bảng đồ dùng, rồi chào cô hiệu trưởng ra về.', { encho: 'shop' })),
    shop: scene('shop', 300, '', '', '', walk('Mua áo khoác và đồ ghi tên, rồi ra quầy.', { reji: 'reji' }, { shop: true, need: 'Tuần sau nhập học rồi, chưa mua gì cả.' })),
    reji: scene('shop', 1270, reji, 'ありがとうございます。お品物、サイズはお間違えないでしょうか。肌着などは、開封されますと交換ができかねますので、ご自宅でご確認のうえ、一週間以内にレシートをお持ちください。', 'Cảm ơn quý khách. Cỡ đồ đã đúng chưa ạ? Đồ lót các loại nếu bóc ra rồi thì chúng tôi khó đổi được, nên quý khách xem kỹ ở nhà, rồi trong một tuần mang theo hóa đơn tới ạ.', ask('Bạn trả tiền và đáp gì?', [], [
      good('はい、サイズは確認しました。レシートもお願いします。', 'renraku', 'Cần hóa đơn để đổi, nên xin luôn. できかねます = không thể.', { notes: ['p-kanemasu'] }),
      miss('では、開けてから合わなければ交換に来ます。', 'renraku', '開封されますと交換ができかねます: bóc ra là không đổi được.', { notes: ['p-kanemasu'] }),
      odd('レシートは結構です。', 'renraku', 'Không có hóa đơn thì hết đường đổi.', { notes: ['p-kanemasu'] })], { pays: true })),
    renraku: scene('en', 1510, sensei, 'おはようございます。連絡帳、朝の欄がまだ空いているようなので、お願いできますか。今日のお迎えの方と時間も、いつもと違うようでしたら書いておいてくださいね。', 'Chào buổi sáng. Sổ liên lạc hình như phần buổi sáng còn trống, anh/chị điền giúp nhé? Nếu hôm nay người đón và giờ đón khác mọi khi thì cũng ghi vào ạ.', { narr: 'Tháng 12. Sáng nay bé 36,8 độ, ăn nửa bát cơm, hơi khó chịu trong người. Hôm nay bà ngoại đang sang chơi sẽ đón lúc 17:00.', ...form('Điền 連絡帳.', [['体温', '36.8度/38.6度/36.3度', 0], ['朝食', '半分くらい/完食/食べていない', 0], ['機嫌', '少し悪い/良い', 0], ['お迎え', '祖母・17時/母・18時/父・17時', 0]], [],
      good('*Ghi thật, ghi đủ', 'denwa', 'Ghi "hơi khó chịu" giúp cô để ý sớm. Người lạ tới đón mà không báo trước thì trường không giao bé.', { notes: ['v-renrakucho'] }), miss('*Ghi cho đẹp', 'denwa', '36,8 độ, ăn một nửa, hơi khó ở, bà đón lúc 17 giờ. Giấu thì cô càng khó theo dõi.', { notes: ['v-renrakucho'] })) }),
    denwa: scene('work', 700, sensei, 'お仕事中に恐れ入ります。アンちゃん、先ほど三十七度六分ありまして。ご機嫌はいいんですけれども、園では三十七度五分を目安に、お迎えをお願いしておりまして…。', 'Xin lỗi làm phiền trong giờ làm. Bé An vừa rồi đo được 37,6 độ. Bé vẫn vui vẻ, nhưng trường lấy mốc 37,5 độ để nhờ gia đình tới đón...', { narr: '10:40. Điện thoại rung: nhà trẻ. Bà ngoại đang đi chơi xa, không liên lạc được.', ...ask('Bạn đáp thế nào?', [], [
      good('ご連絡ありがとうございます。四十分ほどで迎えに伺います。', 'joushi', 'Câu bỏ lửng お願いしておりまして… chính là "xin tới đón". Cho biết mấy phút nữa tới.', { notes: ['p-omukae'] }),
      miss('機嫌がいいなら、夕方まで様子を見てください。', 'nidome', 'ご機嫌はいい chỉ là lời đỡ lo. Ý chính nằm ở vế sau.', { notes: ['p-omukae'] }),
      odd('三十七度六分は、ベトナムでは普通です。', 'nidome', 'Có thể là thật, nhưng quy định của trường là 37,5.', { notes: ['p-omukae'] })]) }),
    nidome: scene('work', 700, sensei, 'お気持ちは分かるのですが、ほかのお子さんもいらっしゃいますし、これから上がることも考えられますので。どなたか、なるべく早めに来ていただくことは難しいでしょうか。', 'Tôi hiểu, nhưng ở đây còn các bé khác, mà bé cũng có thể sốt cao thêm. Có ai tới sớm được không ạ?', { narr: 'Giọng cô vẫn mềm, nhưng không còn chỗ để thương lượng. Bạn xin lỗi và hẹn 40 phút nữa.', next: 'joushi' }),
    joushi: scene('work', 1145, kacho, 'どうした、深刻な顔して。午後の打ち合わせなら、資料はもうできてるんだろう？顔色が悪いけど、家で何かあったのか。', 'Sao thế, mặt nghiêm trọng vậy? Họp buổi chiều thì tài liệu xong rồi đúng không? Trông xanh xao thế, nhà có chuyện gì à?', ask('Xin về sớm.', [], [
      good('子どもが発熱して呼び出しがありまして、早退させていただけますか。資料は共有フォルダに入れてあります。', 'omukae', 'Lý do, điều xin, và việc đã bàn giao. Đủ ba thứ thì ai cũng dễ gật đầu.', { notes: ['p-soutai'] }),
      odd('子どもが熱を出したので、帰ります。', 'omukae', 'Lý do chính đáng, nhưng 帰ります là thông báo. Thêm させていただけますか và chuyện bàn giao.', { notes: ['p-soutai'] }),
      miss('ちょっと用事があるので、今日は失礼します。', 'omukae', 'Giấu lý do khiến sếp khó sắp xếp. Con sốt là chuyện nói thẳng được.', { notes: ['p-soutai'] })])),
    omukae: scene('en', 1510, sensei, 'お忙しいところ、すみません。実は、同じ組でインフルエンザのお子さんが二人出ていまして…。もし受診されるようでしたら、結果だけでも教えていただけると助かります。', 'Xin lỗi đã làm phiền lúc bận. Thật ra trong lớp có hai bé bị cúm... Nếu gia đình đưa bé đi khám thì cho trường biết kết quả thôi cũng tốt lắm ạ.', ask('Ý cô giáo là gì?', [], [
      good('*Nên đưa bé đi khám rồi báo kết quả cho trường', 'keisan', 'もし…ようでしたら là cách đề nghị rất khẽ. Trường không ép được, nhưng rất mong bạn đi khám.', { completes: ['omukae'], notes: ['p-tasukaru'] }),
      miss('*Không cần khám, cô chỉ kể chuyện lớp', 'keisan', 'Nhắc tới hai ca cúm là có chủ ý.', { completes: ['omukae'], notes: ['p-tasukaru'] }),
      miss('*Cô trách bé An lây cúm cho lớp', 'keisan', 'Không ai trách cả. 助かります = sẽ giúp ích cho chúng tôi.', { completes: ['omukae'], notes: ['p-tasukaru'] })])),
    keisan: scene('en', 1510, sensei, 'インフルエンザでしたか。登園は、発症した後五日を経過して、かつ、熱が下がった後三日を経過してからになります。発症した日も、熱が下がった日も、数えないでくださいね。', 'Bé bị cúm ạ. Đi học lại phải qua 5 ngày sau khi phát bệnh, và đồng thời qua 3 ngày sau khi hạ sốt. Ngày phát bệnh và ngày hạ sốt đều không tính nhé.', { narr: 'Bé phát sốt hôm thứ Hai, hạ sốt hôm thứ Sáu.', ...ask('Sớm nhất ngày nào được đi học lại?', [], [
      good('*Thứ Ba tuần sau', 'todoke', 'Tính từ thứ Hai: hết 5 ngày là thứ Bảy. Tính từ thứ Sáu: hết 3 ngày là thứ Hai. かつ = phải đủ cả hai, nên là thứ Ba.', { completes: ['touen'], notes: ['l-influ'] }),
      miss('*Chủ nhật này, vì đã qua 5 ngày', 'todoke', 'Mới đủ một điều kiện. かつ đòi cả hai: 3 ngày sau hạ sốt là tới hết thứ Hai.', { notes: ['l-influ'] }),
      odd('*Thứ Hai tuần sau', 'todoke', 'Thứ Hai mới là ngày thứ ba sau hạ sốt. Phải qua hết ngày đó.', { notes: ['l-influ'] })]) }),
    todoke: scene('en', 1510, sensei, 'アンちゃん、元気になってよかったです。登園届はお持ちですか。うちの園は保護者の方のご記入で結構ですが、病気によっては、お医者さんの意見書が必要なものもあるんです。', 'Bé An khỏe lại rồi, mừng quá. Anh/chị có mang giấy đi học lại không? Trường mình thì phụ huynh tự điền là được, nhưng tùy bệnh có loại cần giấy của bác sĩ.', cloze('Đưa giấy cho cô.', '登園届です。熱が下がってから＿＿経ちました。', [], [
      good('丸三日', 'fin', '丸三日 = trọn ba ngày. Thứ Bảy, Chủ nhật, thứ Hai.', { notes: ['v-touen'] }), miss('三日目が', 'fin', '三日目 = ngày thứ ba, tức là chưa trọn.', { notes: ['v-touen'] }), miss('三日ぶりに', 'fin', '三日ぶりに = lần đầu sau ba ngày.', { notes: ['v-touen'] })])),
    fin: scene('en', 1510, sensei, 'いってらっしゃい。今日はお散歩に行きますから、夕方、楽しいお話ができると思いますよ。', 'Anh/chị đi làm nhé. Hôm nay lớp đi dạo, chiều chắc sẽ có chuyện vui để kể đấy.', { narr: 'Bé An chạy vào lớp, không ngoái lại. Người đứng ở cửa lâu nhất là bạn.', end: true }),
  },
  notes: {
    'v-hitchaku': vocab('必着／消印有効', 'Phải tới nơi trước hạn / tính theo dấu bưu điện.'),
    'v-shurou': vocab('就労証明書／勤務先', 'Giấy chứng nhận đi làm / nơi làm việc. Mỗi người một tờ.'),
    'v-tensu': vocab('選考／点数／希望園', 'Xét chọn / điểm / trường đăng ký. Cách tính điểm mỗi thành phố một khác.'),
    'p-kanou': phrase('〜までにご用意いただくことは可能でしょうか', 'Nhờ chuẩn bị giấy tờ có hạn, mềm và rõ.'),
    'v-narashi': vocab('慣らし保育／復帰', 'Giai đoạn cho bé làm quen / đi làm lại. Thời gian tùy trường, tùy bé.'),
    'v-mochimono': vocab('フード付き／割れ物／不可', 'Có mũ trùm / đồ dễ vỡ / không được.'),
    'p-kanemasu': phrase('〜ができかねます', 'Không thể làm. Nghe mềm nhưng là từ chối hẳn.'),
    'v-renrakucho': vocab('連絡帳／機嫌／お迎え', 'Sổ liên lạc / tâm trạng của bé / đón.'),
    'p-omukae': phrase('お迎えをお願いしておりまして…', 'Câu bỏ lửng, nghĩa là: xin tới đón ngay.'),
    'p-soutai': phrase('早退させていただけますか', 'Xin về sớm. Kèm lý do và việc đã bàn giao.'),
    'p-tasukaru': phrase('〜していただけると助かります', 'Mong anh/chị làm giúp. Đề nghị rất khẽ nhưng là thật.'),
    'v-touen': vocab('登園届／意見書／丸三日', 'Giấy đi học lại do phụ huynh điền / giấy của bác sĩ / trọn ba ngày.'),
    'l-influ': { ...life('Bị cúm thì nghỉ nhà trẻ bao lâu', 'Qua 5 ngày sau khi phát bệnh, và qua 3 ngày sau khi hạ sốt, phải đủ cả hai. Ngày phát bệnh và ngày hạ sốt không tính. Giấy tờ nộp khi đi học lại tùy thành phố, tùy trường.', 'https://www.city.minato.tokyo.jp/documents/171282/infulutouenkizyunr511.pdf'), checkedAt: '2026-12-23' },
  },
});
