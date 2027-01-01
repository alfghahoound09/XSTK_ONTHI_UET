// =========================================================================
// NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM (MCQ_BANK - 128 CÂU: 73 early, 55 late)
// Cấu trúc mỗi câu:
//   id:          Mã duy nhất (vd: 'm01')
//   group:       'early' (Tuần 1-8, mỗi đề rút 16 câu) | 'late' (Tuần 9-15, mỗi đề rút 14 câu)
//   tag:         Nhãn hiển thị tuần/nguồn
//   question:    Nội dung câu hỏi (hỗ trợ HTML như <code class="inline-code">, <pre class="code-block">)
//   options:     Mảng 4 phương án trả lời
//   answer:      Chỉ số phương án đúng (0..3)
//   explanation: Giải thích hiển thị sau khi nộp bài hoặc ở chế độ Ôn tập
// =========================================================================
const MCQ_BANK = [
  // --- TUẦN 1 - 8 (group: 'early') ---
  {
    id: 'm01', group: 'early', tag: 'Tuần 1 · Đề GK',
    question: 'Biến <code class="inline-code">satisfaction</code> ghi mức hài lòng 1, 2, 3, 4, 5 (1 = rất không hài lòng, ..., 5 = rất hài lòng) và được lưu với kiểu <code class="inline-code">int64</code>. Theo hệ thống phân loại thống kê, đây là loại biến nào?',
    options: [
      'Biến phân loại thứ bậc',
      'Biến số rời rạc',
      'Biến số liên tục',
      'Biến phân loại danh nghĩa'
    ],
    answer: 0,
    explanation: 'Các số 1–5 chỉ là mã mức độ có thứ tự tự nhiên, không có khoảng cách định lượng bắt buộc bằng nhau. Kiểu lưu trữ <code class="inline-code">int64</code> không quyết định loại biến thống kê.'
  },
  {
    id: 'm02', group: 'early', tag: 'Tuần 1 · Đề GK',
    question: 'Một nhóm phân tích viết: <em>"Trong 400 sinh viên UET đã trả lời khảo sát, 62% dùng máy tính chạy Windows."</em> Đây là loại khẳng định nào?',
    options: [
      'Tóm tắt',
      'Tổng quát hóa',
      'Khẳng định nhân quả',
      'Dự đoán'
    ],
    answer: 0,
    explanation: 'Phát biểu chỉ mô tả đúng tập 400 sinh viên đã quan sát, không mở rộng ra toàn bộ sinh viên UET nên là khẳng định <strong>tóm tắt</strong>.'
  },
  {
    id: 'm03', group: 'early', tag: 'Tuần 1 · Đề GK',
    question: 'Một trung tâm dữ liệu ghi nhiệt độ của 50 máy chủ mỗi giờ trong 24 giờ, mỗi lần đo là một hàng (1.200 hàng). Với câu hỏi <em>"Máy chủ loại A có nhiệt độ trung bình khác máy chủ loại B không?"</em>, số đơn vị độc lập cốt lõi để so sánh là bao nhiêu?',
    options: [
      '50 máy chủ',
      '1.200 phép đo',
      '24 giờ',
      '2 loại máy chủ'
    ],
    answer: 0,
    explanation: 'Mỗi máy chủ được đo lặp 24 lần nên các hàng trong cùng một máy chủ phụ thuộc nhau. Đơn vị độc lập cốt lõi là 50 máy chủ.'
  },
  {
    id: 'm04', group: 'early', tag: 'Tuần 1 · Đề GK',
    question: 'Phạm nhân được <strong>tự nguyện</strong> đăng ký khóa "boot camp". Sau khi ra tù, những người <strong>hoàn thành</strong> khóa học có tỷ lệ tái phạm thấp hơn nhóm còn lại. Kết luận nào phù hợp nhất với dữ liệu?',
    options: [
      'Người hoàn thành có tỷ lệ tái phạm thấp hơn; vì tự chọn và có điều kiện hoàn thành, hai nhóm có thể khác nhau từ trước nên chưa kết luận được nhân quả.',
      'Chương trình làm giảm tái phạm vì tỷ lệ tái phạm của nhóm hoàn thành thấp hơn.',
      'Nếu thu thập thêm 100.000 phạm nhân theo đúng quy trình tự nguyện đó, kết luận sẽ trở thành nhân quả.',
      'Dữ liệu không cho biết bất kỳ điều gì vì đây không phải thí nghiệm.'
    ],
    answer: 0,
    explanation: 'Cơ chế tự nguyện và điều kiện hoàn thành tạo ra sai lệch tự chọn (ví dụ người có động cơ cải tạo tốt hơn mới tham gia và hoàn thành), nên chỉ mô tả được liên hệ, chưa kết luận nhân quả.'
  },
  {
    id: 'm05', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Trong một dãy 12 điểm số, giá trị lớn nhất bị nhập nhầm 950 thay vì 95 (mọi giá trị khác giữ nguyên). Cặp tóm tắt nào <strong>thay đổi ít nhất</strong>?',
    options: [
      'Trung vị và IQR',
      'Trung bình và độ lệch chuẩn',
      'Độ lệch chuẩn và khoảng biến thiên (range)',
      'Trung bình và trung vị'
    ],
    answer: 0,
    explanation: 'Trung vị và khoảng tứ phân vị (IQR) dựa trên thứ hạng nên kháng ngoại lai tốt; trung bình, SD và range đều bị kéo mạnh bởi giá trị 950.'
  },
  {
    id: 'm06', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Xét kết quả chạy mã sau trên bộ dữ liệu <code class="inline-code">loan50</code>:<pre class="code-block">loan50["interest_rate"].mean()    # 11.57\nloan50["interest_rate"].median()  # 9.93</pre>Hai kết quả này gợi ý phân phối lãi suất có hình dạng nào?',
    options: [
      'Lệch phải',
      'Lệch trái',
      'Đối xứng',
      'Có đúng hai mốt'
    ],
    answer: 0,
    explanation: 'Trung bình (11,57) lớn hơn trung vị (9,93) gợi ý có các giá trị lớn ở đuôi bên phải kéo trung bình lên → phân phối <strong>lệch phải</strong>.'
  },
  {
    id: 'm07', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Cho 5 lãi suất (%): 10,90; 9,92; 26,30; 9,92; 9,43 (trung bình = 13,294; trung vị = 9,92). Xét L<sub>1</sub>(c) = &sum;|x<sub>i</sub> &minus; c| và L<sub>2</sub>(c) = &sum;(x<sub>i</sub> &minus; c)<sup>2</sup>. Giá trị c nào làm nhỏ nhất L<sub>2</sub> và L<sub>1</sub>?',
    options: [
      'L2 nhỏ nhất tại c = 13,294 (trung bình); L1 nhỏ nhất tại c = 9,92 (trung vị)',
      'Cả hai nhỏ nhất tại c = 13,294',
      'Cả hai nhỏ nhất tại c = 9,92',
      'L2 nhỏ nhất tại c = 9,92; L1 nhỏ nhất tại c = 13,294'
    ],
    answer: 0,
    explanation: 'Trung bình tối thiểu hóa tổng sai số bình phương (L<sub>2</sub>), còn trung vị tối thiểu hóa tổng sai số tuyệt đối (L<sub>1</sub>).'
  },
  {
    id: 'm08', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Cho dữ liệu <code class="inline-code">x</code> có (trung bình, trung vị, SD mẫu, IQR) = (8,5; 8,0; 1,7; 2,5). Với phép biến đổi <code class="inline-code">y = 3 * x + 5</code>, bốn đại lượng tương ứng của <code class="inline-code">y</code> là gì?',
    options: [
      '30,5; 29,0; 5,1; 7,5',
      '30,5; 29,0; 1,7; 2,5',
      '30,5; 29,0; 10,1; 12,5',
      '25,5; 24,0; 5,1; 7,5'
    ],
    answer: 0,
    explanation: 'Với Y = 3X + 5: vị trí biến đổi theo 3(&middot;) + 5 → trung bình = 3(8,5)+5 = 30,5; trung vị = 3(8,0)+5 = 29,0. Độ phân tán chỉ nhân |3| → SD = 5,1; IQR = 7,5.'
  },
  {
    id: 'm09', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Xét lệnh pandas sau trên bảng <code class="inline-code">penguins</code>:<pre class="code-block">pd.crosstab(penguins["species"], penguins["island"], normalize="index")</pre>Bảng kết quả trả lời câu hỏi nào?',
    options: [
      'Phân bố đảo (island) trong từng loài; mỗi hàng cộng lại bằng 1',
      'Phân bố loài trên từng đảo; mỗi cột cộng lại bằng 1',
      'Tỷ lệ từng tổ hợp loài–đảo trên toàn bộ dữ liệu; cả bảng cộng lại bằng 1',
      'Số cá thể của từng tổ hợp loài–đảo'
    ],
    answer: 0,
    explanation: '<code class="inline-code">normalize="index"</code> chia mỗi ô cho tổng hàng của nó (tức cố định loài ở hàng), nên mỗi hàng có tổng bằng 1 và cho phân bố đảo trong từng loài.'
  },
  {
    id: 'm10', group: 'early', tag: 'Tuần 3 · Đề GK',
    question: 'Xét hai đoạn mã <code class="inline-code">plotnine</code>:<pre class="code-block"># Đoạn 1\nggplot(penguins, aes(x="bill_length_mm", y="bill_depth_mm", color="species")) + geom_point()\n# Đoạn 2\nggplot(penguins, aes(x="bill_length_mm", y="bill_depth_mm")) + geom_point(color="steelblue")</pre>Phát biểu nào đúng?',
    options: [
      'Đoạn 1 ánh xạ màu theo biến species; Đoạn 2 thiết lập một màu cố định cho mọi điểm',
      'Cả hai đều ánh xạ màu theo dữ liệu',
      'Đoạn 1 thiết lập màu cố định; Đoạn 2 ánh xạ màu theo dữ liệu',
      'Hai đoạn mã cho cùng một biểu đồ vì đều có tham số color'
    ],
    answer: 0,
    explanation: 'Đặt <code class="inline-code">color</code> bên trong <code class="inline-code">aes(...)</code> là <strong>ánh xạ</strong> theo biến dữ liệu; đặt ngoài <code class="inline-code">aes(...)</code> trong <code class="inline-code">geom_point(...)</code> là <strong>thiết lập</strong> màu cố định.'
  },
  {
    id: 'm11', group: 'early', tag: 'Tuần 3 · Đề GK',
    question: 'Muốn so sánh phân phối tỷ lệ nghèo giữa các quận <code class="inline-code">metro</code> và <code class="inline-code">non-metro</code>; số quận <code class="inline-code">non-metro</code> nhiều hơn hẳn. Một sinh viên vẽ hai histogram cùng bin edges với trục y là <strong>số quận</strong> rồi kết luận nhóm <code class="inline-code">non-metro</code> "tập trung hơn" vì cột cao hơn. Nhận xét nào đúng?',
    options: [
      'Chiều cao số đếm phụ thuộc kích thước nhóm; nên vẽ theo tỷ lệ/mật độ trong từng nhóm với cùng bin edges trước khi so sánh',
      'Kết luận đúng vì cùng bin edges là đủ để so sánh',
      'Nên dùng bin width khác nhau cho hai nhóm để mỗi hình đẹp hơn',
      'Nên bỏ bớt quận non-metro cho hai nhóm bằng nhau rồi mới vẽ'
    ],
    answer: 0,
    explanation: 'Khi kích thước hai nhóm chênh lệch lớn, dùng tần số thô dễ đánh đồng "nhóm đông hơn" với "phân phối tập trung hơn". Cần chuẩn hóa về tỷ lệ hoặc mật độ.'
  },
  {
    id: 'm12', group: 'early', tag: 'Tuần 3 · Mẫu ôn thi',
    question: 'Doanh thu hai năm là 98 và 102 tỷ đồng. Đoạn mã sau thể hiện dữ liệu thế nào?<pre class="code-block">plt.bar([1, 2], [98, 102])\nplt.ylim(97, 103)</pre>',
    options: [
      'Phần cột nhìn thấy có chiều cao 1 và 5 dù doanh thu chỉ tăng 4 tỷ',
      'Dữ liệu đã được chuẩn hóa về phần trăm',
      'Lệnh đã đổi hai giá trị doanh thu thành 97 và 103',
      'Chiều cao nhìn thấy có tỷ số 102/98'
    ],
    answer: 0,
    explanation: '<code class="inline-code">plt.ylim(97, 103)</code> cắt đáy trục tung ở 97, làm chiều cao nhìn thấy là 98 &minus; 97 = 1 và 102 &minus; 97 = 5 (phóng đại thành gấp 5 lần dù thực tế chỉ tăng khoảng 4,08%).'
  },
  {
    id: 'm13', group: 'early', tag: 'Tuần 3 · Đề GK',
    question: 'Thời gian chờ (phút) của 200 khách được chia thành các lớp: [0, 5): 60 khách; [5, 10): 50; [10, 20): 60; [20, 40]: 30. Trong histogram thang mật độ (đơn vị: % trên mỗi phút), chiều cao của cột [10, 20) là bao nhiêu?',
    options: [
      '3 %/phút',
      '6 %/phút',
      '30 %/phút',
      '60 %/phút'
    ],
    answer: 0,
    explanation: 'Lớp [10, 20) có 60/200 = 30% số khách, chiều rộng lớp = 20 &minus; 10 = 10 phút → Mật độ = 30% / 10 = <strong>3 %/phút</strong>.'
  },
  {
    id: 'm14', group: 'early', tag: 'Tuần 4 · Đề GK',
    question: 'Xét đoạn mã:<pre class="code-block">r1 = df["temp_c"].corr(df["latency"])  # 0.6\ndf["temp_f"] = 1.8 * df["temp_c"] + 32\nr2 = df["temp_f"].corr(df["latency"])</pre>Giá trị của <code class="inline-code">r2</code> là bao nhiêu?',
    options: [
      '0.6',
      '1.08',
      '-0.6',
      '33.08'
    ],
    answer: 0,
    explanation: 'Hệ số tương quan Pearson r bất biến dưới phép biến đổi tuyến tính y = ax + b với hệ số a &gt; 0 (ở đây a = 1,8 &gt; 0), nên r2 = r1 = <strong>0,6</strong>.'
  },
  {
    id: 'm15', group: 'early', tag: 'Tuần 4 · Đề GK',
    question: 'Mô hình OpenIntro cho sách: <em>weight&#770; = 197,96 + 0,72&middot;volume &minus; 184,05&middot;I(pb)</em>, trong đó I(pb) = 1 nếu bìa mềm, 0 nếu bìa cứng. Định nghĩa H = 1 nếu bìa cứng, H = 0 nếu bìa mềm. Không khớp lại dữ liệu, mô hình tương đương <em>weight&#770; = a<sub>0</sub> + a<sub>1</sub>&middot;volume + a<sub>2</sub>&middot;H</em> có các hệ số nào?',
    options: [
      'a0 &approx; 13,91; a1 = 0,72; a2 = 184,05',
      'a0 &approx; 13,91; a1 = 0,72; a2 = -184,05',
      'a0 &approx; 382,01; a1 = 0,72; a2 = -184,05',
      'a0 = 197,96; a1 = 0,72; a2 = 184,05'
    ],
    answer: 0,
    explanation: 'Thay I(pb) = 1 &minus; H vào phương trình: 197,96 + 0,72&middot;volume &minus; 184,05(1 &minus; H) = (197,96 &minus; 184,05) + 0,72&middot;volume + 184,05&middot;H = <strong>13,91 + 0,72&middot;volume + 184,05&middot;H</strong>.'
  },
  {
    id: 'm16', group: 'early', tag: 'Tuần 4 · Đề GK',
    question: 'Cho x&#772; = 20, s<sub>x</sub> = 4, y&#772; = 50, s<sub>y</sub> = 10, r = 0,6. Phương trình đường hồi quy bình phương tối thiểu dự đoán y theo x là gì?',
    options: [
      'y&#770; = 20 + 1,5x',
      'y&#770; = 50 + 1,5x',
      'y&#770; = 42 + 0,4x',
      'y&#770; = 20 + 0,24x'
    ],
    answer: 0,
    explanation: 'b<sub>1</sub> = r&middot;(s<sub>y</sub>/s<sub>x</sub>) = 0,6 &times; (10/4) = 1,5. b<sub>0</sub> = y&#772; &minus; b<sub>1</sub>x&#772; = 50 &minus; 1,5(20) = 20. Vậy <strong>y&#770; = 20 + 1,5x</strong>.'
  },
  {
    id: 'm17', group: 'early', tag: 'Tuần 4 · Mẫu ôn thi',
    question: 'Cho mảng <code class="inline-code">x = np.array([-2, -1, 0, 1, 2])</code>. Biểu thức <code class="inline-code">np.corrcoef(x, x**2)[0, 1]</code> tính đại lượng gì?',
    options: [
      'Tương quan tuyến tính giữa x và x^2, bằng 0 do tính đối xứng',
      'Độ lớn liên hệ phi tuyến, luôn bằng 1',
      'Xác suất x độc lập với x^2',
      'Hệ số góc khi hồi quy x^2 theo x'
    ],
    answer: 0,
    explanation: 'Quan hệ y = x<sup>2</sup> là phi tuyến dạng chữ U đối xứng quanh 0 nên S<sub>xy</sub> = 0 → tương quan tuyến tính Pearson r = 0.'
  },
  {
    id: 'm18', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Hai biến cố A và B xung khắc, P(A) = 0,3 và P(B) = 0,4. A và B có độc lập không?',
    options: [
      'Không, vì P(A &cap; B) = 0 &ne; P(A)&middot;P(B) = 0,12',
      'Có, vì xung khắc nghĩa là độc lập',
      'Có, vì P(A) + P(B) &lt; 1',
      'Không xác định được nếu chưa biết P(A &cup; B)'
    ],
    answer: 0,
    explanation: 'Hai biến cố xung khắc có xác suất dương không bao giờ độc lập vì P(A &cap; B) = 0 trong khi P(A)P(B) &gt; 0.'
  },
  {
    id: 'm19', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Có 24% khách hàng mang thẻ American Express, 61% mang thẻ VISA và 11% mang cả hai. Bao nhiêu phần trăm khách hàng mang <strong>ít nhất một</strong> trong hai loại thẻ?',
    options: [
      '74%',
      '85%',
      '96%',
      '50%'
    ],
    answer: 0,
    explanation: 'Theo quy tắc cộng: P(A &cup; V) = P(A) + P(V) &minus; P(A &cap; V) = 24% + 61% &minus; 11% = <strong>74%</strong>.'
  },
  {
    id: 'm20', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Vào ngày mưa, Joe đi làm muộn với xác suất 0,3; vào ngày không mưa là 0,1. Xác suất ngày mai mưa là 0,7. Biết ngày mai Joe <strong>không đi muộn</strong>, xác suất ngày mai trời mưa xấp xỉ bao nhiêu?',
    options: [
      '&approx; 0,645 (tức 49/76)',
      '&approx; 0,875',
      '0,7',
      '0,49'
    ],
    answer: 0,
    explanation: 'P(không muộn) = 0,7(0,7) + 0,3(0,9) = 0,49 + 0,27 = 0,76. Theo Bayes: P(mưa | không muộn) = 0,49 / 0,76 = 49/76 &approx; <strong>0,645</strong>.'
  },
  {
    id: 'm21', group: 'early', tag: 'Tuần 6 · Đề GK',
    question: 'Biến ngẫu nhiên Y nhận các giá trị 1, 2, 3, 4, 5 với P(Y = y) = k&middot;y. Giá trị của k là bao nhiêu?',
    options: [
      '1/15',
      '1/5',
      '1/10',
      '1/55'
    ],
    answer: 0,
    explanation: 'Tổng xác suất phải bằng 1: k(1 + 2 + 3 + 4 + 5) = 15k = 1 &rArr; <strong>k = 1/15</strong>.'
  },
  {
    id: 'm22', group: 'early', tag: 'Tuần 6 · Đề GK',
    question: 'Với X ~ Binomial(20, 0,25), lệnh SciPy sau tính đại lượng nào?<pre class="code-block">stats.binom.sf(2, n=20, p=0.25)</pre>',
    options: [
      'P(X &gt; 2)',
      'P(X &ge; 2)',
      'P(X &le; 2)',
      'P(X = 2)'
    ],
    answer: 0,
    explanation: 'Trong SciPy, <code class="inline-code">sf(k)</code> là survival function, luôn trả về xác suất đuôi phải nghiêm ngặt <strong>P(X &gt; k)</strong>.'
  },
  {
    id: 'm23', group: 'early', tag: 'Tuần 6 · Đề GK',
    question: 'Một khoa có 180 sinh viên, trong đó 20 người thuận tay trái. Chọn ngẫu nhiên 15 sinh viên <strong>không hoàn lại</strong>. X là số sinh viên thuận tay trái được chọn. X có phân phối nào?',
    options: [
      'Siêu bội với N = 180, K = 20, n = 15',
      'Nhị thức với n = 15, p = 20/180',
      'Bernoulli với p = 20/180',
      'Poisson với &lambda; = 20'
    ],
    answer: 0,
    explanation: 'Lấy mẫu không hoàn lại từ tổng thể hữu hạn N = 180 có K = 20 phần tử mang đặc tính, cỡ mẫu n = 15 tuân theo phân phối <strong>Siêu bội (Hypergeometric)</strong>.'
  },
  {
    id: 'm24', group: 'early', tag: 'Tuần 7 · Đề GK',
    question: 'Số sản phẩm đạt chuẩn X có E(X) = 1,6 và Var(X) = 0,32. Chi phí xử lý là C = 50 + 20X (nghìn đồng). Kỳ vọng và phương sai của C là bao nhiêu?',
    options: [
      'E(C) = 82 nghìn đồng; Var(C) = 128 (nghìn đồng)^2',
      'E(C) = 82 nghìn đồng; Var(C) = 6,4 (nghìn đồng)^2',
      'E(C) = 32 nghìn đồng; Var(C) = 128 (nghìn đồng)^2',
      'E(C) = 82 nghìn đồng; Var(C) = 178 (nghìn đồng)^2'
    ],
    answer: 0,
    explanation: 'E(C) = 50 + 20(1,6) = 82. Var(C) = 20<sup>2</sup>&middot;Var(X) = 400 &times; 0,32 = <strong>128</strong> (cộng hằng số 50 không làm đổi phương sai).'
  },

  // --- TUẦN 9 - 15 (group: 'late') ---
  {
    id: 'm25', group: 'late', tag: 'Tuần 9 · Mẫu ôn thi',
    question: 'Một khoảng tin cậy 95% cho trung bình khối lượng chuột tổng thể là [22,35; 25,65] g. Phát biểu nào diễn giải <strong>đúng</strong> khoảng này?',
    options: [
      'Khoảng này ước lượng trung bình khối lượng của tổng thể chuột; qua nhiều mẫu lặp lại, 95% các khoảng tạo theo quy trình này chứa tham số thật.',
      '95% số con chuột trong tổng thể có khối lượng nằm từ 22,35 g đến 25,65 g.',
      'Con chuột tiếp theo được cân có xác suất 95% nằm trong khoảng [22,35; 25,65] g.',
      'Mọi khoảng tin cậy 95% lập từ các mẫu khác nhau đều chắc chắn chứa trung bình tổng thể.'
    ],
    answer: 0,
    explanation: 'Khoảng tin cậy luôn nói về <strong>tham số tổng thể</strong> (&mu;) và độ tin cậy dài hạn của quy trình lấy mẫu, không phải tỷ lệ cá thể.'
  },
  {
    id: 'm26', group: 'late', tag: 'Tuần 9 · Mẫu ôn thi',
    question: 'Trong đoạn mã tính cỡ mẫu tối thiểu cho khoảng tin cậy 95% tỷ lệ với biên sai số tối đa 0,03:<pre class="code-block">n = np.ceil(1.96**2 * 0.27 * 0.73 / 0.03**2)</pre>Tại sao phải dùng hàm <code class="inline-code">np.ceil</code>?',
    options: [
      'Để cỡ mẫu là số nguyên đủ lớn bảo đảm biên sai số không vượt quá 0,03',
      'Để đạt độ phủ chính xác 100%',
      'Để tỷ lệ tổng thể trở thành số nguyên',
      'Để làm tròn giá trị tới hạn z về 2'
    ],
    answer: 0,
    explanation: 'Cỡ mẫu phải là số nguyên dương; nếu làm tròn xuống thì biên sai số thực tế sẽ lớn hơn 0,03, nên bắt buộc phải làm tròn lên (<code class="inline-code">ceil</code>).'
  },
  {
    id: 'm27', group: 'late', tag: 'Tuần 9 · Mẫu ôn thi',
    question: 'Ba nhóm đều quan sát p&#770; = 0,25. Đoạn mã sau trả về đại lượng gì theo thứ tự A, B, C?<pre class="code-block">n = np.array([400, 1600, 1600])\nz = np.array([1.96, 1.96, 2.576])\nprint(z * np.sqrt(0.25 * 0.75 / n))</pre>',
    options: [
      'Ba biên sai số (margin of error)',
      'Ba độ rộng toàn khoảng tin cậy',
      'Ba sai số chuẩn (SE)',
      'Ba phương sai tổng thể'
    ],
    answer: 0,
    explanation: 'Biểu thức z &times; SE chính là <strong>biên sai số</strong> (một nửa độ rộng toàn khoảng tin cậy).'
  },
  {
    id: 'm28', group: 'late', tag: 'Tuần 9 · Slide W09',
    question: 'Giữ nguyên mức tin cậy và độ lệch chuẩn, để giảm biên sai số của khoảng tin cậy đi <strong>3 lần</strong> thì cỡ mẫu n cần thay đổi thế nào?',
    options: [
      'Tăng gấp 9 lần',
      'Tăng gấp 3 lần',
      'Tăng gấp 6 lần',
      'Giảm đi 3 lần'
    ],
    answer: 0,
    explanation: 'Biên sai số tỷ lệ nghịch với &radic;n. Muốn biên sai số giảm 3 lần thì &radic;n phải tăng 3 lần &rArr; n phải tăng 3<sup>2</sup> = <strong>9 lần</strong>.'
  },
  {
    id: 'm29', group: 'late', tag: 'Tuần 10 · Mẫu ôn thi',
    question: 'Mỗi hàng của mảng <code class="inline-code">r</code> dưới đây là một mẫu bootstrap gồm 3 giá trị. Lệnh nào thu được 500 trung bình bootstrap?<pre class="code-block">r = rng.choice([1, 1, 4], size=(500, 3), replace=True)</pre>',
    options: [
      'r.mean(axis=1)',
      'r.mean(axis=0)',
      'r.mean()',
      'r.sum(axis=0)'
    ],
    answer: 0,
    explanation: 'Mảng có 500 hàng và 3 cột (mỗi hàng là 1 mẫu bootstrap). Để tính trung bình theo từng hàng phải dùng <code class="inline-code">axis=1</code>.'
  },
  {
    id: 'm30', group: 'late', tag: 'Tuần 10 · Mẫu ôn thi',
    question: 'Trong phương pháp bootstrap, việc tăng số lần lấy mẫu lại B từ 1.000 lên 1.000.000 cải thiện điều gì?',
    options: [
      'Giảm dao động mô phỏng khi xấp xỉ phân phối bootstrap',
      'Loại bỏ sai lệch do chọn mẫu tự nguyện ban đầu',
      'Tăng số quan sát độc lập trong mẫu gốc',
      'Bảo đảm khoảng tin cậy chắc chắn chứa tham số tổng thể'
    ],
    answer: 0,
    explanation: 'Tăng số lần lặp B chỉ giúp kết quả mô phỏng sát hơn với phân phối bootstrap lý thuyết của mẫu gốc, hoàn toàn không sửa được sai lệch chọn mẫu.'
  },
  {
    id: 'm31', group: 'late', tag: 'Tuần 10 · Mẫu ôn thi',
    question: 'Kiểm định đồng xu cân đối H<sub>0</sub>: p = 0,5 với đối thuyết H<sub>A</sub>: p &gt; 0,5. Sau 20 lượt tung độc lập có 16 mặt ngửa. Với <code class="inline-code">X = binom(20, 0.5)</code>, lệnh nào cho giá trị p một phía đúng?',
    options: [
      'X.sf(15)',
      'X.sf(16)',
      'X.pmf(16)',
      'X.cdf(15)'
    ],
    answer: 0,
    explanation: 'Giá trị p một phía là P(X &ge; 16). Vì X rời rạc và <code class="inline-code">sf(k) = P(X &gt; k)</code>, nên P(X &ge; 16) = P(X &gt; 15) = <code class="inline-code">X.sf(15)</code>.'
  },
  {
    id: 'm32', group: 'late', tag: 'Tuần 10 · Mẫu ôn thi',
    question: 'Trong bài toán tung xu 20 lần được 16 mặt ngửa ở trên, giá trị p một phía mô tả điều gì?',
    options: [
      'Xác suất thu được ít nhất 16 mặt ngửa nếu đồng xu thực sự cân đối',
      'Xác suất đồng xu cân đối sau khi đã thấy 16 mặt ngửa',
      'Xác suất có đúng 16 mặt ngửa ở lần lặp thí nghiệm tiếp theo',
      'Xác suất đối thuyết H_A đúng'
    ],
    answer: 0,
    explanation: 'Giá trị p là xác suất quan sát được kết quả ít nhất cực đoan như mẫu hiện tại <strong>trong điều kiện H<sub>0</sub> đúng</strong>, không phải xác suất H<sub>0</sub> đúng.'
  },
  {
    id: 'm33', group: 'late', tag: 'Tuần 11 · Mẫu ôn thi',
    question: 'Kiểm định z một phía tỷ lệ hoàn tất vượt 60% trên 200 người (130 hoàn tất). Biểu thức nào tính đúng thống kê z với <code class="inline-code">p_hat = 130/200</code> và <code class="inline-code">p0 = 0.60</code>?',
    options: [
      '(p_hat - p0) / np.sqrt(p0 * (1 - p0) / 200)',
      '(p_hat - p0) / np.sqrt(p_hat * (1 - p_hat) / 200)',
      '(p0 - p_hat) / np.sqrt(p0 * (1 - p0) / 200)',
      '(p_hat - p0) / (p0 * (1 - p0))'
    ],
    answer: 0,
    explanation: 'Trong kiểm định giả thuyết một tỷ lệ, sai số chuẩn dưới H<sub>0</sub> phải tính theo <strong>p<sub>0</sub></strong> (khác với khoảng tin cậy dùng p&#770;).'
  },
  {
    id: 'm34', group: 'late', tag: 'Tuần 11 · Mẫu ôn thi',
    question: 'Một ngưỡng báo động có <strong>lực kiểm định bằng 92%</strong> đối với lỗi mức vừa. Phát biểu nào diễn giải đúng con số 92%?',
    options: [
      'Trong các ca thực sự bị lỗi mức vừa, xác suất phát hiện (báo động) là 92%',
      '92% mọi lần báo động đều là lỗi thật',
      '92% mọi ca vận hành đều được phân loại đúng',
      'Xác suất báo động giả khi dây chuyền bình thường là 8%'
    ],
    answer: 0,
    explanation: 'Lực kiểm định = 1 &minus; &beta; = P(bác bỏ H<sub>0</sub> | H<sub>A</sub> đúng), tức xác suất phát hiện đúng khi lỗi thực sự tồn tại.'
  },
  {
    id: 'm35', group: 'late', tag: 'Tuần 11 · Mẫu ôn thi',
    question: 'Cho <code class="inline-code">T</code> là thống kê kiểm định t một mẫu (dương) với <code class="inline-code">dfree = n - 1</code>. Lệnh nào tính đúng giá trị p cho đối thuyết <strong>một phía</strong> H<sub>A</sub>: &mu; &gt; &mu;<sub>0</sub>?',
    options: [
      't.sf(T, dfree)',
      '2 * t.sf(T, dfree)',
      't.cdf(T, dfree)',
      'norm.sf(T) / dfree'
    ],
    answer: 0,
    explanation: 'Kiểm định đuôi phải một phía dùng xác suất đuôi phải P(T<sub>df</sub> &gt; T) = <code class="inline-code">t.sf(T, dfree)</code>.'
  },
  {
    id: 'm36', group: 'late', tag: 'Tuần 12 · Mẫu ôn thi',
    question: 'Cho ba mảng <code class="inline-code">Y1</code>, <code class="inline-code">Y0</code> (hai kết quả tiềm năng) và <code class="inline-code">Z</code> (0/1 chỉ nhóm can thiệp). Đoạn mã sau tính đại lượng nhân quả nào?<pre class="code-block">tau = Y1 - Y0\nprint(tau[Z == 1].mean())</pre>',
    options: [
      'ATT (tác động trung bình trên nhóm nhận can thiệp)',
      'ATE (tác động trung bình trên toàn tổng thể)',
      'ATC (tác động trung bình trên nhóm đối chứng)',
      'Chênh lệch trung bình điểm quan sát giữa hai nhóm'
    ],
    answer: 0,
    explanation: '<code class="inline-code">tau = Y1 - Y0</code> là tác động cá thể; lọc <code class="inline-code">Z == 1</code> rồi lấy trung bình chính là <strong>ATT</strong>.'
  },
  {
    id: 'm37', group: 'late', tag: 'Tuần 12 · Mẫu ôn thi',
    question: 'Nếu tác động nhân quả trung bình <strong>ATE dương</strong> (+5 điểm), kết luận nào sau đây vẫn có thể xảy ra?',
    options: [
      'Một số cá thể trong tổng thể vẫn chịu tác động âm',
      'Mọi cá thể đều cải thiện đúng bằng +5 điểm',
      'Chênh lệch quan sát thô luôn đúng bằng ATE',
      'Không có cá thể nào bị giảm điểm'
    ],
    answer: 0,
    explanation: 'ATE chỉ là con số trung bình trên toàn tổng thể. Khi tác động không đồng nhất, vẫn có thể có cá thể chịu tác động âm dù trung bình dương.'
  },
  {
    id: 'm38', group: 'late', tag: 'Tuần 12 · Mẫu ôn thi',
    question: 'Trong nghiên cứu giáo dục, <em>"tài liệu của nhóm phương pháp mới được sinh viên chia sẻ sang nhóm phương pháp cũ"</em> đe dọa trực tiếp giả định nhân quả nào?',
    options: [
      'SUTVA (giả định xử lý ổn định / không giao thoa)',
      'Positivity (chồng lấn)',
      'Tính chuẩn của phần dư',
      'Luật số lớn'
    ],
    answer: 0,
    explanation: 'Việc chia sẻ tài liệu làm kết quả của nhóm cũ bị ảnh hưởng bởi can thiệp của nhóm mới → vi phạm <strong>không giao thoa (SUTVA)</strong>.'
  },
  {
    id: 'm39', group: 'late', tag: 'Tuần 13 · Mẫu ôn thi',
    question: 'Thiết kế A: tuyển 8 lớp tự nguyện, sau đó bốc thăm 4 lớp dùng cách mới và 4 lớp dùng cách cũ (mỗi lớp 30 sinh viên). Lệnh <code class="inline-code">df["ma_lop"].nunique()</code> đếm đại lượng gì?',
    options: [
      'Số đơn vị phân bổ (đơn vị thí nghiệm), bằng 8',
      'Số sinh viên quan sát, bằng 240',
      'Số phương pháp dạy, bằng 2',
      'Số sinh viên trung bình mỗi lớp, bằng 30'
    ],
    answer: 0,
    explanation: 'Can thiệp được gán ở cấp <strong>lớp</strong> (ngẫu nhiên hóa theo cụm), nên số đơn vị phân bổ là 8 lớp, không phải 240 sinh viên.'
  },
  {
    id: 'm40', group: 'late', tag: 'Tuần 13 · Mẫu ôn thi',
    question: 'Trong nghiên cứu bệnh–chứng, <code class="inline-code">case = [24, 16]</code> và <code class="inline-code">ctrl = [24, 56]</code> (mỗi danh sách theo thứ tự: đã phơi nhiễm, chưa phơi nhiễm). Lệnh nào tính đúng tỷ số chênh <strong>OR</strong> của phơi nhiễm ở ca bệnh so với người chứng?',
    options: [
      '(case[0] * ctrl[1]) / (case[1] * ctrl[0])',
      '(case[1] * ctrl[0]) / (case[0] * ctrl[1])',
      '(24 / 40) / (24 / 80)',
      '(24 + 24) / (16 + 56)'
    ],
    answer: 0,
    explanation: 'Odds phơi nhiễm ở ca bệnh là a/c = case[0]/case[1]; ở chứng là b/d = ctrl[0]/ctrl[1]. Do đó OR = (a/c)/(b/d) = ad/(bc) = <code class="inline-code">(case[0]*ctrl[1])/(case[1]*ctrl[0])</code>.'
  },
  {
    id: 'm41', group: 'late', tag: 'Tuần 14 · Mẫu ôn thi',
    question: 'Cho <code class="inline-code">y</code> là mảng giá trị thật và <code class="inline-code">pred</code> là mảng giá trị dự đoán. Biểu thức sau tính đại lượng nào?<pre class="code-block">1 - ((y - pred)**2).sum() / ((y - y.mean())**2).sum()</pre>',
    options: [
      'Hệ số xác định R^2 so với dự đoán hằng bằng trung bình của y',
      'Sai số chuẩn phần dư RSE',
      'Tỷ lệ điểm dự đoán chính xác tuyệt đối',
      'Hệ số tương quan Pearson r giữa y và pred'
    ],
    answer: 0,
    explanation: 'Tử số là RSS = &sum;(y &minus; y&#770;)<sup>2</sup>, mẫu số là TSS = &sum;(y &minus; y&#772;)<sup>2</sup>, nên 1 &minus; RSS/TSS chính là <strong>R<sup>2</sup></strong>.'
  },
  {
    id: 'm42', group: 'late', tag: 'Tuần 14 · Mẫu ôn thi',
    question: 'Hai mô hình hồi quy tuyến tính đơn trên hai bộ dữ liệu khác nhau có <strong>cùng R<sup>2</sup> = 0,80</strong>. Điều này có bảo đảm hai mô hình có cùng sai số chuẩn phần dư (RSE) không?',
    options: [
      'Không, vì R^2 đo tỷ phần biến thiên, còn RSE phụ thuộc quy mô sai số (RSS) và bậc tự do (n - 2)',
      'Có, vì cả hai đều là hồi quy tuyến tính đơn',
      'Có, nếu hai biến kết quả dùng cùng đơn vị đo',
      'Có, miễn là hai mẫu có cùng trung bình'
    ],
    answer: 0,
    explanation: 'R<sup>2</sup> = 1 &minus; RSS/TSS là tỷ số không đơn vị; còn RSE = &radic;(RSS/(n&minus;2)) phụ thuộc vào độ lớn tuyệt đối của RSS và cỡ mẫu n.'
  },
  {
    id: 'm43', group: 'late', tag: 'Tuần 15 · Mẫu ôn thi',
    question: 'Cho mảng bậc đa thức và RMSE ngoài mẫu như sau:<pre class="code-block">bac = np.array([1, 2, 4, 8, 12])\nloi = np.array([0.84, 0.47, 0.25, 1.90, 9.70])\nprint(bac[loi.argmin()])</pre>Đoạn mã in ra giá trị nào?',
    options: [
      '4',
      '0.25',
      '12',
      '2'
    ],
    answer: 0,
    explanation: '<code class="inline-code">loi.argmin()</code> trả về chỉ số của phần tử nhỏ nhất trong <code class="inline-code">loi</code> (chỉ số 2 ứng với 0,25), từ đó <code class="inline-code">bac[2]</code> in ra bậc đa thức tối ưu là <strong>4</strong>.'
  },
  {
    id: 'm44', group: 'late', tag: 'Tuần 15 · Mẫu ôn thi',
    question: 'Mô hình hồi quy logistic cho log-odds bằng &minus;4 + 0,08x. Hệ số <strong>0,08</strong> được diễn giải đúng như thế nào?',
    options: [
      'Mỗi khi x tăng 1 đơn vị, log-odds tăng 0,08 và odds được nhân với exp(0,08)',
      'Mỗi khi x tăng 1 đơn vị, xác suất tăng thêm đúng 8 điểm phần trăm',
      'Mỗi khi x tăng 1 đơn vị, odds tăng thêm đúng 0,08',
      'Mỗi khi x tăng 1 đơn vị, xác suất được nhân với 0,08'
    ],
    answer: 0,
    explanation: 'Trong hồi quy logistic, tổ hợp tuyến tính là log(odds), nên tăng x thêm 1 làm log-odds cộng thêm b<sub>1</sub> = 0,08 và odds nhân với e<sup>0,08</sup>.'
  },
  {
    id: 'm45', group: 'late', tag: 'Tuần 15 · Mẫu ôn thi',
    question: 'Cho <code class="inline-code">p</code> là mảng xác suất dự đoán và <code class="inline-code">y</code> là mảng nhãn thật (0/1). Đoạn mã sau tính đại lượng nào?<pre class="code-block">nhan = (p >= 0.4)\nprint(((nhan == 1) &amp; (y == 0)).sum())</pre>',
    options: [
      'Số dương tính giả (FP)',
      'Số âm tính giả (FN)',
      'Số dương tính thật (TP)',
      'Tỷ lệ phân loại sai'
    ],
    answer: 0,
    explanation: '<code class="inline-code">nhan == 1</code> là dự đoán lớp 1 nhưng thực tế <code class="inline-code">y == 0</code>, chính là định nghĩa của <strong>Dương tính giả (False Positive — FP)</strong>.'
  },

  // --- BỔ SUNG TỪ ĐỀ GIỚI HẠN ÔN THI & NOTEBOOK TUẦN 5-7 ---
  // Tuần 1 - 8 (group: 'early')
  {
    id: 'm46', group: 'early', tag: 'Tuần 1 · Mẫu 1.1',
    question: 'Đo thời gian phản xạ của 40 người: mỗi người có 5 lượt ở 20 °C, 5 lượt ở 24 °C và 4 lượt ở 28 °C. Bảng <code class="inline-code">df</code> có một hàng cho mỗi lượt đo thực có và 5 cột. Kết quả của <code class="inline-code">df.shape</code> là gì?',
    options: [
      '(560, 5)',
      '(600, 5)',
      '(120, 5)',
      '(40, 5)'
    ],
    answer: 0,
    explanation: 'Mỗi người có 5 + 5 + 4 = 14 lượt đo thực tế. Với 40 người, số hàng là 40 &times; 14 = <strong>560</strong> và có 5 cột nên <code class="inline-code">df.shape</code> là <code class="inline-code">(560, 5)</code>.'
  },
  {
    id: 'm47', group: 'early', tag: 'Tuần 1 · Mẫu 1.2',
    question: 'Trong bảng bốn người dùng có cột mã người dùng (101, 102, 103, 104) được lưu bằng kiểu số nguyên. Kết quả của <code class="inline-code">df.dtypes</code> cho biết điều gì?',
    options: [
      'Kiểu lưu trữ của từng cột; vai trò thống kê của mã cần suy từ mô tả biến',
      'Trung bình số học của cột mã là đặc trưng có nghĩa của người dùng',
      'Mã người dùng tự động là biến phân loại thứ bậc',
      'Số giá trị phân biệt trong mỗi cột'
    ],
    answer: 0,
    explanation: '<code class="inline-code">df.dtypes</code> chỉ hiển thị kiểu dữ liệu máy tính (ví dụ <code class="inline-code">int64</code>, <code class="inline-code">object</code>). Mã người dùng vẫn là biến định danh danh nghĩa.'
  },
  {
    id: 'm48', group: 'early', tag: 'Tuần 2 · Mẫu 2.1',
    question: 'Bảng <code class="inline-code">t</code> có hai hàng (A, B) là chương trình học bổng và hai cột (được, không được) đếm số hồ sơ. Biểu thức sau tính tỷ lệ nào?<pre class="code-block">t.loc["A", "được"] / t["được"].sum()</pre>',
    options: [
      'Tỷ lệ thuộc chương trình A trong số các hồ sơ được học bổng',
      'Tỷ lệ được học bổng trong chương trình A',
      'Tỷ lệ thuộc chương trình A trong toàn bộ hồ sơ của khoa',
      'Tỷ lệ chung được học bổng của cả khoa'
    ],
    answer: 0,
    explanation: 'Mẫu số <code class="inline-code">t["được"].sum()</code> là tổng cột "được", tức cố định nhóm hồ sơ được học bổng, nên đây là P(A | được).'
  },
  {
    id: 'm49', group: 'early', tag: 'Tuần 2 · Mẫu 2.2',
    question: 'Bảng dạng dài <code class="inline-code">df</code> ghi 10 lần đo nhiệt độ của hai máy A và B (mỗi máy 5 lần). Lệnh sau tính đại lượng nào?<pre class="code-block">df.groupby("may")["nhiet_do"].var(ddof=1)</pre>',
    options: [
      'Phương sai mẫu với mẫu số 4 riêng cho từng máy',
      'Phương sai tổng thể với mẫu số 5 riêng cho từng máy',
      'Độ lệch chuẩn mẫu theo từng máy',
      'Phương sai của hai giá trị trung bình máy'
    ],
    answer: 0,
    explanation: '<code class="inline-code">.var(ddof=1)</code> chia tổng bình phương độ lệch cho n &minus; 1 = 5 &minus; 1 = <strong>4</strong> trong từng nhóm máy.'
  },
  {
    id: 'm50', group: 'early', tag: 'Tuần 2 · Mẫu 2.3',
    question: 'Cho mảng đã sắp xếp <code class="inline-code">x = [4, 5, 5, 6, 6, 7, 7, 8, 8, 9]</code>. Đoạn mã sau in ra hai số xấp xỉ <code class="inline-code">0.0</code> và <code class="inline-code">2.1</code>:<pre class="code-block">y = x.copy()\ny[-1] = 30\nprint(np.median(y) - np.median(x), y.mean() - x.mean())</pre>Hai số đó biểu thị điều gì?',
    options: [
      'Hiệu trung vị và hiệu trung bình (sau trừ trước), lần lượt là 0 và xấp xỉ 2,1 giây',
      'Hiệu trung vị và hiệu tổng (sau trừ trước), lần lượt là 0 và 21 giây',
      'Hiệu trung bình và hiệu trung vị (sau trừ trước), lần lượt là 2,1 và 0 giây',
      'Hiệu khoảng biến thiên và hiệu IQR (sau trừ trước)'
    ],
    answer: 0,
    explanation: 'Trung vị không đổi (6,5 &minus; 6,5 = 0), còn trung bình tăng thêm (30 &minus; 9)/10 = <strong>2,1 giây</strong>.'
  },
  {
    id: 'm51', group: 'early', tag: 'Tuần 3 · Mẫu 3.2',
    question: 'Bảng <code class="inline-code">df</code> gồm 6 cá thể chim thuộc 3 loài (mỗi loài 2 cá thể) với các cột <code class="inline-code">loai</code>, <code class="inline-code">canh</code>, <code class="inline-code">khoi_luong</code>. Kết quả của lệnh sau có bao nhiêu hàng và biểu thị gì?<pre class="code-block">df.groupby("loai")[["canh", "khoi_luong"]].mean()</pre>',
    options: [
      '3 hàng, mỗi hàng chứa tọa độ trung bình (cánh, khối lượng) của một loài',
      '6 hàng, mỗi hàng là một cá thể chim',
      '3 hàng, mỗi hàng là độ lệch chuẩn trong loài',
      '2 hàng, mỗi hàng tương ứng một biến đo'
    ],
    answer: 0,
    explanation: 'Gom nhóm theo 3 giá trị <code class="inline-code">loai</code> và lấy trung bình 2 cột tạo bảng 3 hàng &times; 2 cột chứa tọa độ trung bình từng loài.'
  },
  {
    id: 'm52', group: 'early', tag: 'Tuần 3 · Mẫu 3.3',
    question: 'Bảng <code class="inline-code">df</code> có một hàng mỗi giao dịch, cột <code class="inline-code">gian_lan</code> bằng 1 nếu gian lận và 0 nếu hợp lệ. Với <code class="inline-code">g = ["vung", "thiet_bi"]</code>, lệnh nào tính đúng tỷ lệ gian lận theo từng vùng và thiết bị?',
    options: [
      'df.groupby(g)["gian_lan"].mean()',
      'df[df.gian_lan == 1].groupby(g)["gian_lan"].mean()',
      'df.groupby(g)["gian_lan"].sum()',
      'df.groupby(g).size()'
    ],
    answer: 0,
    explanation: 'Vì <code class="inline-code">gian_lan</code> được mã hóa 0/1, trung bình cộng trên toàn bộ giao dịch của từng cặp <code class="inline-code">(vung, thiet_bi)</code> chính là tỷ lệ gian lận.'
  },
  {
    id: 'm53', group: 'early', tag: 'Tuần 4 · Mẫu 4.1',
    question: 'Cho hai mảng NumPy <code class="inline-code">x</code> và <code class="inline-code">y</code> (<code class="inline-code">x</code> không hằng). Đặt <code class="inline-code">u = x - x.mean()</code> và <code class="inline-code">v = y - y.mean()</code>. Biểu thức nào tính đúng hệ số góc hồi quy OLS của <code class="inline-code">y</code> theo <code class="inline-code">x</code> (có hệ số chặn)?',
    options: [
      '(u * v).sum() / (u * u).sum()',
      '(u * v).sum() / (v * v).sum()',
      'u.mean() * v.mean()',
      '(v * v).sum() / (u * u).sum()'
    ],
    answer: 0,
    explanation: 'Hệ số góc hồi quy OLS là b<sub>1</sub> = S<sub>xy</sub> / S<sub>xx</sub> = &sum;(x<sub>i</sub> &minus; x&#772;)(y<sub>i</sub> &minus; y&#772;) / &sum;(x<sub>i</sub> &minus; x&#772;)<sup>2</sup>.'
  },
  {
    id: 'm54', group: 'early', tag: 'Tuần 4 · Mẫu 4.2',
    question: 'Mô hình hồi quy sách <code class="inline-code">y_hat = a + b*x + c*D</code> (<code class="inline-code">D = 1</code> cho bìa cứng, <code class="inline-code">D = 0</code> cho bìa mềm) khớp bằng OLS. Đoạn mã sau kiểm tra tính chất nào?<pre class="code-block">e = y - (a + b*x + c*D)\nprint((D * e).sum())</pre>',
    options: [
      'Tổng phần dư của các cuốn sách bìa cứng bằng 0',
      'Mọi cuốn sách bìa mềm đều có phần dư bằng 0',
      'Tổng bình phương phần dư của cả mẫu bằng 0',
      'Hai nhóm bìa cứng và bìa mềm có cùng trung bình khối lượng'
    ],
    answer: 0,
    explanation: 'Điều kiện chuẩn OLS theo hệ số <code class="inline-code">c</code> là &sum;D<sub>i</sub>e<sub>i</sub> = 0. Vì <code class="inline-code">D = 1</code> chỉ cho bìa cứng, tổng này là tổng phần dư trên nhóm bìa cứng.'
  },
  {
    id: 'm55', group: 'early', tag: 'Tuần 5 · Mẫu 5.1',
    question: 'Trong 100 mối hàn, người A đánh dấu 20, người B đánh dấu 30 và cả hai cùng đánh dấu 6. Với hai mảng Boolean <code class="inline-code">A</code>, <code class="inline-code">B</code> dài 100, lệnh <code class="inline-code">print((A &amp; B).mean())</code> in ra giá trị nào?',
    options: [
      '6/100 (tức 0,06)',
      '44/100',
      '6/30',
      '6/20'
    ],
    answer: 0,
    explanation: '<code class="inline-code">A &amp; B</code> bằng <code class="inline-code">True</code> tại đúng 6 mối hàn cả hai cùng đánh dấu; lấy <code class="inline-code">.mean()</code> chia cho tổng 100 mối hàn nên bằng 6/100.'
  },
  {
    id: 'm56', group: 'early', tag: 'Tuần 5 · Mẫu 5.2',
    question: 'Một hộp có 15 viên bi được đánh mã từ 0 đến 14 (<code class="inline-code">hop = np.arange(15)</code>). Lệnh NumPy nào mô phỏng đúng phép rút hai bi liên tiếp <strong>không hoàn lại</strong>?',
    options: [
      'rng.choice(hop, 2, replace=False)',
      'rng.choice(hop, 2, replace=True)',
      'rng.choice(hop, 1, replace=False)',
      'rng.choice([0, 1], 2, replace=True)'
    ],
    answer: 0,
    explanation: 'Rút 2 phần tử không lặp lại từ mảng 15 phần tử dùng <code class="inline-code">size=2</code> và <code class="inline-code">replace=False</code>.'
  },
  {
    id: 'm57', group: 'early', tag: 'Tuần 5 · Notebook 5',
    question: 'Trong nghịch lý De Méré, trò 1 gieo 1 xúc xắc 4 lần (thắng nếu có ít nhất một mặt 6), trò 2 gieo 2 xúc xắc 24 lần (thắng nếu có ít nhất một cặp (6, 6)). Xác suất thắng lý thuyết của hai trò lần lượt là gì?',
    options: [
      '1 - (5/6)^4 (khoảng 0,518) và 1 - (35/36)^24 (khoảng 0,491)',
      '4/6 và 24/36 (đều bằng 0,667)',
      'Cả hai đều đúng bằng 0,5',
      '1 - (1/6)^4 và 1 - (1/36)^24'
    ],
    answer: 0,
    explanation: 'Dùng biến cố đối: trò 1 không ra mặt 6 cả 4 lần là (5/6)<sup>4</sup>; trò 2 không ra cặp (6, 6) cả 24 lần là (35/36)<sup>24</sup>.'
  },
  {
    id: 'm58', group: 'early', tag: 'Tuần 6 · Mẫu 6.1',
    question: 'Gieo hai xúc xắc sáu mặt cân đối độc lập. Biểu thức Python sau lưu giá trị nào vào biến <code class="inline-code">F</code>?<pre class="code-block">F = sum(max(i, j) <= 3 for i in range(1, 7) for j in range(1, 7)) / 36</pre>',
    options: [
      '9/36 (tức 1/4)',
      '3/36',
      '5/36',
      '27/36'
    ],
    answer: 0,
    explanation: 'max(i, j) &le; 3 tương đương đồng thời i &isin; {1, 2, 3} và j &isin; {1, 2, 3}, gồm 3 &times; 3 = 9 cặp trên tổng 36 cặp.'
  },
  {
    id: 'm59', group: 'early', tag: 'Tuần 6 · Mẫu 6.2 & NB 6',
    question: 'Một lô có 40 sản phẩm gồm 6 lỗi và 34 tốt. Lệnh <code class="inline-code">hypergeom.pmf(1, 40, 6, 5)</code> trong SciPy tính xác suất nào?',
    options: [
      'Có đúng 1 sản phẩm lỗi khi lấy 5 sản phẩm không hoàn lại',
      'Có ít nhất 1 sản phẩm lỗi khi lấy 5 sản phẩm không hoàn lại',
      'Cả 5 sản phẩm đều lỗi',
      'Có đúng 1 sản phẩm lỗi khi lấy 5 sản phẩm có hoàn lại'
    ],
    answer: 0,
    explanation: 'Trong SciPy, <code class="inline-code">hypergeom.pmf(k, M, n, N)</code> tính P(X = k) với cỡ lô M = 40, số lỗi n = 6, số lượt lấy không hoàn lại N = 5.'
  },
  {
    id: 'm60', group: 'early', tag: 'Tuần 6 · Mẫu 6.3',
    question: 'Số cuộc gọi trong một giờ X tuân theo Poisson(3). Biểu thức sau tính xác suất nào?<pre class="code-block">poisson.pmf(2, 3) / (1 - poisson.cdf(1, 3))</pre>',
    options: [
      'Có đúng 2 cuộc gọi khi biết có ít nhất 2 cuộc gọi',
      'Có đúng 2 cuộc gọi khi biết có ít nhất 1 cuộc gọi',
      'Có đúng 2 cuộc gọi vô điều kiện',
      'Có ít nhất 2 cuộc gọi khi biết có đúng 1 cuộc gọi'
    ],
    answer: 0,
    explanation: 'Mẫu số <code class="inline-code">1 - poisson.cdf(1, 3)</code> = 1 &minus; P(X &le; 1) = P(X &ge; 2), nên thương là P(X = 2 | X &ge; 2).'
  },
  {
    id: 'm61', group: 'early', tag: 'Tuần 7 · Mẫu 7.3',
    question: 'Cho <code class="inline-code">v</code> là phương sai chung của mỗi phép đo và <code class="inline-code">n</code> là số phép đo độc lập cùng phân phối. Biểu thức nào cho cận trên Chebyshev (chặn trên bởi 1) của xác suất trung bình mẫu lệch khỏi kỳ vọng ít nhất <code class="inline-code">h &gt; 0</code>?',
    options: [
      'min(1, v / (n * h**2))',
      'min(1, v / h**2)',
      'min(1, v * h**2 / n)',
      'min(1, v / (n**2 * h**2))'
    ],
    answer: 0,
    explanation: 'Phương sai của trung bình mẫu là Var(M<sub>n</sub>) = v/n, nên theo Chebyshev P(|M<sub>n</sub> &minus; &mu;| &ge; h) &le; v / (n h<sup>2</sup>).'
  },
  {
    id: 'm62', group: 'early', tag: 'Tuần 7 · Mẫu 7.2',
    question: 'Dây chuyền A có thời gian xử lý phân phối đều trên [8, 12]; dây chuyền B có phân phối chuẩn N(10, 1<sup>2</sup>). Lệnh <code class="inline-code">norm.cdf(11, loc=10, scale=1) - norm.cdf(9, loc=10, scale=1)</code> tính xác suất nào?',
    options: [
      'Thời gian xử lý của dây chuyền B nằm trong [9, 11]',
      'Thời gian xử lý của dây chuyền A nằm trong [9, 11]',
      'Thời gian xử lý của dây chuyền B vượt quá 11',
      'Thời gian xử lý của dây chuyền B nhỏ hơn 9'
    ],
    answer: 0,
    explanation: 'Với <code class="inline-code">loc = 10, scale = 1</code>, hiệu CDF tại 11 và 9 là P(9 &le; X<sub>B</sub> &le; 11) của dây chuyền B (xấp xỉ 0,6826).'
  },
  {
    id: 'm63', group: 'early', tag: 'Tuần 7 · Notebook 7',
    question: 'Thời gian chờ giữa hai yêu cầu có phân phối mũ với kỳ vọng E(X) = 2 phút (tốc độ &lambda; = 0,5 mỗi phút). Trong SciPy, lệnh nào tính đúng xác suất chờ lâu hơn 3 phút?',
    options: [
      'stats.expon.sf(3, scale=2)',
      'stats.expon.sf(3, scale=0.5)',
      'stats.expon.cdf(3, scale=2)',
      'stats.expon.pdf(3, scale=2)'
    ],
    answer: 0,
    explanation: 'Trong SciPy, <code class="inline-code">scale = 1/&lambda; = E(X) = 2</code>, và đuôi phải P(X &gt; 3) dùng <code class="inline-code">sf(3, scale=2)</code> = e<sup>&minus;1,5</sup>.'
  },
  {
    id: 'm64', group: 'early', tag: 'Tuần 8 · Mẫu 8.2',
    question: 'Một quần thể có 2% người mắc bệnh. Xét nghiệm dương tính ở 96% người bệnh và 8% người không bệnh. Đoạn mã sau tính đại lượng nào?<pre class="code-block">a = 0.02 * 0.96\nb = 0.98 * 0.08\nprint(b / (a + b))</pre>',
    options: [
      'Tỷ lệ người không mắc bệnh trong số những người nhận kết quả dương tính',
      'Tỷ lệ dương tính trong số những người không mắc bệnh (8%)',
      'Độ nhạy của xét nghiệm (96%)',
      'Tỷ lệ dương tính trên toàn quần thể'
    ],
    answer: 0,
    explanation: '<code class="inline-code">a</code> là P(bệnh &cap; +), <code class="inline-code">b</code> là P(không bệnh &cap; +), nên <code class="inline-code">b/(a+b)</code> = P(không bệnh | +) &approx; 80,3%.'
  },
  {
    id: 'm65', group: 'early', tag: 'Tuần 8 · Mẫu 8.3',
    question: 'Mỗi điện thoại tốt lãi 1 triệu đồng, máy lỗi lỗ 2 triệu đồng (xác suất lỗi 0,1). Lô gồm 100 máy độc lập. Đoạn mã sau xấp xỉ đại lượng nào?<pre class="code-block">K = rng.binomial(100, 0.1, size=10000)\nprint(((100 - 3 * K) < 61).mean())</pre>',
    options: [
      'Xác suất tổng lợi nhuận của một lô 100 máy dưới 61 triệu đồng',
      'Lợi nhuận trung bình của một máy',
      'Xác suất có đúng 61 máy lỗi trong một lô',
      'Số máy lỗi kỳ vọng trong 100 lô'
    ],
    answer: 0,
    explanation: 'Nếu có K máy lỗi thì có 100 &minus; K máy tốt nên tổng lợi nhuận là S = (100 &minus; K)(1) + K(&minus;2) = 100 &minus; 3K. Do đó mã xấp xỉ P(S &lt; 61).'
  },

  // Tuần 9 - 15 (group: 'late')
  {
    id: 'm66', group: 'late', tag: 'Tuần 9 · Mẫu 9.1',
    question: 'Từ bảng tần số khối lượng chuột (<code class="inline-code">w</code>) và số con (<code class="inline-code">f</code>), người ta khôi phục mảng mẫu bằng <code class="inline-code">x = np.repeat(w, f)</code>. Biểu thức nào tính đúng sai số chuẩn ước lượng của trung bình mẫu?',
    options: [
      'x.std(ddof=1) / np.sqrt(x.size)',
      'x.std(ddof=0) / x.size',
      'w.std(ddof=1) / np.sqrt(w.size)',
      'x.var(ddof=1) / x.size'
    ],
    answer: 0,
    explanation: 'Sai số chuẩn của trung bình mẫu là SE = s / &radic;n, với s tính trên toàn bộ dữ liệu đã lặp <code class="inline-code">x</code> dùng <code class="inline-code">ddof=1</code> và cỡ mẫu <code class="inline-code">x.size</code>.'
  },
  {
    id: 'm67', group: 'late', tag: 'Tuần 9 · Mẫu 9.2',
    question: 'Một khảo sát có 500 người trả lời nhưng thực tế là họ tự nguyện tham gia thay vì được chọn ngẫu nhiên đơn. Vấn đề chính nào xảy ra với khoảng tin cậy 95% lập bằng công thức chuẩn?',
    options: [
      'Công thức biên sai số không lượng hóa được sai lệch tự chọn',
      'Tỷ lệ mẫu không còn tính được nữa',
      'Tỷ lệ mẫu chắc chắn bị phóng đại lên gần 100%',
      'Chỉ cần đổi giá trị tới hạn z từ 1,96 lên 2,576 là khắc phục được'
    ],
    answer: 0,
    explanation: 'Biên sai số chỉ phản ánh dao động lấy mẫu ngẫu nhiên; sai lệch tự chọn là sai lệch hệ thống không thể sửa bằng công thức SE.'
  },
  {
    id: 'm68', group: 'late', tag: 'Tuần 10 · Mẫu 10.2',
    question: 'Dữ liệu gồm 8 lượt đo thu từ 4 máy độc lập (mỗi máy 2 lượt đo có thể phụ thuộc nhau). Nếu mục tiêu suy rộng qua các máy, mỗi mẫu bootstrap nên lấy thế nào?',
    options: [
      'Rút 4 máy có hoàn lại; mỗi lần chọn giữ nguyên cả 2 lượt đo của máy đó',
      'Rút 8 lượt đo có hoàn lại như 8 quan sát độc lập',
      'Rút 4 máy không hoàn lại; giữ nguyên cả 2 lượt đo của mỗi máy',
      'Rút 4 lượt đo có hoàn lại; bỏ lượt còn lại ở mỗi máy'
    ],
    answer: 0,
    explanation: 'Để bảo toàn sự phụ thuộc giữa 2 lượt đo trên cùng máy, cần thực hiện bootstrap theo cụm (cluster bootstrap) ở cấp máy.'
  },
  {
    id: 'm69', group: 'late', tag: 'Tuần 10 · Mẫu 10.2',
    question: 'Cho mảng <code class="inline-code">med</code> lưu các trung vị bootstrap (giây). Lệnh <code class="inline-code">np.quantile(med, [0.025, 0.975])</code> trả về đại lượng gì?',
    options: [
      'Hai phân vị 2,5% và 97,5% của các trung vị bootstrap (hai đầu mút khoảng tin cậy phân vị 95% khi B lớn)',
      'Khoảng tin cậy phân vị cho trung bình tổng thể',
      'Hai phân vị của các quan sát gốc ban đầu',
      'Sai số chuẩn ước lượng của trung vị'
    ],
    answer: 0,
    explanation: 'Hai phân vị 0,025 và 0,975 cắt bỏ 2,5% ở mỗi đuôi phân phối bootstrap của trung vị để tạo khoảng tin cậy phân vị 95%.'
  },
  {
    id: 'm70', group: 'late', tag: 'Tuần 11 · Mẫu 11.2',
    question: 'Trong kiểm định một phía H<sub>0</sub>: p = 0,60 với H<sub>A</sub>: p &gt; 0,60, nếu không bác bỏ được H<sub>0</sub> ở mức ý nghĩa 5% thì kết luận nào phù hợp nhất?',
    options: [
      'Bằng chứng chưa đủ để kết luận tỷ lệ vượt 60%',
      'Tỷ lệ thật chắc chắn nhỏ hơn 60%',
      'Tỷ lệ thật chắc chắn đúng bằng 60%',
      'Xác suất H_0 đúng là 95%'
    ],
    answer: 0,
    explanation: 'Không bác bỏ H<sub>0</sub> không chứng minh H<sub>0</sub> đúng mà chỉ cho thấy dữ liệu hiện tại chưa đủ bằng chứng ủng hộ H<sub>A</sub>.'
  },
  {
    id: 'm71', group: 'late', tag: 'Tuần 11 · Mẫu 11.3',
    question: 'Trong 1.000 ca (900 bình thường, 100 lỗi mức vừa), xét hai ngưỡng báo động A và B. Đoạn mã sau in ra đại lượng gì?<pre class="code-block">fp = 900 * np.array([0.05, 0.10])\nfn = 100 * (1 - np.array([0.80, 0.92]))\nprint(fp + 10 * fn)</pre>',
    options: [
      'Tổn thất kỳ vọng cho từng ngưỡng (A = 245, B = 170) khi bỏ sót tốn 10 và báo giả tốn 1',
      'Lực kiểm định theo từng ngưỡng',
      'Tổng số ca thực sự có lỗi',
      'Tỷ lệ báo động giả của từng ngưỡng'
    ],
    answer: 0,
    explanation: '<code class="inline-code">fp</code> = [45, 90], <code class="inline-code">fn</code> = [20, 8], nên <code class="inline-code">fp + 10*fn</code> = [245, 170].'
  },
  {
    id: 'm72', group: 'late', tag: 'Tuần 12 · Mẫu 12.2',
    question: 'Cho bảng 5 sinh viên chưa rõ cơ chế phân bổ:<pre class="code-block">df = pd.DataFrame({\n  "nam_hoc": [1, 1, 2, 2, 2],\n  "phuong_phap": ["mới", "mới", "mới", "cũ", "cũ"]\n})\npd.crosstab(df["nam_hoc"], df["phuong_phap"])</pre>Kết luận nào đúng về năm nhất?',
    options: [
      'Không quan sát thấy phương pháp cũ trong tầng này; cần biết thêm cơ chế phân bổ để kết luận về chồng lấn trong tổng thể',
      'Đã chứng minh giả định SUTVA đúng',
      'Đã chứng minh có biến nhiễu ẩn',
      'Mọi cơ chế phân bổ đều chắc chắn vi phạm positivity'
    ],
    answer: 0,
    explanation: 'Mẫu năm nhất chỉ có 2 người nên việc thiếu nhóm "cũ" có thể do ngẫu nhiên hoặc do quy định bắt buộc; phải xem cơ chế phân bổ mới kết luận được.'
  },
  {
    id: 'm73', group: 'late', tag: 'Tuần 12 · Mẫu 12.3',
    question: 'Có 80 sinh viên với mã <code class="inline-code">ids = np.arange(80)</code>. Lệnh nào gán ngẫu nhiên đúng 40 sinh viên khác nhau vào nhóm dùng phương pháp mới?',
    options: [
      'rng.choice(ids, size=40, replace=False)',
      'rng.choice(ids, size=40, replace=True)',
      'rng.choice(ids, size=80, replace=False)',
      'ids[:40]'
    ],
    answer: 0,
    explanation: 'Bốc thăm 40 mã duy nhất trong 80 mã dùng <code class="inline-code">size=40</code> và <code class="inline-code">replace=False</code>.'
  },
  {
    id: 'm74', group: 'late', tag: 'Tuần 13 · Mẫu 13.2',
    question: 'Mỗi hàng của <code class="inline-code">df</code> là một cặp (nhóm tuổi, điều trị), với <code class="inline-code">v</code> là số ca khỏi và <code class="inline-code">n</code> là số người. Với <code class="inline-code">g = df.groupby("dieu_tri")</code>, biểu thức nào tính đúng tỷ lệ khỏi thô theo nhóm điều trị?',
    options: [
      'g["v"].sum() / g["n"].sum()',
      'g["n"].sum() / g["v"].sum()',
      'g["v"].mean()',
      '(df.v / df.n).mean()'
    ],
    answer: 0,
    explanation: 'Tỷ lệ thô phải cộng tổng số ca khỏi chia cho tổng số người của nhóm điều trị, không được lấy trung bình cộng trực tiếp của tỷ lệ các tầng.'
  },
  {
    id: 'm75', group: 'late', tag: 'Tuần 13 · Mẫu 13.3',
    question: 'Thí nghiệm phân khối có 4 lớp ở khối điểm cao và 6 lớp ở khối điểm thấp (sĩ số mỗi lớp bằng 30). Cho <code class="inline-code">a, b</code> là chênh lệch mới trừ cũ ở khối cao và thấp. Lệnh <code class="inline-code">np.average([a, b], weights=[4, 6])</code> nhắm đến quần thể nào?',
    options: [
      'Mười lớp tham gia với sĩ số bằng nhau',
      'Riêng bốn lớp thuộc khối điểm cao',
      'Quần thể mới có 70% học sinh khối cao',
      'Quần thể có hai khối trọng số bằng nhau 50/50'
    ],
    answer: 0,
    explanation: 'Trọng số [4, 6] tỷ lệ đúng với số lớp (và số sinh viên vì sĩ số đều là 30) của 10 lớp tham gia.'
  },
  {
    id: 'm76', group: 'late', tag: 'Tuần 13 · Mẫu 13.4',
    question: 'Trong thí nghiệm A/B gồm giao diện A (90/1200 hoàn tất) và giao diện B (126/1200 hoàn tất), đoạn mã sau in ra giá trị nào?<pre class="code-block">k = np.array([90, 126])\nn = np.array([1200, 1200])\nprint(100 * np.diff(k / n)[0])</pre>',
    options: [
      'Chênh lệch tỷ lệ hoàn tất B trừ A bằng 3 điểm phần trăm',
      'Tỷ lệ hoàn tất gộp bằng 3%',
      'Giá trị p bằng 0,03',
      'Mức tăng tương đối bằng 3%'
    ],
    answer: 0,
    explanation: 'k/n = [0,075; 0,105], <code class="inline-code">np.diff(k/n)[0]</code> = 0,105 &minus; 0,075 = 0,03. Nhân 100 cho chênh lệch tuyệt đối là <strong>3 điểm phần trăm</strong> (mức tăng tương đối thực tế là 40%).'
  },
  {
    id: 'm77', group: 'late', tag: 'Tuần 14 · Mẫu 14.1',
    question: 'Bảng <code class="inline-code">df</code> chứa dữ liệu tần số gồm 4 hàng với cột điểm <code class="inline-code">x</code>, lương <code class="inline-code">y</code> và số người <code class="inline-code">f</code> (chỉ số hàng duy nhất). Sau khi đặt <code class="inline-code">idx = df.index.repeat(df["f"])</code>, lệnh nào khôi phục đúng dữ liệu cá nhân để tính hệ số tương quan Pearson r?',
    options: [
      'df.loc[idx, ["x", "y"]].corr()',
      'df[["x", "y"]].corr()',
      'df[["x", "f"]].corr()',
      'df.drop_duplicates()[["x", "y"]].corr()'
    ],
    answer: 0,
    explanation: 'Lặp lại chỉ số hàng theo tần số <code class="inline-code">f</code> qua <code class="inline-code">df.loc[idx, ["x", "y"]]</code> khôi phục đủ số người trước khi tính tương quan.'
  },
  {
    id: 'm78', group: 'late', tag: 'Tuần 14 · Mẫu 14.3',
    question: 'Cho hai mảng <code class="inline-code">n = np.array([32, 12])</code>, <code class="inline-code">rss = np.array([120, 90])</code> và <code class="inline-code">nu = n - 2</code> của hai mô hình hồi quy tuyến tính đơn có hệ số chặn. Biểu thức nào tính đúng RSE theo thứ tự A, B?',
    options: [
      'np.sqrt(rss / nu)',
      'np.sqrt(rss / n)',
      'rss / nu',
      '1 - rss / nu'
    ],
    answer: 0,
    explanation: 'RSE = &radic;(RSS / (n &minus; 2)) = &radic;(RSS / &nu;), cho kết quả [2, 3] giây.'
  },
  {
    id: 'm79', group: 'late', tag: 'Tuần 15 · Mẫu 15.2',
    question: 'Trong hồi quy logistic, với log-odds <code class="inline-code">eta = -4 + 0.08 * x</code>, biểu thức NumPy nào tính đúng xác suất dự đoán hoàn tất tác vụ?',
    options: [
      '1 / (1 + np.exp(-eta))',
      '1 / (1 + np.exp(eta))',
      'np.log(eta)',
      'np.exp(eta)'
    ],
    answer: 0,
    explanation: 'Hàm logistic (sigmoid) ánh xạ log-odds &eta; sang xác suất là p = e<sup>&eta;</sup> / (1 + e<sup>&eta;</sup>) = 1 / (1 + e<sup>&minus;&eta;</sup>).'
  },
  {
    id: 'm80', group: 'late', tag: 'Tuần 15 · Mẫu 15.3',
    question: 'Trên cùng một tập dữ liệu, khi hạ ngưỡng phân loại gán nhãn lớp 1 (ví dụ từ 0,5 xuống 0,4 rồi 0,3), điều nào sau đây <strong>luôn đúng</strong>?',
    options: [
      'Số giao dịch được gán nhãn lớp 1 không giảm',
      'Precision luôn tăng',
      'Tổng tổn thất luôn giảm',
      'Số dương tính giả (FP) luôn giảm'
    ],
    answer: 0,
    explanation: 'Hạ ngưỡng chỉ mở rộng tập {p<sub>i</sub> &ge; ngưỡng} nên số dự đoán lớp 1 chỉ có thể giữ nguyên hoặc tăng; Precision và tổn thất còn phụ thuộc các ca chuyển đổi.'
  },

  // --- BỔ SUNG ĐỦ ĐỀ GIỮA KỲ LỚP 19 (HK I 2026-2027) ---
  {
    id: 'm81', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Xét đoạn mã:<pre class="code-block">rng = np.random.default_rng(2026)\ngieo = rng.integers(1, 7, size=(100_000, 4))\nthang = (gieo == 6).any(axis=1)\nprint(thang.mean())</pre>Mỗi hàng của <code class="inline-code">gieo</code> là 4 lần gieo một xúc xắc; <code class="inline-code">.any(axis=1)</code> cho <code class="inline-code">True</code> nếu hàng có ít nhất một mặt 6. Giá trị in ra gần nhất với số nào?',
    options: ['&approx; 0,518', '&approx; 0,167', '&approx; 0,667', '&approx; 0,482'],
    answer: 0,
    explanation: 'Theo biến cố đối: P(có ít nhất một mặt 6 trong 4 lần) = 1 &minus; (5/6)<sup>4</sup> &approx; <strong>0,518</strong>.'
  },
  {
    id: 'm82', group: 'early', tag: 'Tuần 4 · Đề GK',
    question: 'Một sinh viên chạy <code class="inline-code">m2 = smf.ols("flipper_length_mm ~ bill_length_mm + species", data=penguins).fit()</code> và nhận được:<pre class="code-block">Intercept           147.951\nspecies[T.Chinstrap] -5.004\nspecies[T.Gentoo]    17.799\nbill_length_mm        1.083</pre>Dự đoán chiều dài cánh bơi của một cá thể <strong>Gentoo</strong> có <code class="inline-code">bill_length_mm = 43</code> là bao nhiêu?',
    options: ['&approx; 212,3 mm', '&approx; 194,5 mm', '&approx; 165,8 mm', '&approx; 189,5 mm'],
    answer: 0,
    explanation: 'Thay I(Gentoo) = 1, I(Chinstrap) = 0, bill_length_mm = 43: 147,951 + 17,799 + 1,083 &times; 43 = <strong>212,319 &approx; 212,3 mm</strong>.'
  },
  {
    id: 'm83', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Tỷ lệ đơn hàng tại một quầy cà phê (mỗi đơn một cốc):<table class="data-table"><tr><th>Loại</th><th>Nhỏ</th><th>Vừa</th><th>Lớn</th></tr><tr><td>Thông thường</td><td>14%</td><td>20%</td><td>26%</td></tr><tr><td>Khử caffeine</td><td>20%</td><td>10%</td><td>10%</td></tr></table>Chọn ngẫu nhiên một đơn hàng. Gọi N là "cốc nhỏ", D là "khử caffeine". Tính P(D | N).',
    options: ['&approx; 0,588', '0,2', '0,5', '0,34'],
    answer: 0,
    explanation: 'P(N) = 14% + 20% = 34%, P(D &cap; N) = 20% &rArr; P(D | N) = 20 / 34 &approx; <strong>0,588</strong>.'
  },
  {
    id: 'm84', group: 'early', tag: 'Tuần 7 · Đề GK',
    question: 'An mời hai người bạn; mỗi người độc lập tung đồng xu cân đối để quyết định có đến không. Chiếc bánh được chia đều cho An và những người có mặt. Gọi N là số bạn đến và X = 1/(N + 1) là phần bánh của An. Phát biểu nào đúng?',
    options: [
      'E(X) = 7/12, khác với 1/E(N + 1) = 1/2',
      'E(X) = 1/3 vì trung bình có ba người',
      'E(X) = 1/2 = 1/E(N + 1)',
      'E(X) = 11/18'
    ],
    answer: 0,
    explanation: 'N nhận 0, 1, 2 với xác suất 1/4, 1/2, 1/4. Do đó E(X) = (1/4)(1) + (1/2)(1/2) + (1/4)(1/3) = <strong>7/12</strong> &ne; 1/2.'
  },
  {
    id: 'm85', group: 'early', tag: 'Tuần 4 · Đề GK',
    question: 'Tính hệ số tương quan Pearson của năm cặp (x, y): (1, 2), (2, 4), (3, 5), (4, 4), (5, 5).',
    options: ['&approx; 0,775', '0,6', '&approx; 0,548', '&approx; 0,866'],
    answer: 0,
    explanation: 'x&#772; = 3, y&#772; = 4; S<sub>xx</sub> = 10, S<sub>yy</sub> = 6, S<sub>xy</sub> = 6 &rArr; r = 6 / &radic;(10 &times; 6) = 6 / &radic;60 &approx; <strong>0,775</strong>.'
  },
  {
    id: 'm86', group: 'early', tag: 'Tuần 3 · Đề GK',
    question: 'Hai thuật toán M1 và M2 được thử trên tác vụ dễ và khó:<table class="data-table"><tr><th>Độ khó</th><th>M1 (thành công/tổng)</th><th>M2 (thành công/tổng)</th></tr><tr><td>Dễ</td><td>90/100</td><td>19/20</td></tr><tr><td>Khó</td><td>5/20</td><td>30/100</td></tr></table>Phát biểu nào đúng?',
    options: [
      'M2 có tỷ lệ cao hơn trong từng nhóm, nhưng khi gộp M1 &approx; 79,2% còn M2 &approx; 40,8%, vì M1 xử lý chủ yếu tác vụ dễ',
      'M2 cao hơn trong từng nhóm nên M2 cũng cao hơn khi gộp',
      'Bảng chứng minh M1 là thuật toán tốt hơn về mặt nhân quả',
      'M1 có tỷ lệ cao hơn trong cả hai nhóm và khi gộp'
    ],
    answer: 0,
    explanation: 'Dễ: M1 90% &lt; M2 95%; Khó: M1 25% &lt; M2 30%. Gộp: M1 = 95/120 &approx; 79,2% &gt; M2 = 49/120 &approx; 40,8% (Nghịch lý Simpson).'
  },
  {
    id: 'm87', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Xét chuỗi xử lý pandas:<pre class="code-block">(\n  msleep\n  .query("log_bodywt > 12")\n  .sort_values("log_bodywt", ascending=False)\n)</pre>Bước nào làm giảm số hàng?',
    options: [
      '.query("log_bodywt > 12")',
      'Không bước nào, vì chuỗi chỉ đọc dữ liệu',
      'Cả hai bước',
      '.sort_values(...)'
    ],
    answer: 0,
    explanation: '<code class="inline-code">.query(...)</code> lọc giữ các hàng thỏa mãn điều kiện nên có thể làm giảm số hàng; <code class="inline-code">.sort_values(...)</code> chỉ sắp xếp lại thứ tự.'
  },
  {
    id: 'm88', group: 'early', tag: 'Tuần 6 · Đề GK',
    question: 'Số yêu cầu đến máy chủ trong một phút có phân phối Poisson(6). Xác suất có <strong>ít nhất 10 yêu cầu</strong> trong một phút xấp xỉ bao nhiêu?',
    options: ['&approx; 0,084', '&approx; 0,041', '&approx; 0,916', '&approx; 0,130'],
    answer: 0,
    explanation: 'P(X &ge; 10) = 1 &minus; &sum;<sub>k=0..9</sub> e<sup>&minus;6</sup>&middot;6<sup>k</sup>/k! &approx; 1 &minus; 0,9161 = <strong>0,0839 &approx; 0,084</strong>.'
  },
  {
    id: 'm89', group: 'early', tag: 'Tuần 6 · Đề GK',
    question: 'Số sản phẩm lỗi X trong một thùng có hàm phân phối tích lũy F(x): 0 (x &lt; 0); 0,06 (0 &le; x &lt; 1); 0,19 (1 &le; x &lt; 2); 0,39 (2 &le; x &lt; 3); 0,67 (3 &le; x &lt; 4); 0,92 (4 &le; x &lt; 5); 0,97 (5 &le; x &lt; 6); 1 (x &ge; 6). Tính P(X = 2).',
    options: ['0,20', '0,39', '0,19', '0,28'],
    answer: 0,
    explanation: 'Với biến rời rạc, P(X = 2) = F(2) &minus; F(1) = 0,39 &minus; 0,19 = <strong>0,20</strong>.'
  },
  {
    id: 'm90', group: 'early', tag: 'Tuần 7 · Đề GK',
    question: 'Xúc xắc B có xác suất các mặt 1, ..., 6 lần lượt là 0,1; 0,3; 0,1; 0,2; 0,1; 0,2 (kỳ vọng 3,5). Phương sai của số chấm là bao nhiêu?',
    options: ['2,85', '&approx; 2,917', '15,1', '&approx; 1,688'],
    answer: 0,
    explanation: 'E(X<sup>2</sup>) = 1(0,1) + 4(0,3) + 9(0,1) + 16(0,2) + 25(0,1) + 36(0,2) = 15,1 &rArr; Var(X) = 15,1 &minus; 3,5<sup>2</sup> = <strong>2,85</strong>.'
  },
  {
    id: 'm91', group: 'early', tag: 'Tuần 7 · Đề GK',
    question: 'Số sản phẩm đạt chuẩn X trong một cặp có E(X) = 1,6 và Var(X) = 0,32. Chi phí xử lý là C = 50 + 20X (nghìn đồng). Kỳ vọng và <strong>độ lệch chuẩn</strong> của C là bao nhiêu?',
    options: [
      'E(C) = 82; SD(C) &approx; 11,31 nghìn đồng',
      'E(C) = 32; SD(C) &approx; 11,31 nghìn đồng',
      'E(C) = 82; SD(C) &approx; 61,31 nghìn đồng',
      'E(C) = 82; SD(C) = 128 nghìn đồng'
    ],
    answer: 0,
    explanation: 'E(C) = 50 + 20(1,6) = 82. Var(C) = 20<sup>2</sup>(0,32) = 128 &rArr; SD(C) = &radic;128 &approx; <strong>11,31 nghìn đồng</strong>.'
  },
  {
    id: 'm92', group: 'early', tag: 'Tuần 1 · Đề GK',
    question: 'Sau khi đọc dữ liệu chim cánh cụt, lệnh <code class="inline-code">penguins.shape</code> trả về <code class="inline-code">(344, 8)</code>. Phát biểu nào đúng?',
    options: [
      'Bảng có 344 hàng và 8 cột; riêng hai con số này chưa cho biết mỗi hàng đại diện cho đơn vị nào',
      'Bảng có 344 cá thể độc lập thuộc 8 loài',
      'Bảng có 8 hàng và 344 cột',
      'Bảng có 344 biến và 8 quan sát'
    ],
    answer: 0,
    explanation: '<code class="inline-code">.shape</code> chỉ cho biết kích thước (số hàng, số cột), không tự mô tả ý nghĩa đơn vị quan sát của từng hàng.'
  },
  {
    id: 'm93', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Ba bộ pin được đo nhiệt độ (&deg;C), số lần đo không bằng nhau: P1: 10, 14; P2: 20, 20, 20, 20; P3: 30. Gọi T<sub>1</sub> là trung bình của ba trung bình theo pin, T<sub>2</sub> là trung bình của toàn bộ 7 phép đo. Phát biểu nào đúng?',
    options: [
      'T1 &approx; 20,67 (mỗi pin có trọng số bằng nhau); T2 &approx; 19,14 (mỗi phép đo có trọng số bằng nhau)',
      'T1 = T2 &approx; 19,14 vì cùng dùng một dữ liệu',
      'T1 &approx; 19,14 (mỗi pin có trọng số bằng nhau); T2 &approx; 20,67 (mỗi phép đo có trọng số bằng nhau)',
      'T1 &approx; 20,67 và T2 &approx; 20,67; chênh lệch chỉ do làm tròn'
    ],
    answer: 0,
    explanation: 'Trung bình theo pin là (12, 20, 30) nên T<sub>1</sub> = 62/3 &approx; 20,67. Trung bình 7 phép đo là 134/7 &approx; 19,14.'
  },
  {
    id: 'm94', group: 'early', tag: 'Tuần 4 · Đề GK',
    question: 'Mô hình OpenIntro cho sách: <em>weight&#770; = 197,96 + 0,72&middot;volume &minus; 184,05&middot;I(pb)</em>, trong đó I(pb) = 1 nếu bìa mềm, 0 nếu bìa cứng. Diễn giải đúng của hệ số <strong>&minus;184,05</strong> là gì?',
    options: [
      'Giữ thể tích cố định, sách bìa mềm được mô hình khớp nhẹ hơn sách bìa cứng khoảng 184,05 g',
      'Mỗi cm^3 thể tích làm sách bìa mềm nhẹ đi 184,05 g',
      'Đổi bìa cứng thành bìa mềm sẽ làm cuốn sách nhẹ đi 184,05 g',
      'Sách bìa mềm luôn nhẹ hơn sách bìa cứng đúng 184,05 g'
    ],
    answer: 0,
    explanation: 'Hệ số của biến chỉ báo nhị phân mô tả chênh lệch trung bình dự đoán giữa hai nhóm khi giữ nguyên <code class="inline-code">volume</code> (chỉ là liên hệ mô tả, không phải nhân quả).'
  },
  {
    id: 'm95', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Tính độ lệch chuẩn mẫu (mẫu số n &minus; 1) của dữ liệu: <strong>2, 4, 4, 6, 9</strong>.',
    options: ['&approx; 2,646', '7', '&approx; 2,366', '5,6'],
    answer: 0,
    explanation: 'Trung bình = 25/5 = 5. Tổng bình phương độ lệch = 9 + 1 + 1 + 1 + 16 = 28 &rArr; s = &radic;(28/4) = &radic;7 &approx; <strong>2,646</strong>.'
  },
  {
    id: 'm96', group: 'early', tag: 'Tuần 6 · Đề GK',
    question: 'Mỗi email là thư rác với xác suất 0,2, độc lập. X là số thư rác trong 10 email. Lệnh SciPy nào tính <strong>P(X &le; 1)</strong>?',
    options: [
      'stats.binom.cdf(1, n=10, p=0.2)',
      'stats.binom.sf(1, n=10, p=0.2)',
      'stats.binom.pmf(1, n=10, p=0.2)',
      'stats.binom.cdf(1, n=10, p=0.8)'
    ],
    answer: 0,
    explanation: 'Hàm <code class="inline-code">cdf(k)</code> trả về xác suất tích lũy P(X &le; k), với X ~ Binomial(10, 0,2).'
  },
  {
    id: 'm97', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Cho khung dữ liệu <code class="inline-code">srv</code>:<table class="data-table"><tr><th>id</th><th>type</th><th>cpu</th><th>slow</th></tr><tr><td>1</td><td>A</td><td>55</td><td>True</td></tr><tr><td>2</td><td>A</td><td>40</td><td>False</td></tr><tr><td>3</td><td>A</td><td>70</td><td>False</td></tr><tr><td>4</td><td>B</td><td>45</td><td>True</td></tr><tr><td>5</td><td>B</td><td>80</td><td>False</td></tr><tr><td>6</td><td>B</td><td>90</td><td>True</td></tr></table>Hàng <strong>B</strong> trong kết quả của đoạn mã sau là gì?<pre class="code-block">(srv.query("cpu >= 50")\n    .groupby("type")\n    .agg(n=("slow", "size"), p_slow=("slow", "mean")))</pre>',
    options: ['n = 2, p_slow = 0.5', 'n = 2, p_slow = 1.0', 'n = 3, p_slow &approx; 0.667', 'n = 1, p_slow = 0.5'],
    answer: 0,
    explanation: 'Sau khi lọc <code class="inline-code">cpu >= 50</code>, nhóm B còn id 5 (False) và id 6 (True) nên n = 2 và p_slow = 1/2 = <strong>0,5</strong>.'
  },
  {
    id: 'm98', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Một mẫu n = 10 có trung bình 50 và độ lệch chuẩn mẫu s = 6. Thêm quan sát thứ 11 có giá trị đúng bằng 50. Trung bình và SD mẫu mới là bao nhiêu?',
    options: [
      'Trung bình 50; SD &approx; 5,69',
      'Trung bình &approx; 45,45; SD &approx; 5,69',
      'Trung bình 50; SD = 6',
      'Trung bình 50; SD &approx; 6,32'
    ],
    answer: 0,
    explanation: 'Thêm đúng trung bình giữ nguyên trung bình = 50 và không tăng tổng bình phương độ lệch (9 &times; 36 = 324). SD mới = &radic;(324/10) &approx; <strong>5,69</strong>.'
  },
  {
    id: 'm99', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Mỗi máy ảnh vượt qua kiểm tra với xác suất 0,8, độc lập. Số máy ảnh <strong>nhỏ nhất</strong> cần kiểm tra để xác suất có ít nhất một máy không vượt qua đạt tối thiểu 95% là bao nhiêu?',
    options: ['14', '15', '5', '13'],
    answer: 0,
    explanation: '1 &minus; 0,8<sup>n</sup> &ge; 0,95 &hArr; 0,8<sup>n</sup> &le; 0,05. Ta có 0,8<sup>13</sup> &approx; 0,0550 và 0,8<sup>14</sup> &approx; 0,0440 &rArr; n<sub>min</sub> = <strong>14</strong>.'
  },
  {
    id: 'm100', group: 'early', tag: 'Tuần 4 · Đề GK',
    question: 'Một sinh viên chạy <code class="inline-code">m = smf.ols("Poverty ~ Graduates", data=poverty).fit()</code> và nhận được <code class="inline-code">Intercept = 64.7960</code>, <code class="inline-code">Graduates = -0.6215</code>. Bang Rhode Island có <code class="inline-code">Graduates = 81.0</code> và <code class="inline-code">Poverty = 10.3</code>. Phần dư của bang này xấp xỉ bao nhiêu?',
    options: ['&approx; -4,2', '&approx; 4,2', '&approx; -14,5', '&approx; 14,5'],
    answer: 0,
    explanation: 'y&#770; = 64,7960 &minus; 0,6215(81,0) &approx; 14,45. Phần dư e = y &minus; y&#770; = 10,3 &minus; 14,45 &approx; <strong>&minus;4,2</strong>.'
  },
  {
    id: 'm101', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Dữ liệu (n = 12): 2, 5, 6, 7, 7, 8, 9, 10, 11, 12, 13, 30. Quy ước: với n chẵn, Q<sub>1</sub> và Q<sub>3</sub> là trung vị của hai nửa dữ liệu; boxplot dùng hàng rào Q<sub>1</sub> &minus; 1,5&middot;IQR và Q<sub>3</sub> + 1,5&middot;IQR. <strong>Đầu râu trên</strong> của boxplot nằm ở giá trị nào?',
    options: ['13', '19', '30', '11,5'],
    answer: 0,
    explanation: 'Q<sub>1</sub> = 6,5; Q<sub>3</sub> = 11,5; IQR = 5; hàng rào trên = 11,5 + 7,5 = 19. Giá trị 30 là ngoại lai, nên đầu râu trên dừng ở điểm hợp lệ lớn nhất là <strong>13</strong>.'
  },
  {
    id: 'm102', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Thiết bị được mã hóa theo bảo hành (1 = còn, 0 = hết) và mức bảo trì N (nhẹ), T (trung bình), G (nghiêm trọng), ví dụ "1T". Gọi A là biến cố "cần bảo trì nghiêm trọng", B là biến cố "hết bảo hành". Biến cố A &cup; B gồm bao nhiêu kết quả?',
    options: ['4', '2', '6', '3'],
    answer: 0,
    explanation: 'A = {1G, 0G}, B = {0N, 0T, 0G} &rArr; A &cup; B = {1G, 0N, 0T, 0G} gồm <strong>4</strong> kết quả.'
  },
  {
    id: 'm103', group: 'early', tag: 'Tuần 7 · Đề GK',
    question: 'Xét đoạn mã:<pre class="code-block">x = np.array([0, 1, 2, 3, 4])\np = np.array([0.2, 0.2, 0.2, 0.2, 0.2])\nprint(np.sum(x * p))</pre>Giá trị in ra là bao nhiêu?',
    options: ['2', '1', '10', '2,5'],
    answer: 0,
    explanation: 'Biểu thức tính kỳ vọng E(X) = &sum; x<sub>i</sub>p<sub>i</sub> = (0 + 1 + 2 + 3 + 4) &times; 0,2 = <strong>2</strong>.'
  },
  {
    id: 'm104', group: 'early', tag: 'Tuần 3 · Đề GK',
    question: 'Để xem phân phối của biến số <code class="inline-code">body_mass_g</code> trong <code class="inline-code">penguins</code>, đoạn mã <code class="inline-code">plotnine</code> nào phù hợp nhất?',
    options: [
      'ggplot(penguins, aes(x="body_mass_g")) + geom_histogram(binwidth=250)',
      'ggplot(penguins, aes(x="body_mass_g")) + geom_bar()',
      'ggplot(penguins, aes(x="species", y="body_mass_g")) + geom_line()',
      'ggplot(penguins, aes(x="body_mass_g", y="body_mass_g")) + geom_point()'
    ],
    answer: 0,
    explanation: '<code class="inline-code">body_mass_g</code> là biến số liên tục nên cần dùng <code class="inline-code">geom_histogram(...)</code> để xem phân phối.'
  },
  {
    id: 'm105', group: 'early', tag: 'Tuần 2 · Đề GK',
    question: 'Bảng Lending Club (10.000 hồ sơ vay):<table class="data-table"><tr><th>Kiểu hồ sơ</th><th>Thuê nhà</th><th>Có thế chấp</th><th>Sở hữu</th><th>Tổng</th></tr><tr><td>Joint</td><td>362</td><td>950</td><td>183</td><td>1495</td></tr><tr><td>Individual</td><td>3496</td><td>3839</td><td>1170</td><td>8505</td></tr><tr><td>Tổng</td><td>3858</td><td>4789</td><td>1353</td><td>10000</td></tr></table>Tỷ lệ người thuê nhà <strong>trong nhóm hồ sơ Joint</strong> là bao nhiêu?',
    options: ['&approx; 24,2%', '&approx; 41,1%', '&approx; 9,4%', '&approx; 3,6%'],
    answer: 0,
    explanation: 'Chia cho tổng hàng Joint: 362 / 1495 &approx; 0,2421 = <strong>24,2%</strong>.'
  },
  {
    id: 'm106', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Hộp I có 6 bi đỏ, 4 bi xanh; hộp II có 7 bi đỏ, 3 bi xanh. Lấy ngẫu nhiên một viên từ hộp I bỏ sang hộp II, rồi lấy ngẫu nhiên một viên từ hộp II bỏ về hộp I. Xác suất số bi mỗi màu trong hộp I trở lại như ban đầu là bao nhiêu?',
    options: ['&approx; 0,582', '0,52', '&approx; 0,145', '&approx; 0,436'],
    answer: 0,
    explanation: 'Số bi giữ nguyên khi hai lần chuyển cùng màu: (6/10)(8/11) + (4/10)(4/11) = 64/110 &approx; <strong>0,582</strong>.'
  },
  {
    id: 'm107', group: 'early', tag: 'Tuần 5 · Đề GK',
    question: 'Một bình có 6 bi trắng và 9 bi đen. Rút lần lượt 4 viên <strong>không hoàn lại</strong>. Xác suất <strong>hai viên đầu trắng và hai viên cuối đen</strong> là bao nhiêu?',
    options: ['&approx; 0,066', '&approx; 0,396', '&approx; 0,096', '&approx; 0,026'],
    answer: 0,
    explanation: 'Xét đúng thứ tự (T, T, Đ, Đ): (6/15)(5/14)(9/13)(8/12) = 6/91 &approx; <strong>0,066</strong> (khác với 0,396 là không xét thứ tự).'
  },
  {
    id: 'm108', group: 'early', tag: 'Tuần 6 · Đề GK',
    question: 'Một lô 40 sản phẩm có 6 sản phẩm không đạt chuẩn. Chọn ngẫu nhiên 5 sản phẩm không hoàn lại. Xác suất có <strong>đúng 1 sản phẩm không đạt chuẩn</strong> xấp xỉ bao nhiêu?',
    options: ['&approx; 0,423', '&approx; 0,577', '&approx; 0,392', '&approx; 0,150'],
    answer: 0,
    explanation: 'Phân phối siêu bội: P(X = 1) = [C(6, 1)&middot;C(34, 4)] / C(40, 5) = 278.256 / 658.008 &approx; <strong>0,423</strong>.'
  },
  {
    id: 'm109', group: 'early', tag: 'Tuần 7 · Đề GK',
    question: 'So sánh X ~ Binomial(20; 0,3) với Y ~ siêu bội (N = 30 phần tử, K = 6 phần tử mang đặc tính, cỡ mẫu n = 5). Phát biểu nào đúng?',
    options: [
      'E(X) = 6, Var(X) = 4,2; E(Y) = 1, Var(Y) &approx; 0,690',
      'E(X) = 6, Var(X) = 6; E(Y) = 1, Var(Y) = 1',
      'E(X) = 6, Var(X) = 4,2; E(Y) = 6, Var(Y) &approx; 0,690',
      'E(X) = 6, Var(X) = 4,2; E(Y) = 1, Var(Y) = 0,8'
    ],
    answer: 0,
    explanation: 'E(X) = 20(0,3) = 6, Var(X) = 6(0,7) = 4,2. Với Y: E(Y) = 5(6/30) = 1, Var(Y) = 5(0,2)(0,8)(25/29) = 20/29 &approx; <strong>0,690</strong>.'
  },

  // --- BỔ SUNG TỪ SLIDE TUẦN 9 - 15 (m110 -> m128) ---
  {
    id: 'm110', group: 'late', tag: 'Tuần 9 · Slide W09',
    question: 'Mẫu ngẫu nhiên n = 50 sinh viên có chiều cao trung bình 160 cm từ tổng thể chuẩn đã biết &sigma; = 5 cm (cho z<sub>0,025</sub> = 1,96 và &radic;50 &approx; 7,07). Khoảng tin cậy 95% cho chiều cao trung bình tổng thể là gì?',
    options: ['[158,61; 161,39] cm', '[155,00; 165,00] cm', '[159,02; 160,98] cm', '[157,23; 162,77] cm'],
    answer: 0,
    explanation: 'Biết &sigma; nên dùng khoảng z: ME = 1,96 &times; 5 / &radic;50 &approx; 1,39 &rArr; 160 &plusmn; 1,39 = <strong>[158,61; 161,39] cm</strong>.'
  },
  {
    id: 'm111', group: 'late', tag: 'Tuần 9 · Slide W09',
    question: 'Một trung tâm muốn ước lượng thời gian xử lý trung bình với KTC 95% (z = 1,96), biên sai số không quá E = 3 phút, biết &sigma; &approx; 12 phút. Cần tối thiểu bao nhiêu bản ghi hợp lệ, và nếu dự phòng 10% bản ghi không hợp lệ thì cần chọn ban đầu bao nhiêu yêu cầu?',
    options: ['62 bản ghi hợp lệ; chọn ban đầu 69 yêu cầu', '61 bản ghi hợp lệ; chọn ban đầu 68 yêu cầu', '62 bản ghi hợp lệ; chọn ban đầu 68 yêu cầu', '16 bản ghi hợp lệ; chọn ban đầu 18 yêu cầu'],
    answer: 0,
    explanation: 'n &ge; (1,96 &times; 12 / 3)<sup>2</sup> = 61,47 &rArr; làm tròn lên <strong>62</strong>. Dự phòng 10% hỏng: &lceil;62 / 0,9&rceil; = &lceil;68,89&rceil; = <strong>69</strong> yêu cầu.'
  },
  {
    id: 'm112', group: 'late', tag: 'Tuần 10 · Slide W10',
    question: 'Trong kiểm định hoán vị, 12 cảm biến được gán ngẫu nhiên 6 vào A và 6 vào B. Quan sát thấy A đạt 5/6, B đạt 2/6 (tổng 7 đạt, 5 không đạt; C(12, 6) = 924). Xác suất dưới H<sub>0</sub> để A đạt ít nhất 5 cảm biến (tức p-value một phía) là bao nhiêu?',
    options: ['4/33 (&approx; 0,121)', '105/924 (&approx; 0,114)', '7/924 (&approx; 0,008)', '1/2 (= 0,500)'],
    answer: 0,
    explanation: 'Số cách gán để K<sub>A</sub> &ge; 5 là C(7,5)&middot;C(5,1) + C(7,6)&middot;C(5,0) = 105 + 7 = 112. Do đó p = 112/924 = <strong>4/33 (&approx; 0,1212)</strong>.'
  },
  {
    id: 'm113', group: 'late', tag: 'Tuần 11 · Slide W11',
    question: 'Xét hai nghiên cứu: (A) so sánh điểm thi của 40 sinh viên lớp trực tuyến và 42 sinh viên lớp trực tiếp; (B) đo nhịp tim của cùng 30 sinh viên trước và sau khi vận động. Phân loại đúng là gì?',
    options: [
      'A dùng hai mẫu độc lập; B dùng dữ liệu ghép cặp (phân tích 30 hiệu số)',
      'Cả A và B đều dùng hai mẫu độc lập',
      'A dùng dữ liệu ghép cặp; B dùng hai mẫu độc lập',
      'B có 60 phép đo độc lập nên dùng df = 58'
    ],
    answer: 0,
    explanation: 'Ở A mỗi SV chỉ thuộc đúng 1 lớp (độc lập). Ở B hai lần đo thuộc cùng 1 SV nên phải ghép cặp và tính D<sub>i</sub> = sau<sub>i</sub> &minus; trước<sub>i</sub> (n = 30 cặp).'
  },
  {
    id: 'm114', group: 'late', tag: 'Tuần 11 · Slide W11',
    question: 'Trong kiểm định t hai mẫu độc lập <strong>gộp phương sai</strong> (như so sánh hai chất xúc tác đều có n<sub>1</sub> = n<sub>2</sub> = 8, tổng thể chuẩn, giả định &sigma;<sub>1</sub> = &sigma;<sub>2</sub>), số bậc tự do df bằng bao nhiêu?',
    options: ['14', '7', '16', '15'],
    answer: 0,
    explanation: 'Kiểm định t gộp phương sai có bậc tự do df = n<sub>1</sub> + n<sub>2</sub> &minus; 2 = 8 + 8 &minus; 2 = <strong>14</strong>.'
  },
  {
    id: 'm115', group: 'late', tag: 'Tuần 11 · Slide W11',
    question: 'Khi so sánh hai trung bình từ hai mẫu độc lập có phương sai mẫu khác nhau rõ rệt (như s<sub>1</sub> = 7,63 và s<sub>2</sub> = 15,3, n<sub>1</sub> = n<sub>2</sub> = 10) và <strong>không muốn giả định</strong> &sigma;<sub>1</sub> = &sigma;<sub>2</sub>, nên chọn kiểm định nào?',
    options: [
      'Kiểm định t không gộp phương sai (Welch)',
      'Kiểm định t gộp phương sai với df = 18',
      'Kiểm định t ghép cặp trên hiệu từng cặp',
      'Kiểm định &chi;^2 về độ phù hợp'
    ],
    answer: 0,
    explanation: 'Khi không giả định hai phương sai tổng thể bằng nhau, dùng kiểm định t không gộp (Welch) với bậc tự do xấp xỉ Welch&ndash;Satterthwaite.'
  },
  {
    id: 'm116', group: 'late', tag: 'Tuần 11 · Slide W11',
    question: 'Hai phương pháp Karlsruhe và Lehigh cùng dự đoán sức chịu cắt trên <strong>9 dầm thép</strong>. Chín hiệu số D<sub>i</sub> cho trung bình d&#772; &approx; 0,274 và s<sub>D</sub> &approx; 0,135 (cho t<sub>0,025; 8</sub> = 2,306). Thống kê kiểm định t ghép cặp và quyết định ở mức 5% (hai phía) là gì?',
    options: [
      't &approx; 6,09 (df = 8); bác bỏ H0',
      't &approx; 2,03 (df = 8); không bác bỏ H0',
      't &approx; 6,09 (df = 16); bác bỏ H0',
      't &approx; 1,83 (df = 8); không bác bỏ H0'
    ],
    answer: 0,
    explanation: 'Với n = 9 cặp (df = 8): t = 0,274 / (0,135 / &radic;9) = 0,274 / 0,045 &approx; <strong>6,09</strong> (slide ghi 6,08 với số lẻ đầy đủ). Vì |t| &gt; 2,306 nên bác bỏ H<sub>0</sub>.'
  },
  {
    id: 'm117', group: 'late', tag: 'Tuần 11 · Slide W11',
    question: 'Kiểm định &chi;<sup>2</sup> độ phù hợp cho quy luật Benford trên 9 chữ số đầu (d = 1, ..., 9; n = 366, mọi E<sub>d</sub> &gt; 5) thu được thống kê q &approx; 28,083. Biết &chi;<sup>2</sup><sub>0,05; 8</sub> &approx; 15,507. Bậc tự do và kết luận ở mức 5% là gì?',
    options: [
      'df = 8; bác bỏ H0 (dữ liệu không phù hợp Benford)',
      'df = 9; bác bỏ H0',
      'df = 8; không bác bỏ H0 vì q ở đuôi trái',
      'df = 7; không bác bỏ H0'
    ],
    answer: 0,
    explanation: 'Với k = 9 nhóm và không ước lượng tham số từ mẫu: df = k &minus; 1 = <strong>8</strong>. Miền bác bỏ ở đuôi phải; 28,083 &gt; 15,507 nên bác bỏ H<sub>0</sub>.'
  },
  {
    id: 'm118', group: 'late', tag: 'Tuần 11 · Slide W11',
    question: 'Trong kiểm định &chi;<sup>2</sup> về tính độc lập trên bảng 2 &times; 3 (hình thức trả lương &times; 3 phương án bảo hiểm; tổng 500 nhân viên, hàng "Lương cố định" có 340 người, cột "Phương án 1" có 200 người), tần số kỳ vọng E<sub>11</sub> và bậc tự do df là bao nhiêu?',
    options: ['E11 = 136; df = 2', 'E11 = 136; df = 5', 'E11 = 170; df = 2', 'E11 = 136; df = 3'],
    answer: 0,
    explanation: 'E<sub>11</sub> = (tổng hàng 1 &times; tổng cột 1) / n = (340 &times; 200) / 500 = <strong>136</strong>. Bậc tự do df = (2 &minus; 1)(3 &minus; 1) = <strong>2</strong>.'
  },
  {
    id: 'm119', group: 'late', tag: 'Tuần 12 · Slide W12',
    question: 'Bảng kết quả tiềm năng huyết áp (mmHg) cho 5 cá thể (Y(1), Y(0), Z): (130, 140, 1), (125, 138, 0), (150, 150, 1), (118, 130, 0), (135, 142, 1). Bộ giá trị (ATE, ATT, ATC) là bao nhiêu?',
    options: [
      'ATE = -8,4; ATT = -17/3 (&approx; -5,67); ATC = -12,5',
      'ATE = -8,4; ATT = -12,5; ATC = -17/3',
      'ATE = -9,1; ATT = -5,67; ATC = -12,5',
      'ATE = +8,4; ATT = +5,67; ATC = +12,5'
    ],
    answer: 0,
    explanation: '&tau; = [&minus;10, &minus;13, 0, &minus;12, &minus;7]. ATE = &minus;42/5 = <strong>&minus;8,4</strong>; ATT (Z=1) = (&minus;10+0&minus;7)/3 = <strong>&minus;17/3</strong>; ATC (Z=0) = (&minus;13&minus;12)/2 = <strong>&minus;12,5</strong>.'
  },
  {
    id: 'm120', group: 'late', tag: 'Tuần 12 · Slide W12',
    question: 'Trong nghiên cứu so sánh thuốc mới với thuốc cũ, nhãn "dùng thuốc mới" thực chất gồm nhiều liều rất khác nhau giữa các bệnh nhân (không thống nhất một phiên bản điều trị). Điều này vi phạm trực tiếp giả định nào?',
    options: ['SUTVA (ổn định xử lý / một phiên bản xử lý duy nhất)', 'Positivity (chồng lấn)', 'Ignorability (không nhiễu ẩn)', 'Xấp xỉ chuẩn theo CLT'],
    answer: 0,
    explanation: 'SUTVA đòi hỏi cả hai điều kiện: không giao thoa giữa các cá thể và mỗi mức xử lý chỉ có một phiên bản duy nhất (consistency).'
  },
  {
    id: 'm121', group: 'late', tag: 'Tuần 13 · Slide W13',
    question: 'Trong thí nghiệm phân khối gồm hai khối kích thước 4 đơn vị và 6 đơn vị, mỗi khối chia đều một nửa vào nhóm can thiệp và một nửa vào đối chứng. Có tổng cộng bao nhiêu cách gán ngẫu nhiên khác nhau?',
    options: ['120', '210', '26', '60'],
    answer: 0,
    explanation: 'Khối 4 có C(4, 2) = 6 cách; khối 6 có C(6, 3) = 20 cách. Tổng số cách = 6 &times; 20 = <strong>120</strong> (ít hơn C(10, 5) = 252 cách của phân bổ hoàn toàn ngẫu nhiên).'
  },
  {
    id: 'm122', group: 'late', tag: 'Tuần 13 · Slide W13',
    question: 'Một thí nghiệm phân khối có 3 khối với trọng số (n<sub>k</sub>/N) lần lượt là 0,3; 0,5; 0,2 và ước lượng chênh lệch hiệu quả trong từng khối lần lượt là 6; 4; &minus;2. Tác động trung bình phân khối là bao nhiêu?',
    options: ['3,4', '2,67', '4,2', '3,8'],
    answer: 0,
    explanation: 'Trung bình có trọng số: 0,3(6) + 0,5(4) + 0,2(&minus;2) = 1,8 + 2,0 &minus; 0,4 = <strong>3,4</strong>.'
  },
  {
    id: 'm123', group: 'late', tag: 'Tuần 13 · Slide W13',
    question: 'Một nghiên cứu thuần tập ghi nhận 60/600 người phơi nhiễm mắc bệnh và 30/600 người không phơi nhiễm mắc bệnh. Cặp chỉ số (RR, OR) xấp xỉ là bao nhiêu?',
    options: ['RR = 2,0; OR &approx; 2,11', 'RR = 2,11; OR = 2,0', 'RR = 2,0; OR = 2,0', 'RR = 0,5; OR &approx; 0,47'],
    answer: 0,
    explanation: 'Nguy cơ: 0,10 vs 0,05 &rArr; RR = <strong>2,0</strong>. OR = (60 &times; 570) / (540 &times; 30) = 38/18 &approx; <strong>2,11</strong>.'
  },
  {
    id: 'm124', group: 'late', tag: 'Tuần 14 · Slide W14',
    question: 'Trong dữ liệu <code class="inline-code">cars</code> (tốc độ chủ yếu 4&ndash;25 dặm/giờ), xuất hiện thêm 1 điểm có tốc độ 45 dặm/giờ (leverage cao). Phát biểu nào đúng?',
    options: [
      'Điểm leverage cao chỉ trở thành điểm ảnh hưởng mạnh khi giá trị y của nó lệch xa xu hướng cũ',
      'Mọi điểm leverage cao đều chắc chắn kéo lệch hệ số góc của đường hồi quy',
      'Điểm leverage cao luôn làm tăng hệ số xác định R^2 nhưng không bao giờ đổi độ dốc',
      'Nên xóa ngay điểm này mà không cần kiểm tra phần dư hay xu hướng'
    ],
    answer: 0,
    explanation: 'Nếu điểm x xa vẫn nằm sát đường xu hướng tuyến tính cũ thì nó ít đổi hệ số góc; chỉ khi lệch xa xu hướng mới kéo mạnh đường hồi quy.'
  },
  {
    id: 'm125', group: 'late', tag: 'Tuần 14 · Slide W14',
    question: 'Hồi quy từng biến dự đoán theo các biến còn lại trên dữ liệu <code class="inline-code">stackloss</code> cho R<sup>2</sup><sub>j</sub>: <code class="inline-code">air_flow = 0,65</code>, <code class="inline-code">water_temp = 0,60</code>, <code class="inline-code">acid_conc = 0,25</code>. Bộ chỉ số VIF = 1/(1 &minus; R<sup>2</sup><sub>j</sub>) và nhận định so với ngưỡng 5 là gì?',
    options: [
      '2,86; 2,50; 1,33 (chưa biến nào đáng lo ngại về đa cộng tuyến)',
      '0,35; 0,40; 0,75 (không có đa cộng tuyến)',
      '2,86; 2,50; 1,33 (biến air_flow vượt ngưỡng nghiêm trọng)',
      '1,54; 1,67; 4,00 (biến acid_conc đáng lo ngại nhất)'
    ],
    answer: 0,
    explanation: 'VIF lần lượt: 1/0,35 &approx; <strong>2,86</strong>; 1/0,40 = <strong>2,50</strong>; 1/0,75 &approx; <strong>1,33</strong>. Cả ba đều dưới ngưỡng kinh nghiệm 5.'
  },
  {
    id: 'm126', group: 'late', tag: 'Tuần 14 · Slide W14',
    question: 'Mô hình A (cộng tính, không tương tác) có R<sup>2</sup> = 0,85. Mô hình B (thêm số hạng tương tác) có R<sup>2</sup> = 0,86 và p-value của hệ số tương tác bằng 0,42. Quyết định hợp lý nhất là gì?',
    options: [
      'Không nên giữ số hạng tương tác vì R^2 chỉ tăng 0,01 và p = 0,42 không có ý nghĩa thống kê',
      'Bắt buộc giữ mô hình B vì R^2 cao hơn 0,01',
      'Kết luận độ dốc chắc chắn khác nhau giữa các nhóm',
      'Loại bỏ toàn bộ các biến chính và chỉ giữ số hạng tương tác'
    ],
    answer: 0,
    explanation: 'Mức tăng R<sup>2</sup> nhỏ (0,01) và p-value = 0,42 chưa cho thấy bằng chứng độ dốc khác nhau giữa các nhóm; mô hình đơn giản A hợp lý hơn.'
  },
  {
    id: 'm127', group: 'late', tag: 'Tuần 15 · Slide W15',
    question: 'Kiểm định chéo 5-fold (chỉ trên 14 điểm huấn luyện) cho RMSE CV trung bình lần lượt với bậc 1 đến 6 là: [0,61; 0,60; 0,28; 0,49; 0,43; 0,63]. Quy trình đúng để chọn mô hình và đánh giá cuối là gì?',
    options: [
      'Chọn bậc 3 (RMSE CV thấp nhất 0,28), khớp lại trên cả 14 điểm rồi đánh giá đúng 1 lần trên tập test',
      'Chọn bậc 6 vì phức tạp nhất và khớp sát dữ liệu huấn luyện nhất',
      'Thử cả 6 bậc trên tập test rồi chọn bậc cho RMSE test thấp nhất',
      'Chỉ lấy fold có RMSE thấp nhất (0,09) thay vì trung bình 5 fold'
    ],
    answer: 0,
    explanation: 'Chọn siêu tham số bằng trung bình RMSE CV (bậc 3 thấp nhất: 0,28), sau đó khớp lại trên toàn bộ tập huấn luyện và chỉ đánh giá 1 lần trên tập test.'
  },
  {
    id: 'm128', group: 'late', tag: 'Tuần 15 · Slide W15',
    question: 'Trên cùng tập validation phát hiện sản phẩm lỗi (lớp 1 = lỗi), Mô hình A có (TP=20, FN=30, FP=2, TN=48), Mô hình B có (TP=42, FN=8, FP=20, TN=30). Nếu chi phí bỏ sót lỗi (FN) cao hơn nhiều so với báo động giả (FP), nên chọn mô hình nào?',
    options: [
      'Chọn B vì Recall = 0,84 cao hơn hẳn A (Recall = 0,40)',
      'Chọn A vì Precision = 0,91 cao hơn B (Precision = 0,68)',
      'Chọn A vì Accuracy của A luôn bằng 100%',
      'Hai mô hình tương đương vì cùng có 50 ca lỗi thật'
    ],
    answer: 0,
    explanation: 'A: Precision = 20/22 &approx; 0,91, Recall = 20/50 = 0,40 (sót 30 lỗi). B: Precision = 42/62 &approx; 0,68, Recall = 42/50 = <strong>0,84</strong> (chỉ sót 8 lỗi). Khi FN tốn kém, ưu tiên Recall.'
  }
];
