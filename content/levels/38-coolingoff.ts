import { ask, cloze, form, good, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const sales = '訪問販売員', sodan = '相談員', tencho = 'サロン店長', mai = 'マイ';
const checkedAt = '2026-12-23';
export default level({
  id: '38-coolingoff', chapter: 8, rate: 1.33, timer: 14, title: 'Tám ngày để đổi ý', titleJa: 'クーリング・オフ',
  intro: 'Hôm nay là thứ Sáu 18/12. Thứ Bảy vừa rồi, 12/12, bạn đi thử 痩身エステ giá 500 yên, bị thuyết phục suốt hai tiếng và lỡ ký gói 6 tháng. Tiền đã trả bằng thẻ. Bạn muốn bỏ. Và đúng lúc này chuông cửa reo.',
  missions: [main('cancel', 'Hủy được hợp đồng thẩm mỹ'), main('refuse', 'Từ chối dứt khoát người bán hàng'), side('deadline', 'Tính đúng hạn cuối'), side('letter', 'Viết thông báo đủ nội dung'), side('friend', 'Khuyên bạn bè cho đúng')],
  places: {
    hall: { theme: 'corridor', width: 2000, props: [prop('door', 480, '202'), prop('door', 1300, '203'), prop('plant', 1540), prop('window', 1780)], npcs: [npc(sales, 'suit', 1000, { id: 'sales', label: 'Người bán hàng' })] },
    room: { theme: 'room', width: 2000, props: [prop('window', 420), prop('table', 800, '', { id: 'table', label: 'Hợp đồng trên bàn' }), prop('boxes', 1080, '美容液', { id: 'box', label: 'Hộp mỹ phẩm chưa mở' }), prop('phone', 1420, '', { id: 'phone', label: 'Điện thoại' }), prop('clock', 1240)] },
    post: { theme: 'office', width: 2100, props: [prop('machine', 480, '番号札', { c: '#d9603f' }), prop('seats', 820, '', { c: '#d9603f', w: 190 }), prop('counter', 1320, '郵便窓口', { w: 420, c: '#d9603f', id: 'yubin', label: 'Quầy bưu điện' }), prop('plant', 1700)], npcs: [npc('郵便局員', 'clerkA', 1320, { behind: true })] },
    cafe: { theme: 'diner', width: 1900, props: [prop('window', 520), prop('table', 1000, ''), prop('counter', 1500, 'レジ', { w: 280, c: '#b3392d' })], npcs: [npc(mai, 'friend', 1190)] },
  },
  signs: {
    table: { title: 'Hợp đồng thẩm mỹ (trích)', ja: '契約日・書面受領日：令和8年12月12日\nコース：痩身6か月　240,000円\n関連商品：美容液セット　60,000円\n支払方法：クレジットカード（一括）', narr: 'Dài hơn 1 tháng, tổng trên 50.000 yên. Trang sau có khung chữ đỏ về クーリング・オフ mà hôm đó không ai nhắc tới.', notes: ['v-keiyaku'] },
    box: { title: 'Nhãn trên hộp', ja: '美容液セット\n開封後はお早めにお使いください', narr: 'Vẫn còn nguyên niêm phong.', notes: ['v-kaifu'] },
  },
  start: 'bell',
  scenes: {
    bell: scene('hall', 865, sales, 'お忙しいところ失礼します。水道局のほうから、このアパートの水質検査で回っておりまして。他のお部屋の皆さんにはもうご協力いただいていますので、五分だけ、お台所の蛇口を拝見できますか。', 'Xin lỗi đã làm phiền. Tôi từ phía sở nước tới, đang đi kiểm tra chất lượng nước của chung cư. Các phòng khác đều hợp tác rồi, cho tôi xem vòi nước trong bếp năm phút thôi được không ạ?', { narr: 'Bạn nói chuyện qua cửa hé, móc xích vẫn cài.', ...ask('Bạn đáp thế nào?', [], [
      good('水道局の職員の方ですか。会社名と、ご用件をはっきり教えてください。', 'pitch', '水道局のほうから chỉ nghĩa là "từ phía sở nước", không phải "là người của sở nước". Hỏi thẳng là lộ.', { notes: ['p-houkara'] }),
      miss('皆さんが協力しているなら、どうぞ。', 'pitch', 'Câu "phòng khác làm hết rồi" là chiêu. Đã cho vào nhà thì khó mời ra.', { notes: ['p-houkara'] }),
      odd('今、手が離せないので、また今度にしてください。', 'pitch', 'Nghe như lần sau thì được. Họ sẽ quay lại.', { notes: ['p-houkara'] })]) }),
    pitch: scene('hall', 865, sales, '失礼しました、正確には浄水器のご案内です。今日お決めいただければ、本体は無料、工事費の二万円もサービスいたします。お客様には、フィルター代として、月々三千八百円を六十回お支払いいただくだけですので。', 'Xin lỗi, chính xác thì tôi giới thiệu máy lọc nước. Quyết định hôm nay thì thân máy miễn phí, tặng luôn 20.000 yên công lắp đặt. Anh/chị chỉ cần trả tiền lõi lọc 3.800 yên mỗi tháng, 60 lần là xong.', form('Tính xem "miễn phí" này giá bao nhiêu.', [
      ['支払いの総額', '228,000円/38,000円/45,600円/20,000円', 0], ['払い終わるまで', '五年/六か月/一年/六年', 0], ['今日決めないと', '特典がなくなると言って急がせている/法律で契約できなくなる', 0]], [],
      good('*Tính ra ngay', 'refuse1', '3.800 × 60 = 228.000 yên, trả trong năm năm. 本体は無料 chỉ là cách nói.', { notes: ['v-sogaku'] }),
      miss('*Tính nhầm', 'refuse1', '3.800 yên × 60 lần = 228.000 yên. 60 tháng là 5 năm.', { notes: ['v-sogaku'] }))),
    refuse1: scene('hall', 865, sales, 'こちらのお水、一度飲んでいただければ違いが分かりますよ。お体のためにも、ご家族のためにも、皆さん始めてよかったとおっしゃいます。では、とりあえずお試しということで、お申し込みだけ書いておきましょうか。', 'Nước này uống thử một lần là thấy khác ngay. Vì sức khỏe, vì gia đình, ai cũng nói may mà đã dùng. Vậy tạm coi như dùng thử, mình cứ viết đơn đăng ký trước nhé?', ask('Chọn câu từ chối không thể hiểu khác đi.', [], [
      good('買いません。契約するつもりはありませんので、お引き取りください。', 'refuse2', 'Nói rõ "không mua, không ký" và "mời về". Sau câu này, họ không được chào mời tiếp.', { notes: ['p-hikitori'] }),
      odd('結構です。', 'refuse2', 'Đủ nghĩa từ chối, nhưng 結構です cũng có thể bị cố tình hiểu thành "được, tốt". Nói 買いません cho chắc.', { notes: ['p-hikitori'] }),
      odd('主人に聞いてみないと、分かりません。', 'refuse2', 'Họ sẽ hỏi: "Vậy khi nào chồng chị về?" rồi quay lại.', { notes: ['p-hikitori'] }),
      miss('お試しだけなら、いいですよ。', 'refuse2', 'お申し込み là đơn đăng ký mua, không phải dùng thử.', { notes: ['p-hikitori'] })])),
    refuse2: scene('hall', 865, sales, 'そうおっしゃらずに。では、月々三千円ではいかがでしょう。私も今月あと一件で目標達成なんです。お話だけでも、もう少し聞いていただけませんか。', 'Anh/chị đừng nói vậy. Thế 3.000 yên một tháng thì sao ạ? Tháng này tôi chỉ thiếu một hợp đồng nữa là đạt chỉ tiêu. Nghe tôi nói thêm chút thôi được không?', cloze('Nhắc luật một cách bình tĩnh.', 'はっきりお断りしました。断った人への＿＿は、法律で禁止されているはずです。', [], [
      good('再勧誘', 'room', 'Luật 特定商取引法 cấm chào mời tiếp người đã từ chối. Thường nói tới đây là họ rút.', { completes: ['refuse'], notes: ['v-saikanyu'] }),
      miss('再契約', 'room', '再契約 = ký lại hợp đồng. Bạn có ký lần nào đâu.', { completes: ['refuse'], notes: ['v-saikanyu'] }),
      miss('再検査', 'room', '再検査 = kiểm tra lại, hay gặp ở giấy khám sức khỏe.', { completes: ['refuse'], notes: ['v-saikanyu'] })])),
    room: scene('room', 600, '', '', '', { narr: 'Người bán hàng bỏ đi. Còn lại chuyện cái hợp đồng thẩm mỹ.', ...walk('Xem lại hợp đồng, rồi gọi 188.', { phone: 'call' }) }),
    call: scene('room', 1285, sodan, '消費生活センターです。エステのように、期間が一か月を超えて、総額が五万円を超える契約でしたら、法律で決められた書面を受け取った日を一日目と数えて、八日以内なら、理由を問わずに解約できます。書面は、いつお受け取りになりましたか。', 'Trung tâm tiêu dùng xin nghe. Hợp đồng như thẩm mỹ, kéo dài trên một tháng và tổng trên 50.000 yên thì tính ngày nhận giấy tờ theo luật là ngày thứ nhất, trong vòng 8 ngày được hủy không cần lý do. Anh/chị nhận giấy khi nào ạ?', form('Trả lời và tính hạn cuối.', [
      ['書面を受け取った日', '12月12日/12月18日/12月5日', 0], ['クーリング・オフできる最後の日', '12月19日/12月20日/12月18日/12月26日', 0], ['契約の合計（関連商品を含む）', '300,000円/240,000円/60,000円', 0]], [],
      good('*Còn đúng một ngày', 'how', 'Ngày nhận giấy là ngày 1, nên 12 + 7 = 19/12. Rất nhiều người đếm thành 20.', { completes: ['deadline'], notes: ['l-coolingoff'] }),
      miss('*Tính lệch', 'how', '受け取った日を一日目と数えて: 12/12 là ngày 1, ngày 8 là 19/12. Tổng gồm cả mỹ phẩm: 300.000 yên.', { notes: ['l-coolingoff'] }))),
    how: scene('room', 1285, sodan, 'でしたら、まだ間に合います。通知は、はがきなどの書面でも、メールなどの電磁的記録でも有効です。期限までに出していれば、届くのが後になっても構いません。ただ、後で「受け取っていない」と言われないように、発信した記録が残る方法でお願いします。', 'Vậy là vẫn kịp. Thông báo bằng giấy như bưu thiếp hay bằng dữ liệu điện tử như email đều có hiệu lực. Miễn là gửi đi trong hạn, tới nơi muộn hơn cũng không sao. Nhưng để sau này họ không nói "chưa nhận được", hãy dùng cách có lưu lại bằng chứng gửi.', ask('Bạn chọn cách nào?', [], [
      good('*Viết bưu thiếp, photo hai mặt, chiều nay gửi 特定記録郵便', 'box', 'Có bản sao và có dấu vết ngày gửi. Email cũng được, nhớ chụp màn hình.', { notes: ['v-tokutei'] }),
      miss('*Gọi điện cho tiệm báo hủy ngay hôm nay', 'box', 'Lời nói không để lại bằng chứng. Luật nói tới văn bản hoặc dữ liệu điện tử.', { notes: ['v-tokutei'] }),
      odd('*Bỏ bưu thiếp thường vào thùng thư', 'box', 'Vẫn là văn bản, nhưng nếu họ chối là chưa nhận thì bạn không có gì để đưa ra.', { notes: ['v-tokutei'] }),
      miss('*Chờ tuần sau tới tiệm nói chuyện trực tiếp', 'box', 'Mai là hết hạn rồi.', { notes: ['v-tokutei'] })])),
    box: scene('room', 1285, sodan, 'それから、一緒に買われた美容液ですが、サービスに必要だと言われて買ったものなら、関連商品として同時に解約できます。ただし、化粧品のような消耗品は、開けて使ってしまうと、その分は対象外になることがあります。今は、どういう状態でしょうか。', 'Còn bộ serum mua kèm, nếu họ nói là cần cho dịch vụ thì được hủy cùng với tư cách hàng liên quan. Tuy nhiên đồ tiêu hao như mỹ phẩm, đã mở dùng rồi thì phần đó có thể không được tính. Hiện nó đang thế nào ạ?', ask('Bạn đáp thế nào?', [], [
      good('まだ開けていません。このまま使わずに、保管しておきます。', 'fields', 'Giữ nguyên niêm phong. Hủy hợp đồng thì trả lại, phí gửi trả do bên bán chịu.', { notes: ['v-kaifu'] }),
      miss('もったいないので、期限の明日までに少し使ってみます。', 'fields', '開けて使ってしまうと対象外: mở ra là có thể mất quyền trả phần đó.', { notes: ['v-kaifu'] }),
      miss('美容液は店で買ったので、別の契約ですよね。', 'fields', 'Được bảo là cần cho liệu trình thì là 関連商品, hủy cùng được.', { notes: ['v-kaifu'] })])),
    fields: scene('room', 1285, sodan, 'はがきには、契約を特定できる情報を書いてください。理由は書く必要はありません。それと、クレジットで支払われているなら、販売会社だけでなく、カード会社にも同じ日に通知を出してくださいね。', 'Trên bưu thiếp, hãy ghi thông tin để xác định được hợp đồng. Không cần ghi lý do. Và nếu đã trả bằng thẻ thì không chỉ công ty bán mà cả công ty thẻ cũng phải gửi thông báo cùng ngày nhé.', form('Điền nội dung bưu thiếp.', [
      ['契約年月日', '令和8年12月12日/令和8年12月18日', 0], ['商品名', '痩身6か月コース・美容液セット/痩身6か月コースのみ', 0], ['解約の理由', '書かない/「お金がないため」と書く/「効果がないため」と書く', 0], ['送り先', '販売会社とカード会社/販売会社だけ/カード会社だけ', 0]], [],
      good('*Đủ nội dung', 'write', 'Không ghi lý do thì họ cũng không có gì để cãi. Gửi cả hai nơi để chặn trừ tiền.', { completes: ['letter'], notes: ['v-tsuchi'] }),
      miss('*Còn thiếu sót', 'write', 'Ngày ký 12/12, ghi cả mỹ phẩm, không cần lý do, gửi cả tiệm lẫn công ty thẻ.', { notes: ['v-tsuchi'] }))),
    write: scene('room', 800, '', '', '', order('Viết câu chính trên bưu thiếp.', '上記の契約を/解除します。/つきましては、/支払済みの三十万円を/速やかに/返金してください', [],
      good('*Ngắn, rõ, đúng thể thức', 'post', '契約を解除します là câu tuyên bố, không phải nhờ vả. つきましては = do vậy, kính mong.', { notes: ['p-kaijo'] }),
      miss('*Câu bị lộn', 'post', '契約を解除します trước, rồi つきましては và yêu cầu hoàn tiền.', { notes: ['p-kaijo'] }))),
    post: scene('post', 500, '', '', '', { narr: 'Chiều cùng ngày. Hạn là mai, nhưng mai là thứ Bảy, nhiều quầy bưu điện đóng cửa. Bạn đã photo hai mặt cả hai tấm bưu thiếp.', ...walk('Ra quầy bưu điện gửi.', { yubin: 'post2' }) }),
    post2: scene('post', 1185, '郵便局員', 'はがき二枚ですね。特定記録ですと、差し出した記録が残って、配達の状況もネットで確認できますが、郵便受けへのお届けで、受け取りの印鑑やサインはいただきません。相手の受け取りまで記録したい場合は、簡易書留になりますが、どうなさいますか。', 'Hai tấm bưu thiếp ạ. Với 特定記録 thì có lưu việc đã gửi và tra được tình trạng phát trên mạng, nhưng chỉ bỏ vào hòm thư, không lấy dấu hay chữ ký người nhận. Nếu muốn ghi lại cả việc người nhận đã nhận thì là 簡易書留, anh/chị chọn thế nào ạ?', { narr: 'Thứ luật cần là bằng chứng bạn đã gửi trong hạn. Bạn muốn chọn loại đủ dùng.', ...ask('Bạn đáp thế nào?', [], [
      good('出した日の記録が残れば十分ですので、二枚とも特定記録でお願いします。', 'shop', 'Quan trọng là ngày gửi, nên 特定記録 là đủ. 簡易書留 cũng tốt, đắt hơn một chút.', { notes: ['v-tokutei'] }),
      miss('普通のはがきで結構です。切手だけ貼ってください。', 'shop', 'Gửi thường thì không có dấu vết gì. Đừng tiết kiệm ở bước này.', { notes: ['v-tokutei'] }),
      miss('一枚だけ特定記録で、もう一枚は来週出します。', 'shop', 'Hạn cuối là ngày mai, và cần gửi hai nơi cùng ngày.', { notes: ['v-tokutei'] })]) }),
    shop: scene('room', 1285, tencho, 'おはがき、拝見しました。ただ、お客様の場合は特別価格でのご契約ですので、クーリング・オフの対象外なんですよ。どうしてもとおっしゃるなら、解約料として二割の六万円を引いて、二十四万円のご返金になります。', 'Chúng tôi đã xem bưu thiếp. Nhưng trường hợp của anh/chị là hợp đồng giá đặc biệt nên không thuộc diện cooling-off. Nếu nhất định muốn hủy thì trừ 20% phí hủy là 60.000 yên, hoàn lại 240.000 yên.', { narr: '22/12, tiệm gọi tới.', ...ask('Bạn đáp thế nào?', [], [
      good('特別価格でも、法律上の期間内に通知していますので、全額の返金をお願いします。', 'shop2', 'Giảm giá không làm mất quyền. Trong hạn 8 ngày thì không có phí hủy.', { notes: ['p-zengaku'] }),
      odd('六万円は高いので、三万円にしていただけませんか。', 'shop2', 'Bạn đang mặc cả một khoản không phải trả.', { notes: ['p-zengaku'] }),
      miss('対象外なら仕方ないですね。二十四万円で結構です。', 'shop2', 'Họ nói sai luật. Bị nói dối là không hủy được thì hạn 8 ngày thậm chí còn được kéo dài.', { notes: ['p-zengaku'] })]) }),
    shop2: scene('room', 1285, tencho, 'そうですか…。でしたら、せっかくのご縁ですし、解約ではなく、一年間お休みという形はいかがでしょう。その間はお金もかかりませんし、いつでも再開できます。お返事は、今この電話でいただければと思います。', 'Vậy ạ... Thế thì, cũng là cái duyên, thay vì hủy mình tạm nghỉ một năm nhé? Trong thời gian đó không mất tiền, lúc nào cũng quay lại được. Mong anh/chị trả lời ngay trong cuộc gọi này.', { narr: '300.000 yên của bạn vẫn đang nằm ở tiệm.', ...ask('Bạn đáp thế nào?', [], [
      good('休会ではなく、契約の解除を通知しました。返金がなければ、消費生活センターに入ってもらいます。', 'cafe', 'Không để đổi "hủy" thành "tạm nghỉ". Trung tâm có thể đứng ra thương lượng giúp.', { completes: ['cancel'], notes: ['p-kyukai'] }),
      miss('お金がかからないなら、とりあえずお休みでお願いします。', 'cafe', '"Tạm nghỉ" nghĩa là hợp đồng vẫn còn, 300.000 yên vẫn ở tiệm.', { notes: ['p-kyukai'] }),
      odd('少し考えて、来月お返事します。', 'cafe', 'Bạn đã quyết và đã gửi thông báo. Kéo dài chỉ có lợi cho họ.', { notes: ['p-kyukai'] })]) }),
    cafe: scene('cafe', 1055, mai, '全額戻ってきたんだ、よかったね！ねえ、実は私も、先週スマホの広告で見た化粧品を買ったら、毎月届く定期コースだったの。これも八日以内だから、クーリング・オフで返せるよね？', 'Lấy lại đủ tiền rồi à, tốt quá! Này, thật ra tuần trước mình mua mỹ phẩm thấy trên quảng cáo điện thoại, hóa ra là gói định kỳ gửi hằng tháng. Cái này cũng trong 8 ngày nên trả bằng cooling-off được nhỉ?', ask('Bạn khuyên thế nào?', [], [
      good('通販にはクーリング・オフがないんだ。まず返品や解約の条件を確かめて、困ったら188に相談して。', 'fin', 'Tự mình vào mạng đặt mua thì không có cooling-off. Có trả được không là theo điều kiện ghi trên trang bán.', { completes: ['friend'], notes: ['l-tsuhan'] }),
      miss('うん、今日はがきを出せば大丈夫だよ。', 'fin', 'Cooling-off không áp dụng cho 通信販売. Gửi bưu thiếp cũng không tự động hủy được.', { notes: ['l-tsuhan'] }),
      miss('ネットの買い物は、何があっても返せないよ。', 'fin', 'Không hẳn. Nếu trang bán không ghi điều kiện trả hàng thì vẫn có thể trả trong 8 ngày, tự chịu phí gửi.', { notes: ['l-tsuhan'] })])),
    fin: scene('cafe', 1055, mai, 'そっか、買う前に、解約の条件まで読まないといけないんだね。五百円のお試しにつられて、危うく三十万円払うところだったって話、後輩にもしてあげてよ。', 'Ra vậy, trước khi mua phải đọc cả điều kiện hủy nhỉ. Chuyện bị dụ bởi gói thử 500 yên mà suýt mất 300.000 yên, cậu kể cho mấy đứa em nghe luôn đi.', { narr: 'Bạn cất bản photo bưu thiếp vào kẹp hồ sơ. Người ta khuyên giữ năm năm.', end: true }),
  },
  notes: {
    'p-houkara': phrase('〜のほうから参りました', 'Nghe như người của cơ quan đó nhưng không khẳng định gì. Hỏi lại tên công ty và mục đích.'),
    'v-sogaku': vocab('総額／月々〜円を〜回／本体無料', 'Tổng tiền / mỗi tháng ... yên, ... lần / thân máy miễn phí. Luôn nhân ra tổng.'),
    'p-hikitori': phrase('契約するつもりはありませんので、お引き取りください', 'Từ chối dứt khoát. お引き取りください = xin mời về.'),
    'v-saikanyu': vocab('勧誘／再勧誘', 'Chào mời / chào mời lại. 特定商取引法 cấm chào mời lại người đã nói không mua khi bán tận nhà.'),
    'v-keiyaku': vocab('書面受領日／関連商品／一括', 'Ngày nhận giấy tờ / hàng bán kèm / trả một lần.'),
    'v-kaifu': vocab('開封／未開封／消耗品', 'Đã mở / chưa mở / đồ tiêu hao.'),
    'v-tokutei': vocab('特定記録／簡易書留／発信', 'Gửi có ghi nhận việc gửi / gửi bảo đảm có xác nhận người nhận / gửi đi.'),
    'v-tsuchi': vocab('通知／電磁的記録', 'Thông báo / dữ liệu điện tử (email, biểu mẫu trên web).'),
    'p-kaijo': phrase('上記の契約を解除します。つきましては…', 'Câu chính của thông báo cooling-off.'),
    'p-zengaku': phrase('法律上の期間内ですので、全額の返金をお願いします', 'Dựa vào luật, không tranh cãi chuyện giá.'),
    'p-kyukai': phrase('休会ではなく、解除を通知しました', 'Giữ nguyên yêu cầu khi đối phương đổi sang phương án khác.'),
    'l-coolingoff': { ...life('クーリング・オフ', 'Bán tận nhà, chào mời qua điện thoại, thẩm mỹ (trên 1 tháng và trên 50.000 yên): 8 ngày, tính cả ngày nhận giấy tờ. Gửi bằng văn bản hoặc email, giữ bản sao. Bị nói dối hay dọa nên không hủy được thì quá hạn vẫn hủy được.', 'https://www.kokusen.go.jp/soudan_now/data/coolingoff.html'), checkedAt },
    'l-tsuhan': { ...life('Mua trên mạng không có cooling-off', 'Trả hàng theo điều kiện ghi trên trang bán. Nếu không ghi gì thì trả được trong 8 ngày kể cả ngày nhận hàng, người mua chịu phí gửi.', 'https://www.kokusen.go.jp/soudan_now/data/coolingoff.html'), checkedAt },
  },
});
