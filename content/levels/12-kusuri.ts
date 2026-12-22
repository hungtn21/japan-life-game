import { ask, form, good, item, level, life, main, miss, npc, odd, order, phrase, prop, scene, side, vocab, walk } from './_dsl';

const yaku = '薬剤師', ten = '店員';
export default level({
  id: '12-kusuri', chapter: 3, rate: 1.1, title: 'Mua thuốc ở drugstore', titleJa: 'ドラッグストア',
  intro: 'Từ hôm qua bạn đau họng và hơi sốt. Chiều nay bạn phải lái xe cho công ty nên không được buồn ngủ. Bạn bị dị ứng với aspirin.',
  missions: [main('med', 'Mua đúng thuốc'), main('dose', 'Hiểu đúng cách uống'), side('symptom', 'Tả triệu chứng rõ ràng'), side('allergy', 'Báo dị ứng'), side('when', 'Biết khi nào phải đi khám')],
  places: { main: { theme: 'shop', width: 2500,
    props: [prop('door', 200, '入口'), prop('shelf', 560, 'かぜ薬', { id: 'cold', label: 'Kệ thuốc cảm', c: '#5b9a74' }), prop('shelf', 930, '胃腸薬・目薬', { c: '#2f6fb5' }), prop('poster', 1180, '第1類医薬品は\n薬剤師に\nご相談を', { id: 'poster', label: 'Tấm biển', w: 160, c: '#c0392b' }), prop('counter', 1520, '調剤・相談', { w: 380, c: '#5b9a74' }), prop('counter', 2080, 'レジ', { w: 300, c: '#e05a7a', id: 'reji', label: 'Quầy thu ngân' })],
    npcs: [npc(yaku, 'doctor', 1520, { behind: true, id: 'yaku', label: 'Dược sĩ' }), npc(ten, 'clerkA', 2080, { behind: true })] } },
  items: {
    sogo: item('cold', 'pack', '#e8643c', '総合かぜ薬', 'カゼトール', 'かぜの諸症状に\n服用後、乗物の運転をしないでください', 'Thuốc cảm tổng hợp. Sau khi uống không được lái xe.', 1480, 'miss', 'Có dòng cấm lái xe sau khi uống, vì gây buồn ngủ.', { one: true, notes: ['v-label'] }),
    nodo: item('cold', 'pack', '#1c8c78', 'のど・熱', 'ノドラック', 'のどの痛み・発熱に\n眠くなる成分を含みません', 'Trị đau họng, sốt. Không chứa thành phần gây buồn ngủ.', 1680, 'good', 'Đúng triệu chứng, và 眠くなる成分を含みません.', { one: true, completes: ['med'], notes: ['v-label'] }),
    hana: item('cold', 'pack', '#7b6aa8', '鼻炎', 'ハナスット', '鼻水・鼻づまり・くしゃみに\n眠くなりにくい', 'Trị sổ mũi, nghẹt mũi, hắt hơi. Ít gây buồn ngủ.', 1280, 'miss', 'Không buồn ngủ, nhưng trị mũi. Bạn đau họng và sốt.', { one: true, notes: ['v-label'] }),
  },
  signs: { poster: { title: 'Tấm biển', ja: '第1類医薬品は、薬剤師が不在の場合は販売できません', narr: 'Có loại thuốc mà nhân viên thường không bán được.', notes: ['l-class1'] } },
  start: 'enter',
  scenes: {
    enter: scene('main', 260, '', '', '', walk('Hỏi dược sĩ trước cho chắc.', { yaku: 'symptom' }, { blocked: { cold: 'Nhiều loại quá. Hỏi dược sĩ rồi quay lại chọn.', reji: 'Chưa có gì để tính tiền.' } })),
    symptom: scene('main', 1375, yaku, 'こんにちは。どうなさいましたか。', 'Xin chào. Anh/chị bị làm sao ạ?', order('Tả triệu chứng.', '昨日から/喉が痛くて、/熱も少し/あるんです', ['Thời điểm nói trước.', '〜くて nối hai triệu chứng.'],
      good('*Tả rõ ràng', 'allergy', 'Từ bao giờ + đau ở đâu + triệu chứng kèm theo. 〜んです để giải thích tình trạng.', { completes: ['symptom'], notes: ['p-itakute'] }), miss('*Nói lộn xộn', 'allergy', 'Thứ tự dễ hiểu: 昨日から → 喉が痛くて → 熱もあるんです.', { notes: ['p-itakute'] }))),
    allergy: scene('main', 1375, yaku, '今までに、お薬で副作用が出たことや、アレルギーはございますか。現在、服用中のお薬もあれば教えてください。', 'Từ trước tới nay anh/chị có từng bị tác dụng phụ hay dị ứng thuốc không? Nếu đang uống thuốc gì cũng xin cho biết ạ.', ask('Bạn đáp thế nào?', ['副作用 = tác dụng phụ', 'Bạn dị ứng aspirin.'], [
      good('アスピリンで、じんましんが出たことがあります。', 'drive', '〜たことがあります = đã từng. じんましん = nổi mề đay. Nói rõ tên thuốc và phản ứng.', { completes: ['allergy'], notes: ['v-fukusayo'] }),
      miss('はい、今は飲んでいません。', 'drive', 'Mới trả lời nửa câu hỏi. Dị ứng aspirin rất quan trọng, phải nói.', { notes: ['v-fukusayo'] }),
      odd('アスピリンが嫌いです。', 'drive', 'Dược sĩ phải hỏi lại: không thích hay dị ứng? Nói rõ アレルギー.', { completes: ['allergy'], notes: ['v-fukusayo'] })])),
    drive: scene('main', 1375, yaku, 'お車を運転されるご予定はありますか。眠くなる成分が入っているものもございますので。', 'Anh/chị có định lái xe không? Vì có loại chứa thành phần gây buồn ngủ ạ.', ask('Bạn đáp thế nào?', ['ご予定 = dự định', 'Chiều nay bạn lái xe.'], [
      good('はい、午後運転するので、眠くならないものがいいです。', 'choose', '〜ので、〜ものがいいです: nêu lý do rồi nêu loại mình cần.', { notes: ['p-monoga'] }),
      miss('大丈夫です、眠くないです。', 'choose', 'Họ hỏi về thuốc gây buồn ngủ, không hỏi bạn có đang buồn ngủ không.', { notes: ['p-monoga'] })])),
    choose: scene('main', 1375, yaku, 'でしたら、のどと熱に効くもので、運転しても差し支えないものをお選びください。', 'Vậy anh/chị chọn loại trị họng và sốt mà lái xe cũng không sao nhé.', walk('Tới kệ thuốc cảm đọc nhãn, chọn một hộp, rồi quay lại dược sĩ.', { yaku: 'check' }, { shop: true, need: 'Bạn chưa chọn thuốc.', blocked: { reji: 'Cho dược sĩ xem trước khi trả tiền.' } })),
    check: scene('main', 1375, '', '', '', { branch: { item: 'nodo', then: 'okmed', else: 'wrongmed' } }),
    wrongmed: scene('main', 1375, yaku, 'こちらですと、症状かお車の件で、あまりおすすめできませんが…。', 'Loại này thì, vì triệu chứng hoặc vì chuyện lái xe, tôi không khuyên dùng lắm...', { narr: 'Dược sĩ hơi nghiêng đầu.', ...ask('Bạn làm gì?', ['あまりおすすめできません = khuyên đừng mua'], [
      good('そうですか。じゃあ、のどと熱用のものに替えます。', 'fixmed', 'Nghe ra lời khuyên và đổi ngay.', { completes: ['med'], notes: ['p-osusume'] }),
      miss('大丈夫です、これにします。', 'dose', 'あまりおすすめできません là cách nói nhẹ của "đừng mua loại này".', { notes: ['p-osusume'] })]) }),
    fixmed: scene('main', 1375, yaku, 'では、ノドラックにお取り替えしますね。', 'Vậy tôi đổi sang Nodorakku cho anh/chị nhé.', { next: 'dose' }),
    okmed: scene('main', 1375, yaku, 'はい、こちらでしたら大丈夫です。', 'Vâng, loại này thì được ạ.', { next: 'dose' }),
    dose: scene('main', 1375, yaku, '一回二錠を、一日三回、食間にお飲みください。前のお薬から、四時間以上は空けてくださいね。', 'Mỗi lần 2 viên, ngày 3 lần, uống giữa các bữa ăn. Cách lần uống trước ít nhất 4 tiếng nhé.', form('Ghi lại cách uống.', [['一回に', '2錠/3錠/1錠', 0], ['一日に', '3回/2回/4回', 0], ['食間とは', 'giữa hai bữa ăn, khoảng 2 giờ sau khi ăn/trong lúc đang ăn/ngay trước khi ăn', 0], ['間隔', '4時間以上/8時間以上', 0]], ['食間 không phải là "trong khi ăn".', '空ける = để cách ra'],
      good('*Ghi đúng', 'worse', '食間 là lúc bụng tương đối rỗng, khoảng 2 giờ sau bữa trước. Bẫy mà cả người Nhật cũng nhầm.', { completes: ['dose'], notes: ['v-shokkan'] }), miss('*Ghi sai', 'worse', 'Hay sai nhất: 食間 là giữa hai bữa ăn, không phải trong khi ăn.', { notes: ['v-shokkan'] }))),
    worse: scene('main', 1375, yaku, '三日ほど飲んでも良くならないようでしたら、服用をやめて、医療機関を受診してください。', 'Nếu uống khoảng 3 ngày mà không đỡ thì xin ngừng thuốc và tới cơ sở y tế khám ạ.', ask('Nghĩa là sao?', ['受診 = đi khám', '〜ようでしたら = nếu như'], [
      good('*Ba ngày không đỡ thì ngừng thuốc, đi khám', 'pay', '〜ようでしたら = nếu có vẻ như. 受診する = đi khám.', { completes: ['when'], notes: ['v-jushin'] }),
      miss('*Ba ngày không đỡ thì mua thêm uống tiếp', 'pay', '服用をやめて = ngừng uống.', { notes: ['v-jushin'] }),
      miss('*Ba ngày sau quay lại gặp dược sĩ này', 'pay', '医療機関 là bệnh viện, phòng khám.', { notes: ['v-jushin'] })])),
    pay: scene('main', 1940, ten, 'アプリの会員登録で、本日五パーセント引きになりますが、いかがですか。', 'Đăng ký thành viên trên ứng dụng thì hôm nay được giảm 5% ạ, quý khách thấy sao?', ask('Đầu đang nhức, bạn chỉ muốn về.', ['いかがですか = lời mời, từ chối được.'], [
      good('急いでいるので、また今度にします。', 'fin', 'また今度にします = để lần khác. Từ chối nhẹ, ai cũng vui.', { notes: ['p-matakondo'] }),
      odd('いりません。', 'fin', 'Hơi cộc, dù không sai.', { notes: ['p-matakondo'] }),
      miss('はい、元気です。', 'fin', 'いかがですか ở đây là lời mời, không phải hỏi thăm sức khỏe.', { notes: ['p-matakondo'] })], { pays: true })),
    fin: scene('main', 1940, ten, 'お大事になさってください。', 'Quý khách giữ gìn sức khỏe ạ.', { narr: 'Bạn uống thuốc đúng giờ. Tới tối, họng đã đỡ rát.', end: true }),
  },
  notes: {
    'v-label': vocab('眠くなる成分を含みません', 'Không chứa thành phần gây buồn ngủ. Ngược lại: 服用後、乗物の運転をしないでください.'),
    'p-itakute': phrase('昨日から喉が痛くて、熱もあるんです', 'Mẫu tả bệnh: từ bao giờ, đau ở đâu, kèm gì. 吐き気 = buồn nôn, 咳 = ho.'),
    'v-fukusayo': vocab('副作用／服用中／じんましん', 'Tác dụng phụ / đang uống / mề đay.'),
    'p-monoga': phrase('〜ので、〜ものがいいです', 'Nêu lý do rồi yêu cầu. Người bán dễ gợi ý hơn nhiều.'),
    'p-osusume': phrase('あまりおすすめできません', 'Nghe nhẹ nhưng là lời khuyên "đừng".'),
    'v-shokkan': vocab('食前／食後／食間', 'Trước ăn / sau ăn / giữa hai bữa (khoảng 2 giờ sau ăn).'),
    'v-jushin': vocab('受診する', 'Đi khám bệnh. 医療機関 = cơ sở y tế.'),
    'p-matakondo': phrase('また今度にします', 'Từ chối lời mời một cách dễ chịu.'),
    'l-class1': life('Thuốc nhóm 1 (第1類)', 'Chỉ dược sĩ được bán, và họ sẽ hỏi tuổi, thuốc đang dùng. Không có dược sĩ thì không mua được.', 'https://www.mhlw.go.jp/bunya/iyakuhin/ippanyou/pdf/140214-1-3.pdf'),
  },
});
