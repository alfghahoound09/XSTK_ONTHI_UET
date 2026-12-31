// =========================================================================
// NGÂN HÀNG CÂU HỎI TỰ LUẬN (ESSAY_BANK - 30 CÂU: 5 NHÓM, 7/7/6/6/4)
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
  },

  // --- BỔ SUNG ĐỦ CÁC DẠNG MẪU ÔN THI CUỐI KỲ (e16 -> e30) ---
  {
    id: 'e16', group: 1, tag: 'Tuần 2 · Bảng tần số & Phương sai mẫu (Mẫu 2.1 & 2.2)',
    title: 'Tỷ lệ có điều kiện học bổng và so sánh phương sai mẫu hai máy',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Một khoa xét học bổng hai chương trình: Chương trình A (72 được, 48 không được); Chương trình B (98 được, 182 không được). Tính tỷ lệ được học bổng trong từng chương trình, tỷ lệ hồ sơ thuộc A trong số người <strong>được</strong> học bổng, và tỷ lệ được chung giả định hai chương trình có số hồ sơ bằng nhau.</li>
        <li>Năm phép đo nhiệt độ (&deg;C) của hai máy: Máy A (68, 70, 71, 72, 74); Máy B (62, 64, 66, 80, 88). Với từng máy, tính trung bình, trung vị, tổng bình phương độ lệch (SS) và phương sai mẫu s<sup>2</sup> (ghi rõ đơn vị). Máy nào ổn định hơn?</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Bảng tần số học bổng (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Tổng: A có 120 hồ sơ, B có 280 hồ sơ; được = 170, không = 230, cả khoa = 400.</li>
        <li>Tỷ lệ được trong A: 72/120 = <strong>60%</strong>; trong B: 98/280 = <strong>35%</strong>.</li>
        <li>Trong số được học bổng, tỷ lệ thuộc A: 72/170 = <strong>36/85</strong> (&approx; 42,35%).</li>
        <li>Nếu hai chương trình bằng số hồ sơ: (0,60 + 0,35)/2 = <strong>47,5%</strong> (khác tỷ lệ chung gốc 170/400 = 42,5% do trọng số thay đổi).</li>
      </ul>
      <p><strong>2. So sánh phương sai mẫu (0,4đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Máy A: TB = <strong>71 &deg;C</strong>, TV = <strong>71 &deg;C</strong>; SS<sub>A</sub> = 9 + 1 + 0 + 1 + 9 = <strong>20</strong>; s<sup>2</sup><sub>A</sub> = 20/4 = <strong>5 (&deg;C)<sup>2</sup></strong>.</li>
        <li>Máy B: TB = <strong>72 &deg;C</strong>, TV = <strong>66 &deg;C</strong>; SS<sub>B</sub> = 100 + 64 + 36 + 64 + 256 = <strong>520</strong>; s<sup>2</sup><sub>B</sub> = 520/4 = <strong>130 (&deg;C)<sup>2</sup></strong>.</li>
        <li>Kết luận: Máy A ổn định hơn vì phương sai mẫu nhỏ hơn nhiều (5 &lt; 130).</li>
      </ul>`
  },
  {
    id: 'e17', group: 1, tag: 'Tuần 3 & 4 · Cắt trục & Tương quan phi tuyến (Mẫu 3.1 & 4.3)',
    title: 'Đánh giá phóng đại do cắt trục và tương quan Pearson với y = x²',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Doanh thu hai năm là 98 và 102 tỷ đồng. Một báo cáo vẽ biểu đồ cột có đáy trục tung tại 97 tỷ đồng. Tính phần trăm tăng doanh thu thực tế, tỷ số chiều cao nhìn thấy năm 2 so với năm 1 khi đáy ở 97 tỷ, và tìm giới hạn dưới h &lt; 98 để cột năm 2 cao gấp đúng 3 lần cột năm 1.</li>
        <li>Cho 5 điểm với x = &minus;2, &minus;1, 0, 1, 2 và y = x<sup>2</sup>. Tính hệ số tương quan Pearson r của cả 5 điểm, lập đường hồi quy tuyến tính y&#770; theo x, và tính S<sub>xy</sub> khi chỉ giữ 3 điểm có x &ge; 0.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Biểu đồ cột cắt trục (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Tăng thực tế: (102 &minus; 98)/98 = 4/98 = <strong>2/49 (&approx; 4,08%)</strong>.</li>
        <li>Khi đáy ở 97 tỷ: chiều cao nhìn thấy là 1 và 5 &rArr; tỷ số = <strong>5</strong> (phóng đại mức tăng).</li>
        <li>Để (102 &minus; h)/(98 &minus; h) = 3 &hArr; 102 &minus; h = 294 &minus; 3h &hArr; 2h = 192 &hArr; <strong>h = 96 tỷ đồng</strong>.</li>
      </ul>
      <p><strong>2. Quan hệ phi tuyến y = x<sup>2</sup> (0,4đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>5 cặp (&minus;2, 4), (&minus;1, 1), (0, 0), (1, 1), (2, 4) có x&#772; = 0, y&#772; = 2.</li>
        <li>S<sub>xy</sub> = (&minus;2)(2) + (&minus;1)(&minus;1) + 0(&minus;2) + 1(&minus;1) + 2(2) = <strong>0</strong> &rArr; <strong>r = 0</strong> (chỉ đo liên hệ tuyến tính, không chứng minh độc lập).</li>
        <li>Đường hồi quy: b<sub>1</sub> = 0, b<sub>0</sub> = y&#772; = 2 &rArr; <strong>y&#770; = 2</strong> (phần dư tại x = 0 là &minus;2, tại x = 2 là +2).</li>
        <li>Khi giữ 3 cặp (0, 0), (1, 1), (2, 4): x&#772; = 1, y&#772; = 5/3 &rArr; S<sub>xy</sub> = (&minus;1)(&minus;5/3) + 0(&minus;2/3) + 1(7/3) = 12/3 = <strong>4 &gt; 0</strong> (tương quan dương).</li>
      </ul>`
  },
  {
    id: 'e18', group: 1, tag: 'Tuần 4 · Hồi quy biến chỉ báo (Mẫu 4.2)',
    title: 'Lập và giải hệ phương trình chuẩn cho hồi quy có biến chỉ báo',
    prompt: `Bốn cuốn sách (x: thể tích tính theo 100 cm<sup>3</sup>; y: khối lượng tính theo 100 g; D = 1 bìa cứng, D = 0 bìa mềm):
      <table class="data-table">
        <tr><th>Cuốn</th><th>x</th><th>y</th><th>Bìa (D)</th></tr>
        <tr><td>I</td><td>1</td><td>2</td><td>Mềm (0)</td></tr>
        <tr><td>II</td><td>3</td><td>4</td><td>Mềm (0)</td></tr>
        <tr><td>III</td><td>1</td><td>3</td><td>Cứng (1)</td></tr>
        <tr><td>IV</td><td>3</td><td>9</td><td>Cứng (1)</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Với mô hình y&#770; = a + bx + cD, viết 4 phần dư e<sub>i</sub> và thay vào 3 điều kiện bình phương tối thiểu (&sum;e<sub>i</sub> = 0, &sum;x<sub>i</sub>e<sub>i</sub> = 0, &sum;D<sub>i</sub>e<sub>i</sub> = 0) để lập hệ 3 phương trình.</li>
        <li>Giải hệ tìm a, b, c; viết đường dự đoán riêng cho bìa mềm và bìa cứng; diễn giải hệ số c bằng gam; tính SSE của mô hình chung.</li>
        <li>Khớp riêng một đường thẳng qua 2 điểm của từng loại bìa và so sánh hệ số góc, SSE với mô hình chung.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Lập hệ 3 phương trình chuẩn (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>&sum;e<sub>i</sub> = 0 &hArr; <strong>4a + 8b + 2c = 18</strong>.</li>
        <li>&sum;x<sub>i</sub>e<sub>i</sub> = 0 &hArr; <strong>8a + 20b + 4c = 44</strong>.</li>
        <li>&sum;D<sub>i</sub>e<sub>i</sub> = 0 &hArr; <strong>2a + 4b + 2c = 12</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Giải hệ và tính SSE (0,35đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Trừ PT(3) khỏi PT(1): 2a + 4b = 6 &rArr; a + 2b = 3. Thay vào PT(1): 2c = 6 &rArr; <strong>c = 3</strong>.</li>
        <li>Thay c = 3 vào PT(2): 8a + 20b = 32 &hArr; 2a + 5b = 8. Trừ (2a + 4b = 6) &rArr; <strong>b = 2</strong>, <strong>a = &minus;1</strong>.</li>
        <li>Bìa mềm (D = 0): <strong>y&#770; = &minus;1 + 2x</strong>; Bìa cứng (D = 1): <strong>y&#770; = 2 + 2x</strong>.</li>
        <li>Diễn giải c = 3: giữ cùng thể tích, sách bìa cứng được khớp nặng hơn bìa mềm khoảng <strong>300 g</strong>.</li>
        <li>4 phần dư: (+1; &minus;1; &minus;1; +1) &rArr; <strong>SSE = 4</strong> (đơn vị (100 g)<sup>2</sup>).</li>
      </ul>
      <p><strong>3. Khớp riêng từng loại bìa (0,2đ):</strong> Bìa mềm qua (1, 2), (3, 4) có y = x + 1 (hệ số góc 1); bìa cứng qua (1, 3), (3, 9) có y = 3x (hệ số góc 3). Hai đường đi đúng qua 4 điểm nên <strong>SSE = 0</strong>. Mô hình chung buộc hai nhóm dùng chung hệ số góc b = 2 nên còn sai số (SSE = 4).</p>`
  },
  {
    id: 'e19', group: 2, tag: 'Tuần 5 · Độc lập, xung khắc & Rút bi (Mẫu 5.1 & 5.2)',
    title: 'Bảng liên hợp kiểm tra độc lập/xung khắc và cây xác suất có/không hoàn lại',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Trong 100 mối hàn, người A đánh dấu 20, người B đánh dấu 30 và cả hai cùng đánh dấu 6. Lập bảng 2&times;2, tính xác suất một mối hàn được đúng 1 người đánh dấu, và xét xem A, B có độc lập hay xung khắc không. Nếu không có mối hàn nào bị đánh dấu kép thì kết luận thế nào?</li>
        <li>Một hộp có 6 bi trắng và 9 bi đen. Rút liên tiếp 2 bi <strong>không hoàn lại</strong>: tính xác suất có đúng 1 bi trắng và P(2 bi trắng | có ít nhất 1 bi trắng). Lặp lại phép tính nếu <strong>có hoàn lại</strong>.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Bảng 2&times;2 mối hàn (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Ô: (A, B) = 6; (A, B<sup>c</sup>) = 14; (A<sup>c</sup>, B) = 24; (A<sup>c</sup>, B<sup>c</sup>) = 56.</li>
        <li>Đúng 1 người đánh dấu: (14 + 24)/100 = <strong>0,38</strong>.</li>
        <li>P(A &cap; B) = 0,06 = 0,20 &times; 0,30 = P(A)P(B) &rArr; <strong>độc lập</strong>; vì P(A &cap; B) &ne; 0 nên <strong>không xung khắc</strong>.</li>
        <li>Nếu giao bằng 0: P(A &cup; B) = 0,2 + 0,3 = <strong>0,50</strong>; lúc đó xung khắc nên <strong>không độc lập</strong> (0 &ne; 0,06).</li>
      </ul>
      <p><strong>2. Rút 2 bi (0,4đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li><strong>Không hoàn lại:</strong> P(đúng 1 trắng) = (6/15)(9/14) + (9/15)(6/14) = 108/210 = <strong>18/35</strong>. P(2 trắng) = 30/210 = 1/7; P(&ge; 1 trắng) = 1 &minus; 72/210 = 138/210 &rArr; P(2T | &ge; 1T) = 30/138 = <strong>5/23</strong>.</li>
        <li><strong>Có hoàn lại:</strong> P(đúng 1 trắng) = 2(6/15)(9/15) = <strong>12/25 = 0,48</strong>. P(2T | &ge; 1T) = (4/25) / (1 &minus; 9/25) = 4/16 = <strong>1/4 = 0,25</strong>.</li>
      </ul>`
  },
  {
    id: 'e20', group: 2, tag: 'Tuần 5 · Xác suất toàn phần & Bayes 3 nguồn (Mẫu 5.3)',
    title: 'Xác suất toàn phần và công thức Bayes theo tham số d',
    prompt: `Kho có 20 phiếu cấu hình (d là số nguyên từ 0 đến 9). Chọn ngẫu nhiên 1 phiếu rồi kiểm tra 1 linh kiện theo nguồn ghi trên phiếu:
      <table class="data-table">
        <tr><th>Nguồn</th><th>Số phiếu</th><th>Xác suất phát hiện lỗi</th></tr>
        <tr><td>A</td><td>d + 1</td><td>1/2</td></tr>
        <tr><td>B</td><td>9</td><td>1/3</td></tr>
        <tr><td>C</td><td>10 &minus; d</td><td>1/4</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Gọi F là biến cố phát hiện lỗi. Tính xác suất ba biến cố xung khắc (A &cap; F), (B &cap; F), (C &cap; F) theo d.</li>
        <li>Tính P(F) và xác suất hậu nghiệm P(A | F) theo d.</li>
        <li>Tìm tất cả giá trị nguyên d &isin; {0, ..., 9} sao cho P(A | F) &gt; P(C | F). Giải thích vì sao có thể so sánh trực tiếp hai tử số.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Ba biến cố giao xung khắc (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>P(A &cap; F) = [(d + 1)/20]&middot;(1/2) = <strong>(d + 1)/40</strong>.</li>
        <li>P(B &cap; F) = (9/20)&middot;(1/3) = <strong>3/20 = 6/40</strong>.</li>
        <li>P(C &cap; F) = [(10 &minus; d)/20]&middot;(1/4) = <strong>(10 &minus; d)/80</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Xác suất toàn phần và hậu nghiệm (0,3đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>P(F) = [2(d + 1) + 12 + (10 &minus; d)] / 80 = <strong>(d + 24)/80</strong>.</li>
        <li>P(A | F) = P(A &cap; F) / P(F) = [(d + 1)/40] / [(d + 24)/80] = <strong>2(d + 1) / (d + 24)</strong>.</li>
      </ul>
      <p><strong>3. Tìm d để P(A | F) &gt; P(C | F) (0,25đ):</strong> Vì hai xác suất hậu nghiệm có chung mẫu số dương P(F), chỉ cần so sánh hai tử số: (d + 1)/40 &gt; (10 &minus; d)/80 &hArr; 2d + 2 &gt; 10 &minus; d &hArr; 3d &gt; 8 &hArr; d &ge; 3. Vậy <strong>d &isin; {3, 4, 5, 6, 7, 8, 9}</strong>.</p>`
  },
  {
    id: 'e21', group: 2, tag: 'Tuần 6 & 7 · CDF/PMF & Đều so với Chuẩn (Mẫu 6.1 & 7.2)',
    title: 'Phân phối của max hai xúc xắc và so sánh phân phối đều với chuẩn',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Gieo hai xúc xắc 6 mặt cân đối độc lập; gọi M là giá trị lớn nhất của hai mặt. Lập bảng CDF F<sub>M</sub>(k) = P(M &le; k) và PMF P(M = k) với k = 1, ..., 6. Tính P(2 &lt; M &le; 5) và P(M = 5 | M &le; 5).</li>
        <li>Hai dây chuyền đều có trung bình 10 giây: A ~ Uniform[8, 12], B ~ N(10, 1<sup>2</sup>). Cho &Phi;(1) = 0,8413 và &Phi;(2) = 0,9772. Tính P(X &gt; 11), P(X &gt; 12) và P(9 &le; X &le; 11) cho mỗi dây chuyền; đánh giá xem dây chuyền nào đạt yêu cầu ít nhất 70% lượt nằm trong [9, 11].</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Phân phối của M = max(X<sub>1</sub>, X<sub>2</sub>) (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>F<sub>M</sub>(k) = k<sup>2</sup>/36: lần lượt 1/36, 4/36, 9/36, 16/36, 25/36, 36/36.</li>
        <li>PMF P(M = k) = F<sub>M</sub>(k) &minus; F<sub>M</sub>(k &minus; 1) = (2k &minus; 1)/36: lần lượt <strong>1/36, 3/36, 5/36, 7/36, 9/36, 11/36</strong> (tổng = 1).</li>
        <li>P(2 &lt; M &le; 5) = F<sub>M</sub>(5) &minus; F<sub>M</sub>(2) = 21/36 = <strong>7/12</strong>.</li>
        <li>P(M = 5 | M &le; 5) = (9/36) / (25/36) = <strong>9/25 = 0,36</strong>.</li>
      </ul>
      <p><strong>2. So sánh Đều và Chuẩn (0,4đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li><strong>Dây chuyền A (Uniform[8, 12]):</strong> P(X &gt; 11) = 1/4 = <strong>0,25</strong>; P(X &gt; 12) = <strong>0</strong>; P(9 &le; X &le; 11) = 2/4 = <strong>0,50 (50%)</strong>.</li>
        <li><strong>Dây chuyền B (N(10, 1<sup>2</sup>)):</strong> P(X &gt; 11) = 1 &minus; &Phi;(1) = <strong>0,1587</strong>; P(X &gt; 12) = 1 &minus; &Phi;(2) = <strong>0,0228</strong>; P(9 &le; X &le; 11) = 2&Phi;(1) &minus; 1 = <strong>0,6826 (68,26%)</strong>.</li>
        <li>Kết luận: <strong>Cả hai dây chuyền đều chưa đạt</strong> ngưỡng 70% lượt nằm trong [9, 11] (A: 50%, B: 68,26%).</li>
      </ul>`
  },
  {
    id: 'e22', group: 2, tag: 'Tuần 8 · Tích hợp mô tả & Siêu bội (Mẫu 8.1)',
    title: 'Thống kê mô tả, xác suất có điều kiện và PMF rút thẻ không hoàn lại',
    prompt: `Bảng ghi số phút gián đoạn dịch vụ mỗi ngày:
      <table class="data-table">
        <tr><th>Số phút</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
        <tr><th>Số ngày</th><td>5</td><td>2</td><td>2</td><td>1</td><td>0</td><td>2</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Tính cỡ mẫu n, trung vị và trung bình số phút gián đoạn mỗi ngày (kể cả ngày 0 phút).</li>
        <li>Chọn ngẫu nhiên 1 ngày: tính P(X &ge; 2) và P(X &ge; 2 | X &gt; 0).</li>
        <li>Tạo mỗi ngày 1 thẻ và thêm <strong>d thẻ mới</strong> ghi 0 phút. Rút ngẫu nhiên 2 thẻ không hoàn lại; gọi K là số thẻ ghi &ge; 2 phút. Lập PMF của K theo d, kiểm tra tổng bằng 1 và tính F<sub>K</sub>(1).</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Mô tả dữ liệu (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Cỡ mẫu n = 5 + 2 + 2 + 1 + 0 + 2 = <strong>12 ngày</strong>.</li>
        <li>Dãy sắp xếp: 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 5, 5 &rArr; Trung vị = (1 + 1)/2 = <strong>1 phút</strong>.</li>
        <li>Tổng số phút = 2 + 4 + 3 + 0 + 10 = 19 &rArr; Trung bình = <strong>19/12 (&approx; 1,58 phút)</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Xác suất (0,2đ):</strong> P(X &ge; 2) = <strong>5/12</strong>; có 7 ngày X &gt; 0 nên P(X &ge; 2 | X &gt; 0) = <strong>5/7</strong>.</p>
      <p><strong>3. Phân phối siêu bội của K theo d (0,35đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Tổng số thẻ là N = 12 + d, gồm 5 thẻ &ge; 2 phút và (7 + d) thẻ &lt; 2 phút. K &isin; {0, 1, 2}.</li>
        <li>P(K = 0) = (7 + d)(6 + d) / [(12 + d)(11 + d)].</li>
        <li>P(K = 1) = 10(7 + d) / [(12 + d)(11 + d)].</li>
        <li>P(K = 2) = 20 / [(12 + d)(11 + d)].</li>
        <li>Kiểm tra tổng tử số: (d<sup>2</sup> + 13d + 42) + (10d + 70) + 20 = d<sup>2</sup> + 23d + 132 = (12 + d)(11 + d) (tổng = 1).</li>
        <li>F<sub>K</sub>(1) = 1 &minus; P(K = 2) = <strong>1 &minus; 20 / [(12 + d)(11 + d)]</strong>.</li>
      </ul>`
  },
  {
    id: 'e23', group: 3, tag: 'Tuần 9 & 10 · KTC t & Khoảng Bootstrap (Mẫu 9.1 & 10.2)',
    title: 'Lập KTC t từ bảng tần số và phân tích khoảng bootstrap phân vị',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Khối lượng (g) của mẫu chuột từ tổng thể chuẩn: 20 (1 con), 22 (2 con), 24 (4 con), 26 (2 con), 28 (1 con). Cho t<sub>0,025; 9</sub> = 2,262 và &radic;(8/15) &approx; 0,730. Tính n, trung bình mẫu, phương sai mẫu s<sup>2</sup> và lập KTC 95% cho trung bình tổng thể.</li>
        <li>Từ 8 lượt đo độc lập có TB = 5,8 s, TV = 5,1 s, bảng bootstrap cho: Trung bình (SE = 0,8; KTC 95%: [4,5; 7,7]); Trung vị (SE = 0,6; KTC 95%: [4,1; 6,4]). Tính độ rộng toàn khoảng và khoảng cách hai phía quanh thống kê gốc cho từng tham số; xác định khoảng nào đối xứng.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. KTC t 95% (0,45đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>n = 1 + 2 + 4 + 2 + 1 = <strong>10</strong>; do đối xứng nên x&#772; = <strong>24 g</strong>.</li>
        <li>SS = 1(16) + 2(4) + 4(0) + 2(4) + 1(16) = 48 &rArr; s<sup>2</sup> = 48/9 = <strong>16/3 g<sup>2</sup></strong> (&approx; 5,33).</li>
        <li>SE = &radic;(s<sup>2</sup>/10) = &radic;(8/15) &approx; 0,730 g. Dùng phân phối t với df = 9 vì chưa biết &sigma;.</li>
        <li>KTC 95%: 24 &plusmn; 2,262(0,730) &approx; 24 &plusmn; 1,651 = <strong>[22,35; 25,65] g</strong>.</li>
      </ul>
      <p><strong>2. Khoảng bootstrap phân vị 95% (0,35đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li><strong>Trung bình:</strong> độ rộng = 7,7 &minus; 4,5 = <strong>3,2 s</strong>; trái 5,8 &minus; 4,5 = 1,3 s, phải 7,7 &minus; 5,8 = 1,9 s &rArr; <strong>không đối xứng</strong>.</li>
        <li><strong>Trung vị:</strong> độ rộng = 6,4 &minus; 4,1 = <strong>2,3 s</strong>; trái 5,1 &minus; 4,1 = 1,0 s, phải 6,4 &minus; 5,1 = 1,3 s &rArr; <strong>không đối xứng</strong>.</li>
      </ul>`
  },
  {
    id: 'e24', group: 3, tag: 'Tuần 9 · KTC tỷ lệ & Cỡ mẫu (Mẫu 9.2 & 9.3)',
    title: 'Khoảng tin cậy tỷ lệ, cỡ mẫu tối thiểu và so sánh độ rộng 3 nhóm',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Mẫu ngẫu nhiên đơn n = 500 có 135 trả lời Có, 365 Không. Cho &radic;(0,27&middot;0,73/500) &approx; 0,01985 và 1,96<sup>2</sup>&middot;0,27&middot;0,73/0,03<sup>2</sup> &approx; 841,31. Kiểm tra điều kiện xấp xỉ chuẩn, lập KTC 95% cho tỷ lệ Có (z = 1,96), suy ra KTC cho tỷ lệ Không, và tính cỡ mẫu tối thiểu để biên sai số không quá 0,03.</li>
        <li>Ba nhóm cùng quan sát p&#770; = 0,25: A (n = 400, 95%, z = 1,96), B (n = 1600, 95%, z = 1,96), C (n = 1600, 99%, z = 2,576). Cho &radic;3 &approx; 1,732. Tính SE và tỷ số độ rộng B/A, C/B; tìm cỡ mẫu để biên sai số bằng 1/3 của A ở mức 95%.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. KTC tỷ lệ và cỡ mẫu (0,45đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>p&#770; = 135/500 = 0,27; kiểm tra np&#770; = 135 &ge; 10, n(1&minus;p&#770;) = 365 &ge; 10 (thỏa mãn).</li>
        <li>ME = 1,96 &times; 0,01985 &approx; 0,0389 &rArr; KTC 95% tỷ lệ Có: <strong>[0,231; 0,309]</strong>.</li>
        <li>KTC 95% tỷ lệ Không: [1 &minus; 0,309; 1 &minus; 0,231] = <strong>[0,691; 0,769]</strong>.</li>
        <li>Cỡ mẫu tối thiểu: n = &lceil;841,31&rceil; = <strong>842 người</strong>.</li>
      </ul>
      <p><strong>2. So sánh 3 nhóm A, B, C (0,35đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>SE<sub>A</sub> = &radic;(0,25&middot;0,75/400) = &radic;3/80 &approx; <strong>0,0217</strong>; SE<sub>B</sub> = SE<sub>C</sub> = &radic;3/160 &approx; <strong>0,0108</strong> (SE không phụ thuộc mức tin cậy).</li>
        <li>Tỷ số độ rộng: B/A = &radic;(400/1600) = <strong>1/2</strong>; C/B = 2,576/1,96 &approx; <strong>1,314</strong>.</li>
        <li>Giảm ME đi 3 lần thì tăng n lên 3<sup>2</sup> = 9 lần: n = 400 &times; 9 = <strong>3.600</strong>.</li>
      </ul>`
  },
  {
    id: 'e25', group: 3, tag: 'Tuần 11 · Kiểm định z một tỷ lệ (Mẫu 11.2)',
    title: 'Kiểm định z một phía cho tỷ lệ và tìm ngưỡng số ca tối thiểu',
    prompt: `Nhóm thiết kế muốn biết tỷ lệ hoàn tất có vượt 60% hay không. Trong mẫu ngẫu nhiên n = 200 người độc lập, có 130 người hoàn tất. Cho &radic;48 &approx; 6,93 và ngưỡng tới hạn một phía mức 5% là z<sub>0,05</sub> = 1,645.
      <ol class="list-decimal pl-5 space-y-1 mt-2">
        <li>Tính tỷ lệ mẫu p&#770;, kiểm tra điều kiện xấp xỉ chuẩn dưới H<sub>0</sub>: p = 0,60 và tính sai số chuẩn SE<sub>0</sub>.</li>
        <li>Viết H<sub>0</sub>, H<sub>A</sub>, tính thống kê z và kết luận theo ngữ cảnh ở mức ý nghĩa 5%.</li>
        <li>Giữ nguyên n = 200, tìm số người hoàn tất k nhỏ nhất để bác bỏ H<sub>0</sub> theo cùng quy tắc.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Tỷ lệ mẫu, điều kiện và SE<sub>0</sub> (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>p&#770; = 130/200 = <strong>0,65</strong>.</li>
        <li>Dưới H<sub>0</sub> (p<sub>0</sub> = 0,60): np<sub>0</sub> = 120 &ge; 10, n(1 &minus; p<sub>0</sub>) = 80 &ge; 10 (thỏa mãn).</li>
        <li>SE<sub>0</sub> = &radic;(0,6 &times; 0,4 / 200) = &radic;48 / 200 &approx; 6,93/200 &approx; <strong>0,03465</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Kiểm định z một phía (0,3đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>H<sub>0</sub>: p = 0,60; H<sub>A</sub>: p &gt; 0,60.</li>
        <li>z = (0,65 &minus; 0,60) / SE<sub>0</sub> = 10 / &radic;48 &approx; 10 / 6,93 &approx; <strong>1,44</strong>.</li>
        <li>Vì z = 1,44 &lt; 1,645 &rArr; <strong>Chưa bác bỏ H<sub>0</sub></strong>. Bằng chứng chưa đủ để kết luận tỷ lệ hoàn tất vượt quá 60%.</li>
      </ul>
      <p><strong>3. Tìm k nhỏ nhất (0,25đ):</strong> (k &minus; 120)/&radic;48 &gt; 1,645 &hArr; k &gt; 120 + 1,645 &times; 6,93 &approx; 131,40 &rArr; <strong>k = 132 người</strong>.</p>`
  },
  {
    id: 'e26', group: 4, tag: 'Tuần 12 · Giả định nhân quả & Tuân thủ (Mẫu 12.2 & 12.3)',
    title: 'Đánh giá ba giả định nhân quả và lập bảng tuân thủ 2×2',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Trường quy định sinh viên năm nhất chỉ học phương pháp mới; các năm sau tự chọn; động cơ học tập không được đo; tài liệu nhóm mới được chia sẻ sang nhóm cũ. Xác định từng giả định nhân quả bị đe dọa (positivity, ignorability, SUTVA) và giải thích ngắn gọn. Nếu một năm học chỉ có 5 SV và tình cờ cả 5 chọn cùng 1 cách, có kết luận được vi phạm positivity trong tổng thể không?</li>
        <li>Có 80 SV được bốc thăm ngẫu nhiên 40 vào nhóm mới, 40 vào nhóm cũ. Có 5 SV được gán mới tự chuyển sang cũ (40 SV gán cũ đều tuân thủ). Lập bảng 2&times;2 (được gán &times; thực dùng) và giải thích vì sao so sánh theo nhóm thực dùng làm mất lợi thế ngẫu nhiên hóa.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Ba giả định nhân quả (0,45đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Năm nhất bắt buộc học cách mới &rarr; đe dọa <strong>positivity (chồng lấn)</strong> vì xác suất học cách cũ ở năm nhất bằng 0.</li>
        <li>Động cơ không được đo &rarr; đe dọa <strong>ignorability (không nhiễu có điều kiện)</strong> vì ảnh hưởng cả lựa chọn lẫn điểm.</li>
        <li>Chia sẻ tài liệu giữa hai nhóm &rarr; đe dọa <strong>SUTVA (không giao thoa)</strong> vì xử lý của người này ảnh hưởng người khác.</li>
        <li>Cả 5 SV trong mẫu tình cờ chọn cùng 1 cách <strong>chưa đủ kết luận</strong> xác suất tổng thể bằng 0; có thể chỉ do ngẫu nhiên của cỡ mẫu nhỏ.</li>
      </ul>
      <p><strong>2. Bảng tuân thủ 2&times;2 (0,35đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Hàng Gán mới: thực dùng mới = <strong>35</strong>, thực dùng cũ = <strong>5</strong> (tổng 40).</li>
        <li>Hàng Gán cũ: thực dùng mới = <strong>0</strong>, thực dùng cũ = <strong>40</strong> (tổng 40).</li>
        <li>Tổng cột: thực dùng mới = 35, thực dùng cũ = 45 (tổng 80).</li>
        <li>5 người tự chuyển nhóm có thể khác biệt về động cơ/năng lực nên hai nhóm thực dùng không còn tương đương nền như hai nhóm được gán ngẫu nhiên.</li>
      </ul>`
  },
  {
    id: 'e27', group: 4, tag: 'Tuần 13 · Thí nghiệm phân khối (Mẫu 13.3)',
    title: 'Ước lượng tác động trung bình trong thí nghiệm phân khối và ngoại suy',
    prompt: `Mỗi lớp có 30 sinh viên; các lớp chia thành hai khối theo điểm đầu vào. Trong mỗi khối, nửa số lớp được gán ngẫu nhiên học cách mới (số liệu là điểm TB từng lớp):
      <table class="data-table">
        <tr><th>Khối</th><th>Điểm các lớp mới</th><th>Điểm các lớp cũ</th></tr>
        <tr><td>Cao</td><td>84, 86</td><td>80, 82</td></tr>
        <tr><td>Thấp</td><td>72, 74, 76</td><td>66, 68, 70</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Xác định đơn vị phân bổ, đơn vị đo và tổng số lớp. Tính chênh lệch (mới trừ cũ) trong mỗi khối.</li>
        <li>Ước lượng tác động trung bình cho toàn bộ sinh viên tham gia (dùng tỷ trọng sinh viên từng khối) và so sánh với trung bình cộng không trọng số của hai chênh lệch.</li>
        <li>Giả sử tác động trong từng khối không đổi, tính lại tác động trung bình cho một quần thể mới có 70% sinh viên khối cao và giải thích vì sao khác ý 2.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Đơn vị và chênh lệch từng khối (0,25đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Đơn vị phân bổ: <strong>lớp học</strong> (tổng 10 lớp: 4 lớp cao, 6 lớp thấp); đơn vị đo: sinh viên (hoặc điểm TB lớp).</li>
        <li>Khối cao: 85 &minus; 81 = <strong>+4 điểm</strong>; Khối thấp: 74 &minus; 68 = <strong>+6 điểm</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Ước lượng cho mẫu tham gia (0,3đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Tỷ trọng sinh viên bằng tỷ trọng số lớp (vì sĩ số đều 30): 4/10 = 0,4 (cao) và 6/10 = 0,6 (thấp).</li>
        <li>Trung bình có trọng số: 0,4(4) + 0,6(6) = 1,6 + 3,6 = <strong>5,2 điểm</strong> (lớn hơn trung bình không trọng số (4 + 6)/2 = 5,0 do khối thấp chiếm nhiều lớp hơn).</li>
      </ul>
      <p><strong>3. Ngoại suy cho quần thể mới (0,25đ):</strong> 0,7(4) + 0,3(6) = 2,8 + 1,8 = <strong>4,6 điểm</strong>. Giá trị giảm so với 5,2 vì cơ cấu quần thể mới nghiêng về khối cao (nơi tác động nhỏ hơn).</p>`
  },
  {
    id: 'e28', group: 4, tag: 'Tuần 13 · Thiết kế thí nghiệm & Bệnh–chứng (Mẫu 13.1 & 13.5)',
    title: 'Đánh giá hiệu lực nội tại/bên ngoài và tính OR nghiên cứu bệnh–chứng',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Hai thiết kế đánh giá phương pháp dạy: Thiết kế A (8 lớp tự nguyện, mỗi lớp 30 SV, bốc thăm 4 lớp mới / 4 lớp cũ); Thiết kế B (8 lớp chọn ngẫu nhiên toàn trường, giảng viên tự chọn phương pháp). So sánh hiệu lực nội tại và hiệu lực bên ngoài; ở A có bao nhiêu điểm quan sát và bao nhiêu đơn vị phân bổ?</li>
        <li>Nghiên cứu bệnh&ndash;chứng ghi nhận 40 ca bệnh (24 từng phơi nhiễm bụi) và 80 người chứng (24 từng phơi nhiễm bụi). Lập bảng 2&times;2, tính tỷ số odds (OR) và giải thích OR thay đổi thế nào nếu nhân đôi số người chứng ở cả hai mức phơi nhiễm.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. So sánh Thiết kế A và B (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li><strong>Thiết kế A:</strong> bốc thăm ngẫu nhiên giúp mạnh về <strong>hiệu lực nội tại</strong> (diễn giải nhân quả trong mẫu), nhưng lớp tự nguyện nên yếu về <strong>hiệu lực bên ngoài</strong> (khái quát toàn trường).</li>
        <li><strong>Thiết kế B:</strong> chọn ngẫu nhiên giúp mạnh về hiệu lực bên ngoài, nhưng giảng viên tự chọn phương pháp gây nhiễu nên yếu về hiệu lực nội tại.</li>
        <li>Ở A có 8 &times; 30 = <strong>240 điểm quan sát</strong> nhưng chỉ có <strong>8 đơn vị phân bổ</strong> (cấp lớp).</li>
      </ul>
      <p><strong>2. Nghiên cứu bệnh&ndash;chứng (0,4đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>Bảng 2&times;2: Phơi nhiễm (Bệnh 24, Chứng 24, tổng 48); Không phơi nhiễm (Bệnh 16, Chứng 56, tổng 72).</li>
        <li>OR = (24 &times; 56) / (16 &times; 24) = 56/16 = <strong>7/2 = 3,5</strong>.</li>
        <li>Nếu nhân đôi nhóm chứng (48 và 112): OR = (24 &times; 112) / (16 &times; 48) = <strong>3,5 (không đổi)</strong> vì thừa số 2 bị triệt tiêu ở cả tử và mẫu.</li>
      </ul>`
  },
  {
    id: 'e29', group: 5, tag: 'Tuần 14 · Kiểm định tương quan Pearson (Mẫu 14.1)',
    title: 'Tính tương quan, hồi quy và kiểm định t từ bảng tần số',
    prompt: `Bảng tần số điểm tốt nghiệp x và lương y (triệu đồng/tháng) của 12 người chọn độc lập (cho &radic;(10/39) &approx; 0,506 và t<sub>0,025; 10</sub> = 2,228):
      <table class="data-table">
        <tr><th>x</th><td>2</td><td>2</td><td>4</td><td>4</td></tr>
        <tr><th>y</th><td>10</td><td>14</td><td>10</td><td>14</td></tr>
        <tr><th>Số người</th><td>3</td><td>1</td><td>1</td><td>7</td></tr>
      </table>
      <ol class="list-decimal pl-5 space-y-1">
        <li>Tính x&#772;, y&#772;, S<sub>xx</sub>, S<sub>yy</sub>, S<sub>xy</sub> trên cả 12 người và suy ra hệ số tương quan Pearson r.</li>
        <li>Lập phương trình đường hồi quy bình phương tối thiểu y&#770; = b<sub>0</sub> + b<sub>1</sub>x và dự đoán lương khi x = 3.</li>
        <li>Kiểm định hai phía H<sub>0</sub>: &rho; = 0 ở mức 5% bằng t = r&radic;[(n &minus; 2)/(1 &minus; r<sup>2</sup>)]. Nêu cỡ mẫu n, quyết định và kết luận.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Các tổng độ lệch và r (0,35đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>n = 3 + 1 + 1 + 7 = <strong>12</strong>; x&#772; = 40/12 = <strong>10/3</strong>; y&#772; = 152/12 = <strong>38/3</strong>.</li>
        <li>S<sub>xx</sub> = 4(&minus;4/3)<sup>2</sup> + 8(2/3)<sup>2</sup> = 96/9 = <strong>32/3</strong>.</li>
        <li>S<sub>yy</sub> = 4(&minus;8/3)<sup>2</sup> + 8(4/3)<sup>2</sup> = 384/9 = <strong>128/3</strong>.</li>
        <li>S<sub>xy</sub> = 3(&minus;4/3)(&minus;8/3) + 1(&minus;4/3)(4/3) + 1(2/3)(&minus;8/3) + 7(2/3)(4/3) = 120/9 = <strong>40/3</strong>.</li>
        <li>r = (40/3) / &radic;[(32/3)(128/3)] = 40/64 = <strong>5/8 = 0,625</strong>.</li>
      </ul>
      <p class="mb-2"><strong>2. Đường hồi quy và dự đoán (0,2đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>b<sub>1</sub> = S<sub>xy</sub>/S<sub>xx</sub> = 40/32 = <strong>5/4 = 1,25</strong>; b<sub>0</sub> = 38/3 &minus; (5/4)(10/3) = <strong>17/2 = 8,5</strong>.</li>
        <li>Phương trình: <strong>y&#770; = 8,5 + 1,25x</strong>. Tại x = 3: y&#770; = <strong>12,25 triệu đồng/tháng</strong>.</li>
      </ul>
      <p><strong>3. Kiểm định t hai phía (0,25đ):</strong> df = n &minus; 2 = 10 (không dùng số hàng bảng). t = (5/8)&radic;[10 / (1 &minus; 25/64)] = 5&radic;(10/39) &approx; <strong>2,53</strong>. Vì |t| = 2,53 &gt; 2,228 &rArr; <strong>Bác bỏ H<sub>0</sub></strong>, có bằng chứng liên hệ tuyến tính trong tổng thể.</p>`
  },
  {
    id: 'e30', group: 1, tag: 'Tuần 1 · Tổ chức dữ liệu & Khẳng định (Mẫu 1.1 & 1.3)',
    title: 'Đơn vị quan sát, số hàng bảng dữ liệu và GPA trung bình có trọng số',
    prompt: `<ol class="list-decimal pl-5 space-y-1">
        <li>Đo thời gian phản xạ của 40 người ở 3 mức nhiệt (20, 24, 28 &deg;C). Thực tế mỗi người có 5 lượt ở 20 &deg;C, 5 lượt ở 24 &deg;C và 4 lượt ở 28 &deg;C. Nêu cấu trúc khung dữ liệu (mỗi hàng 1 lượt đo), tính số hàng của khung dữ liệu và số hàng của bảng tóm tắt theo cặp (người, mức nhiệt). Giải thích vì sao TB trực tiếp tất cả lượt đo khác với TB có trọng số bằng nhau theo 3 mức nhiệt.</li>
        <li>Một trường thu khảo sát tự nguyện về GPA: Dưới 8 giờ/tuần (80 SV, TB 2,7); 8&ndash;15 giờ (100 SV, TB 3,0); Trên 15 giờ (60 SV, TB 3,2). Tính GPA trung bình chung theo trọng số, viết 1 khẳng định mô tả, 1 khẳng định liên hệ và giải thích vì sao chưa suy rộng được ra toàn trường.</li>
      </ol>`,
    solution: `
      <p class="mb-2"><strong>1. Khung dữ liệu đo lặp (0,4đ):</strong></p>
      <ul class="list-disc pl-5 mb-2 space-y-1">
        <li>Cột cần thiết: <code class="inline-code">ma_nguoi</code>, <code class="inline-code">nhiet_do</code>, <code class="inline-code">luot_do</code>, <code class="inline-code">thoi_gian_phan_xa</code> (tổ hợp 3 cột đầu nhận diện duy nhất 1 lượt đo).</li>
        <li>Số hàng khung dữ liệu gốc: 40 &times; (5 + 5 + 4) = <strong>560 hàng</strong>. Bảng tóm tắt theo (người, mức nhiệt): 40 &times; 3 = <strong>120 hàng</strong>.</li>
        <li>Do mức 28 &deg;C chỉ có 4 lượt (ít hơn 5 lượt ở hai mức kia), lấy TB trực tiếp gán trọng số thấp hơn cho mức 28 &deg;C (4/14 thay vì 1/3).</li>
      </ul>
      <p><strong>2. Khảo sát GPA tự nguyện (0,4đ):</strong></p>
      <ul class="list-disc pl-5 space-y-1">
        <li>GPA trung bình chung: (80 &times; 2,7 + 100 &times; 3,0 + 60 &times; 3,2) / 240 = 708/240 = <strong>2,95</strong>.</li>
        <li>Mô tả: "Trong 240 SV trả lời khảo sát, GPA trung bình là 2,95." Liên hệ: "Trong mẫu khảo sát, nhóm tự học nhiều giờ hơn có GPA trung bình cao hơn."</li>
        <li>Chưa suy rộng được ra toàn trường vì khảo sát tự nguyện dễ gặp sai lệch tự chọn (không phải mẫu ngẫu nhiên đại diện).</li>
      </ul>`
  }
];
