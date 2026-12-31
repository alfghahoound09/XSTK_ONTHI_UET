// =========================================================================
// NGÂN HÀNG CÂU HỎI TỰ LUẬN (ESSAY_BANK - 15 CÂU: 5 NHÓM x 3 CÂU)
// Cấu trúc mỗi câu:
//   id:       Mã duy nhất (vd: 'e01')
//   group:    Số nhóm 1..5 (mỗi đề rút ngẫu nhiên 1 câu/nhóm × 0,8đ = 4,0đ)
//   tag:      Nhãn hiển thị tuần/chủ đề
//   title:    Tiêu đề câu hỏi
//   prompt:   Đề bài (hỗ trợ HTML, bảng .data-table)
//   solution: Lời giải chi tiết & barem điểm
// =========================================================================
const ESSAY_BANK = [
  // Nhóm 1: Tuần 1 - 4
  {
    id: 'e01', group: 1, tag: 'Tuần 4 · Hồi quy tuyến tính đơn',
    title: 'Xây dựng đường hồi quy bình phương tối thiểu & tính SSE',
    prompt: `Cho 5 cặp số liệu (x, y):
      <table class="data-table">
        <tr><th>x</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
        <tr><th>y</th><td>2</td><td>3</td><td>5</td><td>4</td><td>6</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Tính trung bình x&#772;, y&#772;, các tổng S<sub>xx</sub>, S<sub>xy</sub> và lập phương trình đường hồi quy y&#770; = b<sub>0</sub> + b<sub>1</sub>x.</li>
        <li>Tính giá trị dự đoán và phần dư e<sub>i</sub> = y<sub>i</sub> &minus; y&#770;<sub>i</sub> tại x = 3 và x = 4.</li>
        <li>Tính tổng bình phương phần dư (SSE) của đường hồi quy vừa lập và so sánh với đường thẳng y = x + 1.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Tìm phương trình đường hồi quy (0,3đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>x&#772; = (1+2+3+4+5)/5 = 3; &nbsp; y&#772; = (2+3+5+4+6)/5 = 4.</li>
        <li>S<sub>xx</sub> = (&minus;2)<sup>2</sup> + (&minus;1)<sup>2</sup> + 0<sup>2</sup> + 1<sup>2</sup> + 2<sup>2</sup> = <strong>10</strong>.</li>
        <li>S<sub>xy</sub> = (&minus;2)(&minus;2) + (&minus;1)(&minus;1) + 0(1) + 1(0) + 2(2) = 4 + 1 + 0 + 0 + 4 = <strong>9</strong>.</li>
        <li>b<sub>1</sub> = S<sub>xy</sub>/S<sub>xx</sub> = 9/10 = <strong>0,9</strong>; &nbsp; b<sub>0</sub> = y&#772; &minus; b<sub>1</sub>x&#772; = 4 &minus; 0,9(3) = <strong>1,3</strong>.</li>
        <li>Phương trình: <strong>y&#770; = 1,3 + 0,9x</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Dự đoán và phần dư (0,2đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Tại x = 3: y&#770; = 4,0 &rArr; e = 5 &minus; 4,0 = <strong>+1,0</strong>.</li>
        <li>Tại x = 4: y&#770; = 4,9 &rArr; e = 4 &minus; 4,9 = <strong>&minus;0,9</strong>.</li>
      </ul>
      <p><strong>3. So sánh SSE (0,3đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>5 phần dư của đường OLS: &minus;0,2; &minus;0,1; +1,0; &minus;0,9; +0,2 &rArr; SSE<sub>OLS</sub> = 0,04 + 0,01 + 1 + 0,81 + 0,04 = <strong>1,9</strong>.</li>
        <li>5 phần dư của đường y = x + 1: 0; 0; +1; &minus;1; 0 &rArr; SSE = <strong>2,0</strong>.</li>
        <li>Kết luận: SSE<sub>OLS</sub> = 1,9 &lt; 2,0, đúng với tính chất cực tiểu hóa tổng bình phương phần dư.</li>
      </ul>`
  },
  {
    id: 'e02', group: 1, tag: 'Tuần 2–3 · Ngoại lai & Tỷ lệ có điều kiện',
    title: 'Đánh giá ngoại lai theo quy tắc 1,5-IQR và tìm giá trị ngưỡng',
    prompt: `Thời gian xử lý (giây) đã sắp xếp của 10 lượt là: <strong>4, 5, 5, 6, 6, 7, 7, 8, 8, 9</strong>. Sau kiểm tra, giá trị cuối được sửa thành <strong>30</strong>.
      <ol class="list-decimal pl-5 space-y-1 mt-2">
        <li>Tính trung bình, trung vị, Q<sub>1</sub>, Q<sub>3</sub> và IQR trước và sau khi sửa (tứ phân vị là trung vị của hai nửa mẫu).</li>
        <li>Tính hàng rào trên Q<sub>3</sub> + 1,5&middot;IQR và xác định giá trị cuối có phải ngoại lai trước và sau khi sửa không.</li>
        <li>Thay giá trị 9 ban đầu bằng k &ge; 9 (giữ nguyên 9 giá trị đầu). Tìm k nhỏ nhất để trung bình của 10 giá trị đạt ít nhất 8 giây.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Trước và sau khi sửa (0,3đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Ban đầu (tổng = 65): Trung bình = <strong>6,5</strong>; Trung vị = (6+7)/2 = <strong>6,5</strong>; Q<sub>1</sub> = 5, Q<sub>3</sub> = 8 &rArr; IQR = <strong>3</strong>.</li>
        <li>Sau khi sửa (tổng = 65 &minus; 9 + 30 = 86): Trung bình = <strong>8,6</strong>; Trung vị = <strong>6,5</strong> (không đổi); Q<sub>1</sub> = 5, Q<sub>3</sub> = 8 &rArr; IQR = <strong>3</strong> (không đổi).</li>
      </ul>
      <p class="mb-2"><strong>2. Hàng rào trên (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Hàng rào trên = Q<sub>3</sub> + 1,5&middot;IQR = 8 + 1,5(3) = <strong>12,5 giây</strong>.</li>
        <li>Ban đầu: 9 &le; 12,5 &rArr; không phải ngoại lai. Sau sửa: 30 &gt; 12,5 &rArr; <strong>là ngoại lai</strong>.</li>
      </ul>
      <p><strong>3. Tìm k nhỏ nhất (0,25đ):</strong> (56 + k)/10 &ge; 8 &hArr; 56 + k &ge; 80 &hArr; <strong>k &ge; 24</strong>. Vậy k nhỏ nhất là 24.</p>`
  },
  // Nhóm 2: Tuần 5 - 8
  {
    id: 'e03', group: 2, tag: 'Tuần 5 & 8 · Bayes & CLT',
    title: 'Công thức Bayes trong sàng lọc & CLT cho tổng lợi nhuận',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Trong một quần thể, 10% người có tình trạng bệnh. Xét nghiệm dương tính ở 96% người bệnh và 8% người không bệnh. Tính xác suất một người thực sự có bệnh khi biết xét nghiệm dương tính.</li>
        <li>Mỗi điện thoại tốt lãi 1 triệu đồng, máy lỗi lỗ 2 triệu đồng. Xác suất lỗi là 0,1 và các máy độc lập. Gọi X là lợi nhuận 1 máy. Tính E(X) và Var(X).</li>
        <li>Gọi S là tổng lợi nhuận của 100 máy độc lập. Dùng CLT (cho &Phi;(&minus;1) = 0,1587) xấp xỉ xác suất P(S &lt; 61).</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Bayes (0,3đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>P(+) = 0,10(0,96) + 0,90(0,08) = 0,096 + 0,072 = 0,168.</li>
        <li>P(Bệnh | +) = 0,096 / 0,168 = <strong>4/7</strong> (&approx; 57,14%).</li>
      </ul>
      <p class="mb-2"><strong>2. Kỳ vọng &amp; phương sai 1 máy (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>E(X) = 1(0,9) + (&minus;2)(0,1) = <strong>0,7 triệu đồng</strong>.</li>
        <li>E(X<sup>2</sup>) = 1(0,9) + 4(0,1) = 1,3 &rArr; Var(X) = 1,3 &minus; 0,7<sup>2</sup> = <strong>0,81 (triệu đồng)<sup>2</sup></strong>.</li>
      </ul>
      <p><strong>3. CLT cho 100 máy (0,25đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>E(S) = 100(0,7) = 70; &nbsp; SD(S) = &radic;(100 &times; 0,81) = &radic;81 = 9 triệu đồng.</li>
        <li>P(S &lt; 61) &approx; &Phi;((61 &minus; 70)/9) = &Phi;(&minus;1) = <strong>0,1587</strong>.</li>
      </ul>`
  },
  {
    id: 'e04', group: 2, tag: 'Tuần 7 · Biến liên tục & Chebyshev',
    title: 'Hàm mật độ xác suất, trung vị và Bất đẳng thức Chebyshev',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Biến ngẫu nhiên liên tục X có mật độ f(x) = cx trên [0, 2] và bằng 0 ngoài [0, 2]. Tìm c, viết hàm phân phối tích lũy F(x) trên toàn trục số, tính E(X) và trung vị của X.</li>
        <li>Một thiết bị ghi thời gian xử lý Y nhận hai giá trị 3 ms hoặc 5 ms với xác suất bằng nhau 1/2. Gọi M<sub>n</sub> là trung bình của n phép đo độc lập. Dùng bất đẳng thức Chebyshev tìm số phép đo n nhỏ nhất để cận trên của P(|M<sub>n</sub> &minus; 4| &ge; 1/2) không vượt quá 1/100.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Hàm mật độ &amp; CDF (0,45đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>&int;<sub>0</sub><sup>2</sup> cx dx = 2c = 1 &rArr; <strong>c = 1/2</strong>.</li>
        <li>F(x) = 0 (x &lt; 0); &nbsp; x<sup>2</sup>/4 (0 &le; x &le; 2); &nbsp; 1 (x &gt; 2).</li>
        <li>E(X) = &int;<sub>0</sub><sup>2</sup> (x<sup>2</sup>/2) dx = <strong>4/3</strong>.</li>
        <li>Trung vị m: m<sup>2</sup>/4 = 1/2 &rArr; <strong>m = &radic;2</strong> (&approx; 1,414 &gt; 4/3).</li>
      </ul>
      <p><strong>2. Bất đẳng thức Chebyshev (0,35đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>E(Y) = 4; &nbsp; Var(Y) = 1/2(&minus;1)<sup>2</sup> + 1/2(1)<sup>2</sup> = 1 &rArr; Var(M<sub>n</sub>) = 1/n.</li>
        <li>P(|M<sub>n</sub> &minus; 4| &ge; 1/2) &le; (1/n) / (1/2)<sup>2</sup> = 4/n.</li>
        <li>Để 4/n &le; 1/100 &hArr; n &ge; <strong>400</strong>. Vậy cần ít nhất 400 phép đo.</li>
      </ul>`
  },
  // Nhóm 3: Tuần 9 - 11
  {
    id: 'e05', group: 3, tag: 'Tuần 9 & 11 · KTC & Kiểm định trung bình',
    title: 'Khoảng tin cậy t và kiểm định một trung bình tổng thể',
    prompt: `Dây chuyền đặt mục tiêu thời gian xử lý trung bình không vượt quá 50 giây. Lấy mẫu ngẫu nhiên n = 25 lượt độc lập từ tổng thể chuẩn thu được x&#772; = 52 giây, độ lệch chuẩn mẫu s = 5 giây. Cho t<sub>0,05; 24</sub> = 1,711 và t<sub>0,025; 24</sub> = 2,064.
      <ol class="list-decimal pl-5 space-y-1 mt-2">
        <li>Lập khoảng tin cậy hai phía 95% cho thời gian xử lý trung bình tổng thể &mu;.</li>
        <li>Kiểm định ở mức ý nghĩa 5% xem thời gian trung bình có <strong>vượt quá 50 giây</strong> hay không (viết H<sub>0</sub>, H<sub>A</sub>, tính t, ra quyết định và kết luận).</li>
        <li>Nếu từ đầu câu hỏi là thời gian trung bình có <strong>khác 50 giây</strong> hay không (kiểm định hai phía ở mức 5%), quyết định có thay đổi không?</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Khoảng tin cậy 95% (0,3đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>SE = s/&radic;n = 5/5 = 1 giây; &nbsp; df = 25 &minus; 1 = 24; &nbsp; t<sub>0,025; 24</sub> = 2,064.</li>
        <li>KTC 95%: 52 &plusmn; 2,064(1) = <strong>[49,936; 54,064] giây</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Kiểm định một phía mức 5% (0,3đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>H<sub>0</sub>: &mu; = 50; &nbsp; H<sub>A</sub>: &mu; &gt; 50.</li>
        <li>Thống kê kiểm định: t = (52 &minus; 50) / 1 = <strong>2,0</strong>.</li>
        <li>Vì t = 2,0 &gt; 1,711 &rArr; <strong>Bác bỏ H<sub>0</sub></strong>. Có đủ bằng chứng thống kê ở mức 5% cho thấy thời gian trung bình vượt quá 50 giây.</li>
      </ul>
      <p><strong>3. Kiểm định hai phía mức 5% (0,2đ):</strong> H<sub>A</sub>: &mu; &ne; 50. Vì |t| = 2,0 &lt; 2,064 &rArr; <strong>Không bác bỏ H<sub>0</sub></strong> (quyết định thay đổi, phù hợp với việc mốc 50 vẫn nằm trong KTC 95%).</p>`
  },
  {
    id: 'e06', group: 3, tag: 'Tuần 11 · Sai lầm loại I/II & Lực kiểm định',
    title: 'So sánh hai ngưỡng báo động theo tổn thất kỳ vọng',
    prompt: `Hai ngưỡng báo động có đặc tính sau (H<sub>0</sub>: dây chuyền bình thường):
      <table class="data-table">
        <tr><th>Ngưỡng</th><th>Báo động khi bình thường</th><th>Báo động khi lỗi mức vừa</th></tr>
        <tr><td>A</td><td>5%</td><td>80%</td></tr>
        <tr><td>B</td><td>10%</td><td>92%</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Xác định xác suất sai lầm loại I (&alpha;), sai lầm loại II (&beta;) và lực kiểm định của từng ngưỡng.</li>
        <li>Trong 1.000 ca gồm 900 ca bình thường và 100 ca lỗi mức vừa, tính số báo động giả (FP) và số bỏ sót (FN) kỳ vọng ở mỗi ngưỡng.</li>
        <li>Mỗi báo động giả tốn 1 đơn vị, mỗi ca bỏ sót tốn 10 đơn vị. Tính tổn thất kỳ vọng của mỗi ngưỡng và chọn ngưỡng tốt hơn. Nếu chi phí bỏ sót giảm còn 2 đơn vị thì chọn ngưỡng nào?</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Xác định &alpha;, &beta; và lực kiểm định (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Ngưỡng A: &alpha; = 5%; lực = 80% &rArr; &beta; = 20%.</li>
        <li>Ngưỡng B: &alpha; = 10%; lực = 92% &rArr; &beta; = 8%.</li>
      </ul>
      <p class="mb-2"><strong>2. Số FP và FN kỳ vọng trên 1.000 ca (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Ngưỡng A: FP = 900 &times; 0,05 = <strong>45</strong>; &nbsp; FN = 100 &times; 0,20 = <strong>20</strong>.</li>
        <li>Ngưỡng B: FP = 900 &times; 0,10 = <strong>90</strong>; &nbsp; FN = 100 &times; 0,08 = <strong>8</strong>.</li>
      </ul>
      <p><strong>3. Tính tổn thất kỳ vọng (0,3đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Khi bỏ sót tốn 10: L<sub>A</sub> = 45(1) + 20(10) = <strong>245</strong>; &nbsp; L<sub>B</sub> = 90(1) + 8(10) = <strong>170</strong> &rArr; Chọn <strong>ngưỡng B</strong>.</li>
        <li>Khi bỏ sót tốn 2: L<sub>A</sub> = 45(1) + 20(2) = <strong>85</strong>; &nbsp; L<sub>B</sub> = 90(1) + 8(2) = <strong>106</strong> &rArr; Chọn <strong>ngưỡng A</strong>.</li>
      </ul>`
  },
  // Nhóm 4: Tuần 12 - 13
  {
    id: 'e07', group: 4, tag: 'Tuần 12 · Kết quả tiềm năng',
    title: 'Tính tác động cá thể, ATE, ATT, ATC và so sánh chênh lệch quan sát',
    prompt: `Bảng giả định cho biết cả hai điểm tiềm năng dưới phương pháp mới Y(1) và cũ Y(0); Z = 1 là gán phương pháp mới:
      <table class="data-table">
        <tr><th>Sinh viên</th><th>Y(1)</th><th>Y(0)</th><th>Z</th></tr>
        <tr><td>A</td><td>80</td><td>70</td><td>1</td></tr>
        <tr><td>B</td><td>76</td><td>72</td><td>0</td></tr>
        <tr><td>C</td><td>68</td><td>70</td><td>1</td></tr>
        <tr><td>D</td><td>84</td><td>76</td><td>0</td></tr>
        <tr><td>E</td><td>78</td><td>72</td><td>1</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Xác định điểm quan sát và điểm phản thực của từng sinh viên.</li>
        <li>Tính tác động cá thể &tau;<sub>i</sub>, ATE, ATT và ATC. Kiểm tra quan hệ ATE = P(Z=1)&middot;ATT + P(Z=0)&middot;ATC.</li>
        <li>Tính chênh lệch điểm quan sát trung bình (mới trừ cũ) và so sánh với ATE.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Điểm quan sát (Y) và phản thực (0,2đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>A (Z=1): quan sát 80, phản thực 70; &nbsp; B (Z=0): quan sát 72, phản thực 76; &nbsp; C (Z=1): quan sát 68, phản thực 70; &nbsp; D (Z=0): quan sát 76, phản thực 84; &nbsp; E (Z=1): quan sát 78, phản thực 72.</li>
      </ul>
      <p class="mb-2"><strong>2. Tác động cá thể, ATE, ATT, ATC (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>&tau;<sub>i</sub> = Y(1) &minus; Y(0) lần lượt: A = +10; B = +4; C = &minus;2; D = +8; E = +6.</li>
        <li><strong>ATE</strong> = (10 + 4 &minus; 2 + 8 + 6) / 5 = 26 / 5 = <strong>5,2</strong>.</li>
        <li><strong>ATT</strong> (nhóm Z=1: A, C, E) = (10 &minus; 2 + 6) / 3 = <strong>14/3</strong> (&approx; 4,67).</li>
        <li><strong>ATC</strong> (nhóm Z=0: B, D) = (4 + 8) / 2 = <strong>6</strong>.</li>
        <li>Kiểm tra: (3/5)(14/3) + (2/5)(6) = 14/5 + 12/5 = 26/5 = 5,2 = ATE (đúng).</li>
      </ul>
      <p><strong>3. Chênh lệch điểm quan sát (0,2đ):</strong> Y&#772;<sub>1</sub> = (80+68+78)/3 = 226/3 &approx; 75,33; &nbsp; Y&#772;<sub>0</sub> = (72+76)/2 = 74 &rArr; Chênh lệch = 226/3 &minus; 74 = <strong>4/3</strong> (&approx; 1,33), thấp hơn hẳn ATE = 5,2 do khác biệt nền giữa hai nhóm.</p>`
  },
  {
    id: 'e08', group: 4, tag: 'Tuần 13 · Phân tầng & Thuần tập/Bệnh chứng',
    title: 'Chuẩn hóa theo tầng & So sánh RR, OR trong nghiên cứu quan sát',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Kết quả hồi phục theo nhóm tuổi: Dưới 50 tuổi (Mới: 72/80; Cũ: 171/190); Từ 50 trở lên (Mới: 40/120; Cũ: 22/60). Tính tỷ lệ hồi phục thô của mỗi nhóm và chênh lệch (Mới &minus; Cũ). Sau đó tính chênh lệch đã chuẩn hóa theo cơ cấu 60% dưới 50 tuổi và 40% từ 50 trở lên.</li>
        <li>Nghiên cứu I theo dõi 100 người phơi nhiễm bụi (20 mắc mới) và 200 người không phơi nhiễm (20 mắc mới). Gọi tên thiết kế nghiên cứu, tính hiệu nguy cơ (RD), tỷ số nguy cơ (RR) và tỷ số odds (OR).</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. So sánh thô và chuẩn hóa theo tuổi (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Tỷ lệ thô: Mới = (72+40)/(80+120) = 112/200 = <strong>56%</strong>; &nbsp; Cũ = (171+22)/(190+60) = 193/250 = <strong>77,2%</strong> &rArr; Chênh lệch thô = <strong>&minus;21,2 điểm %</strong>.</li>
        <li>Trong từng tầng: Dưới 50: Mới = 90%, Cũ = 90% (chênh lệch 0%); Từ 50 trở lên: Mới = 1/3 (&approx; 33,3%), Cũ = 22/60 = 11/30 (&approx; 36,7%, chênh lệch &minus;1/30 = &minus;3,33 điểm %).</li>
        <li>Chuẩn hóa (60% / 40%): Chênh lệch = 0,6(0) + 0,4(&minus;1/30) = <strong>&minus;2/150 = &minus;1/75</strong> (&approx; &minus;1,33 điểm %), khác biệt lớn so với chênh lệch thô do lệch cơ cấu tuổi.</li>
      </ul>
      <p><strong>2. Nghiên cứu I (0,4đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Thiết kế: <strong>Nghiên cứu thuần tập (Cohort study)</strong>.</li>
        <li>Nguy cơ phơi nhiễm R<sub>1</sub> = 20/100 = 0,2; &nbsp; Không phơi nhiễm R<sub>0</sub> = 20/200 = 0,1.</li>
        <li><strong>RD</strong> = 0,2 &minus; 0,1 = <strong>0,1</strong> (10 điểm %); &nbsp; <strong>RR</strong> = 0,2 / 0,1 = <strong>2</strong>.</li>
        <li><strong>OR</strong> = (20/80) / (20/180) = 180/80 = <strong>9/4 = 2,25</strong>.</li>
      </ul>`
  },
  // Nhóm 5: Tuần 14 - 15
  {
    id: 'e09', group: 5, tag: 'Tuần 15 · Hồi quy Logistic',
    title: 'Tính log-odds, odds, xác suất và tìm ngưỡng phân loại',
    prompt: `Mô hình hồi quy logistic cho log-odds của biến cố hoàn tất tác vụ là <strong>&minus;4 + 0,08x</strong>, với x là điểm kỹ năng. Cho biết e<sup>0,8</sup> &approx; 2,23 và ln(3) &approx; 1,10.
      <ol class="list-decimal pl-5 space-y-1 mt-2">
        <li>Tính log-odds, odds và xác suất hoàn tất p&#770; tại x = 40, x = 50 và x = 60.</li>
        <li>Tính tỷ số odds sau/trước cho mỗi bước tăng 10 điểm (40&rarr;50 và 50&rarr;60). Tỷ số này có giữ nguyên không?</li>
        <li>Nếu hệ thống chỉ gán nhãn hoàn tất khi p&#770; &ge; 0,75, tìm điểm nguyên x nhỏ nhất đáp ứng ngưỡng.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Bảng giá trị tại x = 40, 50, 60 (0,35đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>x = 40: log-odds = &minus;0,8; &nbsp; odds = e<sup>&minus;0,8</sup> &approx; 1/2,23 &approx; 0,448; &nbsp; p&#770; = 1/(1 + e<sup>0,8</sup>) &approx; 1/3,23 &approx; <strong>0,310</strong>.</li>
        <li>x = 50: log-odds = 0; &nbsp; odds = e<sup>0</sup> = <strong>1</strong>; &nbsp; p&#770; = <strong>0,5</strong>.</li>
        <li>x = 60: log-odds = +0,8; &nbsp; odds = e<sup>0,8</sup> &approx; <strong>2,23</strong>; &nbsp; p&#770; = 2,23/3,23 &approx; <strong>0,690</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Tỷ số odds mỗi khi tăng 10 điểm (0,2đ):</strong> Cả hai bước (40&rarr;50 và 50&rarr;60) đều có tỷ số odds = e<sup>0,08 &times; 10</sup> = <strong>e<sup>0,8</sup> &approx; 2,23</strong> (luôn giữ nguyên, trong khi chênh lệch xác suất thay đổi).</p>
      <p><strong>3. Tìm điểm nguyên nhỏ nhất để p&#770; &ge; 0,75 (0,25đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>p&#770; &ge; 0,75 &hArr; odds = p&#770;/(1&minus;p&#770;) &ge; 3 &hArr; &minus;4 + 0,08x &ge; ln(3) &approx; 1,10.</li>
        <li>0,08x &ge; 5,10 &hArr; x &ge; 5,10 / 0,08 = 63,75 &rArr; điểm nguyên nhỏ nhất là <strong>x = 64</strong>.</li>
      </ul>`
  },
  {
    id: 'e10', group: 5, tag: 'Tuần 14 & 15 · RSE, R² & Ma trận nhầm lẫn',
    title: 'Đánh giá mô hình hồi quy (R², RSE) và phân loại theo chi phí',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Hai mô hình hồi quy đơn có hệ số chặn khớp trên hai mẫu: Mẫu A (n = 32, RSS = 120, TSS = 600); Mẫu B (n = 12, RSS = 90, TSS = 450), đơn vị thời gian là giây. Tính R<sup>2</sup> và RSE cho từng mẫu (ghi rõ đơn vị) rồi giải thích vì sao cùng R<sup>2</sup> nhưng RSE khác nhau.</li>
        <li>Đánh giá 8 giao dịch với xác suất dự đoán: [0,12; 0,33; 0,45; 0,52; 0,60; 0,71; 0,28; 0,88] và nhãn thật tương ứng: [0, 0, 1, 0, 1, 1, 1, 1]. Gán nhãn 1 khi xác suất &ge; ngưỡng. Với ngưỡng 0,5 và ngưỡng 0,4, tính Precision, Recall và tổng tổn thất biết mỗi FP tốn 2 đơn vị, mỗi FN tốn 10 đơn vị.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Tính R<sup>2</sup> và RSE (0,35đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Mẫu A: R<sup>2</sup> = 1 &minus; 120/600 = <strong>0,80</strong> (không đơn vị); &nbsp; RSE<sub>A</sub> = &radic;(120/30) = &radic;4 = <strong>2 giây</strong>.</li>
        <li>Mẫu B: R<sup>2</sup> = 1 &minus; 90/450 = <strong>0,80</strong>; &nbsp; RSE<sub>B</sub> = &radic;(90/10) = &radic;9 = <strong>3 giây</strong>.</li>
        <li>Giải thích: R<sup>2</sup> chỉ đo tỷ phần biến thiên giải thích được, còn RSE phụ thuộc tỷ số RSS/(n&minus;2) (quy mô sai số bình phương và bậc tự do).</li>
      </ul>
      <p><strong>2. Phân loại tại ngưỡng 0,5 và 0,4 (0,45đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li><strong>Ngưỡng 0,5:</strong> Dự đoán 1 ở các giao dịch {4, 5, 6, 8} &rArr; TP = 3, FP = 1 (gd 4), FN = 2 (gd 3, 7), TN = 2. Precision = <strong>3/4</strong>; Recall = <strong>3/5</strong>; Tổn thất = 1(2) + 2(10) = <strong>22</strong>.</li>
        <li><strong>Ngưỡng 0,4:</strong> Giao dịch 3 (0,45) đổi từ 0 sang 1 &rArr; TP = 4, FP = 1, FN = 1 (gd 7), TN = 2. Precision = <strong>4/5</strong>; Recall = <strong>4/5</strong>; Tổn thất = 1(2) + 1(10) = <strong>12</strong> (tốt hơn).</li>
      </ul>`
  },

  // --- BỔ SUNG TỪ ĐỀ GIỚI HẠN ÔN THI CUỐI KỲ (MỖI NHÓM +1 CÂU) ---
  {
    id: 'e11', group: 1, tag: 'Tuần 3 · Nghịch lý Simpson (Mẫu 3.3)',
    title: 'Khôi phục bảng tần số và so sánh tỷ lệ gian lận theo vùng',
    prompt: `Bảng thống kê giao dịch ghi số vụ gian lận trên tổng số giao dịch:
      <table class="data-table">
        <tr><th>Phạm vi</th><th>Điện thoại</th><th>Máy tính</th></tr>
        <tr><td>Toàn bộ</td><td>24 / 800</td><td>4 / 400</td></tr>
        <tr><td>Miền Bắc</td><td>2 / 200</td><td>2 / 100</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Khôi phục số vụ gian lận và tổng giao dịch <strong>ngoài miền Bắc</strong> cho từng thiết bị.</li>
        <li>Tính tỷ lệ gian lận của từng thiết bị trong miền Bắc, ngoài miền Bắc và toàn bộ dữ liệu. Chỉ ra phạm vi nào có hướng so sánh ngược lại.</li>
        <li>Giải thích ngắn gọn vì sao lọc bỏ toàn bộ giao dịch hợp lệ trước khi nhóm làm mất khả năng tính tỷ lệ gian lận.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Khôi phục ngoài miền Bắc (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Điện thoại: 24 &minus; 2 = <strong>22</strong> vụ trên 800 &minus; 200 = <strong>600</strong> giao dịch.</li>
        <li>Máy tính: 4 &minus; 2 = <strong>2</strong> vụ trên 400 &minus; 100 = <strong>300</strong> giao dịch.</li>
      </ul>
      <p class="mb-2"><strong>2. So sánh tỷ lệ gian lận (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Toàn bộ: Điện thoại = 24/800 = <strong>3%</strong>; Máy tính = 4/400 = <strong>1%</strong> (Điện thoại cao hơn).</li>
        <li>Ngoài miền Bắc: Điện thoại = 22/600 = 11/300 &approx; <strong>3,67%</strong>; Máy tính = 2/300 &approx; <strong>0,67%</strong> (Điện thoại cao hơn).</li>
        <li>Miền Bắc: Điện thoại = 2/200 = <strong>1%</strong>; Máy tính = 2/100 = <strong>2%</strong> (Máy tính cao hơn &rarr; hướng so sánh ngược lại!).</li>
      </ul>
      <p><strong>3. Hậu quả khi lọc bỏ giao dịch hợp lệ (0,15đ):</strong> Mất mẫu số (tổng giao dịch của từng cặp vùng &ndash; thiết bị), chỉ còn đếm được số vụ gian lận.</p>`
  },
  {
    id: 'e12', group: 2, tag: 'Tuần 6 · Poisson có điều kiện & Siêu bội (Mẫu 6.2 & 6.3)',
    title: 'Xác suất có điều kiện của Poisson và so sánh có/không hoàn lại',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Số cuộc gọi trong một giờ X tuân theo Poisson(3). Tính P(X = 2), P(X &ge; 2), P(X = 2 | X &ge; 1) và P(X = 2 | X &ge; 2) (giữ dạng chứa e<sup>&minus;3</sup>). So sánh hai xác suất có điều kiện.</li>
        <li>Một lô có 40 sản phẩm gồm 6 lỗi. Kiểm tra 5 lượt. Nêu phân phối và viết biểu thức tính P(X = 1) cho hai quy trình: có hoàn lại và không hoàn lại.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Phân phối Poisson(3) (0,5đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>P(X = 0) = e<sup>&minus;3</sup>; P(X = 1) = 3e<sup>&minus;3</sup>; P(X = 2) = <strong>(9/2)e<sup>&minus;3</sup></strong>.</li>
        <li>P(X &ge; 1) = 1 &minus; e<sup>&minus;3</sup>; P(X &ge; 2) = <strong>1 &minus; 4e<sup>&minus;3</sup></strong>.</li>
        <li>P(X = 2 | X &ge; 1) = (4,5 e<sup>&minus;3</sup>) / (1 &minus; e<sup>&minus;3</sup>); P(X = 2 | X &ge; 2) = (4,5 e<sup>&minus;3</sup>) / (1 &minus; 4e<sup>&minus;3</sup>).</li>
        <li>Vì 1 &minus; 4e<sup>&minus;3</sup> &lt; 1 &minus; e<sup>&minus;3</sup> nên P(X = 2 | X &ge; 2) &gt; P(X = 2 | X &ge; 1).</li>
      </ul>
      <p><strong>2. Có hoàn lại và không hoàn lại (0,3đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Có hoàn lại: X ~ Binomial(5; 6/40) &rArr; P(X = 1) = C(5, 1)&middot;(0,15)<sup>1</sup>(0,85)<sup>4</sup>.</li>
        <li>Không hoàn lại: X ~ Hypergeometric(40, 6, 5) &rArr; P(X = 1) = [C(6, 1)&middot;C(34, 4)] / C(40, 5).</li>
      </ul>`
  },
  {
    id: 'e13', group: 3, tag: 'Tuần 10 · Bootstrap & p-value (Mẫu 10.1 & 10.3)',
    title: 'Phân phối bootstrap chính xác và kiểm định đồng xu bằng p-value',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Mẫu gồm 3 sinh viên độc lập: (1, 1, 4) giờ tự học. Gọi K là số lần rút trúng vị trí mang giá trị 4 trong một mẫu bootstrap cỡ 3. Lập bảng giá trị K, trung bình mẫu bootstrap và xác suất tương ứng; kiểm tra kỳ vọng trung bình bootstrap bằng trung bình mẫu gốc.</li>
        <li>Kiểm định đồng xu cân đối H<sub>0</sub>: p = 1/2 sau 20 lần tung được 16 mặt ngửa. Biết số dãy cho 16, 17, 18, 19, 20 mặt ngửa là 4845, 1140, 190, 20, 1 trên tổng 2<sup>20</sup> = 1.048.576. Tính giá trị p một phía (H<sub>A</sub>: p &gt; 1/2) và hai phía (H<sub>A</sub>: p &ne; 1/2), rồi kết luận ở mức &alpha; = 0,01.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Bootstrap trên (1, 1, 4) (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Có 3<sup>3</sup> = 27 dãy rút có thứ tự. K ~ Binomial(3, 1/3).</li>
        <li>K = 0: TB = 1, P = 8/27; K = 1: TB = 2, P = 12/27; K = 2: TB = 3, P = 6/27; K = 3: TB = 4, P = 1/27.</li>
        <li>E(TB*) = (8&middot;1 + 12&middot;2 + 6&middot;3 + 1&middot;4) / 27 = 54/27 = <strong>2</strong>, bằng trung bình mẫu gốc (1+1+4)/3 = 2.</li>
      </ul>
      <p><strong>2. Giá trị p tung xu (0,4đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Tổng số dãy đuôi phải: 4845 + 1140 + 190 + 20 + 1 = <strong>6.196</strong>.</li>
        <li>p một phía = 6.196 / 1.048.576 &approx; <strong>0,00591</strong> &lt; 0,01 &rArr; <strong>Bác bỏ H<sub>0</sub></strong>.</li>
        <li>p hai phía = 2 &times; 6.196 / 1.048.576 = 12.392 / 1.048.576 &approx; <strong>0,01182</strong> &gt; 0,01 &rArr; <strong>Không bác bỏ H<sub>0</sub></strong>.</li>
      </ul>`
  },
  {
    id: 'e14', group: 4, tag: 'Tuần 13 · Kiểm định A/B hai tỷ lệ (Mẫu 13.4)',
    title: 'So sánh và kiểm định z hai tỷ lệ chuyển đổi trong thí nghiệm A/B',
    prompt: `Một thử nghiệm A/B gán ngẫu nhiên độc lập 1.200 người dùng vào mỗi giao diện: Giao diện A có 90 người hoàn tất; Giao diện B có 126 người hoàn tất. Cho &radic;0,0001365 &approx; 0,01168.
      <ol class="list-decimal pl-5 space-y-1 mt-2">
        <li>Tính tỷ lệ hoàn tất từng giao diện, chênh lệch tuyệt đối (B &minus; A) theo điểm % và mức tăng tương đối so với A.</li>
        <li>Viết H<sub>0</sub>, H<sub>A</sub> hai phía và tính tỷ lệ hoàn tất gộp dưới H<sub>0</sub>. Kiểm tra điều kiện xấp xỉ chuẩn (np, n(1&minus;p) &ge; 10).</li>
        <li>Tính sai số chuẩn gộp, thống kê z và kết luận ở mức ý nghĩa 5% (ngưỡng 1,96).</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Tỷ lệ và chênh lệch (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>p&#770;<sub>A</sub> = 90/1200 = <strong>7,5%</strong>; p&#770;<sub>B</sub> = 126/1200 = <strong>10,5%</strong>.</li>
        <li>Chênh lệch tuyệt đối: 10,5% &minus; 7,5% = <strong>3 điểm %</strong>. Mức tăng tương đối: 3% / 7,5% = <strong>40%</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Giả thuyết và tỷ lệ gộp (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>H<sub>0</sub>: p<sub>A</sub> = p<sub>B</sub>; H<sub>A</sub>: p<sub>A</sub> &ne; p<sub>B</sub>.</li>
        <li>p&#770;<sub>pool</sub> = (90 + 126) / 2400 = 216/2400 = <strong>0,09</strong>.</li>
        <li>Kỳ vọng mỗi nhóm: hoàn tất = 1200 &times; 0,09 = 108 &ge; 10; không hoàn tất = 1092 &ge; 10 (thỏa mãn).</li>
      </ul>
      <p><strong>3. Thống kê z và kết luận (0,3đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>SE<sub>pool</sub> = &radic;[0,09 &times; 0,91 &times; (1/1200 + 1/1200)] = &radic;0,0001365 &approx; <strong>0,01168</strong>.</li>
        <li>z = (0,105 &minus; 0,075) / 0,01168 &approx; <strong>2,57</strong>.</li>
        <li>Vì |z| = 2,57 &gt; 1,96 &rArr; <strong>Bác bỏ H<sub>0</sub></strong> ở mức 5%, có bằng chứng giao diện B khác A về tỷ lệ hoàn tất.</li>
      </ul>`
  },
  {
    id: 'e15', group: 5, tag: 'Tuần 14 & 15 · RSS, R² & Quá khớp (Mẫu 14.2 & 15.1)',
    title: 'So sánh mô hình bằng RSS, R² và nhận diện quá khớp qua RMSE ngoài mẫu',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Trên 5 quan sát có khối lượng thật (kg): [3, 5, 4, 6, 7], Mô hình A dự đoán [2,6; 5,4; 4,3; 5,5; 7,2] và Mô hình B dự đoán [4, 5, 5, 5, 6]. Tính RSS của mỗi mô hình, TSS và R<sup>2</sup> tương ứng.</li>
        <li>Bảng RMSE (giây) các mô hình đa thức trên tập huấn luyện và tập ngoài mẫu (100 quan sát): Bậc 1 (0,80 / 0,84), Bậc 2 (0,41 / 0,47), Bậc 4 (0,22 / 0,25), Bậc 8 (0,09 / 1,90), Bậc 12 (0,02 / 9,70). Xác định bước tăng bậc đầu tiên biểu hiện quá khớp và tính RSS ngoài mẫu của bậc 4 và bậc 8.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. So sánh RSS và R<sup>2</sup> (0,45đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>y&#772; = (3+5+4+6+7)/5 = 5 &rArr; TSS = 4 + 0 + 1 + 1 + 4 = <strong>10 kg<sup>2</sup></strong>.</li>
        <li>Mô hình A: phần dư [+0,4; &minus;0,4; &minus;0,3; +0,5; &minus;0,2] &rArr; RSS<sub>A</sub> = 0,16 + 0,16 + 0,09 + 0,25 + 0,04 = <strong>0,70</strong> &rArr; R<sup>2</sup><sub>A</sub> = 1 &minus; 0,70/10 = <strong>0,93</strong>.</li>
        <li>Mô hình B: phần dư [&minus;1; 0; &minus;1; +1; +1] &rArr; RSS<sub>B</sub> = <strong>4,0</strong> &rArr; R<sup>2</sup><sub>B</sub> = 1 &minus; 4/10 = <strong>0,60</strong>.</li>
      </ul>
      <p><strong>2. Quá khớp và RSS ngoài mẫu (0,35đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Bước tăng bậc đầu tiên huấn luyện giảm nhưng ngoài mẫu tăng là <strong>từ bậc 4 sang bậc 8</strong> (0,22 &rarr; 0,09 nhưng 0,25 &rarr; 1,90).</li>
        <li>RSS = n &times; RMSE<sup>2</sup>: Bậc 4 có RSS = 100 &times; 0,25<sup>2</sup> = <strong>6,25 giây<sup>2</sup></strong>; Bậc 8 có RSS = 100 &times; 1,90<sup>2</sup> = <strong>361 giây<sup>2</sup></strong>.</li>
      </ul>`
  }
];
