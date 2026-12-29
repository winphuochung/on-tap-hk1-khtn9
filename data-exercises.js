// Ngân hàng 115+ câu hỏi ôn luyện theo từng bài học (23 bài × đủ 4 dạng)
// 100% BIÊN SOẠN MỚI, không trùng câu hỏi/số liệu từ Mã đề 01 và 02 gốc.

const EXERCISES_DATA = {
  'bai-1': [
    {
      id: 'b1-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Dụng cụ nào sau đây thích hợp nhất để đo chính xác 25 mL nước cất trong phòng thí nghiệm?',
      options: ['Cốc thủy tinh chia vạch ước lượng', 'Ống đong chia vạch', 'Ống nghiệm chịu nhiệt', 'Đèn cồn'],
      answer: 1,
      explain: 'Ống đong có vạch chia nhỏ dùng để đo thể tích chất lỏng xác định (như 25 mL); cốc thủy tinh chỉ ước lượng thô.'
    },
    {
      id: 'b1-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Khi kết thúc thí nghiệm với đèn cồn, cách tắt lửa an toàn và đúng quy tắc là',
      options: ['Dùng miệng thổi mạnh vào ngọn lửa', 'Đổ nước trực tiếp lên bấc đèn', 'Dùng nắp đậy chụp lên ngọn lửa', 'Vẫy nhanh đèn cồn trong không khí'],
      answer: 2,
      explain: 'Thổi hoặc vẫy đèn có thể làm cồn tràn gây cháy; phải dùng nắp đậy để cách li oxygen.'
    },
    {
      id: 'b1-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Trong giờ thực hành KHTN 9, học sinh thực hiện các thao tác sau. Hãy xét tính đúng – sai của mỗi nhận định:',
      items: [
        { text: 'a) Đọc kĩ nhãn hóa chất trước khi lấy ra khỏi lọ đựng.', ans: true },
        { text: 'b) Hướng miệng ống nghiệm đang đun về phía bạn cùng nhóm để quan sát rõ hơn.', ans: false },
        { text: 'c) Ghi lại trung thực số liệu đo được dù hơi lệch so với dự đoán ban đầu.', ans: true },
        { text: 'd) Đổ toàn bộ dung dịch hóa chất dư sau thí nghiệm vào bồn rửa nước sinh hoạt.', ans: false }
      ],
      explain: 'a) Đúng. b) Sai: phải hướng miệng ống nghiệm về phía không có người. c) Đúng: trung thực khoa học. d) Sai: hóa chất thừa phải thu gom xử lí theo hướng dẫn của giáo viên.'
    },
    {
      id: 'b1-short1', type: 'short', level: 'Biết',
      stem: 'Để kẹp ống nghiệm khi đun nóng trên ngọn lửa đèn cồn, ta dùng kẹp gỗ kẹp ở vị trí cách miệng ống khoảng một phần mấy chiều dài ống nghiệm? (ghi phân số, ví dụ 1/3)',
      accepted: ['1/3', 'một phần ba'],
      displayAnswer: '1/3',
      explain: 'Kẹp gỗ được kẹp ở khoảng 1/3 chiều dài ống nghiệm tính từ miệng ống để đảm bảo chắc chắn và không cháy kẹp.'
    },
    {
      id: 'b1-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Nhóm bạn Minh làm thí nghiệm đo chiết suất nhưng kết quả đo góc khúc xạ có sai số nhỏ so với lí thuyết. Hãy nêu 2 nguyên nhân có thể gây sai số và cách nhóm Minh nên trình bày trong báo cáo thuyết trình.',
      rubric: [
        { text: 'Nêu được 1 nguyên nhân khách quan/thao tác (đọc vạch chia thước đo góc lệch mắt, tia sáng hơi rộng...).', points: 0.25 },
        { text: 'Nêu được nguyên nhân thứ 2 hoặc cách khắc phục (đo lặp lại nhiều lần lấy giá trị trung bình).', points: 0.25 },
        { text: 'Khẳng định giữ nguyên số liệu thực tế, không tự ý sửa cho khớp lí thuyết.', points: 0.25 },
        { text: 'Biết phân tích nguyên nhân sai số trong phần Thảo luận khi thuyết trình.', points: 0.25 }
      ]
    }
  ],

  'bai-2': [
    {
      id: 'b2-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Nếu khối lượng của một ô tô không đổi nhưng tốc độ tăng gấp 2 lần thì động năng của ô tô sẽ',
      options: ['tăng 2 lần.', 'tăng 4 lần.', 'giảm 2 lần.', 'không thay đổi.'],
      answer: 1,
      explain: 'W<sub>đ</sub> = ½mv<sup>2</sup> tỉ lệ thuận với bình phương tốc độ, nên v tăng 2 lần thì W<sub>đ</sub> tăng 2<sup>2</sup> = 4 lần.'
    },
    {
      id: 'b2-mcq2', type: 'mcq', level: 'Vận dụng',
      stem: 'Một quả dừa có khối lượng 1,5 kg đang ở trên cây cao 6 m so với mặt đất. Lấy g = 10 m/s<sup>2</sup>. Thế năng trọng trường của quả dừa so với mặt đất là',
      options: ['9 J.', '45 J.', '90 J.', '150 J.'],
      answer: 2,
      explain: 'W<sub>t</sub> = m·g·h = 1,5 × 10 × 6 = 90 J.'
    },
    {
      id: 'b2-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Một vận động viên đạp xe có tổng khối lượng (người và xe) là 60 kg chạy đều với tốc độ 10 m/s trên đường nằm ngang (chọn mốc thế năng tại mặt đường). Xét các nhận định sau:',
      items: [
        { text: 'a) Động năng của người và xe bằng 3 000 J.', ans: true },
        { text: 'b) Thế năng trọng trường của người và xe so với mặt đường bằng 600 J.', ans: false },
        { text: 'c) Nếu người và xe lên dốc cao, thế năng trọng trường tăng dần.', ans: true },
        { text: 'd) Động năng là đại lượng có thể nhận giá trị âm.', ans: false }
      ],
      explain: 'a) W<sub>đ</sub> = ½ × 60 × 10<sup>2</sup> = 3 000 J (Đúng). b) Ở mặt đường h = 0 nên W<sub>t</sub> = 0 J (Sai). c) Độ cao tăng thì W<sub>t</sub> tăng (Đúng). d) m &gt; 0, v<sup>2</sup> ≥ 0 nên W<sub>đ</sub> ≥ 0 (Sai).'
    },
    {
      id: 'b2-short1', type: 'short', level: 'Vận dụng',
      stem: 'Một xe máy khối lượng 120 kg chạy với tốc độ 5 m/s. Động năng của xe máy bằng bao nhiêu Jun (J)?',
      accepted: ['1500', '1500 j', '1500j'],
      displayAnswer: '1500 J',
      explain: 'W<sub>đ</sub> = ½ · m · v<sup>2</sup> = 0,5 × 120 × 5<sup>2</sup> = 1500 J.'
    },
    {
      id: 'b2-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Một máy bay không người lái khối lượng 4 kg bay ở độ cao 25 m so với mặt đất với tốc độ 10 m/s (g = 10 m/s<sup>2</sup>). Hãy tính động năng và thế năng trọng trường của máy bay.',
      rubric: [
        { text: 'Viết đúng công thức động năng W<sub>đ</sub> = ½mv<sup>2</sup>.', points: 0.25 },
        { text: 'Tính đúng W<sub>đ</sub> = 0,5 × 4 × 10<sup>2</sup> = 200 J.', points: 0.25 },
        { text: 'Viết đúng công thức thế năng W<sub>t</sub> = m·g·h.', points: 0.25 },
        { text: 'Tính đúng W<sub>t</sub> = 4 × 10 × 25 = 1000 J.', points: 0.25 }
      ]
    }
  ],

  'bai-3': [
    {
      id: 'b3-mcq1', type: 'mcq', level: 'Hiểu',
      stem: 'Ném một viên bi thẳng đứng lên cao (bỏ qua sức cản không khí). Trong quá trình viên bi đang bay lên,',
      options: ['động năng tăng, thế năng giảm.', 'động năng chuyển hóa thành thế năng.', 'cơ năng tăng dần.', 'thế năng chuyển hóa thành động năng.'],
      answer: 1,
      explain: 'Khi bay lên, tốc độ giảm (W<sub>đ</sub> giảm) và độ cao tăng (W<sub>t</sub> tăng), tức động năng chuyển hóa thành thế năng, cơ năng bảo toàn.'
    },
    {
      id: 'b3-mcq2', type: 'mcq', level: 'Vận dụng',
      stem: 'Thả rơi một hòn đá từ độ cao 45 m xuống đất, bỏ qua lực cản không khí, lấy g = 10 m/s<sup>2</sup>. Tốc độ của hòn đá ngay trước khi chạm đất là',
      options: ['15 m/s.', '20 m/s.', '30 m/s.', '45 m/s.'],
      answer: 2,
      explain: 'Bảo toàn cơ năng: v = √(2gh) = √(2 × 10 × 45) = √900 = 30 m/s.'
    },
    {
      id: 'b3-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Một quả cầu khối lượng 2 kg được thả rơi tự do từ độ cao 20 m xuống mặt đất (g = 10 m/s<sup>2</sup>, bỏ qua ma sát). Xét các phát biểu:',
      items: [
        { text: 'a) Cơ năng ban đầu của quả cầu bằng 400 J.', ans: true },
        { text: 'b) Ở độ cao 10 m, động năng của quả cầu bằng thế năng của nó.', ans: true },
        { text: 'c) Khi chạm đất, thế năng đạt giá trị cực đại.', ans: false },
        { text: 'd) Nếu có lực cản không khí đáng kể, cơ năng của quả cầu giảm dần khi rơi.', ans: true }
      ],
      explain: 'a) W = mgh = 2 × 10 × 20 = 400 J (Đúng). b) Tại h = 10 m, W<sub>t</sub> = 200 J nên W<sub>đ</sub> = 400 − 200 = 200 J (Đúng). c) Chạm đất h = 0 nên W<sub>t</sub> = 0 (Sai). d) Lực cản sinh công cản làm cơ năng chuyển thành nhiệt năng (Đúng).'
    },
    {
      id: 'b3-short1', type: 'short', level: 'Vận dụng',
      stem: 'Một vật được ném thẳng đứng lên từ mặt đất với tốc độ 20 m/s (bỏ qua lực cản, g = 10 m/s<sup>2</sup>). Độ cao cực đại vật đạt được là bao nhiêu mét?',
      accepted: ['20', '20 m', '20m'],
      displayAnswer: '20 m',
      explain: '½mv<sup>2</sup> = mgh<sub>max</sub> ⇒ h<sub>max</sub> = v<sup>2</sup>/(2g) = 400/20 = 20 m.'
    },
    {
      id: 'b3-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Một vận động viên trượt ván khối lượng 50 kg bắt đầu trượt từ đỉnh dốc cao 5 m (tốc độ ban đầu bằng 0), bỏ qua ma sát, lấy g = 10 m/s<sup>2</sup>. Vẽ sơ đồ minh họa sự chuyển hóa cơ năng, tính cơ năng tại đỉnh dốc và tốc độ tại chân dốc.',
      rubric: [
        { text: 'Tính đúng cơ năng tại đỉnh dốc: W = mgh = 50 × 10 × 5 = 2500 J.', points: 0.25 },
        { text: 'Áp dụng định luật bảo toàn cơ năng: W<sub>đ chân dốc</sub> = W = 2500 J.', points: 0.25 },
        { text: 'Viết công thức v = √(2gh) hoặc ½mv<sup>2</sup> = 2500.', points: 0.25 },
        { text: 'Tính đúng tốc độ v = √(2 × 10 × 5) = 10 m/s.', points: 0.25 }
      ],
      diagramCaption: 'Sơ đồ chuyển hóa thế năng (Wₜ) thành động năng (Wđ) và bảo toàn cơ năng (W = 2500 J)',
      diagramSvg: `<svg viewBox="0 0 440 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="440" height="220" fill="#f8fafc" rx="8"/>
        <line x1="20" y1="185" x2="420" y2="185" stroke="#475569" stroke-width="2.5"/>
        <path d="M 55 55 Q 150 175 300 185" fill="none" stroke="#0f766e" stroke-width="3"/>
        <line x1="55" y1="55" x2="55" y2="185" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4"/>
        <text x="16" y="125" fill="#0f766e" font-size="12" font-weight="700">h = 5 m</text>
        <circle cx="55" cy="47" r="9" fill="#0284c7" stroke="#0f172a" stroke-width="1.5"/>
        <text x="72" y="42" fill="#0f172a" font-size="11" font-weight="700">Đỉnh dốc (v = 0)</text>
        <text x="72" y="57" fill="#0284c7" font-size="11">Wₜ = 2500 J; Wđ = 0</text>
        <circle cx="300" cy="176" r="9" fill="#d97706" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M 314 176 L 352 176" stroke="#dc2626" stroke-width="2.2"/>
        <polygon points="352,172 360,176 352,180" fill="#dc2626"/>
        <text x="248" y="148" fill="#0f172a" font-size="11" font-weight="700">Chân dốc (h = 0)</text>
        <text x="248" y="163" fill="#d97706" font-size="11">Wđ = 2500 J; v = 10 m/s</text>
        <text x="20" y="206" fill="#475569" font-size="11">Mốc thế năng tại chân dốc (W = Wₜ + Wđ = 2500 J không đổi)</text>
      </svg>`
    }
  ],

  'bai-4': [
    {
      id: 'b4-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Đơn vị nào sau đây là đơn vị của công suất?',
      options: ['Jun (J).', 'Niutơn (N).', 'Oát (W).', 'Mét trên giây (m/s).'],
      answer: 2,
      explain: 'Công suất P = A/t có đơn vị là Oát (W), với 1 W = 1 J/s.'
    },
    {
      id: 'b4-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Một công nhân đẩy xe hàng đi được 15 m theo phương nằm ngang với lực đẩy không đổi 80 N. Công của lực đẩy là',
      options: ['1 200 J.', '95 J.', '600 J.', '1 500 J.'],
      answer: 0,
      explain: 'A = F · s = 80 × 15 = 1 200 J.'
    },
    {
      id: 'b4-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Một máy bơm nước thực hiện công 36 000 J trong thời gian 1 phút. Xét các nhận định sau:',
      items: [
        { text: 'a) Công suất của máy bơm là 600 W.', ans: true },
        { text: 'b) Công suất 600 W có nghĩa là mỗi giây máy bơm thực hiện được công 600 J.', ans: true },
        { text: 'c) Nếu máy hoạt động liên tục trong 10 giây thì thực hiện được công 3 600 J.', ans: false },
        { text: 'd) Công suất 0,6 kW tương đương với 600 W.', ans: true }
      ],
      explain: 'a) P = 36000 / 60 = 600 W (Đúng). b) Đúng theo định nghĩa. c) A = 600 × 10 = 6000 J (Sai). d) 0,6 × 1000 = 600 W (Đúng).'
    },
    {
      id: 'b4-short1', type: 'short', level: 'Hiểu',
      stem: 'Một đầu máy xe lửa kéo đoàn tàu với lực kéo 4 000 N chuyển động đều với tốc độ 15 m/s. Công suất của đầu máy bằng bao nhiêu kW?',
      accepted: ['60', '60 kw', '60kw'],
      displayAnswer: '60 kW',
      explain: 'P = F · v = 4000 × 15 = 60 000 W = 60 kW.'
    },
    {
      id: 'b4-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Một động cơ điện nâng đều một bao xi măng khối lượng 50 kg lên tầng cao 12 m trong thời gian 20 giây (g = 10 m/s<sup>2</sup>, bỏ qua ma sát). Tính công tối thiểu và công suất của động cơ.',
      rubric: [
        { text: 'Tính trọng lượng bao xi măng: P = m·g = 50 × 10 = 500 N.', points: 0.25 },
        { text: 'Tính công tối thiểu: A = P·h = 500 × 12 = 6 000 J.', points: 0.25 },
        { text: 'Viết công thức công suất P = A/t.', points: 0.25 },
        { text: 'Tính đúng công suất P = 6 000 / 20 = 300 W.', points: 0.25 }
      ]
    }
  ],

  'bai-5': [
    {
      id: 'b5-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Khi tia sáng truyền xiên góc từ không khí vào nước, nhận xét nào sau đây đúng?',
      options: ['Góc khúc xạ lớn hơn góc tới.', 'Góc khúc xạ nhỏ hơn góc tới.', 'Tia khúc xạ trùng với pháp tuyến.', 'Tia khúc xạ không bị lệch hướng.'],
      answer: 1,
      explain: 'Truyền từ môi trường chiết suất nhỏ (không khí, n ≈ 1) sang môi trường chiết suất lớn (nước, n ≈ 1,33) thì r &lt; i.'
    },
    {
      id: 'b5-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Chiếu tia sáng từ không khí vào một chất lỏng trong suốt với góc tới i = 30°, đo được góc khúc xạ r = 20°. Chiết suất của chất lỏng xấp xỉ bằng (lấy sin 30° = 0,5; sin 20° ≈ 0,342)',
      options: ['1,25.', '1,46.', '0,68.', '1,73.'],
      answer: 1,
      explain: 'n = sin i / sin r = 0,5 / 0,342 ≈ 1,46.'
    },
    {
      id: 'b5-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét hiện tượng khúc xạ ánh sáng qua mặt phân cách hai môi trường trong suốt:',
      items: [
        { text: 'a) Góc tới là góc hợp bởi tia tới và mặt phân cách hai môi trường.', ans: false },
        { text: 'b) Tia khúc xạ nằm trong mặt phẳng tới và ở bên kia pháp tuyến so với tia tới.', ans: true },
        { text: 'c) Khi chiếu tia sáng vuông góc với mặt phân cách (i = 0°), tia sáng truyền thẳng (r = 0°).', ans: true },
        { text: 'd) Tỉ số sin i / sin r luôn thay đổi khi thay đổi góc tới i.', ans: false }
      ],
      explain: 'a) Sai: góc tới là góc giữa tia tới và pháp tuyến. b) Đúng. c) Đúng. d) Sai: tỉ số sin i / sin r là hằng số n<sub>2</sub>/n<sub>1</sub>.'
    },
    {
      id: 'b5-short1', type: 'short', level: 'Hiểu',
      stem: 'Một tia sáng truyền từ không khí vào một bản nhựa trong suốt với sin i = 0,75 và sin r = 0,50. Chiết suất của bản nhựa bằng bao nhiêu?',
      accepted: ['1,5', '1.5', '1,50', '1.50'],
      displayAnswer: '1,5',
      explain: 'n = sin i / sin r = 0,75 / 0,50 = 1,5.'
    },
    {
      id: 'b5-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Vẽ hình đường truyền tia sáng và giải thích vì sao khi nhìn xuống hồ nước trong, ta thấy đáy hồ có vẻ nông hơn so với độ sâu thực tế.',
      rubric: [
        { text: 'Tia sáng từ đáy hồ truyền từ nước (chiết suất lớn) ra không khí (chiết suất nhỏ).', points: 0.25 },
        { text: 'Tại mặt nước tia sáng bị khúc xạ lệch xa pháp tuyến (góc khúc xạ lớn hơn góc tới).', points: 0.25 },
        { text: 'Mắt nhìn theo phương tia ló kéo dài sẽ thấy ảnh ảo của đáy hồ.', points: 0.25 },
        { text: 'Ảnh ảo nằm cao hơn vị trí thật của đáy hồ nên có cảm giác hồ nông hơn.', points: 0.25 }
      ],
      diagramCaption: 'Hình vẽ giải thích: Tia sáng từ điểm S ở đáy hồ khúc xạ ra không khí, đường kéo dài tạo ảnh ảo S\' cao hơn S',
      diagramSvg: `<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-b5" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#dc2626"/></marker>
        </defs>
        <rect x="0" y="0" width="440" height="105" fill="#f8fafc"/>
        <rect x="0" y="105" width="440" height="125" fill="#e0f2fe"/>
        <line x1="0" y1="105" x2="440" y2="105" stroke="#0284c7" stroke-width="2"/>
        <text x="14" y="24" fill="#334155" font-size="12" font-weight="700">Không khí (n ≈ 1,00)</text>
        <text x="14" y="216" fill="#0369a1" font-size="12" font-weight="700">Nước (n ≈ 1,33)</text>
        <!-- Pháp tuyến -->
        <line x1="210" y1="25" x2="210" y2="205" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,4"/>
        <text x="215" y="34" fill="#64748b" font-size="11">N</text>
        <!-- Điểm S thật & S' ảo -->
        <circle cx="130" cy="195" r="4.5" fill="#0f172a"/>
        <text x="115" y="212" fill="#0f172a" font-size="12" font-weight="700">S (đáy thật)</text>
        <circle cx="130" cy="148" r="4.5" fill="#0f766e"/>
        <text x="64" y="152" fill="#0f766e" font-size="12" font-weight="700">S' (ảnh ảo)</text>
        <!-- Tia tới S -> I -->
        <line x1="130" y1="195" x2="210" y2="105" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-b5)"/>
        <!-- Tia khúc xạ I -> Mắt -->
        <line x1="210" y1="105" x2="325" y2="40" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-b5)"/>
        <!-- Đường kéo dài -->
        <line x1="210" y1="105" x2="130" y2="148" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="5,4"/>
        <text x="332" y="44" fill="#0f172a" font-size="12" font-weight="700">👁️ Mắt</text>
      </svg>`
    }
  ],

  'bai-6': [
    {
      id: 'b6-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Trong điều kiện nào sau đây có thể xảy ra hiện tượng phản xạ toàn phần?',
      options: ['Ánh sáng truyền từ không khí vào nước.', 'Ánh sáng truyền từ nước vào thủy tinh.', 'Ánh sáng truyền từ thủy tinh ra không khí với góc tới lớn hơn góc giới hạn.', 'Ánh sáng truyền vuông góc với mặt phân cách.'],
      answer: 2,
      explain: 'Phản xạ toàn phần chỉ xảy ra khi n<sub>1</sub> &gt; n<sub>2</sub> (thủy tinh ra không khí) và i ≥ i<sub>gh</sub>.'
    },
    {
      id: 'b6-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Một khối nhựa trong suốt có chiết suất n = 2 đặt trong không khí (n<sub>kk</sub> = 1). Góc giới hạn phản xạ toàn phần khi ánh sáng truyền từ khối nhựa ra không khí là',
      options: ['30°.', '45°.', '60°.', '90°.'],
      answer: 0,
      explain: 'sin i<sub>gh</sub> = n<sub>2</sub>/n<sub>1</sub> = 1/2 = 0,5 ⇒ i<sub>gh</sub> = 30°.'
    },
    {
      id: 'b6-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét cấu tạo và nguyên lí hoạt động của sợi quang học dùng trong truyền dẫn internet:',
      items: [
        { text: 'a) Sợi quang hoạt động dựa trên hiện tượng phản xạ toàn phần liên tiếp bên trong lõi.', ans: true },
        { text: 'b) Phần lõi sợi quang phải có chiết suất nhỏ hơn lớp vỏ bọc bên ngoài.', ans: false },
        { text: 'c) Khi có phản xạ toàn phần, cường độ tia khúc xạ bằng 0.', ans: true },
        { text: 'd) Sợi quang còn được ứng dụng trong ống nội soi y học.', ans: true }
      ],
      explain: 'b) Sai: lõi phải có chiết suất LỚN hơn lớp vỏ để tia sáng phản xạ toàn phần trong lõi.'
    },
    {
      id: 'b6-short1', type: 'short', level: 'Hiểu',
      stem: 'Chiết suất của kim cương là n = 2,42; của không khí là 1. Tính sin i<sub>gh</sub> khi ánh sáng truyền từ kim cương ra không khí (làm tròn đến hai chữ số thập phân).',
      accepted: ['0,41', '0.41'],
      displayAnswer: '0,41',
      explain: 'sin i<sub>gh</sub> = 1 / 2,42 ≈ 0,413 ≈ 0,41.'
    },
    {
      id: 'b6-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Cho thủy tinh có chiết suất n = 1,5 đặt trong không khí (n = 1). Tính góc giới hạn phản xạ toàn phần (biết sin 41,8° ≈ 0,667), vẽ hình đường truyền tia sáng khi góc tới i = 50° từ thủy tinh ra không khí và kết luận có tia khúc xạ ló ra không khí không? Vì sao?',
      rubric: [
        { text: 'Viết công thức sin i<sub>gh</sub> = n<sub>2</sub>/n<sub>1</sub> = 1/1,5 ≈ 0,667.', points: 0.25 },
        { text: 'Suy ra góc giới hạn i<sub>gh</sub> ≈ 41,8°.', points: 0.25 },
        { text: 'So sánh i = 50° &gt; i<sub>gh</sub> ≈ 41,8°.', points: 0.25 },
        { text: 'Kết luận xảy ra phản xạ toàn phần nên KHÔNG có tia khúc xạ ló ra không khí.', points: 0.25 }
      ],
      diagramCaption: 'Hình vẽ hiện tượng phản xạ toàn phần khi ánh sáng truyền từ thủy tinh ra không khí với i = 50° > i_gh (41,8°)',
      diagramSvg: `<svg viewBox="0 0 440 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-b6" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#dc2626"/></marker>
          <marker id="arr-b6-r" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#d97706"/></marker>
        </defs>
        <rect x="0" y="0" width="440" height="95" fill="#f8fafc"/>
        <rect x="0" y="95" width="440" height="125" fill="#bae6fd"/>
        <line x1="0" y1="95" x2="440" y2="95" stroke="#334155" stroke-width="2"/>
        <line x1="220" y1="18" x2="220" y2="205" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,4"/>
        <text x="14" y="24" fill="#334155" font-size="12" font-weight="700">Không khí (n₂ = 1,00) – Không có tia khúc xạ</text>
        <text x="14" y="208" fill="#075985" font-size="12" font-weight="700">Thủy tinh (n₁ = 1,50)</text>
        <!-- Tia tới (i = 50°) -->
        <line x1="115" y1="183" x2="220" y2="95" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arr-b6)"/>
        <text x="150" y="168" fill="#dc2626" font-size="12" font-weight="700">i = 50°</text>
        <!-- Tia phản xạ toàn phần (i' = 50°) -->
        <line x1="220" y1="95" x2="325" y2="183" stroke="#d97706" stroke-width="2.8" marker-end="url(#arr-b6-r)"/>
        <text x="260" y="168" fill="#b45309" font-size="12" font-weight="700">i' = 50° (PXTP)</text>
        <circle cx="220" cy="95" r="4" fill="#0f172a"/>
      </svg>`
    }
  ],

  'bai-18': [
    {
      id: 'b18-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Kim loại nào sau đây dẫn điện tốt nhất ở điều kiện thường?',
      options: ['Đồng (Cu).', 'Nhôm (Al).', 'Bạc (Ag).', 'Vàng (Au).'],
      answer: 2,
      explain: 'Thứ tự dẫn điện giảm dần: Ag &gt; Cu &gt; Au &gt; Al &gt; Fe.'
    },
    {
      id: 'b18-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Kim loại nào sau đây tác dụng mạnh với nước ở nhiệt độ thường tạo dung dịch kiềm và khí hydrogen?',
      options: ['Fe.', 'Cu.', 'K.', 'Ag.'],
      answer: 2,
      explain: 'Potassium (K) là kim loại kiềm phản ứng mãnh liệt với nước: 2K + 2H<sub>2</sub>O → 2KOH + H<sub>2</sub>↑.'
    },
    {
      id: 'b18-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Cho lá kẽm (Zn) vào ống nghiệm chứa dung dịch đồng(II) sulfate (CuSO<sub>4</sub>). Xét các nhận định sau:',
      items: [
        { text: 'a) Có lớp kim loại màu đỏ bám ngoài lá kẽm.', ans: true },
        { text: 'b) Màu xanh lam của dung dịch đậm dần lên.', ans: false },
        { text: 'c) Phản ứng hóa học xảy ra là: Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu.', ans: true },
        { text: 'd) Nếu thay lá kẽm bằng lá bạc (Ag) thì cũng thu được hiện tượng tương tự.', ans: false }
      ],
      explain: 'b) Màu xanh nhạt dần do Cu<sup>2+</sup> giảm. d) Ag yếu hơn Cu nên không đẩy được Cu.'
    },
    {
      id: 'b18-short1', type: 'short', level: 'Biết',
      stem: 'Đốt cháy hoàn toàn bột magnesium (Mg) trong khí oxygen thu được chất rắn màu trắng có công thức hóa học là gì?',
      accepted: ['mgo', 'magnesium oxide'],
      displayAnswer: 'MgO',
      explain: '2Mg + O<sub>2</sub> →<sup>t°</sup> 2MgO.'
    },
    {
      id: 'b18-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Viết phương trình hóa học minh họa cho 4 tính chất hóa học chung của kim loại: (1) Al tác dụng O<sub>2</sub>, (2) Na tác dụng H<sub>2</sub>O, (3) Mg tác dụng dung dịch HCl, (4) Fe tác dụng dung dịch AgNO<sub>3</sub> (tạo muối sắt(II)).',
      rubric: [
        { text: '4Al + 3O<sub>2</sub> →<sup>t°</sup> 2Al<sub>2</sub>O<sub>3</sub>.', points: 0.25 },
        { text: '2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>↑.', points: 0.25 },
        { text: 'Mg + 2HCl → MgCl<sub>2</sub> + H<sub>2</sub>↑.', points: 0.25 },
        { text: 'Fe + 2AgNO<sub>3</sub> → Fe(NO<sub>3</sub>)<sub>2</sub> + 2Ag↓.', points: 0.25 }
      ]
    }
  ],

  'bai-19': [
    {
      id: 'b19-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Dãy kim loại nào sau đây được sắp xếp theo chiều hoạt động hóa học giảm dần?',
      options: ['K, Mg, Fe, Cu.', 'Fe, Mg, Cu, K.', 'Cu, Fe, Mg, K.', 'Mg, K, Fe, Cu.'],
      answer: 0,
      explain: 'Theo dãy hoạt động hóa học: K &gt; Mg &gt; Fe &gt; Cu.'
    },
    {
      id: 'b19-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Kim loại nào sau đây KHÔNG phản ứng với dung dịch H<sub>2</sub>SO<sub>4</sub> loãng?',
      options: ['Mg.', 'Al.', 'Zn.', 'Cu.'],
      answer: 3,
      explain: 'Cu đứng sau (H) trong dãy hoạt động hóa học nên không đẩy được hydrogen khỏi dung dịch acid loãng.'
    },
    {
      id: 'b19-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét ý nghĩa của dãy hoạt động hóa học: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au.',
      items: [
        { text: 'a) Kim loại đứng trước (H) đều phản ứng được với dung dịch HCl giải phóng khí H<sub>2</sub>.', ans: true },
        { text: 'b) Mg đẩy được Fe ra khỏi dung dịch FeCl<sub>2</sub>.', ans: true },
        { text: 'c) Na đẩy được Cu ra khỏi dung dịch CuSO<sub>4</sub> tạo ngay kim loại Cu tinh khiết.', ans: false },
        { text: 'd) Độ hoạt động hóa học tăng dần từ trái sang phải.', ans: false }
      ],
      explain: 'c) Na phản ứng với nước trước. d) Độ hoạt động GIẢM dần từ trái sang phải.'
    },
    {
      id: 'b19-short1', type: 'short', level: 'Vận dụng',
      stem: 'Cho 4,8 gam magnesium (Mg = 24) phản ứng hoàn toàn với dung dịch HCl dư. Thể tích khí H<sub>2</sub> thu được ở điều kiện chuẩn (25 °C, 1 bar; 24,79 lít/mol) là bao nhiêu lít (làm tròn 2 chữ số thập phân)?',
      accepted: ['4,96', '4.96', '4,96 lít', '4.96 lít', '4,96 l'],
      displayAnswer: '4,96 lít',
      explain: 'n(Mg) = 4,8/24 = 0,2 mol = n(H<sub>2</sub>). V = 0,2 × 24,79 = 4,958 ≈ 4,96 lít.'
    },
    {
      id: 'b19-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Hòa tan hoàn toàn 5,4 gam nhôm (Al = 27) vào dung dịch HCl dư. Viết phương trình hóa học và tính thể tích khí H<sub>2</sub> thu được ở điều kiện chuẩn (25 °C, 1 bar).',
      rubric: [
        { text: 'Viết đúng PTHH: 2Al + 6HCl → 2AlCl<sub>3</sub> + 3H<sub>2</sub>↑.', points: 0.25 },
        { text: 'Tính đúng n(Al) = 5,4 / 27 = 0,2 mol.', points: 0.25 },
        { text: 'Suy ra đúng n(H<sub>2</sub>) = (3/2) × 0,2 = 0,3 mol.', points: 0.25 },
        { text: 'Tính đúng V(H<sub>2</sub>) = 0,3 × 24,79 = 7,437 ≈ 7,44 lít.', points: 0.25 }
      ]
    }
  ],

  'bai-20': [
    {
      id: 'b20-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Để tách kim loại nhôm (Al) từ quặng bauxite (Al<sub>2</sub>O<sub>3</sub>) trong công nghiệp, người ta sử dụng phương pháp',
      options: ['nhiệt luyện dùng khí CO.', 'điện phân nóng chảy.', 'thủy luyện.', 'đun nóng trực tiếp ngoài không khí.'],
      answer: 1,
      explain: 'Al là kim loại hoạt động mạnh nên chỉ tách được bằng phương pháp điện phân nóng chảy.'
    },
    {
      id: 'b20-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Gang và thép đều là hợp kim của sắt với thành phần chính thứ hai là nguyên tố nào?',
      options: ['Đồng (Cu).', 'Carbon (C).', 'Nhôm (Al).', 'Kẽm (Zn).'],
      answer: 1,
      explain: 'Gang (2%–5% C) và thép (&lt; 2% C) là hợp kim của Fe và C.'
    },
    {
      id: 'b20-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét các phát biểu về tách kim loại và hợp kim:',
      items: [
        { text: 'a) Có thể dùng khí CO ở nhiệt độ cao để khử Fe<sub>2</sub>O<sub>3</sub> thành sắt.', ans: true },
        { text: 'b) Hợp kim thường cứng và bền hơn kim loại nguyên chất.', ans: true },
        { text: 'c) Thép không gỉ (inox) chứa thêm Cr và Ni giúp chống ăn mòn rất tốt.', ans: true },
        { text: 'd) Kim loại potassium (K) được tách bằng cách dùng than cốc (C) khử K<sub>2</sub>O.', ans: false }
      ],
      explain: 'd) Sai: K là kim loại hoạt động mạnh, phải điện phân nóng chảy.'
    },
    {
      id: 'b20-short1', type: 'short', level: 'Biết',
      stem: 'Hợp kim nhẹ, bền của nhôm với đồng, magnesium dùng chế tạo vỏ máy bay có tên là gì?',
      accepted: ['duralumin', 'duyra', 'đuyra'],
      displayAnswer: 'Duralumin',
      explain: 'Duralumin (đuyra) là hợp kim nhôm nhẹ và bền, dùng trong hàng không.'
    },
    {
      id: 'b20-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Vì sao trong sản xuất cửa, khung giàn, dao kéo người ta ưu tiên dùng thép hoặc inox thay vì sắt nguyên chất? Viết 1 phương trình hóa học tách sắt từ quặng hematite (Fe<sub>2</sub>O<sub>3</sub>) bằng khí CO.',
      rubric: [
        { text: 'Sắt nguyên chất khá mềm và dễ bị gỉ trong không khí ẩm.', points: 0.25 },
        { text: 'Thép/inox là hợp kim của sắt nên cứng hơn, chịu lực tốt hơn.', points: 0.25 },
        { text: 'Inox chứa thêm Cr, Ni giúp chống gỉ/chống ăn mòn vượt trội.', points: 0.25 },
        { text: 'Viết đúng PTHH: Fe<sub>2</sub>O<sub>3</sub> + 3CO →<sup>t°</sup> 2Fe + 3CO<sub>2</sub>.', points: 0.25 }
      ]
    }
  ],

  'bai-21': [
    {
      id: 'b21-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Đơn chất phi kim nào sau đây ở dạng than hoạt tính được dùng làm lõi lọc nước và mặt nạ phòng độc?',
      options: ['Sulfur.', 'Carbon.', 'Chlorine.', 'Phosphorus.'],
      answer: 1,
      explain: 'Than hoạt tính (carbon vô định hình) có khả năng hấp phụ chất khí và chất tan rất tốt.'
    },
    {
      id: 'b21-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Tính chất nào sau đây thường đặc trưng cho kim loại hơn là phi kim?',
      options: ['Có tính dẻo, dễ dát mỏng.', 'Không dẫn điện ở trạng thái rắn.', 'Tạo oxide acid tác dụng với kiềm.', 'Nhiệt độ nóng chảy rất thấp.'],
      answer: 0,
      explain: 'Tính dẻo, dẫn điện, dẫn nhiệt, ánh kim là đặc trưng của kim loại.'
    },
    {
      id: 'b21-tf1', type: 'tf', level: 'Hiểu',
      stem: 'So sánh sự khác nhau cơ bản giữa kim loại và phi kim:',
      items: [
        { text: 'a) Ở nhiệt độ thường, tất cả phi kim đều ở thể khí.', ans: false },
        { text: 'b) Than chì là phi kim nhưng dẫn được điện.', ans: true },
        { text: 'c) Trong phản ứng hóa học, nguyên tử kim loại có xu hướng nhường electron.', ans: true },
        { text: 'd) Oxide của phi kim như CO<sub>2</sub>, SO<sub>2</sub> thường là acidic oxide.', ans: true }
      ],
      explain: 'a) Sai: phi kim có thể ở thể rắn (C, S, P), lỏng (Br<sub>2</sub>), khí (O<sub>2</sub>, Cl<sub>2</sub>).'
    },
    {
      id: 'b21-short1', type: 'short', level: 'Biết',
      stem: 'Đơn chất phi kim nào ở điều kiện thường là chất lỏng màu nâu đỏ?',
      accepted: ['bromine', 'br2', 'brom'],
      displayAnswer: 'Bromine (Br₂)',
      explain: 'Bromine (Br<sub>2</sub>) là phi kim duy nhất ở thể lỏng tại điều kiện thường.'
    },
    {
      id: 'b21-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Nêu 2 ứng dụng quan trọng của phi kim sulfur (S) và 2 ứng dụng của carbon (C) trong đời sống – sản xuất.',
      rubric: [
        { text: 'Sulfur dùng để lưu hóa cao su (tăng độ bền, đàn hồi).', points: 0.25 },
        { text: 'Sulfur dùng sản xuất sulfuric acid (H<sub>2</sub>SO<sub>4</sub>) hoặc diêm/thuốc trừ nấm.', points: 0.25 },
        { text: 'Carbon (than chì) làm điện cực, ruột bút chì; kim cương làm đồ trang sức/mũi khoan.', points: 0.25 },
        { text: 'Than hoạt tính lọc nước, khử mùi; than đá làm nhiên liệu/chất khử luyện kim.', points: 0.25 }
      ]
    }
  ],

  'bai-22': [
    {
      id: 'b22-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Chất nào sau đây KHÔNG phải là hợp chất hữu cơ?',
      options: ['CH<sub>4</sub>.', 'C<sub>2</sub>H<sub>5</sub>OH.', 'Na<sub>2</sub>CO<sub>3</sub>.', 'CH<sub>3</sub>COOH.'],
      answer: 2,
      explain: 'Na<sub>2</sub>CO<sub>3</sub> là muối carbonate, thuộc hợp chất vô cơ.'
    },
    {
      id: 'b22-mcq2', type: 'mcq', level: 'Biết',
      stem: 'Dãy chất nào sau đây chỉ gồm các hydrocarbon?',
      options: ['CH<sub>4</sub>, C<sub>2</sub>H<sub>4</sub>, C<sub>3</sub>H<sub>8</sub>.', 'CH<sub>4</sub>, C<sub>2</sub>H<sub>5</sub>OH, C<sub>2</sub>H<sub>2</sub>.', 'C<sub>2</sub>H<sub>6</sub>, CH<sub>3</sub>Cl, C<sub>6</sub>H<sub>6</sub>.', 'CO<sub>2</sub>, C<sub>2</sub>H<sub>4</sub>, C<sub>4</sub>H<sub>10</sub>.'],
      answer: 0,
      explain: 'Hydrocarbon chỉ chứa 2 nguyên tố C và H.'
    },
    {
      id: 'b22-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Cho các chất: C<sub>3</sub>H<sub>8</sub>, CH<sub>3</sub>COOH, CaCO<sub>3</sub>, C<sub>2</sub>H<sub>2</sub>, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>. Xét các nhận định:',
      items: [
        { text: 'a) Có 4 hợp chất hữu cơ trong dãy trên.', ans: true },
        { text: 'b) C<sub>3</sub>H<sub>8</sub> và C<sub>2</sub>H<sub>2</sub> là hydrocarbon.', ans: true },
        { text: 'c) CaCO<sub>3</sub> là dẫn xuất của hydrocarbon.', ans: false },
        { text: 'd) Trong hợp chất hữu cơ, nguyên tử carbon luôn có hóa trị IV.', ans: true }
      ],
      explain: 'CaCO<sub>3</sub> là muối vô cơ, không phải hợp chất hữu cơ.'
    },
    {
      id: 'b22-short1', type: 'short', level: 'Biết',
      stem: 'Trong phân tử hợp chất hữu cơ, nguyên tố carbon luôn có hóa trị bằng mấy (ghi số La Mã hoặc số tự nhiên)?',
      accepted: ['4', 'iv'],
      displayAnswer: 'IV (4)',
      explain: 'Carbon luôn có hóa trị IV trong hợp chất hữu cơ.'
    },
    {
      id: 'b22-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Phân loại các chất sau thành 3 nhóm (Hydrocarbon, Dẫn xuất hydrocarbon, Hợp chất vô cơ): C<sub>2</sub>H<sub>6</sub>, CO<sub>2</sub>, CH<sub>3</sub>OH, C<sub>4</sub>H<sub>8</sub>, KHCO<sub>3</sub>, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>.',
      rubric: [
        { text: 'Hydrocarbon: C<sub>2</sub>H<sub>6</sub>, C<sub>4</sub>H<sub>8</sub> (chỉ gồm C và H).', points: 0.25 },
        { text: 'Dẫn xuất hydrocarbon: CH<sub>3</sub>OH, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (chứa C, H và O).', points: 0.25 },
        { text: 'Hợp chất vô cơ: CO<sub>2</sub>, KHCO<sub>3</sub>.', points: 0.25 },
        { text: 'Giải thích đúng tiêu chí phân loại (thành phần nguyên tố).', points: 0.25 }
      ]
    }
  ],

  'bai-23': [
    {
      id: 'b23-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Công thức phân tử của propane (alkane có 3 nguyên tử carbon) là',
      options: ['C<sub>3</sub>H<sub>6</sub>.', 'C<sub>3</sub>H<sub>8</sub>.', 'C<sub>3</sub>H<sub>4</sub>.', 'C<sub>3</sub>H<sub>10</sub>.'],
      answer: 1,
      explain: 'Thay n = 3 vào C<sub>n</sub>H<sub>2n+2</sub> được C<sub>3</sub>H<sub>8</sub>.'
    },
    {
      id: 'b23-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Phản ứng đặc trưng của methane với khí chlorine khi có ánh sáng khuếch tán là',
      options: ['phản ứng cộng.', 'phản ứng thế.', 'phản ứng trùng hợp.', 'phản ứng xà phòng hóa.'],
      answer: 1,
      explain: 'CH<sub>4</sub> + Cl<sub>2</sub> →<sup>as</sup> CH<sub>3</sub>Cl + HCl (phản ứng thế).'
    },
    {
      id: 'b23-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét tính chất của các alkane (ethane C<sub>2</sub>H<sub>6</sub>, propane C<sub>3</sub>H<sub>8</sub>):',
      items: [
        { text: 'a) Trong phân tử alkane chỉ có các liên kết đơn.', ans: true },
        { text: 'b) Dẫn khí propane qua nước bromine ở điều kiện thường làm mất màu nước bromine.', ans: false },
        { text: 'c) Đốt cháy 1 mol C<sub>3</sub>H<sub>8</sub> cần 5 mol O<sub>2</sub> và tạo ra 3 mol CO<sub>2</sub>.', ans: true },
        { text: 'd) Alkane cháy tỏa nhiều nhiệt nên được dùng làm nhiên liệu.', ans: true }
      ],
      explain: 'b) Alkane không làm mất màu nước bromine. c) C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> → 3CO<sub>2</sub> + 4H<sub>2</sub>O.'
    },
    {
      id: 'b23-short1', type: 'short', level: 'Vận dụng',
      stem: 'Đốt cháy hoàn toàn 0,5 mol khí propane (C<sub>3</sub>H<sub>8</sub>). Số mol khí CO<sub>2</sub> sinh ra là bao nhiêu mol?',
      accepted: ['1,5', '1.5', '1,5 mol', '1.5 mol'],
      displayAnswer: '1,5 mol',
      explain: 'n(CO<sub>2</sub>) = 3 × n(C<sub>3</sub>H<sub>8</sub>) = 3 × 0,5 = 1,5 mol.'
    },
    {
      id: 'b23-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Viết phương trình hóa học đốt cháy hoàn toàn propane (C<sub>3</sub>H<sub>8</sub>). Nếu đốt cháy hết 22 gam propane (C = 12, H = 1), tính thể tích khí CO<sub>2</sub> thu được ở điều kiện chuẩn (25 °C, 1 bar; 24,79 L/mol).',
      rubric: [
        { text: 'Viết đúng PTHH: C<sub>3</sub>H<sub>8</sub> + 5O<sub>2</sub> →<sup>t°</sup> 3CO<sub>2</sub> + 4H<sub>2</sub>O.', points: 0.25 },
        { text: 'Tính đúng n(C<sub>3</sub>H<sub>8</sub>) = 22 / 44 = 0,5 mol.', points: 0.25 },
        { text: 'Suy ra n(CO<sub>2</sub>) = 3 × 0,5 = 1,5 mol.', points: 0.25 },
        { text: 'Tính đúng V(CO<sub>2</sub>) = 1,5 × 24,79 = 37,185 ≈ 37,19 lít.', points: 0.25 }
      ]
    }
  ],

  'bai-24': [
    {
      id: 'b24-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Đặc điểm cấu tạo phân tử của alkene là',
      options: ['chỉ có liên kết đơn.', 'có một liên kết đôi C=C.', 'có một liên kết ba C≡C.', 'có vòng benzene.'],
      answer: 1,
      explain: 'Alkene là hydrocarbon mạch hở có 1 liên kết đôi C=C.'
    },
    {
      id: 'b24-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Thuốc thử nào dùng để phân biệt khí ethylene (C<sub>2</sub>H<sub>4</sub>) và khí ethane (C<sub>2</sub>H<sub>6</sub>) ở điều kiện thường?',
      options: ['Quỳ tím ẩm.', 'Dung dịch nước bromine.', 'Dung dịch NaCl.', 'Giấy phenolphthalein.'],
      answer: 1,
      explain: 'Ethylene làm mất màu da cam của nước bromine nhờ phản ứng cộng vào liên kết đôi C=C; ethane không phản ứng.'
    },
    {
      id: 'b24-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét tính chất và ứng dụng của ethylene (C<sub>2</sub>H<sub>4</sub>):',
      items: [
        { text: 'a) Công thức phân tử của ethylene là C<sub>2</sub>H<sub>4</sub>.', ans: true },
        { text: 'b) Ethylene tham gia phản ứng cộng với Br<sub>2</sub> theo tỉ lệ mol 1 : 1.', ans: true },
        { text: 'c) Trùng hợp ethylene thu được nhựa PVC.', ans: false },
        { text: 'd) Ethylene kích thích quả xanh mau chín.', ans: true }
      ],
      explain: 'c) Trùng hợp ethylene thu được polyethylene (PE), không phải PVC.'
    },
    {
      id: 'b24-short1', type: 'short', level: 'Vận dụng',
      stem: 'Cho 0,2 mol khí ethylene (C<sub>2</sub>H<sub>4</sub>) tác dụng vừa đủ với dung dịch bromine. Khối lượng bromine (Br = 80, M(Br<sub>2</sub>) = 160) đã phản ứng là bao nhiêu gam?',
      accepted: ['32', '32 g', '32g', '32 gam'],
      displayAnswer: '32 gam',
      explain: 'n(Br<sub>2</sub>) = n(C<sub>2</sub>H<sub>4</sub>) = 0,2 mol ⇒ m(Br<sub>2</sub>) = 0,2 × 160 = 32 gam.'
    },
    {
      id: 'b24-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Viết phương trình hóa học của ethylene (CH<sub>2</sub>=CH<sub>2</sub>) khi: (1) cháy hoàn toàn trong O<sub>2</sub>, (2) cộng dung dịch Br<sub>2</sub>, (3) trùng hợp tạo PE. Nêu hiện tượng ở phản ứng (2).',
      rubric: [
        { text: 'C<sub>2</sub>H<sub>4</sub> + 3O<sub>2</sub> →<sup>t°</sup> 2CO<sub>2</sub> + 2H<sub>2</sub>O.', points: 0.25 },
        { text: 'CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>Br–CH<sub>2</sub>Br.', points: 0.25 },
        { text: 'Hiện tượng: màu da cam của dung dịch nước bromine bị mất màu.', points: 0.25 },
        { text: 'n CH<sub>2</sub>=CH<sub>2</sub> →<sup>t°, p, xt</sup> (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub>.', points: 0.25 }
      ]
    }
  ],

  'bai-25': [
    {
      id: 'b25-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Thành phần chính của khí thiên nhiên và khí biogas là',
      options: ['ethylene.', 'methane.', 'acetylene.', 'carbon dioxide.'],
      answer: 1,
      explain: 'Khí thiên nhiên và biogas có thành phần chủ yếu là methane (CH<sub>4</sub>).'
    },
    {
      id: 'b25-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Biện pháp nào sau đây giúp sử dụng nhiên liệu hiệu quả và an toàn trong gia đình?',
      options: ['Đóng kín cửa khi đốt than tổ ong trong phòng ngủ.', 'Điều chỉnh van gió bếp gas sao cho ngọn lửa xanh đều.', 'Đổ xăng vào bếp củi để nhóm lửa nhanh hơn.', 'Để bình gas sát nguồn lửa hở.'],
      answer: 1,
      explain: 'Ngọn lửa xanh chứng tỏ đủ oxygen cho nhiên liệu cháy hoàn toàn, tỏa nhiệt tối đa và ít sinh khí độc CO.'
    },
    {
      id: 'b25-tf1', type: 'tf', level: 'Vận dụng',
      stem: 'Xét các vấn đề về nguồn nhiên liệu và môi trường:',
      items: [
        { text: 'a) Dầu mỏ, than đá, khí thiên nhiên là nguồn nhiên liệu tái tạo vô tận.', ans: false },
        { text: 'b) Đốt cháy nhiên liệu hóa thạch phát thải CO<sub>2</sub> gây hiệu ứng nhà kính.', ans: true },
        { text: 'c) Chưng cất phân đoạn dầu mỏ tách được xăng, dầu hỏa, dầu diesel.', ans: true },
        { text: 'd) Đốt cháy hoàn toàn 4,4 gam propane (C<sub>3</sub>H<sub>8</sub>) tạo ra 13,2 gam khí CO<sub>2</sub>.', ans: true }
      ],
      explain: 'a) Sai: là nhiên liệu hóa thạch không tái tạo. d) n(C<sub>3</sub>H<sub>8</sub>)=0,1 mol ⇒ n(CO<sub>2</sub>)=0,3 mol ⇒ m=0,3×44=13,2 g (Đúng).'
    },
    {
      id: 'b25-short1', type: 'short', level: 'Vận dụng',
      stem: 'Đốt cháy hoàn toàn 32 gam methane (CH<sub>4</sub> = 16). Khối lượng khí CO<sub>2</sub> (M = 44) sinh ra là bao nhiêu gam?',
      accepted: ['88', '88 g', '88g', '88 gam'],
      displayAnswer: '88 gam',
      explain: 'n(CH<sub>4</sub>) = 32/16 = 2 mol ⇒ n(CO<sub>2</sub>) = 2 mol ⇒ m(CO<sub>2</sub>) = 2 × 44 = 88 gam.'
    },
    {
      id: 'b25-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Vì sao khi nhóm bếp than người ta thường đập nhỏ than vừa phải và quạt gió? Nếu đốt than trong phòng kín sẽ gây nguy hiểm gì?',
      rubric: [
        { text: 'Đập nhỏ than giúp tăng diện tích tiếp xúc với oxygen.', points: 0.25 },
        { text: 'Quạt gió giúp cung cấp đủ oxygen để than cháy hoàn toàn và nhanh.', points: 0.25 },
        { text: 'Đốt trong phòng kín thiếu O<sub>2</sub> sẽ tạo nhiều khí CO rất độc.', points: 0.25 },
        { text: 'Khí CO kết hợp với hemoglobin gây ngạt, có thể dẫn đến tử vong.', points: 0.25 }
      ]
    }
  ],

  'bai-26': [
    {
      id: 'b26-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Nhóm chức gây nên tính chất đặc trưng của ethylic alcohol (C<sub>2</sub>H<sub>5</sub>OH) là',
      options: ['–COOH.', '–OH.', '–CHO.', '–COO–.'],
      answer: 1,
      explain: 'Ethylic alcohol có nhóm chức hydroxyl (–OH).'
    },
    {
      id: 'b26-mcq2', type: 'mcq', level: 'Vận dụng',
      stem: 'Pha 30 mL ethylic alcohol nguyên chất với nước cất để thu được 150 mL dung dịch rượu. Độ rượu của dung dịch thu được là',
      options: ['15°.', '20°.', '25°.', '30°.'],
      answer: 1,
      explain: 'Độ rượu = (30 / 150) × 100 = 20°.'
    },
    {
      id: 'b26-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét tính chất hóa học và ứng dụng của ethylic alcohol:',
      items: [
        { text: 'a) Ethylic alcohol tan vô hạn trong nước.', ans: true },
        { text: 'b) Ethylic alcohol phản ứng với kim loại Na giải phóng khí H<sub>2</sub>.', ans: true },
        { text: 'c) Ethylic alcohol làm quỳ tím chuyển sang màu đỏ.', ans: false },
        { text: 'd) Xăng sinh học E5 chứa 5% thể tích là ethylic alcohol.', ans: true }
      ],
      explain: 'c) Sai: ethylic alcohol có môi trường trung tính, không làm đổi màu quỳ tím.'
    },
    {
      id: 'b26-short1', type: 'short', level: 'Vận dụng',
      stem: 'Trong 750 mL một loại rượu 12° có chứa bao nhiêu mL ethylic alcohol nguyên chất?',
      accepted: ['90', '90 ml', '90ml'],
      displayAnswer: '90 mL',
      explain: 'V = (12 × 750) / 100 = 90 mL.'
    },
    {
      id: 'b26-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Cho 9,2 gam ethylic alcohol (M = 46) tác dụng hết với kim loại sodium (Na) dư. Viết phương trình hóa học và tính thể tích khí H<sub>2</sub> thu được ở điều kiện chuẩn (25 °C, 1 bar; 24,79 L/mol).',
      rubric: [
        { text: 'Viết đúng PTHH: 2C<sub>2</sub>H<sub>5</sub>OH + 2Na → 2C<sub>2</sub>H<sub>5</sub>ONa + H<sub>2</sub>↑.', points: 0.25 },
        { text: 'Tính đúng n(C<sub>2</sub>H<sub>5</sub>OH) = 9,2 / 46 = 0,2 mol.', points: 0.25 },
        { text: 'Suy ra n(H<sub>2</sub>) = 0,1 mol.', points: 0.25 },
        { text: 'Tính đúng V(H<sub>2</sub>) = 0,1 × 24,79 = 2,479 ≈ 2,48 lít.', points: 0.25 }
      ]
    }
  ],

  'bai-27': [
    {
      id: 'b27-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Chất nào sau đây làm quỳ tím chuyển sang màu đỏ?',
      options: ['C<sub>2</sub>H<sub>5</sub>OH.', 'CH<sub>3</sub>COOH.', 'CH<sub>4</sub>.', 'C<sub>2</sub>H<sub>4</sub>.'],
      answer: 1,
      explain: 'Acetic acid (CH<sub>3</sub>COOH) có tính acid nên làm quỳ tím hóa đỏ.'
    },
    {
      id: 'b27-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Dung dịch acetic acid KHÔNG phản ứng với chất nào sau đây?',
      options: ['Zn.', 'CuO.', 'CaCO<sub>3</sub>.', 'Cu.'],
      answer: 3,
      explain: 'Cu đứng sau H nên không phản ứng với dung dịch acid.'
    },
    {
      id: 'b27-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét các tính chất của acetic acid (CH<sub>3</sub>COOH):',
      items: [
        { text: 'a) Công thức phân tử của acetic acid là C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>.', ans: true },
        { text: 'b) Giấm ăn là dung dịch acetic acid có nồng độ khoảng 2%–5%.', ans: true },
        { text: 'c) Acetic acid tác dụng với NaOH tạo muối CH<sub>3</sub>COONa và nước.', ans: true },
        { text: 'd) Phản ứng ester hóa giữa CH<sub>3</sub>COOH và C<sub>2</sub>H<sub>5</sub>OH xảy ra hoàn toàn ở nhiệt độ thường không cần xúc tác.', ans: false }
      ],
      explain: 'd) Sai: phản ứng ester hóa cần H<sub>2</sub>SO<sub>4</sub> đặc làm xúc tác, đun nóng và là phản ứng thuận nghịch.'
    },
    {
      id: 'b27-short1', type: 'short', level: 'Vận dụng',
      stem: 'Trung hòa hoàn toàn 100 mL dung dịch CH<sub>3</sub>COOH 1M cần vừa đủ bao nhiêu mL dung dịch NaOH 0,5M?',
      accepted: ['200', '200 ml', '200ml'],
      displayAnswer: '200 mL',
      explain: 'n(CH<sub>3</sub>COOH) = 0,1 × 1 = 0,1 mol = n(NaOH) ⇒ V(NaOH) = 0,1 / 0,5 = 0,2 lít = 200 mL.'
    },
    {
      id: 'b27-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Viết phương trình hóa học của acetic acid tác dụng với: (1) kim loại Mg, (2) dung dịch KOH, (3) đá vôi CaCO<sub>3</sub>, (4) ethylic alcohol (ghi rõ điều kiện).',
      rubric: [
        { text: '2CH<sub>3</sub>COOH + Mg → (CH<sub>3</sub>COO)<sub>2</sub>Mg + H<sub>2</sub>↑.', points: 0.25 },
        { text: 'CH<sub>3</sub>COOH + KOH → CH<sub>3</sub>COOK + H<sub>2</sub>O.', points: 0.25 },
        { text: '2CH<sub>3</sub>COOH + CaCO<sub>3</sub> → (CH<sub>3</sub>COO)<sub>2</sub>Ca + CO<sub>2</sub>↑ + H<sub>2</sub>O.', points: 0.25 },
        { text: 'CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH ⇌<sup>H<sub>2</sub>SO<sub>4</sub> đặc, t°</sup> CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O.', points: 0.25 }
      ]
    }
  ],

  'bai-28': [
    {
      id: 'b28-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Tính chất vật lí chung của chất béo là',
      options: ['tan nhiều trong nước, nặng hơn nước.', 'không tan trong nước, nhẹ hơn nước.', 'tan tốt trong nước, nhẹ hơn nước.', 'không tan trong xăng và benzene.'],
      answer: 1,
      explain: 'Chất béo không tan trong nước, nhẹ hơn nước (nổi trên mặt nước), tan trong dung môi hữu cơ.'
    },
    {
      id: 'b28-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Sản phẩm của phản ứng xà phòng hóa chất béo bằng dung dịch KOH là',
      options: ['muối potassium của acid béo và glycerol.', 'ethylic alcohol và glycerol.', 'acetic acid và glycerol.', 'muối potassium của acid béo và nước.'],
      answer: 0,
      explain: '(R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + 3KOH →<sup>t°</sup> 3R–COOK + C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>.'
    },
    {
      id: 'b28-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét các phát biểu về lipid và chất béo:',
      items: [
        { text: 'a) Dầu thực vật và mỡ động vật có thành phần chính là chất béo.', ans: true },
        { text: 'b) Chất béo là nguồn cung cấp năng lượng cao cho cơ thể người.', ans: true },
        { text: 'c) Khi đun nóng chất béo với nước tinh khiết, chất béo bị xà phòng hóa hoàn toàn.', ans: false },
        { text: 'd) Ăn quá nhiều chất béo động vật có thể tăng nguy cơ béo phì và bệnh tim mạch.', ans: true }
      ],
      explain: 'c) Sai: xà phòng hóa phải đun với dung dịch kiềm (NaOH hoặc KOH).'
    },
    {
      id: 'b28-short1', type: 'short', level: 'Biết',
      stem: 'Sản phẩm alcohol đa chức thu được cùng với xà phòng trong phản ứng xà phòng hóa chất béo có tên là gì?',
      accepted: ['glycerol', 'glixerol', 'c3h5(oh)3'],
      displayAnswer: 'Glycerol',
      explain: 'Phản ứng xà phòng hóa luôn tạo ra muối của acid béo và glycerol C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>.'
    },
    {
      id: 'b28-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Viết phương trình hóa học tổng quát của phản ứng xà phòng hóa chất béo (R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> với dung dịch KOH và giải thích vì sao vết dầu mỡ trên quần áo khó giặt sạch bằng nước lã nhưng giặt sạch bằng xà phòng.',
      rubric: [
        { text: 'Viết đúng PTHH: (R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + 3KOH →<sup>t°</sup> 3R–COOK + C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>.', points: 0.25 },
        { text: 'Nêu được chất béo không tan trong nước nên nước lã không rửa trôi được.', points: 0.25 },
        { text: 'Phân tử xà phòng có đầu ưa nước và đuôi kị nước (ưa dầu mỡ).', points: 0.25 },
        { text: 'Đuôi kị nước bám vào vết dầu mỡ, đầu ưa nước kéo chúng tách khỏi sợi vải theo nước.', points: 0.25 }
      ]
    }
  ],

  'bai-36': [
    {
      id: 'b36-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Hiện tượng con sinh ra có những đặc điểm khác với bố mẹ được gọi là',
      options: ['di truyền.', 'biến dị.', 'thụ tinh.', 'phiên mã.'],
      answer: 1,
      explain: 'Biến dị là hiện tượng con sinh ra khác với bố mẹ và khác nhau ở nhiều chi tiết.'
    },
    {
      id: 'b36-mcq2', type: 'mcq', level: 'Biết',
      stem: 'Cặp tính trạng nào sau đây là cặp tính trạng tương phản?',
      options: ['Thân cao và hạt vàng.', 'Hoa đỏ và hoa trắng.', 'Hạt trơn và quả xanh.', 'Mắt đen và tóc xoăn.'],
      answer: 1,
      explain: 'Cặp tính trạng tương phản là hai trạng thái biểu hiện trái ngược nhau của cùng một loại tính trạng (màu hoa).'
    },
    {
      id: 'b36-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét các khái niệm cơ bản trong di truyền học:',
      items: [
        { text: 'a) Kiểu hình là tổ hợp toàn bộ các tính trạng biểu hiện ra bên ngoài của cơ thể.', ans: true },
        { text: 'b) Các trạng thái khác nhau của cùng một gene được gọi là allele.', ans: true },
        { text: 'c) Cơ thể có kiểu gene Aa được gọi là thể đồng hợp.', ans: false },
        { text: 'd) Di truyền học là ngành khoa học nghiên cứu về tính di truyền và biến dị.', ans: true }
      ],
      explain: 'c) Sai: Aa là thể dị hợp; AA hoặc aa mới là thể đồng hợp.'
    },
    {
      id: 'b36-short1', type: 'short', level: 'Biết',
      stem: 'Thuật ngữ dùng để chỉ trạng thái khác nhau của cùng một gene (ví dụ A và a) là gì?',
      accepted: ['allele', 'alen'],
      displayAnswer: 'Allele',
      explain: 'Allele (alen) là các trạng thái khác nhau của cùng một gene.'
    },
    {
      id: 'b36-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Phân biệt khái niệm Kiểu gene và Kiểu hình. Cho ví dụ minh họa ở cây đậu hà lan.',
      rubric: [
        { text: 'Nêu đúng khái niệm Kiểu gene (tổ hợp toàn bộ các gene/cặp allele trong tế bào cơ thể).', points: 0.25 },
        { text: 'Nêu đúng khái niệm Kiểu hình (tổ hợp các tính trạng được biểu hiện ra bên ngoài).', points: 0.25 },
        { text: 'Cho ví dụ kiểu gene ở đậu hà lan: AA, Aa (đồng hợp/dị hợp) hoặc aa.', points: 0.25 },
        { text: 'Nêu kiểu hình tương ứng: AA, Aa biểu hiện hoa tím; aa biểu hiện hoa trắng.', points: 0.25 }
      ]
    }
  ],

  'bai-37': [
    {
      id: 'b37-mcq1', type: 'mcq', level: 'Hiểu',
      stem: 'Ở cà chua, gene B quy định quả đỏ trội hoàn toàn so với gene b quy định quả vàng. Phép lai nào sau đây cho đời con 100% quả đỏ?',
      options: ['Bb × Bb.', 'BB × bb.', 'Bb × bb.', 'bb × bb.'],
      answer: 1,
      explain: 'BB × bb → 100% Bb (kiểu hình quả đỏ).'
    },
    {
      id: 'b37-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Theo quy luật phân li độc lập của Mendel, phép lai AaBb × AaBb cho đời con F<sub>1</sub> có tỉ lệ phân li kiểu hình là',
      options: ['3 : 1.', '1 : 1 : 1 : 1.', '9 : 3 : 3 : 1.', '1 : 2 : 1.'],
      answer: 2,
      explain: '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.'
    },
    {
      id: 'b37-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Cho các phép lai ở đậu hà lan (A: hạt vàng trội hoàn toàn so với a: hạt xanh; B: vỏ trơn trội hoàn toàn so với b: vỏ nhăn; các gene phân li độc lập):',
      items: [
        { text: 'a) Cơ thể có kiểu gene AaBbDd tạo tối đa 8 loại giao tử.', ans: true },
        { text: 'b) Cơ thể có kiểu gene AABb tạo tối đa 4 loại giao tử.', ans: false },
        { text: 'c) Lai phân tích cơ thể Aa thu được đời con có tỉ lệ kiểu hình 1 : 1.', ans: true },
        { text: 'd) Phép lai Aa × Aa có tỉ lệ kiểu gene là 1 AA : 2 Aa : 1 aa.', ans: true }
      ],
      explain: 'b) Sai: AABb chỉ có 1 cặp dị hợp (Bb) nên tạo 2<sup>1</sup> = 2 loại giao tử (AB, Ab).'
    },
    {
      id: 'b37-short1', type: 'short', level: 'Biết',
      stem: 'Một cơ thể có kiểu gene AaBbDd, các gene phân li độc lập, khi giảm phân bình thường sẽ tạo ra tối đa bao nhiêu loại giao tử?',
      accepted: ['8', '8 loại'],
      displayAnswer: '8',
      explain: 'Số cặp dị hợp n = 3 ⇒ số loại giao tử tối đa = 2<sup>3</sup> = 8.'
    },
    {
      id: 'b37-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Ở một loài cây, thân cao (A) trội hoàn toàn so với thân thấp (a). Cho giao phấn giữa cây thân cao thuần chủng với cây thân thấp thu được F<sub>1</sub>, sau đó cho F<sub>1</sub> tự thụ phấn thu được F<sub>2</sub>. Viết sơ đồ lai từ P đến F<sub>2</sub>.',
      rubric: [
        { text: 'P: AA (thân cao) × aa (thân thấp) → Giao tử P: A và a.', points: 0.25 },
        { text: 'F<sub>1</sub>: 100% Aa (kiểu hình 100% thân cao).', points: 0.25 },
        { text: 'F<sub>1</sub> × F<sub>1</sub>: Aa × Aa → Giao tử: (1A : 1a) × (1A : 1a).', points: 0.25 },
        { text: 'F<sub>2</sub>: 1AA : 2Aa : 1aa (tỉ lệ kiểu hình 3 thân cao : 1 thân thấp).', points: 0.25 }
      ]
    }
  ],

  'bai-38': [
    {
      id: 'b38-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Trong phân tử RNA KHÔNG có loại nucleotide nào sau đây?',
      options: ['A (adenine).', 'U (uracil).', 'T (thymine).', 'G (guanine).'],
      answer: 2,
      explain: 'RNA gồm 4 loại nucleotide là A, U, G, C; không có T.'
    },
    {
      id: 'b38-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Một đoạn phân tử DNA mạch kép có 300 nucleotide loại A và 450 nucleotide loại G. Tổng số nucleotide của đoạn DNA này là',
      options: ['750.', '1 500.', '1 050.', '900.'],
      answer: 1,
      explain: 'Theo nguyên tắc bổ sung A = T = 300, G = C = 450 ⇒ N = 2(300 + 450) = 1 500.'
    },
    {
      id: 'b38-tf1', type: 'tf', level: 'Biết',
      stem: 'So sánh cấu trúc của DNA và RNA:',
      items: [
        { text: 'a) DNA có cấu trúc xoắn kép gồm hai mạch polynucleotide.', ans: true },
        { text: 'b) RNA có cấu trúc một mạch polynucleotide.', ans: true },
        { text: 'c) Trên mạch kép DNA, tỉ số (A + G) / (T + C) luôn bằng 1.', ans: true },
        { text: 'd) Chức năng duy nhất của RNA là lưu giữ thông tin di truyền lâu dài như DNA.', ans: false }
      ],
      explain: 'd) Sai: mRNA truyền đạt thông tin, tRNA vận chuyển amino acid, rRNA cấu tạo ribosome.'
    },
    {
      id: 'b38-short1', type: 'short', level: 'Hiểu',
      stem: 'Một phân tử DNA mạch kép có tổng số 2 000 nucleotide, trong đó nucleotide loại A chiếm 20% tổng số nucleotide. Số nucleotide loại G là bao nhiêu?',
      accepted: ['600'],
      displayAnswer: '600',
      explain: '%A + %G = 50% ⇒ %G = 30% ⇒ G = 30% × 2000 = 600.'
    },
    {
      id: 'b38-essay1', type: 'essay', level: 'Hiểu',
      stem: 'Nêu khái niệm gene và phân biệt 3 điểm khác nhau cơ bản giữa DNA và RNA (số mạch, đơn phân, chức năng chính).',
      rubric: [
        { text: 'Gene là một đoạn của phân tử DNA mang thông tin mã hóa một sản phẩm nhất định (polypeptide hoặc RNA).', points: 0.25 },
        { text: 'Số mạch: DNA gồm 2 mạch xoắn kép; RNA gồm 1 mạch.', points: 0.25 },
        { text: 'Đơn phân: DNA có A, T, G, C; RNA có A, U, G, C (U thay T).', points: 0.25 },
        { text: 'Chức năng: DNA lưu giữ, bảo quản, truyền đạt TTDT; RNA trực tiếp tham gia tổng hợp protein.', points: 0.25 }
      ]
    }
  ],

  'bai-39': [
    {
      id: 'b39-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Ý nghĩa sinh học của quá trình tái bản DNA là',
      options: ['trực tiếp tạo ra các amino acid.', 'đảm bảo truyền đạt nguyên vẹn thông tin di truyền qua các thế hệ tế bào.', 'tạo ra các phân tử mRNA.', 'gây ra các đột biến có lợi.'],
      answer: 1,
      explain: 'Tái bản DNA tạo ra 2 DNA con giống hệt nhau và giống mẹ, truyền đạt TTDT ổn định qua các thế hệ tế bào.'
    },
    {
      id: 'b39-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Một đoạn gene có mạch khuôn 3\'–TAC ATG GCC–5\'. Trình tự nucleotide trên phân tử mRNA được phiên mã từ đoạn gene này là',
      options: ['5\'–AUG UAC CGG–3\'.', '3\'–AUG UAC CGG–5\'.', '5\'–ATG TAC CGG–3\'.', '5\'–UAC AUG GCC–3\'.'],
      answer: 0,
      explain: 'Mạch khuôn 3\'→5\' tổng hợp mRNA 5\'→3\' theo NTBS (A–U, T–A, G–C, C–G): 5\'–AUG UAC CGG–3\'.'
    },
    {
      id: 'b39-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét quá trình tái bản DNA và phiên mã tạo RNA:',
      items: [
        { text: 'a) Mỗi phân tử DNA con sau tái bản gồm 1 mạch cũ và 1 mạch mới (bán bảo toàn).', ans: true },
        { text: 'b) Trong phiên mã, cả hai mạch của gene đều đồng thời làm khuôn tổng hợp một phân tử mRNA.', ans: false },
        { text: 'c) Enzyme RNA polymerase tổng hợp mạch mRNA theo chiều 5\'→3\'.', ans: true },
        { text: 'd) Trong phiên mã, nucleotide loại A trên mạch khuôn liên kết với U của môi trường.', ans: true }
      ],
      explain: 'b) Sai: chỉ có 1 mạch gốc (mạch khuôn 3\'→5\') được dùng làm khuôn.'
    },
    {
      id: 'b39-short1', type: 'short', level: 'Hiểu',
      stem: 'Cho mạch khuôn DNA: 3\'–TAC GGC–5\'. Viết trình tự 6 nucleotide trên mRNA theo chiều 5\'→3\' (chỉ ghi 6 chữ cái viết hoa, ví dụ AUGCCC).',
      accepted: ['augccg', '5\'-augccg-3\'', 'aug ccg'],
      displayAnswer: 'AUGCCG',
      explain: '3\'–TAC GGC–5\' phiên mã ra 5\'–AUG CCG–3\'.'
    },
    {
      id: 'b39-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Cho đoạn mạch khuôn DNA có trình tự: 3\'–TAC TTC AAA GGA–5\'. Hãy viết mạch DNA bổ sung với mạch khuôn trên và viết trình tự phân tử mRNA được phiên mã từ mạch khuôn đó (ghi rõ chiều hai đầu).',
      rubric: [
        { text: 'Viết đúng chiều mạch DNA bổ sung 5\'→3\'.', points: 0.25 },
        { text: 'Viết đúng trình tự DNA bổ sung: 5\'–ATG AAG TTT CCT–3\'.', points: 0.25 },
        { text: 'Viết đúng chiều mRNA 5\'→3\'.', points: 0.25 },
        { text: 'Viết đúng trình tự mRNA (U thay T): 5\'–AUG AAG UUU CCU–3\'.', points: 0.25 }
      ]
    }
  ],

  'bai-40': [
    {
      id: 'b40-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Codon mở đầu trên phân tử mRNA ở sinh vật nhân thực là',
      options: ['UAA.', 'UAG.', 'AUG.', 'UGA.'],
      answer: 2,
      explain: 'AUG là codon mở đầu (mã hóa Methionine); UAA, UAG, UGA là các codon kết thúc.'
    },
    {
      id: 'b40-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Sơ đồ nào thể hiện đúng mối quan hệ từ gene đến tính trạng?',
      options: ['mRNA → DNA → Protein → Tính trạng.', 'Gene (DNA) → mRNA → Polypeptide (Protein) → Tính trạng.', 'Protein → mRNA → DNA → Tính trạng.', 'Gene (DNA) → Protein → mRNA → Tính trạng.'],
      answer: 1,
      explain: 'Thông tin di truyền truyền theo dòng: DNA (gene) → mRNA → Polypeptide/Protein → Tính trạng.'
    },
    {
      id: 'b40-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét quá trình dịch mã tổng hợp chuỗi polypeptide tại ribosome:',
      items: [
        { text: 'a) Mỗi codon trên mRNA gồm 3 nucleotide kế tiếp nhau.', ans: true },
        { text: 'b) Ribosome trượt trên mRNA theo chiều 5\'→3\'.', ans: true },
        { text: 'c) Khi gặp codon kết thúc UGA, ribosome gắn thêm một amino acid đặc biệt rồi mới dừng.', ans: false },
        { text: 'd) Phân tử tRNA có vai trò vận chuyển amino acid đến ribosome.', ans: true }
      ],
      explain: 'c) Sai: các codon kết thúc (UAA, UAG, UGA) KHÔNG mã hóa amino acid nào.'
    },
    {
      id: 'b40-short1', type: 'short', level: 'Vận dụng',
      stem: 'Một phân tử mRNA trưởng thành có trình tự các codon như sau: 5\'–AUG GCU UAC UAA GGC–3\'. Chuỗi polypeptide được dịch mã từ đoạn mRNA này có bao nhiêu amino acid (kể cả Met mở đầu)?',
      accepted: ['3', '3 amino acid'],
      displayAnswer: '3',
      explain: 'Codon thứ 4 là UAA (codon kết thúc) nên dịch mã dừng lại sau 3 codon: AUG – GCU – UAC (3 amino acid).'
    },
    {
      id: 'b40-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Cho đoạn mRNA: 5\'–AUG GCU CCU AAA UAG–3\'. Biết AUG (Met), GCU (Ala), CCU (Pro), AAA (Lys), UAG (kết thúc). Hãy xác định trình tự chuỗi polypeptide tạo thành và giải thích vai trò của codon UAG.',
      rubric: [
        { text: 'Xác định đúng 4 bộ ba đầu: AUG – GCU – CCU – AAA.', points: 0.25 },
        { text: 'Viết đúng trình tự chuỗi polypeptide: Met – Ala – Pro – Lys.', points: 0.25 },
        { text: 'Nhận biết UAG là codon kết thúc, không mã hóa amino acid.', points: 0.25 },
        { text: 'Giải thích UAG phát tín hiệu kết thúc quá trình dịch mã, giải phóng chuỗi polypeptide.', points: 0.25 }
      ]
    }
  ],

  'bai-41': [
    {
      id: 'b41-mcq1', type: 'mcq', level: 'Biết',
      stem: 'Dạng đột biến điểm nào sau đây làm tổng số nucleotide của gene KHÔNG thay đổi?',
      options: ['Mất một cặp nucleotide.', 'Thêm một cặp nucleotide.', 'Thay thế một cặp nucleotide.', 'Mất hai cặp nucleotide.'],
      answer: 2,
      explain: 'Thay thế một cặp nucleotide chỉ đổi loại nucleotide tại một vị trí, không làm tăng hay giảm tổng số nucleotide.'
    },
    {
      id: 'b41-mcq2', type: 'mcq', level: 'Hiểu',
      stem: 'Nhận định nào sau đây đúng về ý nghĩa của đột biến gene?',
      options: ['Tất cả đột biến gene đều gây chết cho sinh vật.', 'Đột biến gene cung cấp nguồn nguyên liệu sơ cấp cho tiến hóa và chọn giống.', 'Đột biến gene không di truyền cho thế hệ sau.', 'Đột biến gene chỉ xảy ra ở vi khuẩn.'],
      answer: 1,
      explain: 'Tuy đa số có hại hoặc trung tính, đột biến gene tạo allele mới là nguyên liệu cho tiến hóa và chọn giống.'
    },
    {
      id: 'b41-tf1', type: 'tf', level: 'Hiểu',
      stem: 'Xét các phát biểu về đột biến gene:',
      items: [
        { text: 'a) Đột biến gene là những biến đổi trong cấu trúc của gene liên quan đến một hoặc một số cặp nucleotide.', ans: true },
        { text: 'b) Tác nhân hóa học, tia phóng xạ, tia UV có thể gây ra đột biến gene.', ans: true },
        { text: 'c) Đột biến thay thế một cặp nucleotide luôn làm thay đổi toàn bộ các amino acid từ vị trí đột biến trở về sau.', ans: false },
        { text: 'd) Đột biến tạo codon kết thúc sớm sẽ làm chuỗi polypeptide ngắn lại và thường mất chức năng.', ans: true }
      ],
      explain: 'c) Sai: thay thế 1 cặp chỉ ảnh hưởng tối đa 1 bộ ba (trừ trường hợp tạo codon kết thúc sớm).'
    },
    {
      id: 'b41-short1', type: 'short', level: 'Hiểu',
      stem: 'Nếu một đoạn gene bị mất 1 cặp nucleotide thì tổng số liên kết giữa hai mạch của đoạn gene thay đổi, nhưng tổng số nucleotide của gene giảm đi bao nhiêu nucleotide?',
      accepted: ['2', '2 nucleotide'],
      displayAnswer: '2',
      explain: '1 cặp nucleotide gồm 2 nucleotide (1 trên mỗi mạch), nên mất 1 cặp là giảm 2 nucleotide.'
    },
    {
      id: 'b41-essay1', type: 'essay', level: 'Vận dụng',
      stem: 'Một đoạn mạch khuôn của gene bình thường là 3\'–TAC GGA ACT–5\' (mRNA tương ứng 5\'–AUG CCU UGA–3\', trong đó UGA là kết thúc). Nếu xảy ra đột biến thay thế cặp nucleotide thứ 9 (T thành C trên mạch khuôn), hãy vẽ sơ đồ phiên mã – dịch mã minh họa, xác định mRNA sau đột biến, nêu tên dạng đột biến và dự đoán hậu quả (biết UGG mã hóa Trp).',
      rubric: [
        { text: 'Mạch khuôn sau đột biến: 3\'–TAC GGA ACC–5\'.', points: 0.25 },
        { text: 'mRNA sau đột biến: 5\'–AUG CCU UGG–3\'.', points: 0.25 },
        { text: 'Nêu đúng tên dạng: Đột biến thay thế một cặp nucleotide (đột biến điểm).', points: 0.25 },
        { text: 'Hậu quả: mất tín hiệu kết thúc tại bộ ba thứ 3 (UGA → UGG mã hóa Trp), làm chuỗi polypeptide kéo dài bất thường.', points: 0.25 }
      ],
      diagramCaption: 'Sơ đồ đột biến thay thế cặp T–A thành C–G tại vị trí số 9 làm mất codon kết thúc UGA',
      diagramSvg: `<svg viewBox="0 0 440 165" xmlns="http://www.w3.org/2000/svg">
        <rect width="440" height="165" fill="#f8fafc" rx="8"/>
        <text x="16" y="26" fill="#0f172a" font-size="12" font-weight="700">Trước đột biến:</text>
        <text x="130" y="26" fill="#334155" font-family="monospace" font-size="12">3'-TAC GGA AC<tspan fill="#dc2626" font-weight="700">T</tspan>-5'  →  5'-AUG CCU UG<tspan fill="#dc2626" font-weight="700">A</tspan>-3' (KẾT THÚC)</text>
        <text x="16" y="64" fill="#0f766e" font-size="12" font-weight="700">Chuỗi bình thường:</text>
        <rect x="145" y="48" width="60" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="162" y="64" font-size="12" font-weight="700">Met</text>
        <text x="210" y="64" font-size="12">–</text>
        <rect x="224" y="48" width="60" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="242" y="64" font-size="12" font-weight="700">Pro</text>
        <text x="292" y="64" fill="#d97706" font-size="11" font-weight="700">(Dừng tại UGA)</text>

        <line x1="16" y1="84" x2="424" y2="84" stroke="#cbd5e1" stroke-dasharray="4,4"/>

        <text x="16" y="108" fill="#dc2626" font-size="12" font-weight="700">Sau đột biến:</text>
        <text x="130" y="108" fill="#334155" font-family="monospace" font-size="12">3'-TAC GGA AC<tspan fill="#dc2626" font-weight="700">C</tspan>-5'  →  5'-AUG CCU UG<tspan fill="#dc2626" font-weight="700">G</tspan>-3' (Mã hóa Trp)</text>
        <text x="16" y="146" fill="#dc2626" font-size="12" font-weight="700">Chuỗi đột biến:</text>
        <rect x="145" y="130" width="60" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="162" y="146" font-size="12" font-weight="700">Met</text>
        <text x="210" y="146" font-size="12">–</text>
        <rect x="224" y="130" width="60" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="242" y="146" font-size="12" font-weight="700">Pro</text>
        <text x="289" y="146" font-size="12">–</text>
        <rect x="303" y="130" width="60" height="24" rx="5" fill="#fee2e2" stroke="#dc2626"/><text x="321" y="146" fill="#b91c1c" font-size="12" font-weight="700">Trp</text>
        <text x="370" y="146" fill="#dc2626" font-size="11" font-weight="700">→ Kéo dài</text>
      </svg>`
    }
  ]
};
