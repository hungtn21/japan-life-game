import { ask, cloze, form, good, level, life, main, miss, npc, odd, phrase, prop, scene, side, vocab, walk } from './_dsl';

const mado = '窓口の人';
export default level({
  id: '07-juminhyo', chapter: 2, rate: 1, title: 'Xin giấy 住民票', titleJa: '証明書をもらう',
  intro: 'Công ty cần giấy 住民票. Email ghi: "1通。国籍・在留資格の記載あり。マイナンバーの記載なし。発行から3か月以内のもの。" Bạn Lan còn nhờ lấy hộ một bản cho Lan.',
  missions: [main('paper', 'Lấy được giấy đúng yêu cầu công ty'), main('noMy', 'Giấy không có My Number'), side('lan', 'Xử lý lời nhờ của Lan đúng luật'), side('check', 'Kiểm tra giấy trước khi về')],
  bill: 300, billLabel: 'Lệ phí 住民票',
  places: { main: { theme: 'office', width: 2400,
    props: [prop('desk', 520, '記入台', { id: 'desk', label: 'Bàn điền giấy' }), prop('poster', 800, '証明書は\nコンビニでも\n取れます', { id: 'poster', label: 'Tờ thông báo', c: '#e8643c', w: 160 }), prop('seats', 1080, '', { c: '#e0a020', w: 190 }), prop('counter', 1500, '証明書発行', { w: 360 }), prop('counter', 1960, '会計', { w: 260, c: '#2f6fb5' }), prop('plant', 1260), prop('clock', 1080)],
    npcs: [npc(mado, 'suitF', 1500, { behind: true, id: 'madoguchi', label: 'Quầy cấp giấy' }), npc('会計係', 'uncle', 1960, { behind: true })] } },
  signs: { poster: { title: 'Thông báo', ja: '証明書はコンビニでも取れます。マイナンバーカードをご利用ください。', narr: 'Lần sau có khi khỏi phải xin nghỉ nửa buổi.', notes: ['l-konbini'] } },
  start: 'enter',
  scenes: {
    enter: scene('main', 250, '', '', '', walk('Điền phiếu xin giấy ở 記入台 trước.', { desk: 'fill' }, { blocked: { madoguchi: 'Cần có phiếu xin trước đã.' } })),
    fill: scene('main', 380, '', '', '', { narr: 'Email công ty: 1通, có 国籍・在留資格, không có マイナンバー.', ...form('Điền phiếu xin 住民票.', [['必要な方', '本人のみ/世帯全員', 0], ['通数', '1通/2通/3通', 0], ['国籍・在留資格', '記載する/省略する', 0], ['マイナンバー', '省略する/記載する', 0], ['使いみち', '勤務先に提出/運転免許の申請', 0]], ['記載する = ghi vào, 省略する = bỏ qua', '使いみち = mục đích dùng'],
      good('*Phiếu đúng yêu cầu', 'submit', 'Đọc kỹ 記載あり / 記載なし trong yêu cầu rồi mới đánh dấu.', { notes: ['v-kisai'] }), miss('*Phiếu sai một chỗ', 'fixform', 'So lại với email: có quốc tịch, tư cách lưu trú; không có My Number.', { notes: ['v-kisai'] })) }),
    fixform: scene('main', 380, '', '', '', { narr: 'Bạn dò lại email lần nữa, giật mình sửa cho đúng.', next: 'submit' }),
    submit: scene('main', 1360, mado, 'ご本人確認ができるものをお願いいたします。', 'Xin cho tôi xem giấy tờ xác nhận nhân thân ạ.', ask('Bạn đưa gì?', ['本人確認 = xác nhận đúng là người đó', 'Cần giấy có ảnh.', '在留カード.'], [
      good('*在留カード', 'mynum', '在留カード có ảnh, dùng làm giấy tờ nhân thân.', { notes: ['v-honnin'] }),
      miss('*Danh thiếp công ty', 'mynum', '名刺 không chứng minh được nhân thân. Họ nhắc bạn đưa 在留カード.', { notes: ['v-honnin'] }),
      miss('*Thẻ Suica có in tên', 'mynum', 'Suica không phải giấy tờ nhân thân. Họ nhắc bạn đưa 在留カード.', { notes: ['v-honnin'] })])),
    mynum: scene('main', 1360, mado, '念のため確認ですが、マイナンバーの記載はいかがなさいますか。提出先によっては、記載があると受け取ってもらえない場合がございます。', 'Để chắc chắn tôi xin hỏi, quý khách có muốn ghi My Number không ạ? Tùy nơi nộp, nếu có ghi thì có thể họ không nhận ạ.', ask('Bạn đáp thế nào?', ['記載 = ghi vào', '受け取ってもらえない = họ không nhận cho', 'Email yêu cầu 記載なし.'], [
      good('記載なしでお願いします。', 'lan', '〜なしで = không có. Đúng như công ty yêu cầu.', { completes: ['noMy'], notes: ['p-nashide'] }),
      miss('記載ありでお願いします。', 'lan', 'Công ty yêu cầu không ghi My Number. Có ghi là phải xin lại.', { notes: ['p-nashide'] }),
      miss('はい、いかがです。', 'lan', 'いかがなさいますか là hỏi bạn muốn thế nào, cần trả lời bằng lựa chọn.', { notes: ['p-nashide'] })])),
    lan: scene('main', 1360, '', '', '', { narr: 'Còn việc của Lan.', ...cloze('Hỏi hộ Lan.', 'あの、友達の＿＿、住民票をもらうことはできますか。', ['Lấy thay cho bạn.', '代わりに = thay cho', '友達の代わりに.'], [
      good('代わりに', 'proxy', '〜の代わりに = thay cho ai.', { notes: ['v-inin'] }),
      miss('おかげで', 'proxy', '〜のおかげで = nhờ có ai mà được kết quả tốt.', { notes: ['v-inin'] }),
      miss('ように', 'proxy', '〜のように = giống như.', { notes: ['v-inin'] })]) }),
    proxy: scene('main', 1360, mado, '代理の方が申請される場合は、ご本人が書かれた委任状が必要になります。お持ちでしょうか。', 'Nếu người khác xin thay thì cần giấy ủy quyền do chính người đó viết ạ. Quý khách có mang không ạ?', ask('Bạn không có. Làm gì?', ['代理 = người làm thay', '委任状 = giấy ủy quyền', 'Phải do chính Lan viết.'], [
      good('いえ、今日はないので、改めて来ます。', 'pay', '改めて来ます = sẽ tới vào dịp khác. Về bảo Lan viết 委任状.', { completes: ['lan'], notes: ['p-aratamete'] }),
      miss('*Xin tờ giấy trắng, tự viết rồi ký tên Lan', 'pay', 'Giả chữ ký của người khác là phạm pháp, dù Lan đã đồng ý.', { notes: ['p-aratamete'] }),
      odd('じゃあ、いいです。', 'pay', 'Hiểu được nhưng hơi cộc. 改めて来ます lịch sự hơn.', { completes: ['lan'], notes: ['p-aratamete'] })])),
    pay: scene('main', 1360, mado, 'では、手数料が三百円になります。お会計は隣の窓口でお願いいたします。', 'Lệ phí là 300 yên ạ. Mời quý khách thanh toán ở quầy bên cạnh.', { ...ask('Bạn trả thế nào?', ['手数料 = lệ phí', 'Quầy 会計.', 'Trả 300 yên.'], [
      good('現金でお願いします。', 'receive', 'Ở cơ quan nhà nước, mang sẵn tiền mặt cho chắc.', { notes: ['v-tesuryo'] }),
      miss('え、無料じゃないんですか。', 'receive', '手数料が三百円になります = lệ phí 300 yên. Xin giấy tờ hầu như luôn mất phí.', { notes: ['v-tesuryo'] })], { pays: true }) }),
    receive: scene('main', 1820, '会計係', 'お待たせいたしました。住民票、一通でございます。内容にお間違いがないか、お確かめください。', 'Xin lỗi để quý khách đợi. 1 bản 住民票 ạ. Mời quý khách kiểm tra xem nội dung có sai không.', ask('Bạn kiểm tra gì?', ['So với email của công ty.', 'Có quốc tịch, tư cách; không My Number.', 'Đọc ngay tại chỗ.'], [
      good('*Đọc từng mục, so với email công ty', 'fin', 'Có 国籍・在留資格, không có マイナンバー, 1 bản. Vừa in hôm nay nên trong hạn 3 tháng.', { completes: ['paper', 'check'], notes: ['v-ikanai'] }),
      odd('*Chỉ xem tên mình rồi cất', 'fin', 'Tên đúng chưa đủ, phải xem các mục 記載.', { completes: ['paper'], notes: ['v-ikanai'] })])),
    fin: scene('main', 1820, '会計係', 'お気をつけてお帰りください。', 'Quý khách về cẩn thận ạ.', { narr: 'Bạn nhắn Lan: "Viết 委任状 đi, tuần sau mình đi cùng nhé."', end: true }),
  },
  notes: {
    'v-kisai': vocab('記載する／省略する', 'Ghi vào / bỏ qua. 記載あり, 記載なし hay gặp trong yêu cầu giấy tờ.'),
    'v-honnin': vocab('本人確認', 'Xác nhận nhân thân. 本人確認書類 = giấy tờ nhân thân.'),
    'p-nashide': phrase('〜なしでお願いします', '"Cho tôi loại không có ...". Dùng cả ở quán: ネギなしで.'),
    'v-inin': vocab('〜の代わりに／代理／委任状', 'Thay cho / người làm thay / giấy ủy quyền.'),
    'p-aratamete': phrase('改めて来ます', 'Sẽ tới vào dịp khác. Cách rút lui lịch sự khi thiếu giấy tờ.'),
    'v-tesuryo': vocab('手数料', 'Lệ phí, phí dịch vụ. Ở ATM cũng có 手数料.'),
    'v-ikanai': vocab('3か月以内のもの', '〜以内 = trong vòng. Giấy tờ cấp quá lâu thường không được nhận.'),
    'l-konbini': life('Lấy 住民票 ở conbini', 'Có マイナンバーカード thì in được ở máy photo trong conbini, thường rẻ hơn. Ví dụ quận Shinjuku: 200 yên so với 300 yên ở quầy. Mỗi nơi một khác.', 'https://www.city.shinjuku.lg.jp/todokede/koseki01_002005.html'),
  },
});
