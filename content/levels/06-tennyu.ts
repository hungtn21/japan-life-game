import { ask, form, good, level, life, main, miss, npc, odd, phrase, prop, scene, side, vocab } from './_dsl';

const annai = '案内係', mado = '窓口の人';
export default level({
  id: '06-tennyu', chapter: 2, rate: 1, title: 'Đăng ký địa chỉ mới', titleJa: '市役所で転入届',
  intro: 'Bạn chuyển từ Yokohama tới thành phố さくら ngày 12/12. Hôm nay là 22/12. Trong túi có 転出証明書 xin từ nơi ở cũ và thẻ 在留カード. Bạn sống một mình.',
  missions: [main('submit', 'Nộp được 転入届'), main('card', 'Có địa chỉ mới trên 在留カード'), side('form', 'Điền tờ khai đúng ngay lần đầu'), side('number', 'Tới đúng quầy khi được gọi số'), side('kokuho', 'Làm luôn bảo hiểm y tế')],
  places: { main: { theme: 'office', width: 2700,
    props: [prop('board', 420, '総合案内', { w: 220, c: '#5b9a74' }), prop('machine', 800, '番号札', { id: 'ticket', label: 'Máy lấy số', c: '#5b9a74' }), prop('desk', 1090, '記入台', { id: 'desk', label: 'Bàn điền giấy' }), prop('seats', 1380, '', { w: 190, c: '#e0a020' }), prop('counter', 1720, '1 税金', { w: 240, c: '#7b6aa8', id: 'w1', label: 'Quầy 1', stand: 1590 }), prop('counter', 2020, '3 住民', { w: 240, c: '#5b9a74', id: 'w3', label: 'Quầy 3', stand: 1870 }), prop('counter', 2320, '7 年金', { w: 240, c: '#2f6fb5', id: 'w7', label: 'Quầy 7', stand: 2180 }), prop('plant', 600), prop('clock', 1380), prop('poster', 250, 'マイナンバー\nカード\n申請受付中', { c: '#e8643c' })],
    npcs: [npc(annai, 'suitF', 470, { id: 'guide', label: 'Người hướng dẫn' }), npc('税務係', 'suit', 1720, { behind: true }), npc(mado, 'clerkB', 2020, { behind: true }), npc('年金係', 'uncle', 2320, { behind: true })] } },
  start: 'guide',
  scenes: {
    guide: scene('main', 330, annai, 'おはようございます。本日はどのようなご用件でしょうか。', 'Xin chào. Hôm nay quý khách đến có việc gì ạ?', ask('Nói lý do tới đây.', ['転入, 転出, 転居 khác nhau.', '転出 = chuyển đi, 転居 = chuyển trong cùng thành phố', 'Bạn từ thành phố khác chuyển tới: 転入.'], [
      good('引っ越してきたので、転入届を出したいんですが。', 'instruct', '転入届: chuyển từ nơi khác tới. 引っ越してきた có hướng "tới đây".', { notes: ['v-tennyu', 'l-14days'] }),
      miss('引っ越してきたので、転出届を出したいんですが。', 'instruct', '転出届 là giấy báo chuyển đi, nộp ở nơi cũ. Người hướng dẫn hỏi lại rồi đoán ra ý bạn.', { notes: ['v-tennyu', 'l-14days'] }),
      miss('引っ越してきたので、転居届を出したいんですが。', 'instruct', '転居届 dùng khi chuyển nhà trong cùng một thành phố.', { notes: ['v-tennyu', 'l-14days'] })])),
    instruct: scene('main', 330, annai, 'では、あちらの記入台で用紙にご記入のうえ、番号札を取ってお待ちください。', 'Vậy mời quý khách điền giấy ở bàn đằng kia, sau đó lấy số và đợi ạ.', ask('Làm gì trước?', ['〜のうえ = sau khi làm xong', '記入 = điền, 番号札 = thẻ số', 'Điền xong rồi mới lấy số.'], [
      good('*Tới bàn điền giấy', 'fill', 'ご記入のうえ = sau khi điền xong. Rồi mới tới 番号札.', { spot: 'desk', notes: ['p-noue2'] }),
      miss('*Lấy số trước', 'early', 'Thứ tự trong câu: điền giấy, rồi lấy số.', { spot: 'ticket', notes: ['p-noue2'] })])),
    early: scene('main', 800, '', '', '', { narr: 'Số của bạn được gọi khi tờ khai còn trắng tinh. Bạn đành đi điền giấy rồi lấy số lại.', next: 'fill' }),
    fill: scene('main', 960, '', '', '', { narr: 'Nhớ lại: hôm nay 22/12, chuyển tới ngày 12/12, từ Yokohama, sống một mình.', ...form('Điền tờ 住民異動届.', [['届出日', '12月22日/12月12日', 0], ['異動日', '12月12日/12月22日/12月26日', 0], ['前の住所', '横浜市/さくら市', 0], ['世帯主', '本人/大家さん/会社', 0], ['続柄', '本人/子/同居人', 0]], ['届出日 = ngày nộp giấy, 異動日 = ngày chuyển nhà', '世帯主 = chủ hộ, 続柄 = quan hệ với chủ hộ'],
      good('*Tờ khai chính xác', 'wait', '異動日 là ngày thực sự chuyển nhà. Sống một mình thì 世帯主 là 本人, 続柄 cũng là 本人.', { completes: ['form'], notes: ['v-setai'] }), miss('*Tờ khai có chỗ sai', 'redo', 'Hay nhầm nhất: 届出日 (ngày nộp) và 異動日 (ngày chuyển).', { notes: ['v-setai'] })) }),
    redo: scene('main', 960, '', '', '', { narr: 'Bạn phát hiện viết nhầm, gạch hai đường, viết lại bên trên và nộp một tờ khai hơi chi chít.', next: 'wait' }),
    wait: scene('main', 1300, 'アナウンス', 'お待たせいたしました。番号札、四十七番の方、三番窓口までお越しください。', 'Xin lỗi đã để quý khách đợi. Mời quý khách số 47 tới quầy số 3.', { narr: 'Bạn lấy số xong, ngồi chờ. Thẻ của bạn ghi: 47.', ...ask('Đi đâu?', ['四十七 = 47, là bạn.', '三番窓口 = quầy số mấy?', '三 = 3.'], [
      good('*Quầy 3', 'papers', '三番窓口 = quầy số 3. 47 là số của bạn, không phải số quầy.', { spot: 'w3', completes: ['number'], notes: ['p-okoshi'] }),
      miss('*Quầy 7', 'wrongw', '四十七 là số thứ tự. Quầy là 三番.', { spot: 'w7', notes: ['p-okoshi'] }),
      miss('*Quầy 1', 'wrongw', 'Quầy là 三番 (số 3).', { spot: 'w1', notes: ['p-okoshi'] })]) }),
    wrongw: scene('main', 1870, '年金係', '四十七番の方は、三番ですね。お隣です。', 'Số 47 thì ở quầy số 3 ạ. Ngay bên cạnh.', { next: 'papers' }),
    papers: scene('main', 1870, mado, '転出証明書と在留カードをお預かりします。世帯主はご本人様でよろしいでしょうか。', 'Tôi xin nhận giấy chuyển đi và thẻ cư trú ạ. Chủ hộ là chính quý khách đúng không ạ?', ask('Bạn đáp thế nào?', ['世帯主 = chủ hộ', '〜でよろしいでしょうか = ... đúng không ạ', 'Bạn sống một mình.'], [
      good('はい、一人暮らしです。', 'insurance', 'Sống một mình thì mình là 世帯主.', { completes: ['submit'], notes: ['p-yoroshii'] }),
      miss('いいえ、大家さんです。', 'insurance', '大家さん là chủ nhà cho thuê, không phải 世帯主.', { completes: ['submit'], notes: ['p-yoroshii'] }),
      good('すみません、「せたいぬし」とは何ですか。', 'insurance', 'Không biết thì hỏi 〜とは何ですか. Ở cơ quan nhà nước, hỏi lại luôn tốt hơn trả lời bừa.', { completes: ['submit'], notes: ['p-yoroshii'] })])),
    insurance: scene('main', 1870, mado, '国民健康保険の加入手続きは、お済みでしょうか。', 'Quý khách đã làm xong thủ tục tham gia bảo hiểm y tế quốc dân chưa ạ?', ask('Bạn đáp thế nào?', ['お済み và お住まい nghe hơi giống nhau.', '済む = xong', 'Bạn chưa làm.'], [
      good('いえ、まだです。今日、一緒にできますか。', 'result', 'お済みですか = đã xong chưa. Hỏi luôn 一緒にできますか để đỡ phải tới lần nữa.', { completes: ['kokuho'], notes: ['p-osumi'] }),
      miss('はい、さくら市に住んでいます。', 'result', 'Nhầm お済み (đã xong) với お住まい (nơi ở).', { notes: ['p-osumi'] }),
      odd('まだです。', 'result', 'Đúng, nhưng nếu nói thêm muốn làm luôn thì tiện cho cả hai.', { completes: ['kokuho'], notes: ['p-osumi'] })])),
    result: scene('main', 1870, mado, '在留カードの裏面に新しい住所を記載いたしましたので、お間違いがないかご確認ください。', 'Tôi đã ghi địa chỉ mới vào mặt sau thẻ cư trú, mời quý khách kiểm tra xem có sai không ạ.', ask('Bạn làm gì?', ['裏面 = mặt sau', '記載 = ghi vào', 'Kiểm tra tại chỗ, sai thì sửa luôn được.'], [
      good('*Lật mặt sau thẻ, đọc kỹ địa chỉ', 'fin', '裏面 (うらめん) = mặt sau. Kiểm tra ngay tại quầy, sai thì sửa luôn.', { completes: ['card'], notes: ['v-uramen'] }),
      odd('*Nhìn mặt trước rồi gật đầu', 'fin', 'Địa chỉ mới ghi ở mặt sau (裏面), mặt trước không đổi.', { completes: ['card'], notes: ['v-uramen'] }),
      miss('*Cất thẻ vào ví, về cho kịp giờ', 'fin', 'Nên kiểm tra ngay. Về nhà mới thấy sai thì phải quay lại.', { completes: ['card'], notes: ['v-uramen'] })])),
    fin: scene('main', 1870, mado, 'これで手続きは以上です。お疲れ様でした。', 'Thủ tục đến đây là xong ạ. Quý khách vất vả rồi.', { narr: 'Từ hôm nay, bạn chính thức là người dân thành phố さくら.', end: true }),
  },
  notes: {
    'v-tennyu': vocab('転入届／転出届／転居届', 'Chuyển tới / chuyển đi / chuyển trong cùng thành phố.'),
    'p-noue2': phrase('ご記入のうえ、お待ちください', 'Aのうえ、B = làm A xong rồi B. Rất hay gặp ở cơ quan, ngân hàng.'),
    'v-setai': vocab('世帯主／続柄／異動日', 'Chủ hộ / quan hệ với chủ hộ / ngày chuyển nhà.'),
    'p-okoshi': phrase('〜番窓口までお越しください', 'お越しください = xin mời tới. Nghe kỹ: số thứ tự nói trước, số quầy nói sau.'),
    'p-yoroshii': phrase('〜でよろしいでしょうか', 'Câu xác nhận. Đúng thì はい, không hiểu thì 〜とは何ですか.'),
    'p-osumi': phrase('お済みでしょうか', '済む = xong. お食事はお済みですか = đã dùng bữa chưa ạ? Đừng nhầm với お住まい (nơi ở).'),
    'v-uramen': vocab('裏面／表面', 'Mặt sau / mặt trước.'),
    'l-14days': life('Báo địa chỉ trong 14 ngày', 'Trong 14 ngày kể từ khi chuyển vào nhà mới phải ra 市役所/区役所, mang theo 在留カード.', 'https://www.moj.go.jp/isa/applications/procedures/nyuukokukanri10_00023.html'),
  },
});
