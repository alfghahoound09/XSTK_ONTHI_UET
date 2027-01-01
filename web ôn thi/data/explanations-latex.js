// =========================================================================
// DIỄN GIẢI CHI TIẾT BẰNG LATEX (RENDER QUA KATEX KHI ONLINE)
// Nếu mất mạng (không tải được KaTeX), app.js tự động dùng trường HTML
// explanation / solution sẵn có trong mcq-bank.js và essay-bank.js.
// =========================================================================
const LATEX_EXPLANATIONS = {
  // ======================= PHẦN I: TRẮC NGHIỆM (m01 -> m45) =======================
  m01: {
    steps: [
      { label: 'Xét ý nghĩa thang đo', body: String.raw`Các giá trị $1, 2, 3, 4, 5$ chỉ là nhãn mã hóa mức độ hài lòng có thứ tự tự nhiên: $1 < 2 < 3 < 4 < 5$.` },
      { label: 'Kiểm tra tính chất định lượng', body: String.raw`Khoảng cách tâm lý giữa mức $1$ và $2$ không bắt buộc bằng khoảng cách giữa mức $4$ và $5$, nên phép cộng hoặc trung bình cộng trên mã số không luôn có ý nghĩa toán học chặt chẽ.` }
    ],
    note: String.raw`Kiểu dữ liệu lưu trữ (<code class="inline-code">int64</code>) chỉ phản ánh cách máy tính lưu giá trị, không quyết định biến thuộc loại số hay phân loại.`
  },
  m02: {
    steps: [
      { label: 'Xác định phạm vi phát biểu', body: String.raw`Con số $62\%$ chỉ áp dụng trực tiếp cho tập dữ liệu đã thu thập gồm $n = 400$ sinh viên trả lời khảo sát.` },
      { label: 'Phân loại khẳng định', body: String.raw`Không có bước suy rộng ra toàn bộ sinh viên UET (tổng thể), không có dự đoán giá trị mới và không gán quan hệ nguyên nhân kết quả, nên đây là khẳng định <strong>tóm tắt</strong>.` }
    ],
    note: String.raw`Nếu câu viết đổi thành "khoảng 62% toàn thể sinh viên UET dùng Windows" thì mới trở thành khẳng định tổng quát hóa.`
  },
  m03: {
    steps: [
      { label: 'Xác định cấu trúc dữ liệu lặp', body: String.raw`Tổng số hàng là $50 \times 24 = 1200$ phép đo vì mỗi máy chủ được đo lặp $24$ giờ liên tiếp.` },
      { label: 'Xác định đơn vị độc lập', body: String.raw`Các phép đo trong cùng một máy chủ có tương quan nội tại (cùng phần cứng, vị trí đặt, tải công việc). Đơn vị độc lập cốt lõi để so sánh loại A với loại B là $50$ máy chủ.` }
    ],
    note: String.raw`Coi nhầm $1200$ hàng là độc lập sẽ làm sai số chuẩn bị đánh giá thấp giả tạo (ngụy tạo cỡ mẫu).`
  },
  m04: {
    steps: [
      { label: 'Phân tích thiết kế nghiên cứu', body: String.raw`Đây là nghiên cứu quan sát có hai nguồn sai lệch: phạm nhân <strong>tự chọn</strong> tham gia và điều kiện phải <strong>hoàn thành</strong> khóa học.` },
      { label: 'Đánh giá khả năng suy diễn nhân quả', body: String.raw`Những người có động cơ cải tạo tốt hoặc kỷ luật cao vừa dễ đăng ký, vừa dễ hoàn thành khóa học, vừa ít tái phạm hơn ngay cả khi không có chương trình.` }
    ],
    note: String.raw`Tăng cỡ mẫu $n$ chỉ giảm sai số ngẫu nhiên, không loại bỏ được sai lệch chọn mẫu hay biến nhiễu (confounding).`
  },
  m05: {
    steps: [
      { label: 'So sánh độ nhạy với ngoại lai', body: String.raw`Thay giá trị lớn nhất $x_{(12)}: 95 \to 950$ làm phần chênh lệch là $\Delta x = 855$:` },
      { label: 'Tính tác động lên từng đại lượng', body: String.raw`$$\Delta \bar{x} = \frac{855}{12} = 71{,}25, \qquad \Delta \text{range} = 855$$ Độ lệch chuẩn $s$ cũng tăng rất mạnh vì cộng thêm bình phương sai lệch lớn. Ngược lại, trung vị $\tilde{x}$ và $\text{IQR} = Q_3 - Q_1$ chỉ dựa vào thứ hạng nên gần như giữ nguyên.` }
    ],
    note: String.raw`Trung vị và IQR là cặp tóm tắt kháng ngoại lai (resistant statistics) nên ưu tiên dùng khi phân phối lệch mạnh.`
  },
  m06: {
    steps: [
      { label: 'So sánh trung bình và trung vị', body: String.raw`Ta có $\bar{x} = 11{,}57 > \tilde{x} = 9{,}93$ với độ lệch $\bar{x} - \tilde{x} = 1{,}64 > 0$.` },
      { label: 'Suy ra hình dạng phân phối', body: String.raw`Trung bình nhạy cảm với các giá trị cực lớn ở đuôi phải nên bị kéo về phía bên phải so với trung vị. Do đó phân phối <strong>lệch phải</strong> (right-skewed).` }
    ],
    note: String.raw`Quy tắc nhanh: $\bar{x} > \tilde{x}$ thường gợi ý lệch phải; $\bar{x} < \tilde{x}$ thường gợi ý lệch trái.`
  },
  m07: {
    steps: [
      { label: 'Tối thiểu hóa sai số bình phương $L_2(c)$', body: String.raw`$$L_2(c) = \sum_{i=1}^{n}(x_i - c)^2 \implies L_2'(c) = -2\sum_{i=1}^{n}(x_i - c) = 0 \implies c^* = \bar{x} = 13{,}294$$` },
      { label: 'Tối thiểu hóa sai số tuyệt đối $L_1(c)$', body: String.raw`Dãy đã sắp xếp là $9{,}43;\ 9{,}92;\ \mathbf{9{,}92};\ 10{,}90;\ 26{,}30$. Hàm $L_1(c) = \sum |x_i - c|$ đạt cực tiểu tại điểm giữa (trung vị) $c^* = \tilde{x} = 9{,}92$.` }
    ],
    note: String.raw`Đây là lý do giá trị ngoại lai $26{,}30$ kéo trung bình lên xa hơn trung vị: $L_2$ phạt bình phương sai lệch lớn.`
  },
  m08: {
    steps: [
      { label: 'Áp dụng quy tắc biến đổi tuyến tính $Y = aX + b$', body: String.raw`Với $a = 3,\ b = 5$, các đại lượng đo vị trí nhân $a$ rồi cộng $b$, còn các đại lượng đo độ phân tán chỉ nhân $|a|$:` },
      { label: 'Thay số cụ thể', body: String.raw`$$\bar{y} = 3(8{,}5) + 5 = 30{,}5, \qquad \tilde{y} = 3(8{,}0) + 5 = 29{,}0$$ $$s_y = |3| \cdot 1{,}7 = 5{,}1, \qquad \text{IQR}_y = |3| \cdot 2{,}5 = 7{,}5$$` }
    ],
    note: String.raw`Hằng số cộng thêm $b = 5$ chỉ tịnh tiến toàn bộ phân phối nên không làm thay đổi SD hay IQR.`
  },
  m09: {
    steps: [
      { label: 'Đọc tham số hàm crosstab', body: String.raw`Tham số đầu là hàng (<code class="inline-code">species</code>), tham số hai là cột (<code class="inline-code">island</code>), còn <code class="inline-code">normalize="index"</code> chuẩn hóa theo từng hàng.` },
      { label: 'Công thức chuẩn hóa mỗi ô', body: String.raw`$$p_{ij} = \frac{n_{ij}}{\sum_j n_{ij}} = P(\text{island} = j \mid \text{species} = i), \qquad \sum_j p_{ij} = 1$$` }
    ],
    note: String.raw`Phân biệt: <code class="inline-code">index</code> cộng theo hàng bằng 1, <code class="inline-code">columns</code> cộng theo cột bằng 1, <code class="inline-code">all</code> cộng cả bảng bằng 1.`
  },
  m10: {
    steps: [
      { label: 'Đoạn 1 (bên trong aes)', body: String.raw`Đặt <code class="inline-code">color="species"</code> bên trong <code class="inline-code">aes(...)</code> tạo <strong>ánh xạ thẩm mỹ</strong> (aesthetic mapping): mỗi giá trị của biến <code class="inline-code">species</code> nhận một màu khác nhau kèm chú giải.` },
      { label: 'Đoạn 2 (bên ngoài aes)', body: String.raw`Đặt <code class="inline-code">color="steelblue"</code> trực tiếp trong <code class="inline-code">geom_point(...)</code> là <strong>thiết lập cố định</strong>: toàn bộ điểm dùng chung một màu xanh thép.` }
    ],
    note: String.raw`Lỗi hay gặp: viết <code class="inline-code">aes(color="steelblue")</code> sẽ khiến plotnine hiểu đó là biến hằng và tạo chú giải thừa.`
  },
  m11: {
    steps: [
      { label: 'Vấn đề của biểu đồ tần số thô', body: String.raw`Chiều cao cột tần số là $n_{kj} = N_j \cdot p_{kj}$, phụ thuộc trực tiếp vào tổng cỡ nhóm $N_j$. Khi $N_{\text{non-metro}} \gg N_{\text{metro}}$, cột của nhóm đông luôn cao hơn dù hình dạng phân phối giống hệt nhau.` },
      { label: 'Cách vẽ đúng để so sánh', body: String.raw`Chuẩn hóa trục tung sang tỷ lệ $p_{kj} = n_{kj}/N_j$ hoặc mật độ $d_{kj} = \frac{n_{kj}}{N_j \cdot w_k}$ và giữ nguyên các ranh giới lớp (bin edges).` }
    ],
    note: String.raw`Nếu độ rộng các lớp không đều nhau, bắt buộc phải dùng mật độ để diện tích cột mới tỷ lệ với tần suất.`
  },
  m12: {
    steps: [
      { label: 'Tính chiều cao cột thực sự hiển thị', body: String.raw`Khi cắt trục tung tại $y_{\min} = 97$, phần cột nhìn thấy là: $$h_1 = 98 - 97 = 1, \qquad h_2 = 102 - 97 = 5$$` },
      { label: 'So sánh với mức tăng thật', body: String.raw`Tỷ số nhìn thấy là $\frac{5}{1} = 5$ lần, trong khi tỷ số doanh thu thật chỉ là $\frac{102}{98} \approx 1{,}0408$ (tăng khoảng $4{,}08\%$).` }
    ],
    note: String.raw`Với biểu đồ cột (bar chart), người xem cảm nhận độ lớn theo chiều dài cột nên trục tung cần bắt đầu từ $0$.`
  },
  m13: {
    steps: [
      { label: 'Tính phần trăm và độ rộng lớp', body: String.raw`Lớp $[10, 20)$ có $60$ trên tổng $200$ khách hàng và độ rộng lớp $w = 20 - 10 = 10$ phút: $$p = \frac{60}{200} = 0{,}30 = 30\%$$` },
      { label: 'Tính chiều cao mật độ', body: String.raw`$$\text{Mật độ} = \frac{p}{w} = \frac{30\%}{10\text{ phút}} = 3\%/\text{phút}$$` }
    ],
    note: String.raw`Trong histogram thang mật độ, diện tích mỗi hình chữ nhật bằng đúng phần trăm quan sát trong lớp đó: $3 \times 10 = 30\%$.`
  },
  m14: {
    steps: [
      { label: 'Tính chất bất biến của tương quan Pearson', body: String.raw`Với phép đổi tuyến tính $X' = aX + b$ ($a \neq 0$): $$r(aX + b, Y) = \text{sign}(a) \cdot r(X, Y)$$` },
      { label: 'Áp dụng cho đổi độ C sang độ F', body: String.raw`Ta có $a = 1{,}8 > 0$ nên dấu và độ lớn không đổi: $$r_2 = (+1) \cdot r_1 = 0{,}6$$` }
    ],
    note: String.raw`Nếu $a < 0$ thì hệ số tương quan đổi dấu thành $-r_1$.`
  },
  m15: {
    steps: [
      { label: 'Biểu diễn biến chỉ báo cũ theo biến mới', body: String.raw`Vì mỗi quyển sách chỉ là bìa mềm hoặc bìa cứng nên $I(\text{pb}) = 1 - H$.` },
      { label: 'Thay trực tiếp vào phương trình gốc', body: String.raw`$$\begin{aligned} \widehat{\text{weight}} &= 197{,}96 + 0{,}72\cdot\text{volume} - 184{,}05(1 - H) \\ &= (197{,}96 - 184{,}05) + 0{,}72\cdot\text{volume} + 184{,}05 H \\ &= 13{,}91 + 0{,}72\cdot\text{volume} + 184{,}05 H \end{aligned}$$` }
    ],
    note: String.raw`Hệ số $a_1 = 0{,}72$ giữ nguyên, hệ số góc của biến nhị phân đổi dấu, còn hệ số chặn dịch về mức trung bình của nhóm tham chiếu mới (bìa mềm).`
  },
  m16: {
    steps: [
      { label: 'Tính hệ số góc $b_1$', body: String.raw`$$b_1 = r \cdot \frac{s_y}{s_x} = 0{,}6 \cdot \frac{10}{4} = 1{,}5$$` },
      { label: 'Tính hệ số chặn $b_0$', body: String.raw`Đường hồi quy OLS luôn đi qua điểm trung bình $(\bar{x}, \bar{y}) = (20, 50)$: $$b_0 = \bar{y} - b_1 \bar{x} = 50 - 1{,}5(20) = 20$$` },
      { label: 'Viết phương trình hồi quy', body: String.raw`$$\hat{y} = 20 + 1{,}5x$$` }
    ],
    note: String.raw`Chú ý thứ tự tỷ số là $s_y / s_x$, không được nhầm thành $s_x / s_y$.`
  },
  m17: {
    steps: [
      { label: 'Tính hiệp phương sai mẫu', body: String.raw`Với $x = (-2, -1, 0, 1, 2)$ ta có $\bar{x} = 0$, $y = x^2 = (4, 1, 0, 1, 4)$ và $\bar{y} = 2$: $$\sum_{i=1}^5 (x_i - \bar{x})(y_i - \bar{y}) = (-2)(2) + (-1)(-1) + 0(-2) + 1(-1) + 2(2) = 0$$` },
      { label: 'Suy ra hệ số tương quan', body: String.raw`$$r = \frac{0}{\sqrt{S_{xx} S_{yy}}} = 0$$` }
    ],
    note: String.raw`Tương quan $r = 0$ chỉ nói không có quan hệ <strong>tuyến tính</strong>, không khẳng định hai biến độc lập (ở đây $y = x^2$ phụ thuộc hoàn toàn vào $x$).`
  },
  m18: {
    steps: [
      { label: 'Dùng điều kiện xung khắc', body: String.raw`Vì $A$ và $B$ xung khắc nên $A \cap B = \varnothing$, do đó: $$P(A \cap B) = 0$$` },
      { label: 'Kiểm tra điều kiện độc lập', body: String.raw`Hai biến cố độc lập khi và chỉ khi $P(A \cap B) = P(A)P(B)$. Ta có: $$P(A)P(B) = 0{,}3 \times 0{,}4 = 0{,}12 \neq 0$$ Vậy $A$ và $B$ <strong>không độc lập</strong>.` }
    ],
    note: String.raw`Hai biến cố có xác suất dương không bao giờ vừa xung khắc vừa độc lập.`
  },
  m19: {
    steps: [
      { label: 'Áp dụng quy tắc cộng xác suất', body: String.raw`Gọi $A$ là mang thẻ AmEx và $V$ là mang thẻ VISA: $$P(A \cup V) = P(A) + P(V) - P(A \cap V)$$` },
      { label: 'Thay số', body: String.raw`$$P(A \cup V) = 24\% + 61\% - 11\% = 74\%$$` }
    ],
    note: String.raw`Phải trừ đi phần giao $11\%$ vì nhóm mang cả hai thẻ đã bị đếm lặp hai lần.`
  },
  m20: {
    steps: [
      { label: 'Áp dụng công thức xác suất toàn phần', body: String.raw`Gọi $M$ là mưa ($P(M) = 0{,}7,\ P(M^c) = 0{,}3$) và $K$ là không đi muộn: $$P(K) = P(M)P(K \mid M) + P(M^c)P(K \mid M^c) = 0{,}7(1-0{,}3) + 0{,}3(1-0{,}1) = 0{,}49 + 0{,}27 = 0{,}76$$` },
      { label: 'Áp dụng công thức Bayes', body: String.raw`$$P(M \mid K) = \frac{P(M)P(K \mid M)}{P(K)} = \frac{0{,}49}{0{,}76} = \frac{49}{76} \approx 0{,}645$$` }
    ],
    note: String.raw`Vì trời mưa làm tăng xác suất muộn nên khi thấy Joe không muộn, xác suất trời mưa giảm nhẹ từ $0{,}70$ xuống $0{,}645$.`
  },
  m21: {
    steps: [
      { label: 'Dùng điều kiện chuẩn hóa của PMF', body: String.raw`$$\sum_{y=1}^{5} P(Y = y) = 1 \iff k(1 + 2 + 3 + 4 + 5) = 1$$` },
      { label: 'Giải tìm $k$', body: String.raw`$$15k = 1 \implies k = \frac{1}{15}$$` }
    ],
    note: String.raw`Kiểm tra thêm: $P(Y=y) = y/15 > 0$ với mọi $y \in \{1,\dots,5\}$.`
  },
  m22: {
    steps: [
      { label: 'Định nghĩa hàm sống còn (survival function)', body: String.raw`Trong <code class="inline-code">scipy.stats</code>, với mọi phân phối rời rạc hoặc liên tục: $$\text{sf}(k) = 1 - \text{cdf}(k) = 1 - P(X \le k) = P(X > k)$$` },
      { label: 'Thay $k = 2$', body: String.raw`<code class="inline-code">stats.binom.sf(2, n=20, p=0.25)</code> tính $P(X > 2) = P(X \ge 3)$.` }
    ],
    note: String.raw`Muốn tính $P(X \ge 2)$ thì phải gọi <code class="inline-code">sf(1)</code>, không phải <code class="inline-code">sf(2)</code>.`
  },
  m23: {
    steps: [
      { label: 'Nhận diện phép lấy mẫu', body: String.raw`Chọn $n = 15$ sinh viên <strong>không hoàn lại</strong> từ tổng thể hữu hạn $N = 180$ có đúng $K = 20$ sinh viên thuận tay trái.` },
      { label: 'Xác định phân phối', body: String.raw`Số phần tử mang đặc tính được chọn tuân theo phân phối siêu bội: $$X \sim \text{Hypergeometric}(N = 180,\ K = 20,\ n = 15)$$` }
    ],
    note: String.raw`Phân phối nhị thức chỉ dùng khi lấy mẫu có hoàn lại hoặc khi $n \ll N$ (thường $n/N < 0{,}05$ để xấp xỉ).`
  },
  m24: {
    steps: [
      { label: 'Tính kỳ vọng của $C = 50 + 20X$', body: String.raw`$$E(C) = 50 + 20 E(X) = 50 + 20(1{,}6) = 82\text{ nghìn đồng}$$` },
      { label: 'Tính phương sai của $C$', body: String.raw`$$\text{Var}(C) = 20^2 \text{Var}(X) = 400 \times 0{,}32 = 128\ (\text{nghìn đồng})^2$$` }
    ],
    note: String.raw`Đừng quên bình phương hệ số $20$ khi đưa ra ngoài phương sai và bỏ hằng số cộng $50$.`
  },
  m25: {
    steps: [
      { label: 'Phân biệt tham số và quan sát cá thể', body: String.raw`Khoảng tin cậy $[22{,}35;\ 25{,}65]$ g dùng để ước lượng trung bình khối lượng tổng thể $\mu$, không mô tả $95\%$ số chuột hay xác suất cho một con chuột mới.` },
      { label: 'Diễn giải tần suất đúng', body: String.raw`Nếu lặp lại quy trình lấy mẫu và dựng khoảng tin cậy nhiều lần, khoảng $95\%$ các khoảng thu được sẽ chứa giá trị thật $\mu$.` }
    ],
    note: String.raw`Ở góc nhìn tần suất, $\mu$ là số cố định chưa biết; chính hai đầu mút khoảng tin cậy mới ngẫu nhiên theo mẫu.`
  },
  m26: {
    steps: [
      { label: 'Ràng buộc biên sai số', body: String.raw`$$z^* \sqrt{\frac{\hat{p}(1-\hat{p})}{n}} \le 0{,}03 \iff n \ge \frac{1{,}96^2 \cdot 0{,}27 \cdot 0{,}73}{0{,}03^2}$$` },
      { label: 'Lý do dùng hàm làm tròn lên', body: String.raw`Vì cỡ mẫu $n$ phải là số nguyên, nếu làm tròn xuống thì bất đẳng thức bị đảo chiều khiến biên sai số vượt quá $0{,}03$. Do đó phải dùng $\lceil \cdot \rceil$ (<code class="inline-code">np.ceil</code>).` }
    ],
    note: String.raw`Mọi bài toán tìm cỡ mẫu tối thiểu cho ràng buộc "tối đa sai số $E$" đều làm tròn lên.`
  },
  m27: {
    steps: [
      { label: 'Tách cấu trúc biểu thức', body: String.raw`Với $\hat{p} = 0{,}25$ và $1 - \hat{p} = 0{,}75$: $$\text{SE} = \sqrt{\frac{0{,}25 \cdot 0{,}75}{n}}, \qquad \text{ME} = z^* \cdot \text{SE}$$` },
      { label: 'Kết luận', body: String.raw`Đoạn mã in ra mảng 3 <strong>biên sai số</strong> (margin of error), tức một nửa độ rộng của từng khoảng tin cậy.` }
    ],
    note: String.raw`Độ rộng toàn khoảng tin cậy là $2 \cdot \text{ME}$.`
  },
  m28: {
    steps: [
      { label: 'Viết công thức biên sai số', body: String.raw`$$\text{ME}(n) = z^* \frac{\sigma}{\sqrt{n}}$$` },
      { label: 'Tìm $n\'$ để biên sai số giảm $3$ lần', body: String.raw`$$\frac{\text{ME}(n')}{\text{ME}(n)} = \sqrt{\frac{n}{n'}} = \frac{1}{3} \implies n' = 3^2 n = 9n$$` }
    ],
    note: String.raw`Quy tắc căn bậc hai: muốn giảm sai số $k$ lần thì cỡ mẫu phải tăng $k^2$ lần.`
  },
  m29: {
    steps: [
      { label: 'Kiểm tra kích thước mảng', body: String.raw`Lệnh <code class="inline-code">rng.choice([1, 1, 4], size=(500, 3), replace=True)</code> tạo mảng $r$ cỡ $500 \times 3$: $500$ hàng (mỗi hàng là 1 mẫu bootstrap) và $3$ cột (3 phần tử trong mẫu).` },
      { label: 'Chọn trục tính trung bình', body: String.raw`Dùng <code class="inline-code">axis=1</code> để gộp qua $3$ cột trong từng hàng, thu được vector $500$ trung bình bootstrap.` }
    ],
    note: String.raw`Dùng <code class="inline-code">axis=0</code> sẽ gộp dọc theo $500$ hàng và chỉ trả về $3$ số.`
  },
  m30: {
    steps: [
      { label: 'Vai trò của số lần lấy mẫu lại $B$', body: String.raw`Bootstrap dùng mô phỏng Monte Carlo để xấp xỉ phân phối của thống kê khi lấy mẫu lại từ đúng mẫu gốc hiện có.` },
      { label: 'Giới hạn của việc tăng $B$', body: String.raw`Tăng $B$ từ $10^3$ lên $10^6$ làm nhỏ dao động mô phỏng, nhưng không bổ sung thêm dữ liệu thực mới và không sửa được sai lệch chọn mẫu ban đầu.` }
    ],
    note: String.raw`Chỉ có tăng cỡ mẫu gốc $n$ (bằng quy trình chọn mẫu tốt) mới làm giảm độ không chắc chắn thực sự.`
  },
  m31: {
    steps: [
      { label: 'Thiết lập giá trị $p$ một phía phải', body: String.raw`Với $H_0: p = 0{,}5$, $H_A: p > 0{,}5$ và quan sát $x_{\text{obs}} = 16$: $$p\text{-value} = P_{H_0}(X \ge 16)$$` },
      { label: 'Quy đổi sang hàm sống còn của biến rời rạc', body: String.raw`Vì $X$ chỉ nhận giá trị nguyên và $\text{sf}(k) = P(X > k)$: $$P(X \ge 16) = P(X > 15) = \text{X.sf(15)}$$` }
    ],
    note: String.raw`Nếu gọi nhầm <code class="inline-code">X.sf(16)</code> sẽ chỉ tính $P(X \ge 17)$, bỏ sót đúng điểm quan sát $X = 16$.`
  },
  m32: {
    steps: [
      { label: 'Viết định nghĩa xác suất có điều kiện của giá trị $p$', body: String.raw`$$p\text{-value} = P(\text{dữ liệu ít nhất cực đoan như mẫu} \mid H_0 \text{ đúng}) = P(X \ge 16 \mid p = 0{,}5)$$` },
      { label: 'Tránh nhầm chiều điều kiện', body: String.raw`Giá trị $p$ không phải là $P(H_0 \text{ đúng} \mid X = 16)$ và cũng không phải $P(H_A \text{ đúng})$.` }
    ],
    note: String.raw`Nhầm $P(D \mid H_0)$ với $P(H_0 \mid D)$ là ngụy biện đảo xác suất điều kiện kinh điển.`
  },
  m33: {
    steps: [
      { label: 'Xác định sai số chuẩn dưới $H_0$', body: String.raw`Khi kiểm định $H_0: p = p_0 = 0{,}60$, ta giả định $p_0$ đúng nên sai số chuẩn phải dùng $p_0$: $$\text{SE}_0 = \sqrt{\frac{p_0(1 - p_0)}{n}} = \sqrt{\frac{0{,}60 \cdot 0{,}40}{200}}$$` },
      { label: 'Viết thống kê kiểm định $z$', body: String.raw`$$z = \frac{\hat{p} - p_0}{\sqrt{p_0(1 - p_0)/200}}$$` }
    ],
    note: String.raw`Khoảng tin cậy không giả định $p_0$ nên dùng $\hat{p}$ trong $\text{SE}$; kiểm định giả thuyết một tỷ lệ bắt buộc dùng $p_0$.`
  },
  m34: {
    steps: [
      { label: 'Định nghĩa lực kiểm định (power)', body: String.raw`$$\text{Power} = 1 - \beta = P(\text{bác bỏ } H_0 \mid H_A \text{ đúng})$$` },
      { label: 'Diễn giải trong bối cảnh dây chuyền', body: String.raw`Điều kiện là ca thực sự bị lỗi mức vừa ($H_A$ đúng); xác suất ngưỡng phát hiện được (báo động) là $92\%$, tương ứng xác suất bỏ sót $\beta = 8\%$.` }
    ],
    note: String.raw`Không nhầm lẫn giữa lực kiểm định $P(\text{báo động} \mid \text{lỗi})$ và độ chính xác dự báo dương $P(\text{lỗi} \mid \text{báo động})$.`
  },
  m35: {
    steps: [
      { label: 'Viết xác suất đuôi phải', body: String.raw`Với đối thuyết một phía $H_A: \mu > \mu_0$ và thống kê quan sát $T > 0$ theo phân phối $t_{n-1}$: $$p\text{-value} = P(t_{n-1} \ge T) = \text{t.sf}(T, n - 1)$$` },
      { label: 'Phân biệt với hai phía', body: String.raw`Kiểm định hai phía $H_A: \mu \neq \mu_0$ mới nhân đôi thành $2 \cdot \text{t.sf}(|T|, n - 1)$.` }
    ],
    note: String.raw`Vì phân phối $t$ liên tục nên $P(t_{df} \ge T) = P(t_{df} > T)$.`
  },
  m36: {
    steps: [
      { label: 'Biểu diễn tác động cá thể', body: String.raw`$$\tau_i = Y_i(1) - Y_i(0)$$` },
      { label: 'Lọc theo nhóm can thiệp $Z = 1$', body: String.raw`<code class="inline-code">tau[Z == 1].mean()</code> ước lượng trung bình trên những người thực sự nhận can thiệp: $$\text{ATT} = E\big[Y(1) - Y(0) \mid Z = 1\big]$$` }
    ],
    note: String.raw`Phân biệt nhanh: $\text{ATE} = E[\tau]$, $\text{ATT} = E[\tau \mid Z=1]$, $\text{ATC} = E[\tau \mid Z=0]$.`
  },
  m37: {
    steps: [
      { label: 'Định nghĩa ATE', body: String.raw`$$\text{ATE} = \frac{1}{N} \sum_{i=1}^{N} \tau_i = +5 > 0$$` },
      { label: 'Phản ví dụ khi tác động không đồng nhất', body: String.raw`Nếu $\tau = (+12,\ +6,\ -3)$ thì $\text{ATE} = +5$ nhưng vẫn có cá thể chịu tác động âm $\tau_3 = -3$.` }
    ],
    note: String.raw`Không suy diễn tác động trung bình của nhóm thành tác động giống hệt nhau cho mọi cá thể.`
  },
  m38: {
    steps: [
      { label: 'Phát biểu giả định SUTVA', body: String.raw`Kết quả tiềm năng $Y_i(z_i)$ của cá thể $i$ chỉ phụ thuộc vào can thiệp mà chính $i$ nhận, không phụ thuộc vào cách gán can thiệp cho người khác (không giao thoa, no interference).` },
      { label: 'Liên hệ tình huống', body: String.raw`Sinh viên nhóm mới chia sẻ tài liệu cho nhóm cũ làm kết quả nhóm cũ thay đổi do nhóm mới nhận can thiệp, vi phạm trực tiếp SUTVA.` }
    ],
    note: String.raw`Hiện tượng này trong giáo dục và y tế thường gọi là lan tỏa (spillover) hay nhiễm chéo (contamination).`
  },
  m39: {
    steps: [
      { label: 'Xác định cấp ngẫu nhiên hóa', body: String.raw`Phép bốc thăm chia nhóm (4 mới, 4 cũ) được thực hiện ở cấp <strong>lớp</strong> chứ không phải từng sinh viên.` },
      { label: 'Đếm số đơn vị phân bổ', body: String.raw`<code class="inline-code">df["ma_lop"].nunique()</code> trả về $8$ lớp, đúng là số đơn vị thí nghiệm độc lập dùng để phân tích.` }
    ],
    note: String.raw`Lấy $n = 240$ sinh viên làm cỡ mẫu phân tích độc lập sẽ mắc lỗi giả lặp (pseudoreplication) trong thí nghiệm theo cụm.`
  },
  m40: {
    steps: [
      { label: 'Lập bảng $2 \times 2$ theo dữ liệu', body: String.raw`Đặt ca bệnh <code class="inline-code">case = [a, c] = [24, 16]</code> và nhóm chứng <code class="inline-code">ctrl = [b, d] = [24, 56]</code>.` },
      { label: 'Tính odds và tỷ số odds (OR)', body: String.raw`$$\text{Odds}_{\text{case}} = \frac{a}{c}, \qquad \text{Odds}_{\text{ctrl}} = \frac{b}{d} \implies \text{OR} = \frac{a/c}{b/d} = \frac{a \cdot d}{c \cdot b}$$ Thế số: $\text{OR} = \frac{24 \times 56}{16 \times 24} = 3{,}5$.` }
    ],
    note: String.raw`Trong nghiên cứu bệnh chứng, không ước lượng trực tiếp nguy cơ $R_1, R_0$ hay RR được từ mẫu nên người ta dùng OR.`
  },
  m41: {
    steps: [
      { label: 'Nhận diện tử số và mẫu số', body: String.raw`$$\text{RSS} = \sum_{i=1}^{n}(y_i - \hat{y}_i)^2, \qquad \text{TSS} = \sum_{i=1}^{n}(y_i - \bar{y})^2$$` },
      { label: 'Kết luận', body: String.raw`$$R^2 = 1 - \frac{\text{RSS}}{\text{TSS}}$$ đại lượng đo tỷ phần biến thiên của $y$ được mô hình giải thích so với mô hình hằng dự đoán bằng $\bar{y}$.` }
    ],
    note: String.raw`Trên dữ liệu kiểm tra ngoài mẫu, nếu mô hình dự đoán tệ hơn đường ngang $\bar{y}$ thì $R^2$ vẫn có thể âm.`
  },
  m42: {
    steps: [
      { label: 'So sánh công thức $R^2$ và RSE', body: String.raw`$$R^2 = 1 - \frac{\text{RSS}}{\text{TSS}} \quad (\text{không đơn vị}), \qquad \text{RSE} = \sqrt{\frac{\text{RSS}}{n - 2}} \quad (\text{cùng đơn vị } y)$$` },
      { label: 'Kết luận', body: String.raw`Cùng tỷ số $\text{RSS}/\text{TSS} = 0{,}20$ vẫn có thể có $\text{RSS}$ và cỡ mẫu $n$ hoàn toàn khác nhau, dẫn tới $\text{RSE}$ khác nhau.` }
    ],
    note: String.raw`Ví dụ trực tiếp ở câu tự luận e10: hai mẫu đều có $R^2 = 0{,}80$ nhưng $\text{RSE}_A = 2$ giây còn $\text{RSE}_B = 3$ giây.`
  },
  m43: {
    steps: [
      { label: 'Tìm chỉ số nhỏ nhất của mảng lỗi', body: String.raw`Trong <code class="inline-code">loi = [0.84, 0.47, 0.25, 1.90, 9.70]</code>, giá trị nhỏ nhất là $0{,}25$ nằm tại chỉ số $i = 2$ (đánh số từ $0$).` },
      { label: 'Tra ngược sang mảng bậc đa thức', body: String.raw`$$\text{bac}[\text{loi.argmin()}] = \text{bac}[2] = 4$$` }
    ],
    note: String.raw`Đoạn mã minh họa hiện tượng quá khớp (overfitting): khi tăng bậc lên $8$ và $12$, RMSE ngoài mẫu vọt lên $1{,}90$ và $9{,}70$.`
  },
  m44: {
    steps: [
      { label: 'Viết phương trình log-odds và odds', body: String.raw`$$\ln\!\left(\frac{p(x)}{1 - p(x)}\right) = -4 + 0{,}08x \implies \text{odds}(x) = e^{-4 + 0{,}08x}$$` },
      { label: 'Xét khi tăng $x$ lên $x + 1$', body: String.raw`$$\text{logit}(x+1) - \text{logit}(x) = 0{,}08, \qquad \frac{\text{odds}(x+1)}{\text{odds}(x)} = \frac{e^{-4+0{,}08(x+1)}}{e^{-4+0{,}08x}} = e^{0{,}08}$$` }
    ],
    note: String.raw`Trong hồi quy logistic, tác động lên xác suất $p(x)$ là phi tuyến nên không tăng cố định $8$ điểm phần trăm.`
  },
  m45: {
    steps: [
      { label: 'Dịch điều kiện logic sang ma trận nhầm lẫn', body: String.raw`<code class="inline-code">nhan == 1</code> nghĩa là dự đoán dương tính ($\hat{y} = 1$ với ngưỡng $0{,}4$); <code class="inline-code">y == 0</code> nghĩa là nhãn thực tế âm tính.` },
      { label: 'Lấy tổng biến chỉ báo', body: String.raw`$$\sum_{i=1}^{n} \mathbb{I}(\hat{y}_i = 1 \text{ và } y_i = 0) = \text{FP}$$ chính là số ca <strong>dương tính giả</strong> (False Positive).` }
    ],
    note: String.raw`Đối chiếu: $(\hat{y}=1, y=1)$ là TP, $(\hat{y}=0, y=1)$ là FN, $(\hat{y}=0, y=0)$ là TN.`
  },

  // ======================= PHẦN II: TỰ LUẬN (e01 -> e10) =======================
  e01: {
    steps: [
      {
        label: 'Ý 1 (0,3đ): Tìm đường hồi quy OLS',
        body: String.raw`Tính trung bình mẫu:
$$\bar{x} = \frac{1 + 2 + 3 + 4 + 5}{5} = 3, \qquad \bar{y} = \frac{2 + 3 + 5 + 4 + 6}{5} = 4$$
Tính các tổng bình phương và tích chéo:
$$S_{xx} = \sum_{i=1}^{5}(x_i - \bar{x})^2 = (-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2 = 10$$
$$S_{xy} = \sum_{i=1}^{5}(x_i - \bar{x})(y_i - \bar{y}) = (-2)(-2) + (-1)(-1) + 0(1) + 1(0) + 2(2) = 9$$
Hệ số hồi quy bình phương tối thiểu:
$$b_1 = \frac{S_{xy}}{S_{xx}} = \frac{9}{10} = 0{,}9, \qquad b_0 = \bar{y} - b_1 \bar{x} = 4 - 0{,}9(3) = 1{,}3$$
Phương trình đường hồi quy:
$$\hat{y} = 1{,}3 + 0{,}9x$$`
      },
      {
        label: 'Ý 2 (0,2đ): Giá trị dự đoán và phần dư',
        body: String.raw`Tại $x = 3$: $\hat{y}_3 = 1{,}3 + 0{,}9(3) = 4{,}0 \implies e_3 = y_3 - \hat{y}_3 = 5 - 4{,}0 = +1{,}0$.

Tại $x = 4$: $\hat{y}_4 = 1{,}3 + 0{,}9(4) = 4{,}9 \implies e_4 = y_4 - \hat{y}_4 = 4 - 4{,}9 = -0{,}9$.`
      },
      {
        label: 'Ý 3 (0,3đ): So sánh tổng bình phương phần dư (SSE)',
        body: String.raw`Năm giá trị dự đoán của đường OLS là $2{,}2;\ 3{,}1;\ 4{,}0;\ 4{,}9;\ 5{,}8$, cho 5 phần dư $-0{,}2;\ -0{,}1;\ +1{,}0;\ -0{,}9;\ +0{,}2$:
$$\text{SSE}_{\text{OLS}} = (-0{,}2)^2 + (-0{,}1)^2 + 1{,}0^2 + (-0{,}9)^2 + 0{,}2^2 = 0{,}04 + 0{,}01 + 1 + 0{,}81 + 0{,}04 = 1{,}9$$
Với đường $y = x + 1$, năm phần dư là $0;\ 0;\ +1;\ -1;\ 0$:
$$\text{SSE}_{y=x+1} = 0^2 + 0^2 + 1^2 + (-1)^2 + 0^2 = 2{,}0$$
Kết luận: $\text{SSE}_{\text{OLS}} = 1{,}9 < 2{,}0$, phù hợp với tính chất đường OLS cực tiểu hóa tổng bình phương phần dư.`
      }
    ],
    note: String.raw`Kiểm tra nhanh khi làm bài thi: tổng phần dư OLS luôn bằng $0$: $-0{,}2 - 0{,}1 + 1{,}0 - 0{,}9 + 0{,}2 = 0$.`
  },
  e02: {
    steps: [
      {
        label: 'Ý 1 (0,3đ): Các thống kê trước và sau khi sửa',
        body: String.raw`Dãy ban đầu ($n = 10$): $4, 5, 5, 6, 6, 7, 7, 8, 8, 9$ có tổng $\sum x_i = 65$:
$$\bar{x} = \frac{65}{10} = 6{,}5, \qquad \tilde{x} = \frac{6 + 7}{2} = 6{,}5$$
Nửa dưới $\{4, 5, 5, 6, 6\} \implies Q_1 = 5$; nửa trên $\{7, 7, 8, 8, 9\} \implies Q_3 = 8$; suy ra $\text{IQR} = Q_3 - Q_1 = 3$.

Sau khi sửa $9 \to 30$, tổng mới là $65 - 9 + 30 = 86$:
$$\bar{x}' = \frac{86}{10} = 8{,}6$$
Trong khi đó $\tilde{x}' = 6{,}5,\ Q_1' = 5,\ Q_3' = 8,\ \text{IQR}' = 3$ đều không thay đổi.`
      },
      {
        label: 'Ý 2 (0,25đ): Hàng rào trên và kiểm tra ngoại lai',
        body: String.raw`$$\text{Hàng rào trên} = Q_3 + 1{,}5 \cdot \text{IQR} = 8 + 1{,}5(3) = 12{,}5\text{ giây}$$
Trước khi sửa: $9 \le 12{,}5 \implies$ không phải ngoại lai.

Sau khi sửa: $30 > 12{,}5 \implies$ <strong>là ngoại lai</strong>.`
      },
      {
        label: 'Ý 3 (0,25đ): Tìm giá trị ngưỡng $k$',
        body: String.raw`Tổng 9 giá trị đầu là $65 - 9 = 56$. Ta cần:
$$\frac{56 + k}{10} \ge 8 \iff 56 + k \ge 80 \iff k \ge 24$$
Vậy giá trị $k$ nhỏ nhất là $k = 24$ giây.`
      }
    ],
    note: String.raw`Ghi rõ quy ước chia hai nửa mẫu khi tính $Q_1, Q_3$ vì một số tài liệu dùng phương pháp nội suy khác nhau.`
  },
  e03: {
    steps: [
      {
        label: 'Ý 1 (0,3đ): Công thức xác suất toàn phần và Bayes',
        body: String.raw`Gọi $D$ là có bệnh ($P(D) = 0{,}10,\ P(D^c) = 0{,}90$) và $+$ là xét nghiệm dương tính:
$$P(+) = P(D)P(+ \mid D) + P(D^c)P(+ \mid D^c) = 0{,}10(0{,}96) + 0{,}90(0{,}08) = 0{,}096 + 0{,}072 = 0{,}168$$
$$P(D \mid +) = \frac{0{,}096}{0{,}168} = \frac{4}{7} \approx 57{,}14\%$$`
      },
      {
        label: 'Ý 2 (0,25đ): Kỳ vọng và phương sai lợi nhuận 1 máy',
        body: String.raw`Biến $X$ nhận $+1$ với xác suất $0{,}9$ và $-2$ với xác suất $0{,}1$:
$$E(X) = 1(0{,}9) + (-2)(0{,}1) = 0{,}7\text{ triệu đồng}$$
$$E(X^2) = 1^2(0{,}9) + (-2)^2(0{,}1) = 0{,}9 + 0{,}4 = 1{,}3$$
$$\text{Var}(X) = E(X^2) - [E(X)]^2 = 1{,}3 - 0{,}49 = 0{,}81\ (\text{triệu đồng})^2$$`
      },
      {
        label: 'Ý 3 (0,25đ): Xấp xỉ CLT cho tổng $S = \sum_{i=1}^{100} X_i$',
        body: String.raw`Do các máy độc lập cùng phân phối:
$$E(S) = 100 \cdot 0{,}7 = 70, \qquad \text{Var}(S) = 100 \cdot 0{,}81 = 81 \implies \text{SD}(S) = 9$$
Theo Định lý giới hạn trung tâm (CLT):
$$P(S < 61) \approx \Phi\!\left(\frac{61 - 70}{9}\right) = \Phi(-1) = 0{,}1587$$`
      }
    ],
    note: String.raw`Dù độ nhạy xét nghiệm rất cao ($96\%$), tỷ lệ dương tính thật sau xét nghiệm vẫn chỉ $57{,}14\%$ do tỷ lệ mắc nền thấp ($10\%$).`
  },
  e04: {
    steps: [
      {
        label: 'Ý 1 (0,45đ): Tìm $c$, viết $F(x)$, tính $E(X)$ và trung vị',
        body: String.raw`Từ điều kiện chuẩn hóa mật độ:
$$\int_{0}^{2} cx\,dx = c\left.\frac{x^2}{2}\right|_{0}^{2} = 2c = 1 \implies c = \frac{1}{2}$$
Hàm phân phối tích lũy trên toàn trục số:
$$F(x) = \begin{cases} 0 & x < 0 \\ \dfrac{x^2}{4} & 0 \le x \le 2 \\ 1 & x > 2 \end{cases}$$
Kỳ vọng và trung vị $m$:
$$E(X) = \int_{0}^{2} x \cdot \frac{x}{2}\,dx = \left.\frac{x^3}{6}\right|_{0}^{2} = \frac{8}{6} = \frac{4}{3}$$
$$F(m) = \frac{m^2}{4} = \frac{1}{2} \implies m = \sqrt{2} \approx 1{,}414$$`
      },
      {
        label: 'Ý 2 (0,35đ): Bất đẳng thức Chebyshev',
        body: String.raw`Với $Y \in \{3, 5\}$ đồng xác suất $1/2$:
$$E(Y) = \frac{3 + 5}{2} = 4, \qquad \text{Var}(Y) = \frac{1}{2}(3 - 4)^2 + \frac{1}{2}(5 - 4)^2 = 1$$
Trung bình mẫu $M_n = \frac{1}{n}\sum_{i=1}^{n} Y_i$ có $E(M_n) = 4$ và $\text{Var}(M_n) = \frac{\text{Var}(Y)}{n} = \frac{1}{n}$. Áp dụng Chebyshev với $\varepsilon = \frac{1}{2}$:
$$P\!\left(|M_n - 4| \ge \frac{1}{2}\right) \le \frac{\text{Var}(M_n)}{\varepsilon^2} = \frac{1/n}{(1/2)^2} = \frac{4}{n}$$
Để cận trên không vượt quá $\frac{1}{100}$:
$$\frac{4}{n} \le \frac{1}{100} \iff n \ge 400$$`
      }
    ],
    note: String.raw`Ở ý 1, phân phối lệch trái nên trung vị $\sqrt{2} \approx 1{,}414$ lớn hơn kỳ vọng $4/3 \approx 1{,}333$.`
  },
  e05: {
    steps: [
      {
        label: 'Ý 1 (0,3đ): Khoảng tin cậy $95\%$ cho $\mu$',
        body: String.raw`Sai số chuẩn và bậc tự do:
$$\text{SE} = \frac{s}{\sqrt{n}} = \frac{5}{\sqrt{25}} = 1\text{ giây}, \qquad df = n - 1 = 24$$
Tra giá trị tới hạn $t_{0{,}025;\,24} = 2{,}064$:
$$\text{KTC}_{95\%}: \bar{x} \pm t_{0{,}025;\,24} \cdot \text{SE} = 52 \pm 2{,}064(1) = [49{,}936;\ 54{,}064]\text{ giây}$$`
      },
      {
        label: 'Ý 2 (0,3đ): Kiểm định một phía ở mức $\alpha = 5\%$',
        body: String.raw`Giả thuyết: $H_0: \mu = 50$ và $H_A: \mu > 50$.
$$t = \frac{\bar{x} - \mu_0}{\text{SE}} = \frac{52 - 50}{1} = 2{,}0$$
Miền bác bỏ một phía phải có ngưỡng $t_{0{,}05;\,24} = 1{,}711$. Vì $t = 2{,}0 > 1{,}711$, ta <strong>bác bỏ $H_0$</strong>: có đủ bằng chứng ở mức $5\%$ cho thấy thời gian xử lý trung bình vượt quá $50$ giây.`
      },
      {
        label: 'Ý 3 (0,2đ): Kiểm định hai phía ở mức $\alpha = 5\%$',
        body: String.raw`Với $H_A: \mu \neq 50$, ngưỡng tới hạn là $t_{0{,}025;\,24} = 2{,}064$. Vì $|t| = 2{,}0 < 2{,}064$, ta <strong>không bác bỏ $H_0$</strong>. Quyết định thay đổi và nhất quán hoàn toàn với việc $\mu_0 = 50$ vẫn nằm trong $\text{KTC}_{95\%} = [49{,}936;\ 54{,}064]$.`
      }
    ],
    note: String.raw`Mối liên hệ đối ngẫu: $\mu_0$ nằm trong khoảng tin cậy hai phía $100(1-\alpha)\%$ tương đương với việc không bác bỏ $H_0: \mu = \mu_0$ ở kiểm định hai phía mức $\alpha$.`
  },
  e06: {
    steps: [
      {
        label: 'Ý 1 (0,25đ): Xác định $\alpha$, $\beta$ và lực kiểm định',
        body: String.raw`Từ $\alpha = P(\text{báo động} \mid H_0)$ và $\beta = 1 - \text{Power}$:

Ngưỡng A: $\alpha_A = 5\%$, lực $= 80\% \implies \beta_A = 20\%$.

Ngưỡng B: $\alpha_B = 10\%$, lực $= 92\% \implies \beta_B = 8\%$.`
      },
      {
        label: 'Ý 2 (0,25đ): Số ca FP và FN kỳ vọng trên $1000$ ca',
        body: String.raw`Có $900$ ca bình thường và $100$ ca lỗi mức vừa:
$$\text{FP}_A = 900(0{,}05) = 45, \qquad \text{FN}_A = 100(0{,}20) = 20$$
$$\text{FP}_B = 900(0{,}10) = 90, \qquad \text{FN}_B = 100(0{,}08) = 8$$`
      },
      {
        label: 'Ý 3 (0,3đ): Tính tổn thất kỳ vọng và ra quyết định',
        body: String.raw`Trường hợp chi phí bỏ sót $c_{\text{FN}} = 10,\ c_{\text{FP}} = 1$:
$$L_A = 45(1) + 20(10) = 245, \qquad L_B = 90(1) + 8(10) = 170 \implies \text{Chọn B}$$
Trường hợp chi phí bỏ sót giảm còn $c_{\text{FN}} = 2,\ c_{\text{FP}} = 1$:
$$L_A = 45(1) + 20(2) = 85, \qquad L_B = 90(1) + 8(2) = 106 \implies \text{Chọn A}$$`
      }
    ],
    note: String.raw`Ngưỡng tối ưu phụ thuộc vào tỷ lệ chi phí giữa sai lầm loại I và loại II, không thể chỉ nhìn mỗi $\alpha$ hay mỗi lực kiểm định.`
  },
  e07: {
    steps: [
      {
        label: 'Ý 1 (0,2đ): Điểm quan sát và điểm phản thực',
        body: String.raw`Ta chỉ quan sát được $Y_i = Z_i Y_i(1) + (1 - Z_i) Y_i(0)$:

A ($Z=1$): quan sát $80$, phản thực $70$. B ($Z=0$): quan sát $72$, phản thực $76$. C ($Z=1$): quan sát $68$, phản thực $70$. D ($Z=0$): quan sát $76$, phản thực $84$. E ($Z=1$): quan sát $78$, phản thực $72$.`
      },
      {
        label: 'Ý 2 (0,4đ): Tính $\tau_i$, ATE, ATT, ATC và kiểm tra đẳng thức',
        body: String.raw`Tác động cá thể $\tau_i = Y_i(1) - Y_i(0)$: A $= +10$, B $= +4$, C $= -2$, D $= +8$, E $= +6$.
$$\text{ATE} = \frac{10 + 4 - 2 + 8 + 6}{5} = \frac{26}{5} = 5{,}2$$
$$\text{ATT} = \frac{\tau_A + \tau_C + \tau_E}{3} = \frac{10 - 2 + 6}{3} = \frac{14}{3} \approx 4{,}67$$
$$\text{ATC} = \frac{\tau_B + \tau_D}{2} = \frac{4 + 8}{2} = 6$$
Kiểm tra:
$$P(Z=1)\cdot\text{ATT} + P(Z=0)\cdot\text{ATC} = \frac{3}{5}\cdot\frac{14}{3} + \frac{2}{5}\cdot 6 = \frac{14 + 12}{5} = 5{,}2 = \text{ATE}$$`
      },
      {
        label: 'Ý 3 (0,2đ): Chênh lệch quan sát thô',
        body: String.raw`$$\bar{Y}_1 = \frac{80 + 68 + 78}{3} = \frac{226}{3} \approx 75{,}33, \qquad \bar{Y}_0 = \frac{72 + 76}{2} = 74$$
$$\bar{Y}_1 - \bar{Y}_0 = \frac{226}{3} - 74 = \frac{4}{3} \approx 1{,}33$$
Giá trị này thấp hơn nhiều so với $\text{ATE} = 5{,}2$ do hai nhóm khác nhau về năng lực nền trước khi nhận can thiệp.`
      }
    ],
    note: String.raw`Phân tích chính xác: $\bar{Y}_1 - \bar{Y}_0 = \text{ATT} + \underbrace{E[Y(0)\mid Z=1] - E[Y(0)\mid Z=0]}_{\text{sai lệch chọn mẫu}}$.`
  },
  e08: {
    steps: [
      {
        label: 'Ý 1 (0,4đ): So sánh thô và chuẩn hóa theo nhóm tuổi',
        body: String.raw`Tỷ lệ hồi phục thô:
$$R_{\text{mới}} = \frac{72 + 40}{80 + 120} = \frac{112}{200} = 56\%, \qquad R_{\text{cũ}} = \frac{171 + 22}{190 + 60} = \frac{193}{250} = 77{,}2\%$$
Chênh lệch thô: $56\% - 77{,}2\% = -21{,}2$ điểm phần trăm.

Tỷ lệ trong từng tầng tuổi:

Dưới 50 tuổi: Mới $= 72/80 = 90\%$, Cũ $= 171/190 = 90\% \implies \Delta_1 = 0$.

Từ 50 trở lên: Mới $= 40/120 = \frac{1}{3}$, Cũ $= 22/60 = \frac{11}{30} \implies \Delta_2 = \frac{1}{3} - \frac{11}{30} = -\frac{1}{30} \approx -3{,}33$ điểm %.

Chuẩn hóa theo cơ cấu $60\% / 40\%$:
$$\Delta_{\text{chuẩn}} = 0{,}6(0) + 0{,}4\!\left(-\frac{1}{30}\right) = -\frac{1}{75} \approx -1{,}33\text{ điểm \%}$$`
      },
      {
        label: 'Ý 2 (0,4đ): Thiết kế nghiên cứu thuần tập và các chỉ số',
        body: String.raw`Thiết kế: <strong>Nghiên cứu thuần tập</strong> (cohort study) vì theo dõi hai nhóm xác định theo trạng thái phơi nhiễm để đếm ca mắc mới.
$$R_1 = \frac{20}{100} = 0{,}2, \qquad R_0 = \frac{20}{200} = 0{,}1$$
$$\text{RD} = R_1 - R_0 = 0{,}1, \qquad \text{RR} = \frac{R_1}{R_0} = 2$$
$$\text{OR} = \frac{20/80}{20/180} = \frac{180}{80} = \frac{9}{4} = 2{,}25$$`
      }
    ],
    note: String.raw`Ở ý 1, nhóm phương pháp mới chứa nhiều người cao tuổi hơn ($60\%$ so với $24\%$) nên bị kéo tỷ lệ thô xuống mạnh, minh họa rõ hiệu ứng nhiễu do tuổi.`
  },
  e09: {
    steps: [
      {
        label: 'Ý 1 (0,35đ): Tính log-odds, odds và xác suất',
        body: String.raw`Với $\text{logit}(\hat{p}) = -4 + 0{,}08x$, $\text{odds} = e^{\text{logit}}$, $\hat{p} = \frac{\text{odds}}{1 + \text{odds}}$:

Tại $x = 40$: $\text{logit} = -0{,}8$, $\text{odds} = e^{-0{,}8} \approx \frac{1}{2{,}23} \approx 0{,}448$, $\hat{p} = \frac{1}{1 + 2{,}23} \approx 0{,}310$.

Tại $x = 50$: $\text{logit} = 0$, $\text{odds} = e^0 = 1$, $\hat{p} = 0{,}5$.

Tại $x = 60$: $\text{logit} = +0{,}8$, $\text{odds} = e^{0{,}8} \approx 2{,}23$, $\hat{p} = \frac{2{,}23}{3{,}23} \approx 0{,}690$.`
      },
      {
        label: 'Ý 2 (0,2đ): Tỷ số odds cho mỗi bước $+10$ điểm',
        body: String.raw`$$\frac{\text{odds}(x + 10)}{\text{odds}(x)} = \frac{e^{-4 + 0{,}08(x+10)}}{e^{-4 + 0{,}08x}} = e^{0{,}8} \approx 2{,}23$$
Cả hai bước $40 \to 50$ và $50 \to 60$ đều có tỷ số odds không đổi bằng $2{,}23$.`
      },
      {
        label: 'Ý 3 (0,25đ): Tìm điểm nguyên $x$ nhỏ nhất để $\hat{p} \ge 0{,}75$',
        body: String.raw`$$\hat{p} \ge 0{,}75 \iff \frac{\hat{p}}{1 - \hat{p}} \ge \frac{0{,}75}{0{,}25} = 3 \iff -4 + 0{,}08x \ge \ln(3) \approx 1{,}10$$
$$0{,}08x \ge 5{,}10 \iff x \ge \frac{5{,}10}{0{,}08} = 63{,}75 \implies x_{\min} = 64$$`
      }
    ],
    note: String.raw`Vì $x$ phải là số nguyên, luôn làm tròn lên $63{,}75 \to 64$ để bảo đảm $\hat{p} \ge 0{,}75$.`
  },
  e10: {
    steps: [
      {
        label: 'Ý 1 (0,35đ): Tính $R^2$ và RSE của hai mẫu',
        body: String.raw`Mẫu A ($n = 32,\ df = 30$):
$$R_A^2 = 1 - \frac{120}{600} = 0{,}80, \qquad \text{RSE}_A = \sqrt{\frac{120}{32 - 2}} = \sqrt{4} = 2\text{ giây}$$
Mẫu B ($n = 12,\ df = 10$):
$$R_B^2 = 1 - \frac{90}{450} = 0{,}80, \qquad \text{RSE}_B = \sqrt{\frac{90}{12 - 2}} = \sqrt{9} = 3\text{ giây}$$
$R^2$ chỉ đo tỷ lệ phương sai giải thích được (không đơn vị), còn RSE phụ thuộc quy mô tuyệt đối của RSS và bậc tự do $n - 2$.`
      },
      {
        label: 'Ý 2 (0,45đ): Ma trận nhầm lẫn và tổn thất tại ngưỡng $0{,}5$ và $0{,}4$',
        body: String.raw`Dữ liệu gồm $8$ giao dịch (nhãn thật: $1$ tại các giao dịch $\{3, 5, 6, 7, 8\}$; nhãn $0$ tại $\{1, 2, 4\}$).

Tại ngưỡng $0{,}5$: dự đoán $1$ ở $\{4, 5, 6, 8\} \implies \text{TP} = 3,\ \text{FP} = 1\ (\text{gd } 4),\ \text{FN} = 2\ (\text{gd } 3, 7),\ \text{TN} = 2$.
$$\text{Precision} = \frac{3}{4}, \qquad \text{Recall} = \frac{3}{5}, \qquad L_{0{,}5} = 1(2) + 2(10) = 22$$

Tại ngưỡng $0{,}4$: giao dịch $3$ ($p = 0{,}45$) đổi sang dự đoán $1 \implies \text{TP} = 4,\ \text{FP} = 1,\ \text{FN} = 1\ (\text{gd } 7),\ \text{TN} = 2$.
$$\text{Precision} = \frac{4}{5}, \qquad \text{Recall} = \frac{4}{5}, \qquad L_{0{,}4} = 1(2) + 1(10) = 12$$
Kết luận: ngưỡng $0{,}4$ tốt hơn vì giảm tổn thất từ $22$ xuống $12$.`
      }
    ],
    note: String.raw`Khi chi phí bỏ sót ($10$) cao gấp $5$ lần báo động giả ($2$), hạ ngưỡng giúp bắt thêm ca dương tính thật và giảm mạnh tổn thất.`
  },

  // ======================= BỔ SUNG MCQ (m46 -> m80) =======================
  m46: {
    steps: [
      { label: 'Tính số lượt đo mỗi người', body: String.raw`Mỗi người có $5 + 5 + 4 = 14$ lượt đo thực tế (vì ở $28\,^\circ\text{C}$ chỉ đo $4$ lượt).` },
      { label: 'Tính kích thước khung dữ liệu', body: String.raw`Với $40$ người tham gia và $5$ cột dữ liệu: $$\text{số hàng} = 40 \times 14 = 560 \implies \text{shape} = (560,\ 5)$$` }
    ],
    note: String.raw`Bảng kế hoạch đủ $5$ lượt ở cả $3$ mức mới có $40 \times 15 = 600$ hàng; đề hỏi số lượt thực có.`
  },
  m47: {
    steps: [
      { label: 'Ý nghĩa của df.dtypes', body: String.raw`Thuộc tính <code class="inline-code">dtypes</code> trả về kiểu lưu trữ máy tính của từng cột (như <code class="inline-code">int64</code>, <code class="inline-code">float64</code>, <code class="inline-code">object</code>).` },
      { label: 'Đối chiếu vai trò thống kê', body: String.raw`Mã người dùng $101, 102, 103, 104$ vẫn là biến danh nghĩa dùng để định danh, không mang ý nghĩa độ lớn hay thứ bậc.` }
    ],
    note: String.raw`Nếu đổi mã thành A, B, C, D thì mọi kết quả phân tích hợp lệ (số người, tỷ lệ gia hạn) đều giữ nguyên.`
  },
  m48: {
    steps: [
      { label: 'Xác định tử số và mẫu số', body: String.raw`Tử số <code class="inline-code">t.loc["A", "được"]</code> là số hồ sơ vừa thuộc A vừa được học bổng. Mẫu số <code class="inline-code">t["được"].sum()</code> là tổng số hồ sơ được học bổng.` },
      { label: 'Viết xác suất có điều kiện', body: String.raw`$$P(A \mid \text{được}) = \frac{n(A \cap \text{được})}{n(\text{được})}$$` }
    ],
    note: String.raw`Muốn tính tỷ lệ được học bổng trong A thì mẫu số phải là tổng hàng A: <code class="inline-code">t.loc["A"].sum()</code>.`
  },
  m49: {
    steps: [
      { label: 'Phân nhóm và bậc tự do', body: String.raw`Mỗi máy có $n_j = 5$ phép đo. Tham số <code class="inline-code">ddof=1</code> (Delta Degrees of Freedom) dùng mẫu số $n_j - 1 = 4$.` },
      { label: 'Công thức phương sai mẫu', body: String.raw`$$s_j^2 = \frac{1}{5 - 1}\sum_{i=1}^{5}(x_{ij} - \bar{x}_j)^2 = \frac{1}{4}\sum_{i=1}^{5}(x_{ij} - \bar{x}_j)^2$$` }
    ],
    note: String.raw`Trong pandas mặc định <code class="inline-code">var()</code> dùng <code class="inline-code">ddof=1</code>; trong NumPy mặc định <code class="inline-code">np.var()</code> dùng <code class="inline-code">ddof=0</code>.`
  },
  m50: {
    steps: [
      { label: 'Tính độ thay đổi trung vị', body: String.raw`Dãy trước và sau khi sửa đều có hai phần tử giữa là $6$ và $7$ nên $\tilde{x} = \tilde{y} = 6{,}5 \implies \tilde{y} - \tilde{x} = 0$.` },
      { label: 'Tính độ thay đổi trung bình', body: String.raw`$$\bar{y} - \bar{x} = \frac{30 - 9}{10} = \frac{21}{10} = 2{,}1\text{ giây}$$` }
    ],
    note: String.raw`Sai số nhỏ ở đuôi ($2.0999999999999996$) chỉ là sai số biểu diễn số thực dấu phẩy động IEEE 754.`
  },
  m51: {
    steps: [
      { label: 'Xác định số hàng sau groupby', body: String.raw`Có đúng $3$ loài chim nên <code class="inline-code">groupby("loai")</code> tạo ra $3$ hàng.` },
      { label: 'Xác định giá trị từng hàng', body: String.raw`Hàm <code class="inline-code">.mean()</code> tính cặp $(\overline{\text{canh}}_j,\ \overline{\text{khoi\_luong}}_j)$ cho từng loài $j \in \{A, B, C\}$.` }
    ],
    note: String.raw`Chỉ giữ $3$ điểm trung bình sẽ làm mất thông tin về mức biến thiên nội bộ trong từng loài.`
  },
  m52: {
    steps: [
      { label: 'Bản chất biến nhị phân $0/1$', body: String.raw`Trung bình cộng của biến chỉ báo $Y \in \{0, 1\}$ trên toàn nhóm đúng bằng tỷ lệ quan sát có $Y = 1$: $$\bar{Y}_g = \frac{\sum_{i \in g} Y_i}{n_g}$$` },
      { label: 'Tránh bẫy lọc dữ liệu', body: String.raw`Nếu lọc <code class="inline-code">df.gian_lan == 1</code> trước khi tính trung bình thì mọi dòng còn lại đều bằng $1$, làm kết quả luôn bằng $1{,}0$.` }
    ],
    note: String.raw`Luôn giữ toàn bộ giao dịch (cả hợp lệ lẫn gian lận) khi tính tỷ lệ hoặc nguy cơ.`
  },
  m53: {
    steps: [
      { label: 'Viết công thức hệ số góc OLS', body: String.raw`$$b_1 = \frac{S_{xy}}{S_{xx}} = \frac{\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})}{\sum_{i=1}^{n}(x_i - \bar{x})^2}$$` },
      { label: 'Ánh xạ sang mảng NumPy', body: String.raw`Với <code class="inline-code">u = x - x.mean()</code> và <code class="inline-code">v = y - y.mean()</code>, biểu thức tương ứng là <code class="inline-code">(u * v).sum() / (u * u).sum()</code>.` }
    ],
    note: String.raw`Nếu đảo mẫu số thành <code class="inline-code">(v * v).sum()</code> thì ta nhận được hệ số góc khi hồi quy $x$ theo $y$.`
  },
  m54: {
    steps: [
      { label: 'Điều kiện cực tiểu OLS theo $c$', body: String.raw`Đặt đạo hàm riêng của $S(a, b, c) = \sum (y_i - a - bx_i - cD_i)^2$ theo $c$ bằng $0$: $$\frac{\partial S}{\partial c} = -2\sum_{i} D_i e_i = 0 \implies \sum_{i} D_i e_i = 0$$` },
      { label: 'Diễn giải theo biến chỉ báo $D$', body: String.raw`Vì $D_i = 1$ với sách bìa cứng và $D_i = 0$ với sách bìa mềm, tổng chỉ giữ phần dư của các cuốn bìa cứng.` }
    ],
    note: String.raw`Kết hợp với $\sum e_i = 0$, ta suy ra tổng phần dư của nhóm bìa mềm cũng bằng $0$.`
  },
  m55: {
    steps: [
      { label: 'Đếm số phần tử True của (A & B)', body: String.raw`Có đúng $6$ mối hàn được cả hai người cùng đánh dấu.` },
      { label: 'Chia cho cỡ mẫu', body: String.raw`Hàm <code class="inline-code">.mean()</code> trên mảng Boolean dài $100$ tính tỷ lệ phần tử <code class="inline-code">True</code>: $$P(A \cap B) = \frac{6}{100} = 0{,}06$$` }
    ],
    note: String.raw`Phân biệt với xác suất có điều kiện: $P(A \mid B) = 6/30$ và $P(B \mid A) = 6/20$.`
  },
  m56: {
    steps: [
      { label: 'Tham số phép rút không hoàn lại', body: String.raw`Lấy $2$ viên bi khác nhau từ danh sách $15$ mã cần truyền <code class="inline-code">size=2</code> và <code class="inline-code">replace=False</code>.` },
      { label: 'Loại phương án sai', body: String.raw`Dùng <code class="inline-code">replace=True</code> mô phỏng lấy có hoàn lại (có thể trùng một viên bi hai lần).` }
    ],
    note: String.raw`Dùng <code class="inline-code">np.arange(15)</code> gán mã duy nhất cho từng bi giúp dễ theo dõi từng phần tử khi mô phỏng.`
  },
  m57: {
    steps: [
      { label: 'Tính xác suất thắng trò 1', body: String.raw`Xác suất trượt mặt $6$ ở $1$ lần gieo là $5/6$, qua $4$ lần độc lập là $(5/6)^4$: $$P(\text{thắng trò 1}) = 1 - \left(\frac{5}{6}\right)^4 \approx 1 - 0{,}4823 = 0{,}5177$$` },
      { label: 'Tính xác suất thắng trò 2', body: String.raw`Xác suất trượt cặp $(6, 6)$ ở $1$ lần gieo là $35/36$, qua $24$ lần độc lập là $(35/36)^{24}$: $$P(\text{thắng trò 2}) = 1 - \left(\frac{35}{36}\right)^{24} \approx 1 - 0{,}5086 = 0{,}4914$$` }
    ],
    note: String.raw`De Méré tưởng hai trò cùng xác suất vì $4/6 = 24/36$, nhưng các biến cố "ra mặt 6 ở các lượt" không xung khắc nên không được cộng trực tiếp.`
  },
  m58: {
    steps: [
      { label: 'Đếm số cặp thỏa mãn', body: String.raw`Điều kiện $\max(i, j) \le 3$ tương đương $i \in \{1, 2, 3\}$ và $j \in \{1, 2, 3\}$, cho $3 \times 3 = 9$ cặp.` },
      { label: 'Chia cho tổng không gian mẫu', body: String.raw`$$F_M(3) = P(M \le 3) = \frac{9}{36} = \frac{1}{4}$$` }
    ],
    note: String.raw`Tổng quát với hai xúc xắc cân đối: $F_M(k) = P(M \le k) = k^2/36$ với $k \in \{1, \dots, 6\}$.`
  },
  m59: {
    steps: [
      { label: 'Đối chiếu quy ước SciPy', body: String.raw`Trong <code class="inline-code">scipy.stats.hypergeom(M, n, N)</code>: $M = 40$ là tổng cỡ lô, $n = 6$ là số sản phẩm lỗi trong lô, $N = 5$ là số sản phẩm rút ra không hoàn lại.` },
      { label: 'Hàm pmf tại $k = 1$', body: String.raw`$$P(X = 1) = \frac{\binom{6}{1}\binom{34}{4}}{\binom{40}{5}}$$` }
    ],
    note: String.raw`Rất dễ nhầm ký hiệu giữa toán học ($N$ tổng thể, $K$ thành công, $n$ mẫu) và SciPy ($M$ tổng thể, $n$ thành công, $N$ mẫu).`
  },
  m60: {
    steps: [
      { label: 'Viết tử số và mẫu số', body: String.raw`Tử số là $P(X = 2)$, mẫu số là $1 - P(X \le 1) = P(X \ge 2)$.` },
      { label: 'Nhận diện xác suất có điều kiện', body: String.raw`$$\frac{P(X = 2)}{P(X \ge 2)} = \frac{P(X = 2 \cap X \ge 2)}{P(X \ge 2)} = P(X = 2 \mid X \ge 2)$$` }
    ],
    note: String.raw`Nếu mẫu số là <code class="inline-code">1 - poisson.cdf(0, 3)</code> thì mới là điều kiện $X \ge 1$.`
  },
  m61: {
    steps: [
      { label: 'Tính phương sai của trung bình mẫu', body: String.raw`Với $n$ phép đo độc lập cùng phương sai $v$: $$\text{Var}(\bar{X}_n) = \frac{v}{n}$$` },
      { label: 'Áp dụng bất đẳng thức Chebyshev', body: String.raw`$$P(|\bar{X}_n - \mu| \ge h) \le \frac{\text{Var}(\bar{X}_n)}{h^2} = \frac{v}{n h^2}$$ Vì xác suất không vượt quá $1$, lấy <code class="inline-code">min(1, v / (n * h**2))</code>.` }
    ],
    note: String.raw`Chebyshev không cần giả định phân phối chuẩn nhưng thường cho cận lỏng hơn xấp xỉ CLT.`
  },
  m62: {
    steps: [
      { label: 'Đọc tham số phân phối chuẩn', body: String.raw`<code class="inline-code">loc=10</code> là trung bình $\mu = 10$, <code class="inline-code">scale=1</code> là độ lệch chuẩn $\sigma = 1$ (đúng là dây chuyền B).` },
      { label: 'Hiệu hàm CDF', body: String.raw`$$F_B(11) - F_B(9) = P(9 \le X_B \le 11) = \Phi(1) - \Phi(-1) \approx 0{,}6826$$` }
    ],
    note: String.raw`Dây chuyền A là phân phối đều trên $[8, 12]$ nên $P(9 \le X_A \le 11) = \frac{11 - 9}{12 - 8} = 0{,}50$.`
  },
  m63: {
    steps: [
      { label: 'Quy đổi tham số sang SciPy', body: String.raw`Với phân phối mũ $X \sim \text{Exp}(\lambda)$, SciPy đặt <code class="inline-code">scale = 1/λ = E(X)</code>. Ở đây $E(X) = 2$ phút nên <code class="inline-code">scale=2</code>.` },
      { label: 'Tính xác suất đuôi phải', body: String.raw`$$P(X > 3) = \text{expon.sf}(3,\ \text{scale}=2) = e^{-3/2} = e^{-1{,}5} \approx 0{,}2231$$` }
    ],
    note: String.raw`Truyền nhầm <code class="inline-code">scale=0.5</code> sẽ tính cho biến có kỳ vọng $0{,}5$ phút thay vì $2$ phút.`
  },
  m64: {
    steps: [
      { label: 'Phân tích $a$ và $b$', body: String.raw`$$a = P(\text{bệnh})P(+ \mid \text{bệnh}) = 0{,}02 \times 0{,}96 = 0{,}0192$$ $$b = P(\text{không bệnh})P(+ \mid \text{không bệnh}) = 0{,}98 \times 0{,}08 = 0{,}0784$$` },
      { label: 'Áp dụng Bayes', body: String.raw`$$\frac{b}{a + b} = \frac{P(\text{không bệnh} \cap +)}{P(+)} = P(\text{không bệnh} \mid +) \approx 80{,}33\%$$` }
    ],
    note: String.raw`Đây là tỷ lệ dương tính giả trong số ca dương (FDR), khác hẳn tỷ lệ dương tính trong người khỏe ($8\%$).`
  },
  m65: {
    steps: [
      { label: 'Biểu diễn tổng lợi nhuận $S$ theo số máy lỗi $K$', body: String.raw`Có $K$ máy lỗi (lỗ $2$ triệu/máy) và $100 - K$ máy tốt (lãi $1$ triệu/máy): $$S = (100 - K)\cdot 1 + K\cdot(-2) = 100 - 3K$$` },
      { label: 'Ý nghĩa điều kiện', body: String.raw`Biểu thức <code class="inline-code">((100 - 3 * K) < 61).mean()</code> lấy tỷ lệ trong $10\,000$ lô mô phỏng có tổng lợi nhuận dưới $61$ triệu đồng.` }
    ],
    note: String.raw`Điều kiện $100 - 3K < 61$ tương đương $K > 13$.`
  },
  m66: {
    steps: [
      { label: 'Khôi phục đầy đủ cỡ mẫu $n$', body: String.raw`Hàm <code class="inline-code">np.repeat(w, f)</code> lặp từng mức khối lượng theo tần số để tạo mảng <code class="inline-code">x</code> có đủ $n = \sum f_i = 10$ con chuột.` },
      { label: 'Công thức sai số chuẩn', body: String.raw`$$\text{SE} = \frac{s}{\sqrt{n}} = \frac{\text{x.std(ddof=1)}}{\sqrt{\text{x.size}}}$$` }
    ],
    note: String.raw`Tính <code class="inline-code">std</code> trực tiếp trên <code class="inline-code">w</code> sẽ bỏ qua trọng số tần số <code class="inline-code">f</code>.`
  },
  m67: {
    steps: [
      { label: 'Phân biệt hai loại sai số', body: String.raw`Công thức biên sai số $z^*\sqrt{\hat{p}(1-\hat{p})/n}$ chỉ đo sai số ngẫu nhiên do lấy mẫu.` },
      { label: 'Hạn chế của mẫu tự nguyện', body: String.raw`Người tự nguyện trả lời có thể khác biệt hệ thống với người không trả lời; tăng cỡ mẫu hay tăng $z^*$ đều không loại bỏ được sai lệch tự chọn.` }
    ],
    note: String.raw`Luôn kiểm tra cơ chế thu thập mẫu trước khi tin tưởng khoảng tin cậy hay giá trị $p$.`
  },
  m68: {
    steps: [
      { label: 'Xác định đơn vị độc lập', body: String.raw`Hai lượt đo trên cùng một máy có thể tương quan; chỉ có $4$ máy là độc lập với nhau.` },
      { label: 'Bootstrap theo cụm (cluster bootstrap)', body: String.raw`Lấy mẫu lại có hoàn lại ở cấp đơn vị độc lập ($4$ máy) và mang theo toàn bộ $2$ lượt đo bên trong mỗi máy được chọn.` }
    ],
    note: String.raw`Rút rời $8$ lượt đo sẽ phá vỡ cấu trúc phụ thuộc và làm sai số chuẩn bootstrap bị ước lượng quá nhỏ.`
  },
  m69: {
    steps: [
      { label: 'Đọc mức phân vị', body: String.raw`Mức $0{,}025$ là phân vị $2{,}5\%$ và $0{,}975$ là phân vị $97{,}5\%$, bao phủ đúng $95\%$ ở giữa phân phối.` },
      { label: 'Ý nghĩa trong bootstrap', body: String.raw`Hai giá trị này tạo khoảng tin cậy bootstrap theo phương pháp phân vị $95\%$ cho trung vị tổng thể (khi số lần lặp $B$ đủ lớn).` }
    ],
    note: String.raw`Trong thực tế thường dùng $B \ge 1000$ hoặc $10\,000$ lần lặp chứ không chỉ $5$ lần.`
  },
  m70: {
    steps: [
      { label: 'Logic kiểm định giả thuyết', body: String.raw`Không bác bỏ $H_0$ chỉ có nghĩa là quan sát chưa đủ bất thường so với $p_0 = 0{,}60$ để vượt ngưỡng $\alpha = 5\%$.` },
      { label: 'Tránh kết luận quá mức', body: String.raw`Ta không thể kết luận chắc chắn $p = 0{,}60$ hay $p < 0{,}60$, và cũng không được gán xác suất $95\%$ cho $H_0$.` }
    ],
    note: String.raw`Viết chuẩn: "Chưa đủ bằng chứng thống kê ở mức $5\%$ để kết luận tỷ lệ hoàn tất vượt $60\%$."`
  },
  m71: {
    steps: [
      { label: 'Tính số ca FP và FN kỳ vọng', body: String.raw`$$\text{fp} = 900 \times [0{,}05;\ 0{,}10] = [45;\ 90]$$ $$\text{fn} = 100 \times (1 - [0{,}80;\ 0{,}92]) = [20;\ 8]$$` },
      { label: 'Tính tổn thất kỳ vọng', body: String.raw`$$L = \text{fp} + 10\cdot\text{fn} = [45 + 200;\ 90 + 80] = [245;\ 170]$$` }
    ],
    note: String.raw`Ngưỡng B có tổn thất thấp hơn ($170 < 245$) dù $\alpha$ cao hơn ($10\%$ so với $5\%$) vì tránh được nhiều ca bỏ sót đắt đỏ.`
  },
  m72: {
    steps: [
      { label: 'Đọc bảng chéo năm học và phương pháp', body: String.raw`Ở tầng năm nhất chỉ có $2$ sinh viên và cả hai đều dùng phương pháp "mới" (ô "cũ" bằng $0$).` },
      { label: 'Phân biệt mẫu nhỏ và vi phạm tổng thể', body: String.raw`Chỉ từ $2$ quan sát mà chưa biết cơ chế phân bổ, chưa đủ căn cứ khẳng định xác suất chọn "cũ" trong tổng thể năm nhất bằng $0$.` }
    ],
    note: String.raw`Kiểm tra tính chồng lấn (positivity) cần kết hợp cả bảng dữ liệu lẫn quy định phân bổ thực tế.`
  },
  m73: {
    steps: [
      { label: 'Chọn đúng cỡ mẫu và không lặp', body: String.raw`Cần gán đúng $40$ sinh viên khác nhau trong $80$ sinh viên vào nhóm mới: <code class="inline-code">rng.choice(ids, size=40, replace=False)</code>.` },
      { label: 'Tránh sai lệch chọn thứ tự', body: String.raw`Cắt lát <code class="inline-code">ids[:40]</code> không hề ngẫu nhiên nếu danh sách đã xếp theo thứ tự ghi danh hay điểm số.` }
    ],
    note: String.raw`Dùng <code class="inline-code">replace=True</code> có thể rút trùng một mã sinh viên nhiều lần, làm sai số lượng thực tế.`
  },
  m74: {
    steps: [
      { label: 'Công thức tỷ lệ gộp theo nhóm điều trị', body: String.raw`$$R_g = \frac{\sum_{s \in g} v_s}{\sum_{s \in g} n_s}$$` },
      { label: 'Lý do loại trung bình tỷ lệ tầng', body: String.raw`Lệnh <code class="inline-code">(df.v / df.n).mean()</code> gán trọng số bằng nhau cho mọi tầng bất kể cỡ tầng khác nhau và còn trộn cả hai nhóm điều trị.` }
    ],
    note: String.raw`Tổng hợp tỷ lệ nhiều tầng luôn cộng riêng tử số và cộng riêng mẫu số trước khi chia.`
  },
  m75: {
    steps: [
      { label: 'Tính tổng số sinh viên mỗi khối', body: String.raw`Khối cao có $4 \times 30 = 120$ sinh viên; khối thấp có $6 \times 30 = 180$ sinh viên.` },
      { label: 'Quy đổi trọng số', body: String.raw`$$\frac{120}{300} = \frac{4}{10}, \qquad \frac{180}{300} = \frac{6}{10}$$ Đúng là trọng số $[4, 6]$ của $10$ lớp tham gia.` }
    ],
    note: String.raw`Nếu áp dụng sang quần thể mới có $70\%$ khối cao thì phải đổi trọng số sang $[0{,}7,\ 0{,}3]$.`
  },
  m76: {
    steps: [
      { label: 'Tính hai tỷ lệ hoàn tất', body: String.raw`$$\hat{p}_A = \frac{90}{1200} = 0{,}075\ (7{,}5\%), \qquad \hat{p}_B = \frac{126}{1200} = 0{,}105\ (10{,}5\%)$$` },
      { label: 'Tính hiệu <code class="inline-code">np.diff</code>', body: String.raw`<code class="inline-code">np.diff([0.075, 0.105])[0]</code> $= 0{,}105 - 0{,}075 = 0{,}03$. Nhân $100$ cho <strong>$3$ điểm phần trăm</strong>.` }
    ],
    note: String.raw`Phân biệt rạch ròi: tăng tuyệt đối là $3$ điểm phần trăm, còn tăng tương đối là $3\%/7{,}5\% = 40\%$.`
  },
  m77: {
    steps: [
      { label: 'Mở rộng bảng tần số về dữ liệu cá nhân', body: String.raw`<code class="inline-code">idx = df.index.repeat(df["f"])</code> lặp chỉ số mỗi hàng đúng bằng số người <code class="inline-code">f</code> trong hàng đó (tạo đủ $12$ chỉ số).` },
      { label: 'Tính tương quan trên 2 cột điểm và lương', body: String.raw`<code class="inline-code">df.loc[idx, ["x", "y"]].corr()</code> tính ma trận tương quan Pearson đúng trọng số tần số.` }
    ],
    note: String.raw`Tính trực tiếp <code class="inline-code">df[["x", "y"]].corr()</code> sẽ coi sai rằng $4$ dòng dữ liệu đều có trọng số ngang nhau.`
  },
  m78: {
    steps: [
      { label: 'Công thức RSE cho hồi quy đơn', body: String.raw`Với mô hình $y = b_0 + b_1 x$ có $2$ tham số được ước lượng, bậc tự do phần dư là $\nu = n - 2$: $$\text{RSE} = \sqrt{\frac{\text{RSS}}{\nu}}$$` },
      { label: 'Kiểm tra kết quả', body: String.raw`Mẫu A: $\sqrt{120/30} = 2$; Mẫu B: $\sqrt{90/10} = 3$.` }
    ],
    note: String.raw`Chia cho $n$ thay vì $n - 2$ sẽ đánh giá thấp sai số chuẩn phần dư, đặc biệt rõ khi $n$ nhỏ.`
  },
  m79: {
    steps: [
      { label: 'Đảo ngược hàm logit', body: String.raw`$$\ln\!\left(\frac{p}{1 - p}\right) = \eta \iff \frac{p}{1 - p} = e^{\eta} \iff p = \frac{e^{\eta}}{1 + e^{\eta}} = \frac{1}{1 + e^{-\eta}}$$` },
      { label: 'Chuyển sang mã NumPy', body: String.raw`<code class="inline-code">1 / (1 + np.exp(-eta))</code> luôn trả về xác suất nằm trong $(0, 1)$.` }
    ],
    note: String.raw`Bẫy hay gặp: viết thiếu dấu trừ thành <code class="inline-code">1 / (1 + np.exp(eta))</code> sẽ cho xác suất $1 - p$ ngược lại.`
  },
  m80: {
    steps: [
      { label: 'Tính đơn điệu của tập dự đoán dương', body: String.raw`Nếu ngưỡng mới $\tau_2 < \tau_1$ thì mọi quan sát thỏa mãn $p_i \ge \tau_1$ đều thỏa mãn $p_i \ge \tau_2$: $$\{i : p_i \ge \tau_1\} \subseteq \{i : p_i \ge \tau_2\}$$` },
      { label: 'Hệ quả', body: String.raw`Số ca gán nhãn $1$ (cả TP và FP) đều không giảm, do đó Recall không giảm; tuy nhiên Precision và tổn thất có thể tăng hoặc giảm.` }
    ],
    note: String.raw`Ở câu tự luận e10, hạ ngưỡng từ $0{,}5$ xuống $0{,}4$ làm TP tăng $3 \to 4$ và FP giữ nguyên $1$, khiến Precision tình cờ tăng.`
  },

  // ======================= BỔ SUNG TỰ LUẬN (e11 -> e15) =======================
  e11: {
    steps: [
      {
        label: 'Ý 1 (0,25đ): Khôi phục ngoài miền Bắc',
        body: String.raw`Lấy hàng "Toàn bộ" trừ hàng "Miền Bắc" cho từng thiết bị:

Điện thoại ngoài miền Bắc: $24 - 2 = 22$ vụ trên $800 - 200 = 600$ giao dịch.

Máy tính ngoài miền Bắc: $4 - 2 = 2$ vụ trên $400 - 100 = 300$ giao dịch.`
      },
      {
        label: 'Ý 2 (0,4đ): So sánh tỷ lệ gian lận ở từng phạm vi',
        body: String.raw`Toàn bộ: Điện thoại $= \frac{24}{800} = 3\%$, Máy tính $= \frac{4}{400} = 1\%$ (Điện thoại cao hơn).

Ngoài miền Bắc: Điện thoại $= \frac{22}{600} = \frac{11}{300} \approx 3{,}67\%$, Máy tính $= \frac{2}{300} \approx 0{,}67\%$ (Điện thoại cao hơn).

Miền Bắc: Điện thoại $= \frac{2}{200} = 1\%$, Máy tính $= \frac{2}{100} = 2\%$ (<strong>Máy tính cao hơn</strong>, ngược hướng so với toàn bộ và ngoài miền Bắc).`
      },
      {
        label: 'Ý 3 (0,15đ): Khi lọc bỏ giao dịch hợp lệ',
        body: String.raw`Lọc bỏ giao dịch hợp lệ làm mất mẫu số (tổng số giao dịch theo từng cặp vùng và thiết bị), nên không thể tính tỷ lệ hay nguy cơ gian lận mà chỉ còn đếm được số vụ gian lận.`
      }
    ],
    note: String.raw`Đây là ví dụ minh họa lý do phải phân tầng trước khi kết luận từ bảng gộp.`
  },
  e12: {
    steps: [
      {
        label: 'Ý 1 (0,5đ): Xác suất có điều kiện của $X \sim \text{Poisson}(3)$',
        body: String.raw`Dùng $P(X = k) = e^{-3}\frac{3^k}{k!}$:
$$P(X = 0) = e^{-3}, \qquad P(X = 1) = 3e^{-3}, \qquad P(X = 2) = \frac{9}{2}e^{-3} = 4{,}5\,e^{-3}$$
$$P(X \ge 1) = 1 - e^{-3}, \qquad P(X \ge 2) = 1 - 4e^{-3}$$
Tính hai xác suất có điều kiện:
$$P(X = 2 \mid X \ge 1) = \frac{4{,}5\,e^{-3}}{1 - e^{-3}}, \qquad P(X = 2 \mid X \ge 2) = \frac{4{,}5\,e^{-3}}{1 - 4e^{-3}}$$
Vì cùng tử số dương và $1 - 4e^{-3} < 1 - e^{-3}$ nên $P(X = 2 \mid X \ge 2) > P(X = 2 \mid X \ge 1)$.`
      },
      {
        label: 'Ý 2 (0,3đ): Có hoàn lại và không hoàn lại',
        body: String.raw`Có hoàn lại: $X \sim \text{Binomial}(5,\ \frac{6}{40}) = \text{Binomial}(5,\ 0{,}15)$:
$$P(X = 1) = \binom{5}{1}(0{,}15)^1(0{,}85)^4$$
Không hoàn lại: $X \sim \text{Hypergeometric}(N = 40,\ K = 6,\ n = 5)$:
$$P(X = 1) = \frac{\binom{6}{1}\binom{34}{4}}{\binom{40}{5}}$$`
      }
    ],
    note: String.raw`Khi kiểm tra có điều kiện trên biến cố $A$ nào thì luôn phải chia lại cho $P(A)$ thay vì dùng nguyên PMF ban đầu.`
  },
  e13: {
    steps: [
      {
        label: 'Ý 1 (0,4đ): Phân phối bootstrap chính xác trên $(1, 1, 4)$',
        body: String.raw`Hai vị trí mang giá trị $1$ vẫn phải đếm riêng nên có $3^3 = 27$ dãy có thứ tự đồng khả năng. Số lần rút trúng vị trí giá trị $4$ là $K \sim \text{Binomial}(3,\ 1/3)$:
$$\begin{aligned}
K = 0:&\quad \bar{X}^* = 1,\quad P = \frac{8}{27} \\
K = 1:&\quad \bar{X}^* = 2,\quad P = \frac{12}{27} \\
K = 2:&\quad \bar{X}^* = 3,\quad P = \frac{6}{27} \\
K = 3:&\quad \bar{X}^* = 4,\quad P = \frac{1}{27}
\end{aligned}$$
Kỳ vọng trung bình bootstrap:
$$E(\bar{X}^*) = \frac{8(1) + 12(2) + 6(3) + 1(4)}{27} = \frac{54}{27} = 2 = \bar{x}$$`
      },
      {
        label: 'Ý 2 (0,4đ): Giá trị $p$ một phía và hai phía khi tung xu',
        body: String.raw`Tổng số dãy có ít nhất $16$ mặt ngửa:
$$4845 + 1140 + 190 + 20 + 1 = 6196$$
Giá trị $p$ một phía ($H_A: p > 1/2$):
$$p_{\text{1 phía}} = \frac{6196}{1\,048\,576} \approx 0{,}00591 < 0{,}01 \implies \text{Bác bỏ } H_0$$
Do đối xứng quanh $10$, đuôi trái $\{0, 1, 2, 3, 4\}$ cũng có $6196$ dãy:
$$p_{\text{2 phía}} = \frac{2 \times 6196}{1\,048\,576} = \frac{12\,392}{1\,048\,576} \approx 0{,}01182 > 0{,}01 \implies \text{Không bác bỏ } H_0$$`
      }
    ],
    note: String.raw`Ví dụ cho thấy rõ vì sao phải xác định trước kiểm định một phía hay hai phía trước khi xem dữ liệu.`
  },
  e14: {
    steps: [
      {
        label: 'Ý 1 (0,25đ): Tỷ lệ hoàn tất và mức tăng',
        body: String.raw`$$\hat{p}_A = \frac{90}{1200} = 0{,}075\ (7{,}5\%), \qquad \hat{p}_B = \frac{126}{1200} = 0{,}105\ (10{,}5\%)$$
Chênh lệch tuyệt đối: $\hat{p}_B - \hat{p}_A = 0{,}03 = 3$ điểm phần trăm.

Mức tăng tương đối so với A: $\frac{0{,}03}{0{,}075} = 0{,}40 = 40\%$.`
      },
      {
        label: 'Ý 2 (0,25đ): Giả thuyết, tỷ lệ gộp và điều kiện xấp xỉ',
        body: String.raw`Giả thuyết: $H_0: p_A = p_B$ và $H_A: p_A \neq p_B$.
$$\hat{p}_{\text{pool}} = \frac{90 + 126}{1200 + 1200} = \frac{216}{2400} = 0{,}09$$
Số kỳ vọng mỗi nhóm dưới $H_0$: hoàn tất $1200(0{,}09) = 108 \ge 10$; không hoàn tất $1200(0{,}91) = 1092 \ge 10$. Điều kiện xấp xỉ chuẩn thỏa mãn.`
      },
      {
        label: 'Ý 3 (0,3đ): Sai số chuẩn gộp, thống kê $z$ và kết luận',
        body: String.raw`$$\text{SE}_{\text{pool}} = \sqrt{0{,}09 \cdot 0{,}91 \cdot \left(\frac{1}{1200} + \frac{1}{1200}\right)} = \sqrt{0{,}0001365} \approx 0{,}01168$$
$$z = \frac{0{,}105 - 0{,}075}{0{,}01168} \approx 2{,}57$$
Vì $|z| = 2{,}57 > 1{,}96$, ta <strong>bác bỏ $H_0$</strong> ở mức ý nghĩa $5\%$ và kết luận hai giao diện có tỷ lệ hoàn tất khác nhau.`
      }
    ],
    note: String.raw`Khi kiểm định $H_0: p_A = p_B$ bắt buộc dùng tỷ lệ gộp $\hat{p}_{\text{pool}}$ để tính sai số chuẩn, không dùng riêng $\hat{p}_A, \hat{p}_B$.`
  },
  e15: {
    steps: [
      {
        label: 'Ý 1 (0,45đ): Tính TSS, RSS và $R^2$ cho Mô hình A và B',
        body: String.raw`Trung bình khối lượng thật $\bar{y} = \frac{3 + 5 + 4 + 6 + 7}{5} = 5\text{ kg}$:
$$\text{TSS} = (-2)^2 + 0^2 + (-1)^2 + 1^2 + 2^2 = 10\text{ kg}^2$$
Mô hình A có phần dư $(+0{,}4;\ -0{,}4;\ -0{,}3;\ +0{,}5;\ -0{,}2)$:
$$\text{RSS}_A = 0{,}16 + 0{,}16 + 0{,}09 + 0{,}25 + 0{,}04 = 0{,}70\text{ kg}^2 \implies R_A^2 = 1 - \frac{0{,}70}{10} = 0{,}93$$
Mô hình B có phần dư $(-1;\ 0;\ -1;\ +1;\ +1)$:
$$\text{RSS}_B = 1 + 0 + 1 + 1 + 1 = 4{,}0\text{ kg}^2 \implies R_B^2 = 1 - \frac{4{,}0}{10} = 0{,}60$$`
      },
      {
        label: 'Ý 2 (0,35đ): Nhận diện quá khớp và tính RSS ngoài mẫu',
        body: String.raw`Xét theo thứ tự bậc $1 \to 2 \to 4 \to 8 \to 12$, bước đầu tiên RMSE huấn luyện giảm nhưng RMSE ngoài mẫu tăng là <strong>từ bậc $4$ sang bậc $8$</strong> (huấn luyện: $0{,}22 \to 0{,}09$; ngoài mẫu: $0{,}25 \to 1{,}90$).

Với $n = 100$ quan sát ngoài mẫu, $\text{RSS} = n \cdot \text{RMSE}^2$:
$$\text{RSS}_4 = 100 \times 0{,}25^2 = 6{,}25\text{ giây}^2, \qquad \text{RSS}_8 = 100 \times 1{,}90^2 = 361\text{ giây}^2$$
Sai số RMSE tăng thêm $1{,}90 - 0{,}25 = 1{,}65$ giây.`
      }
    ],
    note: String.raw`Không chọn mô hình theo lỗi huấn luyện thấp nhất; bậc $12$ có RMSE huấn luyện $0{,}02$ nhưng ngoài mẫu vọt lên $9{,}70$ là quá khớp nặng.`
  },

  // ======================= BỔ SUNG ĐỀ GIỮA KỲ LỚP 19 (m81 -> m109) =======================
  m81: {
    steps: [
      { label: 'Hiểu đoạn mã mô phỏng', body: String.raw`Mỗi hàng trong $100\,000$ hàng mô phỏng $4$ lần gieo xúc xắc. <code class="inline-code">(gieo == 6).any(axis=1)</code> trả về <code class="inline-code">True</code> nếu có ít nhất một mặt $6$ (trò 1 của De Méré).` },
      { label: 'Tính xác suất lý thuyết', body: String.raw`$$P(\text{thắng}) = 1 - P(\text{không ra } 6\text{ cả } 4\text{ lần}) = 1 - \left(\frac{5}{6}\right)^4 = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0{,}5177 \approx 0{,}518$$` }
    ],
    note: String.raw`Với $100\,000$ lần lặp, trung bình mô phỏng hội tụ rất sát giá trị lý thuyết $0{,}518$.`
  },
  m82: {
    steps: [
      { label: 'Viết phương trình cho loài Gentoo', body: String.raw`Loài tham chiếu là Adelie (bị ẩn). Với cá thể Gentoo, $I(\text{Gentoo}) = 1$ và $I(\text{Chinstrap}) = 0$: $$\widehat{\text{flipper}} = 147{,}951 + 17{,}799 + 1{,}083 \times \text{bill\_length\_mm}$$` },
      { label: 'Thay bill_length_mm = 43', body: String.raw`$$\widehat{\text{flipper}} = 165{,}750 + 1{,}083 \times 43 = 165{,}750 + 46{,}569 = 212{,}319 \approx 212{,}3\text{ mm}$$` }
    ],
    note: String.raw`Không cộng hệ số <code class="inline-code">species[T.Chinstrap]</code> vào khi dự đoán cá thể Gentoo.`
  },
  m83: {
    steps: [
      { label: 'Tính xác suất biên $P(N)$', body: String.raw`Cộng cột "Nhỏ": $$P(N) = 14\% + 20\% = 34\%$$` },
      { label: 'Tính xác suất có điều kiện $P(D \mid N)$', body: String.raw`$$P(D \mid N) = \frac{P(D \cap N)}{P(N)} = \frac{20\%}{34\%} = \frac{10}{17} \approx 0{,}588$$` }
    ],
    note: String.raw`Chú ý mẫu số là tổng cột "Nhỏ" ($34\%$), không phải tổng hàng "Khử caffeine" ($40\%$).`
  },
  m84: {
    steps: [
      { label: 'Lập phân phối của $N \sim \text{Binomial}(2,\ 0{,}5)$', body: String.raw`$$P(N=0) = \frac{1}{4},\quad P(N=1) = \frac{1}{2},\quad P(N=2) = \frac{1}{4}$$ Phần bánh tương ứng $X = \frac{1}{N+1}$ nhận $1,\ \frac{1}{2},\ \frac{1}{3}$.` },
      { label: 'Tính $E(X)$ và so với $\frac{1}{E(N+1)}$', body: String.raw`$$E(X) = 1\cdot\frac{1}{4} + \frac{1}{2}\cdot\frac{1}{2} + \frac{1}{3}\cdot\frac{1}{4} = \frac{3 + 3 + 1}{12} = \frac{7}{12} \approx 0{,}583$$ Trong khi đó $E(N + 1) = 2 \implies \frac{1}{E(N+1)} = \frac{1}{2} \neq \frac{7}{12}$.` }
    ],
    note: String.raw`Với hàm phi tuyến $g(N) = \frac{1}{N+1}$, nói chung $E[g(N)] \neq g(E[N])$ (đây là minh họa bất đẳng thức Jensen).`
  },
  m85: {
    steps: [
      {
        label: 'Tính trung bình và các tổng độ lệch', body: String.raw`$\bar{x} = \frac{1+2+3+4+5}{5} = 3$, $\bar{y} = \frac{2+4+5+4+5}{5} = 4$.
$$S_{xx} = (-2)^2 + (-1)^2 + 0^2 + 1^2 + 2^2 = 10$$
$$S_{yy} = (-2)^2 + 0^2 + 1^2 + 0^2 + 1^2 = 6$$
$$S_{xy} = (-2)(-2) + (-1)(0) + 0(1) + 1(0) + 2(1) = 6$$` },
      { label: 'Tính hệ số tương quan Pearson', body: String.raw`$$r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{6}{\sqrt{10 \times 6}} = \frac{6}{\sqrt{60}} = \sqrt{\frac{3}{5}} \approx 0{,}775$$` }
    ],
    note: String.raw`Mẹo kiểm tra nhanh: $r^2 = \frac{S_{xy}^2}{S_{xx}S_{yy}} = \frac{36}{60} = 0{,}6$, nên $r = \sqrt{0{,}6} \approx 0{,}775$.`
  },
  m86: {
    steps: [
      {
        label: 'So sánh trong từng nhóm độ khó', body: String.raw`Dễ: $\text{M1} = \frac{90}{100} = 90\% < \text{M2} = \frac{19}{20} = 95\%$.

Khó: $\text{M1} = \frac{5}{20} = 25\% < \text{M2} = \frac{30}{100} = 30\%$.` },
      { label: 'So sánh khi gộp hai nhóm', body: String.raw`$$\text{M1}_{\text{gộp}} = \frac{90 + 5}{100 + 20} = \frac{95}{120} \approx 79{,}2\%, \qquad \text{M2}_{\text{gộp}} = \frac{19 + 30}{20 + 100} = \frac{49}{120} \approx 40{,}8\%$$ M1 vượt xa khi gộp vì làm chủ yếu bài dễ ($100/120$).` }
    ],
    note: String.raw`Đây là nghịch lý Simpson: thứ tự bị đảo ngược khi gộp dữ liệu có cơ cấu độ khó lệch nhau.`
  },
  m87: {
    steps: [
      { label: 'Tác dụng của từng phương thức', body: String.raw`<code class="inline-code">.query("log_bodywt > 12")</code> chỉ giữ lại các dòng thỏa mãn điều kiện lọc. <code class="inline-code">.sort_values(...)</code> chỉ đổi vị trí các hàng.` },
      { label: 'Kết luận', body: String.raw`Chỉ bước <code class="inline-code">.query("log_bodywt > 12")</code> làm giảm số hàng.` }
    ],
    note: String.raw`Cả hai đều trả về DataFrame mới (không ghi đè bảng <code class="inline-code">msleep</code> gốc).`
  },
  m88: {
    steps: [
      { label: 'Dùng biến cố đối cho $X \sim \text{Poisson}(6)$', body: String.raw`$$P(X \ge 10) = 1 - P(X \le 9) = 1 - \sum_{k=0}^{9} e^{-6}\frac{6^k}{k!}$$` },
      { label: 'Giá trị xấp xỉ', body: String.raw`Vì $\sum_{k=0}^{9} e^{-6}\frac{6^k}{k!} \approx 0{,}9161$ nên: $$P(X \ge 10) \approx 1 - 0{,}9161 = 0{,}0839 \approx 0{,}084$$` }
    ],
    note: String.raw`Trong SciPy ta tính trực tiếp bằng <code class="inline-code">stats.poisson.sf(9, mu=6)</code> (nhớ dùng $9$ thay vì $10$).`
  },
  m89: {
    steps: [
      { label: 'Công thức bước nhảy của CDF rời rạc', body: String.raw`Với biến ngẫu nhiên nhận giá trị nguyên: $$P(X = k) = F(k) - F(k - 1)$$` },
      { label: 'Thay $k = 2$', body: String.raw`$$P(X = 2) = F(2) - F(1) = 0{,}39 - 0{,}19 = 0{,}20$$` }
    ],
    note: String.raw`Hàm CDF liên tục bên phải nên $F(2) = 0{,}39$ (đoạn $2 \le x < 3$) và $F(1) = 0{,}19$ (đoạn $1 \le x < 2$).`
  },
  m90: {
    steps: [
      { label: 'Tính mô-men bậc hai $E(X^2)$', body: String.raw`$$E(X^2) = 1^2(0{,}1) + 2^2(0{,}3) + 3^2(0{,}1) + 4^2(0{,}2) + 5^2(0{,}1) + 6^2(0{,}2) = 0{,}1 + 1{,}2 + 0{,}9 + 3{,}2 + 2{,}5 + 7{,}2 = 15{,}1$$` },
      { label: 'Tính phương sai $\text{Var}(X)$', body: String.raw`$$\text{Var}(X) = E(X^2) - [E(X)]^2 = 15{,}1 - 3{,}5^2 = 15{,}1 - 12{,}25 = 2{,}85$$` }
    ],
    note: String.raw`Xúc xắc cân đối có phương sai $\frac{35}{12} \approx 2{,}917$; đừng chọn nhầm đáp án nhiễu này.`
  },
  m91: {
    steps: [
      { label: 'Tính kỳ vọng và phương sai của $C = 50 + 20X$', body: String.raw`$$E(C) = 50 + 20(1{,}6) = 82\text{ nghìn đồng}$$ $$\text{Var}(C) = 20^2 \cdot \text{Var}(X) = 400 \times 0{,}32 = 128\ (\text{nghìn đồng})^2$$` },
      { label: 'Lấy căn bậc hai để ra độ lệch chuẩn', body: String.raw`$$\text{SD}(C) = \sqrt{128} = 8\sqrt{2} \approx 11{,}31\text{ nghìn đồng}$$` }
    ],
    note: String.raw`Bẫy rất phổ biến: đọc vội chọn $128$ (là phương sai) thay vì $\sqrt{128} \approx 11{,}31$ (là độ lệch chuẩn).`
  },
  m92: {
    steps: [
      { label: 'Ý nghĩa thuộc tính .shape', body: String.raw`<code class="inline-code">penguins.shape</code> trả về cặp <code class="inline-code">(số hàng, số cột)</code> là $(344,\ 8)$.` },
      { label: 'Giới hạn suy diễn', body: String.raw`Riêng hai con số này không cho biết mỗi hàng là một cá thể, một lần đo lặp hay có bao nhiêu loài.` }
    ],
    note: String.raw`Luôn phải xem mô tả dữ liệu hoặc các cột định danh để biết đơn vị quan sát.`
  },
  m93: {
    steps: [
      { label: 'Tính $T_1$ (mỗi pin trọng số bằng nhau)', body: String.raw`Trung bình từng pin: $\bar{x}_1 = 12$, $\bar{x}_2 = 20$, $\bar{x}_3 = 30$: $$T_1 = \frac{12 + 20 + 30}{3} = \frac{62}{3} \approx 20{,}67\,^\circ\text{C}$$` },
      { label: 'Tính $T_2$ (mỗi phép đo trọng số bằng nhau)', body: String.raw`$$T_2 = \frac{10 + 14 + 20 + 20 + 20 + 20 + 30}{7} = \frac{134}{7} \approx 19{,}14\,^\circ\text{C}$$` }
    ],
    note: String.raw`Khi số phép đo giữa các đơn vị không đều, trung bình của trung bình ($T_1$) thường khác trung bình gộp ($T_2$).`
  },
  m94: {
    steps: [
      { label: 'Đọc hiệu ứng của biến chỉ báo $I(\text{pb})$', body: String.raw`Cùng một giá trị <code class="inline-code">volume</code>, khi $I(\text{pb})$ chuyển từ $0$ (bìa cứng) sang $1$ (bìa mềm), giá trị dự đoán thay đổi $-184{,}05\text{ g}$.` },
      { label: 'Diễn giải đúng phạm vi', body: String.raw`Đây là chênh lệch <strong>trung bình được mô hình khớp</strong> khi giữ thể tích cố định, không khẳng định mọi cuốn đều chênh đúng $184{,}05\text{ g}$ và không phải kết luận nhân quả.` }
    ],
    note: String.raw`Tránh dùng động từ nhân quả như "làm nhẹ đi" cho mô hình hồi quy trên dữ liệu quan sát.`
  },
  m95: {
    steps: [
      { label: 'Tính trung bình và tổng bình phương độ lệch', body: String.raw`$$\bar{x} = \frac{2 + 4 + 4 + 6 + 9}{5} = 5$$ $$\sum_{i=1}^{5}(x_i - \bar{x})^2 = (-3)^2 + (-1)^2 + (-1)^2 + 1^2 + 4^2 = 9 + 1 + 1 + 1 + 16 = 28$$` },
      { label: 'Chia cho $n - 1 = 4$ và lấy căn', body: String.raw`$$s^2 = \frac{28}{5 - 1} = 7 \implies s = \sqrt{7} \approx 2{,}646$$` }
    ],
    note: String.raw`Chú ý các đáp án nhiễu: $7$ là phương sai mẫu $s^2$, $5{,}6 = 28/5$ là phương sai tổng thể $\sigma^2$, và $2{,}366 = \sqrt{5{,}6}$.`
  },
  m96: {
    steps: [
      { label: 'Chọn hàm và tham số đúng', body: String.raw`Số thư rác $X \sim \text{Binomial}(n = 10,\ p = 0{,}2)$. Xác suất tích lũy $P(X \le 1)$ dùng <code class="inline-code">cdf(1, n=10, p=0.2)</code>.` },
      { label: 'Loại đáp án nhiễu', body: String.raw`<code class="inline-code">sf(1)</code> tính $P(X > 1)$, <code class="inline-code">pmf(1)</code> tính $P(X = 1)$, còn <code class="inline-code">p=0.8</code> là xác suất thư không phải rác.` }
    ],
    note: String.raw`Ghi nhớ bộ ba SciPy: <code class="inline-code">pmf(k) = P(X=k)</code>, <code class="inline-code">cdf(k) = P(X<=k)</code>, <code class="inline-code">sf(k) = P(X>k)</code>.`
  },
  m97: {
    steps: [
      { label: 'Lọc điều kiện cpu >= 50', body: String.raw`Các hàng còn lại là: id $1$ (A, True), id $3$ (A, False), id $5$ (B, False), id $6$ (B, True).` },
      { label: 'Tính thống kê cho nhóm B', body: String.raw`Nhóm B có $n = 2$ hàng (` + String.raw`id 5, 6` + String.raw`) với $1$ giá trị <code class="inline-code">True</code> và $1$ giá trị <code class="inline-code">False</code>: $$\text{p\_slow} = \frac{0 + 1}{2} = 0{,}5$$` }
    ],
    note: String.raw`Dòng id $4$ thuộc nhóm B nhưng có <code class="inline-code">cpu = 45 < 50</code> nên đã bị loại ở bước <code class="inline-code">.query(...)</code>.`
  },
  m98: {
    steps: [
      { label: 'Trung bình và tổng bình phương độ lệch cũ', body: String.raw`Thêm giá trị $x_{11} = 50 = \bar{x}$ giữ nguyên trung bình $\bar{x}_{\text{mới}} = 50$ và giữ nguyên tổng bình phương độ lệch: $$\text{SS} = (n - 1)s^2 = 9 \times 6^2 = 324$$` },
      { label: 'Tính SD mẫu mới với $n_{\text{mới}} = 11$', body: String.raw`$$s_{\text{mới}} = \sqrt{\frac{324}{11 - 1}} = \sqrt{32{,}4} \approx 5{,}69$$` }
    ],
    note: String.raw`Thêm một điểm nằm đúng tại trung bình luôn làm độ lệch chuẩn mẫu giảm nhẹ do mẫu số tăng từ $n-1$ lên $n$.`
  },
  m99: {
    steps: [
      { label: 'Thiết lập bất phương trình theo biến cố đối', body: String.raw`$$P(\text{ít nhất 1 máy trượt}) = 1 - 0{,}8^n \ge 0{,}95 \iff 0{,}8^n \le 0{,}05$$` },
      { label: 'Kiểm tra giá trị nguyên $n$', body: String.raw`$$0{,}8^{13} \approx 0{,}0550 > 0{,}05, \qquad 0{,}8^{14} \approx 0{,}0440 \le 0{,}05$$ Vậy cần ít nhất $n = 14$ máy ảnh.` }
    ],
    note: String.raw`Giải bằng logarit: $n \ge \frac{\ln(0{,}05)}{\ln(0{,}8)} \approx 13{,}425 \implies n_{\min} = 14$.`
  },
  m100: {
    steps: [
      { label: 'Tính giá trị dự đoán $\hat{y}$', body: String.raw`$$\hat{y} = 64{,}7960 - 0{,}6215 \times 81{,}0 = 64{,}7960 - 50{,}3415 = 14{,}4545$$` },
      { label: 'Tính phần dư $e = y - \hat{y}$', body: String.raw`$$e = 10{,}3 - 14{,}4545 = -4{,}1545 \approx -4{,}2$$` }
    ],
    note: String.raw`Chú ý dấu phần dư là <strong>thực tế trừ dự đoán</strong> ($y - \hat{y}$), nên kết quả âm chứ không phải $+4{,}2$.`
  },
  m101: {
    steps: [
      {
        label: 'Tính $Q_1, Q_3, \text{IQR}$ và hàng rào trên', body: String.raw`Chia $12$ giá trị thành hai nửa: $\{2, 5, 6, 7, 7, 8\}$ và $\{9, 10, 11, 12, 13, 30\}$.
$$Q_1 = \frac{6 + 7}{2} = 6{,}5, \qquad Q_3 = \frac{11 + 12}{2} = 11{,}5, \qquad \text{IQR} = 5$$
$$\text{Hàng rào trên} = 11{,}5 + 1{,}5 \times 5 = 19$$` },
      { label: 'Xác định đầu râu trên', body: String.raw`Đầu râu trên kéo tới <strong>quan sát thực tế lớn nhất còn nằm trong hàng rào</strong> ($x_i \le 19$). Vì $30 > 19$ (ngoại lai), đầu râu trên dừng tại $13$.` }
    ],
    note: String.raw`Đầu râu không dừng ở giá trị hàng rào $19$ mà dừng ở điểm dữ liệu lớn nhất $\le 19$.`
  },
  m102: {
    steps: [
      {
        label: 'Liệt kê không gian mẫu và hai biến cố', body: String.raw`Có $2 \times 3 = 6$ mã: $\{1N, 1T, 1G, 0N, 0T, 0G\}$.
$$A = \{1G,\ 0G\}, \qquad B = \{0N,\ 0T,\ 0G\}$$` },
      { label: 'Lấy hợp $A \cup B$', body: String.raw`$$A \cup B = \{1G,\ 0N,\ 0T,\ 0G\}$$ Tổng cộng có $4$ kết quả (tránh đếm trùng $0G$).` }
    ],
    note: String.raw`Áp dụng quy tắc cộng: $|A \cup B| = |A| + |B| - |A \cap B| = 2 + 3 - 1 = 4$.`
  },
  m103: {
    steps: [
      { label: 'Nhận diện đại lượng', body: String.raw`<code class="inline-code">np.sum(x * p)</code> chính là công thức kỳ vọng rời rạc $E(X) = \sum x_i p_i$.` },
      { label: 'Thay số', body: String.raw`$$E(X) = (0 + 1 + 2 + 3 + 4) \times 0{,}2 = 10 \times 0{,}2 = 2$$` }
    ],
    note: String.raw`Với phân phối đều rời rạc trên $\{0, 1, 2, 3, 4\}$, kỳ vọng đúng bằng trung điểm $\frac{0 + 4}{2} = 2$.`
  },
  m104: {
    steps: [
      { label: 'Xác định kiểu biến và biểu đồ', body: String.raw`<code class="inline-code">body_mass_g</code> là biến số liên tục; để xem hình dạng phân phối một biến số liên tục cần dùng biểu đồ tần suất (histogram).` },
      { label: 'Loại các phương án sai', body: String.raw`<code class="inline-code">geom_bar()</code> dành cho biến phân loại, <code class="inline-code">geom_line()</code> cho dữ liệu theo thứ tự/thời gian, và vẽ <code class="inline-code">(x, x)</code> bằng <code class="inline-code">geom_point()</code> chỉ cho đường chéo $y = x$.` }
    ],
    note: String.raw`Trong plotnine, tham số <code class="inline-code">binwidth=250</code> chia khối lượng thành các lớp rộng $250\text{ g}$.`
  },
  m105: {
    steps: [
      { label: 'Chọn đúng mẫu số có điều kiện', body: String.raw`Cụm "trong nhóm hồ sơ Joint" nghĩa là cố định hàng Joint với tổng số hồ sơ là $1495$.` },
      { label: 'Tính tỷ lệ', body: String.raw`$$P(\text{Thuê nhà} \mid \text{Joint}) = \frac{362}{1495} \approx 0{,}2421 = 24{,}2\%$$` }
    ],
    note: String.raw`Tránh chia cho $3858$ ($9{,}4\%$) hay cho $10\,000$ ($3{,}6\%$) vì đó là các mẫu số khác.`
  },
  m106: {
    steps: [
      { label: 'Điều kiện để số bi mỗi màu giữ nguyên', body: String.raw`Số bi mỗi màu ở hộp I trở lại ban đầu khi và chỉ khi viên lấy về từ hộp II <strong>cùng màu</strong> với viên đã bỏ sang từ hộp I.` },
      {
        label: 'Áp dụng xác suất toàn phần', body: String.raw`Nếu chuyển Đỏ (6/10), hộp II thành (8 Đỏ, 3 Xanh); nếu chuyển Xanh (4/10), hộp II thành (7 Đỏ, 4 Xanh):
$$P = \frac{6}{10}\cdot\frac{8}{11} + \frac{4}{10}\cdot\frac{4}{11} = \frac{48 + 16}{110} = \frac{64}{110} \approx 0{,}582$$` }
    ],
    note: String.raw`Không quên tổng số bi ở hộp II tăng từ $10$ lên $11$ trước khi rút ngược lại.`
  },
  m107: {
    steps: [
      {
        label: 'Áp dụng quy tắc nhân đúng thứ tự', body: String.raw`Cần xảy ra đúng dãy có thứ tự $(\text{Trắng},\ \text{Trắng},\ \text{Đen},\ \text{Đen})$ khi rút không hoàn lại từ $6$ trắng, $9$ đen (tổng $15$):
$$P = \frac{6}{15} \cdot \frac{5}{14} \cdot \frac{9}{13} \cdot \frac{8}{12} = \frac{2160}{32\,760} = \frac{6}{91} \approx 0{,}0659 \approx 0{,}066$$` }
    ],
    note: String.raw`Đáp án nhiễu $0{,}396 = \binom{4}{2} \cdot \frac{6}{91}$ là xác suất có $2$ trắng và $2$ đen <strong>không xét thứ tự</strong>.`
  },
  m108: {
    steps: [
      { label: 'Nhận diện phân phối siêu bội', body: String.raw`Lấy $n = 5$ không hoàn lại từ lô $N = 40$ có $K = 6$ sản phẩm lỗi: $X \sim \text{Hypergeometric}(40,\ 6,\ 5)$.` },
      { label: 'Tính $P(X = 1)$', body: String.raw`$$P(X = 1) = \frac{\binom{6}{1}\binom{34}{4}}{\binom{40}{5}} = \frac{6 \times 46\,376}{658\,008} = \frac{278\,256}{658\,008} \approx 0{,}4229 \approx 0{,}423$$` }
    ],
    note: String.raw`Trong SciPy ta gọi <code class="inline-code">stats.hypergeom.pmf(1, 40, 6, 5)</code>.`
  },
  m109: {
    steps: [
      { label: 'Kỳ vọng và phương sai của $X \sim \text{Binomial}(20,\ 0{,}3)$', body: String.raw`$$E(X) = np = 20(0{,}3) = 6, \qquad \text{Var}(X) = np(1 - p) = 6(0{,}7) = 4{,}2$$` },
      {
        label: 'Kỳ vọng và phương sai của $Y \sim \text{Hypergeom}(30,\ 6,\ 5)$', body: String.raw`Đặt $p = \frac{K}{N} = \frac{6}{30} = 0{,}2$:
$$E(Y) = np = 5(0{,}2) = 1$$
$$\text{Var}(Y) = np(1 - p)\cdot\frac{N - n}{N - 1} = 5(0{,}2)(0{,}8)\cdot\frac{25}{29} = \frac{20}{29} \approx 0{,}690$$` }
    ],
    note: String.raw`Đáp án nhiễu $0{,}8$ bỏ quên hệ số hiệu chỉnh tổng thể hữu hạn $\frac{N - n}{N - 1} = \frac{25}{29}$.`
  },

  // ======================= BỔ SUNG TỰ LUẬN MẪU ÔN THI (e16 -> e30) =======================
  e16: {
    steps: [
      {
        label: String.raw`Ý 1 (0,4đ): Bảng tần số học bổng và tỷ lệ có điều kiện`,
        body: String.raw`Tổng hồ sơ: chương trình A có $72 + 48 = 120$, B có $98 + 182 = 280$; được $= 170$, không được $= 230$, toàn khoa $= 400$.
$$P(\text{Được} \mid A) = \frac{72}{120} = 60\%, \qquad P(\text{Được} \mid B) = \frac{98}{280} = 35\%$$
$$P(A \mid \text{Được}) = \frac{72}{170} = \frac{36}{85} \approx 42{,}35\%$$
Nếu hai chương trình bằng số hồ sơ: $\frac{0{,}60 + 0{,}35}{2} = 47{,}5\%$ (khác tỷ lệ chung ban đầu $\frac{170}{400} = 42{,}5\%$ vì trọng số đã đổi).`
      },
      {
        label: String.raw`Ý 2 (0,4đ): Trung bình, trung vị, SS và phương sai mẫu`,
        body: String.raw`Máy A ($68, 70, 71, 72, 74$): $\bar{x}_A = 71\,^\circ\text{C}$, trung vị $71\,^\circ\text{C}$.
$$\text{SS}_A = (-3)^2 + (-1)^2 + 0^2 + 1^2 + 3^2 = 20 \implies s_A^2 = \frac{20}{4} = 5\,(^\circ\text{C})^2$$
Máy B ($62, 64, 66, 80, 88$): $\bar{x}_B = 72\,^\circ\text{C}$, trung vị $66\,^\circ\text{C}$.
$$\text{SS}_B = (-10)^2 + (-8)^2 + (-6)^2 + 8^2 + 16^2 = 520 \implies s_B^2 = \frac{520}{4} = 130\,(^\circ\text{C})^2$$
Vì $s_A^2 = 5 < s_B^2 = 130$, <strong>máy A ổn định hơn</strong>.`
      }
    ],
    note: String.raw`Phương sai mẫu chia cho $n - 1 = 4$ và có đơn vị là bình phương đơn vị gốc $(^\circ\text{C})^2$.`
  },
  e17: {
    steps: [
      {
        label: String.raw`Ý 1 (0,4đ): Phóng đại do cắt đáy trục tung`,
        body: String.raw`Mức tăng thực tế: $\frac{102 - 98}{98} = \frac{4}{98} = \frac{2}{49} \approx 4{,}08\%$.

Khi đáy trục ở $97$ tỷ, chiều cao nhìn thấy là $1$ và $5$, nên tỷ số là $\frac{5}{1} = 5$.

Tìm $h < 98$ để tỷ số bằng $3$:
$$\frac{102 - h}{98 - h} = 3 \iff 102 - h = 294 - 3h \iff 2h = 192 \iff h = 96\text{ tỷ đồng}$$`
      },
      {
        label: String.raw`Ý 2 (0,4đ): Tương quan Pearson với $y = x^2$`,
        body: String.raw`Trên $5$ cặp $(-2,4),\ (-1,1),\ (0,0),\ (1,1),\ (2,4)$: $\bar{x} = 0$, $\bar{y} = 2$.
$$S_{xy} = (-2)(2) + (-1)(-1) + 0(-2) + 1(-1) + 2(2) = 0 \implies r = 0$$
Đường hồi quy: $b_1 = 0$, $b_0 = \bar{y} = 2 \implies \hat{y} = 2$.

Khi giữ $3$ cặp có $x \ge 0$: $(0,0),\ (1,1),\ (2,4)$ có $\bar{x} = 1$, $\bar{y} = \frac{5}{3}$:
$$S_{xy} = (-1)\!\left(-\frac{5}{3}\right) + 0\!\left(-\frac{2}{3}\right) + 1\!\left(\frac{7}{3}\right) = \frac{12}{3} = 4 > 0$$`
      }
    ],
    note: String.raw`Biểu đồ cột luôn phải bắt đầu trục tung tại $0$; tương quan tuyến tính $r = 0$ không có nghĩa là hai biến độc lập.`
  },
  e18: {
    steps: [
      {
        label: String.raw`Ý 1 (0,25đ): Lập hệ 3 phương trình chuẩn`,
        body: String.raw`Phần dư $e_i = y_i - (a + bx_i + cD_i)$: $e_1 = 2 - a - b$, $e_2 = 4 - a - 3b$, $e_3 = 3 - a - b - c$, $e_4 = 9 - a - 3b - c$.

Thay vào $3$ điều kiện bình phương tối thiểu ($\sum e_i = 0$, $\sum x_i e_i = 0$, $\sum D_i e_i = 0$):
$$\begin{cases} 4a + 8b + 2c = 18 \\ 8a + 20b + 4c = 44 \\ 2a + 4b + 2c = 12 \end{cases}$$`
      },
      {
        label: String.raw`Ý 2 (0,35đ): Giải hệ, diễn giải $c$ và tính SSE`,
        body: String.raw`Trừ phương trình (3) khỏi (1) được $2a + 4b = 6 \implies a + 2b = 3$. Thay lại vào (1) được $2c = 6 \implies c = 3$.

Thay $c = 3$ vào (2): $8a + 20b = 32 \iff 2a + 5b = 8$. Trừ $2a + 4b = 6$ được $b = 2$ và $a = -1$.

Hai đường dự đoán: bìa mềm ($D = 0$) $\hat{y} = -1 + 2x$; bìa cứng ($D = 1$) $\hat{y} = 2 + 2x$. Giữ nguyên thể tích, sách bìa cứng được mô hình khớp nặng hơn bìa mềm $c = 3$ (tức $300\text{ g}$).

Bốn phần dư là $(+1,\ -1,\ -1,\ +1) \implies \text{SSE} = 1 + 1 + 1 + 1 = 4$.`
      },
      {
        label: String.raw`Ý 3 (0,2đ): So sánh với khớp riêng từng loại bìa`,
        body: String.raw`Bìa mềm qua $(1,2),(3,4)$ cho $y = x + 1$ (hệ số góc $1$); bìa cứng qua $(1,3),(3,9)$ cho $y = 3x$ (hệ số góc $3$). Cả hai đường đi qua đúng $4$ điểm nên $\text{SSE} = 0$.

Mô hình chung ép hai nhóm có cùng hệ số góc $b = 2$ (không có số hạng tương tác) nên $\text{SSE} = 4 > 0$.`
      }
    ],
    note: String.raw`Nếu đổi mã hóa sang $D' = 1 - D$ (bìa mềm), hệ số mới là $a' = a + c = 2$, $b' = b = 2$, $c' = -c = -3$.`
  },
  e19: {
    steps: [
      {
        label: String.raw`Ý 1 (0,4đ): Bảng $2 \times 2$, độc lập và xung khắc`,
        body: String.raw`Số mối hàn trong từng ô: $(A, B) = 6$, $(A, B^c) = 14$, $(A^c, B) = 24$, $(A^c, B^c) = 56$.

Xác suất đúng $1$ người đánh dấu: $\frac{14 + 24}{100} = 0{,}38$.

Kiểm tra độc lập: $P(A \cap B) = 0{,}06 = 0{,}20 \times 0{,}30 = P(A)P(B)$ nên $A, B$ <strong>độc lập</strong>. Vì $P(A \cap B) \neq 0$ nên $A, B$ <strong>không xung khắc</strong>.

Nếu giao bằng $0$: $P(A \cup B) = 0{,}2 + 0{,}3 = 0{,}50$; lúc này xung khắc nhưng <strong>không độc lập</strong> ($0 \neq 0{,}06$).`
      },
      {
        label: String.raw`Ý 2 (0,4đ): Rút $2$ bi không hoàn lại và có hoàn lại`,
        body: String.raw`<strong>Không hoàn lại:</strong>
$$P(\text{đúng } 1\text{ trắng}) = \frac{6}{15}\cdot\frac{9}{14} + \frac{9}{15}\cdot\frac{6}{14} = \frac{108}{210} = \frac{18}{35}$$
$$P(2\text{ trắng} \mid \ge 1\text{ trắng}) = \frac{30/210}{1 - 72/210} = \frac{30}{138} = \frac{5}{23}$$
<strong>Có hoàn lại:</strong>
$$P(\text{đúng } 1\text{ trắng}) = 2\cdot\frac{6}{15}\cdot\frac{9}{15} = \frac{12}{25} = 0{,}48, \qquad P(2\text{ trắng} \mid \ge 1\text{ trắng}) = \frac{4/25}{1 - 9/25} = \frac{4}{16} = \frac{1}{4}$$`
      }
    ],
    note: String.raw`Hai biến cố có xác suất dương không thể vừa xung khắc vừa độc lập.`
  },
  e20: {
    steps: [
      {
        label: String.raw`Ý 1 (0,25đ): Xác suất ba biến cố giao xung khắc`,
        body: String.raw`$$P(A \cap F) = \frac{d + 1}{20}\cdot\frac{1}{2} = \frac{d + 1}{40}$$
$$P(B \cap F) = \frac{9}{20}\cdot\frac{1}{3} = \frac{3}{20} = \frac{6}{40}, \qquad P(C \cap F) = \frac{10 - d}{20}\cdot\frac{1}{4} = \frac{10 - d}{80}$$`
      },
      {
        label: String.raw`Ý 2 (0,3đ): Xác suất toàn phần $P(F)$ và hậu nghiệm $P(A \mid F)$`,
        body: String.raw`$$P(F) = \frac{2(d + 1) + 12 + (10 - d)}{80} = \frac{d + 24}{80}$$
$$P(A \mid F) = \frac{P(A \cap F)}{P(F)} = \frac{(d + 1)/40}{(d + 24)/80} = \frac{2(d + 1)}{d + 24}$$`
      },
      {
        label: String.raw`Ý 3 (0,25đ): Điều kiện $P(A \mid F) > P(C \mid F)$`,
        body: String.raw`Do cùng mẫu số dương $P(F)$, chỉ cần so sánh hai tử số:
$$\frac{d + 1}{40} > \frac{10 - d}{80} \iff 2(d + 1) > 10 - d \iff 3d > 8 \iff d \ge 3$$
Vậy $d \in \{3, 4, 5, 6, 7, 8, 9\}$.`
      }
    ],
    note: String.raw`Trong công thức Bayes, xác suất hậu nghiệm tỷ lệ thuận với tích tỷ trọng nguồn và xác suất phát hiện lỗi tại nguồn đó.`
  },
  e21: {
    steps: [
      {
        label: String.raw`Ý 1 (0,4đ): CDF và PMF của $M = \max(X_1, X_2)$`,
        body: String.raw`Có $k^2$ cặp thỏa $M \le k$ nên $F_M(k) = \frac{k^2}{36}$ ($1/36, 4/36, 9/36, 16/36, 25/36, 36/36$).

Lấy hiệu liên tiếp: $P(M = k) = \frac{2k - 1}{36}$ ($\frac{1}{36}, \frac{3}{36}, \frac{5}{36}, \frac{7}{36}, \frac{9}{36}, \frac{11}{36}$; tổng bằng $1$).
$$P(2 < M \le 5) = \frac{25 - 4}{36} = \frac{7}{12}, \qquad P(M = 5 \mid M \le 5) = \frac{9/36}{25/36} = \frac{9}{25}$$`
      },
      {
        label: String.raw`Ý 2 (0,4đ): So sánh Uniform$[8,12]$ và $\mathcal{N}(10, 1^2)$`,
        body: String.raw`<strong>Dây chuyền A (Uniform$[8,12]$):</strong>
$$P(X > 11) = \frac{1}{4} = 0{,}25, \quad P(X > 12) = 0, \quad P(9 \le X \le 11) = \frac{2}{4} = 0{,}50\ (50\%)$$
<strong>Dây chuyền B ($\mathcal{N}(10, 1^2)$):</strong>
$$P(X > 11) = 1 - \Phi(1) = 0{,}1587, \quad P(X > 12) = 1 - \Phi(2) = 0{,}0228$$
$$P(9 \le X \le 11) = 2\Phi(1) - 1 = 0{,}6826\ (68{,}26\%)$$
Cả hai đều dưới ngưỡng $70\%$ nên <strong>chưa dây chuyền nào đạt yêu cầu</strong>.`
      }
    ],
    note: String.raw`Phân phối đều có miền bị chặn $[8, 12]$ nên $P(X > 12) = 0$, còn phân phối chuẩn vẫn có đuôi dương.`
  },
  e22: {
    steps: [
      {
        label: String.raw`Ý 1 (0,25đ): Cỡ mẫu, trung vị và trung bình`,
        body: String.raw`$n = 5 + 2 + 2 + 1 + 0 + 2 = 12$ ngày.

Dãy sắp xếp: $(0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 5, 5) \implies$ trung vị $= \frac{1 + 1}{2} = 1$ phút.

Trung bình $= \frac{0(5) + 1(2) + 2(2) + 3(1) + 4(0) + 5(2)}{12} = \frac{19}{12} \approx 1{,}58$ phút.`
      },
      {
        label: String.raw`Ý 2 (0,2đ): Xác suất vô điều kiện và có điều kiện`,
        body: String.raw`$$P(X \ge 2) = \frac{2 + 1 + 0 + 2}{12} = \frac{5}{12}, \qquad P(X \ge 2 \mid X > 0) = \frac{5}{12 - 5} = \frac{5}{7}$$`
      },
      {
        label: String.raw`Ý 3 (0,35đ): PMF và CDF của $K$ theo tham số $d$`,
        body: String.raw`Tổng có $N = 12 + d$ thẻ ($5$ thẻ $\ge 2$ phút và $7 + d$ thẻ $< 2$ phút). Rút $2$ thẻ không hoàn lại:
$$P(K = 0) = \frac{(7 + d)(6 + d)}{(12 + d)(11 + d)}, \qquad P(K = 1) = \frac{10(7 + d)}{(12 + d)(11 + d)}, \qquad P(K = 2) = \frac{20}{(12 + d)(11 + d)}$$
Tổng tử số: $(d^2 + 13d + 42) + (10d + 70) + 20 = d^2 + 23d + 132 = (12 + d)(11 + d)$ (tổng bằng $1$).
$$F_K(1) = 1 - P(K = 2) = 1 - \frac{20}{(12 + d)(11 + d)}$$`
      }
    ],
    note: String.raw`Rút không hoàn lại làm trạng thái hai thẻ rút ra phụ thuộc nhau.`
  },
  e23: {
    steps: [
      {
        label: String.raw`Ý 1 (0,45đ): Tính $s^2$ và KTC $t$ 95%`,
        body: String.raw`$n = 1 + 2 + 4 + 2 + 1 = 10$; do tần số đối xứng quanh $24\text{ g}$ nên $\bar{x} = 24\text{ g}$.
$$\text{SS} = 1(16) + 2(4) + 4(0) + 2(4) + 1(16) = 48 \implies s^2 = \frac{48}{9} = \frac{16}{3}\text{ g}^2$$
$$\text{SE} = \sqrt{\frac{s^2}{10}} = \sqrt{\frac{8}{15}} \approx 0{,}730\text{ g}$$
$$\text{KTC } 95\% = 24 \pm 2{,}262 \times 0{,}730 \approx 24 \pm 1{,}651 = [22{,}35;\ 25{,}65]\text{ g}$$`
      },
      {
        label: String.raw`Ý 2 (0,35đ): Độ rộng và tính đối xứng khoảng bootstrap`,
        body: String.raw`<strong>Trung bình ($\bar{x} = 5{,}8$):</strong> rộng $7{,}7 - 4{,}5 = 3{,}2\text{ s}$; khoảng cách trái $1{,}3\text{ s}$, phải $1{,}9\text{ s}$ (không đối xứng).

<strong>Trung vị ($5{,}1$):</strong> rộng $6{,}4 - 4{,}1 = 2{,}3\text{ s}$; khoảng cách trái $1{,}0\text{ s}$, phải $1{,}3\text{ s}$ (không đối xứng).`
      }
    ],
    note: String.raw`Khoảng bootstrap phân vị phản ánh độ lệch của phân phối lấy mẫu lại nên không nhất thiết đối xứng quanh thống kê mẫu gốc.`
  },
  e24: {
    steps: [
      {
        label: String.raw`Ý 1 (0,45đ): KTC tỷ lệ Có/Không và cỡ mẫu tối thiểu`,
        body: String.raw`$\hat{p} = \frac{135}{500} = 0{,}27$. Điều kiện: $n\hat{p} = 135 \ge 10$, $n(1 - \hat{p}) = 365 \ge 10$ (thỏa mãn).

$\text{ME} = 1{,}96 \times 0{,}01985 \approx 0{,}0389 \implies$ KTC $95\%$ tỷ lệ Có: $[0{,}231;\ 0{,}309]$.

KTC $95\%$ tỷ lệ Không: $[1 - 0{,}309;\ 1 - 0{,}231] = [0{,}691;\ 0{,}769]$.

Cỡ mẫu tối thiểu: $n = \lceil 841{,}31 \rceil = 842$.`
      },
      {
        label: String.raw`Ý 2 (0,35đ): So sánh 3 nhóm A, B, C`,
        body: String.raw`$$\text{SE}_A = \sqrt{\frac{0{,}25 \cdot 0{,}75}{400}} = \frac{\sqrt{3}}{80} \approx 0{,}0217, \qquad \text{SE}_B = \text{SE}_C = \frac{\sqrt{3}}{160} \approx 0{,}0108$$
Tỷ số độ rộng: $\frac{W_B}{W_A} = \sqrt{\frac{400}{1600}} = \frac{1}{2}$ và $\frac{W_C}{W_B} = \frac{2{,}576}{1{,}96} \approx 1{,}314$.

Muốn biên sai số giảm $3$ lần thì tăng $n$ lên $3^2 = 9$ lần: $n = 400 \times 9 = 3600$.`
      }
    ],
    note: String.raw`Cỡ mẫu luôn làm tròn lên (ceiling) để đảm bảo biên sai số không vượt ngưỡng.`
  },
  e25: {
    steps: [
      {
        label: String.raw`Ý 1 (0,25đ): Tỷ lệ mẫu, điều kiện và $\text{SE}_0$`,
        body: String.raw`$\hat{p} = \frac{130}{200} = 0{,}65$. Dưới $H_0$ ($p_0 = 0{,}60$): $np_0 = 120 \ge 10$, $n(1 - p_0) = 80 \ge 10$ (thỏa mãn).
$$\text{SE}_0 = \sqrt{\frac{0{,}6 \cdot 0{,}4}{200}} = \frac{\sqrt{48}}{200} \approx \frac{6{,}93}{200} \approx 0{,}03465$$`
      },
      {
        label: String.raw`Ý 2 (0,3đ): Kiểm định $z$ một phía mức $5\%$`,
        body: String.raw`Giả thuyết: $H_0: p = 0{,}60$ và $H_A: p > 0{,}60$.
$$z = \frac{0{,}65 - 0{,}60}{\text{SE}_0} = \frac{10}{\sqrt{48}} \approx \frac{10}{6{,}93} \approx 1{,}44$$
Vì $z = 1{,}44 < 1{,}645$, ta <strong>chưa bác bỏ $H_0$</strong>; bằng chứng chưa đủ để kết luận tỷ lệ vượt $60\%$.`
      },
      {
        label: String.raw`Ý 3 (0,25đ): Tìm số người hoàn tất nhỏ nhất`,
        body: String.raw`$$\frac{k - 120}{\sqrt{48}} > 1{,}645 \iff k > 120 + 1{,}645 \times 6{,}93 \approx 131{,}40 \implies k_{\min} = 132$$`
      }
    ],
    note: String.raw`Kiểm định một tỷ lệ luôn dùng $p_0$ dưới giả thuyết không để tính $\text{SE}_0$.`
  },
  e26: {
    steps: [
      {
        label: String.raw`Ý 1 (0,45đ): Ba giả định nhân quả`,
        body: String.raw`Năm nhất chỉ được học cách mới $\implies$ đe dọa <strong>positivity (chồng lấn)</strong>.

Động cơ không được đo ảnh hưởng cả lựa chọn lẫn điểm $\implies$ đe dọa <strong>ignorability (không nhiễu có điều kiện)</strong>.

Chia sẻ tài liệu sang nhóm cũ $\implies$ đe dọa <strong>SUTVA (không giao thoa)</strong>.

Cả $5$ SV tình cờ chọn cùng một cách chưa chứng minh positivity bị vi phạm trong tổng thể vì cỡ mẫu nhỏ.`
      },
      {
        label: String.raw`Ý 2 (0,35đ): Bảng tuân thủ $2 \times 2$`,
        body: String.raw`Gán mới ($40$): thực dùng mới $35$, thực dùng cũ $5$.

Gán cũ ($40$): thực dùng mới $0$, thực dùng cũ $40$.

Tổng thực dùng: mới $35$, cũ $45$ (cả bảng $80$). So sánh theo nhóm thực dùng dễ lệch vì $5$ người tự đổi nhóm có thể khác biệt về động cơ.`
      }
    ],
    note: String.raw`Phân tích theo nhóm được gán (intention-to-treat) bảo toàn tính ngẫu nhiên hóa ban đầu.`
  },
  e27: {
    steps: [
      {
        label: String.raw`Ý 1 (0,25đ): Đơn vị và chênh lệch từng khối`,
        body: String.raw`Đơn vị phân bổ là <strong>lớp học</strong> (tổng $10$ lớp: $4$ cao, $6$ thấp); mỗi lớp có $30$ SV.

Khối cao: $\frac{84 + 86}{2} - \frac{80 + 82}{2} = 85 - 81 = +4$ điểm.

Khối thấp: $\frac{72 + 74 + 76}{3} - \frac{66 + 68 + 70}{3} = 74 - 68 = +6$ điểm.`
      },
      {
        label: String.raw`Ý 2 (0,3đ): Tác động trung bình có trọng số cho mẫu tham gia`,
        body: String.raw`Tỷ trọng là $0{,}4$ (khối cao) và $0{,}6$ (khối thấp):
$$\hat{\tau} = 0{,}4(4) + 0{,}6(6) = 1{,}6 + 3{,}6 = 5{,}2\text{ điểm}$$
Con số này lớn hơn trung bình không trọng số $\frac{4 + 6}{2} = 5{,}0$ vì khối thấp chiếm nhiều lớp hơn.`
      },
      {
        label: String.raw`Ý 3 (0,25đ): Ngoại suy sang quần thể $70\%$ khối cao`,
        body: String.raw`$$\hat{\tau}_{\text{mới}} = 0{,}7(4) + 0{,}3(6) = 2{,}8 + 1{,}8 = 4{,}6\text{ điểm}$$
Tác động giảm so với $5{,}2$ do tỷ trọng khối cao (nơi tác động nhỏ hơn) tăng lên.`
      }
    ],
    note: String.raw`Khi tác động khác nhau giữa các tầng, đổi cơ cấu quần thể đích sẽ làm đổi tác động trung bình.`
  },
  e28: {
    steps: [
      {
        label: String.raw`Ý 1 (0,4đ): So sánh Thiết kế A và B`,
        body: String.raw`<strong>Thiết kế A:</strong> bốc thăm ngẫu nhiên giúp mạnh <strong>hiệu lực nội tại</strong>, nhưng lớp tự nguyện làm yếu <strong>hiệu lực bên ngoài</strong>. Có $8 \times 30 = 240$ điểm quan sát nhưng chỉ $8$ đơn vị phân bổ (cấp lớp).

<strong>Thiết kế B:</strong> chọn lớp ngẫu nhiên giúp mạnh hiệu lực bên ngoài, nhưng giảng viên tự chọn phương pháp làm yếu hiệu lực nội tại.`
      },
      {
        label: String.raw`Ý 2 (0,4đ): Bảng $2 \times 2$ và OR bệnh–chứng`,
        body: String.raw`Phơi nhiễm: Bệnh $24$, Chứng $24$ (tổng $48$). Không phơi nhiễm: Bệnh $16$, Chứng $56$ (tổng $72$).
$$\text{OR} = \frac{24 \times 56}{16 \times 24} = \frac{56}{16} = \frac{7}{2} = 3{,}5$$
Nếu nhân đôi nhóm chứng ($48$ và $112$): $\text{OR} = \frac{24 \times 112}{16 \times 48} = 3{,}5$ (không đổi).`
      }
    ],
    note: String.raw`Trong nghiên cứu bệnh–chứng không tính trực tiếp nguy cơ bệnh (risk) hay RR vì tỷ lệ ca/chứng do người chọn mẫu ấn định.`
  },
  e29: {
    steps: [
      {
        label: String.raw`Ý 1 (0,35đ): Trung bình, các tổng độ lệch và $r$`,
        body: String.raw`$n = 3 + 1 + 1 + 7 = 12$; $\bar{x} = \frac{40}{12} = \frac{10}{3}$; $\bar{y} = \frac{152}{12} = \frac{38}{3}$.
$$S_{xx} = 4\!\left(-\frac{4}{3}\right)^2 + 8\!\left(\frac{2}{3}\right)^2 = \frac{32}{3}, \qquad S_{yy} = 4\!\left(-\frac{8}{3}\right)^2 + 8\!\left(\frac{4}{3}\right)^2 = \frac{128}{3}$$
$$S_{xy} = 3\!\left(-\frac{4}{3}\right)\!\left(-\frac{8}{3}\right) + \left(-\frac{4}{3}\right)\!\left(\frac{4}{3}\right) + \left(\frac{2}{3}\right)\!\left(-\frac{8}{3}\right) + 7\!\left(\frac{2}{3}\right)\!\left(\frac{4}{3}\right) = \frac{40}{3}$$
$$r = \frac{40/3}{\sqrt{(32/3)(128/3)}} = \frac{40}{64} = \frac{5}{8} = 0{,}625$$`
      },
      {
        label: String.raw`Ý 2 (0,2đ): Đường hồi quy và dự đoán tại $x = 3$`,
        body: String.raw`$$b_1 = \frac{S_{xy}}{S_{xx}} = \frac{40}{32} = \frac{5}{4} = 1{,}25, \qquad b_0 = \frac{38}{3} - \frac{5}{4}\cdot\frac{10}{3} = \frac{17}{2} = 8{,}5$$
Phương trình $\hat{y} = 8{,}5 + 1{,}25x$. Tại $x = 3$: $\hat{y} = 12{,}25$ triệu đồng/tháng.`
      },
      {
        label: String.raw`Ý 3 (0,25đ): Kiểm định $t$ hai phía cho $H_0: \rho = 0$`,
        body: String.raw`Bậc tự do $df = n - 2 = 10$ (không dùng số hàng bảng tần số):
$$t = \frac{5}{8}\sqrt{\frac{10}{1 - 25/64}} = 5\sqrt{\frac{10}{39}} \approx 5 \times 0{,}506 = 2{,}53$$
Vì $|t| = 2{,}53 > 2{,}228$, ta <strong>bác bỏ $H_0$</strong> ở mức ý nghĩa $5\%$ và kết luận có bằng chứng liên hệ tuyến tính trong tổng thể.`
      }
    ],
    note: String.raw`Đếm số người theo cột tần số ($n = 12$) thay vì đếm số hàng ($4$ hàng) khi tính các tổng và bậc tự do.`
  },
  e30: {
    steps: [
      {
        label: String.raw`Ý 1 (0,4đ): Tổ chức bảng đo lặp và so sánh trung bình`,
        body: String.raw`Bốn cột tối thiểu: <code class="inline-code">ma_nguoi</code>, <code class="inline-code">nhiet_do</code>, <code class="inline-code">luot_do</code>, <code class="inline-code">thoi_gian_phan_xa</code> (ba cột đầu tạo khóa duy nhất).

Số hàng bảng gốc: $40 \times (5 + 5 + 4) = 560$ hàng. Bảng tóm tắt theo cặp (người, mức nhiệt): $40 \times 3 = 120$ hàng.

Trung bình trực tiếp bị lệch vì mức $28\,^\circ\text{C}$ chỉ có $4$ lượt (trọng số $4/14$ thay vì $1/3$).`
      },
      {
        label: String.raw`Ý 2 (0,4đ): GPA có trọng số và loại khẳng định`,
        body: String.raw`$$\overline{\text{GPA}} = \frac{80(2{,}7) + 100(3{,}0) + 60(3{,}2)}{80 + 100 + 60} = \frac{708}{240} = 2{,}95$$
Khẳng định mô tả: "Trong $240$ SV trả lời khảo sát, GPA trung bình là $2{,}95$."

Khẳng định liên hệ: "Trong mẫu khảo sát, nhóm tự học nhiều giờ hơn có GPA trung bình cao hơn."

Chưa suy rộng được ra toàn trường vì khảo sát tự nguyện không bảo đảm mẫu đại diện ngẫu nhiên.`
      }
    ],
    note: String.raw`Khi số lượt đo không đều giữa các điều kiện, cần phân biệt rõ trung bình có trọng số bằng nhau theo điều kiện với trung bình gộp.`
  },

  // ======================= SLIDE TUẦN 9 - 15 (m110 -> m128) =======================
  m110: {
    steps: [
      { label: String.raw`Chọn phân phối và tính sai số chuẩn`, body: String.raw`Vì đã biết độ lệch chuẩn tổng thể $\sigma = 5\text{ cm}$ và tổng thể chuẩn, dùng phân phối chuẩn tắc với $z_{0{,}025} = 1{,}96$: $$\text{SE} = \frac{\sigma}{\sqrt{n}} = \frac{5}{\sqrt{50}} \approx 0{,}707\text{ cm}$$` },
      { label: String.raw`Lập khoảng tin cậy $95\%$`, body: String.raw`$$\text{ME} = 1{,}96 \times 0{,}707 \approx 1{,}39\text{ cm} \implies 160 \pm 1{,}39 = [158{,}61;\ 161{,}39]\text{ cm}$$` }
    ],
    note: String.raw`Khi chưa biết $\sigma$ và phải thay bằng $s$, ta mới dùng phân phối $t$ thay vì $z$.`
  },
  m111: {
    steps: [
      { label: String.raw`Tính cỡ mẫu hợp lệ tối thiểu`, body: String.raw`$$n \ge \left(\frac{z_{0{,}025}\cdot\sigma}{E}\right)^2 = \left(\frac{1{,}96 \times 12}{3}\right)^2 = 7{,}84^2 = 61{,}47 \implies n_{\min} = 62$$` },
      { label: String.raw`Dự phòng $10\%$ bản ghi không hợp lệ`, body: String.raw`Chỉ $90\%$ yêu cầu ban đầu cho bản ghi hợp lệ: $$n_{\text{chọn}} = \left\lceil\frac{62}{0{,}9}\right\rceil = \lceil 68{,}89 \rceil = 69$$` }
    ],
    note: String.raw`Cỡ mẫu luôn làm tròn lên (ceiling) để đảm bảo biên sai số và lượng bản ghi hợp lệ đạt yêu cầu.`
  },
  m112: {
    steps: [
      { label: String.raw`Đếm số cách gán thuận lợi cho A ($K_A \ge 5$)`, body: String.raw`Có $7$ cảm biến đạt chuẩn và $5$ cảm biến không đạt; gán $6$ vào nhóm A:
$$\#(K_A = 5) = \binom{7}{5}\binom{5}{1} = 21 \times 5 = 105, \qquad \#(K_A = 6) = \binom{7}{6}\binom{5}{0} = 7$$` },
      { label: String.raw`Tính xác suất hoán vị một phía`, body: String.raw`$$P_{H_0}(K_A \ge 5) = \frac{105 + 7}{\binom{12}{6}} = \frac{112}{924} = \frac{4}{33} \approx 0{,}1212$$` }
    ],
    note: String.raw`Không kết luận $H_0$ có xác suất đúng $12{,}1\%$; chỉ nói dưới $H_0$, kết quả cực đoan như quan sát xảy ra khoảng $12{,}1\%$ số phép gán.`
  },
  m113: {
    steps: [
      { label: String.raw`Xác định quan hệ giữa các phép đo`, body: String.raw`Nghiên cứu A so sánh hai nhóm sinh viên tách biệt hoàn toàn (mỗi SV chỉ học $1$ lớp) nên là <strong>hai mẫu độc lập</strong>.

Nghiên cứu B đo hai lần trên cùng $30$ sinh viên nên hai số đo của mỗi SV phụ thuộc nhau, là <strong>dữ liệu ghép cặp</strong>.` }
    ],
    note: String.raw`Với dữ liệu ghép cặp, luôn tính $D_i = \text{sau}_i - \text{trước}_i$ và kiểm định một mẫu trên $n = 30$ hiệu số ($df = 29$).`
  },
  m114: {
    steps: [
      { label: String.raw`Công thức bậc tự do kiểm định $t$ gộp`, body: String.raw`Với hai mẫu độc lập cỡ $n_1, n_2$ dùng phương sai gộp $s_p^2$: $$df = n_1 + n_2 - 2 = 8 + 8 - 2 = 14$$` }
    ],
    note: String.raw`Mất $2$ bậc tự do vì phải ước lượng đồng thời hai trung bình mẫu $\bar{x}_1$ và $\bar{x}_2$.`
  },
  m115: {
    steps: [
      { label: String.raw`Chọn kiểm định phù hợp khi $\sigma_1 \neq \sigma_2$`, body: String.raw`Hai phương sai mẫu khác nhau rõ ($7{,}63^2$ so với $15{,}3^2$). Không giả định phương sai bằng nhau thì dùng <strong>kiểm định $t$ không gộp (Welch)</strong>.` }
    ],
    note: String.raw`Trong thực tế, kiểm định Welch thường an toàn hơn kiểm định $t$ gộp khi cỡ mẫu hoặc phương sai hai nhóm lệch nhau.`
  },
  m116: {
    steps: [
      { label: String.raw`Tính sai số chuẩn và thống kê $t$ ghép cặp`, body: String.raw`Với $n = 9$ cặp dầm thép, bậc tự do $df = 9 - 1 = 8$:
$$t = \frac{\bar{d}}{s_D / \sqrt{n}} = \frac{0{,}274}{0{,}135 / 3} = \frac{0{,}274}{0{,}045} \approx 6{,}09$$` },
      { label: String.raw`So sánh với giá trị tới hạn`, body: String.raw`Vì $|t| \approx 6{,}09 > t_{0{,}025;\,8} = 2{,}306$, ta <strong>bác bỏ $H_0: \mu_D = 0$</strong> ở mức ý nghĩa $5\%$.` }
    ],
    note: String.raw`Slide dùng số chưa làm tròn cho $t \approx 6{,}08$; tránh dùng nhầm $df = 16$ vì đây là dữ liệu ghép cặp.`
  },
  m117: {
    steps: [
      { label: String.raw`Tính bậc tự do và kiểm tra miền bác bỏ`, body: String.raw`Phân phối Benford không ước lượng tham số từ dữ liệu trên $k = 9$ chữ số đầu: $$df = k - 1 = 9 - 1 = 8$$` },
      { label: String.raw`So sánh với ngưỡng $\chi^2_{0{,}05;\,8} \approx 15{,}507$`, body: String.raw`Miền bác bỏ kiểm định $\chi^2$ luôn nằm ở đuôi phải. Vì $q \approx 28{,}083 > 15{,}507$, ta <strong>bác bỏ $H_0$</strong>.` }
    ],
    note: String.raw`Thống kê $q = \sum \frac{(O_d - E_d)^2}{E_d}$ càng lớn nghĩa là dữ liệu càng lệch xa mô hình kỳ vọng.`
  },
  m118: {
    steps: [
      { label: String.raw`Tính tần số kỳ vọng $E_{11}$`, body: String.raw`$$E_{11} = \frac{(\text{tổng hàng 1})(\text{tổng cột 1})}{n} = \frac{340 \times 200}{500} = 136$$` },
      { label: String.raw`Tính bậc tự do bảng $r \times c$`, body: String.raw`$$df = (r - 1)(c - 1) = (2 - 1)(3 - 1) = 2$$` }
    ],
    note: String.raw`Điều kiện xấp xỉ chuẩn/$\chi^2$ yêu cầu mọi ô tần số kỳ vọng $E_{ij} \ge 5$ (trong bài nhỏ nhất là $32$).`
  },
  m119: {
    steps: [
      { label: String.raw`Tính tác động cá thể $\tau_i = Y_i(1) - Y_i(0)$`, body: String.raw`Lần lượt cho $5$ cá thể: $-10,\ -13,\ 0,\ -12,\ -7$ (mmHg).` },
      { label: String.raw`Tính ATE, ATT và ATC`, body: String.raw`$$\text{ATE} = \frac{-10 - 13 + 0 - 12 - 7}{5} = \frac{-42}{5} = -8{,}4$$
$$\text{ATT}\ (Z=1:\ 1,3,5) = \frac{-10 + 0 - 7}{3} = -\frac{17}{3} \approx -5{,}67$$
$$\text{ATC}\ (Z=0:\ 2,4) = \frac{-13 - 12}{2} = -12{,}5$$` }
    ],
    note: String.raw`Kiểm tra: $0{,}6\left(-\frac{17}{3}\right) + 0{,}4(-12{,}5) = -3{,}4 - 5{,}0 = -8{,}4 = \text{ATE}$.`
  },
  m120: {
    steps: [
      { label: String.raw`Nhận diện thành phần bị vi phạm`, body: String.raw`SUTVA (Stable Unit Treatment Value Assumption) gồm hai ý: không giao thoa giữa các đơn vị và không có nhiều phiên bản ẩn của cùng một mức xử lý.` },
      { label: String.raw`Áp dụng vào bài`, body: String.raw`Nhãn "dùng thuốc mới" gộp nhiều liều khác nhau khiến kết quả tiềm năng $Y_i(1)$ không được xác định duy nhất, vi phạm trực tiếp <strong>SUTVA / consistency</strong>.` }
    ],
    note: String.raw`Nếu muốn phân tích đúng, cần tách rõ các mức liều thành các xử lý riêng biệt.`
  },
  m121: {
    steps: [
      { label: String.raw`Đếm số cách gán trong từng khối`, body: String.raw`Khối $4$ đơn vị (chọn $2$): $\binom{4}{2} = 6$ cách.

Khối $6$ đơn vị (chọn $3$): $\binom{6}{3} = 20$ cách.` },
      { label: String.raw`Nhân theo quy tắc nhân`, body: String.raw`Tổng số cách gán $= 6 \times 20 = 120$ cách.` }
    ],
    note: String.raw`Ngẫu nhiên hóa phân khối thu hẹp tập các phép gán để loại bỏ các cách chia mất cân bằng biến khối.`
  },
  m122: {
    steps: [
      { label: String.raw`Áp dụng công thức tác động trung bình phân khối`, body: String.raw`$$\hat{\tau}_{\text{khối}} = \sum_{k=1}^{3} w_k \hat{\tau}_k = 0{,}3(6) + 0{,}5(4) + 0{,}2(-2) = 1{,}8 + 2{,}0 - 0{,}4 = 3{,}4$$` }
    ],
    note: String.raw`Khác với trung bình cộng không trọng số $\frac{6 + 4 - 2}{3} \approx 2{,}67$, luôn phải nhân đúng trọng số $w_k = n_k / N$.`
  },
  m123: {
    steps: [
      { label: String.raw`Tính nguy cơ và RR`, body: String.raw`$$R_1 = \frac{60}{600} = 0{,}10, \qquad R_0 = \frac{30}{600} = 0{,}05 \implies \text{RR} = \frac{0{,}10}{0{,}05} = 2{,}0$$` },
      { label: String.raw`Tính odds và OR`, body: String.raw`$$\text{OR} = \frac{60 \times 570}{540 \times 30} = \frac{38}{18} \approx 2{,}11$$` }
    ],
    note: String.raw`Khi kết cục không hiếm ($10\%$ và $5\%$), OR lệch lên cao hơn một chút so với RR.`
  },
  m124: {
    steps: [
      { label: String.raw`Phân biệt leverage và ảnh hưởng`, body: String.raw`Leverage chỉ đo khoảng cách của giá trị $x$ tới $\bar{x}$. Nếu giá trị $y$ quan sát vẫn nằm sát đường xu hướng tuyến tính cũ, đường hồi quy gần như không đổi.` },
      { label: String.raw`Khi nào là điểm ảnh hưởng mạnh?`, body: String.raw`Chỉ khi điểm có leverage cao <strong>đồng thời lệch xa xu hướng cũ</strong> (phần dư lớn nếu khớp bỏ điểm đó) thì nó mới kéo lệch mạnh hệ số góc.` }
    ],
    note: String.raw`Cách kiểm tra nhanh trên thực tế: khớp lại mô hình khi tạm bỏ điểm nghi ngờ rồi so sánh hai hệ số góc.`
  },
  m125: {
    steps: [
      { label: String.raw`Áp dụng $\text{VIF}_j = \frac{1}{1 - R_j^2}$`, body: String.raw`$$\text{VIF}_{\text{air\_flow}} = \frac{1}{1 - 0{,}65} = \frac{1}{0{,}35} \approx 2{,}86$$
$$\text{VIF}_{\text{water\_temp}} = \frac{1}{1 - 0{,}60} = 2{,}50, \qquad \text{VIF}_{\text{acid\_conc}} = \frac{1}{1 - 0{,}25} \approx 1{,}33$$` },
      { label: String.raw`So sánh với ngưỡng $5$`, body: String.raw`Cả ba giá trị VIF đều nhỏ hơn $5$, nên chưa có biến nào đáng lo ngại nghiêm trọng về đa cộng tuyến.` }
    ],
    note: String.raw`$R_j^2$ càng gần $1$ thì biến $x_j$ càng dễ dự đoán từ các biến khác và VIF càng vọt cao.`
  },
  m126: {
    steps: [
      { label: String.raw`Đánh giá bằng cả độ phù hợp và kiểm định`, body: String.raw`$R^2$ chỉ nhích nhẹ từ $0{,}85$ lên $0{,}86$ (tăng $0{,}01$), trong khi $p$-value của hệ số tương tác là $0{,}42 \gg 0{,}05$.` },
      { label: String.raw`Kết luận`, body: String.raw`Không có đủ bằng chứng thống kê cho thấy độ dốc khác nhau giữa các nhóm; nên giữ mô hình cộng tính A đơn giản hơn.` }
    ],
    note: String.raw`Thêm biến bất kỳ không bao giờ làm giảm $R^2$ trong mẫu, nên không được chỉ nhìn $R^2$ để giữ số hạng tương tác.`
  },
  m127: {
    steps: [
      { label: String.raw`Chọn bậc dựa trên RMSE CV trung bình`, body: String.raw`Trong $6$ bậc từ $1$ đến $6$, bậc $3$ có RMSE CV trung bình nhỏ nhất ($0{,}28$).` },
      { label: String.raw`Đánh giá trung thực trên tập test`, body: String.raw`Sau khi chốt bậc $3$, khớp lại mô hình trên toàn bộ $14$ điểm huấn luyện và chỉ đánh giá đúng <strong>$1$ lần</strong> trên tập test để tránh quá khớp quy trình chọn.` }
    ],
    note: String.raw`Tuyệt đối không dùng điểm số trên tập test để quay lại chọn bậc đa thức.`
  },
  m128: {
    steps: [
      { label: String.raw`Tính Precision và Recall cho từng mô hình`, body: String.raw`Mô hình A: $\text{Precision} = \frac{20}{22} \approx 0{,}91$, $\text{Recall} = \frac{20}{50} = 0{,}40$ (bỏ sót $30/50$ lỗi).

Mô hình B: $\text{Precision} = \frac{42}{62} \approx 0{,}68$, $\text{Recall} = \frac{42}{50} = 0{,}84$ (chỉ bỏ sót $8/50$ lỗi).` },
      { label: String.raw`Chọn mô hình theo chi phí`, body: String.raw`Vì chi phí bỏ sót (FN) lớn hơn nhiều so với báo động giả (FP), ưu tiên Recall cao $\implies$ <strong>chọn mô hình B</strong>.` }
    ],
    note: String.raw`Cẩn thận với Accuracy trên dữ liệu mất cân bằng: nếu chỉ $2\%$ lỗi, mô hình luôn đoán "không lỗi" vẫn đạt Accuracy $98\%$ nhưng Recall $= 0$.`
  }
};
