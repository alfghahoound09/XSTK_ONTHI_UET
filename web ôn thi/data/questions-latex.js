// =========================================================================
// HIỂN THỊ CÂU HỎI, PHƯƠNG ÁN VÀ ĐỀ TỰ LUẬN BẰNG LATEX (RENDER QUA KATEX)
// Khi mất mạng (không tải được KaTeX), app.js tự động dùng nội dung HTML
// sẵn có trong mcq-bank.js và essay-bank.js.
// Chỉ số trong mảng options khớp đúng với MCQ_BANK[i].options (0..3).
// =========================================================================
const QUESTIONS_LATEX = {
  // ======================= PHẦN I: TRẮC NGHIỆM =======================
  m07: {
    question: String.raw`Cho $5$ lãi suất ($\%$): $10{,}90;\ 9{,}92;\ 26{,}30;\ 9{,}92;\ 9{,}43$ (trung bình $= 13{,}294$; trung vị $= 9{,}92$). Xét $L_1(c) = \sum_{i=1}^{5} |x_i - c|$ và $L_2(c) = \sum_{i=1}^{5} (x_i - c)^2$. Giá trị $c$ nào làm nhỏ nhất $L_2$ và $L_1$?`,
    options: [
      String.raw`$L_2$ nhỏ nhất tại $c = 13{,}294$ (trung bình); $L_1$ nhỏ nhất tại $c = 9{,}92$ (trung vị)`,
      String.raw`Cả hai nhỏ nhất tại $c = 13{,}294$`,
      String.raw`Cả hai nhỏ nhất tại $c = 9{,}92$`,
      String.raw`$L_2$ nhỏ nhất tại $c = 9{,}92$; $L_1$ nhỏ nhất tại $c = 13{,}294$`
    ]
  },
  m08: {
    question: String.raw`Cho dữ liệu <code class="inline-code">x</code> có (trung bình, trung vị, SD mẫu, IQR) $= (8{,}5;\ 8{,}0;\ 1{,}7;\ 2{,}5)$. Với phép biến đổi <code class="inline-code">y = 3 * x + 5</code>, bốn đại lượng tương ứng của <code class="inline-code">y</code> là gì?`,
    options: [
      String.raw`$30{,}5;\ 29{,}0;\ 5{,}1;\ 7{,}5$`,
      String.raw`$30{,}5;\ 29{,}0;\ 1{,}7;\ 2{,}5$`,
      String.raw`$30{,}5;\ 29{,}0;\ 10{,}1;\ 12{,}5$`,
      String.raw`$25{,}5;\ 24{,}0;\ 5{,}1;\ 7{,}5$`
    ]
  },
  m13: {
    question: String.raw`Thời gian chờ (phút) của $200$ khách được chia thành các lớp: $[0, 5)$: $60$ khách; $[5, 10)$: $50$; $[10, 20)$: $60$; $[20, 40]$: $30$. Trong histogram thang mật độ (đơn vị: $\%$ trên mỗi phút), chiều cao của cột $[10, 20)$ là bao nhiêu?`,
    options: [
      String.raw`$3\%$/phút`,
      String.raw`$6\%$/phút`,
      String.raw`$30\%$/phút`,
      String.raw`$60\%$/phút`
    ]
  },
  m14: {
    question: String.raw`Xét đoạn mã:<pre class="code-block">r1 = df["temp_c"].corr(df["latency"])  # 0.6
df["temp_f"] = 1.8 * df["temp_c"] + 32
r2 = df["temp_f"].corr(df["latency"])</pre>Giá trị của <code class="inline-code">r2</code> là bao nhiêu?`,
    options: [
      String.raw`$0{,}6$`,
      String.raw`$1{,}08$`,
      String.raw`$-0{,}6$`,
      String.raw`$33{,}08$`
    ]
  },
  m15: {
    question: String.raw`Mô hình OpenIntro cho sách: $\widehat{\text{weight}} = 197{,}96 + 0{,}72\cdot\text{volume} - 184{,}05\cdot I(\text{pb})$, trong đó $I(\text{pb}) = 1$ nếu bìa mềm, $0$ nếu bìa cứng. Định nghĩa $H = 1$ nếu bìa cứng, $H = 0$ nếu bìa mềm. Không khớp lại dữ liệu, mô hình tương đương $\widehat{\text{weight}} = a_0 + a_1\cdot\text{volume} + a_2\cdot H$ có các hệ số nào?`,
    options: [
      String.raw`$a_0 \approx 13{,}91;\ a_1 = 0{,}72;\ a_2 = 184{,}05$`,
      String.raw`$a_0 \approx 13{,}91;\ a_1 = 0{,}72;\ a_2 = -184{,}05$`,
      String.raw`$a_0 \approx 382{,}01;\ a_1 = 0{,}72;\ a_2 = -184{,}05$`,
      String.raw`$a_0 = 197{,}96;\ a_1 = 0{,}72;\ a_2 = 184{,}05$`
    ]
  },
  m16: {
    question: String.raw`Cho $\bar{x} = 20,\ s_x = 4,\ \bar{y} = 50,\ s_y = 10,\ r = 0{,}6$. Phương trình đường hồi quy bình phương tối thiểu dự đoán $y$ theo $x$ là gì?`,
    options: [
      String.raw`$\hat{y} = 20 + 1{,}5x$`,
      String.raw`$\hat{y} = 50 + 1{,}5x$`,
      String.raw`$\hat{y} = 42 + 0{,}4x$`,
      String.raw`$\hat{y} = 20 + 0{,}24x$`
    ]
  },
  m17: {
    question: String.raw`Cho mảng <code class="inline-code">x = np.array([-2, -1, 0, 1, 2])</code>. Biểu thức <code class="inline-code">np.corrcoef(x, x**2)[0, 1]</code> tính đại lượng gì?`,
    options: [
      String.raw`Tương quan tuyến tính giữa $x$ và $x^2$, bằng $0$ do tính đối xứng`,
      String.raw`Độ lớn liên hệ phi tuyến, luôn bằng $1$`,
      String.raw`Xác suất $x$ độc lập với $x^2$`,
      String.raw`Hệ số góc khi hồi quy $x^2$ theo $x$`
    ]
  },
  m18: {
    question: String.raw`Hai biến cố $A$ và $B$ xung khắc, $P(A) = 0{,}3$ và $P(B) = 0{,}4$. Hỏi $A$ và $B$ có độc lập không?`,
    options: [
      String.raw`Không, vì $P(A \cap B) = 0 \neq P(A)\cdot P(B) = 0{,}12$`,
      String.raw`Có, vì xung khắc nghĩa là độc lập`,
      String.raw`Có, vì $P(A) + P(B) < 1$`,
      String.raw`Không xác định được nếu chưa biết $P(A \cup B)$`
    ]
  },
  m19: {
    question: String.raw`Có $24\%$ khách hàng mang thẻ American Express, $61\%$ mang thẻ VISA và $11\%$ mang cả hai. Bao nhiêu phần trăm khách hàng mang <strong>ít nhất một</strong> trong hai loại thẻ?`,
    options: [String.raw`$74\%$`, String.raw`$85\%$`, String.raw`$96\%$`, String.raw`$50\%$`]
  },
  m20: {
    question: String.raw`Vào ngày mưa, Joe đi làm muộn với xác suất $0{,}3$; vào ngày không mưa là $0{,}1$. Xác suất ngày mai mưa là $0{,}7$. Biết ngày mai Joe <strong>không đi muộn</strong>, xác suất ngày mai trời mưa xấp xỉ bao nhiêu?`,
    options: [
      String.raw`$\approx 0{,}645$ (tức $\frac{49}{76}$)`,
      String.raw`$\approx 0{,}875$`,
      String.raw`$0{,}7$`,
      String.raw`$0{,}49$`
    ]
  },
  m21: {
    question: String.raw`Biến ngẫu nhiên $Y$ nhận các giá trị $1, 2, 3, 4, 5$ với $P(Y = y) = k\cdot y$. Giá trị của $k$ là bao nhiêu?`,
    options: [String.raw`$\frac{1}{15}$`, String.raw`$\frac{1}{5}$`, String.raw`$\frac{1}{10}$`, String.raw`$\frac{1}{55}$`]
  },
  m22: {
    question: String.raw`Với $X \sim \text{Binomial}(20,\ 0{,}25)$, lệnh SciPy sau tính đại lượng nào?<pre class="code-block">stats.binom.sf(2, n=20, p=0.25)</pre>`,
    options: [String.raw`$P(X > 2)$`, String.raw`$P(X \ge 2)$`, String.raw`$P(X \le 2)$`, String.raw`$P(X = 2)$`]
  },
  m23: {
    question: String.raw`Một khoa có $180$ sinh viên, trong đó $20$ người thuận tay trái. Chọn ngẫu nhiên $15$ sinh viên <strong>không hoàn lại</strong>. $X$ là số sinh viên thuận tay trái được chọn. $X$ có phân phối nào?`,
    options: [
      String.raw`Siêu bội với $N = 180,\ K = 20,\ n = 15$`,
      String.raw`Nhị thức với $n = 15,\ p = \frac{20}{180}$`,
      String.raw`Bernoulli với $p = \frac{20}{180}$`,
      String.raw`Poisson với $\lambda = 20$`
    ]
  },
  m24: {
    question: String.raw`Số sản phẩm đạt chuẩn $X$ có $E(X) = 1{,}6$ và $\text{Var}(X) = 0{,}32$. Chi phí xử lý là $C = 50 + 20X$ (nghìn đồng). Kỳ vọng và phương sai của $C$ là bao nhiêu?`,
    options: [
      String.raw`$E(C) = 82$ nghìn đồng; $\text{Var}(C) = 128$ (nghìn đồng)$^2$`,
      String.raw`$E(C) = 82$ nghìn đồng; $\text{Var}(C) = 6{,}4$ (nghìn đồng)$^2$`,
      String.raw`$E(C) = 32$ nghìn đồng; $\text{Var}(C) = 128$ (nghìn đồng)$^2$`,
      String.raw`$E(C) = 82$ nghìn đồng; $\text{Var}(C) = 178$ (nghìn đồng)$^2$`
    ]
  },
  m25: {
    question: String.raw`Một khoảng tin cậy $95\%$ cho trung bình khối lượng chuột tổng thể là $[22{,}35;\ 25{,}65]$ g. Phát biểu nào diễn giải <strong>đúng</strong> khoảng này?`,
    options: [
      String.raw`Khoảng này ước lượng trung bình khối lượng của tổng thể chuột; qua nhiều mẫu lặp lại, $95\%$ các khoảng tạo theo quy trình này chứa tham số thật.`,
      String.raw`$95\%$ số con chuột trong tổng thể có khối lượng nằm từ $22{,}35$ g đến $25{,}65$ g.`,
      String.raw`Con chuột tiếp theo được cân có xác suất $95\%$ nằm trong khoảng $[22{,}35;\ 25{,}65]$ g.`,
      String.raw`Mọi khoảng tin cậy $95\%$ lập từ các mẫu khác nhau đều chắc chắn chứa trung bình tổng thể.`
    ]
  },
  m27: {
    question: String.raw`Ba nhóm đều quan sát $\hat{p} = 0{,}25$. Đoạn mã sau trả về đại lượng gì theo thứ tự A, B, C?<pre class="code-block">n = np.array([400, 1600, 1600])
z = np.array([1.96, 1.96, 2.576])
print(z * np.sqrt(0.25 * 0.75 / n))</pre>`,
    options: [
      String.raw`Ba biên sai số (margin of error)`,
      String.raw`Ba độ rộng toàn khoảng tin cậy`,
      String.raw`Ba sai số chuẩn (SE)`,
      String.raw`Ba phương sai tổng thể`
    ]
  },
  m28: {
    question: String.raw`Giữ nguyên mức tin cậy và độ lệch chuẩn, để giảm biên sai số của khoảng tin cậy đi <strong>$3$ lần</strong> thì cỡ mẫu $n$ cần thay đổi thế nào?`,
    options: [
      String.raw`Tăng gấp $9$ lần`,
      String.raw`Tăng gấp $3$ lần`,
      String.raw`Tăng gấp $6$ lần`,
      String.raw`Giảm đi $3$ lần`
    ]
  },
  m31: {
    question: String.raw`Kiểm định đồng xu cân đối $H_0: p = 0{,}5$ với đối thuyết $H_A: p > 0{,}5$. Sau $20$ lượt tung độc lập có $16$ mặt ngửa. Với <code class="inline-code">X = binom(20, 0.5)</code>, lệnh nào cho giá trị $p$ một phía đúng?`,
    options: [
      String.raw`<code class="inline-code">X.sf(15)</code>`,
      String.raw`<code class="inline-code">X.sf(16)</code>`,
      String.raw`<code class="inline-code">X.pmf(16)</code>`,
      String.raw`<code class="inline-code">X.cdf(15)</code>`
    ]
  },
  m32: {
    question: String.raw`Trong bài toán tung xu $20$ lần được $16$ mặt ngửa ở trên, giá trị $p$ một phía mô tả điều gì?`,
    options: [
      String.raw`Xác suất thu được ít nhất $16$ mặt ngửa nếu đồng xu thực sự cân đối`,
      String.raw`Xác suất đồng xu cân đối sau khi đã thấy $16$ mặt ngửa`,
      String.raw`Xác suất có đúng $16$ mặt ngửa ở lần lặp thí nghiệm tiếp theo`,
      String.raw`Xác suất đối thuyết $H_A$ đúng`
    ]
  },
  m33: {
    question: String.raw`Kiểm định $z$ một phía tỷ lệ hoàn tất vượt $60\%$ trên $200$ người ($130$ hoàn tất). Biểu thức nào tính đúng thống kê $z$ với <code class="inline-code">p_hat = 130/200</code> và <code class="inline-code">p0 = 0.60</code>?`,
    options: [
      String.raw`<code class="inline-code">(p_hat - p0) / np.sqrt(p0 * (1 - p0) / 200)</code>`,
      String.raw`<code class="inline-code">(p_hat - p0) / np.sqrt(p_hat * (1 - p_hat) / 200)</code>`,
      String.raw`<code class="inline-code">(p0 - p_hat) / np.sqrt(p0 * (1 - p0) / 200)</code>`,
      String.raw`<code class="inline-code">(p_hat - p0) / (p0 * (1 - p0))</code>`
    ]
  },
  m35: {
    question: String.raw`Cho <code class="inline-code">T</code> là thống kê kiểm định $t$ một mẫu (dương) với <code class="inline-code">dfree = n - 1</code>. Lệnh nào tính đúng giá trị $p$ cho đối thuyết <strong>một phía</strong> $H_A: \mu > \mu_0$?`,
    options: [
      String.raw`<code class="inline-code">t.sf(T, dfree)</code>`,
      String.raw`<code class="inline-code">2 * t.sf(T, dfree)</code>`,
      String.raw`<code class="inline-code">t.cdf(T, dfree)</code>`,
      String.raw`<code class="inline-code">norm.sf(T) / dfree</code>`
    ]
  },
  m37: {
    question: String.raw`Nếu tác động nhân quả trung bình <strong>$\text{ATE}$ dương</strong> ($+5$ điểm), kết luận nào sau đây vẫn có thể xảy ra?`,
    options: [
      String.raw`Một số cá thể trong tổng thể vẫn chịu tác động âm`,
      String.raw`Mọi cá thể đều cải thiện đúng bằng $+5$ điểm`,
      String.raw`Chênh lệch quan sát thô luôn đúng bằng $\text{ATE}$`,
      String.raw`Không có cá thể nào bị giảm điểm`
    ]
  },
  m41: {
    question: String.raw`Cho <code class="inline-code">y</code> là mảng giá trị thật và <code class="inline-code">pred</code> là mảng giá trị dự đoán. Biểu thức sau tính đại lượng nào?<pre class="code-block">1 - ((y - pred)**2).sum() / ((y - y.mean())**2).sum()</pre>`,
    options: [
      String.raw`Hệ số xác định $R^2$ so với dự đoán hằng bằng trung bình của $y$`,
      String.raw`Sai số chuẩn phần dư $\text{RSE}$`,
      String.raw`Tỷ lệ điểm dự đoán chính xác tuyệt đối`,
      String.raw`Hệ số tương quan Pearson $r$ giữa $y$ và $\text{pred}$`
    ]
  },
  m42: {
    question: String.raw`Hai mô hình hồi quy tuyến tính đơn trên hai bộ dữ liệu khác nhau có <strong>cùng $R^2 = 0{,}80$</strong>. Điều này có bảo đảm hai mô hình có cùng sai số chuẩn phần dư ($\text{RSE}$) không?`,
    options: [
      String.raw`Không, vì $R^2$ đo tỷ phần biến thiên, còn $\text{RSE}$ phụ thuộc quy mô sai số ($\text{RSS}$) và bậc tự do ($n - 2$)`,
      String.raw`Có, vì cả hai đều là hồi quy tuyến tính đơn`,
      String.raw`Có, nếu hai biến kết quả dùng cùng đơn vị đo`,
      String.raw`Có, miễn là hai mẫu có cùng trung bình`
    ]
  },
  m44: {
    question: String.raw`Mô hình hồi quy logistic cho log-odds bằng $-4 + 0{,}08x$. Hệ số <strong>$0{,}08$</strong> được diễn giải đúng như thế nào?`,
    options: [
      String.raw`Mỗi khi $x$ tăng $1$ đơn vị, log-odds tăng $0{,}08$ và odds được nhân với $\exp(0{,}08)$`,
      String.raw`Mỗi khi $x$ tăng $1$ đơn vị, xác suất tăng thêm đúng $8$ điểm phần trăm`,
      String.raw`Mỗi khi $x$ tăng $1$ đơn vị, odds tăng thêm đúng $0{,}08$`,
      String.raw`Mỗi khi $x$ tăng $1$ đơn vị, xác suất được nhân với $0{,}08$`
    ]
  },
  m57: {
    question: String.raw`Trong nghịch lý De Méré, trò 1 gieo $1$ xúc xắc $4$ lần (thắng nếu có ít nhất một mặt $6$), trò 2 gieo $2$ xúc xắc $24$ lần (thắng nếu có ít nhất một cặp $(6, 6)$). Xác suất thắng lý thuyết của hai trò lần lượt là gì?`,
    options: [
      String.raw`$1 - \left(\frac{5}{6}\right)^4 \approx 0{,}518$ và $1 - \left(\frac{35}{36}\right)^{24} \approx 0{,}491$`,
      String.raw`$\frac{4}{6}$ và $\frac{24}{36}$ (đều bằng $0{,}667$)`,
      String.raw`Cả hai đều đúng bằng $0{,}5$`,
      String.raw`$1 - \left(\frac{1}{6}\right)^4$ và $1 - \left(\frac{1}{36}\right)^{24}$`
    ]
  },
  m60: {
    question: String.raw`Số cuộc gọi trong một giờ $X \sim \text{Poisson}(3)$. Biểu thức sau tính xác suất nào?<pre class="code-block">poisson.pmf(2, 3) / (1 - poisson.cdf(1, 3))</pre>`,
    options: [
      String.raw`$P(X = 2 \mid X \ge 2)$ (đúng $2$ khi biết có ít nhất $2$ cuộc gọi)`,
      String.raw`$P(X = 2 \mid X \ge 1)$ (đúng $2$ khi biết có ít nhất $1$ cuộc gọi)`,
      String.raw`$P(X = 2)$ (đúng $2$ cuộc gọi vô điều kiện)`,
      String.raw`$P(X \ge 2 \mid X = 1)$ (ít nhất $2$ khi biết có đúng $1$)`
    ]
  },
  m61: {
    question: String.raw`Cho $v$ là phương sai chung của mỗi phép đo và $n$ là số phép đo độc lập cùng phân phối. Biểu thức nào cho cận trên Chebyshev (chặn trên bởi $1$) của xác suất trung bình mẫu lệch khỏi kỳ vọng ít nhất $h > 0$?`,
    options: [
      String.raw`<code class="inline-code">min(1, v / (n * h**2))</code>`,
      String.raw`<code class="inline-code">min(1, v / h**2)</code>`,
      String.raw`<code class="inline-code">min(1, v * h**2 / n)</code>`,
      String.raw`<code class="inline-code">min(1, v / (n**2 * h**2))</code>`
    ]
  },
  m62: {
    question: String.raw`Dây chuyền A có thời gian xử lý phân phối đều trên $[8, 12]$; dây chuyền B có phân phối chuẩn $\mathcal{N}(10,\ 1^2)$. Lệnh <code class="inline-code">norm.cdf(11, loc=10, scale=1) - norm.cdf(9, loc=10, scale=1)</code> tính xác suất nào?`,
    options: [
      String.raw`Thời gian xử lý của dây chuyền B nằm trong $[9, 11]$`,
      String.raw`Thời gian xử lý của dây chuyền A nằm trong $[9, 11]$`,
      String.raw`Thời gian xử lý của dây chuyền B vượt quá $11$`,
      String.raw`Thời gian xử lý của dây chuyền B nhỏ hơn $9$`
    ]
  },
  m63: {
    question: String.raw`Thời gian chờ giữa hai yêu cầu có phân phối mũ với kỳ vọng $E(X) = 2$ phút (tốc độ $\lambda = 0{,}5$ mỗi phút). Trong SciPy, lệnh nào tính đúng xác suất chờ lâu hơn $3$ phút?`,
    options: [
      String.raw`<code class="inline-code">stats.expon.sf(3, scale=2)</code>`,
      String.raw`<code class="inline-code">stats.expon.sf(3, scale=0.5)</code>`,
      String.raw`<code class="inline-code">stats.expon.cdf(3, scale=2)</code>`,
      String.raw`<code class="inline-code">stats.expon.pdf(3, scale=2)</code>`
    ]
  },
  m70: {
    question: String.raw`Trong kiểm định một phía $H_0: p = 0{,}60$ với $H_A: p > 0{,}60$, nếu không bác bỏ được $H_0$ ở mức ý nghĩa $5\%$ thì kết luận nào phù hợp nhất?`,
    options: [
      String.raw`Bằng chứng chưa đủ để kết luận tỷ lệ vượt $60\%$`,
      String.raw`Tỷ lệ thật chắc chắn nhỏ hơn $60\%$`,
      String.raw`Tỷ lệ thật chắc chắn đúng bằng $60\%$`,
      String.raw`Xác suất $H_0$ đúng là $95\%$`
    ]
  },
  m78: {
    question: String.raw`Cho hai mảng <code class="inline-code">n = np.array([32, 12])</code>, <code class="inline-code">rss = np.array([120, 90])</code> và <code class="inline-code">nu = n - 2</code> của hai mô hình hồi quy tuyến tính đơn có hệ số chặn. Biểu thức nào tính đúng $\text{RSE}$ theo thứ tự A, B?`,
    options: [
      String.raw`<code class="inline-code">np.sqrt(rss / nu)</code>`,
      String.raw`<code class="inline-code">np.sqrt(rss / n)</code>`,
      String.raw`<code class="inline-code">rss / nu</code>`,
      String.raw`<code class="inline-code">1 - rss / nu</code>`
    ]
  },
  m79: {
    question: String.raw`Trong hồi quy logistic, với log-odds $\eta = -4 + 0{,}08x$, biểu thức NumPy nào tính đúng xác suất dự đoán hoàn tất tác vụ?`,
    options: [
      String.raw`<code class="inline-code">1 / (1 + np.exp(-eta))</code>`,
      String.raw`<code class="inline-code">1 / (1 + np.exp(eta))</code>`,
      String.raw`<code class="inline-code">np.log(eta)</code>`,
      String.raw`<code class="inline-code">np.exp(eta)</code>`
    ]
  },
  m81: {
    question: String.raw`Xét đoạn mã:<pre class="code-block">rng = np.random.default_rng(2026)
gieo = rng.integers(1, 7, size=(100_000, 4))
thang = (gieo == 6).any(axis=1)
print(thang.mean())</pre>Mỗi hàng của <code class="inline-code">gieo</code> là $4$ lần gieo một xúc xắc; <code class="inline-code">.any(axis=1)</code> cho <code class="inline-code">True</code> nếu hàng có ít nhất một mặt $6$. Giá trị in ra gần nhất với số nào?`,
    options: [String.raw`$\approx 0{,}518$`, String.raw`$\approx 0{,}167$`, String.raw`$\approx 0{,}667$`, String.raw`$\approx 0{,}482$`]
  },
  m82: {
    question: String.raw`Một sinh viên chạy <code class="inline-code">m2 = smf.ols("flipper_length_mm ~ bill_length_mm + species", data=penguins).fit()</code> và nhận được:<pre class="code-block">Intercept           147.951
species[T.Chinstrap] -5.004
species[T.Gentoo]    17.799
bill_length_mm        1.083</pre>Dự đoán chiều dài cánh bơi của một cá thể <strong>Gentoo</strong> có <code class="inline-code">bill_length_mm = 43</code> là bao nhiêu?`,
    options: [String.raw`$\approx 212{,}3\text{ mm}$`, String.raw`$\approx 194{,}5\text{ mm}$`, String.raw`$\approx 165{,}8\text{ mm}$`, String.raw`$\approx 189{,}5\text{ mm}$`]
  },
  m83: {
    question: String.raw`Tỷ lệ đơn hàng tại một quầy cà phê (mỗi đơn một cốc):<table class="data-table"><tr><th>Loại</th><th>Nhỏ</th><th>Vừa</th><th>Lớn</th></tr><tr><td>Thông thường</td><td>$14\%$</td><td>$20\%$</td><td>$26\%$</td></tr><tr><td>Khử caffeine</td><td>$20\%$</td><td>$10\%$</td><td>$10\%$</td></tr></table>Chọn ngẫu nhiên một đơn hàng. Gọi $N$ là "cốc nhỏ", $D$ là "khử caffeine". Tính $P(D \mid N)$.`,
    options: [String.raw`$\approx 0{,}588$`, String.raw`$0{,}2$`, String.raw`$0{,}5$`, String.raw`$0{,}34$`]
  },
  m84: {
    question: String.raw`An mời hai người bạn; mỗi người độc lập tung đồng xu cân đối để quyết định có đến không. Chiếc bánh được chia đều cho An và những người có mặt. Gọi $N$ là số bạn đến và $X = \frac{1}{N + 1}$ là phần bánh của An. Phát biểu nào đúng?`,
    options: [
      String.raw`$E(X) = \frac{7}{12}$, khác với $\frac{1}{E(N + 1)} = \frac{1}{2}$`,
      String.raw`$E(X) = \frac{1}{3}$ vì trung bình có ba người`,
      String.raw`$E(X) = \frac{1}{2} = \frac{1}{E(N + 1)}$`,
      String.raw`$E(X) = \frac{11}{18}$`
    ]
  },
  m85: {
    question: String.raw`Tính hệ số tương quan Pearson của năm cặp $(x, y)$: $(1, 2),\ (2, 4),\ (3, 5),\ (4, 4),\ (5, 5)$.`,
    options: [String.raw`$\approx 0{,}775$`, String.raw`$0{,}6$`, String.raw`$\approx 0{,}548$`, String.raw`$\approx 0{,}866$`]
  },
  m86: {
    question: String.raw`Hai thuật toán M1 và M2 được thử trên tác vụ dễ và khó:<table class="data-table"><tr><th>Độ khó</th><th>M1 (thành công/tổng)</th><th>M2 (thành công/tổng)</th></tr><tr><td>Dễ</td><td>$90/100$</td><td>$19/20$</td></tr><tr><td>Khó</td><td>$5/20$</td><td>$30/100$</td></tr></table>Phát biểu nào đúng?`,
    options: [
      String.raw`M2 có tỷ lệ cao hơn trong từng nhóm, nhưng khi gộp $\text{M1} \approx 79{,}2\%$ còn $\text{M2} \approx 40{,}8\%$, vì M1 xử lý chủ yếu tác vụ dễ`,
      String.raw`M2 cao hơn trong từng nhóm nên M2 cũng cao hơn khi gộp`,
      String.raw`Bảng chứng minh M1 là thuật toán tốt hơn về mặt nhân quả`,
      String.raw`M1 có tỷ lệ cao hơn trong cả hai nhóm và khi gộp`
    ]
  },
  m88: {
    question: String.raw`Số yêu cầu đến máy chủ trong một phút có phân phối $\text{Poisson}(6)$. Xác suất có <strong>ít nhất $10$ yêu cầu</strong> trong một phút xấp xỉ bao nhiêu?`,
    options: [String.raw`$\approx 0{,}084$`, String.raw`$\approx 0{,}041$`, String.raw`$\approx 0{,}916$`, String.raw`$\approx 0{,}130$`]
  },
  m89: {
    question: String.raw`Số sản phẩm lỗi $X$ trong một thùng có hàm phân phối tích lũy: $F(x) = 0$ ($x < 0$); $0{,}06$ ($0 \le x < 1$); $0{,}19$ ($1 \le x < 2$); $0{,}39$ ($2 \le x < 3$); $0{,}67$ ($3 \le x < 4$); $0{,}92$ ($4 \le x < 5$); $0{,}97$ ($5 \le x < 6$); $1$ ($x \ge 6$). Tính $P(X = 2)$.`,
    options: [String.raw`$0{,}20$`, String.raw`$0{,}39$`, String.raw`$0{,}19$`, String.raw`$0{,}28$`]
  },
  m90: {
    question: String.raw`Xúc xắc B có xác suất các mặt $1, \dots, 6$ lần lượt là $0{,}1;\ 0{,}3;\ 0{,}1;\ 0{,}2;\ 0{,}1;\ 0{,}2$ (kỳ vọng $3{,}5$). Phương sai của số chấm là bao nhiêu?`,
    options: [String.raw`$2{,}85$`, String.raw`$\approx 2{,}917$`, String.raw`$15{,}1$`, String.raw`$\approx 1{,}688$`]
  },
  m91: {
    question: String.raw`Số sản phẩm đạt chuẩn $X$ trong một cặp có $E(X) = 1{,}6$ và $\text{Var}(X) = 0{,}32$. Chi phí xử lý là $C = 50 + 20X$ (nghìn đồng). Kỳ vọng và <strong>độ lệch chuẩn</strong> của $C$ là bao nhiêu?`,
    options: [
      String.raw`$E(C) = 82$; $\text{SD}(C) \approx 11{,}31$ nghìn đồng`,
      String.raw`$E(C) = 32$; $\text{SD}(C) \approx 11{,}31$ nghìn đồng`,
      String.raw`$E(C) = 82$; $\text{SD}(C) \approx 61{,}31$ nghìn đồng`,
      String.raw`$E(C) = 82$; $\text{SD}(C) = 128$ nghìn đồng`
    ]
  },
  m93: {
    question: String.raw`Ba bộ pin được đo nhiệt độ ($^\circ\text{C}$), số lần đo không bằng nhau: P1: $10,\ 14$; P2: $20,\ 20,\ 20,\ 20$; P3: $30$. Gọi $T_1$ là trung bình của ba trung bình theo pin, $T_2$ là trung bình của toàn bộ $7$ phép đo. Phát biểu nào đúng?`,
    options: [
      String.raw`$T_1 \approx 20{,}67$ (mỗi pin có trọng số bằng nhau); $T_2 \approx 19{,}14$ (mỗi phép đo có trọng số bằng nhau)`,
      String.raw`$T_1 = T_2 \approx 19{,}14$ vì cùng dùng một dữ liệu`,
      String.raw`$T_1 \approx 19{,}14$ (mỗi pin có trọng số bằng nhau); $T_2 \approx 20{,}67$ (mỗi phép đo có trọng số bằng nhau)`,
      String.raw`$T_1 \approx 20{,}67$ và $T_2 \approx 20{,}67$; chênh lệch chỉ do làm tròn`
    ]
  },
  m94: {
    question: String.raw`Mô hình OpenIntro cho sách: $\widehat{\text{weight}} = 197{,}96 + 0{,}72\cdot\text{volume} - 184{,}05\cdot I(\text{pb})$, trong đó $I(\text{pb}) = 1$ nếu bìa mềm, $0$ nếu bìa cứng. Diễn giải đúng của hệ số <strong>$-184{,}05$</strong> là gì?`,
    options: [
      String.raw`Giữ thể tích cố định, sách bìa mềm được mô hình khớp nhẹ hơn sách bìa cứng khoảng $184{,}05\text{ g}$`,
      String.raw`Mỗi $\text{cm}^3$ thể tích làm sách bìa mềm nhẹ đi $184{,}05\text{ g}$`,
      String.raw`Đổi bìa cứng thành bìa mềm sẽ làm cuốn sách nhẹ đi $184{,}05\text{ g}$`,
      String.raw`Sách bìa mềm luôn nhẹ hơn sách bìa cứng đúng $184{,}05\text{ g}$`
    ]
  },
  m95: {
    question: String.raw`Tính độ lệch chuẩn mẫu (mẫu số $n - 1$) của dữ liệu: <strong>$2,\ 4,\ 4,\ 6,\ 9$</strong>.`,
    options: [String.raw`$\approx 2{,}646$`, String.raw`$7$`, String.raw`$\approx 2{,}366$`, String.raw`$5{,}6$`]
  },
  m96: {
    question: String.raw`Mỗi email là thư rác với xác suất $0{,}2$, độc lập. $X$ là số thư rác trong $10$ email. Lệnh SciPy nào tính <strong>$P(X \le 1)$</strong>?`,
    options: [
      String.raw`<code class="inline-code">stats.binom.cdf(1, n=10, p=0.2)</code>`,
      String.raw`<code class="inline-code">stats.binom.sf(1, n=10, p=0.2)</code>`,
      String.raw`<code class="inline-code">stats.binom.pmf(1, n=10, p=0.2)</code>`,
      String.raw`<code class="inline-code">stats.binom.cdf(1, n=10, p=0.8)</code>`
    ]
  },
  m98: {
    question: String.raw`Một mẫu $n = 10$ có trung bình $50$ và độ lệch chuẩn mẫu $s = 6$. Thêm quan sát thứ $11$ có giá trị đúng bằng $50$. Trung bình và $\text{SD}$ mẫu mới là bao nhiêu?`,
    options: [
      String.raw`Trung bình $50$; $\text{SD} \approx 5{,}69$`,
      String.raw`Trung bình $\approx 45{,}45$; $\text{SD} \approx 5{,}69$`,
      String.raw`Trung bình $50$; $\text{SD} = 6$`,
      String.raw`Trung bình $50$; $\text{SD} \approx 6{,}32$`
    ]
  },
  m99: {
    question: String.raw`Mỗi máy ảnh vượt qua kiểm tra với xác suất $0{,}8$, độc lập. Số máy ảnh <strong>nhỏ nhất</strong> cần kiểm tra để xác suất có ít nhất một máy không vượt qua đạt tối thiểu $95\%$ là bao nhiêu?`,
    options: [String.raw`$14$`, String.raw`$15$`, String.raw`$5$`, String.raw`$13$`]
  },
  m101: {
    question: String.raw`Dữ liệu ($n = 12$): $2,\ 5,\ 6,\ 7,\ 7,\ 8,\ 9,\ 10,\ 11,\ 12,\ 13,\ 30$. Quy ước: với $n$ chẵn, $Q_1$ và $Q_3$ là trung vị của hai nửa dữ liệu; boxplot dùng hàng rào $Q_1 - 1{,}5\cdot\text{IQR}$ và $Q_3 + 1{,}5\cdot\text{IQR}$. <strong>Đầu râu trên</strong> của boxplot nằm ở giá trị nào?`,
    options: [String.raw`$13$`, String.raw`$19$`, String.raw`$30$`, String.raw`$11{,}5$`]
  },
  m102: {
    question: String.raw`Thiết bị được mã hóa theo bảo hành ($1$ = còn, $0$ = hết) và mức bảo trì $N$ (nhẹ), $T$ (trung bình), $G$ (nghiêm trọng), ví dụ "1T". Gọi $A$ là biến cố "cần bảo trì nghiêm trọng", $B$ là biến cố "hết bảo hành". Biến cố $A \cup B$ gồm bao nhiêu kết quả?`,
    options: [String.raw`$4$`, String.raw`$2$`, String.raw`$6$`, String.raw`$3$`]
  },
  m105: {
    question: String.raw`Bảng Lending Club ($10\,000$ hồ sơ vay):<table class="data-table"><tr><th>Kiểu hồ sơ</th><th>Thuê nhà</th><th>Có thế chấp</th><th>Sở hữu</th><th>Tổng</th></tr><tr><td>Joint</td><td>$362$</td><td>$950$</td><td>$183$</td><td>$1495$</td></tr><tr><td>Individual</td><td>$3496$</td><td>$3839$</td><td>$1170$</td><td>$8505$</td></tr><tr><td>Tổng</td><td>$3858$</td><td>$4789$</td><td>$1353$</td><td>$10000$</td></tr></table>Tỷ lệ người thuê nhà <strong>trong nhóm hồ sơ Joint</strong> là bao nhiêu?`,
    options: [String.raw`$\approx 24{,}2\%$`, String.raw`$\approx 41{,}1\%$`, String.raw`$\approx 9{,}4\%$`, String.raw`$\approx 3{,}6\%$`]
  },
  m106: {
    question: String.raw`Hộp I có $6$ bi đỏ, $4$ bi xanh; hộp II có $7$ bi đỏ, $3$ bi xanh. Lấy ngẫu nhiên một viên từ hộp I bỏ sang hộp II, rồi lấy ngẫu nhiên một viên từ hộp II bỏ về hộp I. Xác suất số bi mỗi màu trong hộp I trở lại như ban đầu là bao nhiêu?`,
    options: [String.raw`$\approx 0{,}582$`, String.raw`$0{,}52$`, String.raw`$\approx 0{,}145$`, String.raw`$\approx 0{,}436$`]
  },
  m107: {
    question: String.raw`Một bình có $6$ bi trắng và $9$ bi đen. Rút lần lượt $4$ viên <strong>không hoàn lại</strong>. Xác suất <strong>hai viên đầu trắng và hai viên cuối đen</strong> là bao nhiêu?`,
    options: [String.raw`$\approx 0{,}066$`, String.raw`$\approx 0{,}396$`, String.raw`$\approx 0{,}096$`, String.raw`$\approx 0{,}026$`]
  },
  m108: {
    question: String.raw`Một lô $40$ sản phẩm có $6$ sản phẩm không đạt chuẩn. Chọn ngẫu nhiên $5$ sản phẩm không hoàn lại. Xác suất có <strong>đúng $1$ sản phẩm không đạt chuẩn</strong> xấp xỉ bao nhiêu?`,
    options: [String.raw`$\approx 0{,}423$`, String.raw`$\approx 0{,}577$`, String.raw`$\approx 0{,}392$`, String.raw`$\approx 0{,}150$`]
  },
  m109: {
    question: String.raw`So sánh $X \sim \text{Binomial}(20,\ 0{,}3)$ với $Y \sim \text{Hypergeometric}(N = 30,\ K = 6,\ n = 5)$. Phát biểu nào đúng?`,
    options: [
      String.raw`$E(X) = 6,\ \text{Var}(X) = 4{,}2$; $E(Y) = 1,\ \text{Var}(Y) \approx 0{,}690$`,
      String.raw`$E(X) = 6,\ \text{Var}(X) = 6$; $E(Y) = 1,\ \text{Var}(Y) = 1$`,
      String.raw`$E(X) = 6,\ \text{Var}(X) = 4{,}2$; $E(Y) = 6,\ \text{Var}(Y) \approx 0{,}690$`,
      String.raw`$E(X) = 6,\ \text{Var}(X) = 4{,}2$; $E(Y) = 1,\ \text{Var}(Y) = 0{,}8$`
    ]
  },

  // ======================= PHẦN II: TỰ LUẬN =======================
  e01: {
    title: String.raw`Xây dựng đường hồi quy bình phương tối thiểu và tính $\text{SSE}$`,
    prompt: String.raw`Cho $5$ cặp số liệu $(x, y)$:
<table class="data-table">
  <tr><th>$x$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr>
  <tr><th>$y$</th><td>$2$</td><td>$3$</td><td>$5$</td><td>$4$</td><td>$6$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Tính trung bình $\bar{x},\ \bar{y}$, các tổng $S_{xx},\ S_{xy}$ và lập phương trình đường hồi quy $\hat{y} = b_0 + b_1 x$.</li>
  <li>Tính giá trị dự đoán và phần dư $e_i = y_i - \hat{y}_i$ tại $x = 3$ và $x = 4$.</li>
  <li>Tính tổng bình phương phần dư ($\text{SSE}$) của đường hồi quy vừa lập và so sánh với đường thẳng $y = x + 1$.</li>
</ol>`
  },
  e02: {
    title: String.raw`Đánh giá ngoại lai theo quy tắc $1{,}5\cdot\text{IQR}$ và tìm giá trị ngưỡng`,
    prompt: String.raw`Thời gian xử lý (giây) đã sắp xếp của $10$ lượt là: <strong>$4,\ 5,\ 5,\ 6,\ 6,\ 7,\ 7,\ 8,\ 8,\ 9$</strong>. Sau kiểm tra, giá trị cuối được sửa thành <strong>$30$</strong>.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Tính trung bình, trung vị, $Q_1,\ Q_3$ và $\text{IQR}$ trước và sau khi sửa (tứ phân vị là trung vị của hai nửa mẫu).</li>
  <li>Tính hàng rào trên $Q_3 + 1{,}5\cdot\text{IQR}$ và xác định giá trị cuối có phải ngoại lai trước và sau khi sửa không.</li>
  <li>Thay giá trị $9$ ban đầu bằng $k \ge 9$ (giữ nguyên $9$ giá trị đầu). Tìm $k$ nhỏ nhất để trung bình của $10$ giá trị đạt ít nhất $8$ giây.</li>
</ol>`
  },
  e03: {
    title: String.raw`Công thức Bayes trong sàng lọc và CLT cho tổng lợi nhuận`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Trong một quần thể, $10\%$ người có tình trạng bệnh. Xét nghiệm dương tính ở $96\%$ người bệnh và $8\%$ người không bệnh. Tính xác suất một người thực sự có bệnh khi biết xét nghiệm dương tính.</li>
  <li>Mỗi điện thoại tốt lãi $1$ triệu đồng, máy lỗi lỗ $2$ triệu đồng. Xác suất lỗi là $0{,}1$ và các máy độc lập. Gọi $X$ là lợi nhuận $1$ máy. Tính $E(X)$ và $\text{Var}(X)$.</li>
  <li>Gọi $S$ là tổng lợi nhuận của $100$ máy độc lập. Dùng CLT (cho $\Phi(-1) = 0{,}1587$) xấp xỉ xác suất $P(S < 61)$.</li>
</ol>`
  },
  e04: {
    title: String.raw`Hàm mật độ xác suất, trung vị và Bất đẳng thức Chebyshev`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Biến ngẫu nhiên liên tục $X$ có mật độ $f(x) = cx$ trên $[0, 2]$ và bằng $0$ ngoài $[0, 2]$. Tìm $c$, viết hàm phân phối tích lũy $F(x)$ trên toàn trục số, tính $E(X)$ và trung vị của $X$.</li>
  <li>Một thiết bị ghi thời gian xử lý $Y$ nhận hai giá trị $3\text{ ms}$ hoặc $5\text{ ms}$ với xác suất bằng nhau $\frac{1}{2}$. Gọi $M_n$ là trung bình của $n$ phép đo độc lập. Dùng bất đẳng thức Chebyshev tìm số phép đo $n$ nhỏ nhất để cận trên của $P\!\left(|M_n - 4| \ge \frac{1}{2}\right)$ không vượt quá $\frac{1}{100}$.</li>
</ol>`
  },
  e05: {
    title: String.raw`Khoảng tin cậy $t$ và kiểm định một trung bình tổng thể`,
    prompt: String.raw`Dây chuyền đặt mục tiêu thời gian xử lý trung bình không vượt quá $50$ giây. Lấy mẫu ngẫu nhiên $n = 25$ lượt độc lập từ tổng thể chuẩn thu được $\bar{x} = 52$ giây, độ lệch chuẩn mẫu $s = 5$ giây. Cho $t_{0{,}05;\,24} = 1{,}711$ và $t_{0{,}025;\,24} = 2{,}064$.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Lập khoảng tin cậy hai phía $95\%$ cho thời gian xử lý trung bình tổng thể $\mu$.</li>
  <li>Kiểm định ở mức ý nghĩa $5\%$ xem thời gian trung bình có <strong>vượt quá $50$ giây</strong> hay không (viết $H_0,\ H_A$, tính $t$, ra quyết định và kết luận).</li>
  <li>Nếu từ đầu câu hỏi là thời gian trung bình có <strong>khác $50$ giây</strong> hay không (kiểm định hai phía ở mức $5\%$), quyết định có thay đổi không?</li>
</ol>`
  },
  e06: {
    title: String.raw`So sánh hai ngưỡng báo động theo tổn thất kỳ vọng`,
    prompt: String.raw`Hai ngưỡng báo động có đặc tính sau ($H_0$: dây chuyền bình thường):
<table class="data-table">
  <tr><th>Ngưỡng</th><th>Báo động khi bình thường</th><th>Báo động khi lỗi mức vừa</th></tr>
  <tr><td>A</td><td>$5\%$</td><td>$80\%$</td></tr>
  <tr><td>B</td><td>$10\%$</td><td>$92\%$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Xác định xác suất sai lầm loại I ($\alpha$), sai lầm loại II ($\beta$) và lực kiểm định của từng ngưỡng.</li>
  <li>Trong $1000$ ca gồm $900$ ca bình thường và $100$ ca lỗi mức vừa, tính số báo động giả ($\text{FP}$) và số bỏ sót ($\text{FN}$) kỳ vọng ở mỗi ngưỡng.</li>
  <li>Mỗi báo động giả tốn $1$ đơn vị, mỗi ca bỏ sót tốn $10$ đơn vị. Tính tổn thất kỳ vọng của mỗi ngưỡng và chọn ngưỡng tốt hơn. Nếu chi phí bỏ sót giảm còn $2$ đơn vị thì chọn ngưỡng nào?</li>
</ol>`
  },
  e07: {
    title: String.raw`Tính tác động cá thể, $\text{ATE},\ \text{ATT},\ \text{ATC}$ và so sánh chênh lệch quan sát`,
    prompt: String.raw`Bảng giả định cho biết cả hai điểm tiềm năng dưới phương pháp mới $Y(1)$ và cũ $Y(0)$; $Z = 1$ là gán phương pháp mới:
<table class="data-table">
  <tr><th>Sinh viên</th><th>$Y(1)$</th><th>$Y(0)$</th><th>$Z$</th></tr>
  <tr><td>A</td><td>$80$</td><td>$70$</td><td>$1$</td></tr>
  <tr><td>B</td><td>$76$</td><td>$72$</td><td>$0$</td></tr>
  <tr><td>C</td><td>$68$</td><td>$70$</td><td>$1$</td></tr>
  <tr><td>D</td><td>$84$</td><td>$76$</td><td>$0$</td></tr>
  <tr><td>E</td><td>$78$</td><td>$72$</td><td>$1$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Xác định điểm quan sát và điểm phản thực của từng sinh viên.</li>
  <li>Tính tác động cá thể $\tau_i$, $\text{ATE}$, $\text{ATT}$ và $\text{ATC}$. Kiểm tra quan hệ $\text{ATE} = P(Z=1)\cdot\text{ATT} + P(Z=0)\cdot\text{ATC}$.</li>
  <li>Tính chênh lệch điểm quan sát trung bình (mới trừ cũ) và so sánh với $\text{ATE}$.</li>
</ol>`
  },
  e08: {
    title: String.raw`Chuẩn hóa theo tầng và so sánh $\text{RR},\ \text{OR}$ trong nghiên cứu quan sát`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Kết quả hồi phục theo nhóm tuổi: Dưới $50$ tuổi (Mới: $\frac{72}{80}$; Cũ: $\frac{171}{190}$); Từ $50$ trở lên (Mới: $\frac{40}{120}$; Cũ: $\frac{22}{60}$). Tính tỷ lệ hồi phục thô của mỗi nhóm và chênh lệch (Mới $-$ Cũ). Sau đó tính chênh lệch đã chuẩn hóa theo cơ cấu $60\%$ dưới $50$ tuổi và $40\%$ từ $50$ trở lên.</li>
  <li>Nghiên cứu I theo dõi $100$ người phơi nhiễm bụi ($20$ mắc mới) và $200$ người không phơi nhiễm ($20$ mắc mới). Gọi tên thiết kế nghiên cứu, tính hiệu nguy cơ ($\text{RD}$), tỷ số nguy cơ ($\text{RR}$) và tỷ số odds ($\text{OR}$).</li>
</ol>`
  },
  e09: {
    title: String.raw`Tính log-odds, odds, xác suất và tìm ngưỡng phân loại`,
    prompt: String.raw`Mô hình hồi quy logistic cho log-odds của biến cố hoàn tất tác vụ là <strong>$-4 + 0{,}08x$</strong>, với $x$ là điểm kỹ năng. Cho biết $e^{0{,}8} \approx 2{,}23$ và $\ln(3) \approx 1{,}10$.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Tính log-odds, odds và xác suất hoàn tất $\hat{p}$ tại $x = 40$, $x = 50$ và $x = 60$.</li>
  <li>Tính tỷ số odds sau/trước cho mỗi bước tăng $10$ điểm ($40 \to 50$ và $50 \to 60$). Tỷ số này có giữ nguyên không?</li>
  <li>Nếu hệ thống chỉ gán nhãn hoàn tất khi $\hat{p} \ge 0{,}75$, tìm điểm nguyên $x$ nhỏ nhất đáp ứng ngưỡng.</li>
</ol>`
  },
  e10: {
    title: String.raw`Đánh giá mô hình hồi quy ($R^2$, $\text{RSE}$) và phân loại theo chi phí`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Hai mô hình hồi quy đơn có hệ số chặn khớp trên hai mẫu: Mẫu A ($n = 32,\ \text{RSS} = 120,\ \text{TSS} = 600$); Mẫu B ($n = 12,\ \text{RSS} = 90,\ \text{TSS} = 450$), đơn vị thời gian là giây. Tính $R^2$ và $\text{RSE}$ cho từng mẫu (ghi rõ đơn vị) rồi giải thích vì sao cùng $R^2$ nhưng $\text{RSE}$ khác nhau.</li>
  <li>Đánh giá $8$ giao dịch với xác suất dự đoán: $[0{,}12;\ 0{,}33;\ 0{,}45;\ 0{,}52;\ 0{,}60;\ 0{,}71;\ 0{,}28;\ 0{,}88]$ và nhãn thật tương ứng: $[0, 0, 1, 0, 1, 1, 1, 1]$. Gán nhãn $1$ khi xác suất $\ge$ ngưỡng. Với ngưỡng $0{,}5$ và ngưỡng $0{,}4$, tính Precision, Recall và tổng tổn thất biết mỗi $\text{FP}$ tốn $2$ đơn vị, mỗi $\text{FN}$ tốn $10$ đơn vị.</li>
</ol>`
  },
  e11: {
    title: String.raw`Khôi phục bảng tần số và so sánh tỷ lệ gian lận theo vùng`,
    prompt: String.raw`Bảng thống kê giao dịch ghi số vụ gian lận trên tổng số giao dịch:
<table class="data-table">
  <tr><th>Phạm vi</th><th>Điện thoại</th><th>Máy tính</th></tr>
  <tr><td>Toàn bộ</td><td>$24 / 800$</td><td>$4 / 400$</td></tr>
  <tr><td>Miền Bắc</td><td>$2 / 200$</td><td>$2 / 100$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Khôi phục số vụ gian lận và tổng giao dịch <strong>ngoài miền Bắc</strong> cho từng thiết bị.</li>
  <li>Tính tỷ lệ gian lận của từng thiết bị trong miền Bắc, ngoài miền Bắc và toàn bộ dữ liệu. Chỉ ra phạm vi nào có hướng so sánh ngược lại.</li>
  <li>Giải thích ngắn gọn vì sao lọc bỏ toàn bộ giao dịch hợp lệ trước khi nhóm làm mất khả năng tính tỷ lệ gian lận.</li>
</ol>`
  },
  e12: {
    title: String.raw`Xác suất có điều kiện của Poisson và so sánh có/không hoàn lại`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Số cuộc gọi trong một giờ $X \sim \text{Poisson}(3)$. Tính $P(X = 2)$, $P(X \ge 2)$, $P(X = 2 \mid X \ge 1)$ và $P(X = 2 \mid X \ge 2)$ (giữ dạng chứa $e^{-3}$). So sánh hai xác suất có điều kiện.</li>
  <li>Một lô có $40$ sản phẩm gồm $6$ lỗi. Kiểm tra $5$ lượt. Nêu phân phối và viết biểu thức tính $P(X = 1)$ cho hai quy trình: có hoàn lại và không hoàn lại.</li>
</ol>`
  },
  e13: {
    title: String.raw`Phân phối bootstrap chính xác và kiểm định đồng xu bằng $p$-value`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Mẫu gồm $3$ sinh viên độc lập: $(1,\ 1,\ 4)$ giờ tự học. Gọi $K$ là số lần rút trúng vị trí mang giá trị $4$ trong một mẫu bootstrap cỡ $3$. Lập bảng giá trị $K$, trung bình mẫu bootstrap và xác suất tương ứng; kiểm tra kỳ vọng trung bình bootstrap bằng trung bình mẫu gốc.</li>
  <li>Kiểm định đồng xu cân đối $H_0: p = \frac{1}{2}$ sau $20$ lần tung được $16$ mặt ngửa. Biết số dãy cho $16, 17, 18, 19, 20$ mặt ngửa là $4845,\ 1140,\ 190,\ 20,\ 1$ trên tổng $2^{20} = 1\,048\,576$. Tính giá trị $p$ một phía ($H_A: p > \frac{1}{2}$) và hai phía ($H_A: p \neq \frac{1}{2}$), rồi kết luận ở mức $\alpha = 0{,}01$.</li>
</ol>`
  },
  e14: {
    title: String.raw`So sánh và kiểm định $z$ hai tỷ lệ chuyển đổi trong thí nghiệm A/B`,
    prompt: String.raw`Một thử nghiệm A/B gán ngẫu nhiên độc lập $1200$ người dùng vào mỗi giao diện: Giao diện A có $90$ người hoàn tất; Giao diện B có $126$ người hoàn tất. Cho $\sqrt{0{,}0001365} \approx 0{,}01168$.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Tính tỷ lệ hoàn tất từng giao diện, chênh lệch tuyệt đối ($\text{B} - \text{A}$) theo điểm $\%$ và mức tăng tương đối so với A.</li>
  <li>Viết $H_0,\ H_A$ hai phía và tính tỷ lệ hoàn tất gộp dưới $H_0$. Kiểm tra điều kiện xấp xỉ chuẩn ($np,\ n(1-p) \ge 10$).</li>
  <li>Tính sai số chuẩn gộp, thống kê $z$ và kết luận ở mức ý nghĩa $5\%$ (ngưỡng $1{,}96$).</li>
</ol>`
  },
  e15: {
    title: String.raw`So sánh mô hình bằng $\text{RSS},\ R^2$ và nhận diện quá khớp qua RMSE ngoài mẫu`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Trên $5$ quan sát có khối lượng thật (kg): $[3,\ 5,\ 4,\ 6,\ 7]$, Mô hình A dự đoán $[2{,}6;\ 5{,}4;\ 4{,}3;\ 5{,}5;\ 7{,}2]$ và Mô hình B dự đoán $[4,\ 5,\ 5,\ 5,\ 6]$. Tính $\text{RSS}$ của mỗi mô hình, $\text{TSS}$ và $R^2$ tương ứng.</li>
  <li>Bảng RMSE (giây) các mô hình đa thức trên tập huấn luyện và tập ngoài mẫu ($100$ quan sát): Bậc $1$ ($0{,}80 / 0{,}84$), Bậc $2$ ($0{,}41 / 0{,}47$), Bậc $4$ ($0{,}22 / 0{,}25$), Bậc $8$ ($0{,}09 / 1{,}90$), Bậc $12$ ($0{,}02 / 9{,}70$). Xác định bước tăng bậc đầu tiên biểu hiện quá khớp và tính $\text{RSS}$ ngoài mẫu của bậc $4$ và bậc $8$.</li>
</ol>`
  },
  e16: {
    title: String.raw`Tỷ lệ có điều kiện học bổng và so sánh phương sai mẫu hai máy`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Một khoa xét học bổng hai chương trình: Chương trình A ($72$ được, $48$ không được); Chương trình B ($98$ được, $182$ không được). Tính tỷ lệ được học bổng trong từng chương trình, tỷ lệ hồ sơ thuộc A trong số người <strong>được</strong> học bổng, và tỷ lệ được chung giả định hai chương trình có số hồ sơ bằng nhau.</li>
  <li>Năm phép đo nhiệt độ ($^\circ\text{C}$) của hai máy: Máy A ($68,\ 70,\ 71,\ 72,\ 74$); Máy B ($62,\ 64,\ 66,\ 80,\ 88$). Với từng máy, tính trung bình, trung vị, tổng bình phương độ lệch ($\text{SS}$) và phương sai mẫu $s^2$ (ghi rõ đơn vị). Máy nào ổn định hơn?</li>
</ol>`
  },
  e17: {
    title: String.raw`Đánh giá phóng đại do cắt trục và tương quan Pearson với $y = x^2$`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Doanh thu hai năm là $98$ và $102$ tỷ đồng. Một báo cáo vẽ biểu đồ cột có đáy trục tung tại $97$ tỷ đồng. Tính phần trăm tăng doanh thu thực tế, tỷ số chiều cao nhìn thấy năm $2$ so với năm $1$ khi đáy ở $97$ tỷ, và tìm giới hạn dưới $h < 98$ để cột năm $2$ cao gấp đúng $3$ lần cột năm $1$.</li>
  <li>Cho $5$ điểm với $x = -2,\ -1,\ 0,\ 1,\ 2$ và $y = x^2$. Tính hệ số tương quan Pearson $r$ của cả $5$ điểm, lập đường hồi quy tuyến tính $\hat{y}$ theo $x$, và tính $S_{xy}$ khi chỉ giữ $3$ điểm có $x \ge 0$.</li>
</ol>`
  },
  e18: {
    title: String.raw`Lập và giải hệ phương trình chuẩn cho hồi quy có biến chỉ báo`,
    prompt: String.raw`Bốn cuốn sách ($x$: thể tích tính theo $100\text{ cm}^3$; $y$: khối lượng tính theo $100\text{ g}$; $D = 1$ bìa cứng, $D = 0$ bìa mềm):
<table class="data-table">
  <tr><th>Cuốn</th><th>$x$</th><th>$y$</th><th>Bìa ($D$)</th></tr>
  <tr><td>I</td><td>$1$</td><td>$2$</td><td>Mềm ($0$)</td></tr>
  <tr><td>II</td><td>$3$</td><td>$4$</td><td>Mềm ($0$)</td></tr>
  <tr><td>III</td><td>$1$</td><td>$3$</td><td>Cứng ($1$)</td></tr>
  <tr><td>IV</td><td>$3$</td><td>$9$</td><td>Cứng ($1$)</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Với mô hình $\hat{y} = a + bx + cD$, viết $4$ phần dư $e_i$ và thay vào $3$ điều kiện bình phương tối thiểu ($\sum e_i = 0,\ \sum x_i e_i = 0,\ \sum D_i e_i = 0$) để lập hệ $3$ phương trình.</li>
  <li>Giải hệ tìm $a,\ b,\ c$; viết đường dự đoán riêng cho bìa mềm và bìa cứng; diễn giải hệ số $c$ bằng gam; tính $\text{SSE}$ của mô hình chung.</li>
  <li>Khớp riêng một đường thẳng qua $2$ điểm của từng loại bìa và so sánh hệ số góc, $\text{SSE}$ với mô hình chung.</li>
</ol>`
  },
  e19: {
    title: String.raw`Bảng liên hợp kiểm tra độc lập/xung khắc và cây xác suất có/không hoàn lại`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Trong $100$ mối hàn, người A đánh dấu $20$, người B đánh dấu $30$ và cả hai cùng đánh dấu $6$. Lập bảng $2 \times 2$, tính xác suất một mối hàn được đúng $1$ người đánh dấu, và xét xem A, B có độc lập hay xung khắc không. Nếu không có mối hàn nào bị đánh dấu kép thì kết luận thế nào?</li>
  <li>Một hộp có $6$ bi trắng và $9$ bi đen. Rút liên tiếp $2$ bi <strong>không hoàn lại</strong>: tính xác suất có đúng $1$ bi trắng và $P(2\text{ bi trắng} \mid \text{ít nhất } 1\text{ bi trắng})$. Lặp lại phép tính nếu <strong>có hoàn lại</strong>.</li>
</ol>`
  },
  e20: {
    title: String.raw`Xác suất toàn phần và công thức Bayes theo tham số $d$`,
    prompt: String.raw`Kho có $20$ phiếu cấu hình ($d$ là số nguyên từ $0$ đến $9$). Chọn ngẫu nhiên $1$ phiếu rồi kiểm tra $1$ linh kiện theo nguồn ghi trên phiếu:
<table class="data-table">
  <tr><th>Nguồn</th><th>Số phiếu</th><th>Xác suất phát hiện lỗi</th></tr>
  <tr><td>A</td><td>$d + 1$</td><td>$\frac{1}{2}$</td></tr>
  <tr><td>B</td><td>$9$</td><td>$\frac{1}{3}$</td></tr>
  <tr><td>C</td><td>$10 - d$</td><td>$\frac{1}{4}$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Gọi $F$ là biến cố phát hiện lỗi. Tính xác suất ba biến cố xung khắc $A \cap F,\ B \cap F,\ C \cap F$ theo $d$.</li>
  <li>Tính $P(F)$ và xác suất hậu nghiệm $P(A \mid F)$ theo $d$.</li>
  <li>Tìm tất cả giá trị nguyên $d \in \{0, \dots, 9\}$ sao cho $P(A \mid F) > P(C \mid F)$. Giải thích vì sao có thể so sánh trực tiếp hai tử số.</li>
</ol>`
  },
  e21: {
    title: String.raw`Phân phối của max hai xúc xắc và so sánh phân phối đều với chuẩn`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Gieo hai xúc xắc $6$ mặt cân đối độc lập; gọi $M$ là giá trị lớn nhất của hai mặt. Lập bảng CDF $F_M(k) = P(M \le k)$ và PMF $P(M = k)$ với $k = 1, \dots, 6$. Tính $P(2 < M \le 5)$ và $P(M = 5 \mid M \le 5)$.</li>
  <li>Hai dây chuyền đều có trung bình $10$ giây: A $\sim \text{Uniform}[8, 12]$, B $\sim \mathcal{N}(10, 1^2)$. Cho $\Phi(1) = 0{,}8413$ và $\Phi(2) = 0{,}9772$. Tính $P(X > 11)$, $P(X > 12)$ và $P(9 \le X \le 11)$ cho mỗi dây chuyền; đánh giá xem dây chuyền nào đạt yêu cầu ít nhất $70\%$ lượt nằm trong $[9, 11]$.</li>
</ol>`
  },
  e22: {
    title: String.raw`Thống kê mô tả, xác suất có điều kiện và PMF rút thẻ không hoàn lại`,
    prompt: String.raw`Bảng ghi số phút gián đoạn dịch vụ mỗi ngày:
<table class="data-table">
  <tr><th>Số phút</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr>
  <tr><th>Số ngày</th><td>$5$</td><td>$2$</td><td>$2$</td><td>$1$</td><td>$0$</td><td>$2$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Tính cỡ mẫu $n$, trung vị và trung bình số phút gián đoạn mỗi ngày (kể cả ngày $0$ phút).</li>
  <li>Chọn ngẫu nhiên $1$ ngày: tính $P(X \ge 2)$ và $P(X \ge 2 \mid X > 0)$.</li>
  <li>Tạo mỗi ngày $1$ thẻ và thêm <strong>$d$ thẻ mới</strong> ghi $0$ phút. Rút ngẫu nhiên $2$ thẻ không hoàn lại; gọi $K$ là số thẻ ghi $\ge 2$ phút. Lập PMF của $K$ theo $d$, kiểm tra tổng bằng $1$ và tính $F_K(1)$.</li>
</ol>`
  },
  e23: {
    title: String.raw`Lập KTC $t$ từ bảng tần số và phân tích khoảng bootstrap phân vị`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Khối lượng (g) của mẫu chuột từ tổng thể chuẩn: $20$ ($1$ con), $22$ ($2$ con), $24$ ($4$ con), $26$ ($2$ con), $28$ ($1$ con). Cho $t_{0{,}025;\,9} = 2{,}262$ và $\sqrt{8/15} \approx 0{,}730$. Tính $n$, trung bình mẫu, phương sai mẫu $s^2$ và lập KTC $95\%$ cho trung bình tổng thể.</li>
  <li>Từ $8$ lượt đo độc lập có $\bar{x} = 5{,}8\text{ s}$, trung vị $5{,}1\text{ s}$, bảng bootstrap cho: Trung bình ($\text{SE} = 0{,}8$; KTC $95\%$: $[4{,}5;\ 7{,}7]$); Trung vị ($\text{SE} = 0{,}6$; KTC $95\%$: $[4{,}1;\ 6{,}4]$). Tính độ rộng toàn khoảng và khoảng cách hai phía quanh thống kê gốc cho từng tham số; xác định khoảng nào đối xứng.</li>
</ol>`
  },
  e24: {
    title: String.raw`Khoảng tin cậy tỷ lệ, cỡ mẫu tối thiểu và so sánh độ rộng $3$ nhóm`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Mẫu ngẫu nhiên đơn $n = 500$ có $135$ trả lời Có, $365$ Không. Cho $\sqrt{0{,}27 \cdot 0{,}73 / 500} \approx 0{,}01985$ và $1{,}96^2 \cdot 0{,}27 \cdot 0{,}73 / 0{,}03^2 \approx 841{,}31$. Kiểm tra điều kiện xấp xỉ chuẩn, lập KTC $95\%$ cho tỷ lệ Có ($z = 1{,}96$), suy ra KTC cho tỷ lệ Không, và tính cỡ mẫu tối thiểu để biên sai số không quá $0{,}03$.</li>
  <li>Ba nhóm cùng quan sát $\hat{p} = 0{,}25$: A ($n = 400,\ 95\%,\ z = 1{,}96$), B ($n = 1600,\ 95\%,\ z = 1{,}96$), C ($n = 1600,\ 99\%,\ z = 2{,}576$). Cho $\sqrt{3} \approx 1{,}732$. Tính $\text{SE}$ và tỷ số độ rộng $\text{B}/\text{A},\ \text{C}/\text{B}$; tìm cỡ mẫu để biên sai số bằng $\frac{1}{3}$ của A ở mức $95\%$.</li>
</ol>`
  },
  e25: {
    title: String.raw`Kiểm định $z$ một phía cho tỷ lệ và tìm ngưỡng số ca tối thiểu`,
    prompt: String.raw`Nhóm thiết kế muốn biết tỷ lệ hoàn tất có vượt $60\%$ hay không. Trong mẫu ngẫu nhiên $n = 200$ người độc lập, có $130$ người hoàn tất. Cho $\sqrt{48} \approx 6{,}93$ và ngưỡng tới hạn một phía mức $5\%$ là $z_{0{,}05} = 1{,}645$.
<ol class="list-decimal pl-5 space-y-1 mt-2">
  <li>Tính tỷ lệ mẫu $\hat{p}$, kiểm tra điều kiện xấp xỉ chuẩn dưới $H_0: p = 0{,}60$ và tính sai số chuẩn $\text{SE}_0$.</li>
  <li>Viết $H_0,\ H_A$, tính thống kê $z$ và kết luận theo ngữ cảnh ở mức ý nghĩa $5\%$.</li>
  <li>Giữ nguyên $n = 200$, tìm số người hoàn tất $k$ nhỏ nhất để bác bỏ $H_0$ theo cùng quy tắc.</li>
</ol>`
  },
  e26: {
    title: String.raw`Đánh giá ba giả định nhân quả và lập bảng tuân thủ $2 \times 2$`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Trường quy định sinh viên năm nhất chỉ học phương pháp mới; các năm sau tự chọn; động cơ học tập không được đo; tài liệu nhóm mới được chia sẻ sang nhóm cũ. Xác định từng giả định nhân quả bị đe dọa (positivity, ignorability, SUTVA) và giải thích ngắn gọn. Nếu một năm học chỉ có $5$ SV và tình cờ cả $5$ chọn cùng $1$ cách, có kết luận được vi phạm positivity trong tổng thể không?</li>
  <li>Có $80$ SV được bốc thăm ngẫu nhiên $40$ vào nhóm mới, $40$ vào nhóm cũ. Có $5$ SV được gán mới tự chuyển sang cũ ($40$ SV gán cũ đều tuân thủ). Lập bảng $2 \times 2$ (được gán $\times$ thực dùng) và giải thích vì sao so sánh theo nhóm thực dùng làm mất lợi thế ngẫu nhiên hóa.</li>
</ol>`
  },
  e27: {
    title: String.raw`Ước lượng tác động trung bình trong thí nghiệm phân khối và ngoại suy`,
    prompt: String.raw`Mỗi lớp có $30$ sinh viên; các lớp chia thành hai khối theo điểm đầu vào. Trong mỗi khối, nửa số lớp được gán ngẫu nhiên học cách mới (số liệu là điểm TB từng lớp):
<table class="data-table">
  <tr><th>Khối</th><th>Điểm các lớp mới</th><th>Điểm các lớp cũ</th></tr>
  <tr><td>Cao</td><td>$84,\ 86$</td><td>$80,\ 82$</td></tr>
  <tr><td>Thấp</td><td>$72,\ 74,\ 76$</td><td>$66,\ 68,\ 70$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Xác định đơn vị phân bổ, đơn vị đo và tổng số lớp. Tính chênh lệch (mới trừ cũ) trong mỗi khối.</li>
  <li>Ước lượng tác động trung bình cho toàn bộ sinh viên tham gia (dùng tỷ trọng sinh viên từng khối) và so sánh với trung bình cộng không trọng số của hai chênh lệch.</li>
  <li>Giả sử tác động trong từng khối không đổi, tính lại tác động trung bình cho một quần thể mới có $70\%$ sinh viên khối cao và giải thích vì sao khác ý $2$.</li>
</ol>`
  },
  e28: {
    title: String.raw`Đánh giá hiệu lực nội tại/bên ngoài và tính $\text{OR}$ nghiên cứu bệnh–chứng`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Hai thiết kế đánh giá phương pháp dạy: Thiết kế A ($8$ lớp tự nguyện, mỗi lớp $30$ SV, bốc thăm $4$ lớp mới / $4$ lớp cũ); Thiết kế B ($8$ lớp chọn ngẫu nhiên toàn trường, giảng viên tự chọn phương pháp). So sánh hiệu lực nội tại và hiệu lực bên ngoài; ở A có bao nhiêu điểm quan sát và bao nhiêu đơn vị phân bổ?</li>
  <li>Nghiên cứu bệnh–chứng ghi nhận $40$ ca bệnh ($24$ từng phơi nhiễm bụi) và $80$ người chứng ($24$ từng phơi nhiễm bụi). Lập bảng $2 \times 2$, tính tỷ số odds ($\text{OR}$) và giải thích $\text{OR}$ thay đổi thế nào nếu nhân đôi số người chứng ở cả hai mức phơi nhiễm.</li>
</ol>`
  },
  e29: {
    title: String.raw`Tính tương quan, hồi quy và kiểm định $t$ từ bảng tần số`,
    prompt: String.raw`Bảng tần số điểm tốt nghiệp $x$ và lương $y$ (triệu đồng/tháng) của $12$ người chọn độc lập (cho $\sqrt{10/39} \approx 0{,}506$ và $t_{0{,}025;\,10} = 2{,}228$):
<table class="data-table">
  <tr><th>$x$</th><td>$2$</td><td>$2$</td><td>$4$</td><td>$4$</td></tr>
  <tr><th>$y$</th><td>$10$</td><td>$14$</td><td>$10$</td><td>$14$</td></tr>
  <tr><th>Số người</th><td>$3$</td><td>$1$</td><td>$1$</td><td>$7$</td></tr>
</table>
<ol class="list-decimal pl-5 space-y-1">
  <li>Tính $\bar{x},\ \bar{y},\ S_{xx},\ S_{yy},\ S_{xy}$ trên cả $12$ người và suy ra hệ số tương quan Pearson $r$.</li>
  <li>Lập phương trình đường hồi quy bình phương tối thiểu $\hat{y} = b_0 + b_1 x$ và dự đoán lương khi $x = 3$.</li>
  <li>Kiểm định hai phía $H_0: \rho = 0$ ở mức $5\%$ bằng $t = r\sqrt{\frac{n - 2}{1 - r^2}}$. Nêu cỡ mẫu $n$, quyết định và kết luận.</li>
</ol>`
  },
  e30: {
    title: String.raw`Đơn vị quan sát, số hàng bảng dữ liệu và GPA trung bình có trọng số`,
    prompt: String.raw`<ol class="list-decimal pl-5 space-y-1">
  <li>Đo thời gian phản xạ của $40$ người ở $3$ mức nhiệt ($20,\ 24,\ 28\,^\circ\text{C}$). Thực tế mỗi người có $5$ lượt ở $20\,^\circ\text{C}$, $5$ lượt ở $24\,^\circ\text{C}$ và $4$ lượt ở $28\,^\circ\text{C}$. Nêu cấu trúc khung dữ liệu (mỗi hàng $1$ lượt đo), tính số hàng của khung dữ liệu và số hàng của bảng tóm tắt theo cặp (người, mức nhiệt). Giải thích vì sao TB trực tiếp tất cả lượt đo khác với TB có trọng số bằng nhau theo $3$ mức nhiệt.</li>
  <li>Một trường thu khảo sát tự nguyện về GPA: Dưới $8$ giờ/tuần ($80$ SV, TB $2{,}7$); $8$–$15$ giờ ($100$ SV, TB $3{,}0$); Trên $15$ giờ ($60$ SV, TB $3{,}2$). Tính GPA trung bình chung theo trọng số, viết $1$ khẳng định mô tả, $1$ khẳng định liên hệ và giải thích vì sao chưa suy rộng được ra toàn trường.</li>
</ol>`
  },

  // ======================= SLIDE TUẦN 9 - 15 (m110 -> m128) =======================
  m110: {
    question: String.raw`Mẫu ngẫu nhiên $n = 50$ sinh viên có chiều cao trung bình $160\text{ cm}$ từ tổng thể chuẩn đã biết $\sigma = 5\text{ cm}$ (cho $z_{0{,}025} = 1{,}96$ và $\sqrt{50} \approx 7{,}07$). Khoảng tin cậy $95\%$ cho chiều cao trung bình tổng thể là gì?`,
    options: [
      String.raw`$[158{,}61;\ 161{,}39]\text{ cm}$`,
      String.raw`$[155{,}00;\ 165{,}00]\text{ cm}$`,
      String.raw`$[159{,}02;\ 160{,}98]\text{ cm}$`,
      String.raw`$[157{,}23;\ 162{,}77]\text{ cm}$`
    ]
  },
  m111: {
    question: String.raw`Một trung tâm muốn ước lượng thời gian xử lý trung bình với KTC $95\%$ ($z = 1{,}96$), biên sai số không quá $E = 3$ phút, biết $\sigma \approx 12$ phút. Cần tối thiểu bao nhiêu bản ghi hợp lệ, và nếu dự phòng $10\%$ bản ghi không hợp lệ thì cần chọn ban đầu bao nhiêu yêu cầu?`,
    options: [
      String.raw`$62$ bản ghi hợp lệ; chọn ban đầu $69$ yêu cầu`,
      String.raw`$61$ bản ghi hợp lệ; chọn ban đầu $68$ yêu cầu`,
      String.raw`$62$ bản ghi hợp lệ; chọn ban đầu $68$ yêu cầu`,
      String.raw`$16$ bản ghi hợp lệ; chọn ban đầu $18$ yêu cầu`
    ]
  },
  m112: {
    question: String.raw`Trong kiểm định hoán vị, $12$ cảm biến được gán ngẫu nhiên $6$ vào A và $6$ vào B. Quan sát thấy A đạt $5/6$, B đạt $2/6$ (tổng $7$ đạt, $5$ không đạt; $\binom{12}{6} = 924$). Xác suất dưới $H_0$ để A đạt ít nhất $5$ cảm biến (tức $p$-value một phía) là bao nhiêu?`,
    options: [
      String.raw`$\frac{4}{33}\ (\approx 0{,}121)$`,
      String.raw`$\frac{105}{924}\ (\approx 0{,}114)$`,
      String.raw`$\frac{7}{924}\ (\approx 0{,}008)$`,
      String.raw`$\frac{1}{2}\ (= 0{,}500)$`
    ]
  },
  m114: {
    question: String.raw`Trong kiểm định $t$ hai mẫu độc lập <strong>gộp phương sai</strong> (như so sánh hai chất xúc tác đều có $n_1 = n_2 = 8$, tổng thể chuẩn, giả định $\sigma_1 = \sigma_2$), số bậc tự do $df$ bằng bao nhiêu?`,
    options: [String.raw`$14$`, String.raw`$7$`, String.raw`$16$`, String.raw`$15$`]
  },
  m115: {
    question: String.raw`Khi so sánh hai trung bình từ hai mẫu độc lập có phương sai mẫu khác nhau rõ rệt (như $s_1 = 7{,}63$ và $s_2 = 15{,}3$, $n_1 = n_2 = 10$) và <strong>không muốn giả định</strong> $\sigma_1 = \sigma_2$, nên chọn kiểm định nào?`,
    options: [
      String.raw`Kiểm định $t$ không gộp phương sai (Welch)`,
      String.raw`Kiểm định $t$ gộp phương sai với $df = 18$`,
      String.raw`Kiểm định $t$ ghép cặp trên hiệu từng cặp`,
      String.raw`Kiểm định $\chi^2$ về độ phù hợp`
    ]
  },
  m116: {
    question: String.raw`Hai phương pháp Karlsruhe và Lehigh cùng dự đoán sức chịu cắt trên <strong>$9$ dầm thép</strong>. Chín hiệu số $D_i$ cho trung bình $\bar{d} \approx 0{,}274$ và $s_D \approx 0{,}135$ (cho $t_{0{,}025;\,8} = 2{,}306$). Thống kê kiểm định $t$ ghép cặp và quyết định ở mức $5\%$ (hai phía) là gì?`,
    options: [
      String.raw`$t \approx 6{,}09$ ($df = 8$); bác bỏ $H_0$`,
      String.raw`$t \approx 2{,}03$ ($df = 8$); không bác bỏ $H_0$`,
      String.raw`$t \approx 6{,}09$ ($df = 16$); bác bỏ $H_0$`,
      String.raw`$t \approx 1{,}83$ ($df = 8$); không bác bỏ $H_0$`
    ]
  },
  m117: {
    question: String.raw`Kiểm định $\chi^2$ độ phù hợp cho quy luật Benford trên $9$ chữ số đầu ($d = 1, \dots, 9$; $n = 366$, mọi $E_d > 5$) thu được thống kê $q \approx 28{,}083$. Biết $\chi^2_{0{,}05;\,8} \approx 15{,}507$. Bậc tự do và kết luận ở mức $5\%$ là gì?`,
    options: [
      String.raw`$df = 8$; bác bỏ $H_0$ (dữ liệu không phù hợp Benford)`,
      String.raw`$df = 9$; bác bỏ $H_0$`,
      String.raw`$df = 8$; không bác bỏ $H_0$ vì $q$ ở đuôi trái`,
      String.raw`$df = 7$; không bác bỏ $H_0$`
    ]
  },
  m118: {
    question: String.raw`Trong kiểm định $\chi^2$ về tính độc lập trên bảng $2 \times 3$ (hình thức trả lương $\times$ $3$ phương án bảo hiểm; tổng $500$ nhân viên, hàng "Lương cố định" có $340$ người, cột "Phương án 1" có $200$ người), tần số kỳ vọng $E_{11}$ và bậc tự do $df$ là bao nhiêu?`,
    options: [
      String.raw`$E_{11} = 136;\ df = 2$`,
      String.raw`$E_{11} = 136;\ df = 5$`,
      String.raw`$E_{11} = 170;\ df = 2$`,
      String.raw`$E_{11} = 136;\ df = 3$`
    ]
  },
  m119: {
    question: String.raw`Bảng kết quả tiềm năng huyết áp (mmHg) cho $5$ cá thể $(Y(1), Y(0), Z)$: $(130, 140, 1)$, $(125, 138, 0)$, $(150, 150, 1)$, $(118, 130, 0)$, $(135, 142, 1)$. Bộ giá trị $(\text{ATE},\ \text{ATT},\ \text{ATC})$ là bao nhiêu?`,
    options: [
      String.raw`$\text{ATE} = -8{,}4;\ \text{ATT} = -\frac{17}{3}\ (\approx -5{,}67);\ \text{ATC} = -12{,}5$`,
      String.raw`$\text{ATE} = -8{,}4;\ \text{ATT} = -12{,}5;\ \text{ATC} = -\frac{17}{3}$`,
      String.raw`$\text{ATE} = -9{,}1;\ \text{ATT} = -5{,}67;\ \text{ATC} = -12{,}5$`,
      String.raw`$\text{ATE} = +8{,}4;\ \text{ATT} = +5{,}67;\ \text{ATC} = +12{,}5$`
    ]
  },
  m121: {
    question: String.raw`Trong thí nghiệm phân khối gồm hai khối kích thước $4$ đơn vị và $6$ đơn vị, mỗi khối chia đều một nửa vào nhóm can thiệp và một nửa vào đối chứng. Có tổng cộng bao nhiêu cách gán ngẫu nhiên khác nhau?`,
    options: [String.raw`$120$`, String.raw`$210$`, String.raw`$26$`, String.raw`$60$`]
  },
  m122: {
    question: String.raw`Một thí nghiệm phân khối có $3$ khối với trọng số ($n_k/N$) lần lượt là $0{,}3;\ 0{,}5;\ 0{,}2$ và ước lượng chênh lệch hiệu quả trong từng khối lần lượt là $6;\ 4;\ -2$. Tác động trung bình phân khối là bao nhiêu?`,
    options: [String.raw`$3{,}4$`, String.raw`$2{,}67$`, String.raw`$4{,}2$`, String.raw`$3{,}8$`]
  },
  m123: {
    question: String.raw`Một nghiên cứu thuần tập ghi nhận $60/600$ người phơi nhiễm mắc bệnh và $30/600$ người không phơi nhiễm mắc bệnh. Cặp chỉ số $(\text{RR},\ \text{OR})$ xấp xỉ là bao nhiêu?`,
    options: [
      String.raw`$\text{RR} = 2{,}0;\ \text{OR} \approx 2{,}11$`,
      String.raw`$\text{RR} = 2{,}11;\ \text{OR} = 2{,}0$`,
      String.raw`$\text{RR} = 2{,}0;\ \text{OR} = 2{,}0$`,
      String.raw`$\text{RR} = 0{,}5;\ \text{OR} \approx 0{,}47$`
    ]
  },
  m124: {
    question: String.raw`Trong dữ liệu <code class="inline-code">cars</code> (tốc độ chủ yếu $4$–$25$ dặm/giờ), xuất hiện thêm $1$ điểm có tốc độ $45$ dặm/giờ (leverage cao). Phát biểu nào đúng?`,
    options: [
      String.raw`Điểm leverage cao chỉ trở thành điểm ảnh hưởng mạnh khi giá trị $y$ của nó lệch xa xu hướng cũ`,
      String.raw`Mọi điểm leverage cao đều chắc chắn kéo lệch hệ số góc của đường hồi quy`,
      String.raw`Điểm leverage cao luôn làm tăng hệ số xác định $R^2$ nhưng không bao giờ đổi độ dốc`,
      String.raw`Nên xóa ngay điểm này mà không cần kiểm tra phần dư hay xu hướng`
    ]
  },
  m125: {
    question: String.raw`Hồi quy từng biến dự đoán theo các biến còn lại trên dữ liệu <code class="inline-code">stackloss</code> cho $R_j^2$: <code class="inline-code">air_flow = 0.65</code>, <code class="inline-code">water_temp = 0.60</code>, <code class="inline-code">acid_conc = 0.25</code>. Bộ chỉ số $\text{VIF} = \frac{1}{1 - R_j^2}$ và nhận định so với ngưỡng $5$ là gì?`,
    options: [
      String.raw`$2{,}86;\ 2{,}50;\ 1{,}33$ (chưa biến nào đáng lo ngại về đa cộng tuyến)`,
      String.raw`$0{,}35;\ 0{,}40;\ 0{,}75$ (không có đa cộng tuyến)`,
      String.raw`$2{,}86;\ 2{,}50;\ 1{,}33$ (biến <code class="inline-code">air_flow</code> vượt ngưỡng nghiêm trọng)`,
      String.raw`$1{,}54;\ 1{,}67;\ 4{,}00$ (biến <code class="inline-code">acid_conc</code> đáng lo ngại nhất)`
    ]
  },
  m126: {
    question: String.raw`Mô hình A (cộng tính, không tương tác) có $R^2 = 0{,}85$. Mô hình B (thêm số hạng tương tác) có $R^2 = 0{,}86$ và $p$-value của hệ số tương tác bằng $0{,}42$. Quyết định hợp lý nhất là gì?`,
    options: [
      String.raw`Không nên giữ số hạng tương tác vì $R^2$ chỉ tăng $0{,}01$ và $p = 0{,}42$ không có ý nghĩa thống kê`,
      String.raw`Bắt buộc giữ mô hình B vì $R^2$ cao hơn $0{,}01$`,
      String.raw`Kết luận độ dốc chắc chắn khác nhau giữa các nhóm`,
      String.raw`Loại bỏ toàn bộ các biến chính và chỉ giữ số hạng tương tác`
    ]
  },
  m128: {
    question: String.raw`Trên cùng tập validation phát hiện sản phẩm lỗi (lớp $1$ = lỗi), Mô hình A có $(\text{TP}=20,\ \text{FN}=30,\ \text{FP}=2,\ \text{TN}=48)$, Mô hình B có $(\text{TP}=42,\ \text{FN}=8,\ \text{FP}=20,\ \text{TN}=30)$. Nếu chi phí bỏ sót lỗi ($\text{FN}$) cao hơn nhiều so với báo động giả ($\text{FP}$), nên chọn mô hình nào?`,
    options: [
      String.raw`Chọn B vì $\text{Recall} = 0{,}84$ cao hơn hẳn A ($\text{Recall} = 0{,}40$)`,
      String.raw`Chọn A vì $\text{Precision} = 0{,}91$ cao hơn B ($\text{Precision} = 0{,}68$)`,
      String.raw`Chọn A vì Accuracy của A luôn bằng $100\%$`,
      String.raw`Hai mô hình tương đương vì cùng có $50$ ca lỗi thật`
    ]
  }
};
