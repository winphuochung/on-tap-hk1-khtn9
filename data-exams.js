// 02 Đề thi thử Cuối kì I KHTN 9 (Đề luyện tập A & Đề luyện tập B)
// Tuân thủ 100% Ma trận & Bản đặc tả (90 phút, 7đ Trắc nghiệm + 3đ Tự luận)
// 100% CÂU HỎI & SỐ LIỆU BIÊN SOẠN MỚI, không trùng Mã đề 01 & 02 gốc.

const MOCK_EXAMS_DATA = [
  {
    id: 'exam-a',
    title: 'Đề luyện tập A – Chuẩn Ma trận CK1 (2026–2027)',
    durationMinutes: 90,
    description: 'Đề thi thử tổng hợp 21 câu (7,0đ Trắc nghiệm + 3,0đ Tự luận), tỉ lệ 40% Biết – 30% Hiểu – 30% Vận dụng.',
    mcq: [
      {
        id: 'ea-q1', num: 1, lessonId: 'bai-1', topicId: 'cd1', group: 'modau', level: 'Biết',
        stem: 'Dụng cụ nào sau đây dùng để đo thể tích chất lỏng với độ chia nhỏ nhất xác định khi pha chế dung dịch trong phòng thí nghiệm?',
        options: ['Đèn cồn.', 'Ống đong.', 'Kẹp gỗ.', 'Lưới tản nhiệt.'],
        answer: 1,
        explain: 'Ống đong có các vạch chia thể tích giúp đo thể tích chất lỏng; đèn cồn để đun, kẹp gỗ để kẹp ống nghiệm.'
      },
      {
        id: 'ea-q2', num: 2, lessonId: 'bai-2', topicId: 'cd2', group: 'vatli', level: 'Biết',
        stem: 'Thế năng trọng trường của một vật đặt ở độ cao h so với mặt đất phụ thuộc vào',
        options: ['khối lượng và độ cao của vật.', 'tốc độ và khối lượng của vật.', 'chỉ nhiệt độ của vật.', 'chỉ thể tích của vật.'],
        answer: 0,
        explain: 'W<sub>t</sub> = m·g·h nên thế năng trọng trường phụ thuộc vào khối lượng (trọng lượng) và độ cao so với mốc.'
      },
      {
        id: 'ea-q3', num: 3, lessonId: 'bai-2', topicId: 'cd2', group: 'vatli', level: 'Vận dụng',
        stem: 'Một quả bóng rổ khối lượng 0,6 kg bay với tốc độ 10 m/s. Động năng của quả bóng rổ lúc đó bằng',
        options: ['6 J.', '30 J.', '60 J.', '120 J.'],
        answer: 1,
        explain: 'W<sub>đ</sub> = ½ · m · v<sup>2</sup> = 0,5 × 0,6 × 10<sup>2</sup> = 30 J.'
      },
      {
        id: 'ea-q4', num: 4, lessonId: 'bai-3', topicId: 'cd2', group: 'vatli', level: 'Hiểu',
        stem: 'Một vận động viên nhảy cầu đang rơi tự do từ ván nhảy xuống mặt nước (bỏ qua lực cản không khí). Trong quá trình rơi,',
        options: ['thế năng tăng, động năng giảm, cơ năng không đổi.', 'thế năng giảm, động năng tăng, cơ năng không đổi.', 'động năng và thế năng đều giảm.', 'cơ năng tăng dần đến khi chạm nước.'],
        answer: 1,
        explain: 'Khi rơi xuống, độ cao giảm (W<sub>t</sub> giảm), tốc độ tăng (W<sub>đ</sub> tăng), tổng cơ năng được bảo toàn.'
      },
      {
        id: 'ea-q5', num: 5, lessonId: 'bai-6', topicId: 'cd3', group: 'vatli', level: 'Biết',
        stem: 'Hiện tượng nào sau đây là ứng dụng tiêu biểu của phản xạ toàn phần?',
        options: ['Kính lúp soi chữ nhỏ.', 'Gương cầu lồi ở khúc cua đường bộ.', 'Sợi quang học truyền tín hiệu internet tốc độ cao.', 'Bóng râm dưới tán cây vào buổi trưa.'],
        answer: 2,
        explain: 'Sợi quang truyền ánh sáng đi xa nhờ các lần phản xạ toàn phần liên tiếp trong lõi sợi quang.'
      },
      {
        id: 'ea-q6', num: 6, lessonId: 'bai-23', topicId: 'cd5', group: 'hoahoc', level: 'Biết',
        stem: 'Trong các chất sau đây, chất nào thuộc dãy đồng đẳng alkane?',
        options: ['C<sub>2</sub>H<sub>4</sub>.', 'C<sub>4</sub>H<sub>10</sub>.', 'C<sub>2</sub>H<sub>2</sub>.', 'C<sub>2</sub>H<sub>5</sub>OH.'],
        answer: 1,
        explain: 'Alkane có công thức chung C<sub>n</sub>H<sub>2n+2</sub>; với n = 4 ta có butane C<sub>4</sub>H<sub>10</sub>.'
      },
      {
        id: 'ea-q7', num: 7, lessonId: 'bai-26', topicId: 'cd6', group: 'hoahoc', level: 'Vận dụng',
        stem: 'Một chai rượu vang có nhãn ghi 15° (độ rượu), dung tích 600 mL. Thể tích ethylic alcohol nguyên chất có trong chai rượu này là',
        options: ['15 mL.', '60 mL.', '90 mL.', '120 mL.'],
        answer: 2,
        explain: 'V<sub>C<sub>2</sub>H<sub>5</sub>OH</sub> = (15 × 600) / 100 = 90 mL.'
      },
      {
        id: 'ea-q8', num: 8, lessonId: 'bai-36', topicId: 'cd7', group: 'sinhhoc', level: 'Biết',
        stem: 'Tổ hợp toàn bộ các tính trạng được biểu hiện ra bên ngoài của cơ thể sinh vật gọi là',
        options: ['kiểu gene.', 'kiểu hình.', 'allele.', 'nhiễm sắc thể.'],
        answer: 1,
        explain: 'Kiểu hình là tập hợp các tính trạng biểu hiện ra bên ngoài của cơ thể.'
      },
      {
        id: 'ea-q9', num: 9, lessonId: 'bai-37', topicId: 'cd7', group: 'sinhhoc', level: 'Hiểu',
        stem: 'Ở đậu hà lan, allele B quy định hạt vàng trội hoàn toàn so với allele b quy định hạt xanh. Phép lai Bb × Bb cho đời con có tỉ lệ kiểu hình là',
        options: ['1 hạt vàng : 1 hạt xanh.', '3 hạt vàng : 1 hạt xanh.', '100% hạt vàng.', '100% hạt xanh.'],
        answer: 1,
        explain: 'Bb × Bb → 1BB : 2Bb : 1bb, tỉ lệ kiểu hình là 3 trội (hạt vàng) : 1 lặn (hạt xanh).'
      },
      {
        id: 'ea-q10', num: 10, lessonId: 'bai-38', topicId: 'cd7', group: 'sinhhoc', level: 'Biết',
        stem: 'Theo nguyên tắc bổ sung trong phân tử DNA mạch kép, nucleotide loại G luôn liên kết với nucleotide loại',
        options: ['A.', 'T.', 'U.', 'C.'],
        answer: 3,
        explain: 'Trong DNA, A liên kết với T, G liên kết với C.'
      },
      {
        id: 'ea-q11', num: 11, lessonId: 'bai-38', topicId: 'cd7', group: 'sinhhoc', level: 'Biết',
        stem: 'Điểm khác nhau cơ bản về cấu trúc của phân tử RNA so với DNA là',
        options: ['RNA gồm 1 mạch và có nucleotide loại U thay cho T.', 'RNA gồm 2 mạch xoắn kép và có T.', 'RNA chỉ gồm một loại nucleotide là A.', 'RNA không chứa đường và nhóm phosphate.'],
        answer: 0,
        explain: 'RNA có cấu trúc 1 mạch polynucleotide và dùng U (uracil) thay cho T (thymine).'
      },
      {
        id: 'ea-q12', num: 12, lessonId: 'bai-39', topicId: 'cd7', group: 'sinhhoc', level: 'Hiểu',
        stem: 'Một đoạn mạch khuôn của gene có trình tự 3\'–TAC CTT AGC–5\'. Trình tự nucleotide trên phân tử mRNA được phiên mã từ đoạn mạch này là',
        options: ['5\'–AUG GAA UCG–3\'.', '3\'–AUG GAA UCG–5\'.', '5\'–ATG GAA TCG–3\'.', '5\'–UAC CUU AGC–3\'.'],
        answer: 0,
        explain: 'Phiên mã theo NTBS (A–U, T–A, G–C, C–G) và chiều mRNA là 5\'→3\': 5\'–AUG GAA UCG–3\'.'
      }
    ],
    tf: [
      {
        id: 'ea-q13', num: 13, group: 'hoahoc',
        stem: 'Thả một mẩu dây magnesium (Mg) đã cạo sạch lớp oxide vào ống nghiệm chứa dung dịch copper(II) sulfate (CuSO<sub>4</sub>) màu xanh lam. Sau một thời gian thấy có chất rắn màu đỏ bám vào dây Mg và màu xanh của dung dịch nhạt dần. Kết hợp quy tắc an toàn phòng thí nghiệm, xét các phát biểu sau:',
        items: [
          { text: 'a) Magnesium đã đẩy copper ra khỏi dung dịch CuSO<sub>4</sub> tạo muối MgSO<sub>4</sub> và kim loại Cu.', ans: true, lessonId: 'bai-18', topicId: 'cd4', level: 'Biết' },
          { text: 'b) Hợp kim duralumin nhẹ và bền hơn nhôm nguyên chất nên được dùng chế tạo vỏ máy bay.', ans: true, lessonId: 'bai-20', topicId: 'cd4', level: 'Hiểu' },
          { text: 'c) Khi lấy hóa chất rắn dạng bột trong lọ, ta dùng thìa xúc chuyên dụng, không dùng tay trần.', ans: true, lessonId: 'bai-1', topicId: 'cd1', level: 'Hiểu' },
          { text: 'd) Nếu làm rơi vỡ ống nghiệm thủy tinh, học sinh tự dùng tay không nhặt mảnh vỡ bỏ vào thùng rác giấy.', ans: false, lessonId: 'bai-1', topicId: 'cd1', level: 'Vận dụng' }
        ],
        explain: 'a) Đúng (Mg + CuSO<sub>4</sub> → MgSO<sub>4</sub> + Cu). b) Đúng. c) Đúng. d) Sai: phải báo giáo viên và dùng chổi, hót rác chuyên dụng gom mảnh thủy tinh vào thùng rác sắc nhọn.'
      },
      {
        id: 'ea-q14', num: 14, group: 'hoahoc',
        stem: 'Propane (C<sub>3</sub>H<sub>8</sub>) là thành phần phổ biến trong bình gas đun nấu; propene (C<sub>3</sub>H<sub>6</sub>) là nguyên liệu sản xuất nhựa polypropylene (PP). Cho C = 12, H = 1, O = 16. Xét các phát biểu sau:',
        items: [
          { text: 'a) Propane và propene đều là hydrocarbon vì phân tử chỉ chứa nguyên tố C và H.', ans: true, lessonId: 'bai-22', topicId: 'cd5', level: 'Biết' },
          { text: 'b) Propene thuộc dãy alkene, trong phân tử có chứa một liên kết đôi C=C.', ans: true, lessonId: 'bai-24', topicId: 'cd5', level: 'Biết' },
          { text: 'c) Ở điều kiện thường, khí propane dễ dàng làm mất màu dung dịch nước bromine.', ans: false, lessonId: 'bai-23', topicId: 'cd5', level: 'Hiểu' },
          { text: 'd) Đốt cháy hoàn toàn 11 gam propane thu được 33 gam khí carbon dioxide.', ans: true, lessonId: 'bai-25', topicId: 'cd5', level: 'Vận dụng' }
        ],
        explain: 'c) Sai: propane là alkane nên không làm mất màu nước bromine. d) Đúng: n(C<sub>3</sub>H<sub>8</sub>) = 11/44 = 0,25 mol ⇒ n(CO<sub>2</sub>) = 3 × 0,25 = 0,75 mol ⇒ m(CO<sub>2</sub>) = 0,75 × 44 = 33 gam.'
      }
    ],
    short: [
      {
        id: 'ea-q15', num: 15, lessonId: 'bai-5', topicId: 'cd3', group: 'vatli', level: 'Hiểu',
        stem: 'Một tia sáng truyền từ không khí vào một tấm nhựa trong suốt với góc tới i = 60° và góc khúc xạ đo được là r = 35° (lấy sin 60° = 0,866; sin 35° = 0,574). Chiết suất của tấm nhựa bằng bao nhiêu (làm tròn đến hai chữ số thập phân)?',
        accepted: ['1,51', '1.51'],
        displayAnswer: '1,51',
        explain: 'n = sin 60° / sin 35° = 0,866 / 0,574 ≈ 1,5087 ≈ 1,51.'
      },
      {
        id: 'ea-q16', num: 16, lessonId: 'bai-37', topicId: 'cd7', group: 'sinhhoc', level: 'Biết',
        stem: 'Cơ thể có kiểu gene AaBbDd, các gene phân li độc lập, khi giảm phân bình thường tạo ra tối đa bao nhiêu loại giao tử?',
        accepted: ['8', '8 loại'],
        displayAnswer: '8',
        explain: 'Có 3 cặp gene dị hợp nên số loại giao tử tối đa = 2<sup>3</sup> = 8.'
      },
      {
        id: 'ea-q17', num: 17, lessonId: 'bai-21', topicId: 'cd4', group: 'hoahoc', level: 'Biết',
        stem: 'Dạng thù hình nào của phi kim carbon có cấu trúc mềm, dẫn điện tốt và được dùng làm điện cực, ruột bút chì?',
        accepted: ['than chì', 'graphite', 'graphit'],
        displayAnswer: 'Than chì (graphite)',
        explain: 'Than chì (graphite) là dạng thù hình của carbon có khả năng dẫn điện tốt và mềm.'
      },
      {
        id: 'ea-q18', num: 18, lessonId: 'bai-19', topicId: 'cd4', group: 'hoahoc', level: 'Vận dụng',
        stem: 'Cho 3,6 gam kim loại magnesium (Mg = 24) phản ứng hoàn toàn với dung dịch HCl dư. Biết thể tích mol khí ở điều kiện chuẩn (25 °C, 1 bar) là 24,79 lít/mol. Thể tích khí H<sub>2</sub> thu được là bao nhiêu lít (làm tròn đến hai chữ số thập phân)?',
        accepted: ['3,72', '3.72', '3,72 lít', '3.72 lít', '3,72 l'],
        displayAnswer: '3,72 lít',
        explain: 'n(Mg) = 3,6 / 24 = 0,15 mol = n(H<sub>2</sub>) ⇒ V = 0,15 × 24,79 = 3,7185 ≈ 3,72 lít.'
      }
    ],
    essay: [
      {
        id: 'ea-q19', num: 19, group: 'hoahoc', topicId: 'cd6',
        stem: 'Ethylic alcohol, acetic acid và chất béo là những hợp chất hữu cơ có nhiều ứng dụng trong đời sống hàng ngày.<br><strong>a)</strong> Viết công thức cấu tạo thu gọn và nêu nhóm chức đặc trưng của ethylic alcohol và acetic acid.<br><strong>b) Ý 1:</strong> Trong công nghiệp thực phẩm, giấm ăn được sản xuất bằng cách lên men dung dịch ethylic alcohol loãng. Hãy giải thích quá trình này và viết phương trình hóa học (ghi rõ điều kiện).<br><strong>Ý 2:</strong> Khi đun nóng chất béo (R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> với dung dịch potassium hydroxide (KOH), phản ứng xảy ra gọi là phản ứng gì? Viết phương trình hóa học tổng quát.',
        rubric: [
          { text: 'a1) Ethylic alcohol: CH<sub>3</sub>–CH<sub>2</sub>–OH (hoặc C<sub>2</sub>H<sub>5</sub>OH), nhóm chức –OH (hydroxyl).', points: 0.25, lessonId: 'bai-26', level: 'Biết' },
          { text: 'a2) Acetic acid: CH<sub>3</sub>–COOH, nhóm chức –COOH (carboxyl).', points: 0.25, lessonId: 'bai-27', level: 'Biết' },
          { text: 'b1) Ethylic alcohol bị oxi hóa bởi oxygen không khí nhờ men giấm tạo acetic acid. PTHH: C<sub>2</sub>H<sub>5</sub>OH + O<sub>2</sub> →<sup>men giấm</sup> CH<sub>3</sub>COOH + H<sub>2</sub>O.', points: 0.25, lessonId: 'bai-27', level: 'Hiểu' },
          { text: 'b2) Phản ứng xà phòng hóa. PTHH: (R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + 3KOH →<sup>t°</sup> 3R–COOK + C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>.', points: 0.25, lessonId: 'bai-28', level: 'Hiểu' }
        ]
      },
      {
        id: 'ea-q20', num: 20, group: 'vatli', topicId: 'cd2',
        stem: 'Một ròng rọc động lực kéo đều một bao gạo khối lượng 50 kg từ mặt đất lên tầng kho cao 11,25 m trong thời gian 25 giây. Lấy g = 10 m/s<sup>2</sup>, bỏ qua ma sát.<br><strong>a)</strong> Tính công tối thiểu và công suất của máy kéo trong quá trình nâng bao gạo.<br><strong>b)</strong> Nếu dây cáp bị đứt ngay khi bao gạo ở độ cao 11,25 m khiến bao gạo rơi tự do xuống đất, hãy vận dụng định luật bảo toàn cơ năng để tính tốc độ của bao gạo ngay trước khi chạm đất.',
        rubric: [
          { text: 'a1) Trọng lượng P = 50 × 10 = 500 N. Công tối thiểu A = P·h = 500 × 11,25 = 5 625 J.', points: 0.25, lessonId: 'bai-4', level: 'Hiểu' },
          { text: 'a2) Công suất P = A / t = 5 625 / 25 = 225 W.', points: 0.25, lessonId: 'bai-4', level: 'Hiểu' },
          { text: 'b1) Chọn mốc thế năng tại mặt đất. Bảo toàn cơ năng: m·g·h = ½·m·v<sup>2</sup>.', points: 0.25, lessonId: 'bai-3', level: 'Vận dụng' },
          { text: 'b2) Suy ra v = √(2·g·h) = √(2 × 10 × 11,25) = √225 = 15 m/s.', points: 0.25, lessonId: 'bai-3', level: 'Vận dụng' }
        ],
        diagramCaption: 'Sơ đồ lực nâng vật đều lên độ cao h = 11,25 m và bảo toàn cơ năng khi vật rơi tự do',
        diagramSvg: `<svg viewBox="0 0 440 190" xmlns="http://www.w3.org/2000/svg">
          <rect width="440" height="190" fill="#f8fafc" rx="8"/>
          <line x1="20" y1="162" x2="420" y2="162" stroke="#475569" stroke-width="2.5"/>
          <text x="155" y="180" fill="#475569" font-size="11" font-weight="700">Mặt đất (Mốc thế năng h = 0)</text>
          <!-- Bên trái: Nâng vật -->
          <rect x="70" y="45" width="44" height="36" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <text x="77" y="67" font-size="11" font-weight="700" fill="#0f172a">50 kg</text>
          <line x1="92" y1="45" x2="92" y2="14" stroke="#0f766e" stroke-width="2.5"/>
          <polygon points="88,18 92,8 96,18" fill="#0f766e"/>
          <text x="100" y="22" fill="#0f766e" font-size="11" font-weight="700">F ≥ P = 500 N</text>
          <line x1="45" y1="45" x2="45" y2="162" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,4"/>
          <text x="12" y="108" fill="#334155" font-size="11" font-weight="700">11,25m</text>
          <!-- Bên phải: Rơi tự do -->
          <rect x="290" y="45" width="44" height="36" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="297" y="67" font-size="11" font-weight="700" fill="#0f172a">Wₜ = 5625J</text>
          <line x1="312" y1="86" x2="312" y2="146" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="4,3"/>
          <polygon points="308,142 312,152 316,142" fill="#dc2626"/>
          <text x="322" y="122" fill="#dc2626" font-size="11" font-weight="700">Rơi tự do</text>
          <text x="265" y="156" fill="#d97706" font-size="11" font-weight="700">Chạm đất: v = 15 m/s</text>
        </svg>`
      },
      {
        id: 'ea-q21', num: 21, group: 'sinhhoc', topicId: 'cd7',
        stem: 'Một đoạn gene có mạch khuôn với trình tự nucleotide như sau:<br><span class="mono">Mạch khuôn: 3\'–TAC GGT TTC ACA–5\'</span><br>Bảng mã di truyền rút gọn: <strong>AUG</strong> – Met; <strong>CCA</strong> – Pro; <strong>AAG</strong> – Lys; <strong>UGU</strong> – Cys; <strong>UAG</strong> – codon kết thúc.<br><strong>a)</strong> Xác định trình tự nucleotide trên mRNA (ghi rõ chiều) được phiên mã từ đoạn gene trên và trình tự amino acid của chuỗi polypeptide tương ứng.<br><strong>b)</strong> Một đột biến làm thay thế nucleotide thứ 8 trên mạch khuôn (tính từ đầu 3\') từ <strong>T</strong> thành <strong>A</strong> (tức bộ ba thứ 3 thành ATC). Xác định trình tự mRNA sau đột biến, nêu hậu quả đối với chuỗi polypeptide và cho biết đây là dạng đột biến gene nào.',
        rubric: [
          { text: 'a1) mRNA (5\'→3\', U thay T): 5\'–AUG CCA AAG UGU–3\'.', points: 0.25, lessonId: 'bai-39', level: 'Vận dụng' },
          { text: 'a2) Chuỗi amino acid: Met – Pro – Lys – Cys (4 amino acid).', points: 0.25, lessonId: 'bai-40', level: 'Vận dụng' },
          { text: 'b1) Mạch khuôn sau đột biến: 3\'–TAC GGT ATC ACA–5\' ⇒ mRNA: 5\'–AUG CCA UAG UGU–3\'.', points: 0.25, lessonId: 'bai-41', level: 'Vận dụng' },
          { text: 'b2) Bộ ba thứ 3 là UAG (codon kết thúc) nên dịch mã dừng sớm, chuỗi chỉ còn 2 amino acid (Met – Pro), mất chức năng. Đây là đột biến thay thế một cặp nucleotide (đột biến điểm).', points: 0.25, lessonId: 'bai-41', level: 'Vận dụng' }
        ],
        diagramCaption: 'Sơ đồ phiên mã, dịch mã bình thường và hậu quả đột biến tạo codon kết thúc sớm UAG',
        diagramSvg: `<svg viewBox="0 0 440 155" xmlns="http://www.w3.org/2000/svg">
          <rect width="440" height="155" fill="#f8fafc" rx="8"/>
          <text x="14" y="24" fill="#0f766e" font-size="11" font-weight="700">Bình thường:</text>
          <text x="105" y="24" font-family="monospace" font-size="11" fill="#334155">5'-AUG CCA AAG UGU-3'  ⇒  Met – Pro – Lys – Cys</text>
          <line x1="14" y1="44" x2="426" y2="44" stroke="#cbd5e1" stroke-dasharray="4,4"/>
          <text x="14" y="68" fill="#dc2626" font-size="11" font-weight="700">Đột biến (T→A):</text>
          <text x="115" y="68" font-family="monospace" font-size="11" fill="#334155">3'-TAC GGT <tspan fill="#dc2626" font-weight="700">A</tspan>TC ACA-5' → 5'-AUG CCA <tspan fill="#dc2626" font-weight="700">UAG</tspan> UGU-3'</text>
          <rect x="115" y="88" width="60" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="132" y="104" font-size="11" font-weight="700">Met</text>
          <text x="180" y="104" font-size="12">–</text>
          <rect x="193" y="88" width="60" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="211" y="104" font-size="11" font-weight="700">Pro</text>
          <rect x="266" y="88" width="125" height="24" rx="5" fill="#fee2e2" stroke="#dc2626"/><text x="275" y="104" fill="#b91c1c" font-size="11" font-weight="700">DỪNG SỚM (UAG)</text>
          <text x="14" y="138" fill="#475569" font-size="11">Chuỗi polypeptide ngắn còn 2 amino acid, mất chức năng bình thường.</text>
        </svg>`
      }
    ]
  },

  // ==================== ĐỀ LUYỆN TẬP B ====================
  {
    id: 'exam-b',
    title: 'Đề luyện tập B – Chuẩn Ma trận CK1 (2026–2027)',
    durationMinutes: 90,
    description: 'Đề thi thử nâng cao kĩ năng giải toán & phân tích (21 câu mới hoàn toàn, chuẩn 100% Ma trận KHTN 9).',
    mcq: [
      {
        id: 'eb-q1', num: 1, lessonId: 'bai-1', topicId: 'cd1', group: 'modau', level: 'Biết',
        stem: 'Dụng cụ nào sau đây dùng để hút chính xác một thể tích nhỏ dung dịch (ví dụ 5,00 mL) khi chuẩn bị mẫu thí nghiệm?',
        options: ['Pipette kèm quả bóp cao su.', 'Bình cầu đáy tròn.', 'Phễu lọc thủy tinh.', 'Kiềng ba chân.'],
        answer: 0,
        explain: 'Pipette chuyên dùng để lấy chính xác thể tích nhỏ dung dịch.'
      },
      {
        id: 'eb-q2', num: 2, lessonId: 'bai-2', topicId: 'cd2', group: 'vatli', level: 'Biết',
        stem: 'Động năng của một vật chuyển động sẽ tăng lên khi',
        options: ['tốc độ của vật tăng lên.', 'tốc độ của vật giảm xuống.', 'vật đứng yên ở trên cao.', 'khối lượng vật giảm và tốc độ không đổi.'],
        answer: 0,
        explain: 'W<sub>đ</sub> = ½mv<sup>2</sup> tăng khi khối lượng hoặc tốc độ tăng.'
      },
      {
        id: 'eb-q3', num: 3, lessonId: 'bai-2', topicId: 'cd2', group: 'vatli', level: 'Vận dụng',
        stem: 'Một chậu cây nặng 3 kg đặt trên ban công tầng 3 ở độ cao 8 m so với sân trường (g = 10 m/s<sup>2</sup>). Thế năng trọng trường của chậu cây so với mặt sân là',
        options: ['24 J.', '120 J.', '240 J.', '300 J.'],
        answer: 2,
        explain: 'W<sub>t</sub> = m·g·h = 3 × 10 × 8 = 240 J.'
      },
      {
        id: 'eb-q4', num: 4, lessonId: 'bai-3', topicId: 'cd2', group: 'vatli', level: 'Hiểu',
        stem: 'Một viên bi trượt không ma sát từ đỉnh máng nghiêng xuống chân máng. Tại chân máng nghiêng,',
        options: ['động năng đạt cực đại, thế năng bằng không.', 'thế năng đạt cực đại, động năng bằng không.', 'cơ năng bằng không.', 'động năng bằng thế năng.'],
        answer: 0,
        explain: 'Tại chân máng (mốc h = 0), toàn bộ thế năng ban đầu đã chuyển hóa thành động năng cực đại.'
      },
      {
        id: 'eb-q5', num: 5, lessonId: 'bai-6', topicId: 'cd3', group: 'vatli', level: 'Biết',
        stem: 'Điều kiện để xảy ra hiện tượng phản xạ toàn phần tại mặt phân cách giữa hai môi trường có chiết suất n<sub>1</sub> và n<sub>2</sub> là',
        options: ['n<sub>1</sub> &lt; n<sub>2</sub> và i ≥ i<sub>gh</sub>.', 'n<sub>1</sub> &gt; n<sub>2</sub> và i ≥ i<sub>gh</sub>.', 'n<sub>1</sub> &gt; n<sub>2</sub> và i &lt; i<sub>gh</sub>.', 'n<sub>1</sub> = n<sub>2</sub> với mọi góc tới i.'],
        answer: 1,
        explain: 'Phản xạ toàn phần xảy ra khi ánh sáng đi từ môi trường chiết suất lớn sang nhỏ (n<sub>1</sub> &gt; n<sub>2</sub>) và góc tới i ≥ i<sub>gh</sub>.'
      },
      {
        id: 'eb-q6', num: 6, lessonId: 'bai-23', topicId: 'cd5', group: 'hoahoc', level: 'Biết',
        stem: 'Công thức phân tử nào sau đây ứng với một alkane?',
        options: ['C<sub>5</sub>H<sub>10</sub>.', 'C<sub>5</sub>H<sub>12</sub>.', 'C<sub>5</sub>H<sub>8</sub>.', 'C<sub>6</sub>H<sub>6</sub>.'],
        answer: 1,
        explain: 'Với n = 5, công thức alkane C<sub>n</sub>H<sub>2n+2</sub> là C<sub>5</sub>H<sub>12</sub> (pentane).'
      },
      {
        id: 'eb-q7', num: 7, lessonId: 'bai-26', topicId: 'cd6', group: 'hoahoc', level: 'Vận dụng',
        stem: 'Một chai cồn y tế 70° có thể tích 250 mL. Thể tích ethylic alcohol nguyên chất có trong chai cồn đó là',
        options: ['70 mL.', '140 mL.', '175 mL.', '180 mL.'],
        answer: 2,
        explain: 'V = (70 × 250) / 100 = 175 mL.'
      },
      {
        id: 'eb-q8', num: 8, lessonId: 'bai-36', topicId: 'cd7', group: 'sinhhoc', level: 'Biết',
        stem: 'Hiện tượng truyền đạt các tính trạng của bố mẹ cho thế hệ con cháu được gọi là',
        options: ['đột biến.', 'biến dị.', 'di truyền.', 'phiên mã.'],
        answer: 2,
        explain: 'Di truyền là sự truyền đạt tính trạng từ thế hệ trước sang thế hệ sau.'
      },
      {
        id: 'eb-q9', num: 9, lessonId: 'bai-37', topicId: 'cd7', group: 'sinhhoc', level: 'Hiểu',
        stem: 'Ở chuột, lông đen (D) trội hoàn toàn so với lông trắng (d). Khi thực hiện phép lai phân tích Dd × dd, tỉ lệ kiểu hình ở đời con là',
        options: ['3 lông đen : 1 lông trắng.', '1 lông đen : 1 lông trắng.', '100% lông đen.', '100% lông trắng.'],
        answer: 1,
        explain: 'Dd × dd → 1Dd (lông đen) : 1dd (lông trắng).'
      },
      {
        id: 'eb-q10', num: 10, lessonId: 'bai-38', topicId: 'cd7', group: 'sinhhoc', level: 'Biết',
        stem: 'Đơn phân cấu tạo nên phân tử DNA là các',
        options: ['amino acid.', 'nucleotide (A, T, G, C).', 'acid béo.', 'phân tử glucose.'],
        answer: 1,
        explain: 'DNA được cấu tạo từ 4 loại đơn phân nucleotide là A, T, G, C.'
      },
      {
        id: 'eb-q11', num: 11, lessonId: 'bai-38', topicId: 'cd7', group: 'sinhhoc', level: 'Biết',
        stem: 'Phát biểu nào sau đây đúng khi nói về gene?',
        options: ['Gene là một đoạn DNA mang thông tin mã hóa sản phẩm nhất định.', 'Gene là một phân tử protein hoàn chỉnh.', 'Gene chỉ tồn tại ở tế bào thực vật.', 'Gene là một loại lipid dự trữ năng lượng.'],
        answer: 0,
        explain: 'Gene là một đoạn của phân tử DNA mang thông tin mã hóa chuỗi polypeptide hoặc phân tử RNA.'
      },
      {
        id: 'eb-q12', num: 12, lessonId: 'bai-39', topicId: 'cd7', group: 'sinhhoc', level: 'Hiểu',
        stem: 'Một đoạn mạch khuôn có trình tự 3\'–TAC GGC ATT–5\'. Trình tự nucleotide trên mRNA được phiên mã từ đoạn mạch trên là',
        options: ['5\'–AUG CCG UAA–3\'.', '3\'–AUG CCG UAA–5\'.', '5\'–ATG CCG TAA–3\'.', '5\'–UAC GGC AUU–3\'.'],
        answer: 0,
        explain: '3\'–TAC GGC ATT–5\' → mRNA 5\'–AUG CCG UAA–3\'.'
      }
    ],
    tf: [
      {
        id: 'eb-q13', num: 13, group: 'hoahoc',
        stem: 'Nhúng một thanh sắt (Fe) sạch vào dung dịch silver nitrate (AgNO<sub>3</sub>). Sau một thời gian thấy có lớp kim loại màu trắng bạc bám ngoài thanh sắt. Kết hợp quy tắc thực hành phòng thí nghiệm, xét các nhận định:',
        items: [
          { text: 'a) Iron đã đẩy silver ra khỏi dung dịch muối AgNO<sub>3</sub> tạo thành muối sắt và kim loại Ag.', ans: true, lessonId: 'bai-18', topicId: 'cd4', level: 'Biết' },
          { text: 'b) Gang cứng và giòn hơn sắt nguyên chất vì chứa hàm lượng carbon từ 2% đến 5%.', ans: true, lessonId: 'bai-20', topicId: 'cd4', level: 'Hiểu' },
          { text: 'c) Trước khi đun nóng đáy ống nghiệm, cần hơ đều toàn bộ thân ống nghiệm qua ngọn lửa đèn cồn.', ans: true, lessonId: 'bai-1', topicId: 'cd1', level: 'Hiểu' },
          { text: 'd) Khi lấy dung dịch acid đặc bằng ống hút, có thể dùng miệng hút nhẹ nếu không tìm thấy quả bóp cao su.', ans: false, lessonId: 'bai-1', topicId: 'cd1', level: 'Vận dụng' }
        ],
        explain: 'd) Sai: tuyệt đối không bao giờ dùng miệng để hút hóa chất.'
      },
      {
        id: 'eb-q14', num: 14, group: 'hoahoc',
        stem: 'Ethane (C<sub>2</sub>H<sub>6</sub>) có trong khí thiên nhiên; butene (C<sub>4</sub>H<sub>8</sub>) thuộc dãy alkene. Cho C = 12, H = 1, O = 16. Xét các phát biểu:',
        items: [
          { text: 'a) Ethane và butene đều thuộc loại hợp chất hữu cơ hydrocarbon.', ans: true, lessonId: 'bai-22', topicId: 'cd5', level: 'Biết' },
          { text: 'b) Trong phân tử butene (C<sub>4</sub>H<sub>8</sub>) mạch hở có một liên kết đôi C=C.', ans: true, lessonId: 'bai-24', topicId: 'cd5', level: 'Biết' },
          { text: 'c) Khí ethane phản ứng nhanh với dung dịch nước bromine làm mất màu nâu đỏ của bromine.', ans: false, lessonId: 'bai-23', topicId: 'cd5', level: 'Hiểu' },
          { text: 'd) Đốt cháy hoàn toàn 15 gam ethane thu được 44 gam khí carbon dioxide.', ans: true, lessonId: 'bai-25', topicId: 'cd5', level: 'Vận dụng' }
        ],
        explain: 'c) Sai: ethane là alkane nên không làm mất màu nước bromine. d) Đúng: n(C<sub>2</sub>H<sub>6</sub>) = 15/30 = 0,5 mol ⇒ n(CO<sub>2</sub>) = 2 × 0,5 = 1 mol ⇒ m(CO<sub>2</sub>) = 44 gam.'
      }
    ],
    short: [
      {
        id: 'eb-q15', num: 15, lessonId: 'bai-5', topicId: 'cd3', group: 'vatli', level: 'Hiểu',
        stem: 'Tia sáng truyền từ không khí vào nước với góc tới i = 45° (sin 45° = 0,707), góc khúc xạ đo được có sin r = 0,532. Chiết suất của nước bằng bao nhiêu (làm tròn đến hai chữ số thập phân)?',
        accepted: ['1,33', '1.33'],
        displayAnswer: '1,33',
        explain: 'n = sin i / sin r = 0,707 / 0,532 ≈ 1,3289 ≈ 1,33.'
      },
      {
        id: 'eb-q16', num: 16, lessonId: 'bai-37', topicId: 'cd7', group: 'sinhhoc', level: 'Biết',
        stem: 'Cơ thể có kiểu gene AABbDD, các gene phân li độc lập, khi tạo giao tử sẽ cho tối đa bao nhiêu loại giao tử?',
        accepted: ['2', '2 loại'],
        displayAnswer: '2',
        explain: 'Chỉ có 1 cặp dị hợp (Bb) nên tạo 2<sup>1</sup> = 2 loại giao tử (ABD và AbD).'
      },
      {
        id: 'eb-q17', num: 17, lessonId: 'bai-21', topicId: 'cd4', group: 'hoahoc', level: 'Biết',
        stem: 'Phi kim nào ở thể rắn màu vàng nhạt, được dùng làm nguyên liệu chính sản xuất sulfuric acid (H<sub>2</sub>SO<sub>4</sub>) và lưu hóa cao su?',
        accepted: ['sulfur', 'lưu huỳnh', 's'],
        displayAnswer: 'Sulfur (Lưu huỳnh)',
        explain: 'Sulfur (S) là phi kim màu vàng dùng sản xuất H<sub>2</sub>SO<sub>4</sub> và lưu hóa cao su.'
      },
      {
        id: 'eb-q18', num: 18, lessonId: 'bai-19', topicId: 'cd4', group: 'hoahoc', level: 'Vận dụng',
        stem: 'Cho 6,5 gam kẽm (Zn = 65) tác dụng hoàn toàn với dung dịch HCl dư. Ở điều kiện chuẩn (25 °C, 1 bar; 24,79 L/mol), thể tích khí H<sub>2</sub> thu được là bao nhiêu lít (làm tròn đến hai chữ số thập phân)?',
        accepted: ['2,48', '2.48', '2,48 lít', '2.48 lít', '2,48 l'],
        displayAnswer: '2,48 lít',
        explain: 'n(Zn) = 6,5/65 = 0,1 mol = n(H<sub>2</sub>) ⇒ V = 0,1 × 24,79 = 2,479 ≈ 2,48 lít.'
      }
    ],
    essay: [
      {
        id: 'eb-q19', num: 19, group: 'hoahoc', topicId: 'cd6',
        stem: 'Cho hai chất hữu cơ có công thức phân tử lần lượt là C<sub>2</sub>H<sub>6</sub>O (lỏng, tan vô hạn trong nước, tác dụng được với Na) và C<sub>2</sub>H<sub>4</sub>O<sub>2</sub> (vị chua, làm đỏ quỳ tím).<br><strong>a)</strong> Gọi tên và viết công thức cấu tạo thu gọn kèm nhóm chức của hai chất trên.<br><strong>b) Ý 1:</strong> Dùng dung dịch loãng của chất C<sub>2</sub>H<sub>4</sub>O<sub>2</sub> (giấm ăn) đổ vào vỏ trứng (chứa CaCO<sub>3</sub>) thấy có sủi bọt khí. Giải thích và viết phương trình hóa học.<br><strong>Ý 2:</strong> Nêu sản phẩm thu được khi đun nóng chất béo (R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> với dung dịch NaOH và viết phương trình hóa học tổng quát.',
        rubric: [
          { text: 'a1) C<sub>2</sub>H<sub>6</sub>O là ethylic alcohol, CTCT: CH<sub>3</sub>–CH<sub>2</sub>–OH, nhóm chức –OH.', points: 0.25, lessonId: 'bai-26', level: 'Biết' },
          { text: 'a2) C<sub>2</sub>H<sub>4</sub>O<sub>2</sub> là acetic acid, CTCT: CH<sub>3</sub>–COOH, nhóm chức –COOH.', points: 0.25, lessonId: 'bai-27', level: 'Biết' },
          { text: 'b1) Acetic acid phản ứng với CaCO<sub>3</sub> trong vỏ trứng sinh ra khí CO<sub>2</sub> gây sủi bọt. PTHH: 2CH<sub>3</sub>COOH + CaCO<sub>3</sub> → (CH<sub>3</sub>COO)<sub>2</sub>Ca + CO<sub>2</sub>↑ + H<sub>2</sub>O.', points: 0.25, lessonId: 'bai-27', level: 'Hiểu' },
          { text: 'b2) Sản phẩm là muối sodium của acid béo (xà phòng) và glycerol. PTHH: (R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + 3NaOH →<sup>t°</sup> 3R–COONa + C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>.', points: 0.25, lessonId: 'bai-28', level: 'Hiểu' }
        ]
      },
      {
        id: 'eb-q20', num: 20, group: 'vatli', topicId: 'cd2',
        stem: 'Một máy nâng hàng đưa một kiện vật liệu khối lượng 60 kg từ mặt đất lên sàn tầng cao 12,8 m mất thời gian 16 giây. Lấy g = 10 m/s<sup>2</sup>, bỏ qua ma sát.<br><strong>a)</strong> Tính công tối thiểu và công suất của máy nâng.<br><strong>b)</strong> Giả sử kiện vật liệu tuột khỏi móc ở độ cao 12,8 m và rơi tự do xuống mặt đất. Dùng định luật bảo toàn cơ năng để tính tốc độ của kiện vật liệu ngay trước khi chạm đất.',
        rubric: [
          { text: 'a1) Trọng lượng P = 60 × 10 = 600 N. Công tối thiểu A = P·h = 600 × 12,8 = 7 680 J.', points: 0.25, lessonId: 'bai-4', level: 'Hiểu' },
          { text: 'a2) Công suất P = A / t = 7 680 / 16 = 480 W.', points: 0.25, lessonId: 'bai-4', level: 'Hiểu' },
          { text: 'b1) Chọn mốc thế năng tại mặt đất. Bảo toàn cơ năng: m·g·h = ½·m·v<sup>2</sup>.', points: 0.25, lessonId: 'bai-3', level: 'Vận dụng' },
          { text: 'b2) Suy ra v = √(2 × 10 × 12,8) = √256 = 16 m/s.', points: 0.25, lessonId: 'bai-3', level: 'Vận dụng' }
        ],
        diagramCaption: 'Sơ đồ nâng kiện hàng lên độ cao h = 12,8 m và bảo toàn cơ năng khi rơi tự do',
        diagramSvg: `<svg viewBox="0 0 440 190" xmlns="http://www.w3.org/2000/svg">
          <rect width="440" height="190" fill="#f8fafc" rx="8"/>
          <line x1="20" y1="162" x2="420" y2="162" stroke="#475569" stroke-width="2.5"/>
          <text x="155" y="180" fill="#475569" font-size="11" font-weight="700">Mặt đất (Mốc thế năng h = 0)</text>
          <rect x="70" y="45" width="44" height="36" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <text x="77" y="67" font-size="11" font-weight="700" fill="#0f172a">60 kg</text>
          <line x1="92" y1="45" x2="92" y2="14" stroke="#0f766e" stroke-width="2.5"/>
          <polygon points="88,18 92,8 96,18" fill="#0f766e"/>
          <text x="100" y="22" fill="#0f766e" font-size="11" font-weight="700">F ≥ P = 600 N</text>
          <line x1="45" y1="45" x2="45" y2="162" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,4"/>
          <text x="12" y="108" fill="#334155" font-size="11" font-weight="700">12,8m</text>
          <rect x="290" y="45" width="44" height="36" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="297" y="67" font-size="11" font-weight="700" fill="#0f172a">Wₜ = 7680J</text>
          <line x1="312" y1="86" x2="312" y2="146" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="4,3"/>
          <polygon points="308,142 312,152 316,142" fill="#dc2626"/>
          <text x="322" y="122" fill="#dc2626" font-size="11" font-weight="700">Rơi tự do</text>
          <text x="265" y="156" fill="#d97706" font-size="11" font-weight="700">Chạm đất: v = 16 m/s</text>
        </svg>`
      },
      {
        id: 'eb-q21', num: 21, group: 'sinhhoc', topicId: 'cd7',
        stem: 'Một đoạn gene có mạch khuôn với trình tự nucleotide:<br><span class="mono">Mạch khuôn: 3\'–TAC AGG CAA GCT–5\'</span><br>Bảng mã di truyền rút gọn: <strong>AUG</strong> – Met; <strong>UCC</strong> – Ser; <strong>GUU</strong> – Val; <strong>CGA</strong> – Arg; <strong>UAA</strong> – codon kết thúc.<br><strong>a)</strong> Viết trình tự nucleotide trên mRNA (ghi rõ chiều) được phiên mã từ mạch khuôn trên và xác định trình tự chuỗi polypeptide tương ứng.<br><strong>b)</strong> Đột biến thay thế nucleotide thứ 7 trên mạch khuôn (tính từ đầu 3\') từ <strong>C</strong> thành <strong>A</strong> (tạo bộ ba thứ 3 là ATT). Viết trình tự mRNA sau đột biến, nêu hậu quả đối với chuỗi polypeptide và gọi tên dạng đột biến.',
        rubric: [
          { text: 'a1) mRNA (5\'→3\', U thay T): 5\'–AUG UCC GUU CGA–3\'.', points: 0.25, lessonId: 'bai-39', level: 'Vận dụng' },
          { text: 'a2) Chuỗi polypeptide: Met – Ser – Val – Arg (4 amino acid).', points: 0.25, lessonId: 'bai-40', level: 'Vận dụng' },
          { text: 'b1) Mạch khuôn sau đột biến: 3\'–TAC AGG ATT GCT–5\' ⇒ mRNA: 5\'–AUG UCC UAA CGA–3\'.', points: 0.25, lessonId: 'bai-41', level: 'Vận dụng' },
          { text: 'b2) Bộ ba thứ 3 là UAA (codon kết thúc) nên dịch mã dừng sớm, chuỗi chỉ còn 2 amino acid (Met – Ser), mất chức năng bình thường. Đây là đột biến thay thế một cặp nucleotide (đột biến điểm).', points: 0.25, lessonId: 'bai-41', level: 'Vận dụng' }
        ],
        diagramCaption: 'Sơ đồ phiên mã, dịch mã bình thường và hậu quả đột biến tạo codon kết thúc sớm UAA',
        diagramSvg: `<svg viewBox="0 0 440 155" xmlns="http://www.w3.org/2000/svg">
          <rect width="440" height="155" fill="#f8fafc" rx="8"/>
          <text x="14" y="24" fill="#0f766e" font-size="11" font-weight="700">Bình thường:</text>
          <text x="105" y="24" font-family="monospace" font-size="11" fill="#334155">5'-AUG UCC GUU CGA-3'  ⇒  Met – Ser – Val – Arg</text>
          <line x1="14" y1="44" x2="426" y2="44" stroke="#cbd5e1" stroke-dasharray="4,4"/>
          <text x="14" y="68" fill="#dc2626" font-size="11" font-weight="700">Đột biến (C→A):</text>
          <text x="115" y="68" font-family="monospace" font-size="11" fill="#334155">3'-TAC AGG <tspan fill="#dc2626" font-weight="700">A</tspan>TT GCT-5' → 5'-AUG UCC <tspan fill="#dc2626" font-weight="700">UAA</tspan> CGA-3'</text>
          <rect x="115" y="88" width="60" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="132" y="104" font-size="11" font-weight="700">Met</text>
          <text x="180" y="104" font-size="12">–</text>
          <rect x="193" y="88" width="60" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="211" y="104" font-size="11" font-weight="700">Ser</text>
          <rect x="266" y="88" width="125" height="24" rx="5" fill="#fee2e2" stroke="#dc2626"/><text x="275" y="104" fill="#b91c1c" font-size="11" font-weight="700">DỪNG SỚM (UAA)</text>
          <text x="14" y="138" fill="#475569" font-size="11">Chuỗi polypeptide ngắn còn 2 amino acid, mất chức năng bình thường.</text>
        </svg>`
      }
    ]
  }
];
