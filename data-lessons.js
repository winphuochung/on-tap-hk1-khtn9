// Dữ liệu 7 Chủ đề & 23 Bài học trọng tâm Cuối kì I - KHTN 9
// Bám sát Ma trận & Bản đặc tả (Chương trình Giáo dục phổ thông 2018)

const TOPICS_DATA = [
  { id: 'cd1', name: 'Chủ đề 1: Mở đầu', group: 'modau', weight: 7.5 },
  { id: 'cd2', name: 'Chủ đề 2: Năng lượng cơ học, công và công suất', group: 'vatli', weight: 17.5 },
  { id: 'cd3', name: 'Chủ đề 3: Ánh sáng', group: 'vatli', weight: 7.5 },
  { id: 'cd4', name: 'Chủ đề 4: Kim loại – Phi kim', group: 'hoahoc', weight: 15.0 },
  { id: 'cd5', name: 'Chủ đề 5: Hợp chất hữu cơ – Hydrocarbon – Nhiên liệu', group: 'hoahoc', weight: 12.5 },
  { id: 'cd6', name: 'Chủ đề 6: Ethylic alcohol – Acetic acid – Lipid', group: 'hoahoc', weight: 12.5 },
  { id: 'cd7', name: 'Chủ đề 7: Di truyền học Mendel & Cơ sở phân tử', group: 'sinhhoc', weight: 27.5 }
];

const LESSONS_DATA = [
  // ==================== CHỦ ĐỀ 1: MỞ ĐẦU ====================
  {
    id: 'bai-1',
    number: 1,
    title: 'Bài 1. Nhận biết một số dụng cụ, hóa chất. Thuyết trình một vấn đề khoa học',
    topicId: 'cd1',
    topicName: 'Chủ đề 1: Mở đầu (7,5%)',
    group: 'modau',
    groupLabel: 'Mở đầu',
    periods: 4,
    objectives: [
      'Nhận biết công dụng của các dụng cụ thí nghiệm: ống hút (pipette), ống đong, bình tam giác, cốc thủy tinh, đèn cồn, bộ thí nghiệm quang học, ampe kế/vôn kế.',
      'Vận dụng quy tắc an toàn phòng thí nghiệm khi lấy hóa chất, đun nóng, xử lí chất thải.',
      'Biết cách viết báo cáo khoa học trung thực và thuyết trình vấn đề khoa học.'
    ],
    theory: [
      '<strong>Dụng cụ lấy và đo thể tích:</strong> Ống hút nhỏ giọt / pipette (kèm quả bóp cao su) dùng để lấy chính xác từng giọt hoặc một thể tích dung dịch xác định (ví dụ 10,00 mL); ống đong đo thể tích chất lỏng gần đúng.',
      '<strong>Dụng cụ đun nóng và chứa hóa chất:</strong> Đèn cồn dùng để đun nóng hóa chất; ống nghiệm, bình tam giác, cốc thủy tinh dùng để chứa hoặc thực hiện phản ứng.',
      '<strong>Quy tắc an toàn &amp; báo cáo:</strong> Tuyệt đối không dùng miệng hút pipette, không hướng miệng ống nghiệm đang đun về phía người, luôn đọc kĩ nhãn hóa chất, xử lí hóa chất thừa theo hướng dẫn của giáo viên (không đổ bừa bãi xuống cống), ghi chép và báo cáo số liệu trung thực kể cả khi kết quả khác dự đoán.'
    ],
    formulas: [
      'Cấu trúc báo cáo khoa học: <strong>1. Tên đề tài → 2. Mục tiêu → 3. Dụng cụ, hóa chất → 4. Các bước tiến hành → 5. Kết quả (bảng số liệu/biểu đồ) → 6. Thảo luận &amp; Kết luận</strong>.',
      'Quy tắc đun ống nghiệm: Hơ đều toàn bộ ống nghiệm trên ngọn lửa đèn cồn trước khi đun tập trung tại đáy; dùng kẹp gỗ kẹp cách miệng ống khoảng 1/3 chiều dài.'
    ],
    mistakes: [
      'Nhầm lẫn giữa cốc thủy tinh/ống nghiệm với pipette khi đề hỏi dụng cụ lấy <em>chính xác</em> thể tích dung dịch.',
      'Sửa số liệu thí nghiệm cho khớp với lí thuyết — đây là vi phạm đạo đức khoa học.',
      'Thổi tắt đèn cồn bằng miệng (dễ gây cháy ngược); đúng phải là dùng nắp đậy đèn cồn.'
    ]
  },

  // ==================== CHỦ ĐỀ 2: NĂNG LƯỢNG CƠ HỌC ====================
  {
    id: 'bai-2',
    number: 2,
    title: 'Bài 2. Động năng và thế năng',
    topicId: 'cd2',
    topicName: 'Chủ đề 2: Năng lượng cơ học, công và công suất (17,5%)',
    group: 'vatli',
    groupLabel: 'Vật lí',
    periods: 3,
    objectives: [
      'Nêu được động năng phụ thuộc vào khối lượng và tốc độ của vật.',
      'Nêu được thế năng trọng trường phụ thuộc vào khối lượng và độ cao so với mốc.',
      'Tính được động năng và thế năng trong các tình huống cụ thể.'
    ],
    theory: [
      '<strong>Động năng (W<sub>đ</sub>):</strong> Năng lượng vật có được do chuyển động. Động năng tỉ lệ thuận với khối lượng và bình phương tốc độ của vật.',
      '<strong>Thế năng trọng trường (W<sub>t</sub>):</strong> Năng lượng vật có được khi ở một độ cao so với mặt đất (hoặc mốc thế năng chọn trước). Thế năng phụ thuộc vào khối lượng (trọng lượng) và độ cao.'
    ],
    formulas: [
      'Động năng: <strong>W<sub>đ</sub> = ½ · m · v<sup>2</sup></strong> (m: kg; v: m/s; W<sub>đ</sub>: J).',
      'Thế năng trọng trường: <strong>W<sub>t</sub> = P · h = m · g · h</strong> (thường lấy g = 10 m/s<sup>2</sup> hoặc P = 10·m; h: m; W<sub>t</sub>: J).',
      'Đổi đơn vị: 1 kJ = 1000 J; tốc độ km/h → m/s chia cho 3,6.'
    ],
    mistakes: [
      'Quên bình phương tốc độ v trong công thức W<sub>đ</sub> = ½mv<sup>2</sup>.',
      'Quên đổi khối lượng từ gam (g) sang kilôgam (kg) hoặc tốc độ từ km/h sang m/s trước khi tính.'
    ]
  },
  {
    id: 'bai-3',
    number: 3,
    title: 'Bài 3. Cơ năng',
    topicId: 'cd2',
    topicName: 'Chủ đề 2: Năng lượng cơ học, công và công suất (17,5%)',
    group: 'vatli',
    groupLabel: 'Vật lí',
    periods: 4,
    objectives: [
      'Nêu được cơ năng là tổng động năng và thế năng.',
      'Giải thích sự chuyển hóa qua lại giữa động năng và thế năng.',
      'Vận dụng định luật bảo toàn cơ năng (khi bỏ qua ma sát/lực cản) để tính tốc độ hoặc độ cao.'
    ],
    theory: [
      '<strong>Cơ năng (W):</strong> Tổng động năng và thế năng của vật tại một vị trí xác định.',
      '<strong>Chuyển hóa &amp; Bảo toàn cơ năng:</strong> Khi vật chuyển động trong trọng trường và bỏ qua ma sát, lực cản không khí thì động năng và thế năng chuyển hóa qua lại cho nhau, nhưng tổng cơ năng luôn không đổi (bảo toàn).',
      'Ví dụ: Vật rơi từ trên cao xuống: h giảm → W<sub>t</sub> giảm; v tăng → W<sub>đ</sub> tăng; tại mặt đất W<sub>t</sub> = 0 và W<sub>đ</sub> đạt cực đại bằng cơ năng ban đầu.'
    ],
    formulas: [
      'Cơ năng: <strong>W = W<sub>đ</sub> + W<sub>t</sub> = ½mv<sup>2</sup> + mgh</strong>.',
      'Bảo toàn cơ năng (thả rơi tự do từ độ cao h, bỏ qua lực cản): <strong>mgh = ½mv<sup>2</sup> ⇒ v = √(2gh)</strong>.'
    ],
    mistakes: [
      'Nhầm rằng khi vật rơi xuống thì cơ năng tăng theo tốc độ (thực chất cơ năng không đổi nếu bỏ qua ma sát).',
      'Khi có ma sát/lực cản, một phần cơ năng chuyển hóa thành nhiệt năng nên cơ năng giảm.'
    ]
  },
  {
    id: 'bai-4',
    number: 4,
    title: 'Bài 4. Công và công suất',
    topicId: 'cd2',
    topicName: 'Chủ đề 2: Năng lượng cơ học, công và công suất (17,5%)',
    group: 'vatli',
    groupLabel: 'Vật lí',
    periods: 3,
    objectives: [
      'Tính được công cơ học A = F·s và công tối thiểu khi nâng vật theo phương thẳng đứng A = P·h.',
      'Tính được công suất P = A/t và hiểu ý nghĩa tốc độ thực hiện công.',
      'Đổi thành thạo các đơn vị J, kJ, W, kW.'
    ],
    theory: [
      '<strong>Công cơ học (A):</strong> Đặc trưng cho phần năng lượng truyền cho vật khi có lực tác dụng làm vật dịch chuyển theo phương của lực.',
      '<strong>Công suất (P):</strong> Đại lượng đặc trưng cho tốc độ thực hiện công, bằng công thực hiện được trong một đơn vị thời gian.'
    ],
    formulas: [
      'Công cơ học: <strong>A = F · s</strong> (nâng vật đều lên cao h: <strong>A = P · h = m · g · h</strong>).',
      'Công suất: <strong>P = A / t</strong> (1 W = 1 J/s; 1 kW = 1000 W; 1 MW = 10<sup>6</sup> W).',
      'Liên hệ với vận tốc đều: <strong>P = F · v</strong>.'
    ],
    mistakes: [
      'Quên đổi thời gian từ phút sang giây khi tính công suất theo đơn vị Watt (W).',
      'Nhầm trọng lượng P (N) với khối lượng m (kg): cần nhân thêm g = 10 m/s<sup>2</sup> (P = 10·m).'
    ]
  },

  // ==================== CHỦ ĐỀ 3: ÁNH SÁNG ====================
  {
    id: 'bai-5',
    number: 5,
    title: 'Bài 5. Khúc xạ ánh sáng',
    topicId: 'cd3',
    topicName: 'Chủ đề 3: Ánh sáng (7,5%)',
    group: 'vatli',
    groupLabel: 'Vật lí',
    periods: 3,
    objectives: [
      'Mô tả hiện tượng khúc xạ ánh sáng khi tia sáng truyền xiên góc qua mặt phân cách hai môi trường trong suốt.',
      'Vận dụng công thức định luật khúc xạ để tính chiết suất hoặc góc khúc xạ.'
    ],
    theory: [
      '<strong>Hiện tượng khúc xạ:</strong> Tia sáng bị gãy khúc (đổi hướng) tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác.',
      'Tia khúc xạ nằm trong mặt phẳng tới (chứa tia tới và pháp tuyến) và ở bên kia pháp tuyến so với tia tới.',
      'Khi truyền từ không khí (n ≈ 1) vào nước/thủy tinh (n &gt; 1), góc khúc xạ r nhỏ hơn góc tới i (r &lt; i).'
    ],
    formulas: [
      'Chiết suất tỉ đối và định luật khúc xạ: <strong>n<sub>1</sub> · sin i = n<sub>2</sub> · sin r</strong>.',
      'Từ không khí (n<sub>1</sub> = 1) vào môi trường chiết suất n: <strong>n = sin i / sin r</strong>.'
    ],
    mistakes: [
      'Xác định nhầm góc tới i và góc khúc xạ r là góc hợp bởi tia sáng với mặt phân cách (đúng phải là góc hợp bởi tia sáng với <em>pháp tuyến</em>).',
      'Để máy tính ở chế độ Radian thay vì Degree khi bấm sin.'
    ]
  },
  {
    id: 'bai-6',
    number: 6,
    title: 'Bài 6. Sự phản xạ toàn phần',
    topicId: 'cd3',
    topicName: 'Chủ đề 3: Ánh sáng (7,5%)',
    group: 'vatli',
    groupLabel: 'Vật lí',
    periods: 1,
    objectives: [
      'Nêu được khái niệm và hai điều kiện xảy ra hiện tượng phản xạ toàn phần.',
      'Tính được góc giới hạn phản xạ toàn phần i<sub>gh</sub>.',
      'Nêu được ứng dụng của phản xạ toàn phần trong cáp quang (sợi quang học).'
    ],
    theory: [
      '<strong>Phản xạ toàn phần:</strong> Toàn bộ tia sáng tới bị phản xạ trở lại môi trường ban đầu tại mặt phân cách, không còn tia khúc xạ.',
      '<strong>Hai điều kiện đồng thời:</strong> (1) Ánh sáng truyền từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ hơn (n<sub>1</sub> &gt; n<sub>2</sub>); (2) Góc tới lớn hơn hoặc bằng góc giới hạn (i ≥ i<sub>gh</sub>).',
      '<strong>Ứng dụng:</strong> Truyền tín hiệu internet, nội soi y học bằng sợi quang (lõi có chiết suất lớn hơn lớp vỏ).'
    ],
    formulas: [
      'Góc giới hạn phản xạ toàn phần: <strong>sin i<sub>gh</sub> = n<sub>2</sub> / n<sub>1</sub></strong> (với n<sub>1</sub> &gt; n<sub>2</sub>).'
    ],
    mistakes: [
      'Nghĩ rằng ánh sáng truyền từ không khí vào nước cũng có thể phản xạ toàn phần (sai vì n<sub>1</sub> &lt; n<sub>2</sub>).'
    ]
  },

  // ==================== CHỦ ĐỀ 4: KIM LOẠI - PHI KIM ====================
  {
    id: 'bai-18',
    number: 18,
    title: 'Bài 18. Tính chất chung của kim loại',
    topicId: 'cd4',
    topicName: 'Chủ đề 4: Kim loại – Phi kim (15%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 2,
    objectives: [
      'Nêu được tính chất vật lí chung của kim loại: tính dẻo, dẫn điện, dẫn nhiệt, ánh kim.',
      'Viết được phương trình hóa học của kim loại tác dụng với phi kim, nước, dung dịch acid và dung dịch muối; mô tả hiện tượng.'
    ],
    theory: [
      '<strong>Tính chất vật lí chung:</strong> Tính dẻo (Au dẻo nhất), dẫn điện (Ag tốt nhất, rồi Cu, Au, Al), dẫn nhiệt, ánh kim.',
      '<strong>Tính chất hóa học:</strong> (1) Tác dụng với phi kim (O<sub>2</sub>, Cl<sub>2</sub>, S...) tạo oxide hoặc muối; (2) Kim loại kiềm/kiềm thổ (Na, K, Ca, Ba) tác dụng với nước tạo dung dịch base và H<sub>2</sub>; (3) Kim loại đứng trước H tác dụng với dung dịch acid (HCl, H<sub>2</sub>SO<sub>4</sub> loãng) giải phóng H<sub>2</sub>; (4) Kim loại mạnh hơn (trừ Na, K, Ca, Ba) đẩy kim loại yếu hơn ra khỏi dung dịch muối.'
    ],
    formulas: [
      '2Mg + O<sub>2</sub> →<sup>t°</sup> 2MgO ; 2Fe + 3Cl<sub>2</sub> →<sup>t°</sup> 2FeCl<sub>3</sub>',
      '2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>↑',
      'Fe + CuSO<sub>4</sub> → FeSO<sub>4</sub> + Cu↓ (đinh sắt phủ lớp đỏ, màu xanh dung dịch nhạt dần).'
    ],
    mistakes: [
      'Cho Na tác dụng với dung dịch CuSO<sub>4</sub> lại viết Na đẩy thẳng Cu (thực tế Na phản ứng với nước tạo NaOH trước, sau đó NaOH tạo kết tủa Cu(OH)<sub>2</sub>).'
    ]
  },
  {
    id: 'bai-19',
    number: 19,
    title: 'Bài 19. Dãy hoạt động hóa học',
    topicId: 'cd4',
    topicName: 'Chủ đề 4: Kim loại – Phi kim (15%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 2,
    objectives: [
      'Trình bày được thứ tự dãy hoạt động hóa học của kim loại và ý nghĩa của dãy.',
      'Dự đoán phản ứng của kim loại với nước, acid, muối và tính toán lượng khí H<sub>2</sub> ở đkc (25 °C, 1 bar).'
    ],
    theory: [
      '<strong>Dãy hoạt động hóa học:</strong> K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au.',
      '<strong>Ý nghĩa:</strong> Mức độ hoạt động giảm dần từ trái sang phải; K, Na, Ca phản ứng nước ở nhiệt độ thường; kim loại đứng trước (H) đẩy H<sub>2</sub> khỏi dung dịch HCl/H<sub>2</sub>SO<sub>4</sub> loãng; từ Mg trở đi, kim loại đứng trước đẩy kim loại đứng sau ra khỏi dung dịch muối.'
    ],
    formulas: [
      'Số mol chất khí ở điều kiện chuẩn (25 °C, 1 bar): <strong>n = V / 24,79</strong> ⇒ <strong>V = n · 24,79 (lít)</strong>.',
      'Ví dụ: Mg + 2HCl → MgCl<sub>2</sub> + H<sub>2</sub>↑ ; 2Al + 6HCl → 2AlCl<sub>3</sub> + 3H<sub>2</sub>↑.'
    ],
    mistakes: [
      'Dùng thể tích mol cũ 22,4 lít/mol thay vì chuẩn mới <strong>24,79 lít/mol</strong> (25 °C, 1 bar).',
      'Cho Cu, Ag phản ứng với dung dịch HCl (Cu, Ag đứng sau H nên không phản ứng).'
    ]
  },
  {
    id: 'bai-20',
    number: 20,
    title: 'Bài 20. Tách kim loại và việc sử dụng hợp kim',
    topicId: 'cd4',
    topicName: 'Chủ đề 4: Kim loại – Phi kim (15%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 2,
    objectives: [
      'Nêu được phương pháp tách kim loại phù hợp với mức độ hoạt động hóa học.',
      'Giải thích sự khác nhau về tính chất của hợp kim so với kim loại nguyên chất và nêu ứng dụng của gang, thép, duralumin.'
    ],
    theory: [
      '<strong>Phương pháp tách kim loại:</strong> (1) Kim loại hoạt động mạnh (K, Na, Ca, Mg, Al): <em>điện phân nóng chảy</em>; (2) Kim loại hoạt động trung bình (Zn, Fe, Pb, Cu): <em>nhiệt luyện</em> (dùng C, CO, H<sub>2</sub> khử oxide ở nhiệt độ cao) hoặc thủy luyện; (3) Kim loại kém hoạt động (Au, Ag): tồn tại dạng tự do hoặc nhiệt phân/thủy luyện.',
      '<strong>Hợp kim:</strong> Vật liệu kim loại chứa một kim loại cơ bản và một số kim loại hoặc phi kim khác. Hợp kim thường <strong>cứng hơn, bền hơn, khó bị ăn mòn hơn</strong> (hoặc nhiệt độ nóng chảy thấp hơn) kim loại nguyên chất.'
    ],
    formulas: [
      'Nhiệt luyện tách sắt: Fe<sub>2</sub>O<sub>3</sub> + 3CO →<sup>t°</sup> 2Fe + 3CO<sub>2</sub>.',
      'Điện phân nóng chảy nhôm: 2Al<sub>2</sub>O<sub>3</sub> →<sup>đpnc, criolit</sup> 4Al + 3O<sub>2</sub>↑.'
    ],
    mistakes: [
      'Nhầm rằng Na, Al có thể tách bằng cách dùng CO hoặc C khử oxide như sắt.'
    ]
  },
  {
    id: 'bai-21',
    number: 21,
    title: 'Bài 21. Sự khác nhau cơ bản giữa phi kim và kim loại',
    topicId: 'cd4',
    topicName: 'Chủ đề 4: Kim loại – Phi kim (15%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 3,
    objectives: [
      'Nêu được ứng dụng thực tế của một số đơn chất phi kim phổ biến: carbon, sulfur, chlorine.',
      'So sánh sự khác nhau cơ bản giữa phi kim và kim loại về tính chất vật lí và hóa học.'
    ],
    theory: [
      '<strong>Ứng dụng phi kim:</strong> Chlorine (Cl<sub>2</sub>) dùng khử trùng nước sinh hoạt, nước bể bơi, sản xuất nhựa PVC; Sulfur (S) dùng lưu hóa cao su tăng độ bền và đàn hồi, sản xuất H<sub>2</sub>SO<sub>4</sub>; Carbon (than chì làm điện cực, than hoạt tính hấp phụ mùi/lọc nước, kim cương làm mũi khoan).',
      '<strong>Khác nhau cơ bản:</strong> Kim loại dẫn điện/nhiệt tốt, có ánh kim, dẻo, tạo oxide base, dễ nhường electron tạo ion dương; Phi kim thường không dẫn điện (trừ than chì), không dẻo, nhiệt độ nóng chảy thường thấp (trừ C, Si), tạo oxide acid (CO<sub>2</sub>, SO<sub>2</sub>...), dễ nhận electron hoặc góp chung electron.'
    ],
    formulas: [
      'Oxide phi kim (acidic oxide) + base → muối + nước: CO<sub>2</sub> + Ca(OH)<sub>2</sub> → CaCO<sub>3</sub>↓ + H<sub>2</sub>O.',
      'Oxide kim loại (basic oxide) + acid → muối + nước: CuO + 2HCl → CuCl<sub>2</sub> + H<sub>2</sub>O.'
    ],
    mistakes: [
      'Nghĩ mọi phi kim đều không dẫn điện (than chì – một dạng thù hình của carbon – dẫn điện tốt).'
    ]
  },

  // ==================== CHỦ ĐỀ 5: HCHC - HYDROCARBON - NHIÊN LIỆU ====================
  {
    id: 'bai-22',
    number: 22,
    title: 'Bài 22. Giới thiệu về hợp chất hữu cơ',
    topicId: 'cd5',
    topicName: 'Chủ đề 5: Hợp chất hữu cơ – Hydrocarbon – Nhiên liệu (12,5%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 2,
    objectives: [
      'Nêu được khái niệm hợp chất hữu cơ và hóa học hữu cơ.',
      'Phân loại được hydrocarbon và dẫn xuất của hydrocarbon.'
    ],
    theory: [
      '<strong>Hợp chất hữu cơ:</strong> Là hợp chất của carbon (trừ CO, CO<sub>2</sub>, muối carbonate, cyanide, carbide...).',
      '<strong>Phân loại:</strong> (1) <em>Hydrocarbon</em>: phân tử chỉ gồm 2 nguyên tố C và H (như CH<sub>4</sub>, C<sub>2</sub>H<sub>4</sub>, C<sub>3</sub>H<sub>8</sub>); (2) <em>Dẫn xuất của hydrocarbon</em>: ngoài C, H còn có O, N, Cl... (như C<sub>2</sub>H<sub>5</sub>OH, CH<sub>3</sub>COOH, CH<sub>3</sub>Cl).'
    ],
    formulas: [
      'Hóa trị trong hợp chất hữu cơ: <strong>C hóa trị IV, H hóa trị I, O hóa trị II</strong>.',
      'Công thức cấu tạo biểu diễn thứ tự và cách thức liên kết giữa các nguyên tử.'
    ],
    mistakes: [
      'Xếp CO<sub>2</sub>, Na<sub>2</sub>CO<sub>3</sub>, CaCO<sub>3</sub> vào hợp chất hữu cơ (đây là hợp chất vô cơ).'
    ]
  },
  {
    id: 'bai-23',
    number: 23,
    title: 'Bài 23. Alkane',
    topicId: 'cd5',
    topicName: 'Chủ đề 5: Hợp chất hữu cơ – Hydrocarbon – Nhiên liệu (12,5%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 2,
    objectives: [
      'Nêu được khái niệm alkane, công thức chung C<sub>n</sub>H<sub>2n+2</sub> (n ≥ 1).',
      'Trình bày tính chất hóa học của methane/alkane (phản ứng cháy, phản ứng thế Cl<sub>2</sub>, không làm mất màu nước bromine).'
    ],
    theory: [
      '<strong>Alkane:</strong> Là hydrocarbon mạch hở, phân tử chỉ chứa các liên kết đơn (C–C, C–H).',
      '<strong>Tính chất hóa học:</strong> Alkane khá trơ ở điều kiện thường, <strong>không làm mất màu nước bromine</strong>; tham gia phản ứng thế với chlorine khi có ánh sáng và phản ứng cháy tỏa nhiều nhiệt.'
    ],
    formulas: [
      'Công thức chung alkane: <strong>C<sub>n</sub>H<sub>2n+2</sub></strong> (n ≥ 1): CH<sub>4</sub> (methane), C<sub>2</sub>H<sub>6</sub> (ethane), C<sub>3</sub>H<sub>8</sub> (propane), C<sub>4</sub>H<sub>10</sub> (butane).',
      'Phản ứng cháy: CH<sub>4</sub> + 2O<sub>2</sub> →<sup>t°</sup> CO<sub>2</sub> + 2H<sub>2</sub>O ; 2C<sub>4</sub>H<sub>10</sub> + 13O<sub>2</sub> →<sup>t°</sup> 8CO<sub>2</sub> + 10H<sub>2</sub>O.'
    ],
    mistakes: [
      'Nhầm lẫn alkane làm mất màu dung dịch nước bromine ở điều kiện thường.'
    ]
  },
  {
    id: 'bai-24',
    number: 24,
    title: 'Bài 24. Alkene',
    topicId: 'cd5',
    topicName: 'Chủ đề 5: Hợp chất hữu cơ – Hydrocarbon – Nhiên liệu (12,5%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 2,
    objectives: [
      'Nêu được khái niệm alkene, công thức chung C<sub>n</sub>H<sub>2n</sub> (n ≥ 2), đặc điểm có 1 liên kết đôi C=C.',
      'Viết được phản ứng cộng bromine (làm mất màu nước bromine), phản ứng trùng hợp của ethylene.'
    ],
    theory: [
      '<strong>Alkene:</strong> Là hydrocarbon mạch hở trong phân tử có <strong>một liên kết đôi C=C</strong> (ví dụ ethylene/ethene C<sub>2</sub>H<sub>4</sub>, propene C<sub>3</sub>H<sub>6</sub>).',
      '<strong>Tính chất hóa học:</strong> Nhờ có liên kết đôi kém bền, alkene dễ tham gia phản ứng cộng với dung dịch bromine (làm <strong>mất màu da cam của nước bromine</strong> — dùng để nhận biết alkene với alkane), phản ứng trùng hợp tạo polymer (PE, PP) và phản ứng cháy.'
    ],
    formulas: [
      'Phản ứng cộng bromine: <strong>CH<sub>2</sub>=CH<sub>2</sub> + Br<sub>2</sub> → CH<sub>2</sub>Br–CH<sub>2</sub>Br</strong>.',
      'Phản ứng trùng hợp: <strong>n CH<sub>2</sub>=CH<sub>2</sub> →<sup>t°, p, xt</sup> (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub></strong> (polyethylene - PE).'
    ],
    mistakes: [
      'Cho rằng C<sub>2</sub>H<sub>2</sub> (ethyne/acetylene) là alkene (thực chất có liên kết ba, thuộc alkyne).'
    ]
  },
  {
    id: 'bai-25',
    number: 25,
    title: 'Bài 25. Nguồn nhiên liệu',
    topicId: 'cd5',
    topicName: 'Chủ đề 5: Hợp chất hữu cơ – Hydrocarbon – Nhiên liệu (12,5%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 2,
    objectives: [
      'Nêu được thành phần chính của dầu mỏ, khí thiên nhiên, khí mỏ dầu.',
      'Biết cách sử dụng nhiên liệu an toàn, hiệu quả, giảm thiểu ô nhiễm và tính toán lượng CO<sub>2</sub> phát thải khi đốt cháy nhiên liệu.'
    ],
    theory: [
      '<strong>Nguồn nhiên liệu hóa thạch:</strong> Than mỏ, dầu mỏ (chế biến bằng chưng cất phân đoạn và cracking), khí thiên nhiên (chủ yếu là CH<sub>4</sub>) và khí mỏ dầu.',
      '<strong>Sử dụng an toàn &amp; hiệu quả:</strong> Cung cấp đủ oxygen để nhiên liệu cháy hoàn toàn (tránh tạo CO độc), tăng diện tích tiếp xúc (đập nhỏ than, phun sương xăng), giữ nhiệt hợp lí, tránh rò rỉ khí gas gây cháy nổ.'
    ],
    formulas: [
      'Bảo toàn nguyên tố C khi đốt cháy hydrocarbon: <strong>n(CO<sub>2</sub>) = số nguyên tử C · n(hydrocarbon)</strong>.',
      'Khối lượng CO<sub>2</sub>: <strong>m(CO<sub>2</sub>) = n(CO<sub>2</sub>) · 44 (gam)</strong>.'
    ],
    mistakes: [
      'Tính sai số mol CO<sub>2</sub> khi đốt cháy propane (C<sub>3</sub>H<sub>8</sub>) hoặc butane (C<sub>4</sub>H<sub>10</sub>) do quên nhân với hệ số C (3 hoặc 4).'
    ]
  },

  // ==================== CHỦ ĐỀ 6: ETHYLIC ALCOHOL - ACETIC ACID - LIPID ====================
  {
    id: 'bai-26',
    number: 26,
    title: 'Bài 26. Ethylic alcohol',
    topicId: 'cd6',
    topicName: 'Chủ đề 6: Ethylic alcohol – Acetic acid – Lipid (12,5%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 3,
    objectives: [
      'Viết được công thức phân tử, công thức cấu tạo và nêu nhóm chức –OH của ethylic alcohol.',
      'Tính được độ rượu hoặc thể tích ethylic alcohol nguyên chất.',
      'Nêu được tính chất hóa học (tác dụng Na, phản ứng cháy), điều chế và tác hại của lạm dụng rượu bia.'
    ],
    theory: [
      '<strong>Cấu tạo:</strong> Công thức phân tử C<sub>2</sub>H<sub>6</sub>O; công thức cấu tạo thu gọn <strong>CH<sub>3</sub>–CH<sub>2</sub>–OH</strong> (hoặc C<sub>2</sub>H<sub>5</sub>OH), có nhóm chức <strong>–OH (hydroxyl)</strong>.',
      '<strong>Tính chất hóa học:</strong> Cháy tỏa nhiều nhiệt (dùng làm nhiên liệu xăng sinh học E5); tác dụng với kim loại mạnh (Na, K) giải phóng khí H<sub>2</sub>; phản ứng ester hóa với acetic acid.'
    ],
    formulas: [
      'Độ rượu: <strong>Độ rượu = (V<sub>rượu nguyên chất</sub> / V<sub>dung dịch rượu</sub>) × 100</strong> ⇒ <strong>V<sub>C<sub>2</sub>H<sub>5</sub>OH</sub> = (Độ rượu × V<sub>dd</sub>) / 100</strong>.',
      'Phản ứng với Na: <strong>2C<sub>2</sub>H<sub>5</sub>OH + 2Na → 2C<sub>2</sub>H<sub>5</sub>ONa + H<sub>2</sub>↑</strong>.',
      'Điều chế từ tinh bột/glucose: C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> →<sup>men rượu</sup> 2C<sub>2</sub>H<sub>5</sub>OH + 2CO<sub>2</sub>↑.'
    ],
    mistakes: [
      'Cho ethylic alcohol tác dụng với NaOH hoặc CaCO<sub>3</sub> (sai, nhóm –OH của alcohol không có tính acid như –COOH).'
    ]
  },
  {
    id: 'bai-27',
    number: 27,
    title: 'Bài 27. Acetic acid',
    topicId: 'cd6',
    topicName: 'Chủ đề 6: Ethylic alcohol – Acetic acid – Lipid (12,5%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 3,
    objectives: [
      'Viết được công thức phân tử, công thức cấu tạo và nêu nhóm chức –COOH của acetic acid.',
      'Trình bày tính chất acid yếu (làm quỳ tím hóa đỏ, tác dụng kim loại trước H, base, oxide base, muối carbonate).',
      'Viết phản ứng lên men giấm từ ethylic alcohol và phản ứng ester hóa.'
    ],
    theory: [
      '<strong>Cấu tạo:</strong> Công thức phân tử C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>; công thức cấu tạo thu gọn <strong>CH<sub>3</sub>–COOH</strong>, có nhóm chức <strong>–COOH (carboxyl)</strong>.',
      '<strong>Ứng dụng &amp; đời sống:</strong> Dung dịch 2%–5% gọi là giấm ăn. Dùng giấm tẩy cặn trắng CaCO<sub>3</sub> trong ấm đun nước; rượu để lâu ngoài không khí bị men giấm oxi hóa thành giấm có vị chua.'
    ],
    formulas: [
      'Tẩy cặn CaCO<sub>3</sub>: <strong>2CH<sub>3</sub>COOH + CaCO<sub>3</sub> → (CH<sub>3</sub>COO)<sub>2</sub>Ca + CO<sub>2</sub>↑ + H<sub>2</sub>O</strong>.',
      'Lên men giấm: <strong>C<sub>2</sub>H<sub>5</sub>OH + O<sub>2</sub> →<sup>men giấm</sup> CH<sub>3</sub>COOH + H<sub>2</sub>O</strong>.',
      'Phản ứng ester hóa: CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH ⇌<sup>H<sub>2</sub>SO<sub>4</sub> đặc, t°</sup> CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O.'
    ],
    mistakes: [
      'Quên hệ số 2 trước CH<sub>3</sub>COOH khi viết phương trình phản ứng với CaCO<sub>3</sub> hoặc Mg, Zn.'
    ]
  },
  {
    id: 'bai-28',
    number: 28,
    title: 'Bài 28. Lipid',
    topicId: 'cd6',
    topicName: 'Chủ đề 6: Ethylic alcohol – Acetic acid – Lipid (12,5%)',
    group: 'hoahoc',
    groupLabel: 'Hóa học',
    periods: 2,
    objectives: [
      'Nêu được khái niệm lipid, chất béo và công thức tổng quát (R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.',
      'Trình bày tính chất vật lí (nhẹ hơn nước, không tan trong nước) và phản ứng xà phòng hóa.'
    ],
    theory: [
      '<strong>Khái niệm:</strong> Lipid là những hợp chất hữu cơ có trong tế bào sống, không tan trong nước nhưng tan trong dung môi hữu cơ (xăng, benzene...). Chất béo là triester của glycerol và acid béo.',
      '<strong>Phản ứng xà phòng hóa:</strong> Đun nóng chất béo với dung dịch kiềm (NaOH hoặc KOH) thu được glycerol và muối sodium/potassium của acid béo (thành phần chính của xà phòng).'
    ],
    formulas: [
      'Phản ứng xà phòng hóa: <strong>(R–COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + 3NaOH →<sup>t°</sup> 3R–COONa + C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub></strong> (glycerol).'
    ],
    mistakes: [
      'Quên hệ số 3 trước NaOH và 3 trước R–COONa khi cân bằng phản ứng xà phòng hóa.',
      'Nhầm phản ứng xà phòng hóa là phản ứng thuận nghịch (thực chất là phản ứng một chiều).'
    ]
  },

  // ==================== CHỦ ĐỀ 7: DI TRUYỀN HỌC MENDEL & CƠ SỞ PHÂN TỬ ====================
  {
    id: 'bai-36',
    number: 36,
    title: 'Bài 36. Khái quát về di truyền học',
    topicId: 'cd7',
    topicName: 'Chủ đề 7: Di truyền học Mendel & Cơ sở phân tử (27,5%)',
    group: 'sinhhoc',
    groupLabel: 'Sinh học',
    periods: 2,
    objectives: [
      'Nêu được khái niệm di truyền, biến dị và vai trò trung tâm của gene.',
      'Phân biệt đúng các thuật ngữ: tính trạng, cặp tính trạng tương phản, allele, kiểu gene, kiểu hình, dòng thuần chủng.'
    ],
    theory: [
      '<strong>Di truyền</strong> là hiện tượng truyền đạt các tính trạng của bố mẹ, tổ tiên cho các thế hệ con cháu.',
      '<strong>Biến dị</strong> là hiện tượng con sinh ra có các đặc điểm khác với bố mẹ và khác nhau giữa các cá thể cùng loài.',
      '<strong>Thuật ngữ cơ bản:</strong> <em>Allele</em> là các trạng thái khác nhau của cùng một gene; <em>Kiểu gene</em> là tổ hợp toàn bộ các gene trong tế bào (thường xét các cặp allele quy định tính trạng đang nghiên cứu, ví dụ AA, Aa, aa); <em>Kiểu hình</em> là tổ hợp toàn bộ các tính trạng biểu hiện ra bên ngoài của cơ thể.'
    ],
    formulas: [
      'Thể đồng hợp (thuần chủng): AA, aa. Thể dị hợp: Aa.'
    ],
    mistakes: [
      'Nhầm lẫn giữa <em>gene</em> (đoạn DNA mã hóa sản phẩm) với <em>allele</em> (các trạng thái khác nhau của cùng một gene).'
    ]
  },
  {
    id: 'bai-37',
    number: 37,
    title: 'Bài 37. Các quy luật di truyền của Mendel',
    topicId: 'cd7',
    topicName: 'Chủ đề 7: Di truyền học Mendel & Cơ sở phân tử (27,5%)',
    group: 'sinhhoc',
    groupLabel: 'Sinh học',
    periods: 4,
    objectives: [
      'Phát biểu được quy luật phân li và quy luật phân li độc lập của Mendel.',
      'Xác định được số loại giao tử của kiểu gene khi các gene phân li độc lập và tỉ lệ kiểu gene, kiểu hình ở đời con.'
    ],
    theory: [
      '<strong>Quy luật phân li:</strong> Mỗi tính trạng do một cặp nhân tố di truyền (cặp allele) quy định. Khi giảm phân tạo giao tử, các thành viên của cặp allele phân li đồng đều về các giao tử.',
      '<strong>Quy luật phân li độc lập:</strong> Các cặp allele quy định các tính trạng khác nhau nằm trên các cặp NST khác nhau sẽ phân li độc lập trong quá trình tạo giao tử.',
      '<strong>Lai phân tích:</strong> Phép lai giữa cá thể mang tính trạng trội với cá thể mang tính trạng lặn (đồng hợp lặn) để kiểm tra kiểu gene (thuần chủng hay dị hợp).'
    ],
    formulas: [
      'Số loại giao tử tối đa khi các gene phân li độc lập: <strong>2<sup>n</sup></strong> (với <strong>n</strong> là số cặp gene dị hợp). Ví dụ: AaBb có n=2 ⇒ 2<sup>2</sup> = 4 loại giao tử; AaBbDd có n=3 ⇒ 8 loại.',
      'Phép lai 1 cặp tính trạng (trội hoàn toàn): Aa × Aa ⇒ KG 1AA : 2Aa : 1aa; KH <strong>3 trội : 1 lặn</strong>. Aa × aa ⇒ KH <strong>1 trội : 1 lặn</strong>.'
    ],
    mistakes: [
      'Đếm nhầm cả cặp đồng hợp (như BB, bb) vào số n trong công thức 2<sup>n</sup> (chỉ đếm số cặp <em>dị hợp</em>).'
    ]
  },
  {
    id: 'bai-38',
    number: 38,
    title: 'Bài 38. Nucleic acid và gene',
    topicId: 'cd7',
    topicName: 'Chủ đề 7: Di truyền học Mendel & Cơ sở phân tử (27,5%)',
    group: 'sinhhoc',
    groupLabel: 'Sinh học',
    periods: 2,
    objectives: [
      'Nêu được cấu trúc xoắn kép của DNA và nguyên tắc bổ sung A–T, G–C.',
      'Phân biệt được DNA và RNA (số mạch, loại đơn phân nucleotide).',
      'Nêu được khái niệm gene.'
    ],
    theory: [
      '<strong>DNA:</strong> Cấu trúc xoắn kép gồm 2 mạch polynucleotide song song ngược chiều, liên kết với nhau theo <strong>nguyên tắc bổ sung: A liên kết với T, G liên kết với C</strong> (nên luôn có A = T, G = C).',
      '<strong>RNA:</strong> Cấu trúc gồm <strong>1 mạch</strong> polynucleotide, có 4 loại nucleotide là A, <strong>U (uracil)</strong>, G, C (thay T bằng U). Gồm mRNA, tRNA, rRNA.',
      '<strong>Gene:</strong> Là một đoạn của phân tử DNA mang thông tin mã hóa một sản phẩm nhất định (chuỗi polypeptide hoặc phân tử RNA).'
    ],
    formulas: [
      'Trong phân tử DNA mạch kép: <strong>A = T ; G = C ; A + G = T + C = N/2</strong> (với N là tổng số nucleotide).'
    ],
    mistakes: [
      'Nhầm rằng phân tử RNA cũng có nucleotide loại T (RNA chỉ có U, không có T).'
    ]
  },
  {
    id: 'bai-39',
    number: 39,
    title: 'Bài 39. Tái bản DNA và phiên mã tạo RNA',
    topicId: 'cd7',
    topicName: 'Chủ đề 7: Di truyền học Mendel & Cơ sở phân tử (27,5%)',
    group: 'sinhhoc',
    groupLabel: 'Sinh học',
    periods: 2,
    objectives: [
      'Trình bày được ý nghĩa và nguyên tắc tái bản DNA (bổ sung và bán bảo toàn).',
      'Xác định được trình tự nucleotide trên mRNA theo đúng chiều 5\'→3\' từ mạch khuôn 3\'→5\' (thay T bằng U).'
    ],
    theory: [
      '<strong>Tái bản DNA:</strong> Diễn ra trước khi tế bào phân chia; từ 1 phân tử DNA mẹ tạo ra 2 phân tử DNA con giống hệt nhau và giống mẹ, mỗi DNA con giữ lại 1 mạch cũ và 1 mạch mới (nguyên tắc bán bảo toàn).',
      '<strong>Phiên mã:</strong> Quá trình tổng hợp phân tử RNA dựa trên mạch khuôn (3\'→5\') của gene. Mạch mRNA mới được tổng hợp theo chiều <strong>5\'→3\'</strong> theo nguyên tắc bổ sung: <strong>A<sub>khuôn</sub>–U<sub>mRNA</sub>, T<sub>khuôn</sub>–A<sub>mRNA</sub>, G<sub>khuôn</sub>–C<sub>mRNA</sub>, C<sub>khuôn</sub>–G<sub>mRNA</sub></strong>.'
    ],
    formulas: [
      'Mạch khuôn DNA: <strong>3\'–TAC GGA–5\'</strong> ⇒ mRNA: <strong>5\'–AUG CCU–3\'</strong>.'
    ],
    mistakes: [
      'Viết sai chiều mRNA (phải là 5\'→3\' khi mạch khuôn là 3\'→5\') hoặc quên đổi T thành U trên mRNA.'
    ]
  },
  {
    id: 'bai-40',
    number: 40,
    title: 'Bài 40. Dịch mã và mối quan hệ từ gene đến tính trạng',
    topicId: 'cd7',
    topicName: 'Chủ đề 7: Di truyền học Mendel & Cơ sở phân tử (27,5%)',
    group: 'sinhhoc',
    groupLabel: 'Sinh học',
    periods: 3,
    objectives: [
      'Nêu được khái niệm mã di truyền (bộ ba codon), codon mở đầu AUG và các codon kết thúc UAA, UAG, UGA.',
      'Suy ra trình tự amino acid của chuỗi polypeptide từ trình tự mRNA theo bảng mã di truyền.',
      'Giải thích sơ đồ mối quan hệ: Gene (DNA) → mRNA → Polypeptide/Protein → Tính trạng.'
    ],
    theory: [
      '<strong>Mã di truyền:</strong> Cứ 3 nucleotide kế tiếp trên mRNA tạo thành 1 bộ ba (codon) quy định 1 amino acid (hoặc tín hiệu kết thúc).',
      '<strong>Dịch mã:</strong> Quá trình tổng hợp chuỗi polypeptide (protein) tại ribosome dựa trên trình tự các codon của mRNA (đọc từ 5\'→3\'), bắt đầu từ codon mở đầu <strong>AUG</strong> và dừng lại khi gặp codon kết thúc (<strong>UAA, UAG, UGA</strong> — không mã hóa amino acid).',
      '<strong>Mối quan hệ:</strong> Gene quy định trình tự mRNA (qua phiên mã) → mRNA quy định trình tự amino acid trong protein (qua dịch mã) → Protein biểu hiện thành tính trạng.'
    ],
    formulas: [
      'Số codon trên mRNA = tổng số ribonucleotide / 3.',
      'Số amino acid trong chuỗi polypeptide hoàn chỉnh (đã cắt bỏ Met mở đầu hoặc tính theo đề) cần đối chiếu đúng bảng mã và dừng ngay khi gặp codon kết thúc.'
    ],
    mistakes: [
      'Vẫn dịch mã tiếp các codon đứng sau codon kết thúc UAA/UAG/UGA.'
    ]
  },
  {
    id: 'bai-41',
    number: 41,
    title: 'Bài 41. Đột biến gene',
    topicId: 'cd7',
    topicName: 'Chủ đề 7: Di truyền học Mendel & Cơ sở phân tử (27,5%)',
    group: 'sinhhoc',
    groupLabel: 'Sinh học',
    periods: 1,
    objectives: [
      'Nêu được khái niệm đột biến gene và các dạng đột biến điểm (mất, thêm, thay thế một cặp nucleotide).',
      'Dự đoán được hậu quả của đột biến thay thế một cặp nucleotide (đặc biệt khi tạo codon kết thúc sớm).',
      'Nêu được ý nghĩa và tác hại của đột biến gene.'
    ],
    theory: [
      '<strong>Đột biến gene:</strong> Là những biến đổi trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide (đột biến điểm gồm: mất, thêm, thay thế một cặp nucleotide).',
      '<strong>Hậu quả &amp; Ý nghĩa:</strong> Đa số đột biến gene là có hại hoặc trung tính (ví dụ: thay thế tạo codon kết thúc sớm làm chuỗi polypeptide ngắn lại và mất chức năng bình thường), nhưng một số ít có lợi cung cấp nguyên liệu cho tiến hóa và chọn giống.'
    ],
    formulas: [
      'Đột biến thay thế 1 cặp nucleotide chỉ làm thay đổi tối đa 1 bộ ba; nếu biến codon mã hóa amino acid thành codon kết thúc (UAA, UAG, UGA) sẽ làm quá trình dịch mã dừng sớm.'
    ],
    mistakes: [
      'Gọi nhầm tên dạng đột biến (ví dụ chỉ nói "đột biến điểm" mà quên nêu rõ "thay thế một cặp nucleotide").'
    ]
  }
];
